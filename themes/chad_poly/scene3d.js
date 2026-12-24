/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var bf=0,lu=1,wf=2;var vr=1,Ef=2,Mo=3,yi=0,On=1,nn=2,Mr=0,So=1,cu=2,hu=3,uu=4,xc=5;var Sr=100,Tf=101,Af=102,Rf=103,Cf=104,_c=200,Sa=201,If=202,Pf=203,ba=204,wa=205,Lf=206,Df=207,Nf=208,Uf=209,Ff=210,Of=211,Bf=212,zf=213,kf=214,Fl=0,Ol=1,Bl=2,so=3,zl=4,kl=5,Hl=6,Gl=7,du=0,Hf=1,Gf=2,$i=0,fu=1,pu=2,mu=3,gu=4,xu=5,_u=6,Ea=7;var yu=300,vs=301,Ws=302,Ta=303,Aa=304,ro=1e3,Wi=1001,Vl=1002,sn=1003,yc=1004;var vu=1005;var $n=1006,Vf=1007;var br=1008;var ri=1009,Mu=1010,Su=1011,bo=1012,vc=1013,Oi=1014,Kn=1015,oi=1016,Mc=1017,Sc=1018,wr=1020,bu=35902,wu=35899,Eu=1021,Tu=1022,Bi=1023,qi=1026,ji=1027,bc=1028,wc=1029,Xs=1030,Ec=1031;var Tc=1033,Ra=33776,Ca=33777,Ia=33778,Pa=33779,Ac=35840,Rc=35841,Cc=35842,Ic=35843,Pc=36196,Lc=37492,Dc=37496,Nc=37488,Uc=37489,La=37490,Fc=37491,Oc=37808,Bc=37809,zc=37810,kc=37811,Hc=37812,Gc=37813,Vc=37814,Wc=37815,Xc=37816,qc=37817,Yc=37818,Zc=37819,Jc=37820,$c=37821,jc=36492,Kc=36494,Qc=36495,eh=36283,th=36284,Da=36285,nh=36286;var Qo=2300,Wl=2301,Nl=2302,Jh=2303,$h=2400,jh=2401,Kh=2402;var Wf=3200;var ih=0,Xf=1,Ms="",Un="srgb",gr="srgb-linear",ea="linear",$t="srgb";var Ul=7680;var qf=519,Yf=512,Zf=513,Jf=514,Au=515,$f=516,jf=517,Ru=518,Cu=519,Kf=35044;var Iu="300 es",wi=2e3,oo=2001;function Hp(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Gp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Gp.Float16Array=Float16Array);function Vp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ta(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Qf(){let i=ta("canvas");return i.style.display="block",i}var zd={},ao=null;function Pu(...i){let e="THREE."+i.shift();ao?ao("log",e,...i):console.log(e,...i)}function e0(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function xt(...i){i=e0(i);let e="THREE."+i.shift();if(ao)ao("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ft(...i){i=e0(i);let e="THREE."+i.shift();if(ao)ao("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Xi(...i){let e=i.join(" ");e in zd||(zd[e]=!0,xt(...i))}function t0(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var n0={[Fl]:Fl,[Bl]:Hl,[zl]:zl,[so]:kl,[Ol]:Ol,[Hl]:Bl,[Gl]:Gl,[kl]:so},Yi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],kd=1234567,Jo=Math.PI/180,lo=180/Math.PI;function Er(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Vn[i&255]+Vn[i>>8&255]+Vn[i>>16&255]+Vn[i>>24&255]+"-"+Vn[e&255]+Vn[e>>8&255]+"-"+Vn[e>>16&15|64]+Vn[e>>24&255]+"-"+Vn[t&63|128]+Vn[t>>8&255]+"-"+Vn[t>>16&255]+Vn[t>>24&255]+Vn[n&255]+Vn[n>>8&255]+Vn[n>>16&255]+Vn[n>>24&255]).toLowerCase()}function Ut(i,e,t){return Math.max(e,Math.min(t,i))}function Lu(i,e){return(i%e+e)%e}function Wp(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Xp(i,e,t){return i!==e?(t-i)/(e-i):0}function $o(i,e,t){return(1-t)*i+t*e}function qp(i,e,t,n){return $o(i,e,1-Math.exp(-t*n))}function Yp(i,e=1){return e-Math.abs(Lu(i,e*2)-e)}function Zp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Jp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function $p(i,e){return i+Math.floor(Math.random()*(e-i+1))}function jp(i,e){return i+Math.random()*(e-i)}function Kp(i){return i*(.5-Math.random())}function Qp(i){i!==void 0&&(kd=i);let e=kd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function em(i){return i*Jo}function tm(i){return i*lo}function nm(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function im(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Na(i){return Math.pow(2,Math.floor(Math.log2(i)))}function sm(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),d=o((e+n)/2),h=r((e-n)/2),m=o((e-n)/2),g=r((n-e)/2),x=o((n-e)/2);switch(s){case"XYX":i.set(a*d,l*h,l*m,a*c);break;case"YZY":i.set(l*m,a*d,l*h,a*c);break;case"ZXZ":i.set(l*h,l*m,a*d,a*c);break;case"XZX":i.set(a*d,l*x,l*g,a*c);break;case"YXY":i.set(l*g,a*d,l*x,a*c);break;case"ZYZ":i.set(l*x,l*g,a*d,a*c);break;default:xt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Du(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function i0(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Du(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function s0(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Du(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var sh={DEG2RAD:Jo,RAD2DEG:lo,generateUUID:Er,clamp:Ut,euclideanModulo:Lu,mapLinear:Wp,inverseLerp:Xp,lerp:$o,damp:qp,pingpong:Yp,smoothstep:Zp,smootherstep:Jp,randInt:$p,randFloat:jp,randFloatSpread:Kp,seededRandom:Qp,degToRad:em,radToDeg:tm,isPowerOfTwo:nm,ceilPowerOfTwo:im,floorPowerOfTwo:Na,setQuaternionFromProperEuler:sm,normalize:s0,denormalize:i0},zu=class zu{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ut(this.x,e.x,t.x),this.y=Ut(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ut(this.x,e,t),this.y=Ut(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};zu.prototype.isVector2=!0;var be=zu,Ei=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],d=n[s+2],h=n[s+3],m=r[o+0],g=r[o+1],x=r[o+2],E=r[o+3];if(h!==E||l!==m||c!==g||d!==x){let y=l*m+c*g+d*x+h*E;y<0&&(m=-m,g=-g,x=-x,E=-E,y=-y);let _=1-a;if(y<.9995){let w=Math.acos(y),C=Math.sin(w);_=Math.sin(_*w)/C,a=Math.sin(a*w)/C,l=l*_+m*a,c=c*_+g*a,d=d*_+x*a,h=h*_+E*a}else{l=l*_+m*a,c=c*_+g*a,d=d*_+x*a,h=h*_+E*a;let w=1/Math.sqrt(l*l+c*c+d*d+h*h);l*=w,c*=w,d*=w,h*=w}}e[t]=l,e[t+1]=c,e[t+2]=d,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],d=n[s+3],h=r[o],m=r[o+1],g=r[o+2],x=r[o+3];return e[t]=a*x+d*h+l*g-c*m,e[t+1]=l*x+d*m+c*h-a*g,e[t+2]=c*x+d*g+a*m-l*h,e[t+3]=d*x-a*h-l*m-c*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),d=a(s/2),h=a(r/2),m=l(n/2),g=l(s/2),x=l(r/2);switch(o){case"XYZ":this._x=m*d*h+c*g*x,this._y=c*g*h-m*d*x,this._z=c*d*x+m*g*h,this._w=c*d*h-m*g*x;break;case"YXZ":this._x=m*d*h+c*g*x,this._y=c*g*h-m*d*x,this._z=c*d*x-m*g*h,this._w=c*d*h+m*g*x;break;case"ZXY":this._x=m*d*h-c*g*x,this._y=c*g*h+m*d*x,this._z=c*d*x+m*g*h,this._w=c*d*h-m*g*x;break;case"ZYX":this._x=m*d*h-c*g*x,this._y=c*g*h+m*d*x,this._z=c*d*x-m*g*h,this._w=c*d*h+m*g*x;break;case"YZX":this._x=m*d*h+c*g*x,this._y=c*g*h+m*d*x,this._z=c*d*x-m*g*h,this._w=c*d*h-m*g*x;break;case"XZY":this._x=m*d*h-c*g*x,this._y=c*g*h-m*d*x,this._z=c*d*x+m*g*h,this._w=c*d*h+m*g*x;break;default:xt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],d=t[6],h=t[10],m=n+a+h;if(m>0){let g=.5/Math.sqrt(m+1);this._w=.25/g,this._x=(d-l)*g,this._y=(r-c)*g,this._z=(o-s)*g}else if(n>a&&n>h){let g=2*Math.sqrt(1+n-a-h);this._w=(d-l)/g,this._x=.25*g,this._y=(s+o)/g,this._z=(r+c)/g}else if(a>h){let g=2*Math.sqrt(1+a-n-h);this._w=(r-c)/g,this._x=(s+o)/g,this._y=.25*g,this._z=(l+d)/g}else{let g=2*Math.sqrt(1+h-n-a);this._w=(o-s)/g,this._x=(r+c)/g,this._y=(l+d)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ut(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,d=t._w;return this._x=n*d+o*a+s*c-r*l,this._y=s*d+o*l+r*a-n*c,this._z=r*d+o*c+n*l-s*a,this._w=o*d-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),d=Math.sin(c);l=Math.sin(l*c)/d,t=Math.sin(t*c)/d,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ku=class ku{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Hd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Hd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),d=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+l*c+o*h-a*d,this.y=n+l*d+a*c-r*h,this.z=s+l*h+r*d-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ut(this.x,e.x,t.x),this.y=Ut(this.y,e.y,t.y),this.z=Ut(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ut(this.x,e,t),this.y=Ut(this.y,e,t),this.z=Ut(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return wh.copy(this).projectOnVector(e),this.sub(wh)}reflect(e){return this.sub(wh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};ku.prototype.isVector3=!0;var q=ku,wh=new q,Hd=new Ei,Hu=class Hu{constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let d=this.elements;return d[0]=e,d[1]=s,d[2]=a,d[3]=t,d[4]=r,d[5]=l,d[6]=n,d[7]=o,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],d=n[4],h=n[7],m=n[2],g=n[5],x=n[8],E=s[0],y=s[3],_=s[6],w=s[1],C=s[4],R=s[7],L=s[2],b=s[5],p=s[8];return r[0]=o*E+a*w+l*L,r[3]=o*y+a*C+l*b,r[6]=o*_+a*R+l*p,r[1]=c*E+d*w+h*L,r[4]=c*y+d*C+h*b,r[7]=c*_+d*R+h*p,r[2]=m*E+g*w+x*L,r[5]=m*y+g*C+x*b,r[8]=m*_+g*R+x*p,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],d=e[8];return t*o*d-t*a*c-n*r*d+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],d=e[8],h=d*o-a*c,m=a*l-d*r,g=c*r-o*l,x=t*h+n*m+s*g;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let E=1/x;return e[0]=h*E,e[1]=(s*c-d*n)*E,e[2]=(a*n-s*o)*E,e[3]=m*E,e[4]=(d*t-s*l)*E,e[5]=(s*r-a*t)*E,e[6]=g*E,e[7]=(n*l-c*t)*E,e[8]=(o*t-n*r)*E,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Xi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Eh.makeScale(e,t)),this}rotate(e){return Xi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Eh.makeRotation(-e)),this}translate(e,t){return Xi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Eh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Hu.prototype.isMatrix3=!0;var bt=Hu,Eh=new bt,Gd=new bt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vd=new bt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function rm(){let i={enabled:!0,workingColorSpace:gr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===$t&&(s.r=gs(s.r),s.g=gs(s.g),s.b=gs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===$t&&(s.r=io(s.r),s.g=io(s.g),s.b=io(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ms?ea:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[gr]:{primaries:e,whitePoint:n,transfer:ea,toXYZ:Gd,fromXYZ:Vd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Un},outputColorSpaceConfig:{drawingBufferColorSpace:Un}},[Un]:{primaries:e,whitePoint:n,transfer:$t,toXYZ:Gd,fromXYZ:Vd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Un}}}),i}var Wt=rm();function gs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function io(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Vr,Xl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Vr===void 0&&(Vr=ta("canvas")),Vr.width=e.width,Vr.height=e.height;let s=Vr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Vr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ta("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=gs(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(gs(t[n]/255)*255):t[n]=gs(t[n]);return{data:t,width:e.width,height:e.height}}else return xt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},om=0,co=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:om++}),this.uuid=Er(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Th(s[o].image)):r.push(Th(s[o]))}else r=Th(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Th(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Xl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(xt("Texture: Unable to serialize Texture."),{})}var am=0,Ah=new q,jn=class i extends Yi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Wi,s=Wi,r=$n,o=br,a=Bi,l=ri,c=i.DEFAULT_ANISOTROPY,d=Ms){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:am++}),this.uuid=Er(),this.name="",this.source=new co(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new be(0,0),this.repeat=new be(1,1),this.center=new be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new bt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ah).x}get height(){return this.source.getSize(Ah).y}get depth(){return this.source.getSize(Ah).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){xt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){xt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==yu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ro:e.x=e.x-Math.floor(e.x);break;case Wi:e.x=e.x<0?0:1;break;case Vl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ro:e.y=e.y-Math.floor(e.y);break;case Wi:e.y=e.y<0?0:1;break;case Vl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};jn.DEFAULT_IMAGE=null;jn.DEFAULT_MAPPING=yu;jn.DEFAULT_ANISOTROPY=1;var Gu=class Gu{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Ut(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],d=l[4],h=l[8],m=l[1],g=l[5],x=l[9],E=l[2],y=l[6],_=l[10];if(Math.abs(d-m)<.01&&Math.abs(h-E)<.01&&Math.abs(x-y)<.01){if(Math.abs(d+m)<.1&&Math.abs(h+E)<.1&&Math.abs(x+y)<.1&&Math.abs(c+g+_-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let C=(c+1)/2,R=(g+1)/2,L=(_+1)/2,b=(d+m)/4,p=(h+E)/4,S=(x+y)/4;return C>R&&C>L?C<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(C),s=b/n,r=p/n):R>L?R<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(R),n=b/s,r=S/s):L<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),n=p/r,s=S/r),this.set(n,s,r,t),this}let w=Math.sqrt((y-x)*(y-x)+(h-E)*(h-E)+(m-d)*(m-d));return Math.abs(w)<.001&&(w=1),this.x=(y-x)/w,this.y=(h-E)/w,this.z=(m-d)/w,this.w=Math.acos((c+g+_-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ut(this.x,e.x,t.x),this.y=Ut(this.y,e.y,t.y),this.z=Ut(this.z,e.z,t.z),this.w=Ut(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ut(this.x,e,t),this.y=Ut(this.y,e,t),this.z=Ut(this.z,e,t),this.w=Ut(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Gu.prototype.isVector4=!0;var Qt=Gu,ql=class extends Yi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$n,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Qt(0,0,e,t),this.scissorTest=!1,this.viewport=new Qt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new jn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:$n,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new co(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xn=class extends ql{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},na=class extends jn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=Wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Yl=class extends jn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=Wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var gc=class gc{constructor(e,t,n,s,r,o,a,l,c,d,h,m,g,x,E,y){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,d,h,m,g,x,E,y)}set(e,t,n,s,r,o,a,l,c,d,h,m,g,x,E,y){let _=this.elements;return _[0]=e,_[4]=t,_[8]=n,_[12]=s,_[1]=r,_[5]=o,_[9]=a,_[13]=l,_[2]=c,_[6]=d,_[10]=h,_[14]=m,_[3]=g,_[7]=x,_[11]=E,_[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new gc().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Wr.setFromMatrixColumn(e,0).length(),r=1/Wr.setFromMatrixColumn(e,1).length(),o=1/Wr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),d=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let m=o*d,g=o*h,x=a*d,E=a*h;t[0]=l*d,t[4]=-l*h,t[8]=c,t[1]=g+x*c,t[5]=m-E*c,t[9]=-a*l,t[2]=E-m*c,t[6]=x+g*c,t[10]=o*l}else if(e.order==="YXZ"){let m=l*d,g=l*h,x=c*d,E=c*h;t[0]=m+E*a,t[4]=x*a-g,t[8]=o*c,t[1]=o*h,t[5]=o*d,t[9]=-a,t[2]=g*a-x,t[6]=E+m*a,t[10]=o*l}else if(e.order==="ZXY"){let m=l*d,g=l*h,x=c*d,E=c*h;t[0]=m-E*a,t[4]=-o*h,t[8]=x+g*a,t[1]=g+x*a,t[5]=o*d,t[9]=E-m*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let m=o*d,g=o*h,x=a*d,E=a*h;t[0]=l*d,t[4]=x*c-g,t[8]=m*c+E,t[1]=l*h,t[5]=E*c+m,t[9]=g*c-x,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let m=o*l,g=o*c,x=a*l,E=a*c;t[0]=l*d,t[4]=E-m*h,t[8]=x*h+g,t[1]=h,t[5]=o*d,t[9]=-a*d,t[2]=-c*d,t[6]=g*h+x,t[10]=m-E*h}else if(e.order==="XZY"){let m=o*l,g=o*c,x=a*l,E=a*c;t[0]=l*d,t[4]=-h,t[8]=c*d,t[1]=m*h+E,t[5]=o*d,t[9]=g*h-x,t[2]=x*h-g,t[6]=a*d,t[10]=E*h+m}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(lm,e,cm)}lookAt(e,t,n){let s=this.elements;return fi.subVectors(e,t),fi.lengthSq()===0&&(fi.z=1),fi.normalize(),Cs.crossVectors(n,fi),Cs.lengthSq()===0&&(Math.abs(n.z)===1?fi.x+=1e-4:fi.z+=1e-4,fi.normalize(),Cs.crossVectors(n,fi)),Cs.normalize(),ol.crossVectors(fi,Cs),s[0]=Cs.x,s[4]=ol.x,s[8]=fi.x,s[1]=Cs.y,s[5]=ol.y,s[9]=fi.y,s[2]=Cs.z,s[6]=ol.z,s[10]=fi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],d=n[1],h=n[5],m=n[9],g=n[13],x=n[2],E=n[6],y=n[10],_=n[14],w=n[3],C=n[7],R=n[11],L=n[15],b=s[0],p=s[4],S=s[8],O=s[12],I=s[1],z=s[5],Y=s[9],U=s[13],X=s[2],Z=s[6],re=s[10],J=s[14],ce=s[3],ne=s[7],se=s[11],Ne=s[15];return r[0]=o*b+a*I+l*X+c*ce,r[4]=o*p+a*z+l*Z+c*ne,r[8]=o*S+a*Y+l*re+c*se,r[12]=o*O+a*U+l*J+c*Ne,r[1]=d*b+h*I+m*X+g*ce,r[5]=d*p+h*z+m*Z+g*ne,r[9]=d*S+h*Y+m*re+g*se,r[13]=d*O+h*U+m*J+g*Ne,r[2]=x*b+E*I+y*X+_*ce,r[6]=x*p+E*z+y*Z+_*ne,r[10]=x*S+E*Y+y*re+_*se,r[14]=x*O+E*U+y*J+_*Ne,r[3]=w*b+C*I+R*X+L*ce,r[7]=w*p+C*z+R*Z+L*ne,r[11]=w*S+C*Y+R*re+L*se,r[15]=w*O+C*U+R*J+L*Ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],d=e[2],h=e[6],m=e[10],g=e[14],x=e[3],E=e[7],y=e[11],_=e[15],w=l*g-c*m,C=a*g-c*h,R=a*m-l*h,L=o*g-c*d,b=o*m-l*d,p=o*h-a*d;return t*(E*w-y*C+_*R)-n*(x*w-y*L+_*b)+s*(x*C-E*L+_*p)-r*(x*R-E*b+y*p)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],d=e[10];return t*(o*d-a*c)-n*(r*d-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],d=e[8],h=e[9],m=e[10],g=e[11],x=e[12],E=e[13],y=e[14],_=e[15],w=t*a-n*o,C=t*l-s*o,R=t*c-r*o,L=n*l-s*a,b=n*c-r*a,p=s*c-r*l,S=d*E-h*x,O=d*y-m*x,I=d*_-g*x,z=h*y-m*E,Y=h*_-g*E,U=m*_-g*y,X=w*U-C*Y+R*z+L*I-b*O+p*S;if(X===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Z=1/X;return e[0]=(a*U-l*Y+c*z)*Z,e[1]=(s*Y-n*U-r*z)*Z,e[2]=(E*p-y*b+_*L)*Z,e[3]=(m*b-h*p-g*L)*Z,e[4]=(l*I-o*U-c*O)*Z,e[5]=(t*U-s*I+r*O)*Z,e[6]=(y*R-x*p-_*C)*Z,e[7]=(d*p-m*R+g*C)*Z,e[8]=(o*Y-a*I+c*S)*Z,e[9]=(n*I-t*Y-r*S)*Z,e[10]=(x*b-E*R+_*w)*Z,e[11]=(h*R-d*b-g*w)*Z,e[12]=(a*O-o*z-l*S)*Z,e[13]=(t*z-n*O+s*S)*Z,e[14]=(E*C-x*L-y*w)*Z,e[15]=(d*L-h*C+m*w)*Z,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,d=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,d*a+n,d*l-s*o,0,c*l-s*a,d*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,d=o+o,h=a+a,m=r*c,g=r*d,x=r*h,E=o*d,y=o*h,_=a*h,w=l*c,C=l*d,R=l*h,L=n.x,b=n.y,p=n.z;return s[0]=(1-(E+_))*L,s[1]=(g+R)*L,s[2]=(x-C)*L,s[3]=0,s[4]=(g-R)*b,s[5]=(1-(m+_))*b,s[6]=(y+w)*b,s[7]=0,s[8]=(x+C)*p,s[9]=(y-w)*p,s[10]=(1-(m+E))*p,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Wr.set(s[0],s[1],s[2]).length(),a=Wr.set(s[4],s[5],s[6]).length(),l=Wr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Pi.copy(this);let c=1/o,d=1/a,h=1/l;return Pi.elements[0]*=c,Pi.elements[1]*=c,Pi.elements[2]*=c,Pi.elements[4]*=d,Pi.elements[5]*=d,Pi.elements[6]*=d,Pi.elements[8]*=h,Pi.elements[9]*=h,Pi.elements[10]*=h,t.setFromRotationMatrix(Pi),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=wi,l=!1){let c=this.elements,d=2*r/(t-e),h=2*r/(n-s),m=(t+e)/(t-e),g=(n+s)/(n-s),x,E;if(l)x=r/(o-r),E=o*r/(o-r);else if(a===wi)x=-(o+r)/(o-r),E=-2*o*r/(o-r);else if(a===oo)x=-o/(o-r),E=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=d,c[4]=0,c[8]=m,c[12]=0,c[1]=0,c[5]=h,c[9]=g,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=E,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=wi,l=!1){let c=this.elements,d=2/(t-e),h=2/(n-s),m=-(t+e)/(t-e),g=-(n+s)/(n-s),x,E;if(l)x=1/(o-r),E=o/(o-r);else if(a===wi)x=-2/(o-r),E=-(o+r)/(o-r);else if(a===oo)x=-1/(o-r),E=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=d,c[4]=0,c[8]=0,c[12]=m,c[1]=0,c[5]=h,c[9]=0,c[13]=g,c[2]=0,c[6]=0,c[10]=x,c[14]=E,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};gc.prototype.isMatrix4=!0;var Xt=gc,Wr=new q,Pi=new Xt,lm=new q(0,0,0),cm=new q(1,1,1),Cs=new q,ol=new q,fi=new q,Wd=new Xt,Xd=new Ei,xs=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],d=s[9],h=s[2],m=s[6],g=s[10];switch(t){case"XYZ":this._y=Math.asin(Ut(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,g),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(m,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ut(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,g),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ut(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-h,g),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ut(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(m,g),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ut(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,g));break;case"XZY":this._z=Math.asin(-Ut(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(m,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-d,g),this._y=0);break;default:xt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Wd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Wd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Xd.setFromEuler(this),this.setFromQuaternion(Xd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xs.DEFAULT_ORDER="XYZ";var ho=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},hm=0,qd=new q,Xr=new Ei,us=new Xt,al=new q,Go=new q,um=new q,dm=new Ei,Yd=new q(1,0,0),Zd=new q(0,1,0),Jd=new q(0,0,1),$d={type:"added"},fm={type:"removed"},qr={type:"childadded",child:null},Rh={type:"childremoved",child:null},Ch=!0,Ih=!0,Fn=class i extends Yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hm++}),this.uuid=Er(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new q,t=new xs,n=new Ei,s=new q(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Xt},normalMatrix:{value:new bt}}),this.matrix=new Xt,this.matrixWorld=new Xt,this.matrixAutoUpdate=Ch,this.matrixWorldAutoUpdate=Ih,this.matrixWorldNeedsUpdate=!1,this.layers=new ho,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Xr.setFromAxisAngle(e,t),this.quaternion.multiply(Xr),this}rotateOnWorldAxis(e,t){return Xr.setFromAxisAngle(e,t),this.quaternion.premultiply(Xr),this}rotateX(e){return this.rotateOnAxis(Yd,e)}rotateY(e){return this.rotateOnAxis(Zd,e)}rotateZ(e){return this.rotateOnAxis(Jd,e)}translateOnAxis(e,t){return qd.copy(e).applyQuaternion(this.quaternion),this.position.add(qd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Yd,e)}translateY(e){return this.translateOnAxis(Zd,e)}translateZ(e){return this.translateOnAxis(Jd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(us.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?al.copy(e):al.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Go.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?us.lookAt(Go,al,this.up):us.lookAt(al,Go,this.up),this.quaternion.setFromRotationMatrix(us),s&&(us.extractRotation(s.matrixWorld),Xr.setFromRotationMatrix(us),this.quaternion.premultiply(Xr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ft("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent($d),qr.child=e,this.dispatchEvent(qr),qr.child=null):ft("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(fm),Rh.child=e,this.dispatchEvent(Rh),Rh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),us.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),us.multiply(e.parent.matrixWorld)),e.applyMatrix4(us),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent($d),qr.child=e,this.dispatchEvent(qr),qr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Go,e,um),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Go,dm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),d=o(e.images),h=o(e.shapes),m=o(e.skeletons),g=o(e.animations),x=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),d.length>0&&(n.images=d),h.length>0&&(n.shapes=h),m.length>0&&(n.skeletons=m),g.length>0&&(n.animations=g),x.length>0&&(n.nodes=x)}return n.object=s,n;function o(a){let l=[];for(let c in a){let d=a[c];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Xi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ch}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Xi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ch=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Xi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ih}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Xi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ih=e}};Fn.DEFAULT_UP=new q(0,1,0);var Gt=class extends Fn{constructor(){super(),this.isGroup=!0,this.type="Group"}},pm={type:"move"},uo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Gt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Gt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Gt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let E of e.hand.values()){let y=t.getJointPose(E,n),_=this._getHandJoint(c,E);y!==null&&(_.matrix.fromArray(y.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=y.radius),_.visible=y!==null}let d=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],m=d.position.distanceTo(h.position),g=.02,x=.005;c.inputState.pinching&&m>g+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&m<=g-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(pm)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Gt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},r0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Li={h:0,s:0,l:0},hr={h:0,s:0,l:0};function Ph(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var it=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Un){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Wt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Wt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Wt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Wt.workingColorSpace){if(e=Lu(e,1),t=Ut(t,0,1),n=Ut(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Ph(o,r,e+1/3),this.g=Ph(o,r,e),this.b=Ph(o,r,e-1/3)}return Wt.colorSpaceToWorking(this,s),this}setStyle(e,t=Un){function n(r){r!==void 0&&parseFloat(r)<1&&xt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:xt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);xt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Un){let n=r0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):xt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=gs(e.r),this.g=gs(e.g),this.b=gs(e.b),this}copyLinearToSRGB(e){return this.r=io(e.r),this.g=io(e.g),this.b=io(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Un){return Wt.workingToColorSpace(Wn.copy(this),e),Math.round(Ut(Wn.r*255,0,255))*65536+Math.round(Ut(Wn.g*255,0,255))*256+Math.round(Ut(Wn.b*255,0,255))}getHexString(e=Un){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Wt.workingColorSpace){Wt.workingToColorSpace(Wn.copy(this),t);let n=Wn.r,s=Wn.g,r=Wn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,d=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=d<=.5?h/(o+a):h/(2-o-a),o){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=d,e}getRGB(e,t=Wt.workingColorSpace){return Wt.workingToColorSpace(Wn.copy(this),t),e.r=Wn.r,e.g=Wn.g,e.b=Wn.b,e}getStyle(e=Un){Wt.workingToColorSpace(Wn.copy(this),e);let t=Wn.r,n=Wn.g,s=Wn.b;return e!==Un?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Li),this.setHSL(Li.h+e,Li.s+t,Li.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Li),e.getHSL(hr),Li.s===0&&(Li.h=hr.h),hr.s===0&&(hr.h=Li.h);let n=$o(Li.h,hr.h,t),s=$o(Li.s,hr.s,t),r=$o(Li.l,hr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Wn=new it;it.NAMES=r0;var ia=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new it(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},xr=class extends Fn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xs,this.environmentIntensity=1,this.environmentRotation=new xs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Di=new q,ds=new q,Lh=new q,fs=new q,Yr=new q,Zr=new q,jd=new q,Dh=new q,Nh=new q,Uh=new q,Fh=new Qt,Oh=new Qt,Bh=new Qt,sa=class i{constructor(e=new q,t=new q,n=new q){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Di.subVectors(e,t),s.cross(Di);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Di.subVectors(s,t),ds.subVectors(n,t),Lh.subVectors(e,t);let o=Di.dot(Di),a=Di.dot(ds),l=Di.dot(Lh),c=ds.dot(ds),d=ds.dot(Lh),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let m=1/h,g=(c*l-a*d)*m,x=(o*d-a*l)*m;return r.set(1-g-x,x,g)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,fs)===null?!1:fs.x>=0&&fs.y>=0&&fs.x+fs.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,fs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,fs.x),l.addScaledVector(o,fs.y),l.addScaledVector(a,fs.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Fh.setScalar(0),Oh.setScalar(0),Bh.setScalar(0),Fh.fromBufferAttribute(e,t),Oh.fromBufferAttribute(e,n),Bh.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Fh,r.x),o.addScaledVector(Oh,r.y),o.addScaledVector(Bh,r.z),o}static isFrontFacing(e,t,n,s){return Di.subVectors(n,t),ds.subVectors(e,t),Di.cross(ds).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Di.subVectors(this.c,this.b),ds.subVectors(this.a,this.b),Di.cross(ds).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Yr.subVectors(s,n),Zr.subVectors(r,n),Dh.subVectors(e,n);let l=Yr.dot(Dh),c=Zr.dot(Dh);if(l<=0&&c<=0)return t.copy(n);Nh.subVectors(e,s);let d=Yr.dot(Nh),h=Zr.dot(Nh);if(d>=0&&h<=d)return t.copy(s);let m=l*h-d*c;if(m<=0&&l>=0&&d<=0&&l-d>0)return o=l/(l-d),t.copy(n).addScaledVector(Yr,o);Uh.subVectors(e,r);let g=Yr.dot(Uh),x=Zr.dot(Uh);if(x>=0&&g<=x)return t.copy(r);let E=g*c-l*x;if(E<=0&&c>=0&&x<=0)return a=c/(c-x),t.copy(n).addScaledVector(Zr,a);let y=d*x-g*h;if(y<=0&&h-d>=0&&g-x>=0)return jd.subVectors(r,s),a=(h-d)/(h-d+(g-x)),t.copy(s).addScaledVector(jd,a);let _=1/(y+E+m);return o=E*_,a=m*_,t.copy(n).addScaledVector(Yr,o).addScaledVector(Zr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ti=class{constructor(e=new q(1/0,1/0,1/0),t=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ni.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ni.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ni.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ni):Ni.fromBufferAttribute(r,o),Ni.applyMatrix4(e.matrixWorld),this.expandByPoint(Ni);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ll.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ll.copy(n.boundingBox)),ll.applyMatrix4(e.matrixWorld),this.union(ll)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Ni),Ni.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Vo),cl.subVectors(this.max,Vo),Jr.subVectors(e.a,Vo),$r.subVectors(e.b,Vo),jr.subVectors(e.c,Vo),!zh(mm,Jr,$r,jr,cl)))return!1;Is.subVectors($r,Jr),Ps.subVectors(jr,$r),ur.subVectors(Jr,jr);let t=[0,-Is.z,Is.y,0,-Ps.z,Ps.y,0,-ur.z,ur.y,Is.z,0,-Is.x,Ps.z,0,-Ps.x,ur.z,0,-ur.x,-Is.y,Is.x,0,-Ps.y,Ps.x,0,-ur.y,ur.x,0];return zh(t,Jr,$r,jr,cl)?(hl.crossVectors(Is,Ps),t=[hl.x,hl.y,hl.z],zh(t,Jr,$r,jr,cl)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ni).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ni).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ps[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ps[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ps[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ps[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ps[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ps[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ps[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ps[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ps),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ps=[new q,new q,new q,new q,new q,new q,new q,new q],Ni=new q,ll=new Ti,Jr=new q,$r=new q,jr=new q,Is=new q,Ps=new q,ur=new q,Vo=new q,cl=new q,hl=new q,dr=new q,mm=[1,0,0,0,1,0,0,0,1];function zh(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){dr.fromArray(i,r);let a=s.x*Math.abs(dr.x)+s.y*Math.abs(dr.y)+s.z*Math.abs(dr.z),l=e.dot(dr),c=t.dot(dr),d=n.dot(dr);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>a)return!1}return!0}var bn=new q,ul=new be,gm=0,wn=class extends Yi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:gm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Kf,this.updateRanges=[],this.gpuType=Kn,this.version=0,this._normalizationScale=e!==void 0?Du(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ul.fromBufferAttribute(this,t),ul.applyMatrix3(e),this.setXY(t,ul.x,ul.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)bn.fromBufferAttribute(this,t),bn.applyMatrix3(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)bn.fromBufferAttribute(this,t),bn.applyMatrix4(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)bn.fromBufferAttribute(this,t),bn.applyNormalMatrix(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)bn.fromBufferAttribute(this,t),bn.transformDirection(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):i0(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):s0(e,this.array)}};var fo=class extends wn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var po=class extends wn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Zt=class extends wn{constructor(e,t,n){super(new Float32Array(e),t,n)}},xm=new Ti,Wo=new q,kh=new q,Ds=class{constructor(e=new q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):xm.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Wo.subVectors(e,this.center);let t=Wo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Wo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(kh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Wo.copy(e.center).add(kh)),this.expandByPoint(Wo.copy(e.center).sub(kh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},_m=0,bi=new Xt,Hh=new Fn,Kr=new q,pi=new Ti,Xo=new Ti,Gi=new q,dl=new q,fl=new q,yn=class i extends Yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_m++}),this.uuid=Er(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Hp(e)?po:fo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new bt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return bi.makeRotationFromQuaternion(e),this.applyMatrix4(bi),this}rotateX(e){return bi.makeRotationX(e),this.applyMatrix4(bi),this}rotateY(e){return bi.makeRotationY(e),this.applyMatrix4(bi),this}rotateZ(e){return bi.makeRotationZ(e),this.applyMatrix4(bi),this}translate(e,t,n){return bi.makeTranslation(e,t,n),this.applyMatrix4(bi),this}scale(e,t,n){return bi.makeScale(e,t,n),this.applyMatrix4(bi),this}lookAt(e){return Hh.lookAt(e),Hh.updateMatrix(),this.applyMatrix4(Hh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Kr).negate(),this.translate(Kr.x,Kr.y,Kr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Zt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&xt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ti);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ft("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];pi.setFromBufferAttribute(r),this.morphTargetsRelative?(dl.addVectors(this.boundingBox.min,pi.min),fl.addVectors(this.boundingBox.max,pi.max),this.boundingBox.expandByPoint(dl),this.boundingBox.expandByPoint(fl)):(this.boundingBox.expandByPoint(pi.min),this.boundingBox.expandByPoint(pi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ft('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ds);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ft("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(e){let n=this.boundingSphere.center;if(pi.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Xo.setFromBufferAttribute(a),this.morphTargetsRelative?(dl.addVectors(pi.min,Xo.min),fl.addVectors(pi.max,Xo.max),pi.expandByPoint(dl),pi.expandByPoint(fl)):(pi.expandByPoint(Xo.min),pi.expandByPoint(Xo.max))}pi.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Gi.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Gi));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,d=a.count;c<d;c++)Gi.fromBufferAttribute(a,c),l&&(Kr.fromBufferAttribute(e,c),Gi.add(Kr)),s=Math.max(s,n.distanceToSquared(Gi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ft('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ft("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new wn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let O=0;O<n.count;O++)a[O]=new q,l[O]=new q;let d=new q,h=new q,m=new q,g=new be,x=new be,E=new be,y=new q,_=new q;function w(O,I,z){c[O]=c[I]=c[z]=1,d.fromBufferAttribute(n,O),h.fromBufferAttribute(n,I),m.fromBufferAttribute(n,z),g.fromBufferAttribute(r,O),x.fromBufferAttribute(r,I),E.fromBufferAttribute(r,z),h.sub(d),m.sub(d),x.sub(g),E.sub(g);let Y=1/(x.x*E.y-E.x*x.y);isFinite(Y)&&(y.copy(h).multiplyScalar(E.y).addScaledVector(m,-x.y).multiplyScalar(Y),_.copy(m).multiplyScalar(x.x).addScaledVector(h,-E.x).multiplyScalar(Y),a[O].add(y),a[I].add(y),a[z].add(y),l[O].add(_),l[I].add(_),l[z].add(_))}let C=this.groups;C.length===0&&(C=[{start:0,count:e.count}]);for(let O=0,I=C.length;O<I;++O){let z=C[O],Y=z.start,U=z.count;for(let X=Y,Z=Math.min(e.count,Y+U);X<Z;X+=3)w(e.getX(X+0),e.getX(X+1),e.getX(X+2))}let R=new q,L=new q,b=new q,p=new q;function S(O){b.fromBufferAttribute(s,O),p.copy(b);let I=a[O];R.copy(I),R.sub(b.multiplyScalar(b.dot(I))).normalize(),R.lengthSq()===0&&(Math.abs(p.x)<.9?R.set(1,0,0):R.set(0,1,0),R.crossVectors(p,R).normalize()),L.crossVectors(p,I);let Y=L.dot(l[O])<0?-1:1;o.setXYZW(O,R.x,R.y,R.z,Y)}for(let O=0,I=n.count;O<I;++O)c[O]&&S(O);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new wn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let m=0,g=n.count;m<g;m++)n.setXYZ(m,0,0,0);let s=new q,r=new q,o=new q,a=new q,l=new q,c=new q,d=new q,h=new q;if(e)for(let m=0,g=e.count;m<g;m+=3){let x=e.getX(m+0),E=e.getX(m+1),y=e.getX(m+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,E),o.fromBufferAttribute(t,y),d.subVectors(o,r),h.subVectors(s,r),d.cross(h),a.fromBufferAttribute(n,x),l.fromBufferAttribute(n,E),c.fromBufferAttribute(n,y),a.add(d),l.add(d),c.add(d),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(E,l.x,l.y,l.z),n.setXYZ(y,c.x,c.y,c.z)}else for(let m=0,g=t.count;m<g;m+=3)s.fromBufferAttribute(t,m+0),r.fromBufferAttribute(t,m+1),o.fromBufferAttribute(t,m+2),d.subVectors(o,r),h.subVectors(s,r),d.cross(h),n.setXYZ(m+0,d.x,d.y,d.z),n.setXYZ(m+1,d.x,d.y,d.z),n.setXYZ(m+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Gi.fromBufferAttribute(e,t),Gi.normalize(),e.setXYZ(t,Gi.x,Gi.y,Gi.z)}toNonIndexed(){function e(a,l){let c=a.array,d=a.itemSize,h=a.normalized,m=new c.constructor(l.length*d),g=0,x=0;for(let E=0,y=l.length;E<y;E++){a.isInterleavedBufferAttribute?g=l[E]*a.data.stride+a.offset:g=l[E]*d;for(let _=0;_<d;_++)m[x++]=c[g++]}return new wn(m,d,h)}if(this.index===null)return xt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let d=0,h=c.length;d<h;d++){let m=c[d],g=e(m,n);l.push(g)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],d=[];for(let h=0,m=c.length;h<m;h++){let g=c[h];d.push(g.toJSON(e.data))}d.length>0&&(s[l]=d,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let d=s[c];this.setAttribute(c,d.clone(t))}let r=e.morphAttributes;for(let c in r){let d=[],h=r[c];for(let m=0,g=h.length;m<g;m++)d.push(h[m].clone(t));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,d=o.length;c<d;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Gh=new q,ym=new q,vm=new bt,Ui=class{constructor(e=new q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Gh.subVectors(n,t).cross(ym.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Gh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||vm.getNormalMatrix(e),s=this.coplanarPoint(Gh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Mm=0,Ns=class extends Yi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Mm++}),this.uuid=Er(),this.name="",this.type="Material",this.blending=So,this.side=yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ba,this.blendDst=wa,this.blendEquation=Sr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new it(0,0,0),this.blendAlpha=0,this.depthFunc=so,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=qf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ul,this.stencilZFail=Ul,this.stencilZPass=Ul,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){xt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){xt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new it().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Ui().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new be().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new be().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ms=new q,Vh=new q,pl=new q,ml=new q,ra=class{constructor(e=new q,t=new q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ms)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ms.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ms.copy(this.origin).addScaledVector(this.direction,t),ms.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Vh.copy(e).add(t).multiplyScalar(.5),pl.copy(t).sub(e).normalize(),ml.copy(this.origin).sub(Vh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(pl),a=ml.dot(this.direction),l=-ml.dot(pl),c=ml.lengthSq(),d=Math.abs(1-o*o),h,m,g,x;if(d>0)if(h=o*l-a,m=o*a-l,x=r*d,h>=0)if(m>=-x)if(m<=x){let E=1/d;h*=E,m*=E,g=h*(h+o*m+2*a)+m*(o*h+m+2*l)+c}else m=r,h=Math.max(0,-(o*m+a)),g=-h*h+m*(m+2*l)+c;else m=-r,h=Math.max(0,-(o*m+a)),g=-h*h+m*(m+2*l)+c;else m<=-x?(h=Math.max(0,-(-o*r+a)),m=h>0?-r:Math.min(Math.max(-r,-l),r),g=-h*h+m*(m+2*l)+c):m<=x?(h=0,m=Math.min(Math.max(-r,-l),r),g=m*(m+2*l)+c):(h=Math.max(0,-(o*r+a)),m=h>0?r:Math.min(Math.max(-r,-l),r),g=-h*h+m*(m+2*l)+c);else m=o>0?-r:r,h=Math.max(0,-(o*m+a)),g=-h*h+m*(m+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Vh).addScaledVector(pl,m),g}intersectSphere(e,t){if(e.radius<0)return null;ms.subVectors(e.center,this.origin);let n=ms.dot(this.direction),s=ms.dot(ms)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,m=this.origin;return c>=0?(n=(e.min.x-m.x)*c,s=(e.max.x-m.x)*c):(n=(e.max.x-m.x)*c,s=(e.min.x-m.x)*c),d>=0?(r=(e.min.y-m.y)*d,o=(e.max.y-m.y)*d):(r=(e.max.y-m.y)*d,o=(e.min.y-m.y)*d),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-m.z)*h,l=(e.max.z-m.z)*h):(a=(e.max.z-m.z)*h,l=(e.min.z-m.z)*h),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ms)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,d=a.z,h=e.x-o.x,m=e.y-o.y,g=e.z-o.z,x=t.x-o.x,E=t.y-o.y,y=t.z-o.z,_=n.x-o.x,w=n.y-o.y,C=n.z-o.z,R=Math.abs(l),L=Math.abs(c),b=Math.abs(d),p,S,O,I,z,Y,U,X,Z,re,J,ce;if(R>=L&&R>=b?(O=l,Y=h,Z=x,ce=_,l>=0?(p=c,S=d,I=m,z=g,U=E,X=y,re=w,J=C):(p=d,S=c,I=g,z=m,U=y,X=E,re=C,J=w)):L>=b?(O=c,Y=m,Z=E,ce=w,c>=0?(p=d,S=l,I=g,z=h,U=y,X=x,re=C,J=_):(p=l,S=d,I=h,z=g,U=x,X=y,re=_,J=C)):(O=d,Y=g,Z=y,ce=C,d>=0?(p=l,S=c,I=h,z=m,U=x,X=E,re=_,J=w):(p=c,S=l,I=m,z=h,U=E,X=x,re=w,J=_)),O===0)return null;let ne=p/O,se=S/O,Ne=1/O,Ve=I-ne*Y,k=z-se*Y,M=U-ne*Z,f=X-se*Z,K=re-ne*ce,Ee=J-se*ce,xe=K*f-Ee*M,Ze=Ve*Ee-k*K,yt=M*k-f*Ve;if(s){if(xe<0||Ze<0||yt<0)return null}else if((xe<0||Ze<0||yt<0)&&(xe>0||Ze>0||yt>0))return null;let qe=xe+Ze+yt;if(qe===0)return null;let vt=Ne*(xe*Y+Ze*Z+yt*ce);return(qe>0?vt<0:vt>0)?null:this.at(vt/qe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},En=class extends Ns{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new it(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xs,this.combine=du,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Kd=new Xt,fr=new ra,gl=new Ds,Qd=new q,xl=new q,_l=new q,yl=new q,ef=new q,tf=new q,nf=new q,vl=new be,Ml=new be,Sl=new be,Wh=new Qt,bl=new Qt,sf=new q,wl=new q,Pt=class extends Fn{constructor(e=new yn,t=new En){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){bl.setScalar(0);for(let c=0,d=o.length;c<d;c++){let h=l[c];h!==0&&(Wh.fromBufferAttribute(o[c],t),a?bl.addScaledVector(Wh,h):bl.addScaledVector(Wh.sub(n),h))}n.add(bl)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),gl.copy(n.boundingSphere),gl.applyMatrix4(r),fr.copy(e.ray).recast(e.near),!(gl.containsPoint(fr.origin)===!1&&(fr.intersectSphere(gl,Qd)===null||fr.origin.distanceToSquared(Qd)>(e.far-e.near)**2))&&(Kd.copy(r).invert(),fr.copy(e.ray).applyMatrix4(Kd),!(n.boundingBox!==null&&fr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,fr)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,d=r.attributes.uv1,h=r.attributes.normal,m=r.groups,g=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,E=m.length;x<E;x++){let y=m[x],_=o[y.materialIndex],w=Math.max(y.start,g.start),C=Math.min(a.count,Math.min(y.start+y.count,g.start+g.count));for(let R=w,L=C;R<L;R+=3){let b=a.getX(R),p=a.getX(R+1),S=a.getX(R+2);s=El(this,_,e,n,c,d,h,b,p,S),s&&(s.faceIndex=Math.floor(R/3),s.face.materialIndex=y.materialIndex,t.push(s))}}else{let x=Math.max(0,g.start),E=Math.min(a.count,g.start+g.count);for(let y=x,_=E;y<_;y+=3){let w=a.getX(y),C=a.getX(y+1),R=a.getX(y+2);s=El(this,o,e,n,c,d,h,w,C,R),s&&(s.faceIndex=Math.floor(y/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let x=0,E=m.length;x<E;x++){let y=m[x],_=o[y.materialIndex],w=Math.max(y.start,g.start),C=Math.min(l.count,Math.min(y.start+y.count,g.start+g.count));for(let R=w,L=C;R<L;R+=3){let b=R,p=R+1,S=R+2;s=El(this,_,e,n,c,d,h,b,p,S),s&&(s.faceIndex=Math.floor(R/3),s.face.materialIndex=y.materialIndex,t.push(s))}}else{let x=Math.max(0,g.start),E=Math.min(l.count,g.start+g.count);for(let y=x,_=E;y<_;y+=3){let w=y,C=y+1,R=y+2;s=El(this,o,e,n,c,d,h,w,C,R),s&&(s.faceIndex=Math.floor(y/3),t.push(s))}}}};function Sm(i,e,t,n,s,r,o,a){let l;if(e.side===On?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===yi,a),l===null)return null;wl.copy(a),wl.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(wl);return c<t.near||c>t.far?null:{distance:c,point:wl.clone(),object:i}}function El(i,e,t,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,xl),i.getVertexAttribute("position",l,_l),i.getVertexAttribute("position",c,yl);let d=Sm(i,e,t,n,xl,_l,yl,sf);if(d){let h=new q;sa.getBarycoord(sf,xl,_l,yl,h),s&&(i.getVertexAttribute("uv",a,vl),i.getVertexAttribute("uv",l,Ml),i.getVertexAttribute("uv",c,Sl),d.uv=new be().addScaledVector(vl,h.x).addScaledVector(Ml,h.y).addScaledVector(Sl,h.z)),r&&(i.getVertexAttribute("uv1",a,vl),i.getVertexAttribute("uv1",l,Ml),i.getVertexAttribute("uv1",c,Sl),d.uv1=new be().addScaledVector(vl,h.x).addScaledVector(Ml,h.y).addScaledVector(Sl,h.z)),o&&(i.getVertexAttribute("normal",a,ef),i.getVertexAttribute("normal",l,tf),i.getVertexAttribute("normal",c,nf),d.normal=new q().addScaledVector(ef,h.x).addScaledVector(tf,h.y).addScaledVector(nf,h.z),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));let m={a,b:l,c,normal:new q,materialIndex:0};sa.getNormal(xl,_l,yl,m.normal),d.face=m,d.barycoord=h}return d}var oa=class extends jn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=sn,d=sn,h,m){super(null,o,a,l,c,d,s,r,h,m),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Us=class extends wn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Qr=new Xt,rf=new Xt,Tl=[],of=new Ti,bm=new Xt,qo=new Pt,Yo=new Ds,_s=class extends Pt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Us(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,bm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ti),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Qr),of.copy(e.boundingBox).applyMatrix4(Qr),this.boundingBox.union(of)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ds),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Qr),Yo.copy(e.boundingSphere).applyMatrix4(Qr),this.boundingSphere.union(Yo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(qo.geometry=this.geometry,qo.material=this.material,qo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Yo.copy(this.boundingSphere),Yo.applyMatrix4(n),e.ray.intersectsSphere(Yo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Qr),rf.multiplyMatrices(n,Qr),qo.matrixWorld=rf,qo.raycast(e,Tl);for(let o=0,a=Tl.length;o<a;o++){let l=Tl[o];l.instanceId=r,l.object=this,t.push(l)}Tl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Us(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new oa(new Float32Array(s*this.count),s,this.count,bc,Kn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},pr=new Ds,wm=new be(.5,.5),Al=new q,Fs=class{constructor(e=new Ui,t=new Ui,n=new Ui,s=new Ui,r=new Ui,o=new Ui){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=wi,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],d=r[4],h=r[5],m=r[6],g=r[7],x=r[8],E=r[9],y=r[10],_=r[11],w=r[12],C=r[13],R=r[14],L=r[15];if(s[0].setComponents(c-o,g-d,_-x,L-w).normalize(),s[1].setComponents(c+o,g+d,_+x,L+w).normalize(),s[2].setComponents(c+a,g+h,_+E,L+C).normalize(),s[3].setComponents(c-a,g-h,_-E,L-C).normalize(),n)s[4].setComponents(l,m,y,R).normalize(),s[5].setComponents(c-l,g-m,_-y,L-R).normalize();else if(s[4].setComponents(c-l,g-m,_-y,L-R).normalize(),t===wi)s[5].setComponents(c+l,g+m,_+y,L+R).normalize();else if(t===oo)s[5].setComponents(l,m,y,R).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),pr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),pr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(pr)}intersectsSprite(e){pr.center.set(0,0,0);let t=wm.distanceTo(e.center);return pr.radius=.7071067811865476+t,pr.applyMatrix4(e.matrixWorld),this.intersectsSphere(pr)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Al.x=s.normal.x>0?e.max.x:e.min.x,Al.y=s.normal.y>0?e.max.y:e.min.y,Al.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Al)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},af=new Xt,Zl=class i{constructor(){this.coordinateSystem=wi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];af.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Fs),n[s].setFromProjectionMatrix(af,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Fs),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var aa=class extends jn{constructor(e=[],t=vs,n,s,r,o,a,l,c,d){super(e,t,n,s,r,o,a,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Os=class extends jn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ai=class extends jn{constructor(e,t,n=Oi,s,r,o,a=sn,l=sn,c,d=qi,h=1){if(d!==qi&&d!==ji)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let m={width:e,height:t,depth:h};super(m,s,r,o,a,l,d,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new co(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},la=class extends Ai{constructor(e,t=Oi,n=vs,s,r,o=sn,a=sn,l,c=qi){let d={width:e,height:e,depth:1},h=[d,d,d,d,d,d];super(e,e,t,n,s,r,o,a,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ca=class extends jn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},mi=class i extends yn{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],d=[],h=[],m=0,g=0;x("z","y","x",-1,-1,n,t,e,o,r,0),x("z","y","x",1,-1,n,t,-e,o,r,1),x("x","z","y",1,1,e,n,t,s,o,2),x("x","z","y",1,-1,e,n,-t,s,o,3),x("x","y","z",1,-1,e,t,n,s,r,4),x("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Zt(c,3)),this.setAttribute("normal",new Zt(d,3)),this.setAttribute("uv",new Zt(h,2));function x(E,y,_,w,C,R,L,b,p,S,O){let I=R/p,z=L/S,Y=R/2,U=L/2,X=b/2,Z=p+1,re=S+1,J=0,ce=0,ne=new q;for(let se=0;se<re;se++){let Ne=se*z-U;for(let Ve=0;Ve<Z;Ve++){let k=Ve*I-Y;ne[E]=k*w,ne[y]=Ne*C,ne[_]=X,c.push(ne.x,ne.y,ne.z),ne[E]=0,ne[y]=0,ne[_]=b>0?1:-1,d.push(ne.x,ne.y,ne.z),h.push(Ve/p),h.push(1-se/S),J+=1}}for(let se=0;se<S;se++)for(let Ne=0;Ne<p;Ne++){let Ve=m+Ne+Z*se,k=m+Ne+Z*(se+1),M=m+(Ne+1)+Z*(se+1),f=m+(Ne+1)+Z*se;l.push(Ve,k,f),l.push(k,M,f),ce+=6}a.addGroup(g,ce,O),g+=ce,m+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var mo=class i extends yn{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new q,d=new be;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,m=3;h<=t;h++,m+=3){let g=n+h/t*s;c.x=e*Math.cos(g),c.y=e*Math.sin(g),o.push(c.x,c.y,c.z),a.push(0,0,1),d.x=(o[m]/e+1)/2,d.y=(o[m+1]/e+1)/2,l.push(d.x,d.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Zt(o,3)),this.setAttribute("normal",new Zt(a,3)),this.setAttribute("uv",new Zt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ht=class i extends yn{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let d=[],h=[],m=[],g=[],x=0,E=[],y=n/2,_=0;w(),o===!1&&(e>0&&C(!0),t>0&&C(!1)),this.setIndex(d),this.setAttribute("position",new Zt(h,3)),this.setAttribute("normal",new Zt(m,3)),this.setAttribute("uv",new Zt(g,2));function w(){let R=new q,L=new q,b=0,p=(t-e)/n;for(let S=0;S<=r;S++){let O=[],I=S/r,z=I*(t-e)+e;for(let Y=0;Y<=s;Y++){let U=Y/s,X=U*l+a,Z=Math.sin(X),re=Math.cos(X);L.x=z*Z,L.y=-I*n+y,L.z=z*re,h.push(L.x,L.y,L.z),R.set(Z,p,re).normalize(),m.push(R.x,R.y,R.z),g.push(U,1-I),O.push(x++)}E.push(O)}for(let S=0;S<s;S++)for(let O=0;O<r;O++){let I=E[O][S],z=E[O+1][S],Y=E[O+1][S+1],U=E[O][S+1];(e>0||O!==0)&&(d.push(I,z,U),b+=3),(t>0||O!==r-1)&&(d.push(z,Y,U),b+=3)}c.addGroup(_,b,0),_+=b}function C(R){let L=x,b=new be,p=new q,S=0,O=R===!0?e:t,I=R===!0?1:-1;for(let Y=1;Y<=s;Y++)h.push(0,y*I,0),m.push(0,I,0),g.push(.5,.5),x++;let z=x;for(let Y=0;Y<=s;Y++){let X=Y/s*l+a,Z=Math.cos(X),re=Math.sin(X);p.x=O*re,p.y=y*I,p.z=O*Z,h.push(p.x,p.y,p.z),m.push(0,I,0),b.x=Z*.5+.5,b.y=re*.5*I+.5,g.push(b.x,b.y),x++}for(let Y=0;Y<s;Y++){let U=L+Y,X=z+Y;R===!0?d.push(X,X+1,U):d.push(X+1,X,U),S+=3}c.addGroup(_,S,R===!0?1:2),_+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Bs=class i extends Ht{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Jl=class i extends yn{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),d(),this.setAttribute("position",new Zt(r,3)),this.setAttribute("normal",new Zt(r.slice(),3)),this.setAttribute("uv",new Zt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(w){let C=new q,R=new q,L=new q;for(let b=0;b<t.length;b+=3)g(t[b+0],C),g(t[b+1],R),g(t[b+2],L),l(C,R,L,w)}function l(w,C,R,L){let b=L+1,p=[];for(let S=0;S<=b;S++){p[S]=[];let O=w.clone().lerp(R,S/b),I=C.clone().lerp(R,S/b),z=b-S;for(let Y=0;Y<=z;Y++)Y===0&&S===b?p[S][Y]=O:p[S][Y]=O.clone().lerp(I,Y/z)}for(let S=0;S<b;S++)for(let O=0;O<2*(b-S)-1;O++){let I=Math.floor(O/2);O%2===0?(m(p[S][I+1]),m(p[S+1][I]),m(p[S][I])):(m(p[S][I+1]),m(p[S+1][I+1]),m(p[S+1][I]))}}function c(w){let C=new q;for(let R=0;R<r.length;R+=3)C.x=r[R+0],C.y=r[R+1],C.z=r[R+2],C.normalize().multiplyScalar(w),r[R+0]=C.x,r[R+1]=C.y,r[R+2]=C.z}function d(){let w=new q;for(let C=0;C<r.length;C+=3){w.x=r[C+0],w.y=r[C+1],w.z=r[C+2];let R=y(w)/2/Math.PI+.5,L=_(w)/Math.PI+.5;o.push(R,1-L)}x(),h()}function h(){for(let w=0;w<o.length;w+=6){let C=o[w+0],R=o[w+2],L=o[w+4],b=Math.max(C,R,L),p=Math.min(C,R,L);b>.9&&p<.1&&(C<.2&&(o[w+0]+=1),R<.2&&(o[w+2]+=1),L<.2&&(o[w+4]+=1))}}function m(w){r.push(w.x,w.y,w.z)}function g(w,C){let R=w*3;C.x=e[R+0],C.y=e[R+1],C.z=e[R+2]}function x(){let w=new q,C=new q,R=new q,L=new q,b=new be,p=new be,S=new be;for(let O=0,I=0;O<r.length;O+=9,I+=6){w.set(r[O+0],r[O+1],r[O+2]),C.set(r[O+3],r[O+4],r[O+5]),R.set(r[O+6],r[O+7],r[O+8]),b.set(o[I+0],o[I+1]),p.set(o[I+2],o[I+3]),S.set(o[I+4],o[I+5]),L.copy(w).add(C).add(R).divideScalar(3);let z=y(L);E(b,I+0,w,z),E(p,I+2,C,z),E(S,I+4,R,z)}}function E(w,C,R,L){L<0&&w.x===1&&(o[C]=w.x-1),R.x===0&&R.z===0&&(o[C]=L/2/Math.PI+.5)}function y(w){return Math.atan2(w.z,-w.x)}function _(w){return Math.atan2(-w.y,Math.sqrt(w.x*w.x+w.z*w.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var gi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){xt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let d=n[s],m=n[s+1]-d,g=(o-d)/m;return(s+g)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new be:new q);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new q,s=[],r=[],o=[],a=new q,l=new Xt;for(let g=0;g<=e;g++){let x=g/e;s[g]=this.getTangentAt(x,new q)}r[0]=new q,o[0]=new q;let c=Number.MAX_VALUE,d=Math.abs(s[0].x),h=Math.abs(s[0].y),m=Math.abs(s[0].z);d<=c&&(c=d,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),m<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let g=1;g<=e;g++){if(r[g]=r[g-1].clone(),o[g]=o[g-1].clone(),a.crossVectors(s[g-1],s[g]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(Ut(s[g-1].dot(s[g]),-1,1));r[g].applyMatrix4(l.makeRotationAxis(a,x))}o[g].crossVectors(s[g],r[g])}if(t===!0){let g=Math.acos(Ut(r[0].dot(r[e]),-1,1));g/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(g=-g);for(let x=1;x<=e;x++)r[x].applyMatrix4(l.makeRotationAxis(s[x],g*x)),o[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},go=class extends gi{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new be){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let d=Math.cos(this.aRotation),h=Math.sin(this.aRotation),m=l-this.aX,g=c-this.aY;l=m*d-g*h+this.aX,c=m*h+g*d+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},$l=class extends go{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Nu(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,d,h){let m=(o-r)/c-(a-r)/(c+d)+(a-o)/d,g=(a-o)/d-(l-o)/(d+h)+(l-a)/h;m*=d,g*=d,s(o,a,m,g)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var lf=new q,cf=new q,Xh=new Nu,qh=new Nu,Yh=new Nu,jl=class extends gi{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new q){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,d;this.closed||a>0?c=s[(a-1)%r]:(cf.subVectors(s[0],s[1]).add(s[0]),c=cf);let h=s[a%r],m=s[(a+1)%r];if(this.closed||a+2<r?d=s[(a+2)%r]:(lf.subVectors(s[r-1],s[r-2]).add(s[r-1]),d=lf),this.curveType==="centripetal"||this.curveType==="chordal"){let g=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(h),g),E=Math.pow(h.distanceToSquared(m),g),y=Math.pow(m.distanceToSquared(d),g);E<1e-4&&(E=1),x<1e-4&&(x=E),y<1e-4&&(y=E),Xh.initNonuniformCatmullRom(c.x,h.x,m.x,d.x,x,E,y),qh.initNonuniformCatmullRom(c.y,h.y,m.y,d.y,x,E,y),Yh.initNonuniformCatmullRom(c.z,h.z,m.z,d.z,x,E,y)}else this.curveType==="catmullrom"&&(Xh.initCatmullRom(c.x,h.x,m.x,d.x,this.tension),qh.initCatmullRom(c.y,h.y,m.y,d.y,this.tension),Yh.initCatmullRom(c.z,h.z,m.z,d.z,this.tension));return n.set(Xh.calc(l),qh.calc(l),Yh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new q().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function hf(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function Em(i,e){let t=1-i;return t*t*e}function Tm(i,e){return 2*(1-i)*i*e}function Am(i,e){return i*i*e}function jo(i,e,t,n){return Em(i,e)+Tm(i,t)+Am(i,n)}function Rm(i,e){let t=1-i;return t*t*t*e}function Cm(i,e){let t=1-i;return 3*t*t*i*e}function Im(i,e){return 3*(1-i)*i*i*e}function Pm(i,e){return i*i*i*e}function Ko(i,e,t,n,s){return Rm(i,e)+Cm(i,t)+Im(i,n)+Pm(i,s)}var ha=class extends gi{constructor(e=new be,t=new be,n=new be,s=new be){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new be){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ko(e,s.x,r.x,o.x,a.x),Ko(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Kl=class extends gi{constructor(e=new q,t=new q,n=new q,s=new q){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new q){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ko(e,s.x,r.x,o.x,a.x),Ko(e,s.y,r.y,o.y,a.y),Ko(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ua=class extends gi{constructor(e=new be,t=new be){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new be){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new be){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ql=class extends gi{constructor(e=new q,t=new q){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new q){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new q){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},da=class extends gi{constructor(e=new be,t=new be,n=new be){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new be){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(jo(e,s.x,r.x,o.x),jo(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ec=class extends gi{constructor(e=new q,t=new q,n=new q){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new q){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(jo(e,s.x,r.x,o.x),jo(e,s.y,r.y,o.y),jo(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fa=class extends gi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new be){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],d=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(hf(a,l.x,c.x,d.x,h.x),hf(a,l.y,c.y,d.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new be().fromArray(s))}return this}},Qh=Object.freeze({__proto__:null,ArcCurve:$l,CatmullRomCurve3:jl,CubicBezierCurve:ha,CubicBezierCurve3:Kl,EllipseCurve:go,LineCurve:ua,LineCurve3:Ql,QuadraticBezierCurve:da,QuadraticBezierCurve3:ec,SplineCurve:fa}),tc=class extends gi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Qh[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let d=l[c];n&&n.equals(d)||(t.push(d),n=d)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Qh[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},pa=class extends tc{constructor(e){super(),this.type="Path",this.currentPoint=new be,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ua(this.currentPoint.clone(),new be(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new da(this.currentPoint.clone(),new be(e,t),new be(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new ha(this.currentPoint.clone(),new be(e,t),new be(n,s),new be(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new fa(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(e+c,t+d,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new go(e,t,n,s,r,o,a,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let d=c.getPoint(1);return this.currentPoint.copy(d),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Zi=class extends pa{constructor(e){super(e),this.uuid=Er(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new pa().fromJSON(s))}return this}};function Lm(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=o0(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Om(i,e,r,t)),i.length>80*t){a=i[0],l=i[1];let d=a,h=l;for(let m=t;m<s;m+=t){let g=i[m],x=i[m+1];g<a&&(a=g),x<l&&(l=x),g>d&&(d=g),x>h&&(h=x)}c=Math.max(d-a,h-l),c=c!==0?32767/c:0}return ma(r,o,t,a,l,c,0),o}function o0(i,e,t,n,s){let r;if(s===Zm(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=uf(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=uf(o/n|0,i[o],i[o+1],r);return r&&xo(r,r.next)&&(xa(r),r=r.next),r}function _r(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(xo(t,t.next)||dn(t.prev,t,t.next)===0)){if(xa(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ma(i,e,t,n,s,r,o){if(!i)return;!o&&r&&Gm(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Nm(i,n,s,r):Dm(i)){e.push(l.i,i.i,c.i),xa(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Um(_r(i),e),ma(i,e,t,n,s,r,2)):o===2&&Fm(i,e,t,n,s,r):ma(_r(i),e,t,n,s,r,1);break}}}function Dm(i){let e=i.prev,t=i,n=i.next;if(dn(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,d=Math.min(s,r,o),h=Math.min(a,l,c),m=Math.max(s,r,o),g=Math.max(a,l,c),x=n.next;for(;x!==e;){if(x.x>=d&&x.x<=m&&x.y>=h&&x.y<=g&&Zo(s,a,r,l,o,c,x.x,x.y)&&dn(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function Nm(i,e,t,n){let s=i.prev,r=i,o=i.next;if(dn(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,d=s.y,h=r.y,m=o.y,g=Math.min(a,l,c),x=Math.min(d,h,m),E=Math.max(a,l,c),y=Math.max(d,h,m),_=eu(g,x,e,t,n),w=eu(E,y,e,t,n),C=i.prevZ,R=i.nextZ;for(;C&&C.z>=_&&R&&R.z<=w;){if(C.x>=g&&C.x<=E&&C.y>=x&&C.y<=y&&C!==s&&C!==o&&Zo(a,d,l,h,c,m,C.x,C.y)&&dn(C.prev,C,C.next)>=0||(C=C.prevZ,R.x>=g&&R.x<=E&&R.y>=x&&R.y<=y&&R!==s&&R!==o&&Zo(a,d,l,h,c,m,R.x,R.y)&&dn(R.prev,R,R.next)>=0))return!1;R=R.nextZ}for(;C&&C.z>=_;){if(C.x>=g&&C.x<=E&&C.y>=x&&C.y<=y&&C!==s&&C!==o&&Zo(a,d,l,h,c,m,C.x,C.y)&&dn(C.prev,C,C.next)>=0)return!1;C=C.prevZ}for(;R&&R.z<=w;){if(R.x>=g&&R.x<=E&&R.y>=x&&R.y<=y&&R!==s&&R!==o&&Zo(a,d,l,h,c,m,R.x,R.y)&&dn(R.prev,R,R.next)>=0)return!1;R=R.nextZ}return!0}function Um(i,e){let t=i;do{let n=t.prev,s=t.next.next;!xo(n,s)&&l0(n,t,t.next,s)&&ga(n,s)&&ga(s,n)&&(e.push(n.i,t.i,s.i),xa(t),xa(t.next),t=i=s),t=t.next}while(t!==i);return _r(t)}function Fm(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Xm(o,a)){let l=c0(o,a);o=_r(o,o.next),l=_r(l,l.next),ma(o,e,t,n,s,r,0),ma(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Om(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=o0(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Wm(c))}s.sort(Bm);for(let r=0;r<s.length;r++)t=zm(s[r],t);return t}function Bm(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function zm(i,e){let t=km(i,e);if(!t)return e;let n=c0(t,i);return _r(n,n.next),_r(t,t.next)}function km(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(xo(i,t))return t;do{if(xo(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,o=t.x<t.next.x?t:t.next,h===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,d=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&a0(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let h=Math.abs(s-t.y)/(n-t.x);ga(t,i)&&(h<d||h===d&&(t.x>o.x||t.x===o.x&&Hm(o,t)))&&(o=t,d=h)}t=t.next}while(t!==a);return o}function Hm(i,e){return dn(i.prev,i,e.prev)<0&&dn(e.next,i,i.next)<0}function Gm(i,e,t,n){let s=i;do s.z===0&&(s.z=eu(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Vm(s)}function Vm(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function eu(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Wm(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function a0(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Zo(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&a0(i,e,t,n,s,r,o,a)}function Xm(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!qm(i,e)&&(ga(i,e)&&ga(e,i)&&Ym(i,e)&&(dn(i.prev,i,e.prev)||dn(i,e.prev,e))||xo(i,e)&&dn(i.prev,i,i.next)>0&&dn(e.prev,e,e.next)>0)}function dn(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function xo(i,e){return i.x===e.x&&i.y===e.y}function l0(i,e,t,n){let s=Cl(dn(i,e,t)),r=Cl(dn(i,e,n)),o=Cl(dn(t,n,i)),a=Cl(dn(t,n,e));return!!(s!==r&&o!==a||s===0&&Rl(i,t,e)||r===0&&Rl(i,n,e)||o===0&&Rl(t,i,n)||a===0&&Rl(t,e,n))}function Rl(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Cl(i){return i>0?1:i<0?-1:0}function qm(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&l0(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function ga(i,e){return dn(i.prev,i,i.next)<0?dn(i,e,i.next)>=0&&dn(i,i.prev,e)>=0:dn(i,e,i.prev)<0||dn(i,i.next,e)<0}function Ym(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function c0(i,e){let t=tu(i.i,i.x,i.y),n=tu(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function uf(i,e,t,n){let s=tu(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function xa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function tu(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Zm(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var nu=class{static triangulate(e,t,n=2){return Lm(e,t,n)}},mr=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];df(e),ff(n,e);let o=e.length;t.forEach(df);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,ff(n,t[l]);let a=nu.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function df(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function ff(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var ys=class i extends yn{constructor(e=new Zi([new be(.5,.5),new be(-.5,.5),new be(-.5,-.5),new be(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new Zt(s,3)),this.setAttribute("uv",new Zt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,d=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,m=t.bevelEnabled!==void 0?t.bevelEnabled:!0,g=t.bevelThickness!==void 0?t.bevelThickness:.2,x=t.bevelSize!==void 0?t.bevelSize:g-.1,E=t.bevelOffset!==void 0?t.bevelOffset:0,y=t.bevelSegments!==void 0?t.bevelSegments:3,_=t.extrudePath,w=t.UVGenerator!==void 0?t.UVGenerator:Jm,C,R=!1,L,b,p,S;if(_){C=_.getSpacedPoints(d),R=!0,m=!1;let de=_.isCatmullRomCurve3?_.closed:!1;L=_.computeFrenetFrames(d,de),b=new q,p=new q,S=new q}m||(y=0,g=0,x=0,E=0);let O=a.extractPoints(c),I=O.shape,z=O.holes;!mr.isClockWise(I)&&(I=I.reverse());for(let de=0,me=z.length;de<me;de++){let Ae=z[de];mr.isClockWise(Ae)&&(z[de]=Ae.reverse())}function U(de){let Ae=10000000000000001e-36,Pe=de[0];for(let Te=1;Te<=de.length;Te++){let ct=Te%de.length,nt=de[ct],Dt=nt.x-Pe.x,kt=nt.y-Pe.y,ht=Dt*Dt+kt*kt,W=Math.max(Math.abs(nt.x),Math.abs(nt.y),Math.abs(Pe.x),Math.abs(Pe.y)),Jt=Ae*W*W;if(ht<=Jt){de.splice(ct,1),Te--;continue}Pe=nt}}U(I),z.forEach(U);let X=z.length,Z=I;for(let de=0;de<X;de++){let me=z[de];I=I.concat(me)}function re(de,me,Ae){return me||ft("ExtrudeGeometry: vec does not exist"),de.clone().addScaledVector(me,Ae)}let J=I.length;function ce(de,me,Ae){let Pe,Te,ct,nt=de.x-me.x,Dt=de.y-me.y,kt=Ae.x-de.x,ht=Ae.y-de.y,W=nt*nt+Dt*Dt,Jt=nt*ht-Dt*kt;if(Math.abs(Jt)>Number.EPSILON){let Re=Math.sqrt(W),rt=Math.sqrt(kt*kt+ht*ht),pe=me.x-Dt/Re,Et=me.y+nt/Re,st=Ae.x-ht/rt,mt=Ae.y+kt/rt,P=((st-pe)*ht-(mt-Et)*kt)/(nt*ht-Dt*kt);Pe=pe+nt*P-de.x,Te=Et+Dt*P-de.y;let T=Pe*Pe+Te*Te;if(T<=2)return new be(Pe,Te);ct=Math.sqrt(T/2)}else{let Re=!1;nt>Number.EPSILON?kt>Number.EPSILON&&(Re=!0):nt<-Number.EPSILON?kt<-Number.EPSILON&&(Re=!0):Math.sign(Dt)===Math.sign(ht)&&(Re=!0),Re?(Pe=-Dt,Te=nt,ct=Math.sqrt(W)):(Pe=nt,Te=Dt,ct=Math.sqrt(W/2))}return new be(Pe/ct,Te/ct)}let ne=[];for(let de=0,me=Z.length,Ae=me-1,Pe=de+1;de<me;de++,Ae++,Pe++)Ae===me&&(Ae=0),Pe===me&&(Pe=0),ne[de]=ce(Z[de],Z[Ae],Z[Pe]);let se=[],Ne,Ve=ne.concat();for(let de=0,me=X;de<me;de++){let Ae=z[de];Ne=[];for(let Pe=0,Te=Ae.length,ct=Te-1,nt=Pe+1;Pe<Te;Pe++,ct++,nt++)ct===Te&&(ct=0),nt===Te&&(nt=0),Ne[Pe]=ce(Ae[Pe],Ae[ct],Ae[nt]);se.push(Ne),Ve=Ve.concat(Ne)}let k;if(y===0)k=mr.triangulateShape(Z,z);else{let de=[],me=[];for(let Ae=0;Ae<y;Ae++){let Pe=Ae/y,Te=g*Math.cos(Pe*Math.PI/2),ct=x*Math.sin(Pe*Math.PI/2)+E;for(let nt=0,Dt=Z.length;nt<Dt;nt++){let kt=re(Z[nt],ne[nt],ct);Ze(kt.x,kt.y,-Te),Pe===0&&de.push(kt)}for(let nt=0,Dt=X;nt<Dt;nt++){let kt=z[nt];Ne=se[nt];let ht=[];for(let W=0,Jt=kt.length;W<Jt;W++){let Re=re(kt[W],Ne[W],ct);Ze(Re.x,Re.y,-Te),Pe===0&&ht.push(Re)}Pe===0&&me.push(ht)}}k=mr.triangulateShape(de,me)}let M=k.length,f=x+E;for(let de=0;de<J;de++){let me=m?re(I[de],Ve[de],f):I[de];R?(p.copy(L.normals[0]).multiplyScalar(me.x),b.copy(L.binormals[0]).multiplyScalar(me.y),S.copy(C[0]).add(p).add(b),Ze(S.x,S.y,S.z)):Ze(me.x,me.y,0)}for(let de=1;de<=d;de++)for(let me=0;me<J;me++){let Ae=m?re(I[me],Ve[me],f):I[me];R?(p.copy(L.normals[de]).multiplyScalar(Ae.x),b.copy(L.binormals[de]).multiplyScalar(Ae.y),S.copy(C[de]).add(p).add(b),Ze(S.x,S.y,S.z)):Ze(Ae.x,Ae.y,h/d*de)}for(let de=y-1;de>=0;de--){let me=de/y,Ae=g*Math.cos(me*Math.PI/2),Pe=x*Math.sin(me*Math.PI/2)+E;for(let Te=0,ct=Z.length;Te<ct;Te++){let nt=re(Z[Te],ne[Te],Pe);Ze(nt.x,nt.y,h+Ae)}for(let Te=0,ct=z.length;Te<ct;Te++){let nt=z[Te];Ne=se[Te];for(let Dt=0,kt=nt.length;Dt<kt;Dt++){let ht=re(nt[Dt],Ne[Dt],Pe);R?Ze(ht.x,ht.y+C[d-1].y,C[d-1].x+Ae):Ze(ht.x,ht.y,h+Ae)}}}K(),Ee();function K(){let de=s.length/3;if(m){let me=0,Ae=J*me;for(let Pe=0;Pe<M;Pe++){let Te=k[Pe];yt(Te[2]+Ae,Te[1]+Ae,Te[0]+Ae)}me=d+y*2,Ae=J*me;for(let Pe=0;Pe<M;Pe++){let Te=k[Pe];yt(Te[0]+Ae,Te[1]+Ae,Te[2]+Ae)}}else{for(let me=0;me<M;me++){let Ae=k[me];yt(Ae[2],Ae[1],Ae[0])}for(let me=0;me<M;me++){let Ae=k[me];yt(Ae[0]+J*d,Ae[1]+J*d,Ae[2]+J*d)}}n.addGroup(de,s.length/3-de,0)}function Ee(){let de=s.length/3,me=0;xe(Z,me),me+=Z.length;for(let Ae=0,Pe=z.length;Ae<Pe;Ae++){let Te=z[Ae];xe(Te,me),me+=Te.length}n.addGroup(de,s.length/3-de,1)}function xe(de,me){let Ae=de.length;for(;--Ae>=0;){let Pe=Ae,Te=Ae-1;Te<0&&(Te=de.length-1);for(let ct=0,nt=d+y*2;ct<nt;ct++){let Dt=J*ct,kt=J*(ct+1),ht=me+Pe+Dt,W=me+Te+Dt,Jt=me+Te+kt,Re=me+Pe+kt;qe(ht,W,Jt,Re)}}}function Ze(de,me,Ae){l.push(de),l.push(me),l.push(Ae)}function yt(de,me,Ae){vt(de),vt(me),vt(Ae);let Pe=s.length/3,Te=w.generateTopUV(n,s,Pe-3,Pe-2,Pe-1);St(Te[0]),St(Te[1]),St(Te[2])}function qe(de,me,Ae,Pe){vt(de),vt(me),vt(Pe),vt(me),vt(Ae),vt(Pe);let Te=s.length/3,ct=w.generateSideWallUV(n,s,Te-6,Te-3,Te-2,Te-1);St(ct[0]),St(ct[1]),St(ct[3]),St(ct[1]),St(ct[2]),St(ct[3])}function vt(de){s.push(l[de*3+0]),s.push(l[de*3+1]),s.push(l[de*3+2])}function St(de){r.push(de.x),r.push(de.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return $m(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Qh[s.type]().fromJSON(s)),new i(n,e.options)}},Jm={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],d=e[s*3+1];return[new be(r,o),new be(a,l),new be(c,d)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],d=e[n*3+1],h=e[n*3+2],m=e[s*3],g=e[s*3+1],x=e[s*3+2],E=e[r*3],y=e[r*3+1],_=e[r*3+2];return Math.abs(a-d)<Math.abs(o-c)?[new be(o,1-l),new be(c,1-h),new be(m,1-x),new be(E,1-_)]:[new be(a,1-l),new be(d,1-h),new be(g,1-x),new be(y,1-_)]}};function $m(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var cn=class i extends Jl{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Ji=class i extends yn{constructor(e=[new be(0,-.5),new be(.5,0),new be(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Ut(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],d=1/t,h=new q,m=new be,g=new q,x=new q,E=new q,y=0,_=0;for(let w=0;w<=e.length-1;w++)switch(w){case 0:y=e[w+1].x-e[w].x,_=e[w+1].y-e[w].y,g.x=_*1,g.y=-y,g.z=_*0,E.copy(g),g.normalize(),l.push(g.x,g.y,g.z);break;case e.length-1:E.normalize(),l.push(E.x,E.y,E.z);break;default:y=e[w+1].x-e[w].x,_=e[w+1].y-e[w].y,g.x=_*1,g.y=-y,g.z=_*0,x.copy(g),g.x+=E.x,g.y+=E.y,g.z+=E.z,g.normalize(),l.push(g.x,g.y,g.z),E.copy(x)}for(let w=0;w<=t;w++){let C=n+w*d*s,R=Math.sin(C),L=Math.cos(C);for(let b=0;b<=e.length-1;b++){h.x=e[b].x*R,h.y=e[b].y,h.z=e[b].x*L,o.push(h.x,h.y,h.z),m.x=w/t,m.y=b/(e.length-1),a.push(m.x,m.y);let p=l[3*b+0]*R,S=l[3*b+1],O=l[3*b+0]*L;c.push(p,S,O)}}for(let w=0;w<t;w++)for(let C=0;C<e.length-1;C++){let R=C+w*e.length,L=R,b=R+e.length,p=R+e.length+1,S=R+1;r.push(L,b,S),r.push(p,S,b)}this.setIndex(r),this.setAttribute("position",new Zt(o,3)),this.setAttribute("uv",new Zt(a,2)),this.setAttribute("normal",new Zt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var xi=class i extends yn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,d=l+1,h=e/a,m=t/l,g=[],x=[],E=[],y=[];for(let _=0;_<d;_++){let w=_*m-o;for(let C=0;C<c;C++){let R=C*h-r;x.push(R,-w,0),E.push(0,0,1),y.push(C/a),y.push(1-_/l)}}for(let _=0;_<l;_++)for(let w=0;w<a;w++){let C=w+c*_,R=w+c*(_+1),L=w+1+c*(_+1),b=w+1+c*_;g.push(C,R,b),g.push(R,L,b)}this.setIndex(g),this.setAttribute("position",new Zt(x,3)),this.setAttribute("normal",new Zt(E,3)),this.setAttribute("uv",new Zt(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Fi=class i extends yn{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,d=[],h=new q,m=new q,g=[],x=[],E=[],y=[];for(let _=0;_<=n;_++){let w=[],C=_/n,R=o+C*a,L=e*Math.cos(R),b=Math.sqrt(e*e-L*L),p=0;_===0&&o===0?p=.5/t:_===n&&l===Math.PI&&(p=-.5/t);for(let S=0;S<=t;S++){let O=S/t,I=s+O*r;h.x=-b*Math.cos(I),h.y=L,h.z=b*Math.sin(I),x.push(h.x,h.y,h.z),m.copy(h).normalize(),E.push(m.x,m.y,m.z),y.push(O+p,1-C),w.push(c++)}d.push(w)}for(let _=0;_<n;_++)for(let w=0;w<t;w++){let C=d[_][w+1],R=d[_][w],L=d[_+1][w],b=d[_+1][w+1];(_!==0||o>0)&&g.push(C,R,b),(_!==n-1||l<Math.PI)&&g.push(R,L,b)}this.setIndex(g),this.setAttribute("position",new Zt(x,3)),this.setAttribute("normal",new Zt(E,3)),this.setAttribute("uv",new Zt(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ii=class i extends yn{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],d=[],h=[],m=new q,g=new q,x=new q;for(let E=0;E<=n;E++){let y=o+E/n*a;for(let _=0;_<=s;_++){let w=_/s*r;g.x=(e+t*Math.cos(y))*Math.cos(w),g.y=(e+t*Math.cos(y))*Math.sin(w),g.z=t*Math.sin(y),c.push(g.x,g.y,g.z),m.x=e*Math.cos(w),m.y=e*Math.sin(w),x.subVectors(g,m).normalize(),d.push(x.x,x.y,x.z),h.push(_/s),h.push(E/n)}}for(let E=1;E<=n;E++)for(let y=1;y<=s;y++){let _=(s+1)*E+y-1,w=(s+1)*(E-1)+y-1,C=(s+1)*(E-1)+y,R=(s+1)*E+y;l.push(_,w,R),l.push(w,C,R)}this.setIndex(l),this.setAttribute("position",new Zt(c,3)),this.setAttribute("normal",new Zt(d,3)),this.setAttribute("uv",new Zt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Tr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(pf(s))s.isRenderTargetTexture?(xt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(pf(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function qn(i){let e={};for(let t=0;t<i.length;t++){let n=Tr(i[t]);for(let s in n)e[s]=n[s]}return e}function pf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function jm(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Uu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Wt.workingColorSpace}var h0={clone:Tr,merge:qn},Km=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,si=class extends Ns{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Km,this.fragmentShader=Qm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Tr(e.uniforms),this.uniformsGroups=jm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new it().setHex(s.value);break;case"v2":this.uniforms[n].value=new be().fromArray(s.value);break;case"v3":this.uniforms[n].value=new q().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Qt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new bt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Xt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},nc=class extends si{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Cn=class extends Ns{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new it(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new it(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ih,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xs,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var ic=class extends Ns{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Wf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},sc=class extends Ns{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function eo(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Il(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var zs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},rc=class extends zs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$h,endingEnd:$h}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case jh:r=e,a=2*t-n;break;case Kh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case jh:o=e,l=2*n-t;break;case Kh:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,d=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*d,this._offsetNext=o*d}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,d=this._offsetPrev,h=this._offsetNext,m=this._weightPrev,g=this._weightNext,x=(n-t)/(s-t),E=x*x,y=E*x,_=-m*y+2*m*E-m*x,w=(1+m)*y+(-1.5-2*m)*E+(-.5+m)*x+1,C=(-1-g)*y+(1.5+g)*E+.5*x,R=g*y-g*E;for(let L=0;L!==a;++L)r[L]=_*o[d+L]+w*o[c+L]+C*o[l+L]+R*o[h+L];return r}},oc=class extends zs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,d=(n-t)/(s-t),h=1-d;for(let m=0;m!==a;++m)r[m]=o[c+m]*h+o[l+m]*d;return r}},ac=class extends zs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},lc=class extends zs{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,d=this.inTangents,h=this.outTangents;if(!d||!h){let x=(n-t)/(s-t),E=1-x;for(let y=0;y!==a;++y)r[y]=o[c+y]*E+o[l+y]*x;return r}let m=a*2,g=e-1;for(let x=0;x!==a;++x){let E=o[c+x],y=o[l+x],_=g*m+x*2,w=h[_],C=h[_+1],R=e*m+x*2,L=d[R],b=d[R+1],p=tg(n,t,w,L,s);r[x]=u0(p,E,C,b,y)}return r}};function u0(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function eg(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function tg(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=u0(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=eg(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var _i=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=eo(t,this.TimeBufferType),this.values=eo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:eo(e.times,Array),values:eo(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Il(e.settings)&&(n.settings={inTangents:eo(e.settings.inTangents,Array),outTangents:eo(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ac(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new oc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new rc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new lc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Qo:t=this.InterpolantFactoryMethodDiscrete;break;case Wl:t=this.InterpolantFactoryMethodLinear;break;case Nl:t=this.InterpolantFactoryMethodSmooth;break;case Jh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return xt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Qo;case this.InterpolantFactoryMethodLinear:return Wl;case this.InterpolantFactoryMethodSmooth:return Nl;case this.InterpolantFactoryMethodBezier:return Jh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Il(this.settings)&&(mf(this.settings.inTangents,e),mf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Il(this.settings)&&(gf(this.settings.inTangents,e),gf(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ft("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ft("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){ft("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){ft("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Vp(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){ft("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Nl,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],d=e[a+1];if(c!==d&&(a!==1||c!==e[0]))if(s)l=!0;else{let h=a*n,m=h-n,g=h+n;for(let x=0;x!==n;++x){let E=t[h+x];if(E!==t[m+x]||E!==t[g+x]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*n,m=o*n;for(let g=0;g!==n;++g)t[m+g]=t[h+g]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Il(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function mf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function gf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}_i.prototype.ValueTypeName="";_i.prototype.TimeBufferType=Float32Array;_i.prototype.ValueBufferType=Float32Array;_i.prototype.DefaultInterpolation=Wl;var ks=class extends _i{constructor(e,t,n){super(e,t,n)}};ks.prototype.ValueTypeName="bool";ks.prototype.ValueBufferType=Array;ks.prototype.DefaultInterpolation=Qo;ks.prototype.InterpolantFactoryMethodLinear=void 0;ks.prototype.InterpolantFactoryMethodSmooth=void 0;var cc=class extends _i{constructor(e,t,n,s){super(e,t,n,s)}};cc.prototype.ValueTypeName="color";var hc=class extends _i{constructor(e,t,n,s){super(e,t,n,s)}};hc.prototype.ValueTypeName="number";var uc=class extends zs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let d=c+a;c!==d;c+=4)Ei.slerpFlat(r,0,o,c-a,o,c,l);return r}},_a=class extends _i{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new uc(this.times,this.values,this.getValueSize(),e)}};_a.prototype.ValueTypeName="quaternion";_a.prototype.InterpolantFactoryMethodSmooth=void 0;var Hs=class extends _i{constructor(e,t,n){super(e,t,n)}};Hs.prototype.ValueTypeName="string";Hs.prototype.ValueBufferType=Array;Hs.prototype.DefaultInterpolation=Qo;Hs.prototype.InterpolantFactoryMethodLinear=void 0;Hs.prototype.InterpolantFactoryMethodSmooth=void 0;var dc=class extends _i{constructor(e,t,n,s){super(e,t,n,s)}};dc.prototype.ValueTypeName="vector";var fc=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(d){a++,r===!1&&s.onStart!==void 0&&s.onStart(d,o,a),r=!0},this.itemEnd=function(d){o++,s.onProgress!==void 0&&s.onProgress(d,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,h){return c.push(d,h),this},this.removeHandler=function(d){let h=c.indexOf(d);return h!==-1&&c.splice(h,2),this},this.getHandler=function(d){for(let h=0,m=c.length;h<m;h+=2){let g=c[h],x=c[h+1];if(g.global&&(g.lastIndex=0),g.test(d))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},d0=new fc,pc=class{constructor(e){this.manager=e!==void 0?e:d0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};pc.DEFAULT_MATERIAL_NAME="__DEFAULT";var _o=class extends Fn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new it(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ya=class extends _o{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Fn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new it(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Zh=new Xt,xf=new q,_f=new q,va=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new be(512,512),this.mapType=ri,this.map=null,this.mapPass=null,this.matrix=new Xt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fs,this._frameExtents=new be(1,1),this._viewportCount=1,this._viewports=[new Qt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;xf.setFromMatrixPosition(e.matrixWorld),t.position.copy(xf),_f.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(_f),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Zh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Zh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===oo||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Zh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Pl=new q,Ll=new Ei,Vi=new q,Gs=class extends Fn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Xt,this.projectionMatrix=new Xt,this.projectionMatrixInverse=new Xt,this.coordinateSystem=wi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Pl,Ll,Vi),Vi.x===1&&Vi.y===1&&Vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Pl,Ll,Vi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Pl,Ll,Vi),Vi.x===1&&Vi.y===1&&Vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Pl,Ll,Vi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ls=new q,yf=new be,vf=new be,kn=class extends Gs{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=lo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Jo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return lo*2*Math.atan(Math.tan(Jo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ls.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ls.x,Ls.y).multiplyScalar(-e/Ls.z),Ls.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ls.x,Ls.y).multiplyScalar(-e/Ls.z)}getViewSize(e,t){return this.getViewBounds(e,yf,vf),t.subVectors(vf,yf)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Jo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var iu=class extends va{constructor(){super(new kn(90,1,.5,500)),this.isPointLightShadow=!0}},Vs=class extends _o{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new iu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ma=class extends Gs{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=d*this.view.offsetY,l=a-d*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},su=class extends va{constructor(){super(new Ma(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},yo=class extends _o{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Fn.DEFAULT_UP),this.updateMatrix(),this.target=new Fn,this.shadow=new su}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var to=-90,no=1,vo=class extends Fn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new kn(to,no,e,t);s.layers=this.layers,this.add(s);let r=new kn(to,no,e,t);r.layers=this.layers,this.add(r);let o=new kn(to,no,e,t);o.layers=this.layers,this.add(o);let a=new kn(to,no,e,t);a.layers=this.layers,this.add(a);let l=new kn(to,no,e,t);l.layers=this.layers,this.add(l);let c=new kn(to,no,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===wi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===oo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,d]=this.children,h=e.getRenderTarget(),m=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let E=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let y=!1;e.isWebGLRenderer===!0?y=e.state.buffers.depth.getReversed():y=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=E,e.setRenderTarget(n,5,s),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(h,m,g),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},mc=class extends kn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Fu="\\[\\]\\.:\\/",ng=new RegExp("["+Fu+"]","g"),Ou="[^"+Fu+"]",ig="[^"+Fu.replace("\\.","")+"]",sg=/((?:WC+[\/:])*)/.source.replace("WC",Ou),rg=/(WCOD+)?/.source.replace("WCOD",ig),og=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ou),ag=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ou),lg=new RegExp("^"+sg+rg+og+ag+"$"),cg=["material","materials","bones","map"],Dl=["__proto__","constructor","prototype"],ru=class{constructor(e,t,n){let s=n||ln.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ln=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ng,"")}static parseTrackName(e){let t=lg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);cg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){xt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Dl.includes(n)||Dl.includes(t.objectIndex)||Dl.includes(s)||Dl.includes(r)){ft("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ft("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ft("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===c){c=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ft("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ft("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){ft("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;ft("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){ft("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ln.Composite=ru;ln.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ln.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ln.prototype.GetterByBindingType=[ln.prototype._getValue_direct,ln.prototype._getValue_array,ln.prototype._getValue_arrayElement,ln.prototype._getValue_toArray];ln.prototype.SetterByBindingTypeAndVersioning=[[ln.prototype._setValue_direct,ln.prototype._setValue_direct_setNeedsUpdate,ln.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ln.prototype._setValue_array,ln.prototype._setValue_array_setNeedsUpdate,ln.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ln.prototype._setValue_arrayElement,ln.prototype._setValue_arrayElement_setNeedsUpdate,ln.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ln.prototype._setValue_fromArray,ln.prototype._setValue_fromArray_setNeedsUpdate,ln.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var yv=new Float32Array(1);var Mf=new Xt,yr=class{constructor(e,t,n=0,s=1/0){this.ray=new ra(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new ho,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):ft("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Mf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Mf),this}intersectObject(e,t=!0,n=[]){return ou(e,this,n,t),n.sort(Sf),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)ou(e[s],this,n,t);return n.sort(Sf),n}};function Sf(i,e){return i.distance-e.distance}function ou(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)ou(r[o],e,t,!0)}}var Vu=class Vu{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Vu.prototype.isMatrix2=!0;var au=Vu;function Bu(i,e,t,n){let s=hg(n);switch(t){case Eu:return i*e;case bc:return i*e/s.components*s.byteLength;case wc:return i*e/s.components*s.byteLength;case Xs:return i*e*2/s.components*s.byteLength;case Ec:return i*e*2/s.components*s.byteLength;case Tu:return i*e*3/s.components*s.byteLength;case Bi:return i*e*4/s.components*s.byteLength;case Tc:return i*e*4/s.components*s.byteLength;case Ra:case Ca:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ia:case Pa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Rc:case Ic:return Math.max(i,16)*Math.max(e,8)/4;case Ac:case Cc:return Math.max(i,8)*Math.max(e,8)/2;case Pc:case Lc:case Nc:case Uc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Dc:case La:case Fc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Oc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Bc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case zc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case kc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Hc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Gc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Vc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Wc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Xc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case qc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Yc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Zc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Jc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case $c:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case jc:case Kc:case Qc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case eh:case th:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Da:case nh:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function hg(i){switch(i){case ri:case Mu:return{byteLength:1,components:1};case bo:case Su:case oi:return{byteLength:2,components:1};case Mc:case Sc:return{byteLength:2,components:4};case Oi:case vc:case Kn:return{byteLength:4,components:1};case bu:case wu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?xt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function N0(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function xg(i){let e=new WeakMap;function t(l,c){let d=l.array,h=l.usage,m=d.byteLength,g=i.createBuffer();i.bindBuffer(c,g),i.bufferData(c,d,h),l.onUploadCallback();let x;if(d instanceof Float32Array)x=i.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)x=i.HALF_FLOAT;else if(d instanceof Uint16Array)x=i.UNSIGNED_SHORT;else if(d instanceof Int16Array)x=i.SHORT;else if(d instanceof Uint32Array)x=i.UNSIGNED_INT;else if(d instanceof Int32Array)x=i.INT;else if(d instanceof Int8Array)x=i.BYTE;else if(d instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:g,type:x,bytesPerElement:d.BYTES_PER_ELEMENT,version:l.version,size:m}}function n(l,c,d){let h=c.array,m=c.updateRanges;if(i.bindBuffer(d,l),m.length===0)i.bufferSubData(d,0,h);else{m.sort(s);let g=0;for(let x=1;x<m.length;x++){let E=m[g],y=m[x];y.start<=E.start+E.count+1?E.count=Math.max(E.count,y.start+y.count-E.start):(++g,m[g]=y)}m.length=g+1;for(let x=0,E=m.length;x<E;x++){let y=m[x];i.bufferSubData(d,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=e.get(l);(!h||h.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let d=e.get(l);if(d===void 0)e.set(l,t(l,c));else if(d.version<l.version){if(d.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(d.buffer,l,c),d.version=l.version}}return{get:r,remove:o,update:a}}var _g=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,yg=`#ifdef USE_ALPHAHASH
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
#endif`,vg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Mg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Sg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,bg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,wg=`#ifdef USE_AOMAP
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
#endif`,Eg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Tg=`#ifdef USE_BATCHING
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
#endif`,Ag=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Rg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Cg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ig=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Pg=`#ifdef USE_IRIDESCENCE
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
#endif`,Lg=`#ifdef USE_BUMPMAP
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
#endif`,Dg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ng=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ug=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Fg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Og=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Bg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,zg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,kg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Hg=`#define PI 3.141592653589793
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
} // validated`,Gg=`vec3 transformedNormal = objectNormal;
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
#endif`,Vg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Wg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Xg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,qg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Yg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Zg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Jg=`#ifdef USE_ENVMAP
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
#endif`,$g=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,jg=`#ifdef USE_ENVMAP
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
#endif`,Kg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Qg=`#ifdef USE_ENVMAP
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
#endif`,ex=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,tx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,nx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ix=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,sx=`#ifdef USE_GRADIENTMAP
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
}`,rx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ox=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ax=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,cx=`#ifdef USE_ANISOTROPY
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
#endif`,hx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ux=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,dx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,fx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,px=`PhysicalMaterial material;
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
#endif`,mx=`uniform sampler2D dfgLUT;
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
}`,gx=`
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
#endif`,xx=`#if defined( RE_IndirectDiffuse )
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
#endif`,_x=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,yx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,vx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Mx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,wx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ex=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Tx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ax=`#if defined( USE_POINTS_UV )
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
#endif`,Rx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Cx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ix=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Px=`#if defined( USE_MORPHCOLORS )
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
#endif`,Lx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dx=`#ifdef USE_MORPHTARGETS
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
#endif`,Nx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ux=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Fx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ox=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,kx=`#ifdef USE_NORMALMAP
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
#endif`,Hx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Gx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Vx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Wx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Xx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,qx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Yx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Zx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Jx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$x=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,jx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Kx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Qx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,e_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,t_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,n_=`float getShadowMask() {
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
}`,i_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,s_=`#ifdef USE_SKINNING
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
#endif`,r_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,o_=`#ifdef USE_SKINNING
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
#endif`,a_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,l_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,c_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,h_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,u_=`#ifdef USE_TRANSMISSION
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
#endif`,d_=`#ifdef USE_TRANSMISSION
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
#endif`,f_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,p_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,m_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,g_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,x_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,__=`uniform sampler2D t2D;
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
}`,y_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,v_=`uniform float backgroundBlurriness;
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
}`,M_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,S_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,b_=`#include <common>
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
}`,w_=`#if DEPTH_PACKING == 3200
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
}`,E_=`#define DISTANCE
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
}`,T_=`#define DISTANCE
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
}`,A_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,R_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,C_=`uniform float scale;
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
}`,I_=`uniform vec3 diffuse;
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
}`,P_=`#include <common>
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
}`,L_=`uniform vec3 diffuse;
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
}`,D_=`#define LAMBERT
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
}`,N_=`#define LAMBERT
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
}`,U_=`#define MATCAP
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
}`,F_=`#define MATCAP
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
}`,O_=`#define NORMAL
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
}`,B_=`#define NORMAL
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
}`,z_=`#define PHONG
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
}`,k_=`#define PHONG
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
}`,H_=`#define STANDARD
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
}`,G_=`#define STANDARD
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
}`,V_=`#define TOON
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
}`,W_=`#define TOON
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
}`,X_=`uniform float size;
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
}`,q_=`uniform vec3 diffuse;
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
}`,Y_=`#include <common>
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
}`,Z_=`uniform vec3 color;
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
}`,J_=`uniform float rotation;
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
}`,$_=`uniform vec3 diffuse;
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
}`,Ft={alphahash_fragment:_g,alphahash_pars_fragment:yg,alphamap_fragment:vg,alphamap_pars_fragment:Mg,alphatest_fragment:Sg,alphatest_pars_fragment:bg,aomap_fragment:wg,aomap_pars_fragment:Eg,batching_pars_vertex:Tg,batching_vertex:Ag,begin_vertex:Rg,beginnormal_vertex:Cg,bsdfs:Ig,iridescence_fragment:Pg,bumpmap_pars_fragment:Lg,clipping_planes_fragment:Dg,clipping_planes_pars_fragment:Ng,clipping_planes_pars_vertex:Ug,clipping_planes_vertex:Fg,color_fragment:Og,color_pars_fragment:Bg,color_pars_vertex:zg,color_vertex:kg,common:Hg,defaultnormal_vertex:Gg,displacementmap_pars_vertex:Vg,displacementmap_vertex:Wg,emissivemap_fragment:Xg,emissivemap_pars_fragment:qg,colorspace_fragment:Yg,colorspace_pars_fragment:Zg,envmap_fragment:Jg,envmap_common_pars_fragment:$g,envmap_pars_fragment:jg,envmap_pars_vertex:Kg,envmap_physical_pars_fragment:cx,envmap_vertex:Qg,fog_vertex:ex,fog_pars_vertex:tx,fog_fragment:nx,fog_pars_fragment:ix,gradientmap_pars_fragment:sx,lightmap_pars_fragment:rx,lights_lambert_fragment:ox,lights_lambert_pars_fragment:ax,lights_pars_begin:lx,lights_toon_fragment:hx,lights_toon_pars_fragment:ux,lights_phong_fragment:dx,lights_phong_pars_fragment:fx,lights_physical_fragment:px,lights_physical_pars_fragment:mx,lights_fragment_begin:gx,lights_fragment_maps:xx,lights_fragment_end:_x,lightprobes_pars_fragment:yx,logdepthbuf_fragment:vx,logdepthbuf_pars_fragment:Mx,logdepthbuf_pars_vertex:Sx,logdepthbuf_vertex:bx,map_fragment:wx,map_pars_fragment:Ex,map_particle_fragment:Tx,map_particle_pars_fragment:Ax,metalnessmap_fragment:Rx,metalnessmap_pars_fragment:Cx,morphinstance_vertex:Ix,morphcolor_vertex:Px,morphnormal_vertex:Lx,morphtarget_pars_vertex:Dx,morphtarget_vertex:Nx,normal_fragment_begin:Ux,normal_fragment_maps:Fx,normal_pars_fragment:Ox,normal_pars_vertex:Bx,normal_vertex:zx,normalmap_pars_fragment:kx,clearcoat_normal_fragment_begin:Hx,clearcoat_normal_fragment_maps:Gx,clearcoat_pars_fragment:Vx,iridescence_pars_fragment:Wx,opaque_fragment:Xx,packing:qx,premultiplied_alpha_fragment:Yx,project_vertex:Zx,dithering_fragment:Jx,dithering_pars_fragment:$x,roughnessmap_fragment:jx,roughnessmap_pars_fragment:Kx,shadowmap_pars_fragment:Qx,shadowmap_pars_vertex:e_,shadowmap_vertex:t_,shadowmask_pars_fragment:n_,skinbase_vertex:i_,skinning_pars_vertex:s_,skinning_vertex:r_,skinnormal_vertex:o_,specularmap_fragment:a_,specularmap_pars_fragment:l_,tonemapping_fragment:c_,tonemapping_pars_fragment:h_,transmission_fragment:u_,transmission_pars_fragment:d_,uv_pars_fragment:f_,uv_pars_vertex:p_,uv_vertex:m_,worldpos_vertex:g_,background_vert:x_,background_frag:__,backgroundCube_vert:y_,backgroundCube_frag:v_,cube_vert:M_,cube_frag:S_,depth_vert:b_,depth_frag:w_,distance_vert:E_,distance_frag:T_,equirect_vert:A_,equirect_frag:R_,linedashed_vert:C_,linedashed_frag:I_,meshbasic_vert:P_,meshbasic_frag:L_,meshlambert_vert:D_,meshlambert_frag:N_,meshmatcap_vert:U_,meshmatcap_frag:F_,meshnormal_vert:O_,meshnormal_frag:B_,meshphong_vert:z_,meshphong_frag:k_,meshphysical_vert:H_,meshphysical_frag:G_,meshtoon_vert:V_,meshtoon_frag:W_,points_vert:X_,points_frag:q_,shadow_vert:Y_,shadow_frag:Z_,sprite_vert:J_,sprite_frag:$_},Oa=class extends Xn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new aa(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new mi(5,5,5),r=new si({name:"CubemapFromEquirect",uniforms:Tr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:On,blending:Mr});r.uniforms.tEquirect.value=t;let o=new Pt(s,r),a=t.minFilter;return t.minFilter===br&&(t.minFilter=$n),new vo(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},ah=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new vo(1,10,null),this._boxMesh=new Pt(new mi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===vs||e.mapping===Ws?(this._cubemapMaterial===null&&(this._cubemapMaterial=p0(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=f0(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=p0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=f0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function lh(i,e,t){return new Oa(i,{minFilter:br,generateMipmaps:e,type:oi,colorSpace:gr,depthBuffer:t})}function Eo(i,e,t){return new si({name:i,uniforms:e,vertexShader:Ft.cube_vert,fragmentShader:t,side:On,blending:Mr,depthTest:!1,depthWrite:!1})}function f0(i){return Eo(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function p0(i){return Eo(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var j_=256,m0=256,K_=512,qu=class{constructor(e){this._cubeMapGenerator=new ah(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Na(6/r),16),j_),a=Math.min(2*o,m0),l=2/a,c=2/o,d=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=lh(o,!1,!1),n.texture.minFilter=$n);let h=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Q_());let m=this._blurMaterial.uniforms;return m.envMap.value=h.texture,m.falloff.value=-.5/(d*d),m.level.value=Math.log2(h.width/a),m.sourceSize.value=a,m.radius.value=o>16?Math.ceil(4*d/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===vs||e.mapping===Ws?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Na(s),m0),K_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=lh(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Q_(){return Eo("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Xe={common:{diffuse:{value:new it(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new bt},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new bt}},envmap:{envMap:{value:null},envMapRotation:{value:new bt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new bt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new bt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new bt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new bt},normalScale:{value:new be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new bt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new bt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new bt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new bt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new it(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new it(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0},uvTransform:{value:new bt}},sprite:{diffuse:{value:new it(16777215)},opacity:{value:1},center:{value:new be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new bt},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0}}},Qi={basic:{uniforms:qn([Xe.common,Xe.specularmap,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.fog]),vertexShader:Ft.meshbasic_vert,fragmentShader:Ft.meshbasic_frag},lambert:{uniforms:qn([Xe.common,Xe.specularmap,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.fog,Xe.lights,{emissive:{value:new it(0)},envMapIntensity:{value:1}}]),vertexShader:Ft.meshlambert_vert,fragmentShader:Ft.meshlambert_frag},phong:{uniforms:qn([Xe.common,Xe.specularmap,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.fog,Xe.lights,{emissive:{value:new it(0)},specular:{value:new it(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ft.meshphong_vert,fragmentShader:Ft.meshphong_frag},standard:{uniforms:qn([Xe.common,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.roughnessmap,Xe.metalnessmap,Xe.fog,Xe.lights,{emissive:{value:new it(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ft.meshphysical_vert,fragmentShader:Ft.meshphysical_frag},toon:{uniforms:qn([Xe.common,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.gradientmap,Xe.fog,Xe.lights,{emissive:{value:new it(0)}}]),vertexShader:Ft.meshtoon_vert,fragmentShader:Ft.meshtoon_frag},matcap:{uniforms:qn([Xe.common,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.fog,{matcap:{value:null}}]),vertexShader:Ft.meshmatcap_vert,fragmentShader:Ft.meshmatcap_frag},points:{uniforms:qn([Xe.points,Xe.fog]),vertexShader:Ft.points_vert,fragmentShader:Ft.points_frag},dashed:{uniforms:qn([Xe.common,Xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ft.linedashed_vert,fragmentShader:Ft.linedashed_frag},depth:{uniforms:qn([Xe.common,Xe.displacementmap]),vertexShader:Ft.depth_vert,fragmentShader:Ft.depth_frag},normal:{uniforms:qn([Xe.common,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,{opacity:{value:1}}]),vertexShader:Ft.meshnormal_vert,fragmentShader:Ft.meshnormal_frag},sprite:{uniforms:qn([Xe.sprite,Xe.fog]),vertexShader:Ft.sprite_vert,fragmentShader:Ft.sprite_frag},background:{uniforms:{uvTransform:{value:new bt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ft.background_vert,fragmentShader:Ft.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new bt}},vertexShader:Ft.backgroundCube_vert,fragmentShader:Ft.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ft.cube_vert,fragmentShader:Ft.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ft.equirect_vert,fragmentShader:Ft.equirect_frag},distance:{uniforms:qn([Xe.common,Xe.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ft.distance_vert,fragmentShader:Ft.distance_frag},shadow:{uniforms:qn([Xe.lights,Xe.fog,{color:{value:new it(0)},opacity:{value:1}}]),vertexShader:Ft.shadow_vert,fragmentShader:Ft.shadow_frag}};Qi.physical={uniforms:qn([Qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new bt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new bt},clearcoatNormalScale:{value:new be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new bt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new bt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new bt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new bt},sheen:{value:0},sheenColor:{value:new it(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new bt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new bt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new bt},transmissionSamplerSize:{value:new be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new bt},attenuationDistance:{value:0},attenuationColor:{value:new it(0)},specularColor:{value:new it(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new bt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new bt},anisotropyVector:{value:new be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new bt}}]),vertexShader:Ft.meshphysical_vert,fragmentShader:Ft.meshphysical_frag};var rh={r:0,b:0,g:0},ey=new Xt,U0=new bt;U0.set(-1,0,0,0,1,0,0,0,1);function ty(i,e,t,n,s,r){let o=new it(0),a=s===!0?0:1,l,c,d=null,h=0,m=null,g=new WeakMap,x=null;function E(L){let b=L.isScene===!0?L.background:null;if(b&&b.isTexture){let p=b.mapping;(p===vs||p===Ws||p===Ta||p===Aa)&&L.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=y(L):b=e.get(b)}return b}function y(L){let b=L.background,p=g.get(L);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},g.set(L,p));let S=L.backgroundBlurriness;if(p.texture!==b||p.version!==b.pmremVersion||p.blurriness!==S){let O=b.image;if(!(O&&(b.isCubeTexture===!0?O.length===6&&O.includes(void 0)===!1:O.height>0)))return null;x===null&&(x=new qu(i)),p.renderTarget=x.fromTexture(b,S,p.renderTarget),p.texture!==b&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),b.addEventListener("dispose",p.onTextureDispose),p.texture=b),p.version=b.pmremVersion,p.blurriness=S}return p.renderTarget.texture}function _(L){let b=!1,p=E(L);p===null?C(o,a):p&&p.isColor&&(C(p,1),b=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function w(L,b){let p=E(b);p&&p.isCubeTexture?(c===void 0&&(c=new Pt(new mi(1,1,1),new si({name:"BackgroundCubeMaterial",uniforms:Tr(Qi.backgroundCube.uniforms),vertexShader:Qi.backgroundCube.vertexShader,fragmentShader:Qi.backgroundCube.fragmentShader,side:On,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,O,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=p,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ey.makeRotationFromEuler(b.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(U0),c.material.toneMapped=Wt.getTransfer(p.colorSpace)!==$t,(d!==p||h!==p.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,d=p,h=p.version,m=i.toneMapping),c.layers.enableAll(),L.unshift(c,c.geometry,c.material,0,0,null)):p&&p.isTexture&&(l===void 0&&(l=new Pt(new xi(2,2),new si({name:"BackgroundMaterial",uniforms:Tr(Qi.background.uniforms),vertexShader:Qi.background.vertexShader,fragmentShader:Qi.background.fragmentShader,side:yi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=Wt.getTransfer(p.colorSpace)!==$t,p.matrixAutoUpdate===!0&&p.updateMatrix(),l.material.uniforms.uvTransform.value.copy(p.matrix),(d!==p||h!==p.version||m!==i.toneMapping)&&(l.material.needsUpdate=!0,d=p,h=p.version,m=i.toneMapping),l.layers.enableAll(),L.unshift(l,l.geometry,l.material,0,0,null))}function C(L,b){L.getRGB(rh,Uu(i)),t.buffers.color.setClear(rh.r,rh.g,rh.b,b,r)}function R(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),g=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return o},setClearColor:function(L,b=1){o.set(L),a=b,C(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(L){a=L,C(o,a)},render:_,addToRenderList:w,dispose:R}}function ny(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=m(null),r=s,o=!1;function a(z,Y,U,X,Z){let re=!1,J=h(z,X,U,Y);r!==J&&(r=J,c(r.object)),re=g(z,X,U,Z),re&&x(z,X,U,Z),Z!==null&&e.update(Z,i.ELEMENT_ARRAY_BUFFER),(re||o)&&(o=!1,R(z,Y,U,X),Z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(Z).buffer))}function l(){return i.createVertexArray()}function c(z){return i.bindVertexArray(z)}function d(z){return i.deleteVertexArray(z)}function h(z,Y,U,X){let Z=X.wireframe===!0,re=n[Y.id];re===void 0&&(re={},n[Y.id]=re);let J=z.isInstancedMesh===!0?z.id:0,ce=re[J];ce===void 0&&(ce={},re[J]=ce);let ne=ce[U.id];ne===void 0&&(ne={},ce[U.id]=ne);let se=ne[Z];return se===void 0&&(se=m(l()),ne[Z]=se),se}function m(z){let Y=[],U=[],X=[];for(let Z=0;Z<t;Z++)Y[Z]=0,U[Z]=0,X[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Y,enabledAttributes:U,attributeDivisors:X,object:z,attributes:{},index:null}}function g(z,Y,U,X){let Z=r.attributes,re=Y.attributes,J=0,ce=U.getAttributes();for(let ne in ce)if(ce[ne].location>=0){let Ne=Z[ne],Ve=re[ne];if(Ve===void 0&&(ne==="instanceMatrix"&&z.instanceMatrix&&(Ve=z.instanceMatrix),ne==="instanceColor"&&z.instanceColor&&(Ve=z.instanceColor)),Ne===void 0||Ne.attribute!==Ve||Ve&&Ne.data!==Ve.data)return!0;J++}return r.attributesNum!==J||r.index!==X}function x(z,Y,U,X){let Z={},re=Y.attributes,J=0,ce=U.getAttributes();for(let ne in ce)if(ce[ne].location>=0){let Ne=re[ne];Ne===void 0&&(ne==="instanceMatrix"&&z.instanceMatrix&&(Ne=z.instanceMatrix),ne==="instanceColor"&&z.instanceColor&&(Ne=z.instanceColor));let Ve={};Ve.attribute=Ne,Ne&&Ne.data&&(Ve.data=Ne.data),Z[ne]=Ve,J++}r.attributes=Z,r.attributesNum=J,r.index=X}function E(){let z=r.newAttributes;for(let Y=0,U=z.length;Y<U;Y++)z[Y]=0}function y(z){_(z,0)}function _(z,Y){let U=r.newAttributes,X=r.enabledAttributes,Z=r.attributeDivisors;U[z]=1,X[z]===0&&(i.enableVertexAttribArray(z),X[z]=1),Z[z]!==Y&&(i.vertexAttribDivisor(z,Y),Z[z]=Y)}function w(){let z=r.newAttributes,Y=r.enabledAttributes;for(let U=0,X=Y.length;U<X;U++)Y[U]!==z[U]&&(i.disableVertexAttribArray(U),Y[U]=0)}function C(z,Y,U,X,Z,re,J){J===!0?i.vertexAttribIPointer(z,Y,U,Z,re):i.vertexAttribPointer(z,Y,U,X,Z,re)}function R(z,Y,U,X){E();let Z=X.attributes,re=U.getAttributes(),J=Y.defaultAttributeValues;for(let ce in re){let ne=re[ce];if(ne.location>=0){let se=Z[ce];if(se===void 0&&(ce==="instanceMatrix"&&z.instanceMatrix&&(se=z.instanceMatrix),ce==="instanceColor"&&z.instanceColor&&(se=z.instanceColor)),se!==void 0){let Ne=se.normalized,Ve=se.itemSize,k=e.get(se);if(k===void 0)continue;let M=k.buffer,f=k.type,K=k.bytesPerElement,Ee=f===i.INT||f===i.UNSIGNED_INT||se.gpuType===vc;if(se.isInterleavedBufferAttribute){let xe=se.data,Ze=xe.isInterleavedBuffer===!0?xe.stride:xe.itemSize,yt=se.offset;if(xe.isInstancedInterleavedBuffer||xe.isInstancedBufferAttribute){for(let qe=0;qe<ne.locationSize;qe++)_(ne.location+qe,xe.meshPerAttribute);z.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=xe.meshPerAttribute*xe.count)}else for(let qe=0;qe<ne.locationSize;qe++)y(ne.location+qe);i.bindBuffer(i.ARRAY_BUFFER,M);for(let qe=0;qe<ne.locationSize;qe++)C(ne.location+qe,Ve/ne.locationSize,f,Ne,Ze*K,(yt+Ve/ne.locationSize*qe)*K,Ee)}else{if(se.isInstancedBufferAttribute){for(let xe=0;xe<ne.locationSize;xe++)_(ne.location+xe,se.meshPerAttribute);z.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let xe=0;xe<ne.locationSize;xe++)y(ne.location+xe);i.bindBuffer(i.ARRAY_BUFFER,M);for(let xe=0;xe<ne.locationSize;xe++)C(ne.location+xe,Ve/ne.locationSize,f,Ne,Ve*K,Ve/ne.locationSize*xe*K,Ee)}}else if(J!==void 0){let Ne=J[ce];if(Ne!==void 0)switch(Ne.length){case 2:i.vertexAttrib2fv(ne.location,Ne);break;case 3:i.vertexAttrib3fv(ne.location,Ne);break;case 4:i.vertexAttrib4fv(ne.location,Ne);break;default:i.vertexAttrib1fv(ne.location,Ne)}}}}w()}function L(){O();for(let z in n){let Y=n[z];for(let U in Y){let X=Y[U];for(let Z in X){let re=X[Z];for(let J in re)d(re[J].object),delete re[J];delete X[Z]}}delete n[z]}}function b(z){if(n[z.id]===void 0)return;let Y=n[z.id];for(let U in Y){let X=Y[U];for(let Z in X){let re=X[Z];for(let J in re)d(re[J].object),delete re[J];delete X[Z]}}delete n[z.id]}function p(z){for(let Y in n){let U=n[Y];for(let X in U){let Z=U[X];if(Z[z.id]===void 0)continue;let re=Z[z.id];for(let J in re)d(re[J].object),delete re[J];delete Z[z.id]}}}function S(z){for(let Y in n){let U=n[Y],X=z.isInstancedMesh===!0?z.id:0,Z=U[X];if(Z!==void 0){for(let re in Z){let J=Z[re];for(let ce in J)d(J[ce].object),delete J[ce];delete Z[re]}delete U[X],Object.keys(U).length===0&&delete n[Y]}}}function O(){I(),o=!0,r!==s&&(r=s,c(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:O,resetDefaultState:I,dispose:L,releaseStatesOfGeometry:b,releaseStatesOfObject:S,releaseStatesOfProgram:p,initAttributes:E,enableAttribute:y,disableUnusedAttributes:w}}function iy(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,d){d!==0&&(i.drawArraysInstanced(n,l,c,d),t.update(c,n,d))}function a(l,c,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,d);let m=0;for(let g=0;g<d;g++)m+=c[g];t.update(m,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function sy(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let p=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(p){return!(p!==Bi&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(p){let S=p===oi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(p!==ri&&p!==Kn&&!S&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",d=l(c);d!==c&&(xt("WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),m=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&xt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&xt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),E=i.getParameter(i.MAX_TEXTURE_SIZE),y=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),_=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),C=i.getParameter(i.MAX_VARYING_VECTORS),R=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),L=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:m,reversedDepthBuffer:h,maxTextures:g,maxVertexTextures:x,maxTextureSize:E,maxCubemapSize:y,maxAttributes:_,maxVertexUniforms:w,maxVaryings:C,maxFragmentUniforms:R,maxSamples:L,samples:b}}function ry(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Ui,a=new bt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,m){let g=h.length!==0||m||n!==0||s;return s=m,n=h.length,g},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,m){t=d(h,m,0)},this.setState=function(h,m,g){let x=h.clippingPlanes,E=h.clipIntersection,y=h.clipShadows,_=i.get(h);if(!s||x===null||x.length===0||r&&!y)r?d(null):c();else{let w=r?0:n,C=w*4,R=_.clippingState||null;l.value=R,R=d(x,m,C,g);for(let L=0;L!==C;++L)R[L]=t[L];_.clippingState=R,this.numIntersection=E?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(h,m,g,x){let E=h!==null?h.length:0,y=null;if(E!==0){if(y=l.value,x!==!0||y===null){let _=g+E*4,w=m.matrixWorldInverse;a.getNormalMatrix(w),(y===null||y.length<_)&&(y=new Float32Array(_));for(let C=0,R=g;C!==E;++C,R+=4)o.copy(h[C]).applyMatrix4(w,a),o.normal.toArray(y,R),y[R+3]=o.constant}l.value=y,l.needsUpdate=!0}return e.numPlanes=E,e.numIntersection=0,y}}var g0=256,oy=3,ay=20,F0=256,O0=16,ly=3,cy=new q,hy=new it,ch=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ah(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=cy}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),d=this._getSourceTarget(!0);t>0&&(d.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,m=l.autoClearColor,g=l.autoClearDepth,x=l.autoClearStencil,E=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,E===null&&(e.background=l.getClearColor(hy));let y=new vo(n,s,d);return y.position.copy(a),y.update(l,e),l.autoClear=h,l.autoClearColor=m,l.autoClearDepth=g,l.autoClearStencil=x,e.background=E,t>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(g0,Na(e))}_fromTexture(e,t){e.mapping===vs||e.mapping===Ws?this._setSize(e.image.length===0?g0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=lh(e,!1,!1),n=Math.log2(e)-oy;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=lh(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=uy(),this._integrationMaterial=dy());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/O0);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-ly)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(F0*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=fy());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function uy(){return Eo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${F0}u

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
	`)}function dy(){return Eo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:O0}},`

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
	`)}function fy(){return Eo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ay}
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
	`)}function py(i){let e=new WeakMap,t=new WeakMap,n=null;function s(m,g=!1){return m==null?null:g?o(m):r(m)}function r(m){if(m&&m.isTexture){let g=m.mapping;if(g===Ta||g===Aa)if(e.has(m)){let x=e.get(m).texture;return a(x,m.mapping)}else{let x=m.image;if(x&&x.height>0){let E=new Oa(x.height);return E.fromEquirectangularTexture(i,m),e.set(m,E),m.addEventListener("dispose",c),a(E.texture,m.mapping)}else return null}}return m}function o(m){if(m&&m.isTexture&&m.isPMREMTexture!==!0){let g=m.mapping,x=g===Ta||g===Aa,E=g===vs||g===Ws;if(x||E){let y=t.get(m),_=y!==void 0?y.texture.pmremVersion:0;if(m.isRenderTargetTexture&&m.pmremVersion!==_)return n===null&&(n=new ch(i)),y=x?n.fromEquirectangular(m,y):n.fromCubemap(m,y),y.texture.pmremVersion=m.pmremVersion,t.set(m,y),y.texture;if(y!==void 0)return y.texture;{let w=m.image;return x&&w&&w.height>0||E&&w&&l(w)?(n===null&&(n=new ch(i)),y=x?n.fromEquirectangular(m):n.fromCubemap(m),y.texture.pmremVersion=m.pmremVersion,t.set(m,y),m.addEventListener("dispose",d),y.texture):null}}}return m}function a(m,g){return g===Ta?m.mapping=vs:g===Aa&&(m.mapping=Ws),m}function l(m){let g=0,x=6;for(let E=0;E<x;E++)m[E]!==void 0&&g++;return g===x}function c(m){let g=m.target;g.removeEventListener("dispose",c);let x=e.get(g);x!==void 0&&(e.delete(g),x.dispose())}function d(m){let g=m.target;g.removeEventListener("dispose",d);let x=t.get(g);x!==void 0&&(t.delete(g),x.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function my(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Xi("WebGLRenderer: "+n+" extension not supported."),s}}}function gy(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(x=>delete s[x]);function a(x){l(x.target)}function l(x){x.index!==null&&e.remove(x.index);for(let y in x.attributes)e.remove(x.attributes[y]);x.removeEventListener("dispose",a),delete s[x.id],o.unregister(x);let E=r.get(x);E&&(e.remove(E),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function c(x,E){return s[E.id]!==void 0||(E.addEventListener("dispose",a),s[E.id]=new WeakRef(E),o.register(E,E.id,E),t.memory.geometries++),E}function d(x){let E=x.attributes;for(let y in E)e.update(E[y],i.ARRAY_BUFFER)}function h(x){let E=x.index,y=x.attributes.position,_=0;if(y===void 0)return;let w=E!==null?E.count:y.count-1,C=y.count>=65535?po:fo,R=new C(Math.ceil(w/3)*6,1),L=R.array;if(E!==null){let p=E.array;_=E.version;for(let S=0,O=0;S<w;S+=3){let I=p[S+0],z=p[S+1],Y=p[S+2];L[O++]=I,L[O++]=z,L[O++]=z,L[O++]=Y,L[O++]=Y,L[O++]=I}}else{_=y.version;for(let p=0,S=0;p<w;p+=3){let O=p+0,I=p+1,z=p+2;L[S++]=O,L[S++]=I,L[S++]=I,L[S++]=z,L[S++]=z,L[S++]=O}}R.version=_;let b=r.get(x);b&&e.remove(b),r.set(x,R)}function m(x){let E=r.get(x);if(E){let y=x.index;y!==null&&E.version<y.version&&h(x)}else h(x);return r.get(x)}function g(){for(let x in s){let E=s[x].deref();E!==void 0&&l(E)}}return{get:c,update:d,getWireframeAttribute:m,dispose:g}}function xy(i,e,t){let n;function s(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,m){i.drawElements(n,m,r,h*o),t.update(m,n,1)}function c(h,m,g){g!==0&&(i.drawElementsInstanced(n,m,r,h*o,g),t.update(m,n,g))}function d(h,m,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,h,0,g);let E=0;for(let y=0;y<g;y++)E+=m[y];t.update(E,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=d}function _y(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:ft("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function yy(i,e,t){let n=new WeakMap,s=new Qt;function r(o,a,l){let c=o.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=d!==void 0?d.length:0,m=n.get(a);if(m===void 0||m.count!==h){let O=function(){p.dispose(),n.delete(a),a.removeEventListener("dispose",O)};m!==void 0&&m.texture.dispose();let g=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,E=a.morphAttributes.color!==void 0,y=a.morphAttributes.position||[],_=a.morphAttributes.normal||[],w=a.morphAttributes.color||[],C=0;g===!0&&(C=1),x===!0&&(C=2),E===!0&&(C=3);let R=a.attributes.position.count*C,L=1;R>e.maxTextureSize&&(L=Math.ceil(R/e.maxTextureSize),R=e.maxTextureSize);let b=new Float32Array(R*L*4*h),p=new na(b,R,L,h);p.type=Kn,p.needsUpdate=!0;let S=C*4;for(let I=0;I<h;I++){let z=y[I],Y=_[I],U=w[I],X=R*L*4*I;for(let Z=0;Z<z.count;Z++){let re=Z*S;g===!0&&(s.fromBufferAttribute(z,Z),b[X+re+0]=s.x,b[X+re+1]=s.y,b[X+re+2]=s.z,b[X+re+3]=0),x===!0&&(s.fromBufferAttribute(Y,Z),b[X+re+4]=s.x,b[X+re+5]=s.y,b[X+re+6]=s.z,b[X+re+7]=0),E===!0&&(s.fromBufferAttribute(U,Z),b[X+re+8]=s.x,b[X+re+9]=s.y,b[X+re+10]=s.z,b[X+re+11]=U.itemSize===4?s.w:1)}}m={count:h,texture:p,size:new be(R,L)},n.set(a,m),a.addEventListener("dispose",O)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let g=0;for(let E=0;E<c.length;E++)g+=c[E];let x=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",m.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",m.size)}return{update:r}}function vy(i,e,t,n,s){let r=new WeakMap;function o(c){let d=s.render.frame,h=c.geometry,m=e.get(c,h);if(r.get(m)!==d&&(e.update(m),r.set(m,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==d&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,d))),c.isSkinnedMesh){let g=c.skeleton;r.get(g)!==d&&(g.update(),r.set(g,d))}return m}function a(){r=new WeakMap}function l(c){let d=c.target;d.removeEventListener("dispose",l),n.releaseStatesOfObject(d),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:o,dispose:a}}var My={[fu]:"LINEAR_TONE_MAPPING",[pu]:"REINHARD_TONE_MAPPING",[mu]:"CINEON_TONE_MAPPING",[gu]:"ACES_FILMIC_TONE_MAPPING",[_u]:"AGX_TONE_MAPPING",[Ea]:"NEUTRAL_TONE_MAPPING",[xu]:"CUSTOM_TONE_MAPPING"};function Sy(i,e,t,n,s,r){let o=new Xn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,d=new yn;d.setAttribute("position",new Zt([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new Zt([0,2,0,0,2,0],2));let h=new nc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),m=new Pt(d,h),g=new Ma(-1,1,1,-1,0,1),x=null,E=null,y=!1,_,w=null,C=[],R=!1,L=performance.now();this.setSize=function(b,p){o.setSize(b,p),a!==null&&a.setSize(b,p),l!==null&&l.setSize(b,p);for(let S=0;S<C.length;S++){let O=C[S];O.setSize&&O.setSize(b,p)}},this.setEffects=function(b){C=b,R=C.length>0&&C[0].isRenderPass===!0;let p=o.width,S=o.height;C.length>0&&a===null&&(a=new Xn(p,S,{type:oi,depthBuffer:!1,stencilBuffer:!1}),l=new Xn(p,S,{type:oi,depthBuffer:!1,stencilBuffer:!1}));let O=s===!0&&C.some(I=>I.needsDepthTexture===!0);O!==(o.depthTexture!==null)&&(O===!0&&c===null&&(c=new Ai(p,S),r===!0&&(c.format=ji,c.type=wr)),o.dispose(),o.depthTexture=O?c:null,o.resolveDepthBuffer=O,o.storeMultisampledDepthBuffer=O);for(let I=0;I<C.length;I++){let z=C[I];z.setSize&&z.setSize(p,S),O&&z.needsDepthTexture===!0&&z.setDepthTexture&&z.setDepthTexture(c)}},this.begin=function(b,p){if(y||b.toneMapping===$i&&C.length===0)return!1;if(w=p,p!==null){let S=p.width,O=p.height;(o.width!==S||o.height!==O)&&this.setSize(S,O)}return R===!1&&b.setRenderTarget(o),_=b.toneMapping,b.toneMapping=$i,!0},this.hasRenderPass=function(){return R},this.end=function(b){b.toneMapping=_,y=!0;let p=performance.now(),S=(p-L)/1e3;L=p;let O=o,I=a;for(let z=0;z<C.length;z++){let Y=C[z];Y.enabled!==!1&&(Y.render(b,I,O,S),Y.needsSwap!==!1&&(O=I,I=I===a?l:a))}if(x!==b.outputColorSpace||E!==b.toneMapping){x=b.outputColorSpace,E=b.toneMapping,h.defines={},Wt.getTransfer(x)===$t&&(h.defines.SRGB_TRANSFER="");let z=My[E];z&&(h.defines[z]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=O.texture,b.setRenderTarget(w),b.render(m,g),w=null,y=!1},this.isCompositing=function(){return y},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),d.dispose(),h.dispose()}}var B0=new jn,z0=new Ai(1,1),k0=new la(1),H0=new na,G0=new Yl,V0=new aa,x0=[],_0=[],y0=new Float32Array(16),v0=new Float32Array(9),M0=new Float32Array(4);function To(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=x0[s];if(r===void 0&&(r=new Float32Array(s),x0[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function In(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Pn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function uh(i,e){let t=_0[e];t===void 0&&(t=new Int32Array(e),_0[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function by(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function wy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(In(t,e))return;i.uniform2fv(this.addr,e),Pn(t,e)}}function Ey(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(In(t,e))return;i.uniform3fv(this.addr,e),Pn(t,e)}}function Ty(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(In(t,e))return;i.uniform4fv(this.addr,e),Pn(t,e)}}function Ay(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(In(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Pn(t,e)}else{if(In(t,n))return;M0.set(n),i.uniformMatrix2fv(this.addr,!1,M0),Pn(t,n)}}function Ry(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(In(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Pn(t,e)}else{if(In(t,n))return;v0.set(n),i.uniformMatrix3fv(this.addr,!1,v0),Pn(t,n)}}function Cy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(In(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Pn(t,e)}else{if(In(t,n))return;y0.set(n),i.uniformMatrix4fv(this.addr,!1,y0),Pn(t,n)}}function Iy(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Py(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(In(t,e))return;i.uniform2iv(this.addr,e),Pn(t,e)}}function Ly(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(In(t,e))return;i.uniform3iv(this.addr,e),Pn(t,e)}}function Dy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(In(t,e))return;i.uniform4iv(this.addr,e),Pn(t,e)}}function Ny(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Uy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(In(t,e))return;i.uniform2uiv(this.addr,e),Pn(t,e)}}function Fy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(In(t,e))return;i.uniform3uiv(this.addr,e),Pn(t,e)}}function Oy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(In(t,e))return;i.uniform4uiv(this.addr,e),Pn(t,e)}}function dh(i){return i.version===0&&(i.compareFunction=Cu,i.needsUpdate=!0),i}function By(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=dh(z0):r=B0,t.setTexture2D(e||r,s)}function zy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||G0,s)}function ky(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=dh(k0):r=V0,t.setTextureCube(e||r,s)}function Hy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||H0,s)}function Gy(i){switch(i){case 5126:return by;case 35664:return wy;case 35665:return Ey;case 35666:return Ty;case 35674:return Ay;case 35675:return Ry;case 35676:return Cy;case 5124:case 35670:return Iy;case 35667:case 35671:return Py;case 35668:case 35672:return Ly;case 35669:case 35673:return Dy;case 5125:return Ny;case 36294:return Uy;case 36295:return Fy;case 36296:return Oy;case 35678:case 36198:case 36298:case 36306:case 35682:return By;case 35679:case 36299:case 36307:return zy;case 35680:case 36300:case 36308:case 36293:return ky;case 36289:case 36303:case 36311:case 36292:return Hy}}function Vy(i,e){i.uniform1fv(this.addr,e)}function Wy(i,e){let t=To(e,this.size,2);i.uniform2fv(this.addr,t)}function Xy(i,e){let t=To(e,this.size,3);i.uniform3fv(this.addr,t)}function qy(i,e){let t=To(e,this.size,4);i.uniform4fv(this.addr,t)}function Yy(i,e){let t=To(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Zy(i,e){let t=To(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Jy(i,e){let t=To(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function $y(i,e){i.uniform1iv(this.addr,e)}function jy(i,e){i.uniform2iv(this.addr,e)}function Ky(i,e){i.uniform3iv(this.addr,e)}function Qy(i,e){i.uniform4iv(this.addr,e)}function e1(i,e){i.uniform1uiv(this.addr,e)}function t1(i,e){i.uniform2uiv(this.addr,e)}function n1(i,e){i.uniform3uiv(this.addr,e)}function i1(i,e){i.uniform4uiv(this.addr,e)}function s1(i,e,t){let n=this.cache,s=e.length,r=uh(t,s);In(n,r)||(i.uniform1iv(this.addr,r),Pn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=dh(z0):o=B0;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function r1(i,e,t){let n=this.cache,s=e.length,r=uh(t,s);In(n,r)||(i.uniform1iv(this.addr,r),Pn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||G0,r[o])}function o1(i,e,t){let n=this.cache,s=e.length,r=uh(t,s);In(n,r)||(i.uniform1iv(this.addr,r),Pn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=dh(k0):o=V0;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function a1(i,e,t){let n=this.cache,s=e.length,r=uh(t,s);In(n,r)||(i.uniform1iv(this.addr,r),Pn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||H0,r[o])}function l1(i){switch(i){case 5126:return Vy;case 35664:return Wy;case 35665:return Xy;case 35666:return qy;case 35674:return Yy;case 35675:return Zy;case 35676:return Jy;case 5124:case 35670:return $y;case 35667:case 35671:return jy;case 35668:case 35672:return Ky;case 35669:case 35673:return Qy;case 5125:return e1;case 36294:return t1;case 36295:return n1;case 36296:return i1;case 35678:case 36198:case 36298:case 36306:case 35682:return s1;case 35679:case 36299:case 36307:return r1;case 35680:case 36300:case 36308:case 36293:return o1;case 36289:case 36303:case 36311:case 36292:return a1}}var Yu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Gy(t.type)}},Zu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=l1(t.type)}},Ju=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Wu=/(\w+)(\])?(\[|\.)?/g;function S0(i,e){i.seq.push(e),i.map[e.id]=e}function c1(i,e,t){let n=i.name,s=n.length;for(Wu.lastIndex=0;;){let r=Wu.exec(n),o=Wu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){S0(t,c===void 0?new Yu(a,i,e):new Zu(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new Ju(a),S0(t,h)),t=h}}}var wo=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);c1(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function b0(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var h1=37297,u1=0;function d1(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var w0=new bt;function f1(i){Wt._getMatrix(w0,Wt.workingColorSpace,i);let e=`mat3( ${w0.elements.map(t=>t.toFixed(4))} )`;switch(Wt.getTransfer(i)){case ea:return[e,"LinearTransferOETF"];case $t:return[e,"sRGBTransferOETF"];default:return xt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function E0(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+d1(i.getShaderSource(e),a)}else return r}function p1(i,e){let t=f1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var m1={[fu]:"Linear",[pu]:"Reinhard",[mu]:"Cineon",[gu]:"ACESFilmic",[_u]:"AgX",[Ea]:"Neutral",[xu]:"Custom"};function g1(i,e){let t=m1[e];return t===void 0?(xt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var oh=new q;function x1(){Wt.getLuminanceCoefficients(oh);let i=oh.x.toFixed(4),e=oh.y.toFixed(4),t=oh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fa).join(`
`)}function y1(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function v1(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Fa(i){return i!==""}function T0(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function A0(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var M1=/^[ \t]*#include +<([\w\d./]+)>/gm;function $u(i){return i.replace(M1,S1)}function S1(i,e){let t=Ft[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return $u(t)}var b1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function R0(i){return i.replace(b1,w1)}function w1(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function C0(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var E1={[vr]:"SHADOWMAP_TYPE_PCF",[Mo]:"SHADOWMAP_TYPE_VSM"};function T1(i){return E1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var A1={[Ws]:"ENVMAP_MODE_REFRACTION"};function R1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":A1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var C1={[du]:"ENVMAP_BLENDING_MULTIPLY",[Hf]:"ENVMAP_BLENDING_MIX",[Gf]:"ENVMAP_BLENDING_ADD"};function I1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":C1[i.combine]||"ENVMAP_BLENDING_NONE"}function P1(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=T1(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=R1(t),h=I1(t),m=_1(t),g=y1(r),x=s.createProgram(),E,y,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(E=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Fa).join(`
`),E.length>0&&(E+=`
`),y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Fa).join(`
`),y.length>0&&(y+=`
`)):(E=[C0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fa).join(`
`),y=[C0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==$i?"#define TONE_MAPPING":"",t.toneMapping!==$i?Ft.tonemapping_pars_fragment:"",t.toneMapping!==$i?g1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ft.colorspace_pars_fragment,p1("linearToOutputTexel",t.outputColorSpace),x1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Fa).join(`
`)),o=$u(o),o=T0(o,t),o=A0(o,t),a=$u(a),a=T0(a,t),a=A0(a,t),o=R0(o),a=R0(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,E=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+E,y=["#define varying in",t.glslVersion===Iu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Iu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);let w=_+E+o,C=_+y+a,R=b0(s,s.VERTEX_SHADER,w),L=b0(s,s.FRAGMENT_SHADER,C);s.attachShader(x,R),s.attachShader(x,L),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function b(I){if(i.debug.checkShaderErrors){let z=s.getProgramInfoLog(x)||"",Y=s.getShaderInfoLog(R)||"",U=s.getShaderInfoLog(L)||"",X=z.trim(),Z=Y.trim(),re=U.trim(),J=!0,ce=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(J=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,R,L);else{let ne=E0(s,R,"vertex"),se=E0(s,L,"fragment");ft("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+X+`
`+ne+`
`+se)}else X!==""?xt("WebGLProgram: Program Info Log:",X):(Z===""||re==="")&&(ce=!1);ce&&(I.diagnostics={runnable:J,programLog:X,vertexShader:{log:Z,prefix:E},fragmentShader:{log:re,prefix:y}})}s.deleteShader(R),s.deleteShader(L),p=new wo(s,x),S=v1(s,x)}let p;this.getUniforms=function(){return p===void 0&&b(this),p};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let O=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=s.getProgramParameter(x,h1)),O},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=u1++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=R,this.fragmentShader=L,this}var L1=0,ju=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ku(e),t.set(e,n)),n}},Ku=class{constructor(e){this.id=L1++,this.code=e,this.usedTimes=0}};function D1(i){return i===Xs||i===La||i===Da}function N1(i,e,t,n,s,r){let o=new ho,a=new ju,l=new Set,c=[],d=new Map,h=n.logarithmicDepthBuffer,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(p){return l.add(p),p===0?"uv":`uv${p}`}function x(p,S,O,I,z,Y){let U=I.fog,X=z.geometry,Z=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?I.environment:null,re=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,J=e.get(p.envMap||Z,re),ce=m[p.type],ne=n.precision;p.precision!==null&&(ne=n.getMaxPrecision(p.precision),ne!==p.precision&&xt("WebGLProgram.getParameters:",p.precision,"not supported, using",ne,"instead."));let se=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Ne=se!==void 0?se.length:0,Ve=0;X.morphAttributes.position!==void 0&&(Ve=1),X.morphAttributes.normal!==void 0&&(Ve=2),X.morphAttributes.color!==void 0&&(Ve=3);let k,M,f,K;if(ce){let Ie=Qi[ce];k=Ie.vertexShader,M=Ie.fragmentShader}else{k=p.vertexShader,M=p.fragmentShader;let Ie=a.getVertexShaderStage(p),Rt=a.getFragmentShaderStage(p);a.update(p,Ie,Rt),f=Ie.id,K=Rt.id}let Ee=i.getRenderTarget(),xe=i.state.buffers.depth.getReversed(),Ze=z.isInstancedMesh===!0,yt=z.isBatchedMesh===!0,qe=!!p.map,vt=!!p.matcap,St=!!J,de=St&&J.isPMREMTexture===!0,me=!!p.aoMap,Ae=!!p.lightMap,Pe=!!p.bumpMap&&p.wireframe===!1,Te=!!p.normalMap,ct=!!p.displacementMap,nt=!!p.emissiveMap,Dt=!!p.metalnessMap,kt=!!p.roughnessMap,ht=p.anisotropy>0,W=p.clearcoat>0,Jt=p.diffuseRoughness>0,Re=p.dispersion>0,rt=p.retroreflectivity>0,pe=p.iridescence>0,Et=p.sheen>0,st=p.transmission>0,mt=ht&&!!p.anisotropyMap,P=W&&!!p.clearcoatMap,T=W&&!!p.clearcoatNormalMap,ee=W&&!!p.clearcoatRoughnessMap,ye=Jt&&!!p.diffuseRoughnessMap,fe=pe&&!!p.iridescenceMap,Fe=pe&&!!p.iridescenceThicknessMap,Oe=Et&&!!p.sheenColorMap,he=Et&&!!p.sheenRoughnessMap,le=!!p.specularMap,Ue=!!p.specularColorMap,Ye=!!p.specularIntensityMap,H=st&&!!p.transmissionMap,ae=st&&!!p.thicknessMap,ve=!!p.gradientMap,Le=!!p.alphaMap,De=p.alphaTest>0,ge=!!p.alphaHash,dt=!!p.extensions,Me=$i;p.toneMapped&&(Ee===null||Ee.isXRRenderTarget===!0)&&(Me=i.toneMapping);let At=de?J.isCompressedCubeTexture?J.image[0].mipmaps:J.mipmaps:null,tt={shaderID:ce,shaderType:p.type,shaderName:p.name,vertexShader:k,fragmentShader:M,defines:p.defines,customVertexShaderID:f,customFragmentShaderID:K,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:ne,batching:yt,batchingColor:yt&&z._colorsTexture!==null,instancing:Ze,instancingColor:Ze&&z.instanceColor!==null,instancingMorph:Ze&&z.morphTexture!==null,outputColorSpace:Ee===null?i.outputColorSpace:Ee.isXRRenderTarget===!0?Ee.texture.colorSpace:Wt.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:qe,matcap:vt,envMap:St,envMapMode:St&&J.mapping,envMapPMREM:de,envMapMaxLod:de?At.length-1:null,envMapSize:de?At[0].width:null,aoMap:me,lightMap:Ae,bumpMap:Pe,normalMap:Te,displacementMap:ct,emissiveMap:nt,normalMapObjectSpace:Te&&p.normalMapType===Xf,normalMapTangentSpace:Te&&p.normalMapType===ih,packedNormalMap:Te&&p.normalMapType===ih&&D1(p.normalMap.format),metalnessMap:Dt,roughnessMap:kt,anisotropy:ht,anisotropyMap:mt,clearcoat:W,clearcoatMap:P,clearcoatNormalMap:T,clearcoatRoughnessMap:ee,diffuseRoughness:Jt,diffuseRoughnessMap:ye,dispersion:Re,retroreflection:rt,iridescence:pe,iridescenceMap:fe,iridescenceThicknessMap:Fe,sheen:Et,sheenColorMap:Oe,sheenRoughnessMap:he,specularMap:le,specularColorMap:Ue,specularIntensityMap:Ye,transmission:st,transmissionMap:H,thicknessMap:ae,gradientMap:ve,opaque:p.transparent===!1&&p.blending===So&&p.alphaToCoverage===!1,alphaMap:Le,alphaTest:De,alphaHash:ge,combine:p.combine,mapUv:qe&&g(p.map.channel),aoMapUv:me&&g(p.aoMap.channel),lightMapUv:Ae&&g(p.lightMap.channel),bumpMapUv:Pe&&g(p.bumpMap.channel),normalMapUv:Te&&g(p.normalMap.channel),displacementMapUv:ct&&g(p.displacementMap.channel),emissiveMapUv:nt&&g(p.emissiveMap.channel),metalnessMapUv:Dt&&g(p.metalnessMap.channel),roughnessMapUv:kt&&g(p.roughnessMap.channel),anisotropyMapUv:mt&&g(p.anisotropyMap.channel),clearcoatMapUv:P&&g(p.clearcoatMap.channel),clearcoatNormalMapUv:T&&g(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ee&&g(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ye&&g(p.diffuseRoughnessMap.channel),iridescenceMapUv:fe&&g(p.iridescenceMap.channel),iridescenceThicknessMapUv:Fe&&g(p.iridescenceThicknessMap.channel),sheenColorMapUv:Oe&&g(p.sheenColorMap.channel),sheenRoughnessMapUv:he&&g(p.sheenRoughnessMap.channel),specularMapUv:le&&g(p.specularMap.channel),specularColorMapUv:Ue&&g(p.specularColorMap.channel),specularIntensityMapUv:Ye&&g(p.specularIntensityMap.channel),transmissionMapUv:H&&g(p.transmissionMap.channel),thicknessMapUv:ae&&g(p.thicknessMap.channel),alphaMapUv:Le&&g(p.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(Te||ht),vertexNormals:!!X.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!X.attributes.uv&&(qe||Le),fog:!!U,useFog:p.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||X.attributes.normal===void 0&&Te===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:xe,skinning:z.isSkinnedMesh===!0,hasPositionAttribute:X.attributes.position!==void 0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:Ne,morphTextureStride:Ve,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:Y.filter(Ie=>Ie.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&O.length>0,shadowMapType:i.shadowMap.type,toneMapping:Me,decodeVideoTexture:qe&&p.map.isVideoTexture===!0&&Wt.getTransfer(p.map.colorSpace)===$t,decodeVideoTextureEmissive:nt&&p.emissiveMap.isVideoTexture===!0&&Wt.getTransfer(p.emissiveMap.colorSpace)===$t,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===nn,flipSided:p.side===On,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:dt&&p.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(dt&&p.extensions.multiDraw===!0||yt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return tt.vertexUv1s=l.has(1),tt.vertexUv2s=l.has(2),tt.vertexUv3s=l.has(3),l.clear(),tt}function E(p){let S=[];if(p.shaderID?S.push(p.shaderID):(S.push(p.customVertexShaderID),S.push(p.customFragmentShaderID)),p.defines!==void 0)for(let O in p.defines)S.push(O),S.push(p.defines[O]);return p.isRawShaderMaterial===!1&&(y(S,p),_(S,p)),S.push(p.customProgramCacheKey),S.join()}function y(p,S){p.push(S.precision),p.push(S.outputColorSpace),p.push(S.envMapMode),p.push(S.envMapPMREM),p.push(S.envMapMaxLod),p.push(S.envMapSize),p.push(S.mapUv),p.push(S.alphaMapUv),p.push(S.lightMapUv),p.push(S.aoMapUv),p.push(S.bumpMapUv),p.push(S.normalMapUv),p.push(S.displacementMapUv),p.push(S.emissiveMapUv),p.push(S.metalnessMapUv),p.push(S.roughnessMapUv),p.push(S.anisotropyMapUv),p.push(S.clearcoatMapUv),p.push(S.clearcoatNormalMapUv),p.push(S.clearcoatRoughnessMapUv),p.push(S.diffuseRoughnessMapUv),p.push(S.iridescenceMapUv),p.push(S.iridescenceThicknessMapUv),p.push(S.sheenColorMapUv),p.push(S.sheenRoughnessMapUv),p.push(S.specularMapUv),p.push(S.specularColorMapUv),p.push(S.specularIntensityMapUv),p.push(S.transmissionMapUv),p.push(S.thicknessMapUv),p.push(S.combine),p.push(S.fogExp2),p.push(S.sizeAttenuation),p.push(S.morphTargetsCount),p.push(S.numSunLights),p.push(S.numDirLights),p.push(S.numPointLights),p.push(S.numSpotLights),p.push(S.numSpotLightMaps),p.push(S.numHemiLights),p.push(S.numRectAreaLights),p.push(S.numSunLightShadows),p.push(S.numDirLightShadows),p.push(S.numPointLightShadows),p.push(S.numSpotLightShadows),p.push(S.numSpotLightShadowsWithMaps),p.push(S.numLightProbeGrids),p.push(S.shadowMapType),p.push(S.toneMapping),p.push(S.numClippingPlanes),p.push(S.numClipIntersection),p.push(S.depthPacking)}function _(p,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),p.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),p.push(o.mask)}function w(p){let S=m[p.type],O;if(S){let I=Qi[S];O=h0.clone(I.uniforms)}else O=p.uniforms;return O}function C(p,S){let O=d.get(S);return O!==void 0?++O.usedTimes:(O=new P1(i,S,p,s),c.push(O),d.set(S,O)),O}function R(p){if(--p.usedTimes===0){let S=c.indexOf(p);c[S]=c[c.length-1],c.pop(),d.delete(p.cacheKey),p.destroy()}}function L(p){a.remove(p)}function b(){a.dispose()}return{getParameters:x,getProgramCacheKey:E,getUniforms:w,acquireProgram:C,releaseProgram:R,releaseShaderCache:L,programs:c,dispose:b}}function U1(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function F1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function I0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function P0(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(m){let g=0;return m.isInstancedMesh&&(g+=2),m.isSkinnedMesh&&(g+=1),g}function a(m,g,x,E,y,_){let w=i[e];return w===void 0?(w={id:m.id,object:m,geometry:g,material:x,materialVariant:o(m),groupOrder:E,renderOrder:m.renderOrder,z:y,group:_},i[e]=w):(w.id=m.id,w.object=m,w.geometry=g,w.material=x,w.materialVariant=o(m),w.groupOrder=E,w.renderOrder=m.renderOrder,w.z=y,w.group=_),e++,w}function l(m,g,x,E,y,_,w){w.reversedDepth===!0&&(y=-y);let C=a(m,g,x,E,y,_);x.transmission>0?n.push(C):x.transparent===!0?s.push(C):t.push(C)}function c(m,g,x,E,y,_){let w=a(m,g,x,E,y,_);x.transmission>0?n.unshift(w):x.transparent===!0?s.unshift(w):t.unshift(w)}function d(m,g){t.length>1&&t.sort(m||F1),n.length>1&&n.sort(g||I0),s.length>1&&s.sort(g||I0)}function h(){for(let m=e,g=i.length;m<g;m++){let x=i[m];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:h,sort:d}}function O1(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new P0,i.set(n,[o])):s>=r.length?(o=new P0,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function B1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new q,color:new it};break;case"SpotLight":t={position:new q,direction:new q,color:new it,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new q,color:new it,distance:0,decay:0};break;case"HemisphereLight":t={direction:new q,skyColor:new it,groundColor:new it};break;case"RectAreaLight":t={color:new it,position:new q,halfWidth:new q,halfHeight:new q};break}return i[e.id]=t,t}}}function z1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var k1=0;function H1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function G1(i){let e=new B1,t=z1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new q,r=new Xt,o=new Xt;function a(c){let d=0,h=0,m=0,g=0,x=0,E=0,y=0,_=0,w=0,C=0,R=0,L=0,b=0,p=0,S=0,O=0;c.sort(H1);for(let z=0,Y=c.length;z<Y;z++){let U=c[z],X=U.color,Z=U.intensity,re=U.distance,J=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===Xs?J=U.shadow.map.texture:J=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)d+=X.r*Z,h+=X.g*Z,m+=X.b*Z;else if(U.isSunLight){let ce=e.get(U);if(ce.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let ne=U.shadow,se=t.get(U);se.shadowIntensity=ne.intensity,se.shadowBias=ne.bias,se.shadowNormalBias=ne.normalBias,se.shadowRadius=ne.radius,se.shadowMapSize.copy(ne.mapSize).multiply(ne.getFrameExtents()),n.sunShadow[x]=se,n.sunShadowMap[x]=J;let Ne=ne.getViewportCount();for(let Ve=0;Ve<Ne;Ve++)n.sunShadowMatrix[E+Ve]=ne.getMatrix(Ve),n.sunShadowCascade[E+Ve]=ne._cascadeData[Ve];E+=Ne,x++}n.sun[g]=ce,g++}else if(U.isDirectionalLight){let ce=e.get(U);if(ce.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let ne=U.shadow,se=t.get(U);se.shadowIntensity=ne.intensity,se.shadowBias=ne.bias,se.shadowNormalBias=ne.normalBias,se.shadowRadius=ne.radius,se.shadowMapSize=ne.mapSize,n.directionalShadow[y]=se,n.directionalShadowMap[y]=J,n.directionalShadowMatrix[y]=U.shadow.matrix,L++}n.directional[y]=ce,y++}else if(U.isSpotLight){let ce=e.get(U);ce.position.setFromMatrixPosition(U.matrixWorld),ce.color.copy(X).multiplyScalar(Z),ce.distance=re,ce.coneCos=Math.cos(U.angle),ce.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),ce.decay=U.decay,n.spot[w]=ce;let ne=U.shadow;if(U.map&&(n.spotLightMap[S]=U.map,S++,ne.updateMatrices(U),U.castShadow&&O++),n.spotLightMatrix[w]=ne.matrix,U.castShadow){let se=t.get(U);se.shadowIntensity=ne.intensity,se.shadowBias=ne.bias,se.shadowNormalBias=ne.normalBias,se.shadowRadius=ne.radius,se.shadowMapSize=ne.mapSize,n.spotShadow[w]=se,n.spotShadowMap[w]=J,p++}w++}else if(U.isRectAreaLight){let ce=e.get(U);ce.color.copy(X).multiplyScalar(Z),ce.halfWidth.set(U.width*.5,0,0),ce.halfHeight.set(0,U.height*.5,0),n.rectArea[C]=ce,C++}else if(U.isPointLight){let ce=e.get(U);if(ce.color.copy(U.color).multiplyScalar(U.intensity),ce.distance=U.distance,ce.decay=U.decay,U.castShadow){let ne=U.shadow,se=t.get(U);se.shadowIntensity=ne.intensity,se.shadowBias=ne.bias,se.shadowNormalBias=ne.normalBias,se.shadowRadius=ne.radius,se.shadowMapSize=ne.mapSize,se.shadowCameraNear=ne.camera.near,se.shadowCameraFar=ne.camera.far,n.pointShadow[_]=se,n.pointShadowMap[_]=J,n.pointShadowMatrix[_]=U.shadow.matrix,b++}n.point[_]=ce,_++}else if(U.isHemisphereLight){let ce=e.get(U);ce.skyColor.copy(U.color).multiplyScalar(Z),ce.groundColor.copy(U.groundColor).multiplyScalar(Z),n.hemi[R]=ce,R++}}C>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Xe.LTC_FLOAT_1,n.rectAreaLTC2=Xe.LTC_FLOAT_2):(n.rectAreaLTC1=Xe.LTC_HALF_1,n.rectAreaLTC2=Xe.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=h,n.ambient[2]=m;let I=n.hash;(I.sunLength!==g||I.directionalLength!==y||I.pointLength!==_||I.spotLength!==w||I.rectAreaLength!==C||I.hemiLength!==R||I.numSunShadows!==x||I.numDirectionalShadows!==L||I.numPointShadows!==b||I.numSpotShadows!==p||I.numSpotMaps!==S)&&(n.sun.length=g,n.directional.length=y,n.spot.length=w,n.rectArea.length=C,n.point.length=_,n.hemi.length=R,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=E,n.sunShadowCascade.length=E,n.directionalShadow.length=L,n.directionalShadowMap.length=L,n.directionalShadowMatrix.length=L,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+S-O,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=O,I.sunLength=g,I.directionalLength=y,I.pointLength=_,I.spotLength=w,I.rectAreaLength=C,I.hemiLength=R,I.numSunShadows=x,I.numDirectionalShadows=L,I.numPointShadows=b,I.numSpotShadows=p,I.numSpotMaps=S,n.version=k1++)}function l(c,d){let h=0,m=0,g=0,x=0,E=0,y=0,_=d.matrixWorldInverse;for(let w=0,C=c.length;w<C;w++){let R=c[w];if(R.isSunLight){let L=n.sun[h];L.direction.setFromMatrixPosition(R.matrixWorld),L.direction.transformDirection(_),h++}else if(R.isDirectionalLight){let L=n.directional[m];L.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),L.direction.sub(s),L.direction.transformDirection(_),m++}else if(R.isSpotLight){let L=n.spot[x];L.position.setFromMatrixPosition(R.matrixWorld),L.position.applyMatrix4(_),L.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),L.direction.sub(s),L.direction.transformDirection(_),x++}else if(R.isRectAreaLight){let L=n.rectArea[E];L.position.setFromMatrixPosition(R.matrixWorld),L.position.applyMatrix4(_),o.identity(),r.copy(R.matrixWorld),r.premultiply(_),o.extractRotation(r),L.halfWidth.set(R.width*.5,0,0),L.halfHeight.set(0,R.height*.5,0),L.halfWidth.applyMatrix4(o),L.halfHeight.applyMatrix4(o),E++}else if(R.isPointLight){let L=n.point[g];L.position.setFromMatrixPosition(R.matrixWorld),L.position.applyMatrix4(_),g++}else if(R.isHemisphereLight){let L=n.hemi[y];L.direction.setFromMatrixPosition(R.matrixWorld),L.direction.transformDirection(_),y++}}}return{setup:a,setupView:l,state:n}}function L0(i){let e=new G1(i),t=[],n=[],s=[];function r(h){d.camera=h,t.length=0,n.length=0,s.length=0}function o(h){h.isLightProbeGrid?s.push(h):t.push(h)}function a(h){n.push(h)}function l(){e.setup(t),s.sort((h,m)=>h.priority-m.priority||h.id-m.id)}function c(h){e.setupView(t,h)}let d={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function V1(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new L0(i),e.set(s,[a])):r>=o.length?(a=new L0(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var W1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,X1=`uniform sampler2D shadow_pass;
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
}`,q1=[new q(1,0,0),new q(-1,0,0),new q(0,1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1)],Y1=[new q(0,-1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1),new q(0,-1,0),new q(0,-1,0)],D0=new Xt,Ua=new q,Xu=new q;function Z1(i,e,t){let n=new Fs,s=new be,r=new be,o=new Qt,a=new ic,l=new sc,c={},d=t.maxTextureSize,h={[yi]:On,[On]:yi,[nn]:nn},m=new si({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new be},radius:{value:4}},vertexShader:W1,fragmentShader:X1}),g=m.clone();g.defines.HORIZONTAL_PASS=1;let x=new yn;x.setAttribute("position",new wn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let E=new Pt(x,m),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=vr;let _=this.type;this.render=function(b,p,S){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||b.length===0)return;this.type===Ef&&(xt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=vr);let O=i.getRenderTarget(),I=i.getActiveCubeFace(),z=i.getActiveMipmapLevel(),Y=i.state;Y.setBlending(Mr),Y.buffers.depth.getReversed()===!0?Y.buffers.color.setClear(0,0,0,0):Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);let U=_!==this.type;U&&p.traverse(function(X){X.material&&(Array.isArray(X.material)?X.material.forEach(Z=>Z.needsUpdate=!0):X.material.needsUpdate=!0)});for(let X=0,Z=b.length;X<Z;X++){let re=b[X],J=re.shadow;if(J===void 0){xt("WebGLShadowMap:",re,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;s.copy(J.mapSize);let ce=J.getFrameExtents();s.multiply(ce),r.copy(J.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/ce.x),s.x=r.x*ce.x,J.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/ce.y),s.y=r.y*ce.y,J.mapSize.y=r.y));let ne=i.state.buffers.depth.getReversed();if(J.camera._reversedDepth=ne,J.map===null||U===!0){if(J.map!==null&&(J.map.depthTexture!==null&&(J.map.depthTexture.dispose(),J.map.depthTexture=null),J.map.dispose()),this.type===Mo){if(re.isPointLight){xt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}J.map=new Xn(s.x,s.y,{format:Xs,type:oi,minFilter:$n,magFilter:$n,generateMipmaps:!1}),J.map.texture.name=re.name+".shadowMap",J.map.depthTexture=new Ai(s.x,s.y,Kn),J.map.depthTexture.name=re.name+".shadowMapDepth",J.map.depthTexture.format=qi,J.map.depthTexture.compareFunction=null,J.map.depthTexture.minFilter=sn,J.map.depthTexture.magFilter=sn}else re.isPointLight?(J.map=new Oa(s.x),J.map.depthTexture=new la(s.x,Oi)):(J.map=new Xn(s.x,s.y),J.map.depthTexture=new Ai(s.x,s.y,Oi)),J.map.depthTexture.name=re.name+".shadowMap",J.map.depthTexture.format=qi,this.type===vr?(J.map.depthTexture.compareFunction=ne?Ru:Au,J.map.depthTexture.minFilter=$n,J.map.depthTexture.magFilter=$n):(J.map.depthTexture.compareFunction=null,J.map.depthTexture.minFilter=sn,J.map.depthTexture.magFilter=sn);J.camera.updateProjectionMatrix()}J.map.isWebGLCubeRenderTarget!==!0&&(J.map.width!==s.x||J.map.height!==s.y)&&J.map.setSize(s.x,s.y);let se=J.map.isWebGLCubeRenderTarget?6:J.getViewportCount();re.isPointLight!==!0&&J.updateMatrices(re,S);let Ne=(J.camera.layers.mask&4294967294)!==0?J.camera.layers:S.layers;for(let Ve=0;Ve<se;Ve++){let k=J.getCamera(Ve);if(re.isPointLight){let M=J.camera,f=J.matrix,K=re.distance||M.far;K!==M.far&&(M.far=K,M.updateProjectionMatrix()),Ua.setFromMatrixPosition(re.matrixWorld),M.position.copy(Ua),Xu.copy(M.position),Xu.add(q1[Ve]),M.up.copy(Y1[Ve]),M.lookAt(Xu),M.updateMatrixWorld(),f.makeTranslation(-Ua.x,-Ua.y,-Ua.z),D0.multiplyMatrices(M.projectionMatrix,M.matrixWorldInverse),J._frustum.setFromProjectionMatrix(D0,M.coordinateSystem,M.reversedDepth)}if(J.map.isWebGLCubeRenderTarget)i.setRenderTarget(J.map,Ve),i.clear();else{Ve===0&&(i.setRenderTarget(J.map),i.clear());let M=J.getViewport(Ve);o.set(r.x*M.x,r.y*M.y,r.x*M.z,r.y*M.w),Y.viewport(o)}n=J.getFrustum(Ve),R(p,S,k,re,Ne,this.type)}J.isPointLightShadow!==!0&&this.type===Mo&&w(J,S),J.needsUpdate=!1}_=this.type,y.needsUpdate=!1,i.setRenderTarget(O,I,z)};function w(b,p){let S=e.update(E);m.defines.VSM_SAMPLES!==b.blurSamples&&(m.defines.VSM_SAMPLES=b.blurSamples,g.defines.VSM_SAMPLES=b.blurSamples,m.needsUpdate=!0,g.needsUpdate=!0),b.mapPass===null?b.mapPass=new Xn(s.x,s.y,{format:Xs,type:oi}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),m.uniforms.shadow_pass.value=b.map.depthTexture,m.uniforms.resolution.value.set(b.map.width,b.map.height),m.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(p,null,S,m,E,null),g.uniforms.shadow_pass.value=b.mapPass.texture,g.uniforms.resolution.value.set(b.map.width,b.map.height),g.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(p,null,S,g,E,null)}function C(b,p,S,O){let I=null,z=S.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(z!==void 0)I=z;else if(I=S.isPointLight===!0?l:a,i.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let Y=I.uuid,U=p.uuid,X=c[Y];X===void 0&&(X={},c[Y]=X);let Z=X[U];Z===void 0&&(Z=I.clone(),X[U]=Z,p.addEventListener("dispose",L)),I=Z}if(I.visible=p.visible,I.wireframe=p.wireframe,O===Mo?I.side=p.shadowSide!==null?p.shadowSide:p.side:I.side=p.shadowSide!==null?p.shadowSide:h[p.side],I.alphaMap=p.alphaMap,I.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,I.map=p.map,I.clipShadows=p.clipShadows,I.clippingPlanes=p.clippingPlanes,I.clipIntersection=p.clipIntersection,I.displacementMap=p.displacementMap,I.displacementScale=p.displacementScale,I.displacementBias=p.displacementBias,I.wireframeLinewidth=p.wireframeLinewidth,I.linewidth=p.linewidth,S.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let Y=i.properties.get(I);Y.light=S}return I}function R(b,p,S,O,I,z){if(b.visible===!1)return;if(b.layers.test(I)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&z===Mo)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,b.matrixWorld);let X=e.update(b),Z=b.material;if(Array.isArray(Z)){let re=X.groups;for(let J=0,ce=re.length;J<ce;J++){let ne=re[J],se=Z[ne.materialIndex];if(se&&se.visible){let Ne=C(b,se,O,z);b.onBeforeShadow(i,b,p,S,X,Ne,ne),i.renderBufferDirect(S,null,X,Ne,b,ne),b.onAfterShadow(i,b,p,S,X,Ne,ne)}}}else if(Z.visible){let re=C(b,Z,O,z);b.onBeforeShadow(i,b,p,S,X,re,null),i.renderBufferDirect(S,null,X,re,b,null),b.onAfterShadow(i,b,p,S,X,re,null)}}let U=b.children;for(let X=0,Z=U.length;X<Z;X++)R(U[X],p,S,O,I,z)}function L(b){b.target.removeEventListener("dispose",L);for(let S in c){let O=c[S],I=b.target.uuid;I in O&&(O[I].dispose(),delete O[I])}}}function J1(i,e){function t(){let H=!1,ae=new Qt,ve=null,Le=new Qt(0,0,0,0);return{setMask:function(De){ve!==De&&!H&&(i.colorMask(De,De,De,De),ve=De)},setLocked:function(De){H=De},setClear:function(De,ge,dt,Me,At){At===!0&&(De*=Me,ge*=Me,dt*=Me),ae.set(De,ge,dt,Me),Le.equals(ae)===!1&&(i.clearColor(De,ge,dt,Me),Le.copy(ae))},reset:function(){H=!1,ve=null,Le.set(-1,0,0,0)}}}function n(){let H=!1,ae=!1,ve=null,Le=null,De=null;return{setReversed:function(ge){if(ae!==ge){let dt=e.get("EXT_clip_control");ge?dt.clipControlEXT(dt.LOWER_LEFT_EXT,dt.ZERO_TO_ONE_EXT):dt.clipControlEXT(dt.LOWER_LEFT_EXT,dt.NEGATIVE_ONE_TO_ONE_EXT),ae=ge;let Me=De;De=null,this.setClear(Me)}},getReversed:function(){return ae},setTest:function(ge){ge?xe(i.DEPTH_TEST):Ze(i.DEPTH_TEST)},setMask:function(ge){ve!==ge&&!H&&(i.depthMask(ge),ve=ge)},setFunc:function(ge){if(ae&&(ge=n0[ge]),Le!==ge){switch(ge){case Fl:i.depthFunc(i.NEVER);break;case Ol:i.depthFunc(i.ALWAYS);break;case Bl:i.depthFunc(i.LESS);break;case so:i.depthFunc(i.LEQUAL);break;case zl:i.depthFunc(i.EQUAL);break;case kl:i.depthFunc(i.GEQUAL);break;case Hl:i.depthFunc(i.GREATER);break;case Gl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Le=ge}},setLocked:function(ge){H=ge},setClear:function(ge){De!==ge&&(De=ge,ae&&(ge=1-ge),i.clearDepth(ge))},reset:function(){H=!1,ve=null,Le=null,De=null,ae=!1}}}function s(){let H=!1,ae=null,ve=null,Le=null,De=null,ge=null,dt=null,Me=null,At=null;return{setTest:function(tt){H||(tt?xe(i.STENCIL_TEST):Ze(i.STENCIL_TEST))},setMask:function(tt){ae!==tt&&!H&&(i.stencilMask(tt),ae=tt)},setFunc:function(tt,Ie,Rt){(ve!==tt||Le!==Ie||De!==Rt)&&(i.stencilFunc(tt,Ie,Rt),ve=tt,Le=Ie,De=Rt)},setOp:function(tt,Ie,Rt){(ge!==tt||dt!==Ie||Me!==Rt)&&(i.stencilOp(tt,Ie,Rt),ge=tt,dt=Ie,Me=Rt)},setLocked:function(tt){H=tt},setClear:function(tt){At!==tt&&(i.clearStencil(tt),At=tt)},reset:function(){H=!1,ae=null,ve=null,Le=null,De=null,ge=null,dt=null,Me=null,At=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,d={},h={},m={},g=new WeakMap,x=[],E=null,y=!1,_=null,w=null,C=null,R=null,L=null,b=null,p=null,S=new it(0,0,0),O=0,I=!1,z=null,Y=null,U=null,X=null,Z=null,re=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),J=!1,ce=0,ne=i.getParameter(i.VERSION);ne.indexOf("WebGL")!==-1?(ce=parseFloat(/^WebGL (\d)/.exec(ne)[1]),J=ce>=1):ne.indexOf("OpenGL ES")!==-1&&(ce=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),J=ce>=2);let se=null,Ne={},Ve=i.getParameter(i.SCISSOR_BOX),k=i.getParameter(i.VIEWPORT),M=new Qt().fromArray(Ve),f=new Qt().fromArray(k);function K(H,ae,ve,Le){let De=new Uint8Array(4),ge=i.createTexture();i.bindTexture(H,ge),i.texParameteri(H,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(H,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let dt=0;dt<ve;dt++)H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?i.texImage3D(ae,0,i.RGBA,1,1,Le,0,i.RGBA,i.UNSIGNED_BYTE,De):i.texImage2D(ae+dt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,De);return ge}let Ee={};Ee[i.TEXTURE_2D]=K(i.TEXTURE_2D,i.TEXTURE_2D,1),Ee[i.TEXTURE_CUBE_MAP]=K(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ee[i.TEXTURE_2D_ARRAY]=K(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ee[i.TEXTURE_3D]=K(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),xe(i.DEPTH_TEST),o.setFunc(so),Te(!1),ct(lu),xe(i.CULL_FACE),Ae(Mr);function xe(H){d[H]!==!0&&(i.enable(H),d[H]=!0)}function Ze(H){d[H]!==!1&&(i.disable(H),d[H]=!1)}function yt(H,ae){return H===i.FRAMEBUFFER?m[i.DRAW_FRAMEBUFFER]===ae&&m[i.READ_FRAMEBUFFER]===ae?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ae),m[i.DRAW_FRAMEBUFFER]=ae,m[i.READ_FRAMEBUFFER]=ae,!0):m[H]===ae?!1:(i.bindFramebuffer(H,ae),m[H]=ae,!0)}function qe(H){return H===i.FRAMEBUFFER&&(H=i.DRAW_FRAMEBUFFER),m[H]||null}function vt(H,ae){let ve=x,Le=!1;if(H){ve=g.get(ae),ve===void 0&&(ve=[],g.set(ae,ve));let De=H.textures;if(ve.length!==De.length||ve[0]!==i.COLOR_ATTACHMENT0){for(let ge=0,dt=De.length;ge<dt;ge++)ve[ge]=i.COLOR_ATTACHMENT0+ge;ve.length=De.length,Le=!0}}else ve[0]!==i.BACK&&(ve[0]=i.BACK,Le=!0);Le&&i.drawBuffers(ve)}function St(H){return E!==H?(i.useProgram(H),E=H,!0):!1}let de={[Sr]:i.FUNC_ADD,[Tf]:i.FUNC_SUBTRACT,[Af]:i.FUNC_REVERSE_SUBTRACT};de[Rf]=i.MIN,de[Cf]=i.MAX;let me={[_c]:i.ZERO,[Sa]:i.ONE,[If]:i.SRC_COLOR,[ba]:i.SRC_ALPHA,[Ff]:i.SRC_ALPHA_SATURATE,[Nf]:i.DST_COLOR,[Lf]:i.DST_ALPHA,[Pf]:i.ONE_MINUS_SRC_COLOR,[wa]:i.ONE_MINUS_SRC_ALPHA,[Uf]:i.ONE_MINUS_DST_COLOR,[Df]:i.ONE_MINUS_DST_ALPHA,[Of]:i.CONSTANT_COLOR,[Bf]:i.ONE_MINUS_CONSTANT_COLOR,[zf]:i.CONSTANT_ALPHA,[kf]:i.ONE_MINUS_CONSTANT_ALPHA};function Ae(H,ae,ve,Le,De,ge,dt,Me,At,tt){if(H===Mr){y===!0&&(Ze(i.BLEND),y=!1);return}if(y===!1&&(xe(i.BLEND),y=!0),H!==xc){if(H!==_||tt!==I){if((w!==Sr||L!==Sr)&&(i.blendEquation(i.FUNC_ADD),w=Sr,L=Sr),tt)switch(H){case So:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case cu:i.blendFunc(i.ONE,i.ONE);break;case hu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case uu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ft("WebGLState: Invalid blending: ",H);break}else switch(H){case So:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case cu:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case hu:ft("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case uu:ft("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ft("WebGLState: Invalid blending: ",H);break}C=null,R=null,b=null,p=null,S.set(0,0,0),O=0,_=H,I=tt}return}De=De||ae,ge=ge||ve,dt=dt||Le,(ae!==w||De!==L)&&(i.blendEquationSeparate(de[ae],de[De]),w=ae,L=De),(ve!==C||Le!==R||ge!==b||dt!==p)&&(i.blendFuncSeparate(me[ve],me[Le],me[ge],me[dt]),C=ve,R=Le,b=ge,p=dt),(Me.equals(S)===!1||At!==O)&&(i.blendColor(Me.r,Me.g,Me.b,At),S.copy(Me),O=At),_=H,I=!1}function Pe(H,ae){H.side===nn?Ze(i.CULL_FACE):xe(i.CULL_FACE);let ve=H.side===On;ae&&(ve=!ve),Te(ve),H.blending===So&&H.transparent===!1?Ae(Mr):Ae(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),r.setMask(H.colorWrite);let Le=H.stencilWrite;a.setTest(Le),Le&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),Dt(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?xe(i.SAMPLE_ALPHA_TO_COVERAGE):Ze(i.SAMPLE_ALPHA_TO_COVERAGE)}function Te(H){z!==H&&(H?i.frontFace(i.CW):i.frontFace(i.CCW),z=H)}function ct(H){H!==bf?(xe(i.CULL_FACE),H!==Y&&(H===lu?i.cullFace(i.BACK):H===wf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ze(i.CULL_FACE),Y=H}function nt(H){H!==U&&(J&&i.lineWidth(H),U=H)}function Dt(H,ae,ve){H?(xe(i.POLYGON_OFFSET_FILL),(X!==ae||Z!==ve)&&(X=ae,Z=ve,o.getReversed()&&(ae=-ae,ve=-ve),i.polygonOffset(ae,ve))):Ze(i.POLYGON_OFFSET_FILL)}function kt(H){H?xe(i.SCISSOR_TEST):Ze(i.SCISSOR_TEST)}function ht(H){H===void 0&&(H=i.TEXTURE0+re-1),se!==H&&(i.activeTexture(H),se=H)}function W(H,ae,ve){ve===void 0&&(se===null?ve=i.TEXTURE0+re-1:ve=se);let Le=Ne[ve];Le===void 0&&(Le={type:void 0,texture:void 0},Ne[ve]=Le),(Le.type!==H||Le.texture!==ae)&&(se!==ve&&(i.activeTexture(ve),se=ve),i.bindTexture(H,ae||Ee[H]),Le.type=H,Le.texture=ae)}function Jt(){let H=Ne[se];H!==void 0&&H.type!==void 0&&(i.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function Re(){try{i.compressedTexImage2D(...arguments)}catch(H){ft("WebGLState:",H)}}function rt(){try{i.compressedTexImage3D(...arguments)}catch(H){ft("WebGLState:",H)}}function pe(){try{i.texSubImage2D(...arguments)}catch(H){ft("WebGLState:",H)}}function Et(){try{i.texSubImage3D(...arguments)}catch(H){ft("WebGLState:",H)}}function st(){try{i.compressedTexSubImage2D(...arguments)}catch(H){ft("WebGLState:",H)}}function mt(){try{i.compressedTexSubImage3D(...arguments)}catch(H){ft("WebGLState:",H)}}function P(){try{i.texStorage2D(...arguments)}catch(H){ft("WebGLState:",H)}}function T(){try{i.texStorage3D(...arguments)}catch(H){ft("WebGLState:",H)}}function ee(){try{i.texImage2D(...arguments)}catch(H){ft("WebGLState:",H)}}function ye(){try{i.texImage3D(...arguments)}catch(H){ft("WebGLState:",H)}}function fe(H){return h[H]!==void 0?h[H]:i.getParameter(H)}function Fe(H,ae){h[H]!==ae&&(i.pixelStorei(H,ae),h[H]=ae)}function Oe(H){M.equals(H)===!1&&(i.scissor(H.x,H.y,H.z,H.w),M.copy(H))}function he(H){f.equals(H)===!1&&(i.viewport(H.x,H.y,H.z,H.w),f.copy(H))}function le(H,ae){let ve=c.get(ae);ve===void 0&&(ve=new WeakMap,c.set(ae,ve));let Le=ve.get(H);Le===void 0&&(Le=i.getUniformBlockIndex(ae,H.name),i.uniformBlockBinding(ae,Le,Le),ve.set(H,Le))}function Ue(H,ae,ve){let De=c.get(ae).get(H);l[De]!==ve&&(i.bindBufferBase(i.UNIFORM_BUFFER,De,ve),l[De]=ve)}function Ye(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),d={},h={},se=null,Ne={},m={},l={},g=new WeakMap,x=[],E=null,y=!1,_=null,w=null,C=null,R=null,L=null,b=null,p=null,S=new it(0,0,0),O=0,I=!1,z=null,Y=null,U=null,X=null,Z=null,M.set(0,0,i.canvas.width,i.canvas.height),f.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:xe,disable:Ze,bindFramebuffer:yt,getBoundFramebuffer:qe,drawBuffers:vt,useProgram:St,setBlending:Ae,setMaterial:Pe,setFlipSided:Te,setCullFace:ct,setLineWidth:nt,setPolygonOffset:Dt,setScissorTest:kt,activeTexture:ht,bindTexture:W,unbindTexture:Jt,compressedTexImage2D:Re,compressedTexImage3D:rt,texImage2D:ee,texImage3D:ye,pixelStorei:Fe,getParameter:fe,updateUBOMapping:le,uniformBlockBinding:Ue,texStorage2D:P,texStorage3D:T,texSubImage2D:pe,texSubImage3D:Et,compressedTexSubImage2D:st,compressedTexSubImage3D:mt,scissor:Oe,viewport:he,reset:Ye}}function $1(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new be,d=new WeakMap,h=new Set,m,g=new WeakMap,x=new Set,E=new FinalizationRegistry(P=>x.delete(P)),y=!1;try{y=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(P,T){return y?new OffscreenCanvas(P,T):ta("canvas")}function w(P,T,ee){let ye=1,fe=mt(P);if((fe.width>ee||fe.height>ee)&&(ye=ee/Math.max(fe.width,fe.height)),ye<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let Fe=Math.floor(ye*fe.width),Oe=Math.floor(ye*fe.height);m===void 0&&(m=_(Fe,Oe));let he=T?_(Fe,Oe):m;return he.width=Fe,he.height=Oe,he.getContext("2d").drawImage(P,0,0,Fe,Oe),xt("WebGLRenderer: Texture has been resized from ("+fe.width+"x"+fe.height+") to ("+Fe+"x"+Oe+")."),he}else return"data"in P&&xt("WebGLRenderer: Image in DataTexture is too big ("+fe.width+"x"+fe.height+")."),P;return P}function C(P){return P.type===Kn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function R(P){i.generateMipmap(P)}function L(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(P,T,ee,ye,fe,Fe=!1){if(P!==null){if(i[P]!==void 0)return i[P];xt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Oe;ye&&(Oe=e.get("EXT_texture_norm16"),Oe||xt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let he=T;if(T===i.RED&&(ee===i.FLOAT&&(he=i.R32F),ee===i.HALF_FLOAT&&(he=i.R16F),ee===i.UNSIGNED_BYTE&&(he=i.R8),ee===i.UNSIGNED_SHORT&&Oe&&(he=Oe.R16_EXT),ee===i.SHORT&&Oe&&(he=Oe.R16_SNORM_EXT)),T===i.RED_INTEGER&&(ee===i.UNSIGNED_BYTE&&(he=i.R8UI),ee===i.UNSIGNED_SHORT&&(he=i.R16UI),ee===i.UNSIGNED_INT&&(he=i.R32UI),ee===i.BYTE&&(he=i.R8I),ee===i.SHORT&&(he=i.R16I),ee===i.INT&&(he=i.R32I)),T===i.RG&&(ee===i.FLOAT&&(he=i.RG32F),ee===i.HALF_FLOAT&&(he=i.RG16F),ee===i.UNSIGNED_BYTE&&(he=i.RG8),ee===i.UNSIGNED_SHORT&&Oe&&(he=Oe.RG16_EXT),ee===i.SHORT&&Oe&&(he=Oe.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(ee===i.UNSIGNED_BYTE&&(he=i.RG8UI),ee===i.UNSIGNED_SHORT&&(he=i.RG16UI),ee===i.UNSIGNED_INT&&(he=i.RG32UI),ee===i.BYTE&&(he=i.RG8I),ee===i.SHORT&&(he=i.RG16I),ee===i.INT&&(he=i.RG32I)),T===i.RGB_INTEGER&&(ee===i.UNSIGNED_BYTE&&(he=i.RGB8UI),ee===i.UNSIGNED_SHORT&&(he=i.RGB16UI),ee===i.UNSIGNED_INT&&(he=i.RGB32UI),ee===i.BYTE&&(he=i.RGB8I),ee===i.SHORT&&(he=i.RGB16I),ee===i.INT&&(he=i.RGB32I)),T===i.RGBA_INTEGER&&(ee===i.UNSIGNED_BYTE&&(he=i.RGBA8UI),ee===i.UNSIGNED_SHORT&&(he=i.RGBA16UI),ee===i.UNSIGNED_INT&&(he=i.RGBA32UI),ee===i.BYTE&&(he=i.RGBA8I),ee===i.SHORT&&(he=i.RGBA16I),ee===i.INT&&(he=i.RGBA32I)),T===i.RGB&&(ee===i.UNSIGNED_SHORT&&Oe&&(he=Oe.RGB16_EXT),ee===i.SHORT&&Oe&&(he=Oe.RGB16_SNORM_EXT),ee===i.UNSIGNED_INT_5_9_9_9_REV&&(he=i.RGB9_E5),ee===i.UNSIGNED_INT_10F_11F_11F_REV&&(he=i.R11F_G11F_B10F)),T===i.RGBA){let le=Fe?ea:Wt.getTransfer(fe);ee===i.FLOAT&&(he=i.RGBA32F),ee===i.HALF_FLOAT&&(he=i.RGBA16F),ee===i.UNSIGNED_BYTE&&(he=le===$t?i.SRGB8_ALPHA8:i.RGBA8),ee===i.UNSIGNED_SHORT&&Oe&&(he=Oe.RGBA16_EXT),ee===i.SHORT&&Oe&&(he=Oe.RGBA16_SNORM_EXT),ee===i.UNSIGNED_SHORT_4_4_4_4&&(he=i.RGBA4),ee===i.UNSIGNED_SHORT_5_5_5_1&&(he=i.RGB5_A1)}return(he===i.R16F||he===i.R32F||he===i.RG16F||he===i.RG32F||he===i.RGBA16F||he===i.RGBA32F)&&e.get("EXT_color_buffer_float"),he}function p(P,T){let ee;return P?T===null||T===Oi||T===wr?ee=i.DEPTH24_STENCIL8:T===Kn?ee=i.DEPTH32F_STENCIL8:T===bo&&(ee=i.DEPTH24_STENCIL8,xt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Oi||T===wr?ee=i.DEPTH_COMPONENT24:T===Kn?ee=i.DEPTH_COMPONENT32F:T===bo&&(ee=i.DEPTH_COMPONENT16),ee}function S(P,T){return C(P)===!0||P.isFramebufferTexture&&P.minFilter!==sn&&P.minFilter!==$n?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function O(P){let T=new WeakRef(P);n.get(P).__ref=T,x.add(T),E.register(P,T,T)}function I(P){let T=n.get(P).__ref;T!==void 0&&(x.delete(T),E.unregister(T))}function z(P){U(P.target)}function Y(P){X(P.target)}function U(P){P.removeEventListener("dispose",z),I(P),re(P),P.isVideoTexture&&d.delete(P),P.isHTMLTexture&&h.delete(P)}function X(P){P.removeEventListener("dispose",Y),I(P),ce(P)}function Z(){for(let P of x){let T=P.deref();T!==void 0&&(T.isRenderTarget===!0?X(T):U(T))}x.clear(),h.clear()}function re(P){let T=n.get(P);if(T.__webglInit===void 0)return;let ee=P.source,ye=g.get(ee);if(ye){let fe=ye[T.__cacheKey];fe.usedTimes--,fe.usedTimes===0&&J(P),Object.keys(ye).length===0&&g.delete(ee)}n.remove(P)}function J(P){let T=n.get(P);i.deleteTexture(T.__webglTexture);let ee=P.source,ye=g.get(ee);delete ye[T.__cacheKey],o.memory.textures--}function ce(P){let T=n.get(P);T.__depthDisposeCallback&&T.__depthDisposeCallback();let ee=P.depthTexture;if(ee&&ee.renderTarget===P&&U(ee),P.isWebGLCubeRenderTarget)for(let fe=0;fe<6;fe++){if(Array.isArray(T.__webglFramebuffer[fe]))for(let Fe=0;Fe<T.__webglFramebuffer[fe].length;Fe++)i.deleteFramebuffer(T.__webglFramebuffer[fe][Fe]);else i.deleteFramebuffer(T.__webglFramebuffer[fe]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[fe])}else{if(Array.isArray(T.__webglFramebuffer))for(let fe=0;fe<T.__webglFramebuffer.length;fe++)i.deleteFramebuffer(T.__webglFramebuffer[fe]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let fe=0;fe<T.__webglColorRenderbuffer.length;fe++)T.__webglColorRenderbuffer[fe]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[fe]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let ye=P.textures;for(let fe=0,Fe=ye.length;fe<Fe;fe++){let Oe=n.get(ye[fe]);Oe.__webglTexture&&(i.deleteTexture(Oe.__webglTexture),o.memory.textures--),n.remove(ye[fe])}n.remove(P)}let ne=0;function se(){ne=0}function Ne(){return ne}function Ve(P){ne=P}function k(){let P=ne;return P>=s.maxTextures&&xt("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),ne+=1,P}function M(P){let T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.mipmapsAutoUpdate),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function f(P,T){let ee=n.get(P);if(P.isVideoTexture&&Et(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&ee.__version!==P.version){let ye=P.image;if(ye===null)xt("WebGLRenderer: Texture marked for update but no image data found.");else if(ye.complete===!1)xt("WebGLRenderer: Texture marked for update but image is incomplete");else{Ae(ee,P,T);return}}else P.isExternalTexture&&(ee.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,ee.__webglTexture,i.TEXTURE0+T)}function K(P,T){let ee=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&ee.__version!==P.version){Ae(ee,P,T);return}else P.isExternalTexture&&(ee.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,ee.__webglTexture,i.TEXTURE0+T)}function Ee(P,T){let ee=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&ee.__version!==P.version){Ae(ee,P,T);return}t.bindTexture(i.TEXTURE_3D,ee.__webglTexture,i.TEXTURE0+T)}function xe(P,T){let ee=n.get(P);if(P.version>0&&ee.__version!==P.version){Pe(ee,P,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,ee.__webglTexture,i.TEXTURE0+T)}let Ze={[ro]:i.REPEAT,[Wi]:i.CLAMP_TO_EDGE,[Vl]:i.MIRRORED_REPEAT},yt={[sn]:i.NEAREST,[yc]:i.NEAREST_MIPMAP_NEAREST,[vu]:i.NEAREST_MIPMAP_LINEAR,[$n]:i.LINEAR,[Vf]:i.LINEAR_MIPMAP_NEAREST,[br]:i.LINEAR_MIPMAP_LINEAR},qe={[Yf]:i.NEVER,[Cu]:i.ALWAYS,[Zf]:i.LESS,[Au]:i.LEQUAL,[Jf]:i.EQUAL,[Ru]:i.GEQUAL,[$f]:i.GREATER,[jf]:i.NOTEQUAL};function vt(P,T){let ee=T.magFilter,ye=T.minFilter;if(T.type===Kn&&T.format!==qi&&T.format!==ji&&e.has("OES_texture_float_linear")===!1&&((ee!==sn||ye!==sn&&ye!==yc)&&Xi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),ee=sn,ye=ye!==sn&&ye!==$n&&T.mipmaps.length>0?yc:sn),i.texParameteri(P,i.TEXTURE_WRAP_S,Ze[T.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,Ze[T.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,Ze[T.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,yt[ee]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,yt[ye]),T.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,qe[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===sn||T.minFilter!==vu&&T.minFilter!==br||T.type===Kn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let fe=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,fe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function St(P,T){let ee=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",z),O(T));let ye=T.source,fe=g.get(ye);fe===void 0&&(fe={},g.set(ye,fe));let Fe=M(T);if(Fe!==P.__cacheKey){fe[Fe]===void 0&&(fe[Fe]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,ee=!0),fe[Fe].usedTimes++;let Oe=fe[P.__cacheKey];Oe!==void 0&&(fe[P.__cacheKey].usedTimes--,Oe.usedTimes===0&&J(T)),P.__cacheKey=Fe,P.__webglTexture=fe[Fe].texture}return ee}function de(P,T,ee){return Math.floor(Math.floor(P/ee)/T)}function me(P,T,ee,ye){let Fe=P.updateRanges;if(Fe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,ee,ye,T.data);else{Fe.sort((Ye,H)=>Ye.start-H.start);let Oe=0;for(let Ye=1;Ye<Fe.length;Ye++){let H=Fe[Oe],ae=Fe[Ye],ve=H.start+H.count,Le=de(ae.start,T.width,4),De=de(H.start,T.width,4);ae.start<=ve+1&&Le===De&&de(ae.start+ae.count-1,T.width,4)===Le?H.count=Math.max(H.count,ae.start+ae.count-H.start):(++Oe,Fe[Oe]=ae)}Fe.length=Oe+1;let he=t.getParameter(i.UNPACK_ROW_LENGTH),le=t.getParameter(i.UNPACK_SKIP_PIXELS),Ue=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let Ye=0,H=Fe.length;Ye<H;Ye++){let ae=Fe[Ye],ve=Math.floor(ae.start/4),Le=Math.ceil(ae.count/4),De=ve%T.width,ge=Math.floor(ve/T.width),dt=Le,Me=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,De),t.pixelStorei(i.UNPACK_SKIP_ROWS,ge),t.texSubImage2D(i.TEXTURE_2D,0,De,ge,dt,Me,ee,ye,T.data)}P.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,he),t.pixelStorei(i.UNPACK_SKIP_PIXELS,le),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ue)}}function Ae(P,T,ee){let ye=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ye=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ye=i.TEXTURE_3D);let fe=St(P,T),Fe=T.source;t.bindTexture(ye,P.__webglTexture,i.TEXTURE0+ee);let Oe=n.get(Fe);if(Fe.version!==Oe.__version||fe===!0){if(t.activeTexture(i.TEXTURE0+ee),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let Me=Wt.getPrimaries(Wt.workingColorSpace),At=T.colorSpace===Ms?null:Wt.getPrimaries(T.colorSpace),tt=T.colorSpace===Ms||Me===At?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt)}t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let le=w(T.image,!1,s.maxTextureSize);le=st(T,le);let Ue=r.convert(T.format,T.colorSpace),Ye=r.convert(T.type),H=b(T.internalFormat,Ue,Ye,T.normalized,T.colorSpace,T.isVideoTexture);vt(ye,T);let ae,ve=T.mipmaps,Le=T.isVideoTexture!==!0,De=Oe.__version===void 0||fe===!0,ge=Fe.dataReady,dt=S(T,le);if(T.isDepthTexture)H=p(T.format===ji,T.type),De&&(Le?t.texStorage2D(i.TEXTURE_2D,1,H,le.width,le.height):t.texImage2D(i.TEXTURE_2D,0,H,le.width,le.height,0,Ue,Ye,null));else if(T.isDataTexture)if(ve.length>0){Le&&De&&t.texStorage2D(i.TEXTURE_2D,dt,H,ve[0].width,ve[0].height);for(let Me=0,At=ve.length;Me<At;Me++)ae=ve[Me],Le?ge&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,ae.width,ae.height,Ue,Ye,ae.data):t.texImage2D(i.TEXTURE_2D,Me,H,ae.width,ae.height,0,Ue,Ye,ae.data);T.generateMipmaps=!1}else Le?(De&&t.texStorage2D(i.TEXTURE_2D,dt,H,le.width,le.height),ge&&me(T,le,Ue,Ye)):t.texImage2D(i.TEXTURE_2D,0,H,le.width,le.height,0,Ue,Ye,le.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Le&&De&&t.texStorage3D(i.TEXTURE_2D_ARRAY,dt,H,ve[0].width,ve[0].height,le.depth);for(let Me=0,At=ve.length;Me<At;Me++)if(ae=ve[Me],T.format!==Bi)if(Ue!==null)if(Le){if(ge)if(T.layerUpdates.size>0){let tt=Bu(ae.width,ae.height,T.format,T.type);for(let Ie of T.layerUpdates){let Rt=ae.data.subarray(Ie*tt/ae.data.BYTES_PER_ELEMENT,(Ie+1)*tt/ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,Ie,ae.width,ae.height,1,Ue,Rt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,0,ae.width,ae.height,le.depth,Ue,ae.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Me,H,ae.width,ae.height,le.depth,0,ae.data,0,0);else xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Le?ge&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,0,ae.width,ae.height,le.depth,Ue,Ye,ae.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Me,H,ae.width,ae.height,le.depth,0,Ue,Ye,ae.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Le&&De&&t.texStorage2D(i.TEXTURE_2D,dt,H,ve[0].width,ve[0].height);for(let Me=0,At=ve.length;Me<At;Me++)ae=ve[Me],T.format!==Bi?Ue!==null?Le?ge&&t.compressedTexSubImage2D(i.TEXTURE_2D,Me,0,0,ae.width,ae.height,Ue,ae.data):t.compressedTexImage2D(i.TEXTURE_2D,Me,H,ae.width,ae.height,0,ae.data):xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Le?ge&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,ae.width,ae.height,Ue,Ye,ae.data):t.texImage2D(i.TEXTURE_2D,Me,H,ae.width,ae.height,0,Ue,Ye,ae.data)}else if(T.isDataArrayTexture)if(Le){if(De&&t.texStorage3D(i.TEXTURE_2D_ARRAY,dt,H,le.width,le.height,le.depth),ge)if(T.layerUpdates.size>0){let Me=Bu(le.width,le.height,T.format,T.type);for(let At of T.layerUpdates){let tt=le.data.subarray(At*Me/le.data.BYTES_PER_ELEMENT,(At+1)*Me/le.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,At,le.width,le.height,1,Ue,Ye,tt)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,le.width,le.height,le.depth,Ue,Ye,le.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,H,le.width,le.height,le.depth,0,Ue,Ye,le.data);else if(T.isData3DTexture)Le?(De&&t.texStorage3D(i.TEXTURE_3D,dt,H,le.width,le.height,le.depth),ge&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,le.width,le.height,le.depth,Ue,Ye,le.data)):t.texImage3D(i.TEXTURE_3D,0,H,le.width,le.height,le.depth,0,Ue,Ye,le.data);else if(T.isFramebufferTexture){if(De)if(Le)t.texStorage2D(i.TEXTURE_2D,dt,H,le.width,le.height);else{let Me=le.width,At=le.height;for(let tt=0;tt<dt;tt++)t.texImage2D(i.TEXTURE_2D,tt,H,Me,At,0,Ue,Ye,null),Me>>=1,At>>=1}}else if(T.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let Me=i.canvas;if(Me.getAttribute("content")!=="drawable"&&Me.setAttribute("content","drawable"),le.hasAttribute("drawable")||le.setAttribute("drawable",""),le.parentNode!==Me){Me.appendChild(le),h.add(T),Me.onpaint=Rt=>{let fn=Rt.changedElements;for(let qt of h)fn.includes(qt.image)&&(qt.needsUpdate=!0)},Me.requestPaint();return}let At;try{At=Me.getElementImageDefaultSize(le)}catch(Rt){if(Rt.name!=="InvalidStateError")throw Rt;Me.requestPaint();return}let tt=Math.ceil(At.width),Ie=Math.ceil(At.height);if(tt===0||Ie===0)return;(De||P.__width!==tt||P.__height!==Ie)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,tt,Ie,0,i.RGBA,i.UNSIGNED_BYTE,null),P.__width=tt,P.__height=Ie),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,le,{width:tt,height:Ie}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ve.length>0){if(Le&&De){let Me=mt(ve[0]);t.texStorage2D(i.TEXTURE_2D,dt,H,Me.width,Me.height)}for(let Me=0,At=ve.length;Me<At;Me++)ae=ve[Me],Le?ge&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,Ue,Ye,ae):t.texImage2D(i.TEXTURE_2D,Me,H,Ue,Ye,ae);T.generateMipmaps=!1}else if(Le){if(De){let Me=mt(le);t.texStorage2D(i.TEXTURE_2D,dt,H,Me.width,Me.height)}ge&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ue,Ye,le)}else t.texImage2D(i.TEXTURE_2D,0,H,Ue,Ye,le);C(T)&&T.mipmapsAutoUpdate===!0&&R(ye),Oe.__version=Fe.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function Pe(P,T,ee){if(T.image.length!==6)return;let ye=St(P,T),fe=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+ee);let Fe=n.get(fe);if(fe.version!==Fe.__version||ye===!0){t.activeTexture(i.TEXTURE0+ee);let Oe=Wt.getPrimaries(Wt.workingColorSpace),he=T.colorSpace===Ms?null:Wt.getPrimaries(T.colorSpace),le=T.colorSpace===Ms||Oe===he?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,le);let Ue=T.isCompressedTexture||T.image[0].isCompressedTexture,Ye=T.image[0]&&T.image[0].isDataTexture,H=[];for(let Ie=0;Ie<6;Ie++)!Ue&&!Ye?H[Ie]=w(T.image[Ie],!0,s.maxCubemapSize):H[Ie]=Ye?T.image[Ie].image:T.image[Ie],H[Ie]=st(T,H[Ie]);let ae=H[0],ve=r.convert(T.format,T.colorSpace),Le=r.convert(T.type),De=b(T.internalFormat,ve,Le,T.normalized,T.colorSpace),ge=T.isVideoTexture!==!0,dt=Fe.__version===void 0||ye===!0,Me=fe.dataReady,At=S(T,ae);vt(i.TEXTURE_CUBE_MAP,T);let tt;if(T.isDepthTexture){if(De=p(T.format===ji,T.type),dt)if(ge)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,De,ae.width,ae.height);else for(let Ie=0;Ie<6;Ie++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,De,ae.width,ae.height,0,ve,Le,null)}else if(Ue){ge&&dt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,At,De,ae.width,ae.height);for(let Ie=0;Ie<6;Ie++){tt=H[Ie].mipmaps;for(let Rt=0;Rt<tt.length;Rt++){let fn=tt[Rt];T.format!==Bi?ve!==null?ge?Me&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Rt,0,0,fn.width,fn.height,ve,fn.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Rt,De,fn.width,fn.height,0,fn.data):xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ge?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Rt,0,0,fn.width,fn.height,ve,Le,fn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Rt,De,fn.width,fn.height,0,ve,Le,fn.data)}}}else{if(tt=T.mipmaps,ge&&dt){tt.length>0&&At++;let Ie=mt(H[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,At,De,Ie.width,Ie.height)}for(let Ie=0;Ie<6;Ie++)if(Ye){ge?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,0,0,H[Ie].width,H[Ie].height,ve,Le,H[Ie].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,De,H[Ie].width,H[Ie].height,0,ve,Le,H[Ie].data);for(let Rt=0;Rt<tt.length;Rt++){let qt=tt[Rt].image[Ie].image;ge?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Rt+1,0,0,qt.width,qt.height,ve,Le,qt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Rt+1,De,qt.width,qt.height,0,ve,Le,qt.data)}}else{ge?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,0,0,ve,Le,H[Ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,De,ve,Le,H[Ie]);for(let Rt=0;Rt<tt.length;Rt++){let fn=tt[Rt];ge?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Rt+1,0,0,ve,Le,fn.image[Ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Rt+1,De,ve,Le,fn.image[Ie])}}}C(T)&&T.mipmapsAutoUpdate===!0&&R(i.TEXTURE_CUBE_MAP),Fe.__version=fe.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function Te(P,T,ee,ye,fe,Fe){let Oe=r.convert(ee.format,ee.colorSpace),he=r.convert(ee.type),le=b(ee.internalFormat,Oe,he,ee.normalized,ee.colorSpace),Ue=n.get(T),Ye=n.get(ee);if(Ye.__renderTarget=T,!Ue.__hasExternalTextures){let H=Math.max(1,T.width>>Fe),ae=Math.max(1,T.height>>Fe);fe===i.TEXTURE_3D||fe===i.TEXTURE_2D_ARRAY?t.texImage3D(fe,Fe,le,H,ae,T.depth,0,Oe,he,null):t.texImage2D(fe,Fe,le,H,ae,0,Oe,he,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),pe(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ye,fe,Ye.__webglTexture,0,rt(T)):(fe===i.TEXTURE_2D||fe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&fe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ye,fe,Ye.__webglTexture,Fe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ct(P,T,ee){if(i.bindRenderbuffer(i.RENDERBUFFER,P),T.depthBuffer){let ye=T.depthTexture,fe=ye&&ye.isDepthTexture?ye.type:null,Fe=p(T.stencilBuffer,fe),Oe=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;pe(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,rt(T),Fe,T.width,T.height):ee?i.renderbufferStorageMultisample(i.RENDERBUFFER,rt(T),Fe,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Fe,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Oe,i.RENDERBUFFER,P)}else{let ye=T.textures;for(let fe=0;fe<ye.length;fe++){let Fe=ye[fe],Oe=r.convert(Fe.format,Fe.colorSpace),he=r.convert(Fe.type),le=b(Fe.internalFormat,Oe,he,Fe.normalized,Fe.colorSpace);pe(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,rt(T),le,T.width,T.height):ee?i.renderbufferStorageMultisample(i.RENDERBUFFER,rt(T),le,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,le,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function nt(P,T,ee){let ye=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let fe=n.get(T.depthTexture);fe.__renderTarget=T;let Fe=ye?T.depthTexture.image[0]:T.depthTexture.image;(!fe.__webglTexture||Fe.width!==T.width||Fe.height!==T.height)&&(Fe.width=T.width,Fe.height=T.height,T.depthTexture.needsUpdate=!0),ye?xe(T.depthTexture,0):f(T.depthTexture,0);let Oe=fe.__webglTexture,he=rt(T),le=ye?i.TEXTURE_CUBE_MAP_POSITIVE_X+ee:i.TEXTURE_2D,Ue=T.depthTexture.format===ji?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===qi)pe(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ue,le,Oe,0,he):i.framebufferTexture2D(i.FRAMEBUFFER,Ue,le,Oe,0);else if(T.depthTexture.format===ji)pe(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ue,le,Oe,0,he):i.framebufferTexture2D(i.FRAMEBUFFER,Ue,le,Oe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Dt(P){let T=n.get(P),ee=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){let ye=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ye){let fe=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ye.removeEventListener("dispose",fe)};ye.addEventListener("dispose",fe),T.__depthDisposeCallback=fe}T.__boundDepthTexture=ye}if(P.depthTexture&&!T.__autoAllocateDepthBuffer)if(ee)for(let ye=0;ye<6;ye++)nt(T.__webglFramebuffer[ye],P,ye);else P.texture.mipmaps.length>0?nt(T.__webglFramebuffer[0],P,0):nt(T.__webglFramebuffer,P,0);else if(ee){T.__webglDepthbuffer=[];for(let ye=0;ye<6;ye++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[ye]),T.__webglDepthbuffer[ye]===void 0)T.__webglDepthbuffer[ye]=i.createRenderbuffer(),ct(T.__webglDepthbuffer[ye],P,!1);else{let fe=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Fe=T.__webglDepthbuffer[ye];i.bindRenderbuffer(i.RENDERBUFFER,Fe),i.framebufferRenderbuffer(i.FRAMEBUFFER,fe,i.RENDERBUFFER,Fe)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),ct(T.__webglDepthbuffer,P,!1);else{let fe=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Fe=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Fe),i.framebufferRenderbuffer(i.FRAMEBUFFER,fe,i.RENDERBUFFER,Fe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function kt(P,T,ee){let ye=n.get(P);T!==void 0&&Te(ye.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ee!==void 0&&Dt(P)}function ht(P){let T=P.texture,ee=n.get(P),ye=n.get(T);P.addEventListener("dispose",Y),O(P);let fe=P.textures,Fe=P.isWebGLCubeRenderTarget===!0,Oe=fe.length>1;if(Oe||(ye.__webglTexture===void 0&&(ye.__webglTexture=i.createTexture()),ye.__version=T.version,o.memory.textures++),Fe){ee.__webglFramebuffer=[];for(let he=0;he<6;he++)if(T.mipmaps.length>0){ee.__webglFramebuffer[he]=[];for(let le=0;le<T.mipmaps.length;le++)ee.__webglFramebuffer[he][le]=i.createFramebuffer()}else ee.__webglFramebuffer[he]=i.createFramebuffer()}else{if(T.mipmaps.length>0){ee.__webglFramebuffer=[];for(let he=0;he<T.mipmaps.length;he++)ee.__webglFramebuffer[he]=i.createFramebuffer()}else ee.__webglFramebuffer=i.createFramebuffer();if(Oe)for(let he=0,le=fe.length;he<le;he++){let Ue=n.get(fe[he]);Ue.__webglTexture===void 0&&(Ue.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&pe(P)===!1){ee.__webglMultisampledFramebuffer=i.createFramebuffer(),ee.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,ee.__webglMultisampledFramebuffer);for(let he=0;he<fe.length;he++){let le=fe[he];ee.__webglColorRenderbuffer[he]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ee.__webglColorRenderbuffer[he]);let Ue=r.convert(le.format,le.colorSpace),Ye=r.convert(le.type),H=b(le.internalFormat,Ue,Ye,le.normalized,le.colorSpace,P.isXRRenderTarget===!0),ae=rt(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,ae,H,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,ee.__webglColorRenderbuffer[he])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(ee.__webglDepthRenderbuffer=i.createRenderbuffer(),ct(ee.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Fe){t.bindTexture(i.TEXTURE_CUBE_MAP,ye.__webglTexture),vt(i.TEXTURE_CUBE_MAP,T);for(let he=0;he<6;he++)if(T.mipmaps.length>0)for(let le=0;le<T.mipmaps.length;le++)Te(ee.__webglFramebuffer[he][le],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+he,le);else Te(ee.__webglFramebuffer[he],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0);C(T)?R(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(Oe){for(let he=0,le=fe.length;he<le;he++){let Ue=fe[he],Ye=n.get(Ue),H=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(H=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(H,Ye.__webglTexture),vt(H,Ue),Te(ee.__webglFramebuffer,P,Ue,i.COLOR_ATTACHMENT0+he,H,0),C(Ue)&&R(H)}t.unbindTexture()}else{let he=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(he=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(he,ye.__webglTexture),vt(he,T),T.mipmaps.length>0)for(let le=0;le<T.mipmaps.length;le++)Te(ee.__webglFramebuffer[le],P,T,i.COLOR_ATTACHMENT0,he,le);else Te(ee.__webglFramebuffer,P,T,i.COLOR_ATTACHMENT0,he,0);C(T)?R(he):T.mipmaps.length>0&&i.texParameteri(he,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&Dt(P)}function W(P){let T=P.textures;for(let ee=0,ye=T.length;ee<ye;ee++){let fe=T[ee];if(C(fe)&&fe.mipmapsAutoUpdate===!0){let Fe=L(P),Oe=n.get(fe).__webglTexture;t.bindTexture(Fe,Oe),R(Fe),t.unbindTexture()}}}let Jt=[];function Re(P){if(P.samples>0){if(pe(P)===!1){let T=P.textures,ee=P.width,ye=P.height,fe=i.COLOR_BUFFER_BIT,Fe=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Oe=n.get(P),he=T.length>1;if(he)for(let Ue=0;Ue<T.length;Ue++)t.bindFramebuffer(i.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ue,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Oe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ue,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer);for(let Ue=0;Ue<T.length;Ue++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(fe|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(fe|=i.STENCIL_BUFFER_BIT)),he){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Oe.__webglColorRenderbuffer[Ue]);let Ye=n.get(T[Ue]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ye,0)}i.blitFramebuffer(0,0,ee,ye,0,0,ee,ye,fe,i.NEAREST),l===!0&&(Jt.length=0,Jt.push(i.COLOR_ATTACHMENT0+Ue),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&Jt.push(Fe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Jt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),he)for(let Ue=0;Ue<T.length;Ue++){t.bindFramebuffer(i.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ue,i.RENDERBUFFER,Oe.__webglColorRenderbuffer[Ue]);let Ye=n.get(T[Ue]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Oe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ue,i.TEXTURE_2D,Ye,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let T=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function rt(P){return Math.min(s.maxSamples,P.samples)}function pe(P){let T=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Et(P){let T=o.render.frame;d.get(P)!==T&&(d.set(P,T),P.update())}function st(P,T){let ee=P.colorSpace,ye=P.format,fe=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||ee!==gr&&ee!==Ms&&(Wt.getTransfer(ee)===$t?(ye!==Bi||fe!==ri)&&xt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ft("WebGLTextures: Unsupported texture color space:",ee)),T}function mt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=se,this.getTextureUnits=Ne,this.setTextureUnits=Ve,this.setTexture2D=f,this.setTexture2DArray=K,this.setTexture3D=Ee,this.setTextureCube=xe,this.rebindTextures=kt,this.setupRenderTarget=ht,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=Re,this.setupDepthRenderbuffer=Dt,this.setupFrameBufferTexture=Te,this.useMultisampledRTT=pe,this.dispose=Z}function j1(i,e){function t(n,s=Ms){let r,o=Wt.getTransfer(s);if(n===ri)return i.UNSIGNED_BYTE;if(n===Mc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Sc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===bu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===wu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Mu)return i.BYTE;if(n===Su)return i.SHORT;if(n===bo)return i.UNSIGNED_SHORT;if(n===vc)return i.INT;if(n===Oi)return i.UNSIGNED_INT;if(n===Kn)return i.FLOAT;if(n===oi)return i.HALF_FLOAT;if(n===Eu)return i.ALPHA;if(n===Tu)return i.RGB;if(n===Bi)return i.RGBA;if(n===qi)return i.DEPTH_COMPONENT;if(n===ji)return i.DEPTH_STENCIL;if(n===bc)return i.RED;if(n===wc)return i.RED_INTEGER;if(n===Xs)return i.RG;if(n===Ec)return i.RG_INTEGER;if(n===Tc)return i.RGBA_INTEGER;if(n===Ra||n===Ca||n===Ia||n===Pa)if(o===$t)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ra)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ra)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ca)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ia)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Pa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ac||n===Rc||n===Cc||n===Ic)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ac)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Rc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Cc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ic)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Pc||n===Lc||n===Dc||n===Nc||n===Uc||n===La||n===Fc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Pc||n===Lc)return o===$t?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Dc)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Nc)return r.COMPRESSED_R11_EAC;if(n===Uc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===La)return r.COMPRESSED_RG11_EAC;if(n===Fc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Oc||n===Bc||n===zc||n===kc||n===Hc||n===Gc||n===Vc||n===Wc||n===Xc||n===qc||n===Yc||n===Zc||n===Jc||n===$c)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Oc)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Bc)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===zc)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===kc)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Hc)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Gc)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Vc)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Wc)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Xc)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===qc)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Yc)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Zc)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Jc)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===$c)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===jc||n===Kc||n===Qc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===jc)return o===$t?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Kc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Qc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===eh||n===th||n===Da||n===nh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===eh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===th)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Da)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===nh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===wr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var K1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Q1=`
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

}`,Qu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ca(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new si({vertexShader:K1,fragmentShader:Q1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Pt(new xi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ed=class extends Yi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,d=null,h=null,m=null,g=null,x=null,E=typeof XRWebGLBinding<"u",y=new Qu,_={},w=t.getContextAttributes(),C=null,R=null,L=[],b=[],p=new be,S=null,O=null,I=new kn;I.viewport=new Qt;let z=new kn;z.viewport=new Qt;let Y=[I,z],U=new mc,X=null,Z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(M){let f=L[M];return f===void 0&&(f=new uo,L[M]=f),f.getTargetRaySpace()},this.getControllerGrip=function(M){let f=L[M];return f===void 0&&(f=new uo,L[M]=f),f.getGripSpace()},this.getHand=function(M){let f=L[M];return f===void 0&&(f=new uo,L[M]=f),f.getHandSpace()};function re(M){let f=b.indexOf(M.inputSource);if(f===-1)return;let K=L[f];K!==void 0&&(K.update(M.inputSource,M.frame,c||o),K.dispatchEvent({type:M.type,data:M.inputSource}))}function J(){s.removeEventListener("select",re),s.removeEventListener("selectstart",re),s.removeEventListener("selectend",re),s.removeEventListener("squeeze",re),s.removeEventListener("squeezestart",re),s.removeEventListener("squeezeend",re),s.removeEventListener("end",J),s.removeEventListener("inputsourceschange",ce);for(let M=0;M<L.length;M++){let f=b[M];f!==null&&(b[M]=null,L[M].disconnect(f))}X=null,Z=null,y.reset();for(let M in _)delete _[M];if(e.setRenderTarget(C),g=null,m=null,h=null,s=null,R=null,k.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(p.width,p.height,!1),O!==null){let M=O.camera;M.fov=O.fov,M.zoom=O.zoom,M.updateProjectionMatrix(),O=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(M){r=M,n.isPresenting===!0&&xt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(M){a=M,n.isPresenting===!0&&xt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(M){c=M},this.getBaseLayer=function(){return m!==null?m:g},this.getBinding=function(){return h===null&&E&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(M){if(s=M,s!==null){if(C=e.getRenderTarget(),s.addEventListener("select",re),s.addEventListener("selectstart",re),s.addEventListener("selectend",re),s.addEventListener("squeeze",re),s.addEventListener("squeezestart",re),s.addEventListener("squeezeend",re),s.addEventListener("end",J),s.addEventListener("inputsourceschange",ce),w.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(p),E&&"createProjectionLayer"in XRWebGLBinding.prototype){let K=null,Ee=null,xe=null;w.depth&&(xe=w.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,K=w.stencil?ji:qi,Ee=w.stencil?wr:Oi);let Ze={colorFormat:t.RGBA8,depthFormat:xe,scaleFactor:r};h=this.getBinding(),m=h.createProjectionLayer(Ze),s.updateRenderState({layers:[m]}),e.setPixelRatio(1),e.setSize(m.textureWidth,m.textureHeight,!1),R=new Xn(m.textureWidth,m.textureHeight,{format:Bi,type:ri,depthTexture:new Ai(m.textureWidth,m.textureHeight,Ee,void 0,void 0,void 0,void 0,void 0,void 0,K),stencilBuffer:w.stencil,colorSpace:e.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}else{let K={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,t,K),s.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),R=new Xn(g.framebufferWidth,g.framebufferHeight,{format:Bi,type:ri,colorSpace:e.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}R.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),k.setContext(s),k.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function ce(M){for(let f=0;f<M.removed.length;f++){let K=M.removed[f],Ee=b.indexOf(K);Ee>=0&&(b[Ee]=null,L[Ee].disconnect(K))}for(let f=0;f<M.added.length;f++){let K=M.added[f],Ee=b.indexOf(K);if(Ee===-1){for(let Ze=0;Ze<L.length;Ze++)if(Ze>=b.length){b.push(K),Ee=Ze;break}else if(b[Ze]===null){b[Ze]=K,Ee=Ze;break}if(Ee===-1)break}let xe=L[Ee];xe&&xe.connect(K)}}function ne(M,f){f===null?M.matrixWorld.copy(M.matrix):M.matrixWorld.multiplyMatrices(f.matrixWorld,M.matrix),M.matrixWorldInverse.copy(M.matrixWorld).invert()}this.updateCamera=function(M){if(s===null)return;let f=M.near,K=M.far;y.texture!==null&&(y.depthNear>0&&(f=y.depthNear),y.depthFar>0&&(K=y.depthFar)),U.near=z.near=I.near=f,U.far=z.far=I.far=K,(X!==U.near||Z!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),X=U.near,Z=U.far),U.layers.mask=M.layers.mask|6,I.layers.mask=U.layers.mask&-5,z.layers.mask=U.layers.mask&-3;let Ee=M.parent,xe=U.cameras;ne(U,Ee);for(let Ze=0;Ze<xe.length;Ze++)ne(xe[Ze],Ee);U.projectionMatrix.copy(I.projectionMatrix),U.projectionMatrixInverse.copy(I.projectionMatrixInverse),O===null&&M.isPerspectiveCamera&&(O={camera:M,fov:M.fov,zoom:M.zoom}),se(M,U,Ee)};function se(M,f,K){K===null?M.matrix.copy(f.matrixWorld):(M.matrix.copy(K.matrixWorld),M.matrix.invert(),M.matrix.multiply(f.matrixWorld)),M.matrix.decompose(M.position,M.quaternion,M.scale),M.updateMatrixWorld(!0),M.projectionMatrix.copy(f.projectionMatrix),M.projectionMatrixInverse.copy(f.projectionMatrixInverse),M.isPerspectiveCamera&&(M.fov=lo*2*Math.atan(1/M.projectionMatrix.elements[5]),M.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(m===null&&g===null))return l},this.setFoveation=function(M){l=M,m!==null&&(m.fixedFoveation=M),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=M)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(U)},this.getCameraTexture=function(M){return _[M]};let Ne=null;function Ve(M,f){if(d=f.getViewerPose(c||o),x=f,d!==null){let K=d.views;g!==null&&(e.setRenderTargetFramebuffer(R,g.framebuffer),e.setRenderTarget(R));let Ee=!1;K.length!==U.cameras.length&&(U.cameras.length=0,Ee=!0);for(let qe=0;qe<K.length;qe++){let vt=K[qe],St=null;if(g!==null)St=g.getViewport(vt);else{let me=h.getViewSubImage(m,vt);St=me.viewport,qe===0&&(e.setRenderTargetTextures(R,me.colorTexture,me.depthStencilTexture),e.setRenderTarget(R))}let de=Y[qe];de===void 0&&(de=new kn,de.layers.enable(qe),de.viewport=new Qt,Y[qe]=de),de.matrix.fromArray(vt.transform.matrix),de.matrix.decompose(de.position,de.quaternion,de.scale),de.projectionMatrix.fromArray(vt.projectionMatrix),de.projectionMatrixInverse.copy(de.projectionMatrix).invert(),de.viewport.set(St.x,St.y,St.width,St.height),qe===0&&(U.matrix.copy(de.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Ee===!0&&U.cameras.push(de)}let xe=s.enabledFeatures;if(xe&&xe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&E){h=n.getBinding();let qe=h.getDepthInformation(K[0]);qe&&qe.isValid&&qe.texture&&y.init(qe,s.renderState)}if(xe&&xe.includes("camera-access")&&E){e.state.unbindTexture(),h=n.getBinding();for(let qe=0;qe<K.length;qe++){let vt=K[qe].camera;if(vt){let St=_[vt];St||(St=new ca,_[vt]=St);let de=h.getCameraImage(vt);St.sourceTexture=de}}}}for(let K=0;K<L.length;K++){let Ee=b[K],xe=L[K];Ee!==null&&xe!==void 0&&xe.update(Ee,f,c||o)}Ne&&Ne(M,f),f.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:f}),x=null}let k=new N0;k.setAnimationLoop(Ve),this.setAnimationLoop=function(M){Ne=M},this.dispose=function(){}}},ev=new Xt,W0=new bt;W0.set(-1,0,0,0,1,0,0,0,1);function tv(i,e){function t(y,_){y.matrixAutoUpdate===!0&&y.updateMatrix(),_.value.copy(y.matrix)}function n(y,_){_.color.getRGB(y.fogColor.value,Uu(i)),_.isFog?(y.fogNear.value=_.near,y.fogFar.value=_.far):_.isFogExp2&&(y.fogDensity.value=_.density)}function s(y,_,w,C,R){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?r(y,_):_.isMeshLambertMaterial?(r(y,_),_.envMap&&(y.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(r(y,_),h(y,_)):_.isMeshPhongMaterial?(r(y,_),d(y,_),_.envMap&&(y.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(r(y,_),m(y,_),_.isMeshPhysicalMaterial&&g(y,_,R)):_.isMeshMatcapMaterial?(r(y,_),x(y,_)):_.isMeshDepthMaterial?r(y,_):_.isMeshDistanceMaterial?(r(y,_),E(y,_)):_.isMeshNormalMaterial?r(y,_):_.isLineBasicMaterial?(o(y,_),_.isLineDashedMaterial&&a(y,_)):_.isPointsMaterial?l(y,_,w,C):_.isSpriteMaterial?c(y,_):_.isShadowMaterial?(y.color.value.copy(_.color),y.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function r(y,_){y.opacity.value=_.opacity,_.color&&y.diffuse.value.copy(_.color),_.emissive&&y.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(y.map.value=_.map,t(_.map,y.mapTransform)),_.alphaMap&&(y.alphaMap.value=_.alphaMap,t(_.alphaMap,y.alphaMapTransform)),_.bumpMap&&(y.bumpMap.value=_.bumpMap,t(_.bumpMap,y.bumpMapTransform),y.bumpScale.value=_.bumpScale,_.side===On&&(y.bumpScale.value*=-1)),_.normalMap&&(y.normalMap.value=_.normalMap,t(_.normalMap,y.normalMapTransform),y.normalScale.value.copy(_.normalScale),_.side===On&&y.normalScale.value.negate()),_.displacementMap&&(y.displacementMap.value=_.displacementMap,t(_.displacementMap,y.displacementMapTransform),y.displacementScale.value=_.displacementScale,y.displacementBias.value=_.displacementBias),_.emissiveMap&&(y.emissiveMap.value=_.emissiveMap,t(_.emissiveMap,y.emissiveMapTransform)),_.specularMap&&(y.specularMap.value=_.specularMap,t(_.specularMap,y.specularMapTransform)),_.alphaTest>0&&(y.alphaTest.value=_.alphaTest);let w=e.get(_),C=w.envMap,R=w.envMapRotation;C&&(y.envMap.value=C,y.envMapRotation.value.setFromMatrix4(ev.makeRotationFromEuler(R)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&y.envMapRotation.value.premultiply(W0),y.reflectivity.value=_.reflectivity,y.ior.value=_.ior,y.refractionRatio.value=_.refractionRatio),_.lightMap&&(y.lightMap.value=_.lightMap,y.lightMapIntensity.value=_.lightMapIntensity,t(_.lightMap,y.lightMapTransform)),_.aoMap&&(y.aoMap.value=_.aoMap,y.aoMapIntensity.value=_.aoMapIntensity,t(_.aoMap,y.aoMapTransform))}function o(y,_){y.diffuse.value.copy(_.color),y.opacity.value=_.opacity,_.map&&(y.map.value=_.map,t(_.map,y.mapTransform))}function a(y,_){y.dashSize.value=_.dashSize,y.totalSize.value=_.dashSize+_.gapSize,y.scale.value=_.scale}function l(y,_,w,C){y.diffuse.value.copy(_.color),y.opacity.value=_.opacity,y.size.value=_.size*w,y.scale.value=C*.5,_.map&&(y.map.value=_.map,t(_.map,y.uvTransform)),_.alphaMap&&(y.alphaMap.value=_.alphaMap,t(_.alphaMap,y.alphaMapTransform)),_.alphaTest>0&&(y.alphaTest.value=_.alphaTest)}function c(y,_){y.diffuse.value.copy(_.color),y.opacity.value=_.opacity,y.rotation.value=_.rotation,_.map&&(y.map.value=_.map,t(_.map,y.mapTransform)),_.alphaMap&&(y.alphaMap.value=_.alphaMap,t(_.alphaMap,y.alphaMapTransform)),_.alphaTest>0&&(y.alphaTest.value=_.alphaTest)}function d(y,_){y.specular.value.copy(_.specular),y.shininess.value=Math.max(_.shininess,1e-4)}function h(y,_){_.gradientMap&&(y.gradientMap.value=_.gradientMap)}function m(y,_){y.metalness.value=_.metalness,_.metalnessMap&&(y.metalnessMap.value=_.metalnessMap,t(_.metalnessMap,y.metalnessMapTransform)),y.roughness.value=_.roughness,_.roughnessMap&&(y.roughnessMap.value=_.roughnessMap,t(_.roughnessMap,y.roughnessMapTransform)),_.envMap&&(y.envMapIntensity.value=_.envMapIntensity)}function g(y,_,w){y.ior.value=_.ior,_.diffuseRoughness>0&&(y.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(y.diffuseRoughnessMap.value=_.diffuseRoughnessMap,t(_.diffuseRoughnessMap,y.diffuseRoughnessMapTransform))),_.sheen>0&&(y.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),y.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(y.sheenColorMap.value=_.sheenColorMap,t(_.sheenColorMap,y.sheenColorMapTransform)),_.sheenRoughnessMap&&(y.sheenRoughnessMap.value=_.sheenRoughnessMap,t(_.sheenRoughnessMap,y.sheenRoughnessMapTransform))),_.clearcoat>0&&(y.clearcoat.value=_.clearcoat,y.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(y.clearcoatMap.value=_.clearcoatMap,t(_.clearcoatMap,y.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,t(_.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(y.clearcoatNormalMap.value=_.clearcoatNormalMap,t(_.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===On&&y.clearcoatNormalScale.value.negate())),_.dispersion>0&&(y.dispersion.value=_.dispersion),_.retroreflectivity>0&&(y.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(y.iridescence.value=_.iridescence,y.iridescenceIOR.value=_.iridescenceIOR,y.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,y.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(y.iridescenceMap.value=_.iridescenceMap,t(_.iridescenceMap,y.iridescenceMapTransform)),_.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=_.iridescenceThicknessMap,t(_.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),_.transmission>0&&(y.transmission.value=_.transmission,y.transmissionSamplerMap.value=w.texture,y.transmissionSamplerSize.value.set(w.width,w.height),_.transmissionMap&&(y.transmissionMap.value=_.transmissionMap,t(_.transmissionMap,y.transmissionMapTransform)),y.thickness.value=_.thickness,_.thicknessMap&&(y.thicknessMap.value=_.thicknessMap,t(_.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=_.attenuationDistance,y.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(y.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(y.anisotropyMap.value=_.anisotropyMap,t(_.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=_.specularIntensity,y.specularColor.value.copy(_.specularColor),_.specularColorMap&&(y.specularColorMap.value=_.specularColorMap,t(_.specularColorMap,y.specularColorMapTransform)),_.specularIntensityMap&&(y.specularIntensityMap.value=_.specularIntensityMap,t(_.specularIntensityMap,y.specularIntensityMapTransform))}function x(y,_){_.matcap&&(y.matcap.value=_.matcap)}function E(y,_){let w=e.get(_).light;y.referencePosition.value.setFromMatrixPosition(w.matrixWorld),y.nearDistance.value=w.shadow.camera.near,y.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function nv(i,e,t,n){let s={},r={};function o(w,C){let R=C.program;n.uniformBlockBinding(w,R,s[w.id])}function a(w,C){let R=s[w.id];R===void 0&&(x(w),R=l(w),s[w.id]=R,w.addEventListener("dispose",y));let L=C.program;n.updateUBOMapping(w,L);let b=e.render.frame;r[w.id]!==b&&(c(w),r[w.id]=b)}function l(w){let C=i.createBuffer(),R=w.__size,L=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,C),i.bufferData(i.UNIFORM_BUFFER,R,L),i.bindBuffer(i.UNIFORM_BUFFER,null),C}function c(w){let C=s[w.id],R=w.uniforms,L=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,C);for(let b=0,p=R.length;b<p;b++){let S=R[b];if(Array.isArray(S))for(let O=0,I=S.length;O<I;O++)d(S[O],b,O,L);else d(S,b,0,L)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(w,C,R,L){if(m(w,C,R,L)===!0){let b=w.__offset,p=w.value;if(Array.isArray(p)){let S=0;for(let O=0;O<p.length;O++){let I=p[O],z=E(I,!0);h(I,w.__data,S),S+=z.storage/Float32Array.BYTES_PER_ELEMENT}}else h(p,w.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,w.__data)}}function h(w,C,R){typeof w=="number"||typeof w=="boolean"?C[R]=w:w.isMatrix3?(C[R]=w.elements[0],C[R+1]=w.elements[1],C[R+2]=w.elements[2],C[R+3]=0,C[R+4]=w.elements[3],C[R+5]=w.elements[4],C[R+6]=w.elements[5],C[R+7]=0,C[R+8]=w.elements[6],C[R+9]=w.elements[7],C[R+10]=w.elements[8],C[R+11]=0):ArrayBuffer.isView(w)?C.set(w.subarray(0,C.length-R),R):w.toArray(C,R)}function m(w,C,R,L){let b=w.value,p=C+"_"+R;if(Array.isArray(b)){L[p]===void 0&&(L[p]=[]);let S=L[p],O=!1;for(let I=0;I<b.length;I++)g(b[I],S,I)===!0&&(O=!0);return O}return g(b,L,p)}function g(w,C,R){if(C[R]===void 0)return typeof w=="number"||typeof w=="boolean"?C[R]=w:ArrayBuffer.isView(w)?C[R]=w.slice():C[R]=w.clone(),!0;{let L=C[R];if(typeof w=="number"||typeof w=="boolean"){if(L!==w)return C[R]=w,!0}else{if(ArrayBuffer.isView(w))return!0;if(L.equals(w)===!1)return L.copy(w),!0}}return!1}function x(w){let C=w.uniforms,R=0,L=16;for(let p=0,S=C.length;p<S;p++){let O=Array.isArray(C[p])?C[p]:[C[p]];for(let I=0,z=O.length;I<z;I++){let Y=O[I],U=Array.isArray(Y.value)?Y.value:[Y.value],X=Array.isArray(C[p])||Array.isArray(Y.value),Z=R;for(let J=0,ce=U.length;J<ce;J++){let ne=U[J],se=E(ne,X),Ne=R%L,Ve=Ne%se.boundary,k=Ne+Ve;R+=Ve,k!==0&&L-k<se.storage&&(R+=L-k),J===0&&(Z=R),R+=se.storage}let re=Y.type==="int"?Int32Array:Y.type==="uint"?Uint32Array:Float32Array;Y.__data=new re((R-Z)/Float32Array.BYTES_PER_ELEMENT),Y.__offset=Z}}let b=R%L;return b>0&&(R+=L-b),w.__size=R,w.__cache={},this}function E(w,C){let R={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(R.boundary=4,R.storage=4):w.isVector2?(R.boundary=8,R.storage=8):w.isVector3||w.isColor?(R.boundary=16,R.storage=12):w.isVector4?(R.boundary=16,R.storage=16):w.isMatrix3?(R.boundary=16,R.storage=48):w.isMatrix4?(R.boundary=16,R.storage=64):w.isTexture?xt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(w)?(R.boundary=16,R.storage=w.byteLength):xt("WebGLRenderer: Unsupported uniform value type.",w),C===!0&&(R.boundary=16,R.storage=Math.ceil(R.storage/16)*16),R}function y(w){let C=w.target;C.removeEventListener("dispose",y),i.deleteBuffer(s[C.id]),delete s[C.id],delete r[C.id]}function _(){for(let w in s)i.deleteBuffer(s[w]);s={},r={}}return{bind:o,update:a,dispose:_}}var iv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ki=null;function sv(){return Ki===null&&(Ki=new oa(iv,16,16,Xs,oi),Ki.name="DFG_LUT",Ki.minFilter=$n,Ki.magFilter=$n,Ki.wrapS=Wi,Ki.wrapT=Wi,Ki.generateMipmaps=!1,Ki.needsUpdate=!0),Ki}var hh=class{constructor(e={}){let{canvas:t=Qf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:m=!1,outputBufferType:g=ri}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=o;let E=g,y=new Set([Tc,Ec,wc]),_=new Set([ri,Oi,bo,wr,Mc,Sc]),w=new Uint32Array(4),C=new Int32Array(4),R={textures:[],min:[],max:[],resolution:[],intensity:[]},L=null,b=null,p=[],S=[],O=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=$i,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,z=!1,Y=null,U=null,X=null,Z=null;this._outputColorSpace=Un;let re=0,J=0,ce=null,ne=-1,se=null,Ne=new Qt,Ve=new Qt,k=null,M=new it(0),f=0,K=t.width,Ee=t.height,xe=1,Ze=null,yt=null,qe=new Qt(0,0,K,Ee),vt=new Qt(0,0,K,Ee),St=!1,de=new Fs,me=new Zl,Ae=!1,Pe=!1,Te=new Xt,ct=new q,nt=new Qt,Dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},kt=!1;function ht(){return ce===null?xe:1}let W=n;function Jt(A,V){return t.getContext(A,V)}let Re,rt,pe,Et,st,mt,P,T,ee,ye,fe,Fe,Oe,he,le,Ue,Ye,H,ae,ve,Le,De,ge;try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",At,!1),t.addEventListener("webglcontextrestored",tt,!1),t.addEventListener("webglcontextcreationerror",Ie,!1),W===null){let V="webgl2";if(W=Jt(V,A),W===null)throw Jt(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}dt()}catch(A){throw t.removeEventListener("webglcontextlost",At,!1),t.removeEventListener("webglcontextrestored",tt,!1),t.removeEventListener("webglcontextcreationerror",Ie,!1),ft("WebGLRenderer: "+A.message),A}function dt(){Re=new my(W),Re.init(),Le=new j1(W,Re),rt=new sy(W,Re,e,Le),pe=new J1(W,Re),rt.reversedDepthBuffer&&m&&pe.buffers.depth.setReversed(!0),U=W.createFramebuffer(),X=W.createFramebuffer(),Z=W.createFramebuffer(),Et=new _y(W),st=new U1,mt=new $1(W,Re,pe,st,rt,Le,Et),P=new py(I),T=new xg(W),De=new ny(W,T),ee=new gy(W,T,Et,De),ye=new vy(W,ee,T,De,Et),H=new yy(W,rt,mt),le=new ry(st),fe=new N1(I,P,Re,rt,De,le),Fe=new tv(I,st),Oe=new O1,he=new V1(Re),Ye=new ty(I,P,pe,ye,x,l),Ue=new Z1(I,ye,rt),ge=new nv(W,Et,rt,pe),ae=new iy(W,Re,Et),ve=new xy(W,Re,Et),Et.programs=fe.programs,I.capabilities=rt,I.extensions=Re,I.properties=st,I.renderLists=Oe,I.shadowMap=Ue,I.state=pe,I.info=Et}E!==ri&&(O=new Sy(E,t.width,t.height,a,s,r));let Me=new ed(I,W);this.xr=Me,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let A=Re.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Re.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return xe},this.setPixelRatio=function(A){A===void 0||A===xe||(xe=A,this.setSize(K,Ee,!1))},this.getSize=function(A){return A.set(K,Ee)},this.setSize=function(A,V,oe=!0){if(Me.isPresenting){xt("WebGLRenderer: Can't change size while VR device is presenting.");return}K=A,Ee=V,t.width=Math.floor(A*xe),t.height=Math.floor(V*xe),oe===!0&&(t.style.width=A+"px",t.style.height=V+"px"),O!==null&&O.setSize(t.width,t.height),this.setViewport(0,0,A,V)},this.getDrawingBufferSize=function(A){return A.set(K*xe,Ee*xe).floor()},this.setDrawingBufferSize=function(A,V,oe){K=A,Ee=V,xe=oe,t.width=Math.floor(A*oe),t.height=Math.floor(V*oe),O!==null&&O.setSize(t.width,t.height),this.setViewport(0,0,A,V)},this.setEffects=function(A){if(E===ri){ft("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let V=0;V<A.length;V++)if(A[V].isOutputPass===!0){xt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}O.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(Ne)},this.getViewport=function(A){return A.copy(qe)},this.setViewport=function(A,V,oe,Q){A.isVector4?qe.set(A.x,A.y,A.z,A.w):qe.set(A,V,oe,Q),pe.viewport(Ne.copy(qe).multiplyScalar(ht()).round())},this.getScissor=function(A){return A.copy(vt)},this.setScissor=function(A,V,oe,Q){A.isVector4?vt.set(A.x,A.y,A.z,A.w):vt.set(A,V,oe,Q),pe.scissor(Ve.copy(vt).multiplyScalar(ht()).round())},this.getScissorTest=function(){return St},this.setScissorTest=function(A){pe.setScissorTest(St=A)},this.setOpaqueSort=function(A){Ze=A},this.setTransparentSort=function(A){yt=A},this.getClearColor=function(A){return A.copy(Ye.getClearColor())},this.setClearColor=function(){Ye.setClearColor(...arguments)},this.getClearAlpha=function(){return Ye.getClearAlpha()},this.setClearAlpha=function(){Ye.setClearAlpha(...arguments)},this.clear=function(A=!0,V=!0,oe=!0){let Q=0;if(A){let te=!1;if(ce!==null){let Be=ce.texture.format;te=y.has(Be)}if(te){let Be=ce.texture.type,Je=_.has(Be),ze=Ye.getClearColor(),We=Ye.getClearAlpha(),ot=ze.r,gt=ze.g,Bt=ze.b;Je?(w[0]=ot,w[1]=gt,w[2]=Bt,w[3]=We,W.clearBufferuiv(W.COLOR,0,w)):(C[0]=ot,C[1]=gt,C[2]=Bt,C[3]=We,W.clearBufferiv(W.COLOR,0,C))}else Q|=W.COLOR_BUFFER_BIT}V&&(Q|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),oe&&(Q|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&W.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),Y=A},this.dispose=function(){t.removeEventListener("webglcontextlost",At,!1),t.removeEventListener("webglcontextrestored",tt,!1),t.removeEventListener("webglcontextcreationerror",Ie,!1),O!==null&&O.dispose(),Ye.dispose(),Oe.dispose(),he.dispose(),mt.dispose(),st.dispose(),P.dispose(),ye.dispose(),ee.dispose(),De.dispose(),ge.dispose(),fe.dispose(),Me.dispose(),Me.removeEventListener("sessionstart",Es),Me.removeEventListener("sessionend",js),ei.stop()};function At(A){A.preventDefault(),Pu("WebGLRenderer: Context Lost."),z=!0}function tt(){Pu("WebGLRenderer: Context Restored."),z=!1;let A=Et.autoReset,V=Ue.enabled,oe=Ue.autoUpdate,Q=Ue.needsUpdate,te=Ue.type;dt(),Et.autoReset=A,Ue.enabled=V,Ue.autoUpdate=oe,Ue.needsUpdate=Q,Ue.type=te}function Ie(A){ft("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Rt(A){let V=A.target;V.removeEventListener("dispose",Rt),fn(V)}function fn(A){qt(A),st.remove(A)}function qt(A){let V=st.get(A).programs;V!==void 0&&(V.forEach(function(oe){fe.releaseProgram(oe)}),(A.isShaderMaterial||A.isNodeMaterial)&&fe.releaseShaderCache(A))}this.renderBufferDirect=function(A,V,oe,Q,te,Be){V===null&&(V=Dt);let Je=te.isMesh&&te.matrixWorld.determinantAffine()<0,ze=pn(A,V,oe,Q,te);pe.setMaterial(Q,Je);let We=oe.index,ot=1;if(Q.wireframe===!0){if(We=ee.getWireframeAttribute(oe),We===void 0)return;ot=2}let gt=oe.drawRange,Bt=oe.attributes.position,Ke=gt.start*ot,Nt=(gt.start+gt.count)*ot;Be!==null&&(Ke=Math.max(Ke,Be.start*ot),Nt=Math.min(Nt,(Be.start+Be.count)*ot)),We!==null?(Ke=Math.max(Ke,0),Nt=Math.min(Nt,We.count)):Bt!=null&&(Ke=Math.max(Ke,0),Nt=Math.min(Nt,Bt.count));let an=Nt-Ke;if(an<0||an===1/0)return;De.setup(te,Q,ze,oe,We);let Yt,jt=ae;if(We!==null&&(Yt=T.get(We),jt=ve,jt.setIndex(Yt)),te.isMesh)Q.wireframe===!0?(pe.setLineWidth(Q.wireframeLinewidth*ht()),jt.setMode(W.LINES)):jt.setMode(W.TRIANGLES);else if(te.isLine){let Nn=Q.linewidth;Nn===void 0&&(Nn=1),pe.setLineWidth(Nn*ht()),te.isLineSegments?jt.setMode(W.LINES):te.isLineLoop?jt.setMode(W.LINE_LOOP):jt.setMode(W.LINE_STRIP)}else te.isPoints?jt.setMode(W.POINTS):te.isSprite&&jt.setMode(W.TRIANGLES);if(te.isBatchedMesh)if(Re.get("WEBGL_multi_draw"))jt.renderMultiDraw(te._multiDrawStarts,te._multiDrawCounts,te._multiDrawCount);else{let Nn=te._multiDrawStarts,$e=te._multiDrawCounts,An=te._multiDrawCount,Ct=We?T.get(We).bytesPerElement:1,Jn=st.get(Q).currentProgram.getUniforms();for(let gn=0;gn<An;gn++)Jn.setValue(W,"_gl_DrawID",gn),jt.render(Nn[gn]/Ct,$e[gn])}else if(te.isInstancedMesh)jt.renderInstances(Ke,an,te.count);else if(oe.isInstancedBufferGeometry){let Nn=oe._maxInstanceCount!==void 0?oe._maxInstanceCount:1/0,$e=Math.min(oe.instanceCount,Nn);jt.renderInstances(Ke,an,$e)}else jt.render(Ke,an)};function ns(A,V,oe,Q){Y!==null&&A.isNodeMaterial&&Y.setObject(Q,A),Ae===!0&&le.setState(A,oe,!1),A.transparent===!0&&A.side===nn&&A.forceSinglePass===!1?(A.side=On,A.needsUpdate=!0,Ts(A,V,Q),A.side=yi,A.needsUpdate=!0,Ts(A,V,Q),A.side=nn):Ts(A,V,Q)}this.compile=function(A,V,oe=null){oe===null&&(oe=A),Y!==null&&Y.renderStart(A,V,oe),b=he.get(oe),b.init(V),S.push(b),oe.traverseVisible(function(te){te.isLight&&te.layers.test(V.layers)&&(b.pushLight(te),te.castShadow&&b.pushShadow(te))}),A!==oe&&A.traverseVisible(function(te){te.isLight&&te.layers.test(V.layers)&&(b.pushLight(te),te.castShadow&&b.pushShadow(te))}),b.setupLights(),Y!==null&&Y.updateLights(b.state.lightsArray),Pe=this.localClippingEnabled,Ae=le.init(this.clippingPlanes,Pe),Ae===!0&&le.setGlobalState(this.clippingPlanes,V),Y!==null&&Ue.render(b.state.shadowsArray,oe,V);let Q=new Set;return A.traverse(function(te){if(!(te.isMesh||te.isPoints||te.isLine||te.isSprite))return;let Be=te.material;if(Be)if(Array.isArray(Be))for(let Je=0;Je<Be.length;Je++){let ze=Be[Je];ns(ze,oe,V,te),Q.add(ze)}else ns(Be,oe,V,te),Q.add(Be)}),b=S.pop(),Y!==null&&Y.renderEnd(),Q},this.compileAsync=function(A,V,oe=null){let Q=this.compile(A,V,oe);return new Promise(te=>{function Be(){if(Q.forEach(function(Je){let We=st.get(Je).currentProgram;(We===void 0||We.isReady())&&Q.delete(Je)}),Q.size===0){te(A);return}setTimeout(Be,10)}Re.get("KHR_parallel_shader_compile")!==null?Be():setTimeout(Be,10)})};let ci=null;function is(A){ci&&ci(A)}function Es(){ei.stop()}function js(){ei.start()}let ei=new N0;ei.setAnimationLoop(is),typeof self<"u"&&ei.setContext(self),this.setAnimationLoop=function(A){ci=A,Me.setAnimationLoop(A),A===null?ei.stop():ei.start()},Me.addEventListener("sessionstart",Es),Me.addEventListener("sessionend",js),this.render=function(A,V){if(V!==void 0&&V.isCamera!==!0){ft("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;Y!==null&&Y.renderStart(A,V);let oe=Me.enabled===!0&&Me.isPresenting===!0,Q=O!==null&&(ce===null||oe)&&O.begin(I,ce);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),Me.enabled===!0&&Me.isPresenting===!0&&(O===null||O.isCompositing()===!1)&&(Me.cameraAutoUpdate===!0&&Me.updateCamera(V),V=Me.getCamera()),A.isScene===!0&&A.onBeforeRender(I,A,V,ce),b=he.get(A,S.length),b.init(V),b.state.textureUnits=mt.getTextureUnits(),S.push(b),Te.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?me.setFromArrayCamera(V):de.setFromProjectionMatrix(Te,wi,V.reversedDepth),Pe=this.localClippingEnabled,Ae=le.init(this.clippingPlanes,Pe),L=Oe.get(A,p.length),L.init(),p.push(L),this.info.render.frame++,Me.enabled===!0&&Me.isPresenting===!0){let Je=I.xr.getDepthSensingMesh();Je!==null&&hi(Je,V,-1/0,I.sortObjects)}hi(A,V,0,I.sortObjects),L.finish(),Y!==null&&Y.updateLights(b.state.lightsArray),I.sortObjects===!0&&L.sort(Ze,yt),kt=Me.enabled===!1||Me.isPresenting===!1||Me.hasDepthSensing()===!1,kt&&Ye.addToRenderList(L,A),this.info.autoReset===!0&&this.info.reset(),Ae===!0&&le.beginShadows();let te=b.state.shadowsArray;if(Ue.render(te,A,V),Ae===!0&&le.endShadows(),(Q&&O.hasRenderPass())===!1){let Je=L.opaque,ze=L.transmissive;if(b.setupLights(),V.isArrayCamera){let We=V.cameras;if(ze.length>0)for(let ot=0,gt=We.length;ot<gt;ot++){let Bt=We[ot];Lr(Je,ze,A,Bt)}kt&&Ye.render(A);for(let ot=0,gt=We.length;ot<gt;ot++){let Bt=We[ot];Zn(L,A,Bt,Bt.viewport)}}else ze.length>0&&Lr(Je,ze,A,V),kt&&Ye.render(A),Zn(L,A,V)}ce!==null&&J===0&&(mt.updateMultisampleRenderTarget(ce),mt.updateRenderTargetMipmap(ce)),Q&&O.end(I),A.isScene===!0&&A.onAfterRender(I,A,V),De.resetDefaultState(),ne=-1,se=null,S.pop(),S.length>0?(b=S[S.length-1],mt.setTextureUnits(b.state.textureUnits),Ae===!0&&le.setGlobalState(I.clippingPlanes,b.state.camera)):b=null,p.pop(),p.length>0?L=p[p.length-1]:L=null,Y!==null&&Y.renderEnd()};function hi(A,V,oe,Q){if(A.visible===!1)return;if(A.layers.test(V.layers)){if(A.isGroup)oe=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(V);else if(A.isLight)b.pushLight(A),A.castShadow&&b.pushShadow(A);else if(A.isSprite){let Je=V.isArrayCamera?me:de;if(!A.frustumCulled||A.intersectsFrustum(Je)){Q&&nt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Te);let ze=ye.update(A),We=A.material;We.visible&&L.push(A,ze,We,oe,nt.z,null,V)}}else if(A.isMesh||A.isLine||A.isPoints){let Je=V.isArrayCamera?me:de;if(!A.frustumCulled||A.intersectsFrustum(Je)){let ze=ye.update(A),We=A.material;if(Q&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),nt.copy(A.boundingSphere.center)):(ze.boundingSphere===null&&ze.computeBoundingSphere(),nt.copy(ze.boundingSphere.center)),nt.applyMatrix4(A.matrixWorld).applyMatrix4(Te)),Array.isArray(We)){let ot=ze.groups;for(let gt=0,Bt=ot.length;gt<Bt;gt++){let Ke=ot[gt],Nt=We[Ke.materialIndex];Nt&&Nt.visible&&L.push(A,ze,Nt,oe,nt.z,Ke,V)}}else We.visible&&L.push(A,ze,We,oe,nt.z,null,V)}}}let Be=A.children;for(let Je=0,ze=Be.length;Je<ze;Je++)hi(Be[Je],V,oe,Q)}function Zn(A,V,oe,Q){let{opaque:te,transmissive:Be,transparent:Je}=A;b.setupLightsView(oe),Ae===!0&&le.setGlobalState(I.clippingPlanes,oe),Q&&pe.viewport(Ne.copy(Q)),te.length>0&&Mi(te,V,oe),Be.length>0&&Mi(Be,V,oe),Je.length>0&&Mi(Je,V,oe),pe.buffers.depth.setTest(!0),pe.buffers.depth.setMask(!0),pe.buffers.color.setMask(!0),pe.setPolygonOffset(!1)}function Lr(A,V,oe,Q){if((oe.isScene===!0?oe.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[Q.id]===void 0){let Ke=Re.has("EXT_color_buffer_half_float")||Re.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[Q.id]=new Xn(1,1,{generateMipmaps:!0,type:Ke?oi:ri,minFilter:br,samples:Math.max(4,rt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Wt.workingColorSpace})}let Be=b.state.transmissionRenderTarget[Q.id],Je=Q.viewport||Ne;Be.setSize(Je.z*I.transmissionResolutionScale,Je.w*I.transmissionResolutionScale);let ze=I.getRenderTarget(),We=I.getActiveCubeFace(),ot=I.getActiveMipmapLevel();I.setRenderTarget(Be),I.getClearColor(M),f=I.getClearAlpha(),f<1&&I.setClearColor(16777215,.5),I.clear(),kt&&Ye.render(oe);let gt=I.toneMapping;I.toneMapping=$i;let Bt=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),b.setupLightsView(Q),Ae===!0&&le.setGlobalState(I.clippingPlanes,Q),Mi(A,oe,Q),mt.updateMultisampleRenderTarget(Be),mt.updateRenderTargetMipmap(Be),Re.has("WEBGL_multisampled_render_to_texture")===!1){let Ke=!1;for(let Nt=0,an=V.length;Nt<an;Nt++){let Yt=V[Nt],{object:jt,geometry:Nn,material:$e,group:An}=Yt;if($e.side===nn&&jt.layers.test(Q.layers)){let Ct=$e.side;$e.side=On,$e.needsUpdate=!0,Ro(jt,oe,Q,Nn,$e,An),$e.side=Ct,$e.needsUpdate=!0,Ke=!0}}Ke===!0&&(mt.updateMultisampleRenderTarget(Be),mt.updateRenderTargetMipmap(Be))}I.setRenderTarget(ze,We,ot),I.setClearColor(M,f),Bt!==void 0&&(Q.viewport=Bt),I.toneMapping=gt}function Mi(A,V,oe){let Q=V.isScene===!0?V.overrideMaterial:null;for(let te=0,Be=A.length;te<Be;te++){let Je=A[te],{object:ze,geometry:We,group:ot}=Je,gt=Je.material;gt.allowOverride===!0&&Q!==null&&(gt=Q),ze.layers.test(oe.layers)&&Ro(ze,V,oe,We,gt,ot)}}function Ro(A,V,oe,Q,te,Be){Y!==null&&te.isNodeMaterial&&Y.setObject(A,te),A.onBeforeRender(I,V,oe,Q,te,Be),A.modelViewMatrix.multiplyMatrices(oe.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),te.onBeforeRender(I,V,oe,Q,A,Be),te.transparent===!0&&te.side===nn&&te.forceSinglePass===!1?(te.side=On,te.needsUpdate=!0,I.renderBufferDirect(oe,V,Q,te,A,Be),te.side=yi,te.needsUpdate=!0,I.renderBufferDirect(oe,V,Q,te,A,Be),te.side=nn):I.renderBufferDirect(oe,V,Q,te,A,Be),A.onAfterRender(I,V,oe,Q,te,Be)}function Dr(A){let V=0;for(let oe of A)oe.texture!==null&&V++;return V}function Ts(A,V,oe){V.isScene!==!0&&(V=Dt);let Q=st.get(A),te=b.state.lights,Be=b.state.shadowsArray,Je=te.state.version,ze=fe.getParameters(A,te.state,Be,V,oe,b.state.lightProbeGridArray),We=fe.getProgramCacheKey(ze),ot=Q.programs;Q.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?V.environment:null,Q.fog=V.fog;let gt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;Q.envMap=P.get(A.envMap||Q.environment,gt),Q.envMapRotation=Q.environment!==null&&A.envMap===null?V.environmentRotation:A.envMapRotation,ot===void 0&&(A.addEventListener("dispose",Rt),ot=new Map,Q.programs=ot,Q.programVariants=new Map);let Bt=ot.get(We);if(Bt!==void 0){if(Q.currentProgram===Bt&&Q.lightsStateVersion===Je)return qa(A,ze),Bt}else ze.uniforms=fe.getUniforms(A),Y!==null&&A.isNodeMaterial&&Y.build(A,oe,ze),A.onBeforeCompile(ze,I),Bt=fe.acquireProgram(ze,We),ot.set(We,Bt),Q.uniforms=ze.uniforms;let Ke=Q.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ke.clippingPlanes=le.uniform),qa(A,ze),Q.needsLights=ki(A),Q.lightsStateVersion=Je,Q.needsLights&&(Ke.ambientLightColor.value=te.state.ambient,Ke.sunLights.value=te.state.sun,Ke.sunLightShadows.value=te.state.sunShadow,Ke.directionalLights.value=te.state.directional,Ke.directionalLightShadows.value=te.state.directionalShadow,Ke.spotLights.value=te.state.spot,Ke.spotLightShadows.value=te.state.spotShadow,Ke.rectAreaLights.value=te.state.rectArea,Ke.ltc_1.value=te.state.rectAreaLTC1,Ke.ltc_2.value=te.state.rectAreaLTC2,Ke.pointLights.value=te.state.point,Ke.pointLightShadows.value=te.state.pointShadow,Ke.hemisphereLights.value=te.state.hemi,Ke.sunShadowMatrix.value=te.state.sunShadowMatrix,Ke.sunShadowCascade.value=te.state.sunShadowCascade,Ke.directionalShadowMatrix.value=te.state.directionalShadowMatrix,Ke.spotLightMatrix.value=te.state.spotLightMatrix,Ke.spotLightMap.value=te.state.spotLightMap,Ke.pointShadowMatrix.value=te.state.pointShadowMatrix),Q.numLightProbeGrids=Dr(b.state.lightProbeGridArray),Q.currentProgram=Bt,Q.uniformsList=null,Bt}function ss(A,V,oe,Q,te){let Be=st.get(A),Je=Be.currentProgram.id+","+Q+","+te,ze=Be.programVariants.get(Je);return ze===void 0?(ze=Ts(A,V,oe),Be.programVariants.set(Je,ze)):(Be.currentProgram=ze,Be.uniformsList=null,Be.outputColorSpace=Q,Be.toneMapping=te),ze}function rs(A){if(A.uniformsList===null){let V=A.currentProgram.getUniforms();A.uniformsList=wo.seqWithValue(V.seq,A.uniforms)}return A.uniformsList}function qa(A,V){let oe=st.get(A);oe.outputColorSpace=V.outputColorSpace,oe.batching=V.batching,oe.batchingColor=V.batchingColor,oe.instancing=V.instancing,oe.instancingColor=V.instancingColor,oe.instancingMorph=V.instancingMorph,oe.skinning=V.skinning,oe.morphTargets=V.morphTargets,oe.morphNormals=V.morphNormals,oe.morphColors=V.morphColors,oe.morphTargetsCount=V.morphTargetsCount,oe.numClippingPlanes=V.numClippingPlanes,oe.numIntersection=V.numClipIntersection,oe.vertexAlphas=V.vertexAlphas,oe.vertexTangents=V.vertexTangents,oe.toneMapping=V.toneMapping}function pn(A,V,oe,Q,te){V.isScene!==!0&&(V=Dt),mt.resetTextureUnits();let Be=V.fog,Je=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?V.environment:null,ze=ce===null?I.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:Wt.workingColorSpace,We=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,ot=P.get(Q.envMap||Je,We),gt=Q.vertexColors===!0&&!!oe.attributes.color&&oe.attributes.color.itemSize===4,Bt=!!oe.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Ke=!!oe.morphAttributes.position,Nt=!!oe.morphAttributes.normal,an=!!oe.morphAttributes.color,Yt=$i;Q.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(Yt=I.toneMapping);let jt=oe.morphAttributes.position||oe.morphAttributes.normal||oe.morphAttributes.color,Nn=jt!==void 0?jt.length:0,$e=st.get(Q),An=b.state.lights;if(Ae===!0&&(Pe===!0||A!==se)){let en=A===se&&Q.id===ne;le.setState(Q,A,en)}let Ct=!1,Jn=!1;Q.version===$e.__version?$e.needsLights&&$e.lightsStateVersion!==An.state.version||te.isBatchedMesh&&$e.batching===!1||!te.isBatchedMesh&&$e.batching===!0||te.isBatchedMesh&&$e.batchingColor===!0&&te._colorsTexture===null||te.isBatchedMesh&&$e.batchingColor===!1&&te._colorsTexture!==null||te.isInstancedMesh&&$e.instancing===!1||!te.isInstancedMesh&&$e.instancing===!0||te.isSkinnedMesh&&$e.skinning===!1||!te.isSkinnedMesh&&$e.skinning===!0||te.isInstancedMesh&&$e.instancingColor===!0&&te.instanceColor===null||te.isInstancedMesh&&$e.instancingColor===!1&&te.instanceColor!==null||te.isInstancedMesh&&$e.instancingMorph===!0&&te.morphTexture===null||te.isInstancedMesh&&$e.instancingMorph===!1&&te.morphTexture!==null||$e.envMap!==ot||Q.fog===!0&&$e.fog!==Be||$e.numClippingPlanes!==void 0&&($e.numClippingPlanes!==le.numPlanes||$e.numIntersection!==le.numIntersection)||$e.vertexAlphas!==gt||$e.vertexTangents!==Bt||$e.morphTargets!==Ke||$e.morphNormals!==Nt||$e.morphColors!==an||$e.morphTargetsCount!==Nn||$e.numLightProbeGrids!==Dr(b.state.lightProbeGridArray)?Ct=!0:($e.outputColorSpace!==ze||$e.toneMapping!==Yt)&&(Jn=!0):(Ct=!0,$e.__version=Q.version);let gn=$e.currentProgram;(Ct===!0||Jn===!0)&&(gn=Jn===!0?ss(Q,V,te,ze,Yt):Ts(Q,V,te),Y&&Q.isNodeMaterial&&Y.onUpdateProgram(Q,gn,$e));let Ks=!1,ui=!1,as=!1,Vt=gn.getUniforms(),un=$e.uniforms;if(pe.useProgram(gn.program)&&(Ks=!0,ui=!0,as=!0),Q.id!==ne&&(ne=Q.id,ui=!0),Ks||se!==A){pe.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Vt.setValue(W,"projectionMatrix",A.projectionMatrix),Vt.setValue(W,"viewMatrix",A.matrixWorldInverse);let xn=Vt.map.cameraPosition;xn!==void 0&&xn.setValue(W,ct.setFromMatrixPosition(A.matrixWorld)),rt.logarithmicDepthBuffer&&Vt.setValue(W,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&Vt.setValue(W,"isOrthographic",A.isOrthographicCamera===!0),se!==A&&(se=A,ui=!0,as=!0)}if($e.needsLights&&(An.state.sunShadowMap.length>0&&Vt.setValue(W,"sunShadowMap",An.state.sunShadowMap,mt),An.state.directionalShadowMap.length>0&&Vt.setValue(W,"directionalShadowMap",An.state.directionalShadowMap,mt),An.state.spotShadowMap.length>0&&Vt.setValue(W,"spotShadowMap",An.state.spotShadowMap,mt),An.state.pointShadowMap.length>0&&Vt.setValue(W,"pointShadowMap",An.state.pointShadowMap,mt)),te.isSkinnedMesh){Vt.setOptional(W,te,"bindMatrix"),Vt.setOptional(W,te,"bindMatrixInverse");let en=te.skeleton;en&&(en.boneTexture===null&&en.computeBoneTexture(),Vt.setValue(W,"boneTexture",en.boneTexture,mt))}te.isBatchedMesh&&(Vt.setOptional(W,te,"batchingTexture"),Vt.setValue(W,"batchingTexture",te._matricesTexture,mt),Vt.setOptional(W,te,"batchingIdTexture"),Vt.setValue(W,"batchingIdTexture",te._indirectTexture,mt),Vt.setOptional(W,te,"batchingColorTexture"),te._colorsTexture!==null&&Vt.setValue(W,"batchingColorTexture",te._colorsTexture,mt));let di=oe.morphAttributes;if((di.position!==void 0||di.normal!==void 0||di.color!==void 0)&&H.update(te,oe,gn),(ui||$e.receiveShadow!==te.receiveShadow)&&($e.receiveShadow=te.receiveShadow,Vt.setValue(W,"receiveShadow",te.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&V.environment!==null&&(un.envMapIntensity.value=V.environmentIntensity),un.dfgLUT!==void 0&&(un.dfgLUT.value=sv()),ui){if(Vt.setValue(W,"toneMappingExposure",I.toneMappingExposure),$e.needsLights&&j(un,as),Be&&Q.fog===!0&&Fe.refreshFogUniforms(un,Be),Fe.refreshMaterialUniforms(un,Q,xe,Ee,b.state.transmissionRenderTarget[A.id]),$e.needsLights&&$e.numLightProbeGrids>0){let en=R,xn=0;for(let zn of b.state.lightProbeGridArray)zn.texture!==null&&(en.textures[xn]=zn.texture,en.min[xn]=zn.boundingBox.min,en.max[xn]=zn.boundingBox.max,en.resolution[xn]=zn.resolution,en.intensity[xn]=zn.intensity,xn++);for(let zn in en)en[zn].length=xn;un.probesSH.value=en.textures,un.probesMin.value=en.min,un.probesMax.value=en.max,un.probesResolution.value=en.resolution,un.probesIntensity.value=en.intensity}wo.upload(W,rs($e),un,mt)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(wo.upload(W,rs($e),un,mt),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&Vt.setValue(W,"center",te.center),Vt.setValue(W,"modelViewMatrix",te.modelViewMatrix),Vt.setValue(W,"normalMatrix",te.normalMatrix),Vt.setValue(W,"modelMatrix",te.matrixWorld),Q.uniformsGroups!==void 0){let en=Q.uniformsGroups;for(let xn=0,zn=en.length;xn<zn;xn++){let Qs=en[xn];ge.update(Qs,gn),ge.bind(Qs,gn)}}return gn}function j(A,V){A.ambientLightColor.needsUpdate=V,A.sunLights.needsUpdate=V,A.sunLightShadows.needsUpdate=V,A.directionalLights.needsUpdate=V,A.directionalLightShadows.needsUpdate=V,A.pointLights.needsUpdate=V,A.pointLightShadows.needsUpdate=V,A.spotLights.needsUpdate=V,A.spotLightShadows.needsUpdate=V,A.rectAreaLights.needsUpdate=V,A.hemisphereLights.needsUpdate=V}function ki(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return re},this.getActiveMipmapLevel=function(){return J},this.getRenderTarget=function(){return ce},this.setRenderTargetTextures=function(A,V,oe){let Q=st.get(A);Q.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),st.get(A.texture).__webglTexture=V,st.get(A.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:oe,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,V){let oe=st.get(A);oe.__webglFramebuffer=V,oe.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(A,V=0,oe=0){ce=A,re=V,J=oe;let Q=null,te=!1,Be=!1;if(A){let ze=st.get(A);if(ze.__useDefaultFramebuffer!==void 0){pe.bindFramebuffer(W.FRAMEBUFFER,ze.__webglFramebuffer),Ne.copy(A.viewport),Ve.copy(A.scissor),k=A.scissorTest,pe.viewport(Ne),pe.scissor(Ve),pe.setScissorTest(k),ne=-1;return}else if(ze.__webglFramebuffer===void 0)mt.setupRenderTarget(A);else if(ze.__hasExternalTextures)mt.rebindTextures(A,st.get(A.texture).__webglTexture,st.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let gt=A.depthTexture;if(ze.__boundDepthTexture!==gt){if(gt!==null&&st.has(gt)&&(A.width!==gt.image.width||A.height!==gt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");mt.setupDepthRenderbuffer(A)}}let We=A.texture;(We.isData3DTexture||We.isDataArrayTexture||We.isCompressedArrayTexture)&&(Be=!0);let ot=st.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(ot[V])?Q=ot[V][oe]:Q=ot[V],te=!0):A.samples>0&&mt.useMultisampledRTT(A)===!1?Q=st.get(A).__webglMultisampledFramebuffer:Array.isArray(ot)?Q=ot[oe]:Q=ot,Ne.copy(A.viewport),Ve.copy(A.scissor),k=A.scissorTest}else Ne.copy(qe).multiplyScalar(xe).round(),Ve.copy(vt).multiplyScalar(xe).round(),k=St;if(oe!==0&&(Q=U),pe.bindFramebuffer(W.FRAMEBUFFER,Q)&&pe.drawBuffers(A,Q),pe.viewport(Ne),pe.scissor(Ve),pe.setScissorTest(k),te){let ze=st.get(A.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+V,ze.__webglTexture,oe)}else if(Be){let ze=V;for(let We=0;We<A.textures.length;We++){let ot=st.get(A.textures[We]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+We,ot.__webglTexture,oe,ze)}}else if(A!==null&&oe!==0){let ze=st.get(A.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,ze.__webglTexture,oe)}ne=-1};function os(A){let V=st.get(A);return(V.__readFormat!==A.format||V.__readType!==A.type)&&(V.__readFormat=A.format,V.__readType=A.type,V.__formatReadable=rt.textureFormatReadable(A.format),V.__typeReadable=rt.textureTypeReadable(A.type)),V}this.readRenderTargetPixels=function(A,V,oe,Q,te,Be,Je,ze=0){if(!(A&&A.isWebGLRenderTarget)){ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let We=st.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Je!==void 0&&(We=We[Je]),Array.isArray(We)&&(We=We[0]),We){let ot=pe.getBoundFramebuffer(W.READ_FRAMEBUFFER);pe.bindFramebuffer(W.READ_FRAMEBUFFER,We);try{let gt=A.textures[ze],Bt=gt.format,Ke=gt.type;A.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+ze);let Nt=os(gt);if(Nt.__formatReadable===!1){ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Nt.__typeReadable===!1){ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=A.width-Q&&oe>=0&&oe<=A.height-te&&W.readPixels(V,oe,Q,te,Le.convert(Bt),Le.convert(Ke),Be)}finally{pe.bindFramebuffer(W.READ_FRAMEBUFFER,ot)}}},this.readRenderTargetPixelsAsync=async function(A,V,oe,Q,te,Be,Je,ze=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let We=st.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Je!==void 0&&(We=We[Je]),Array.isArray(We)&&(We=We[0]),We)if(V>=0&&V<=A.width-Q&&oe>=0&&oe<=A.height-te){let ot=pe.getBoundFramebuffer(W.READ_FRAMEBUFFER);pe.bindFramebuffer(W.READ_FRAMEBUFFER,We);let gt=A.textures[ze],Bt=gt.format,Ke=gt.type;A.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+ze);let Nt=os(gt);if(Nt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Nt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let an=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,an),W.bufferData(W.PIXEL_PACK_BUFFER,Be.byteLength,W.STREAM_READ),W.readPixels(V,oe,Q,te,Le.convert(Bt),Le.convert(Ke),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),pe.bindFramebuffer(W.READ_FRAMEBUFFER,ot);let Yt=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await t0(W,Yt,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,an),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,Be),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(an),W.deleteSync(Yt),Be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,V=null,oe=0){let Q=Math.pow(2,-oe),te=Math.floor(A.image.width*Q),Be=Math.floor(A.image.height*Q),Je=V!==null?V.x:0,ze=V!==null?V.y:0;mt.setTexture2D(A,0),pe.activeTexture(W.TEXTURE0),W.copyTexSubImage2D(W.TEXTURE_2D,oe,0,0,Je,ze,te,Be),pe.unbindTexture()},this.copyTextureToTexture=function(A,V,oe=null,Q=null,te=0,Be=0){let Je,ze,We,ot,gt,Bt,Ke,Nt,an,Yt=A.isCompressedTexture?A.mipmaps[Be]:A.image;if(oe!==null)Je=oe.max.x-oe.min.x,ze=oe.max.y-oe.min.y,We=oe.isBox3?oe.max.z-oe.min.z:1,ot=oe.min.x,gt=oe.min.y,Bt=oe.isBox3?oe.min.z:0;else{let Vt=Math.pow(2,-te);Je=Math.floor(A.width*Vt),ze=Math.floor(A.height*Vt),A.isDataArrayTexture?We=Yt.depth:A.isData3DTexture?We=Math.floor(Yt.depth*Vt):We=1,ot=0,gt=0,Bt=0}Q!==null?(Ke=Q.x,Nt=Q.y,an=Q.z):(Ke=0,Nt=0,an=0);let jt=Le.convert(V.format),Nn=Le.convert(V.type),$e;V.isData3DTexture?(mt.setTexture3D(V,0),$e=W.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(mt.setTexture2DArray(V,0),$e=W.TEXTURE_2D_ARRAY):(mt.setTexture2D(V,0),$e=W.TEXTURE_2D),pe.activeTexture(W.TEXTURE0),pe.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,V.flipY),pe.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),pe.pixelStorei(W.UNPACK_ALIGNMENT,V.unpackAlignment);let An=pe.getParameter(W.UNPACK_ROW_LENGTH),Ct=pe.getParameter(W.UNPACK_IMAGE_HEIGHT),Jn=pe.getParameter(W.UNPACK_SKIP_PIXELS),gn=pe.getParameter(W.UNPACK_SKIP_ROWS),Ks=pe.getParameter(W.UNPACK_SKIP_IMAGES);pe.pixelStorei(W.UNPACK_ROW_LENGTH,Yt.width),pe.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Yt.height),pe.pixelStorei(W.UNPACK_SKIP_PIXELS,ot),pe.pixelStorei(W.UNPACK_SKIP_ROWS,gt),pe.pixelStorei(W.UNPACK_SKIP_IMAGES,Bt);let ui=A.isDataArrayTexture||A.isData3DTexture,as=V.isDataArrayTexture||V.isData3DTexture;if(A.isDepthTexture){let Vt=st.get(A),un=st.get(V),di=st.get(Vt.__renderTarget),en=st.get(un.__renderTarget);pe.bindFramebuffer(W.READ_FRAMEBUFFER,di.__webglFramebuffer),pe.bindFramebuffer(W.DRAW_FRAMEBUFFER,en.__webglFramebuffer);for(let xn=0;xn<We;xn++)ui&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,st.get(A).__webglTexture,te,Bt+xn),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,st.get(V).__webglTexture,Be,an+xn)),W.blitFramebuffer(ot,gt,ot+Je,gt+ze,Ke,Nt,Ke+Je,Nt+ze,W.DEPTH_BUFFER_BIT,W.NEAREST);pe.bindFramebuffer(W.READ_FRAMEBUFFER,null),pe.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(te!==0||A.isRenderTargetTexture||st.has(A)){let Vt=st.get(A),un=st.get(V);pe.bindFramebuffer(W.READ_FRAMEBUFFER,X),pe.bindFramebuffer(W.DRAW_FRAMEBUFFER,Z);for(let di=0;di<We;di++)ui?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Vt.__webglTexture,te,Bt+di):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Vt.__webglTexture,te),as?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,un.__webglTexture,Be,an+di):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,un.__webglTexture,Be),te!==0?W.blitFramebuffer(ot,gt,ot+Je,gt+ze,Ke,Nt,Ke+Je,Nt+ze,W.COLOR_BUFFER_BIT,W.NEAREST):as?W.copyTexSubImage3D($e,Be,Ke,Nt,an+di,ot,gt,Je,ze):W.copyTexSubImage2D($e,Be,Ke,Nt,ot,gt,Je,ze);pe.bindFramebuffer(W.READ_FRAMEBUFFER,null),pe.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else as?A.isDataTexture||A.isData3DTexture?W.texSubImage3D($e,Be,Ke,Nt,an,Je,ze,We,jt,Nn,Yt.data):V.isCompressedArrayTexture?W.compressedTexSubImage3D($e,Be,Ke,Nt,an,Yt.width,Yt.height,We,jt,Yt.data):W.texSubImage3D($e,Be,Ke,Nt,an,Je,ze,We,jt,Nn,Yt):A.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,Be,Ke,Nt,Je,ze,jt,Nn,Yt.data):A.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,Be,Ke,Nt,Yt.width,Yt.height,jt,Yt.data):W.texSubImage2D(W.TEXTURE_2D,Be,Ke,Nt,Je,ze,jt,Nn,Yt);pe.pixelStorei(W.UNPACK_ROW_LENGTH,An),pe.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Ct),pe.pixelStorei(W.UNPACK_SKIP_PIXELS,Jn),pe.pixelStorei(W.UNPACK_SKIP_ROWS,gn),pe.pixelStorei(W.UNPACK_SKIP_IMAGES,Ks),Be===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&W.generateMipmap($e),pe.unbindTexture()},this.initRenderTarget=function(A){st.get(A).__webglFramebuffer===void 0&&mt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?mt.setTextureCube(A,0):A.isData3DTexture?mt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?mt.setTexture2DArray(A,0):mt.setTexture2D(A,0),pe.unbindTexture()},this.resetState=function(){re=0,J=0,ce=null,pe.reset(),De.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Wt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Wt._getUnpackColorSpace()}};function Ba(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new yn;l.morphTargetsRelative=a;let c=0;for(let d=0;d<i.length;++d){let h=i[d],m=0,g=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let x in h.attributes){if(!n.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have compatible attributes; make sure "'+x+'" attribute exists among all geometries, or in none of them.'),null;r[x]===void 0&&(r[x]=[]),r[x].push(h.attributes[x]),m++}if(m!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let x in h.morphAttributes){if(!s.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[x].length!==i[0].morphAttributes[x].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have the same number of morph targets for the "'+x+'" morph attribute.'),null;o[x]===void 0&&(o[x]=[]),o[x].push(h.morphAttributes[x]),g++}if(g!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of morph attributes."),null;if(e){let x;if(t)x=h.index.count;else if(h.attributes.position!==void 0)x=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,x,d),c+=x}}if(t){let d=0,h=[];for(let m=0;m<i.length;++m){let g=i[m].index;for(let x=0;x<g.count;++x)h.push(g.getX(x)+d);d+=i[m].attributes.position.count}l.setIndex(h)}for(let d in r){let h=q0(r[d]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" attribute."),null;l.setAttribute(d,h)}for(let d in o){let h=o[d][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[d]=[];for(let m=0;m<h;++m){let g=[];for(let E=0;E<o[d].length;++E)g.push(o[d][E][m]);let x=q0(g);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" morphAttribute."),null;l.morphAttributes[d].push(x)}}}return l}function q0(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let d=i[c];if(e===void 0&&(e=d.array.constructor),e!==d.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=d.itemSize),t!==d.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=d.normalized),n!==d.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let h=d.isInterleavedBufferAttribute?Kn:d.gpuType;if(s===-1&&(s=h),s!==h)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=d.count*t}let o=new e(r),a=new wn(o,t,n),l=0;for(let c=0;c<i.length;++c){let d=i[c];if(d.isInterleavedBufferAttribute){let h=l/t;for(let m=0,g=d.count;m<g;m++)for(let x=0;x<t;x++){let E=d.getComponent(m,x);a.setComponent(m+h,x,E)}}else o.set(d.array,l);l+=d.count*t}return s!==void 0&&(a.gpuType=s),a}var rv=new Float64Array(1),bb=new Int32Array(rv.buffer);var _e={white:16775920,belly:16773078,yellow:16766556,red:15747390,beak:16754726,leg:16091692,ink:2827312,black:4537170,shell:16773596,wood:12154431,gold:16762170,coat:16767078,feather:15974468,hair:4928812,blue:5223656,green:8177242},wt=(i,e,t,n=0)=>{let s=Math.sin(i*127.1+e*311.7+t*74.7+n*19.3)*43758.5453;return s-Math.floor(s)};function ov(i,e={}){return new Cn({color:i,roughness:.72,metalness:0,flatShading:!0,vertexColors:!0,...e})}function _t(i,e,{jitter:t=.03,tint:n=.05,extra:s}={}){let r=i.index?i.toNonIndexed():i,o=r.attributes.position,a=new Float32Array(o.count*3);for(let c=0;c<o.count;c++){let[d,h,m]=[o.getX(c),o.getY(c),o.getZ(c)].map(g=>Math.round(g*1e3)/1e3);o.setXYZ(c,d+(wt(d,h,m,1)-.5)*t,h+(wt(d,h,m,2)-.5)*t,m+(wt(d,h,m,3)-.5)*t)}for(let c=0;c<o.count;c+=3){let d=1-wt(o.getX(c),o.getY(c+1),o.getZ(c+2),4)*n;for(let h=0;h<9;h++)a[c*3+h]=d}r.setAttribute("color",new wn(a,3)),r.computeVertexNormals();let l=new Pt(r,ov(e,s));return l.castShadow=l.receiveShadow=!0,l}var D=(i,e,t,n,s=0,r=0,o=0)=>(i.position.set(e,t,n),i.rotation.set(s,r,o),i),Ce=(i,e,t,n,s={})=>_t(new cn(1,s.detail??2).scale(i,e,t),n,s),Cr=(i,e,t=11,n={})=>_t(new Ji(i.map(([s,r])=>new be(s,r)),t),e,n),Bn=(i,e,t,n,s)=>_t(new Bs(i,e,t),n,s),ut=(i,e,t,n,s)=>_t(new mi(i,e,t),n,{jitter:.01,...s}),Lt=(i,e,t,n,s=6)=>{let[r,o]=[new q(...i),new q(...e)],a=_t(new Ht(t,t,r.distanceTo(o),s),n,{jitter:0});return a.position.copy(r).lerp(o,.5),a.quaternion.setFromUnitVectors(new q(0,1,0),o.sub(r).normalize()),a};function hn(i,e,t=.18){return new Pt(new Fi(i,24,16),new Cn({color:e,roughness:t}))}function Ys(i,e,t){i.updateMatrixWorld(!0);let n=new yr(new q(e,t,9),new q(0,0,-1)).intersectObject(i,!0)[0];return n?n.point.z:0}var Ss=null,td=(i=0)=>Ss?.act==="walk"?Math.sin((Ss.t+i)*Math.PI*2):0;function fh(i=1){let e=new Gt;return e.add(D(Ce(.13,.17,.09,_e.red,{detail:1}),0,.03,.15),D(Ce(.15,.22,.1,_e.red,{detail:1}),0,.09,0),D(Ce(.12,.16,.09,_e.red,{detail:1}),0,.02,-.16)),e.scale.setScalar(i),e}function Ar(i,e,t,{gap:n=.24,eye:s=.075,s:r=1,lens:o=0,wattle:a=!0}={}){for(let h of[-n,n]){let m=Ys(e,h,t),g=D(new Gt,h,t,m);if(g.userData={part:"eye"},o){let x=hn(o,16777215,.35);x.scale.z=.5,g.add(x,D(hn(o*.62,_e.ink),h*-.06,0,o*.24),D(hn(o*.2,16777215),h*-.06-o*.2,o*.24,o*.8))}else{let x=hn(s,_e.ink);x.scale.set(.9,1.15,.6),g.add(x,D(hn(s*.3,16777215),-s*.25,s*.45,s*.5))}i.add(g),i.add(D(Ce(.09*r,.05*r,.03,16757665,{detail:1}),h*1.45,t-.17*r,Ys(e,h*1.45,t-.17*r)))}let l=t-.13*r,c=Ys(e,0,l),d=Bn(.13*r,.3*r,4,_e.beak,{jitter:0});d.scale.y=1,d.scale.x=1.15,i.add(D(d,0,l,c+.09*r,Math.PI/2,0,0)),a&&i.add(D(Ce(.065*r,.12*r,.05*r,_e.red,{detail:1}),0,l-.17*r,c+.05*r))}function vn(i,e,t=0){let n=new Gt,s=-e;n.add(Lt([0,0,0],[0,s+.06,0],.045,_e.leg));for(let o of[-.6,0,.6])n.add(Lt([0,s+.05,0],[Math.sin(o)*.24,s+.035,Math.cos(o)*.24],.04,_e.leg,5));n.add(Lt([0,s+.05,0],[0,s+.035,-.13],.035,_e.leg,5));let r=i<0?0:.5;return n.userData={part:"leg",side:i<0?-1:1},D(n,i,e+Math.max(0,td(r+.25))*.13,t,-td(r)*.75)}function Ri(i,e,t,n,{s=1,lift:r=0,color:o=_e.feather}={}){let a=new Gt;return[[0,0,.34],[-.13,-.1,.27],[-.24,-.17,.2]].forEach(([l,c,d],h)=>{a.add(D(Ce(.09,d,.16,o,{detail:1}),.02*h,c-.12,l,.35+h*.12,0,0))}),a.scale.setScalar(s),a.userData={part:"wing",side:i},D(a,i*e,t,n,0,0,i*(.28+r*2.1+Math.abs(td())*.35+(Ss?.act==="happy"?.5+Ss.t*.7:0)))}function qs(i,e,t,n=_e.black,s=1){let r=new Gt;return[-.75,-.38,0,.38,.75].forEach((o,a)=>{let l=Ce(.1,.42-Math.abs(o)*.12,.055,n,{detail:1});l.position.set(Math.sin(o)*.3,Math.cos(o)*.3,-.02*Math.abs(a-2)),l.rotation.z=-o,r.add(l)}),r.scale.setScalar(s),r.userData={part:"tail"},D(r,i,e,t,-.75,0,0)}var Rr="",nd=i=>{Rr=$0[i]?i:""},$0={party(){let i=new Gt;for(let e=0;e<5;e++){let t=n=>.42*(1-n);i.add(D(_t(new Ht(t((e+1)/5)+.001,t(e/5),.19,9),e%2?_e.gold:_e.blue,{jitter:0}),0,.19*(e+.5),0))}return i.add(D(Ce(.12,.12,.12,_e.red,{detail:1}),0,.98,0)),i},santa(){let i=new Gt;return i.add(D(_t(new ii(.43,.12,6,12),16777215,{jitter:.03}),0,0,0,Math.PI/2),Zs([[.43,0],[.4,.22],[.3,.45],[.2,.58],[0,.62]],_e.red,.02,10)),i.add(vi([.08,.52,0],[.5,.48,.05],.2,.13,_e.red),vi([.48,.5,.05],[.72,.16,.1],.14,.07,_e.red),D(Ce(.15,.15,.15,16777215,{detail:1}),.74,.06,.1)),i},wealth(){let i=new Gt,e={jitter:0,extra:{metalness:.3,roughness:.35}};i.add(Zs([[.44,-.04],[.46,.24],[.4,.3]],_e.red,0,12),Zs([[.36,.24],[.37,.5],[.28,.62],[0,.66]],13185068,0,12));for(let[t,n]of[[.455,0],[.45,.26]])i.add(D(_t(new ii(t,.045,6,14),_e.gold,e),0,n,0,Math.PI/2));i.add(D(Ce(.2,.09,.08,_e.gold,e),0,.12,.46),D(Ce(.09,.1,.08,16767336,e),0,.19,.46),D(Ce(.075,.075,.06,_e.red,{detail:1}),0,.42,.37));for(let t of[-1,1])i.add(Lt([t*.4,.2,-.08],[t*.68,.24,-.08],.035,_e.gold),D(Ce(.3,.13,.04,_e.gold,e),t*.86,.27,-.08,0,0,t*.12),D(Ce(.23,.085,.05,_e.red,{jitter:0}),t*.86,.27,-.07,0,0,t*.12));return i}};function es(i,e,t,n,s,r,o=0){if(!Rr)return D(fh(i),e,t,n,o);let a=$0[Rr]();return a.scale.setScalar(r),D(a,e,s,n,o-.06)}function j0(){let i=new Gt;for(let e=0;e<14;e++){let t=e/14*Math.PI*2,n=Math.PI/7,s=_t(new Ht(.84,.6,1.08,1,1,!0,t,n),e%2?_e.red:16777215,{jitter:0,extra:{side:nn}});i.add(D(s,0,.56,0))}return i.add(D(_t(new ii(.85,.065,6,14),_e.red,{jitter:0}),0,1.1,0,Math.PI/2,0,Math.PI/14)),i.add(D(_t(new Ht(.33,.33,.05,12),_e.gold,{jitter:0}),0,.57,.77,Math.PI/2-.2),D(za(.21,_e.red),0,.575,.8,-.2)),i}function Y0(i,e,t,n=1){let s=Ys(e,.2*n,t)+.06*n;for(let r of[-.22*n,.22*n]){let o=_t(new Ht(.2*n,.17*n,.07*n,7),_e.ink,{jitter:0,extra:{roughness:.15}});i.add(D(o,r,t,s,Math.PI/2,0,0)),i.add(D(ut(.1*n,.025*n,.01,10475775),r-.03*n,t+.07*n,s+.04*n,0,0,.6)),i.add(Lt([Math.sign(r)*.4*n,t+.05*n,s-.02],[Math.sign(r)*.53*n,t+.06*n,e.position.z],.025*n,_e.ink))}i.add(D(ut(.16*n,.05*n,.05*n,_e.ink),0,t+.05*n,s))}function Z0(i,e,t,n,s){let r=new Gt;return e.position.set(-t,-n,-s),r.add(e),r.userData={part:i},D(r,t,n,s)}var id={egg(){let i=new Gt,e=new Gt,t=D(Ce(.56,.68,.54,_e.yellow),0,.86,0);if(e.add(t),Rr)e.add(es(.72,0,1.53,0,1.31,.98));else{let o=new Ji([[.6,1.24],[.61,1.36],[.5,1.6],[.3,1.78],[0,1.86]].map(([l,c])=>new be(l,c)),14),a=o.attributes.position;for(let l=0;l<a.count;l++)a.getY(l)<1.3&&a.setY(l,1.27+(Math.floor(l/5)%2?.1:-.1));e.add(D(_t(o,_e.shell,{jitter:.015,extra:{side:nn}}),.03,.05,-.05,-.12,0,-.07))}let n=[[0,.02],[.36,.06],[.6,.26],[.71,.52],[.7,.78]],s=new Ji(n.map(([o,a])=>new be(o,a)),14),r=s.attributes.position;for(let o=0;o<r.count;o++)r.getY(o)>.7&&r.setY(o,.74+(Math.floor(o/n.length)%2?.17:-.09));return i.add(_t(s,_e.shell,{jitter:.015,extra:{side:nn}})),Ar(e,t,1.08,{gap:.21,lens:.155,s:.82,wattle:!1}),[[.24,.74],[.3,.6],[.2,.48],[.27,.34]].reduce((o,a)=>{let l=([c,d])=>[c,d,Ys(i,c,d)+.004];return i.add(Lt(l(o),l(a),.013,12163704,4)),a}),i.add(Z0("sit",e,0,.5,0)),i.userData.seated=!0,i},chick(){let i=new Gt,e=new Gt,t=D(Ce(.45,.42,.42,16768870),0,1.36,.08);if(e.add(t),Rr)e.add(es(.62,0,1.76,.08,1.6,.88));else for(let n of[-.55,-.05,.45])e.add(Lt([n*.08,1.74,.06],[n*.2,1.93,.04],.02,_e.hair,4),Lt([n*.2,1.93,.04],[n*.48,2.05,.08],.015,_e.hair,4));return Y0(e,t,1.42,.84),e.add(D(Bn(.1,.22,4,_e.beak,{jitter:0}),0,1.25,Ys(t,0,1.25)+.07,Math.PI/2)),i.add(D(Ce(.5,.46,.5,_e.yellow),0,.78,0),Z0("neck",e,0,1.05,.05)),i.add(Ri(-1,.47,.92,0,{s:.62,color:16172087,lift:.12}),Ri(1,.47,.92,0,{s:.62,color:16172087,lift:.12})),i.add(qs(0,.92,-.4,16172087,.34),vn(-.17,.42),vn(.17,.42)),i.userData.waddle=.17,i},noodle(){let i=new Gt,e=D(Ce(.46,.42,.42,_e.yellow),0,1.75,0);return i.add(e,Zs([[.15,0],[.11,.25],[.11,.5],[.16,.72]],_e.yellow,.86,8)),i.add(D(Ce(.48,.34,.44,_e.yellow),0,.72,0),es(.72,0,2.17,0,1.97,.93)),i.add(Ri(-1,.46,.86,0,{s:.68,color:_e.yellow,lift:.18}),Ri(1,.46,.86,0,{s:.68,color:_e.yellow,lift:.18}),vn(-.18,.5),vn(.18,.5)),Ar(i,e,1.8,{gap:.17,eye:.065,s:.85}),i.add(qs(0,.84,-.36,_e.yellow,.42)),i},cool(){let i=new Gt,e=Zs([[0,0],[.36,.02],[.6,.2],[.64,.45],[.55,.72],[.49,.95],[.5,1.18],[.43,1.42],[.24,1.58],[0,1.62]],_e.coat,.48,12);if(i.add(e,qs(0,.95,-.5,_e.feather,.45),vn(-.22,.52),vn(.22,.52)),Rr)i.add(es(1,0,2.1,0,1.92,1));else for(let[t,n,s,r]of[[0,.3,.5,.35],[0,.12,.72,.12],[.02,-.08,.78,-.12],[0,-.28,.6,-.45],[-.17,.2,.42,.2],[.17,.2,.46,.2],[-.2,0,.5,0],[.2,0,.56,0],[-.17,-.2,.46,-.3],[.18,-.2,.46,-.3],[-.32,.06,.28,.1],[.32,.06,.3,.1]])i.add(D(Bn(.17,s,4,_e.hair,{jitter:.03,tint:.16}),t*1.12+.03,2-Math.abs(t)*.45-Math.abs(n)*.3+s*.36,n,r,.5,-t*1.5-.12));Y0(i,e,1.66,.98),i.add(D(Bn(.12,.26,4,_e.beak,{jitter:0}),0,1.44,Ys(e,0,1.44)+.08,Math.PI/2));for(let t of[-1,1]){let n=new Gt,s=(r,o,a,l)=>{let c=vi(r,o,a,a*.75,l);return c.scale.z=.6,c};n.add(s([0,.04,0],[t*.3,-.26,.02],.13,_e.feather),D(Ce(.13,.13,.1,_e.feather,{detail:1}),t*.31,-.27,.02),s([t*.31,-.27,.02],[t*.06,-.46,.2],.12,_e.feather));for(let r of[-.05,.03,.1])n.add(Lt([t*.08,-.45,.2],[t*-.03,-.49-r,.27],.035,_e.feather,5));n.userData={part:"wing",side:t},i.add(D(n,t*.47,1.3,0))}return i},puff(){let i=new Gt,e=D(Ce(.98,.76,.8,_e.coat),0,1.13,0);return i.add(e,es(.95,0,1.92,0,1.76,1.15),Ri(-1,.93,1.2,0,{s:.95,lift:.12}),Ri(1,.93,1.2,0,{s:.95,lift:.12})),i.add(qs(.2,1.5,-.62,_e.coat,.8),vn(-.3,.5),vn(.3,.5)),Ar(i,e,1.28,{gap:.36,lens:.23,s:1.15}),i},tall(){let i=new Gt,e=Zs([[0,0],[.42,.03],[.66,.24],[.68,.5],[.52,.78],[.38,1.05],[.34,1.4],[.34,1.7],[.28,1.95],[.14,2.09],[0,2.12]],_e.coat,.44,12);return i.add(e,es(.95,0,2.58,0,2.31,.76),Ri(-1,.62,1.12,0),Ri(1,.62,1.12,0),qs(.12,1.16,-.52,_e.black,1.05),vn(-.24,.55),vn(.24,.55)),Ar(i,e,2.12,{gap:.17,s:.95}),i},runner(){let i=new Gt,e=new Gt,t=D(Ce(.56,.52,.86,_e.coat),0,1.1,-.1),n=Cr([[.42,0],[.33,.35],[.27,.7],[.29,.95],[.25,1.15],[.12,1.28],[0,1.3]],_e.coat,10);D(n,0,1.18,.38,.38),e.add(t,n,es(.95,0,2.42,.86,2.3,.68,.3),Ri(-1,.52,1.36,.05,{s:1.1,lift:.3}),Ri(1,.52,1.36,.05,{s:1.1,lift:.3}),qs(0,1.35,-.84,_e.black,1.1));for(let s of[-.24,.24]){let r=hn(.15,16777215,.35);e.add(D(r,s,2.12,.92)),e.add(D(hn(.09,_e.ink),s*1.32,2.13,.99),D(hn(.028,16777215),s*1.55,2.17,1.04))}if(e.add(D(Bn(.14,.38,4,_e.beak,{jitter:0}),0,2.1,1.24,Math.PI/2-.22),D(Bn(.11,.27,4,_e.beak,{jitter:0}),0,1.89,1.14,Math.PI/2+.38),D(Ce(.08,.17,.07,_e.red,{detail:1}),0,1.68,1.02)),Ss)e.add(vn(-.22,.78,0),vn(.22,.78,0));else{e.add(Lt([-.2,.72,.05],[-.2,.42,.32],.05,_e.leg),Lt([-.2,.42,.32],[-.2,.07,.2],.045,_e.leg));for(let s of[-.5,0,.5])e.add(Lt([-.2,.06,.2],[-.2+Math.sin(s)*.26,.04,.2+Math.cos(s)*.26],.04,_e.leg,5));e.add(Lt([.2,.75,-.2],[.2,.5,-.62],.05,_e.leg),Lt([.2,.5,-.62],[.2,.62,-1.05],.045,_e.leg));for(let s of[-.5,0,.5])e.add(Lt([.2,.62,-1.05],[.2+Math.sin(s)*.3,.62-Math.cos(s)*.3+.08,-1.2],.04,_e.leg,5))}return e.rotation.y=Math.PI/2-.12,e.position.x=-.1,i.add(e),i.userData.turn=0,i},flyer(){let i=new Gt,e=new Gt,t=Zs([[0,0],[.34,.03],[.57,.22],[.6,.5],[.48,.82],[.4,1.1],[.42,1.36],[.35,1.6],[.18,1.74],[0,1.77]],_e.coat,.44,12);e.add(t,es(1,0,2.27,0,2.04,.84),qs(0,1,-.5,_e.feather,.9),vn(-.22,.52),vn(.22,.52)),Ar(e,t,1.86,{gap:.24,lens:.17,s:.01});let n=Ys(t,0,1.66);e.add(D(Bn(.14,.32,4,_e.beak,{jitter:0}),0,1.71,n+.1,Math.PI/2-.25),D(Bn(.11,.24,4,_e.beak,{jitter:0}),0,1.53,n+.06,Math.PI/2+.45),D(Ce(.09,.06,.06,9381410,{detail:1}),0,1.62,n+.03));for(let s of[-.06,.06])e.add(D(Ce(.06,.14,.06,_e.red,{detail:1}),s,1.36,n+.04));for(let s of[-1,1]){let r=new Gt;r.add(D(Ce(.12,.42,.1,_e.coat,{detail:1}),0,-.34,0));for(let o=0;o<7;o++){let a=o*.24,l=.46-o*.035;r.add(D(Ce(.1,l,.045,o%2?_e.feather:_e.coat,{detail:1}),s*-Math.sin(a)*l*.75,-.72+o*.1-Math.cos(a)*l*.65,-.02*o,0,0,s*-a))}r.userData={part:"wing",side:s},e.add(D(r,s*.42,1.36,0,0,0,s*(Ss?.2:1.72)))}return Ss||(e.scale.setScalar(.86),e.position.y=.5),i.add(e),Ss&&i.add(...[...e.children].filter(s=>s.userData.part==="leg")),i.userData.turn=-.2,i},big(){let i=J0(1);return Ar(i,i.userData.body,1.62,{gap:.21}),i.add(es(1,0,2.1,0,1.93,.96),qs(-.1,1.05,-.72,_e.coat,.95)),i},king(){let i=J0(1.12);Ar(i,i.userData.body,1.8,{gap:.23,eye:.085,s:1.1});let e=new Ji([[.5,1.5],[.8,1.15],[1.04,.65],[1.22,.1]].map(([t,n])=>new be(t,n)),14,Math.PI*.3,Math.PI*1.4);i.add(_t(e,_e.red,{jitter:.03,extra:{side:nn}}));for(let t=0;t<=14;t++){let n=Math.PI*.3+t/14*Math.PI*1.4;i.add(D(Ce(.15,.11,.13,t%3===1?15326667:16777215,{detail:1}),Math.sin(n)*1.22,.12,Math.cos(n)*1.22))}if(i.add(D(_t(new ii(.52,.1,6,12),16777215,{jitter:.03}),0,1.45,0,Math.PI/2)),i.userData.turn=-.3,Rr)return i.add(es(1,0,2.3,0,2.16,1.06)),i;i.add(D(_t(new Ht(.47,.45,.17,12,1,!0),_e.gold,{jitter:0,extra:{side:nn,metalness:.25,roughness:.4}}),0,2.2,0));for(let t=0;t<9;t++){let n=t/9*Math.PI*2;i.add(D(Bn(.17,.62,4,_e.black,{jitter:.02}),Math.sin(n)*.4,2.55,Math.cos(n)*.4,Math.cos(n)*.24,0,-Math.sin(n)*.24))}return[_e.red,_e.blue,_e.green,_e.blue,_e.red].forEach((t,n)=>{let s=(n-2)*.52;i.add(D(Ce(.06,.06,.04,t,{detail:1,extra:{roughness:.2}}),Math.sin(s)*.47,2.2,Math.cos(s)*.47))}),i}};function Zs(i,e,t,n){return D(Cr(i,e,n),0,t,0)}function vi(i,e,t,n,s){let[r,o]=[new q(...i),new q(...e)],a=_t(new Ht(n,t,r.distanceTo(o),8),s,{jitter:.01});return a.position.copy(r).lerp(o,.5),a.quaternion.setFromUnitVectors(new q(0,1,0),o.sub(r).normalize()),a}function za(i,e){let t=new Zi;for(let n=0;n<10;n++){let s=n/10*Math.PI*2,r=n%2?i*.45:i;t[n?"lineTo":"moveTo"](Math.sin(s)*r,Math.cos(s)*r)}return _t(new ys(t,{depth:.04,bevelEnabled:!1}),e,{jitter:0})}function J0(i){let e=new Gt,t=Zs([[0,0],[.5,.03],[.82,.26],[.86,.55],[.68,.88],[.5,1.12],[.46,1.4],[.38,1.62],[.2,1.76],[0,1.79]].map(([n,s])=>[n*i,s*i]),_e.coat,.3,13);return e.add(t,Ri(-1,.8*i,.98*i,.12,{s:i}),Ri(1,.8*i,.98*i,.12,{s:i}),vn(-.3*i,.42),vn(.3*i,.42)),e.userData.body=t,e}function K0(){let i=new Gt,e=11039039,t=8344112;for(let n=0;n<7;n++)i.add(D(ut(.1,2.5,.1,n%2?e:12157001),-1.2+n*.4,1.36,.6));for(let n of[.12,2.6])i.add(D(ut(2.75,.2,.2,t),0,n,.62));for(let n of[-1.3,1.3])i.add(D(ut(.18,2.6,.18,t),n,1.36,.62),D(ut(.14,.14,1.2,t),n,2.6,0));return i.add(D(ut(2.7,.1,1.2,e),0,2.72,.05)),i.add(D(ut(.3,.3,.12,_e.gold,{extra:{metalness:.4,roughness:.35}}),0,1.3,.72),D(ut(.07,.12,.02,_e.ink),0,1.28,.79)),i.userData.turn=0,i}function Q0(){let i=new Gt,e=(t,n)=>Ce(.5*t,.68*t,.5*t,n,{jitter:.01,extra:n===_e.gold?{metalness:.3,roughness:.35}:{}});i.add(D(e(1,_e.gold),0,.86,0),D(za(.2,16774863),0,.92,.5,-.1));for(let t=0;t<90;t++){let n=wt(t,1,2)*Math.PI*2,s=.12+wt(t,5,2)*.42,r=.62+s*.42+(wt(t,2,8)-.5)*.12,o=n+.55+wt(t,3,3)*.35;i.add(Lt([Math.sin(n)*r,s,Math.cos(n)*r],[Math.sin(o)*r,s+(wt(t,7,7)-.5)*.22,Math.cos(o)*r],.045,[14129742,12154431,15251304][t%3],4))}return i.add(D(Cr([[0,.02],[.5,.04],[.72,.25],[.8,.5],[.66,.42],[0,.3]],11101999,12),0,0,0)),i}var sd=i=>{Ss=i};var we=(i=0,e=0,t=0)=>new q(i,e,t),{sin:ie,cos:pt,PI:lt,abs:mn,max:Ot,min:Tn,random:Mt,hypot:rn,atan2:Dn,sqrt:Ao}=Math,et=(i,e=0,t=1)=>Ot(e,Tn(t,i)),He=(i,e,t)=>i+(e-i)*t,Yn=i=>{let e=et(i);return e*e*(3-2*e)},zt=(i,e,t,n)=>He(e,i,Math.exp(-t*n)),ws=(i,e,t,n)=>i+Dn(ie(e-i),pt(e-i))*(1-Math.exp(-t*n)),Qn=i=>i[Math.floor(Mt()*i.length)],$=(i,e)=>i+Mt()*(e-i),fd=Math.floor,bs=(i,e=.25)=>Yn(i/e)*(1-Yn((i-1+e)/e)),$s=class{constructor(e=200,t=9){Object.assign(this,{k:e,c:t,x:0,v:0})}kick(e){this.v+=e}step(e,t=0){return this.v+=((t-this.x)*this.k-this.v*this.c)*e,this.x+=this.v*e,this.x}};function Xa(i){let e=new Cn({vertexColors:!0,roughness:.78,side:i});return e.onBeforeCompile=t=>{t.fragmentShader=t.fragmentShader.replace("#include <opaque_fragment>",`float rimK = pow(1.0 - saturate(dot(normalize(normal), normalize(vViewPosition))), 3.0);
outgoingLight += diffuseColor.rgb * rimK * 0.55;
#include <opaque_fragment>`)},e}var vd={front:Xa(yi),double:Xa(nn)},op={value:0};function pd(i){let e=Xa(i),t=e.onBeforeCompile;return e.onBeforeCompile=n=>{t(n),n.uniforms.cover=op,n.vertexShader=`varying float upK; varying vec3 onGround;
${n.vertexShader}`.replace("#include <begin_vertex>",`#include <begin_vertex>
upK = normalize(mat3(modelMatrix) * objectNormal).y; onGround = (modelMatrix * vec4(position, 1.0)).xyz;`),n.fragmentShader=`uniform float cover; varying float upK; varying vec3 onGround;
${n.fragmentShader}`.replace("#include <color_fragment>",`#include <color_fragment>
float yd = pow(onGround.x / 4.6, 2.0) + pow((onGround.z - 0.35) / 1.95, 2.0);
diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.9, 0.95, 1.0), cover * smoothstep(0.3, 0.6, upK) * (onGround.y < 0.05 ? smoothstep(0.7, 1.7, yd) : 1.0));`)},e}var rd={front:pd(yi),double:pd(nn)},Ci=0,od=(i,e)=>i.traverse(t=>{t.isMesh&&(t.onBeforeRender=()=>{op.value=Ci*(e?e.snow:1),t.material.uniformsNeedUpdate=!0})}),ts=i=>Object.assign(i,{transparent:!0,depthWrite:!1,blending:xc,blendSrc:ba,blendDst:wa,blendSrcAlpha:_c,blendDstAlpha:Sa}),ka=1.5,av=.5;function ai(i){i.traverse(e=>{let t=e.material;if(!t||t.userData.marked)return;t.userData.marked=!0;let n=t.onBeforeCompile;t.onBeforeCompile=(s,r)=>{n.call(t,s,r),s.fragmentShader=s.fragmentShader.replace("#include <dithering_fragment>",`#include <dithering_fragment>
gl_FragColor.a = ${av};`)},t.customProgramCacheKey=()=>`figure ${n}`})}var ap=!0,lp=new En({color:4861738,side:On});lp.onBeforeCompile=i=>{i.vertexShader=`attribute vec3 grow;
${i.vertexShader}`.replace("#include <begin_vertex>","vec3 transformed = position + grow;")};function cp(i,e){let t=i.map(n=>{let s=(n.geometry.index?n.geometry.toNonIndexed():n.geometry.clone()).applyMatrix4(new Xt().multiplyMatrices(e,n.matrixWorld)),r=s.attributes.position.count,o=s.attributes.color,a=new Float32Array(r*3),l=n.material.color;for(let d=0;d<r;d++)a[d*3]=l.r*(o?o.getX(d):1),a[d*3+1]=l.g*(o?o.getY(d):1),a[d*3+2]=l.b*(o?o.getZ(d):1);let c=new yn;return c.setAttribute("position",s.attributes.position),c.setAttribute("normal",s.attributes.normal),c.setAttribute("color",new wn(a,3)),c});return Ba(t)}function lv(i,e){let t=i.attributes.position,n=i.attributes.normal,s=new Map,r=l=>`${Math.round(t.getX(l)*400)},${Math.round(t.getY(l)*400)},${Math.round(t.getZ(l)*400)}`;for(let l=0;l<t.count;l++){let c=r(l),d=s.get(c)||we();d.x+=n.getX(l),d.y+=n.getY(l),d.z+=n.getZ(l),s.set(c,d)}let o=new Float32Array(t.count*3);s.forEach(l=>l.normalize().multiplyScalar(e));for(let l=0;l<t.count;l++)s.get(r(l)).toArray(o,l*3);let a=new yn;return a.setAttribute("position",t),a.setAttribute("grow",new wn(o,3)),new Pt(a,lp)}function on(i,{ink:e=0,cast:t=!0,mat:n=vd}={}){let s=[],r={front:[],double:[]},o=[];i.updateMatrixWorld(!0),(function c(d){for(let h of d.children){if(h.userData.part){s.push(h);continue}h.isMesh&&!h.userData.keep&&((h.material.side===nn?r.double:r.front).push(h),o.push(h)),c(h)}})(i);let a=i.matrixWorld.clone().invert(),l=[];for(let c of["front","double"])if(r[c].length){let d=new Pt(cp(r[c],a),n[c]);d.castShadow=t,d.receiveShadow=!0,l.push(d),e&&ap&&c==="front"&&l.push(lv(d.geometry,e))}return s.forEach(c=>i.attach(c)),o.forEach(c=>c.removeFromParent()),l.length&&i.add(...l),s.forEach(c=>{c.userData.base=c.rotation.clone(),on(c,{ink:e/(c.scale.x||1),cast:t,mat:n})}),i}var je=(...i)=>{let e=new Gt;return i.length&&e.add(...i),e},zi=(i,e,t,n,...s)=>{let r=D(je(...s),e,t,n);return r.userData.part=i,r},Ir=(i,e)=>e>-3.2?0:(-e-3.2)*.035+Ot(0,ie(i*.24+1.4)+.55)*Tn(1,(-e-3.2)/9)*.95,Ln={x:-2.35,y:0,z:.95},li={x:-2.72,z:.16},Va=(i,e)=>(i/4.6)**2+((e-.35)/1.95)**2;function cv(){let i=je(),e=[],t=[],n=(k,M,f,K,Ee=90,xe=3.2)=>{let Ze={kind:k,g:M,h:f,r:K,busy:0,snow:1,turn:M.rotation.z,size:M.scale.x,swing:new $s(Ee,xe),puff:new $s(180,8)};return e.push(Ze),Ze},s=new xi(80,46,100,62).rotateX(-lt/2).translate(0,0,-12).toNonIndexed(),r=s.attributes.position;for(let k=0;k<r.count;k++){let M=Math.round(r.getX(k)*100)/100,f=Math.round(r.getZ(k)*100)/100,K=M+(wt(M,f,1)-.5)*.5,Ee=f+(wt(M,f,2)-.5)*.5;r.setXYZ(k,K,Ir(K,Ee)+(Ee<-3?(wt(M,f,3)-.5)*.12:0),Ee)}let o=new Float32Array(r.count*3),a=new it,l=new it;for(let k=0;k<r.count;k+=3){let M=(r.getX(k)+r.getX(k+1)+r.getX(k+2))/3,f=(r.getZ(k)+r.getZ(k+1)+r.getZ(k+2))/3,K=wt(M,f,5),Ee=ie(M*.55+f*.8)*.5+.5;a.set(8373585).lerp(l.set(10737761),Ee*.55+K*.25).lerp(l.set(5941324),K>.82?.45:0);let xe=Va(M,f)+(K-.5)*.3,Ze=mn(M+3.6+(f+1)*.35)<.75&&f<-.6&&f>-4?.8:9;Tn(xe,Ze)<1?a.set(15320971).lerp(l.set(14200172),K*.8):xe<1.22&&a.lerp(l.set(13482860),.55);for(let yt=0;yt<3;yt++)a.toArray(o,(k+yt)*3)}s.setAttribute("color",new wn(o,3)),s.computeVertexNormals();let c=new Pt(s,pd(yi));c.receiveShadow=!0,c.material.userData.marked=!0;let d=je(),h=14174266,m=12139056,g=16773592,x=7029592;d.add(D(ut(3,2,2.6,h),0,1,0));for(let k=0;k<9;k++)d.add(D(ut(.03,2,.02,m),-1.32+k*.33,1,1.31));let E=new Zi([[-1.5,2],[-1.32,2.7],[0,3.4],[1.32,2.7],[1.5,2]].map(([k,M])=>new be(k,M)));d.add(D(_t(new ys(E,{depth:2.6,bevelEnabled:!1}),h,{jitter:0}),0,0,-1.3));for(let k of[-1,1]){d.add(D(ut(.92,.13,3.05,x),k*1.5,2.32,0,0,0,k*-1.32),D(ut(1.64,.13,3.05,x),k*.68,3.1,0,0,0,k*-.49));for(let M=0;M<7;M++)d.add(D(ut(1.62,.05,.05,8541805),k*.69,3.19,-1.35+M*.45,0,0,k*-.49));d.add(D(ut(.1,2.05,.1,g),k*1.5,1,1.3))}d.add(D(ut(1.34,1.5,.08,g),0,.75,1.32),D(ut(1.1,1.28,.06,3809320,{jitter:0}),0,.67,1.345),D(ut(.62,.62,.08,g),0,2.45,1.32),D(ut(.42,.42,.08,16767354),0,2.45,1.36));let y=zi("cap",0,0,0,...[-1,1].map(k=>D(ut(1.72,.2,3.16,16777215),k*.7,3.2,0,0,0,k*-.47)),D(Ce(.32,.16,1.58,16777215,{detail:1}),0,3.52,0));y.visible=!1,d.add(y);let _=zi("door",-.56,.68,1.39,D(ut(1.12,1.3,.05,11023405),.56,0,0));for(let k of[-1,1])_.add(D(ut(.11,1.6,.04,g),.56,0,.035,0,0,k*.7));d.add(_),d.add(D(ut(.04,.42,.03,g),0,2.45,1.41),D(ut(.42,.04,.03,g),0,2.45,1.41)),D(d,-4.7,0,-4.3,0,.5);let w=n("barn",d,1.6,1.75,160,7),C=je();for(let[k,M]of[[-.5,-.5],[.5,-.5],[-.5,.5],[.5,.5]])C.add(Lt([k,0,M],[k*.25,3.5,M*.25],.045,12169894,4));for(let k of[.9,1.8,2.7]){let M=.5*(1-k/4.7);for(let f of[-1,1])C.add(Lt([-M,k,f*M],[M,k,f*M],.03,12169894,4),Lt([f*M,k,-M],[f*M,k,M],.03,12169894,4))}D(C,4.1,Ir(4.1,-7)-.1,-7),i.add(C);let R=D(je(),4.1,Ir(4.1,-7)+3.5,-6.7);for(let k=0;k<10;k++){let M=D(ut(.2,.78,.03,k%2?16183266:14703176),0,.62,0,0,.35),f=je(M);f.rotation.z=k/10*lt*2,R.add(f)}R.add(D(Ce(.13,.13,.1,8022624,{detail:1}),0,0,.03)),on(R,{mat:rd});let L=(k,M,f,K,Ee=!0)=>{let xe=je();xe.add(vi([0,0,0],[.03,1.3,0],.21,.13,9067068),vi([0,.9,0],[.5,1.6,.1],.1,.06,9067068)),[[0,1.9,0,.95],[.62,2,.1,.62],[-.6,1.95,.12,.6],[.12,2.6,0,.72],[-.2,2.1,.55,.55]].forEach(([yt,qe,vt,St],de)=>xe.add(D(Ce(St,St*.88,St,new it(K).offsetHSL(0,0,(de-2)*.018).getHex(),{detail:1,jitter:.16,tint:.16}),yt,qe,vt))),xe.scale.setScalar(f),D(xe,k,Ir(k,M),M,0,wt(k,M,1)*.6-.3);let Ze=n("tree",xe,1.75*f,1.25*f,60,2.6);if(Ee)for(let yt=0;yt<8;yt++){let qe=-1.4+wt(yt,k,1)*2.8,vt=1.6+wt(yt,k,2)*1.2;t.push({tr:Ze,on:we(ie(qe)*.98,vt,.25+pt(qe)*.75),pos:we(),v:we(),state:"on",t:0,size:f})}};L(4.7,-2.9,1.05,5614927),L(6.9,-4.6,1.15,6797654),L(-8.4,-4.2,1.2,6074451),L(2.5,-8.8,.8,7979106,!1),L(9.8,-3.2,1.1,5614927),L(-11.4,-3.4,1.15,6797654);let b=(k,M,f)=>{let K=je(vi([0,0,0],[0,.8,0],.15,.12,9067068));[[.95,1],[.78,1.55],[.58,2.05],[.36,2.5]].forEach(([Ee,xe],Ze)=>K.add(D(Bn(Ee,.95,8,new it(3115612).offsetHSL(0,0,Ze*.025).getHex(),{jitter:.09,tint:.12}),0,xe,0,0,Ze))),K.scale.setScalar(f),D(K,k,Ir(k,M),M),M>-11.2&&mn(k)<8?n("pine",K,1.6*f,.95*f,70,3):i.add(K)};[[-3.4,-9.5,.8],[-2.5,-11,1],[3.6,-10.4,.75],[7.6,-10,1.1],[9,-11.5,1.3],[-7.6,-10,1],[-9.4,-11,1.25],[12.5,-9,1.2],[-13.5,-8.5,1.2],[5,-13,.9],[-4.6,-13,1.1],[5.6,-12.4,.9]].forEach(k=>b(...k));let p=(k,M)=>i.add(D(ut(.17,.95,.17,9396546,{jitter:.04}),k,.45,M,0,wt(k,M,1)*.4,(wt(k,M,2)-.5)*.08)),S=(k,M,f,K)=>{for(let Ee of[.36,.7])i.add(Lt([k,Ee+(wt(k,Ee,1)-.5)*.06,M+.1],[f,Ee+(wt(f,Ee,2)-.5)*.06,K+.1],.055,Ee>.5?11040081:10185288,5))},O=[[-2.1,-2.55],[-.85,-2.7],[.4,-2.75],[1.65,-2.7],[2.9,-2.55],[3.95,-2.15],[6.2,-2],[7.5,-2.1],[8.8,-2.2],[10.1,-2.2]];O.forEach(([k,M],f)=>{p(k,M),f&&f!==6&&S(...O[f-1],k,M)}),[[-6.8,-2.3],[-8,-2.2],[-9.3,-2.2],[-10.6,-2.1]].forEach(([k,M],f,K)=>{p(k,M),f&&S(...K[f-1],k,M)});let I=je();for(let k=0;k<9;k++){let M=k/9*lt*2;I.add(D(Ce(.075+wt(k,5,1)*.025,.06,.07,k%2?10130332:8354438,{detail:1}),ie(M)*.29,.04,pt(M)*.29,0,M))}for(let k=0;k<5;k++){let M=k*1.257+.3;I.add(Lt([ie(M)*.24,.05,pt(M)*.24],[ie(M)*-.03,.27,pt(M)*-.03],.034,k%2?7030320:8213046))}D(I,Ln.x,0,Ln.z),n("fire",I,.25,.42,200,9),i.add(Lt([li.x-.5,.15,li.z-.12],[li.x+.42,.15,li.z-.04],.14,9068349),...[[-.505,-.12],[.425,-.04]].map(([k,M])=>D(Ce(.012,.118,.118,14728068,{detail:1}),li.x+k,.15,li.z+M)));let z=je(D(ut(1.15,.08,.42,10185288),0,.12,0),D(ut(1.15,.26,.06,11040081),0,.24,.22,.15),D(ut(1.15,.26,.06,9396546),0,.24,-.22,-.15),D(ut(.06,.3,.5,9396546),-.58,.22,0),D(ut(.06,.3,.5,9396546),.58,.22,0),D(ut(1.08,.02,.4,8376562),0,.29,0));D(z,1.45,0,-1.35,0,-.08),n("trough",z,.25,.5,260,10),n("can",D(je(Cr([[0,0],[.2,0],[.22,.38],[.13,.5],[.15,.6],[0,.6]],12175055,10)),-2.9,0,-1.35),.3,.3,120,3.5);let Y=(k,M,f)=>{let K=je();for(let Ee=0;Ee<7;Ee++){let xe=Ee/7*lt*2;K.add(D(Ce(.15,.19,.15,Ee%2?16091948:15235615,{detail:1}),ie(xe)*.12,.18,pt(xe)*.12))}K.add(Lt([0,.32,0],[.04,.46,0],.03,6064700,5)),K.scale.setScalar(f),n("pumpkin",D(K,k,0,M),.2*f,.32*f,110,3)};Y(-3.45,-1.15,1),Y(-3.85,-.8,.75),Y(4.95,.2,.9);for(let k=0;k<26;k++){let M=(wt(k,9,1)-.5)*24,f=-2+wt(k,9,2)*5;Va(M,f)<1.35||i.add(D(Ce(.09+wt(k,1,9)*.1,.07,.1,12170152,{detail:0}),M,.03,f))}for(let k=0;k<44;k++){let M=(wt(k,4,1)-.5)*24,f=-2.3+wt(k,4,2)*5.4;if(Va(M,f)<1.25)continue;let K=[16777215,16767053,16748448,12164336][k%4],Ee=.2+wt(k,4,3)*.1;i.add(Lt([M,0,f],[M,Ee,f],.012,5020222,3));for(let xe=0;xe<5;xe++)i.add(D(Ce(.05,.028,.05,K,{detail:0,jitter:0}),M+ie(xe*1.257)*.065,Ee,f+pt(xe*1.257)*.065));i.add(D(Ce(.04,.035,.04,16098851,{detail:0,jitter:0}),M,Ee+.02,f))}on(i,{mat:rd}),i.add(c),od(i),e.forEach(k=>{on(k.g,{mat:rd}),od(k.g,k)}),od(R);let U=new _s(cp([Ce(.095,.1,.095,15877947,{detail:1})],new Xt),vd.front,t.length);U.castShadow=!0,U.frustumCulled=!1,t.forEach((k,M)=>{k.tr.g.updateWorldMatrix(!0,!1);let f=k.tr.g.localToWorld(k.pos.copy(k.on));U.setMatrixAt(M,new Xt().makeTranslation(f.x,f.y,f.z))});let X=Ba([-1,0,1].map(k=>new Bs(.035,.3+(k?0:.08),3).translate(0,.15,0).rotateZ(-k*.38).translate(k*.05,0,0))),Z=new Cn({roughness:.9}),re={value:0},J={value:new Qt(0,0,0,0)};Z.onBeforeCompile=k=>{k.uniforms.wind=re,k.uniforms.poke=J,k.vertexShader=`uniform float wind; uniform vec4 poke;
${k.vertexShader}`.replace("#include <begin_vertex>",`#include <begin_vertex>
float ph = instanceMatrix[3][0] * 0.9 + instanceMatrix[3][2];
transformed.x += (sin(wind * 1.7 + ph) * 0.09 + sin(wind * 3.9 + ph * 2.0) * 0.025) * position.y * 3.0;
vec2 away = vec2(instanceMatrix[3][0], instanceMatrix[3][2]) - poke.xy; transformed.x += poke.z * exp(-dot(away, away) * 1.6) * sin(poke.w * 11.0 + ph) * position.y * 1.5;`)};let ce=[];for(let k=0;k<520;k++){let M=(wt(k,7,1)-.5)*26,f=-6.5+wt(k,7,2)*9.8;Va(M,f)>1.2&&ce.push([M,f,k])}let ne=new _s(X,Z,ce.length),se=new Xt,Ne=new Ei;ce.forEach(([k,M,f],K)=>{let Ee=.7+wt(f,7,3)*.8;se.compose(we(k,Ir(k,M),M),Ne.setFromAxisAngle(we(0,1,0),wt(f,7,4)*6),we(Ee,Ee,Ee)),ne.setMatrixAt(K,se),ne.setColorAt(K,a.set(6270527).lerp(l.set(10935388),wt(f,7,5)))}),ne.receiveShadow=!0;let Ve=[[2.9,6.3,-20,.8],[8,5.6,-20,.95],[-9,6,-21,.9],[16,6.6,-23,1],[-17,6.4,-22,1],[4,7,-25,1.3],[-5,6.9,-25,1.25],[12,5.2,-26,1.1],[-13,5.1,-26,1.15],[0,5,-27,1.1]].map(([k,M,f,K])=>{let Ee=je();return[[-1.4,0,.8],[-.4,.42,1.15],[.75,.3,.95],[1.6,-.05,.7],[.2,-.2,1]].forEach(([xe,Ze,yt])=>Ee.add(D(Ce(yt,yt*.72,yt*.7,16777215,{detail:2,jitter:.08,tint:.02}),xe,Ze,0))),on(Ee,{cast:!1}),Ee.scale.setScalar(K),Ee.userData.s=K,Ee.children.forEach(xe=>{xe.receiveShadow=!1,xe.material=md}),D(Ee,k,M,f)});return{root:je(i,ne,R,U,...e.map(k=>k.g),...Ve),wind:re,sails:R,clouds:Ve,pieces:e,apples:t,red:U,poke:J,grassMat:Z,house:w,door:_,cap:y}}var md=new Cn({color:16777215,emissive:10470616,emissiveIntensity:.55,roughness:1});function gd(i,e,t){let n=je();n.add(D(Ce(.36,.34,.47,i,{detail:2}),0,.66,-.02,-.12),D(Ce(.27,.3,.27,i),0,.72,.27));let s=zi("neck",0,.78,.26);s.add(vi([0,-.04,0],[0,.36,.14],.2,.115,i),D(Ce(.15,.155,.16,i),0,.42,.16));let r=D(fh(.55),0,.57,.17);s.add(r,D(Bn(.055,.15,4,_e.beak,{jitter:0}),0,.4,.35,lt/2+.1),D(Ce(.035,.075,.035,_e.red,{detail:1}),0,.3,.29));for(let a of[-1,1]){let l=D(je(),a*.105,.46,.255);l.userData.part="eye",l.add(hn(.042,16777215),D(hn(.028,_e.ink),a*.012,0,.02)),s.add(l)}n.add(s);for(let a of[-1,1]){let l=zi("wing",a*.33,.8,.06);l.userData.side=a,[[0,.3],[-.13,.25],[-.25,.19]].forEach(([c,d],h)=>l.add(D(Ce(.055,d,.13,h?e:i,{detail:1}),0,-.14-h*.015,c,.75))),n.add(l)}let o=zi("tail",0,.86,-.42);return[-.6,-.2,.2,.6].forEach((a,l)=>{let c=D(Ce(.07,.3-mn(a)*.1,.04,l%2?e:i,{detail:1}),ie(a)*.16,.16,-.05);c.rotation.z=-a*.7,o.add(c)}),o.rotation.x=-.5,n.add(o),n.add(vn(-.15,.4),vn(.15,.4)),n.scale.setScalar(t),n}function hv(){let i=gd(12866348,8204066,.52),e=i.children.find(n=>n.userData.part==="neck"),t=i.children.find(n=>n.userData.part==="tail");return e.add(D(fh(.85),0,.6,.17),D(Ce(.19,.2,.17,15903034),0,.12,.06),D(Ce(.05,.12,.04,_e.red,{detail:1}),0,.26,.3)),t.clear(),[[-.5,2059095],[-.22,2853484],[0,1527621],[.22,2853484],[.5,2059095]].forEach(([n,s],r)=>{let o=.62-mn(n)*.35;t.add(vi([n*.2,0,0],[n*.5,o,-.16],.085,.07,s),vi([n*.5,o,-.16],[n*.75,o+.02-r%2*.05,-.5],.07,.015,s))}),i}function ep(){let i=je();i.add(D(Ce(.3,.29,.31,16767055),0,.38,0));let e=zi("neck",0,.55,.06);e.add(D(Ce(.23,.22,.22,16769130),0,.14,.05),D(Bn(.055,.12,4,_e.beak,{jitter:0}),0,.12,.29,lt/2));for(let t of[-.11,.11]){let n=zi("eye",t,.18,.235,hn(.034,_e.ink));e.add(n)}i.add(e);for(let t of[-1,1]){let n=zi("wing",t*.27,.46,0,D(Ce(.05,.14,.11,16172087,{detail:1}),0,-.1,-.02,.4));n.userData.side=t,i.add(n)}return i.add(vn(-.1,.2),vn(.1,.2)),i.scale.setScalar(.42),i}var Wa=Object.keys(id),uv={egg:.4,chick:.385,noodle:.335,cool:.38,puff:.42,tall:.375,runner:.415,flyer:.425,big:.45,king:.45};function dv(i,e){sd({act:"idle",t:0}),nd(e);let t=Wa[i]||Wa[0],n=id[t]();return sd(null),nd(""),t==="runner"&&(n.children[0].rotation.y=0,n.children[0].position.x=0),n.scale.setScalar(uv[t]),n}var Js=class{constructor(e,{ink:t=.02,hop:n=!1,size:s=1}={}){this.root=je(),this.body=je(),this.tilt=je(this.body),this.root.add(this.tilt);let r=e.scale.x;e.scale.setScalar(1),on(e,{ink:t}),this.p={leg:[],wing:[],tail:[],eye:[],neck:[],sit:[]},this.seated=!!e.userData.seated,this.waddle=e.userData.waddle||.07;let o=this.seated?0:.5;this.hip=o;let a=D(je(),0,-o,0);for(let l of[...e.children])l.userData.part==="leg"?this.root.add(l):a.add(l);this.body.add(a),this.tilt.position.y=o,this.root.traverse(l=>{l.userData.part&&this.p[l.userData.part].push(l)}),this.scale=r*s,this.root.scale.setScalar(this.scale),this.height=new Ti().setFromObject(this.root).max.y,Object.assign(this,{hop:n||!this.p.leg.length,pos:we(),h:0,v:0,phase:Mt(),peck:0,flap:0,joy:0,blink:$(1,4),goal:null,held:!1,y:0,vy:0,want:0,shake:0,think:$(0,3),startled:0,gaze:0,wob:0,duck:0,sail:0,glide:0,tub:!1,perch:0,doze:0,asleep:!1,sl:0,crouch:0,leap:0,act:null,actAt:$(1,4)}),this.sq=new $s(210,9.5),this.roll=new $s(70,3.6),this.t={beat:$(0,6),rock:$(0,6),tail:0,flap:0,sleep:$(0,6)},this.s={joy:0,wob:0,scare:0,run:0}}go(e,t,n){!this.seated&&!this.tub&&!this.asleep&&(this.goal={x:e,z:t,speed:n})}get busy(){return!!this.goal}jump(e=2.2,t=!1){this.asleep||(this.seated?(this.wob=1,this.sq.kick(-1.6)):this.y<=0&&!this.crouch&&(this.leap=e,this.crouch=t?.001:.13))}nudge(e=1){this.roll.kick((Mt()<.5?-1:1)*1.5*e),this.sq.kick(-.6*e)}idle(e){if(!(!this.goal&&!this.held&&!this.asleep&&!this.doze&&!this.startled&&!this.want&&!this.sail&&this.y<=0&&!this.gaze&&this.joy<.5))return this.act=null,this.actAt=$(1.2,3),{yaw:0,roll:0,up:0,wing:0,hop:0,nod:0};if(!this.act&&(this.actAt-=e)<0){let a=["look","look","tilt","bop","fluff","stretch"].filter(l=>l!==this.lastAct);this.act={n:this.lastAct=Qn(a),t:0,side:Mt()<.5?-1:1}}let n={yaw:0,roll:0,up:0,wing:0,hop:0,nod:0},s=this.act;if(!s)return n;let r={look:2.6,tilt:1.9,bop:1.15,fluff:1.3,stretch:1.8}[s.n],o=(s.t+=e)/r;if(o>=1)return this.act=null,this.actAt=this.chad?$(1,3.2):$(3,8),n;if(s.n==="look")n.yaw=s.side*.6*(o<.5?bs(o*2,.3):-bs(o*2-1,.3));else if(s.n==="tilt")n.roll=s.side*.2*bs(o,.22),n.up=.03*bs(o,.22);else if(s.n==="bop"){let a=mn(ie(o*lt*2));n.hop=a*.16,n.up=(a-.45)*.1*bs(o,.15),n.wing=a*.5}else if(s.n==="fluff"){let a=ie(o*lt);n.roll=ie(o*lt*6)*.085*a,n.wing=a*.35,n.up=-.04*a}else{let a=bs(o,.3);n.up=.085*a,n.wing=a*.9,n.nod=-.16*a}return n}update(e,t){if(this.goal&&!this.held){let w=this.goal.x-this.pos.x,C=this.goal.z-this.pos.z,R=rn(w,C);R<.07?this.goal=null:(this.h=ws(this.h,Dn(w,C),7,e),this.v=zt(this.v,Tn(this.goal.speed,R*5+.15),6,e))}this.goal||(this.v=zt(this.v,0,9,e)),this.held||(this.pos.x+=ie(this.h)*this.v*e,this.pos.z+=pt(this.h)*this.v*e),this.asleep&&!this.seated&&!this.held&&(this.h=ws(this.h,this.bedH,1.6,e));let n=this.s,s=this.t,r=this.idle(e);n.joy=zt(n.joy,this.joy,5,e),n.scare=zt(n.scare,this.startled?1:0,8,e),this.sl=zt(this.sl,this.asleep?1:0,2.2,e),this.glide=zt(this.glide,this.sail?1:0,6,e),this.crouch&&(this.crouch-=e)<=0&&(this.crouch=0,this.vy=this.leap,this.sq.kick(2.1)),this.sail&&!this.held?(this.y=zt(this.y,this.sail+ie(t*2.6)*.07,1.9,e),this.vy=0):(this.y>0||this.vy>0)&&(this.vy-=9*e,this.y+=this.vy*e,this.y<=0&&(this.sq.kick(Ot(-3,this.vy*1.05)),this.y=0,this.vy=0));let o=n.run=et(this.v/.6)*(1-this.glide),a=et((this.v-1)/1.5),l=Ot(this.y>.02?.9:0,this.flap,a*.8);this.phase+=this.v*e/(this.hop?.55:.62*Ot(.6,this.scale/.4)),s.beat+=e*(2.6+n.joy*4.4),s.tail+=e*(2.6+o*7+n.joy*5),s.flap+=e*(l>.3?23:10),s.sleep+=e*1.35;let c=this.phase*lt*2,d=this.sl;this.p.leg.forEach(w=>{var R;let C=c+(w.userData.side>0?lt:0);w.visible=d<.7,w.rotation.x=w.userData.base.x+(this.held?.5+ie(t*2.4+w.userData.side)*.12:-ie(C)*(.65+a*.35)*o),w.position.y=((R=w.userData).y??(R.y=w.position.y))+Ot(0,pt(C))*.1*o}),this.peck=zt(this.peck,this.want,this.chad?9:12,e),this.flapS=zt(this.flapS||0,Ot(l,n.joy*.5,r.wing),12,e),this.p.wing.forEach(w=>{let C=w.userData.side;w.rotation.z=w.userData.base.z+C*He(this.flapS*(.75+(r.wing&&!l?.12:.6)*ie(s.flap))+.05*ie(s.beat*.9),1.45+.28*ie(t*6),this.glide)}),this.p.tail.forEach(w=>{w.rotation.z=w.userData.base.z+ie(s.tail)*(.06+n.joy*.2)*(1-d)}),this.p.neck.forEach(w=>{w.rotation.x=w.userData.base.x+this.peck*1.45+a*.35+ie(c*2)*.12*o+ie(s.beat-.9)*.03+r.nod-this.sq.x*.5+d*(this.chad?.35:.5),w.rotation.y=r.yaw+d*(this.chad?0:1.1),w.rotation.z=r.roll*.7+d*.12}),this.blink-=e,this.blink<0&&(this.blink=Mt()<.2?.32:$(1.8,5));let h=this.asleep||this.doze?.08:this.joy>.6?.25:this.blink<.13?.1:this.startled?1.2:1;this.p.eye.forEach(w=>{w.scale.y=zt(w.scale.y,h,24,e)});let m=1-o,g=(this.hop?mn(ie(c/2))*.32*o:mn(ie(c))*.05*o)+(mn(ie(s.beat))*.13*n.joy+r.hop)*m*(1-d),x=this.p.neck.length?.35:1,E=this.p.neck.length?.45:this.hop?.4:.72,y=this.roll.step(e);if(this.up=zt(this.up||0,this.gaze,5,e),this.tilt.rotation.set(this.peck*E-this.up*.42+a*.22-n.joy*.08+r.nod*.5+d*.06,r.yaw*.5*x,(this.hop?0:ie(c)*this.waddle*o)+ie(t*5)*this.shake*.05+ie(s.beat)*n.joy*.09*m+r.roll*x+y-this.glide*.16*ie(t*1.7)),this.tilt.position.y=this.hip+g-this.peck*(this.p.neck.length?.03:.06)-d*(this.p.leg.length?.27:0),this.seated){this.wob=zt(this.wob,this.joy*.45,1.3,e),n.wob=zt(n.wob,this.wob,7,e),s.rock+=e*(1.8+n.wob*2.4);let w=this.startled&&!this.held?1-.5*bs(t*.28%1,.3):d*.32;this.duck=zt(this.duck,w,6,e);let C=(.04+n.wob*.2)*(1-d*.7);this.tilt.rotation.set(ie(s.rock*.8+1)*C*.45+this.peck*.2-this.up*.12,0,ie(s.rock)*C+y),this.p.sit.forEach(R=>{var L;R.position.y=((L=R.userData).y??(L.y=R.position.y))-this.duck*.42+ie(s.beat)*.018+Ot(0,r.up)*1.2+r.hop*.8,R.rotation.set(this.peck*.95-this.up*.2+r.nod+d*.12,(ie(t*.7)*.12+r.yaw*1.2)*(1-this.peck)*(1-d),ie(s.rock-.8)*C*.8+r.roll+y*.6+d*.13)})}let _=this.sq.step(e,this.crouch?-.17:0)+ie(s.beat)*(.016+n.joy*.03)*(1-d)+ie(s.sleep)*.045*d+r.up-n.scare*.05;this.body.scale.set(1-_*.55,1+_,1-_*.55),this.perch=zt(this.perch,this.tub==="in"?.26:0,14,e),this.held||(this.root.position.set(this.pos.x,this.y+this.perch,this.pos.z),this.root.rotation.set(0,this.h,0))}},fv=[16237469,15973783,15902601],ph=4862246,ad={smile:[.02,-.12,.05,.9,0,1],laugh:[.04,-.15,.2,1,.75,1],love:[.045,-.3,.82,1,0,1],care:[.03,-.3,.3,.7,.1,1.05],wow:[.07,-.1,-.1,.4,.6,1.1],bored:[-.015,.12,.42,-.55,0,.95],sly:[-.01,.42,.45,.55,0,.95],hungry:[.03,-.4,.3,-.7,.15,1],drool:[.05,-.05,0,.25,.45,1.25],sip:[.03,0,.75,0,.12,1],yawn:[.05,-.25,.97,0,.95,1],sleepy:[.01,-.1,.62,.2,0,.95],rage:[-.035,.8,-.1,-.35,1,.55],sneak:[-.03,.75,.25,.85,.12,.6],evilgrin:[-.03,.75,.05,1,.8,.6],dizzy:[.05,-.4,.55,-.3,.35,.5]};function pv(){let i=Object.assign(document.createElement("canvas"),{width:64,height:64}),e=i.getContext("2d");e.fillStyle="#c04a36",e.fillRect(0,0,64,64),e.globalAlpha=.55,e.fillStyle="#66261f";for(let n of[4,36])e.fillRect(n,0,14,64),e.fillRect(0,n,64,14);e.globalAlpha=.8,e.fillStyle="#e8a37a";for(let n of[26,58])e.fillRect(n,0,3,64),e.fillRect(0,n,64,3);let t=new Os(i);return t.colorSpace=Un,t.wrapS=t.wrapT=ro,(n,s)=>{let r=t.clone();return r.repeat.set(n,s),new Cn({map:r,roughness:.9})}}var Ha=.27,tp=.26,np=.33,ld=.33,mh=.72,cd=we(.25,.5,0),ip=we(0,-1,0),Mn=we(),Pr=we(),hd=we(),gh=we();function ud(i,e,t,n){let{a:s,b:r,up:o,lo:a,end:l}=i;Mn.copy(t).sub(e);let c=et(Mn.length(),.06,s+r-.002);Mn.normalize();let d=et((s*s+c*c-r*r)/(2*s*c),-1,1);Pr.copy(n).addScaledVector(Mn,-n.dot(Mn)).normalize(),gh.copy(e).addScaledVector(Mn,s*d).addScaledVector(Pr,s*Ao(1-d*d)),hd.copy(e).addScaledVector(Mn,c),o.position.copy(e),o.quaternion.setFromUnitVectors(ip,Pr.copy(gh).sub(e).normalize()),a.position.copy(gh),a.quaternion.setFromUnitVectors(ip,Pr.copy(hd).sub(gh).normalize()),l.position.copy(hd)}var xd=class{constructor(e){this.stage=e;let t=e===1,n=e===3,s=.011,r=fv[e-1];this.root=je(),this.fall=je(),this.root.add(this.fall),this.torso=je(),this.head=je(),this.fall.add(this.torso);let o=pv(),a=14207398,l=4682655,c=t?l:4541274,d=(U,X)=>t?o(U,X):null,h=(U,X,Z)=>{let re=_t(U,a,{jitter:.008});if(t){let J=new Pt(U.index?U.toNonIndexed():U,d(X,Z));return J.geometry.computeVertexNormals(),J.castShadow=J.receiveShadow=!0,J.userData.keep=!0,J}return re},m=(U,X,Z,re)=>D(_t(new Ht(U,X,Z,9),re,{jitter:.008}),0,-Z/2,0),g=je();g.add(h(new Ji([[0,-.03],[.215,-.03],[.235,.1],[.225,.28],[.265,.45],[.23,.56],[.1,.62],[0,.62]].map(([U,X])=>new be(U,X)),14).scale(1,1,.86),6,3)),g.add(D(_t(new Ht(.09,.1,.14,9),r,{jitter:0}),0,.64,0));let x=(U,X,Z,re,J,ce,ne)=>{for(let se=0;se<ce;se++){let Ne=J*2/ce,Ve=_t(new Ht(U,X,Z,1,1,!0,-J+se*Ne,Ne).scale(1,1,.9),ne(se),{jitter:0,extra:{side:nn}});g.add(D(Ve,0,re,0))}};if(t){x(.25,.25,.2,.09,lt,14,()=>l),x(.268,.25,.26,.31,.78,5,()=>l),g.add(D(ut(.17,.12,.025,3827354),0,.33,.24,.05),D(ut(.17,.02,.03,15978374),0,.385,.245,.05));for(let U of[-.14,.14])g.add(Lt([U,.42,.215],[U*1.05,.6,.06],.028,3827354),Lt([U*1.05,.6,.06],[U*.7,.2,-.215],.028,3827354),D(hn(.026,16764757),U,.42,.24))}else{x(.226,.23,.12,.02,lt,12,()=>c);let U=16644851,X=15656922;x(.268,.258,.32,.32,.72,5,()=>U);for(let Z of[-1,1])g.add(Lt([Z*.16,.47,.2],[Z*.09,.64,.02],.016,X),Lt([Z*.2,.17,.155],[Z*.05,.17,-.215],.016,X),D(Ce(.09,.04,.025,U,{detail:1}),Z*.08,.17,-.235,0,0,Z*.5));n&&g.add(D(za(.085,15221039),0,.34,.235,.04)),this.skirt=zi("skirt",0,.17,0);for(let Z=0;Z<6;Z++){let re=.31666666666666665;this.skirt.add(D(_t(new Ht(.262,n?.36:.33,.44,1,2,!0,-.95+Z*re,re).scale(1,1,.92),Z%2?X:U,{jitter:0,extra:{side:nn}}),0,-.22,0))}this.skirt.add(D(ut(.2,.11,.02,X),0,-.13,.275,-.12)),g.add(this.skirt)}this.chest=on(g,{ink:s}),this.torso.add(g);let E=(U,X,Z,re,J,ce)=>([re,J,ce].forEach(ne=>{on(ne,{ink:s}),U.add(ne)}),{a:X,b:Z,up:re,lo:J,end:ce}),y=U=>{let X=je(),Z=je(),re=je(),J=t?Ha:Ha*.62;X.add(D(h(new Ht(.088,t?.08:.092,J,9),3,1.4),0,-J/2,0),D(h(new cn(.094,1),2,1),0,0,0)),t?X.add(D(_t(new Ht(.088,.088,.06,9),14854264,{jitter:0}),0,-Ha+.02,0)):X.add(m(.062,.056,Ha,r)),Z.add(hn(.058,r,.8),m(.056,.045,tp,r)),re.add(D(Ce(.062,.068,.056,r,{detail:2,jitter:.004}),0,-.02,0));for(let ce=0;ce<4;ce++)re.add(D(Ce(.018,.038,.02,r,{detail:1,jitter:0}),-.036+ce*.024,-.075,.018));return re.add(D(Ce(.02,.036,.022,r,{detail:1,jitter:0}),U*-.058,-.03,.03,0,0,U*-.6)),E(this.torso,Ha,tp,X,Z,re)},_=()=>{let U=je(m(.115,.098,np,c)),X=je(hn(.098,c,.9),m(.098,.088,ld-.05,c),D(_t(new Ht(.102,.105,.06,9),t?11127782:9143688,{jitter:.01}),0,-ld+.08,0)),Z=je();return t&&U.add(D(ut(.1,.1,.02,13998690),.01,-.24,.105,0,0,.2)),Z.add(D(Ce(.088,.07,.15,8013099,{detail:2}),0,-.035,.05),D(ut(.15,.03,.27,5122844),0,-.095,.05),D(_t(new Ht(.078,.085,.1,9),8013099),0,.02,0)),E(this.fall,np,ld,U,X,Z)};this.arms=[y(-1),y(1)],this.legs=[_(),_()],this.makeHead(t,n,r,s),this.head.traverse(U=>{U.receiveShadow=!1}),this.torso.add(this.head),this.head.position.set(0,.67,.015),this.head.scale.setScalar(1.24),this.items={};let w=(U,X,Z)=>{on(Z,{ink:.008}),Z.visible=!1,this.arms[X].end.add(Z),this.items[U]=Z},C=je(Cr([[0,0],[.1,.01],[.17,.08],[.195,.16],[.17,.16],[.14,.09]],9264184,10,{extra:{side:nn}}),D(Ce(.165,.07,.165,16238145,{detail:2}),0,.125,0));for(let U=0;U<12;U++)C.add(D(Ce(.02,.02,.02,16768890,{detail:0}),(wt(U,1,8)-.5)*.22,.185,(wt(U,2,8)-.5)*.22));w("bowl",0,D(C,.05,-.07,.07));let R=je(_t(new Ht(.12,.14,.24,10),5223656),vi([0,-.06,.12],[0,.15,.36],.036,.026,5223656),D(_t(new Ht(.065,.03,.05,8),3839176),0,.17,.38,.85));R.add(D(_t(new ii(.1,.016,5,10,lt),3839176,{jitter:0}),0,.11,0,0,lt/2)),w("can",1,D(R,0,-.2,.02));let L=je();for(let U=0;U<6;U++)L.add(D(Ce(.032,.032,.032,U%2?15963027:15235192,{detail:1}),ie(U*1.1)*.03,-.05-U*.042,.02));w("worm",1,L),w("spoon",1,D(je(Lt([0,-.12,0],[0,.3,0],.018,11039039),D(Ce(.062,.088,.03,12421200,{detail:1}),0,.36,0)),0,0,.03,0,0,-2.6)),w("cup",1,D(je(_t(new Ht(.065,.055,.14,10),15227466,{jitter:.004}),D(_t(new Ht(.055,.055,.01,10),12577019,{jitter:0}),0,.068,0)),0,.02,.075));let b=je(D(ut(.2,.28,.03,13124666),-.1,0,0,0,.3),D(ut(.2,.28,.03,13124666),.1,0,0,0,-.3),D(ut(.18,.25,.03,16775400),-.095,0,.018,0,.3),D(ut(.18,.25,.03,16775400),.095,0,.018,0,-.3));b.add(D(Ce(.045,.04,.012,16777215,{detail:1}),.1,0,-.022,0,-.3),D(Ce(.025,.025,.012,16777215,{detail:1}),.128,.05,-.028),D(Ce(.012,.016,.01,16767053,{detail:0}),.15,.048,-.034)),w("book",0,D(b,.12,.03,.05,-.35,lt));let p=je(Lt([0,-.08,0],[0,.2,0],.022,3486268),D(_t(new Ht(.19,.155,.065,14),4933973,{jitter:0}),0,.38,0,lt/2),D(_t(new Ht(.155,.155,.012,14),7697023,{jitter:0}),0,.38,.032,lt/2));w("pan",0,D(p,0,0,.02));let S=new Zi([[-.035,0],[.045,0],[.045,.22],[-.028,.34]].map(([U,X])=>new be(U,X)));w("knife",1,D(je(Lt([0,-.07,0],[0,.09,0],.022,3877434),D(_t(new ys(S,{depth:.016,bevelEnabled:!1}),15134452,{jitter:0}),0,.09,-.008)),0,0,.02)),w("key",1,D(je(D(_t(new ii(.05,.015,5,12),_e.gold,{jitter:0}),0,-.13,0),Lt([0,-.18,0],[0,-.32,0],.014,_e.gold),D(ut(.05,.03,.014,_e.gold),.025,-.3,0)),0,0,.03));let O=je(Lt([-.022,0,.02],[-.022,0,.66],.021,5659499),Lt([.022,0,.02],[.022,0,.66],.021,5659499),D(ut(.075,.075,.2,9067060),0,-.012,.02),D(ut(.065,.045,.2,11039039),0,-.035,.3),vi([0,-.01,-.06],[0,-.075,-.28],.034,.052,9067060),D(ut(.09,.02,.03,15978374),0,0,.5));on(O,{ink:.008}),O.visible=!1,O.scale.setScalar(1.2),D(O,.13,.5,.2),this.torso.add(O),this.items.gun=O,this.aimUp=.6,this.kick=0,this.left=!1;let I=12088122,z=je(D(_t(new Ht(.175,.175,.085,14),I,{jitter:0}),-.12,0,0,lt/2),D(_t(new Ht(.13,.13,.085,12),I,{jitter:0}),.09,0,0,lt/2),D(_t(new Ht(.16,.16,.01,14),15117154,{jitter:0}),-.12,0,.042,lt/2),D(_t(new Ht(.115,.115,.01,12),15117154,{jitter:0}),.09,0,.042,lt/2),D(_t(new Ht(.05,.05,.012,10),4860958,{jitter:0}),0,0,.044,lt/2),D(ut(.42,.042,.03,6043686),.38,0,.04),D(ut(.12,.07,.03,I),.63,0,.03),D(ut(.03,.09,.02,4860958),-.18,0,.05));on(z,{ink:.008}),D(z,0,.24,.32,0,-.12,.33),z.visible=!1,this.torso.add(z),this.items.guitar=z;let Y=je(vi([0,0,-.08],[0,0,.72],.014,.009,8213046));on(Y,{ink:.005}),this.marsh=new Pt(new Ht(.055,.055,.09,10).rotateX(lt/2),new Cn({color:16777215})),this.marsh.position.z=.71,Y.add(this.marsh),D(Y,.15,.2,.38,-.12),Y.visible=!1,this.torso.add(Y),this.items.stick=Y,this.root.traverse(U=>{U.isMesh&&(U.frustumCulled=!1)}),Object.assign(this,{pos:we(),h:0,v:0,phase:0,goal:null,act:"idle",at:0,face:"smile",f:[...ad.smile],look:null,talk:0,blink:2,down:0,wild:0}),this.cur={hip:mh,lean:0,twist:0,roll:0,hx:0,hy:0,hz:0,L:we(-.34,0,.06),R:we(.34,0,.06),gx:0,gz:0,kneel:0,sit:0}}makeHead(e,t,n,s){let r=this.head,o=je(),a=je(),l=new cn(1,5),c=l.attributes.position;for(let p=0;p<c.count;p++){let S=c.getX(p),O=c.getY(p),I=c.getZ(p),z=O<0?1+O*.2:1;c.setXYZ(p,S*.272*z,.29+O*(O<0?.285:.3),I*.262*z)}let d=new Pt(l,new Cn({color:n}));l.computeVertexNormals();let h=new cn(1,5).attributes.position;for(let p=0;p<c.count;p++){let S=we(h.getX(p)/.272,h.getY(p)/.29,h.getZ(p)/.262).normalize();l.attributes.normal.setXYZ(p,S.x,S.y,S.z)}o.add(d),this.surface=(p,S)=>m(p,S);let m=(p,S)=>{let O=(S-.29)/(S<.29?.285:.3),I=O<0?1+O*.2:1;return Ao(Ot(.02,1-O*O-(p/(.272*I))**2))*.262*I};for(let p of[-1,1])o.add(D(Ce(.04,.072,.052,n,{detail:2,jitter:.003}),p*.278,.28,0,0,0,p*-.15),D(Ce(.02,.042,.02,14916216,{detail:1,jitter:0}),p*.292,.28,.025));o.add(D(Ce(.285,.21,.275,ph,{detail:2,jitter:.015}),0,.42,-.035),D(Ce(.268,.25,.17,ph,{detail:2,jitter:.015}),0,.31,-.13));let g=(p,S,O,I)=>{let z=Bn(I,O,4,new it(ph).offsetHSL(0,0,(wt(O,I,S.x)-.4)*.06).getHex(),{jitter:.006});z.position.copy(S).addScaledVector(p,O*.3),z.quaternion.setFromUnitVectors(we(0,1,0),p),o.add(z)},x=e?[]:t?[[.5,.2,9,.3,1.5],[.56,.11,6,.36,2.2],[.42,.255,11,.24,.8]]:[[.51,.19,9,.17,-.15],[.58,.1,6,.2,.12],[.42,.255,11,.14,-.7]],E=t?.25:.75,y=t?.085:.08;x.forEach(([p,S,O,I,z],Y)=>{for(let U=0;U<O;U++){let X=U/O*lt*2+Y*.4;Y===2&&pt(X)>.45||g(we(ie(X)+E+(wt(U,Y,1)-.5)*.7,z+(wt(U,Y,2)-.5)*.4,pt(X)+(wt(U,Y,3)-.5)*.5).normalize(),we(ie(X)*S,p,pt(X)*S-.03),I*(.8+wt(U,Y,4)*.5),y)}});for(let p=0;p<7;p++){let S=-.2+p*.066,O=p<3?-.5:.35;g(we(O+(wt(p,6,1)-.5)*.5,t?-.35:-1,t?.75:.3).normalize(),we(S,.5,Ao(Ot(.01,.07-S*S))-.02),.15+wt(p,6,2)*.05,e?.05:.062)}a.add(D(Ce(.036,.042,.05,new it(n).offsetHSL(0,.03,-.045).getHex(),{detail:2,jitter:0}),0,.215,m(0,.215)+.02));for(let p of[-.165,.165])a.add(D(Ce(.042,.027,.012,t?14243135:16095878,{detail:2,jitter:0}),p,.17,m(p,.17)-.002,0,p*3));let _=.108,w=.29,C=m(_,w),R=2958119;for(let p of[-1,1]){let S=new Pt(new ii(.098,.0115,8,26),new Cn({color:R}));a.add(D(S,p*_,w,C+.052,0,p*.12),Lt([p*(_+.095),w+.02,C+.03],[p*.283,w+.03,.02],.0095,R,5))}if(a.add(Lt([-.018,w+.02,C+.062],[.018,w+.02,C+.062],.0105,R,5)),e){let S=je(),O=_t(new Ht(.47,.49,.03,20,1),15779685,{jitter:.03,tint:.14});S.add(O,D(_t(new Ht(.2,.268,.21,12),15779685,{tint:.12}),0,.11,0),D(Ce(.2,.045,.2,15779685,{detail:1}),0,.21,0),D(_t(new Ht(.262,.274,.055,14),11551535,{jitter:0}),0,.045,0));for(let I=0;I<22;I++){let z=I/22*lt*2;S.add(D(Bn(.012,.09,3,16768916,{jitter:0}),ie(z)*.485,0,pt(z)*.485,lt/2,0,-z+(wt(I,1,1)-.5)))}o.add(D(S,0,.475,-.03,-.13,0,.05));for(let I=0;I<9;I++){let z=lt*.62+I/8*lt*.76;g(we(ie(z)*.5,-.8,pt(z)*.4).normalize(),we(ie(z)*.25,.32,pt(z)*.24-.03),.13,.05)}}on(o,{ink:s*.7}),on(a),r.add(o,a),this.eyes=[-1,1].map(p=>{let S=D(je(),p*_,w,C-.012);S.rotation.y=p*.2,S.scale.z=.62;let O=hn(.079,t?16773356:16777215,.3);if(S.add(O),t)for(let X=0;X<7;X++){let Z=X*.9+p,re=(J,ce)=>{let ne=pt(ce)*J,se=ie(ce)*J;return[ne,se,Ao(Ot(0,.0063-ne*ne-se*se))]};S.add(Lt(re(.074,Z),re(.056,Z+.12),.0028,14169644,4),Lt(re(.056,Z+.12),re(.042,Z-.05),.002,14169644,4))}let I=je(D(hn(.04,7028518,.3),0,0,0),D(hn(.029,1905174,.2),0,0,.022),D(new Pt(new Fi(.0125,10,8),new En({color:16777215})),.016,.02,.043));S.add(I);let z=new Cn({color:new it(n).offsetHSL(0,0,-.03),side:nn,roughness:.8}),Y=new Pt(new Fi(.0865,18,10,0,lt*2,0,lt/2),z),U=new Pt(Y.geometry,z);return S.add(Y,U),r.add(S),{e:S,pupil:I,lid:Y,low:U}}),this.brows=[-1,1].map(p=>{let S=D(je(Ce(.075,t?.024:.018,.02,ph,{detail:2,jitter:.003})),p*.112,.42,m(.112,.4)+.045);return on(S),r.add(S),S});let L=14,b=p=>{let S=new yn;S.setAttribute("position",new wn(new Float32Array((L+1)*2*3),3));let O=[];for(let z=0;z<L;z++)O.push(z*2,z*2+1,z*2+2,z*2+1,z*2+3,z*2+2);S.setIndex(O);let I=new Pt(S,new En({color:p,side:nn}));return r.add(I),I};this.mouth={N:L,inside:b(5903894),tongue:b(14704730),teeth:b(16777215),lipT:b(8138792),lipB:b(8138792)}}setMouth(e,t,n=1){let{N:s,inside:r,tongue:o,teeth:a,lipT:l,lipB:c}=this.mouth,d=.118,h=(.108+Ot(0,e)*.02-t*.012)*n,m=(g,x,E,y,_,w)=>{let C=g.geometry.attributes.position;C.setXYZ(x*2,E,y,this.surface(E,y)+w),C.setXYZ(x*2+1,E,_,this.surface(E,_)+w),C.needsUpdate=!0};for(let g=0;g<=s;g++){let x=g/s*2-1,E=x*h,y=1-x*x,_=e*.042*(x*x-.5),w=d+_+t*.018*y,C=d+_-t*.12*Ao(Ot(0,y)),R=.0085*(1-x*x*.5);m(r,g,E,w,C,.007),m(o,g,E,He(w,C,.62+x*x*.3),C,t>.3?.009:-.05),m(a,g,E,w,He(w,C,et(t*1.2)*.3),t>.18?.0105:-.05),m(l,g,E,w+R,w-R,.012),m(c,g,E,C+R,C-R,t>.05?.012:.0115)}}go(e,t,n){this.goal={x:e,z:t,speed:n}}get busy(){return!!this.goal}do(e,t){this.act=e,this.at=0,t&&(this.face=t)}hold(...e){Object.entries(this.items).forEach(([t,n])=>{n.visible=e.includes(t)})}world(e,t,n){return this.torso.localToWorld(we(e,t,n))}update(e,t){if(this.at+=e,this.goal){let b=this.goal.x-this.pos.x,p=this.goal.z-this.pos.z,S=rn(b,p);S<.07?this.goal=null:(this.h=ws(this.h,Dn(b,p),7,e),this.v=zt(this.v,Tn(this.goal.speed,S*4+.15),7,e))}this.goal||(this.v=zt(this.v,0,11,e)),this.pos.x+=ie(this.h)*this.v*e,this.pos.z+=pt(this.h)*this.v*e,this.root.position.set(this.pos.x,0,this.pos.z),this.root.rotation.y=this.h;let n=this.at,s=et(this.v/.5),r=et((this.v-1.1)/1),o=.17+this.v*.085,a=this.act==="sneak";this.phase+=this.v*e/(o*4);let l=this.phase*lt*2,c=ie(l),d=ie(t*2)*.006,h={hip:mh-.015+d,lean:.03+s*.04+r*.24,twist:c*.12*s,roll:0,hx:0,hy:0,hz:0,sit:0,L:we(-.33-s*.01,0+s*.06+r*.16,.07-c*(.17+r*.15)*s),R:we(.33+s*.01,0+s*.06+r*.16,.07+c*(.17+r*.15)*s),kneel:0,rate:11},m=()=>h.L.set(-.2,.2,.33),g=ie(t*3),x=null;switch(this.act){case"bowl":m();break;case"scatter":{m();let b=n%1.25/1.25;if(h.lean=.12,h.hx=-.05,b<.35)h.R.set(-.04,.36,.36);else{let p=Yn((b-.35)/.35);h.R.set(He(-.04,.5,p),He(.42,.14,p),He(.42,.42,p)),h.twist=He(.25,-.35,p)}h.rate=14;break}case"pour":h.R.set(.22,.26,.46),h.L.set(-.3,.1,.2),h.lean=.2,h.roll=-.06,h.hx=.15;break;case"offer":h.hip=.52,h.kneel=.7,h.lean=.28,h.R.set(.1,.24,.5+g*.015),h.L.set(-.24,.02,.26);break;case"lift":{let b=1-Yn(n/.9-.45);h.hip=He(mh,.6,b),h.lean=.72*b,h.hx=-.25*b,h.L.set(-.2,.12,.36),h.R.set(.2,.1,.38);break}case"cuddle":{let b=n*.62%1,p=et(b/.7),S=b>.7?ie((b-.7)/.3*lt):0;h.L.set(.06,.03,.4),h.R.set(.22+S*.05,He(.62,.3,b>.7?1-(b-.7)/.3:p),.5+S*.05),h.roll=ie(n*1.3)*.05,h.hz=-.14+ie(n*1.3)*.05,h.hx=.2,h.lean=-.07;break}case"strum":{let b=n*7;h.sit=1,h.lean=.05,h.L.set(-.12+ie(b)*.02,.2+ie(b)*.075,.43),h.R.set(.4-fd(n/1.7)%3*.05,.42-fd(n/1.7)%3*.02,.35),h.roll=ie(n*1.75)*.05,h.hz=ie(n*1.75)*.13,h.hx=.08;break}case"roast":h.sit=1,h.lean=.12,h.R.set(.15,.2,.36),h.L.set(-.22,.08,.3),h.roll=g*.012,h.hx=.1;break;case"munch":{let b=et(n/.6);h.sit=1,h.R.set(He(.2,.05,b),He(.3,.7,b)+Ot(0,ie(n*5))*.015,.33),h.L.set(-.24,.06,.28),h.hz=g*.04,h.lean=0;break}case"toss":{let b=Yn((n-.45)/.25);h.sit=1,h.R.set(He(.42,.3,b),He(.6,.5,b),He(-.05,.48,b)),h.L.set(-.24,.06,.28),h.lean=.12*b,h.rate=16;break}case"yawn":{let b=bs(n/2.4,.3);h.L.set(-.34-b*.12,He(.05,.98,b),.06),h.R.set(He(.33,.1,b),He(.05,.62,b),He(.08,.34,b)),h.lean=-.1*b,h.hx=-.22*b,h.hz=.08*b,h.rate=7;break}case"wave":h.R.set(.44+ie(n*9)*.08,.92,.12),h.hz=.1;break;case"rub":h.L.set(-.06+pt(n*4)*.07,.14+ie(n*4)*.05,.29),h.R.set(.35,.06,.15),h.lean=.13,h.hx=.25,h.roll=g*.02;break;case"drink":{let b=Yn(n/.7)*(n>2.6?1-Yn((n-2.6)/.6):1);h.R.set(He(.3,.05,b),He(.18,.72,b),He(.3,.33,b)),h.hx=-.28*b,h.lean=-.05*b;break}case"read":{h.L.set(-.12,.36,.36),h.R.set(.16,.34,.34);let b=ie(n*1.3)>.1;h.hx=b?.02:.32,this.face=b?"sly":"drool";break}case"hide":h.L.set(-.16,.14,-.26),h.R.set(.18,.16,-.24),h.lean=-.06,h.hy=.5,h.hx=-.15,h.roll=ie(n*3)*.04;break;case"stir":h.R.set(.3,.36+ie(n*3)*.02,.3),h.L.set(-.02+pt(n*4)*.05,.14+ie(n*4)*.04,.28),h.hz=g*.05;break;case"chase":h.L.set(-.46,.8+c*.05,-.08),h.R.set(.46,.3-c*.06,.36),h.lean=.3,h.hx=-.22;break;case"sneak":h.hip=.6+mn(c)*.03,h.L.set(-.42,.66,-.02),h.R.set(.3,.26,.42),h.lean=.4,h.hx=-.3,h.roll=c*.08;break;case"shout":h.L.set(-.44,.88+ie(n*16)*.05,.1),h.R.set(.46,.66+ie(n*16+1)*.05,.24),h.lean=.12,h.hx=-.1+ie(n*20)*.02;break;case"aim":{let b=this.aimUp,p=this.kick*.09;h.lean=-.04-this.kick*.12,h.twist=0,h.R.set(.14,.42,.24-p),h.L.set(.08,.47+ie(b)*.27,.22+pt(b)*.27-p),h.hz=.16,h.rate=16;break}case"stoop":h.hip=.46,h.kneel=.8,h.lean=.55,h.R.set(.24,-.12,.36),h.L.set(-.24,.05,.28),h.rate=14;break;case"throw":{let b=Yn((n-.16)/.16),p=this.left?h.L:h.R,S=this.left?h.R:h.L,O=this.left?-1:1;p.set(O*He(.42,.2,b),He(.86,.72,b),He(-.24,.42,b)),S.set(O*-.34,He(.6,.2,b),He(.34,.05,b)),h.twist=O*He(-.45,.4,b),h.lean=He(-.16,.24,b),h.rate=20;break}case"gaze":h.L.set(-.3,.02,.08),h.R.set(.13,.86,.3),h.lean=-.1,h.hx=-.12;break;case"down":h.L.set(-.46,.7,.16),h.R.set(.46,.66,.18),h.hx=-.5+ie(n*3)*.06;break;case"dance":{let b=n*5.2;h.hip=mh-.05-mn(ie(b))*.05,h.roll=ie(b)*.14,h.twist=ie(b/2)*.35,h.L.set(-.4,.62+ie(b)*.25,.16),h.R.set(.4,.62-ie(b)*.25,.16),h.hz=-ie(b)*.16;break}case"key":h.R.set(.32+ie(n*6)*.03,.62,.32),h.L.set(-.3,.12,.14),h.hz=.12,h.roll=g*.03;break;default:h.hz=ie(t*.7)*.03,this.items.spoon.visible&&(h.R.set(.35,.06,.15),h.L.set(-.05,.13,.29)),this.items.pan.visible&&(h.L.set(-.36,.3,.26),h.R.set(.36,.24,.3))}let E=this.cur,y=h.rate;h.sit&&(h.hip=.37+d);for(let b of["sit","hip","lean","twist","roll","hx","hy","hz","kneel"])E[b]=zt(E[b],h[b],y,e);if(E.L.lerp(h.L,1-Math.exp(-y*e)),E.R.lerp(h.R,1-Math.exp(-y*e)),this.look){Mn.copy(this.look);let b=Mn.x-this.pos.x,p=Mn.z-this.pos.z,S=Dn(ie(Dn(b,p)-this.h),pt(Dn(b,p)-this.h)),O=Dn(1.4-Mn.y,Ot(.35,rn(b,p)));E.gx=zt(E.gx,et(S,-1.2,1.2),6,e),E.gz=zt(E.gz,et(O,this.act==="gaze"||this.act==="aim"?-.95:-.4,.45),6,e)}else E.gx=zt(E.gx,ie(t*.43)*.35,2,e),E.gz=zt(E.gz,.05,2,e);let _=mn(pt(l))*(.02+r*.05)*s;this.torso.position.set(0,E.hip-.02+_-s*.015,0),this.torso.rotation.set(E.lean,E.twist,E.roll),this.head.rotation.set(E.hx-E.lean*.7+E.gz*.4,E.hy+E.gx*.5-E.twist-et(Dn(ie(this.h),pt(this.h)),-1,1)*.32,E.hz-E.roll*.5),ud(this.arms[0],Mn.clone().copy(cd).setX(-cd.x),E.L,we(-.75,-.6,-.5)),ud(this.arms[1],cd,E.R,we(.75,-.6,-.5)),this.arms.forEach((b,p)=>{let S=this.act==="pour"?.75:0;b.end.rotation.set(-E.lean+(p?S:0)+(this.act==="drink"&&p?-E.hx*-3.2:0),p?-.1:.1,this.act==="chase"||this.act==="shout"||this.act==="sneak"?p?-.25:.35:0)}),this.kick=zt(this.kick,0,7,e),this.items.gun.rotation.x=-this.aimUp-this.kick*.25,this.items.gun.position.z=.2-this.kick*.1,this.legs.forEach((b,p)=>{let S=p?1:-1,O=((this.phase+(p?.5:0))%1+1)%1,I=He(.6,.38,r),z,Y=0,U=0;if(O<I)z=He(o,-o,O/I);else{let Z=(O-I)/(1-I);z=He(-o,o,Yn(Z)),Y=ie(Z*lt)*(.09+r*.2+(a?.12:0)),U=ie(Z*lt)*(.5+r*.7)*(Z<.6?1:.2)}z*=s,Y*=s,E.kneel>.02&&(z=He(z,p?.2:-.3,E.kneel),Y=He(Y,p?0:.03,E.kneel),U=p?U:He(U,1.2,E.kneel)),this.act==="dance"&&(Y=Ot(0,ie(n*5.2+(p?lt:0)))*.12),E.sit>.02&&(z=He(z,.4,E.sit),Y=He(Y,0,E.sit));let X=we(S*.115,E.hip-.02+_,0);ud(b,X,we(S*(.13+(this.act==="dance"?.05:0)),.12+Y,z),we(S*(.12+E.sit*.2),E.sit*1.2,1)),b.end.rotation.x=U}),this.torso.position.y+=0,this.skirt&&(this.skirt.rotation.x=zt(this.skirt.rotation.x,-E.lean*.7-s*.12-r*.2+ie(l*2)*.06*s,9,e)),this.fall.rotation.x=this.down*1.42,this.fall.position.set(0,this.down*.12,this.down*-.55);let w=ad[this.face]||ad.smile;this.talk=Ot(0,this.talk-e),this.f=this.f.map((b,p)=>zt(b,w[p],9,e)),this.blink-=e,this.blink<0&&(this.blink=$(2,5));let C=this.blink<.14&&this.face!=="rage"?1:et(this.f[2]+ie(t*.9)*.02,-.15,1);this.eyes.forEach(({pupil:b,lid:p,low:S},O)=>{let I=this.face==="rage"?ie(t*31+O)*.003:0,z=this.face==="dizzy";b.position.set(et(E.gx*.045+(O?-.006:.006),-.034,.034)+I+(z?pt(t*9+O*2)*.025:0),et(-E.gz*.035,-.028,.028)+(z?ie(t*9+O*2)*.025:0),.081-.037*this.f[5]),b.scale.setScalar(this.f[5]),p.rotation.x=He(-.75,1.15,C),S.rotation.x=lt+He(.9,.35,Ot(0,C))+(this.f[3]>.5?-.22:0),p.visible=C>-.1}),this.brows.forEach((b,p)=>{let S=p?1:-1;b.position.y=.412+this.f[0],b.position.x=S*(.112-Ot(0,this.f[1])*.014),b.rotation.z=S*this.f[1]*.75,b.rotation.y=S*.3});let R=this.talk?mn(ie(t*13))*.45:0,L=this.face==="rage"?ie(t*17)*.08:0;this.setMouth(this.f[3],et(Ot(this.f[4]+L,R),0,1.1),this.act==="drink"?.55:1)}},_d=class{constructor(e,t){this.k={};let n=new Zi;n.moveTo(0,-.5),n.bezierCurveTo(-.9,.05,-.5,.65,0,.25),n.bezierCurveTo(.5,.65,.9,.05,0,-.5);let s={grain:new cn(.028,0),drop:new cn(.024,0).scale(1,1.7,1),dust:new cn(.1,1),feather:new cn(.06,0).scale(.45,1.3,.14),heart:new ys(n,{depth:.18,bevelEnabled:!1}).scale(.13,.13,.13),star:za(.075,16777215).geometry,fly:new cn(.022,0),snow:new cn(.07,0),leaf:new cn(.06,0).scale(1,.25,.6),spark:new cn(.018,0),marsh:new cn(.05,1),note:Ba([new Fi(.05,8,6).scale(1.2,.85,.6).toNonIndexed(),new mi(.018,.2,.018).translate(.05,.1,0).toNonIndexed(),new mi(.08,.04,.018).rotateZ(-.5).translate(.085,.18,0).toNonIndexed()]),zed:Ba([[0,.5,.9,0],[0,0,1.15,.86],[0,-.5,.9,0]].map(([r,o,a,l])=>new mi(a,.2,.12).rotateZ(l).translate(r,o,0))).scale(.13,.13,.13)};for(let[r,o,a,l]of t){let c=new _s(s[r],new(l?En:Cn)({color:a,transparent:r==="dust",opacity:r==="dust"?.55:1,depthWrite:r!=="dust"}),o);r==="dust"&&ts(c.material),c.frustumCulled=!1,c.count=0,c.castShadow=r==="grain",e.add(c),this.k[r]={m:c,n:o,list:[]}}this.o=new Fn}add(e,t,n,s,r,o,a,l,c={}){let d=this.k[e];d.list.length>=d.n&&d.list.shift(),d.list.push({x:t,y:n,z:s,vx:r,vy:o,vz:a,life:l,age:0,g:9,size:1,spin:$(-5,5),r:$(0,6),...c})}update(e){for(let{m:t,list:n}of Object.values(this.k)){for(let s=n.length-1;s>=0;s--){let r=n[s];if(r.age+=e,r.age>r.life||r.gone){n.splice(s,1);continue}if(r.vy-=r.g*e,r.drag){let o=Math.exp(-r.drag*e);r.vx*=o,r.vy*=o,r.vz*=o}r.x+=r.vx*e+(r.sway?ie(r.age*5+r.r)*r.sway*e:0),r.y+=r.vy*e,r.z+=r.vz*e,r.r+=r.spin*e,r.y<.03&&r.g>0&&(r.y=.03,r.vx*=.3,r.vz*=.3,r.vy=r.vy<-1?-r.vy*.25:0,r.spin=0,r.landed=!0,r.splash&&(r.gone=!0))}t.count=n.length,n.forEach((s,r)=>{let o=Tn(1,s.age*7)*Tn(1,(s.life-s.age)*4),a=s.size*(s.grow?1+s.age*s.grow:1)*Ot(.01,o);this.o.position.set(s.x,s.y,s.z),this.o.rotation.set(s.flat?0:s.r,s.flat?ie(s.r)*.4:s.r*.7,s.flat?ie(s.r*.7)*.25:0),this.o.scale.setScalar(a),this.o.updateMatrix(),t.setMatrixAt(r,this.o.matrix)}),t.instanceMatrix.needsUpdate=!0}}},sp={alt:-14,top:330274,mid:923712,low:1978984,sun:10336501,power:1.05,sky:5599416,earth:2634586,fill:.95,fog:1582671,front:.85},rp=[{alt:38,top:4169702,mid:10214648,low:15661294,sun:16773846,power:3.3,sky:13626111,earth:15912858,fill:1.6,fog:13626101,front:.95},{alt:62,top:2064344,mid:7128310,low:14086911,sun:16777215,power:3.6,sky:12904191,earth:15388832,fill:1.6,fog:12904698,front:.9}],yd={am:[sp,{alt:-9,top:1189978,mid:3107482,low:8368312,sun:10141928,power:.6,sky:8037580,earth:4479084,fill:1.15,fog:4484240,front:.95},{alt:-3.5,top:3824796,mid:15769780,low:7375036,sun:16762048,power:.7,sky:12891356,earth:9206936,fill:1.4,fog:11052232,front:1},{alt:2,top:6065872,mid:16762032,low:12101844,sun:16757896,power:2.5,sky:15256792,earth:14198920,fill:1.4,fog:14467276,front:.85},{alt:12,top:5943526,mid:12577006,low:16774364,sun:16771520,power:3,sky:14217460,earth:14996640,fill:1.55,fog:14479596,front:.85},...rp],pm:[{...sp,alt:-17},{alt:-13,top:594752,mid:1321584,low:2770576,sun:9480436,power:.9,sky:4481224,earth:2108514,fill:1,fog:1847412,front:.88},{alt:-10,top:1056874,mid:2312364,low:5273812,sun:9348344,power:.75,sky:4219108,earth:2635400,fill:1.12,fog:2771104,front:.9},{alt:-7,top:2434684,mid:5588660,low:10513092,sun:11049720,power:.65,sky:7100644,earth:4469914,fill:1.22,fog:5589156,front:.95},{alt:-4.5,top:3484030,mid:9191580,low:15492228,sun:15243968,power:.6,sky:11032792,earth:7616652,fill:1.32,fog:8670872,front:1.02},{alt:-2,top:4145296,mid:12082312,low:16745030,sun:16751226,power:.8,sky:14190768,earth:10769512,fill:1.4,fog:12087434,front:1.1},{alt:0,top:3955364,mid:14715516,low:16749112,sun:16744512,power:2.2,sky:13674680,earth:12615772,fill:1.45,fog:14719604,front:1.15},{alt:7,top:4885196,mid:15255452,low:16761962,sun:16758882,power:3,sky:14865612,earth:15247464,fill:1.45,fog:15517846,front:1.15},{alt:18,top:4889310,mid:11853036,low:16770736,sun:16768934,power:3.3,sky:14215410,earth:15779976,fill:1.55,fog:14542556,front:1.1},...rp]};for(let i of new Set([...yd.am,...yd.pm]))for(let e of["top","mid","low","sun","sky","earth","fog"])i[e]=new it(i[e]);var mv={hungry:[new it(16761994),.14],evil:[new it(13123676),.26]},Ga={alt:45,track:.35,south:!0,moon:.4,cloud:.2,rain:0,snow:0,fog:0,storm:!1,wind:.2},dd="2b1e18 4a2f22 70452c 9c6338 c98b4a e8b96a f7dc9c fbe9c2 f9cfa5 eaa87a c9785a a8705c d6a090 fffdf4 efe2ca cdbfae 9a8f8c 63606e 3a3844 f0503f b92f2e 7d1f2a ff8a6b f58b2c ffc23c ffe680 1f4a2c 24604a 2f7d5e 5aa98a 5c7528 879c2e 5a4a5e 2f6b35 10173d 1d2b63 36509a 6c86c9 8795ad 17323a 265048 3d6b5a 4a9140 6fb544 9ccf55 c6e578 1f4f80 3a7ab8 5cb0dc 93d6f2 d0f0fb 2e2350 533a7a 8a4f8c c0567a e97f72 ffb073 f59ab0".split(" ").map(i=>new it().setHex(parseInt(i,16),gr));function gv(i){let e=new Xn(4,4,{type:oi,minFilter:sn,magFilter:sn,depthTexture:new Ai(4,4)}),t={map:{value:e.texture},depth:{value:e.depthTexture},res:{value:new be},near:{value:.5},far:{value:90},cut:{value:0},pal:{value:dd}},n=new Pt(new xi(2,2),new si({uniforms:t,depthTest:!1,depthWrite:!1,toneMapped:!1,vertexShader:"void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`uniform sampler2D map, depth; uniform vec2 res; uniform float near, far, cut; uniform vec3 pal[${dd.length}];
float dist(ivec2 p){ float z = texelFetch(depth, p, 0).r * 2.0 - 1.0; return 2.0 * near * far / (far + near - z * (far - near)); }
void main(){ ivec2 p = ivec2(gl_FragCoord.xy), top = ivec2(res) - 1; vec4 c = texelFetch(map, p, 0); bool me = c.a < 0.75; float d = dist(p); bool line = false;
  for (int i = 0; i < 4; i++) { ivec2 q = clamp(p + (i == 0 ? ivec2(1,0) : i == 1 ? ivec2(-1,0) : i == 2 ? ivec2(0,1) : ivec2(0,-1)), ivec2(0), top); float step1 = d - dist(q); if (texelFetch(map, q, 0).a < 0.75 && step1 > (me ? 0.3 : 0.0) && !(me && dist(clamp(2 * p - q, ivec2(0), top)) - d > step1 * 0.5)) line = true; } // an even slope (a roof seen from the side) is no edge
  if (line) { gl_FragColor = vec4(pal[0], 1.0); return; }
  if (cut > 0.5 && !me) { gl_FragColor = vec4(0.0); return; }
  vec3 s = clamp(c.rgb, 0.0, 1.0); s = mix(s * 12.92, 1.055 * pow(s, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, s));
  s = clamp(mix(vec3(dot(s, vec3(0.3, 0.59, 0.11))), s, 1.12), 0.0, 1.0);
  int bx = p.x & 1, by = p.y & 1; float b = float((bx ^ by) * 2 + by) / 3.0 - 0.5; if (!me) s += b * 0.045;
  float best = 9.0; vec3 o = s; for (int i = 0; i < ${dd.length}; i++) { vec3 e = s - pal[i]; float k = dot(e * e, vec3(0.9, 1.4, 0.7)); if (k < best) { best = k; o = pal[i]; } }
  gl_FragColor = vec4(o, 1.0); }`}));n.frustumCulled=!1;let s=new xr,r=new Gs;return s.add(n),{u:t,size(o,a){e.setSize(o,a),t.res.value.set(o,a)},render(o,a){i.setClearColor(0,1),i.setRenderTarget(e),i.render(o,a),i.setRenderTarget(null),i.render(s,r)},dispose(){e.dispose()}}}function xv(i){let e=new Xn(4,4,{type:oi,samples:4,depthTexture:new Ai(4,4)}),t={map:{value:e.texture},depth:{value:e.depthTexture},res:{value:new be},sunP:{value:new be(.7,.6)},k:{value:0},wide:{value:1.8},haze:{value:0},gold:{value:new it(16756810)}},n=new Pt(new xi(2,2),new si({uniforms:t,depthTest:!1,depthWrite:!1,vertexShader:"void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`uniform sampler2D map, depth; uniform vec2 res, sunP; uniform float k, wide, haze; uniform vec3 gold;
float dist(vec2 p){ float z = texture2D(depth, p / res).r * 2.0 - 1.0; return 90.0 / (90.5 - z * 89.5); }
void main(){ vec2 p = gl_FragCoord.xy; vec4 c = texture2D(map, p / res); float d = dist(p); vec2 to = sunP * res - p; float far = length(to / res.y); vec2 dir = normalize(to);
  dir = normalize(dir + vec2(-0.25, 0.75)); float rim = 0.0; // light comes from behind and above, a little from the sun's side
  if (d < 60.0) for (int i = 1; i <= 6; i++) { float s = float(i) / 6.0; for (int j = -1; j <= 1; j++) { float a = float(j) * 0.7; vec2 q = mat2(cos(a), sin(a), -sin(a), cos(a)) * dir * wide * s; float gap = dist(p + q) - d; rim += step(0.42 + d * 0.012, gap) * (1.0 - s * 0.75) * (j == 0 ? 1.0 : 0.6); } }
  rim = clamp(rim / 3.2, 0.0, 1.0) * mix(1.0, 0.45, smoothstep(0.25, 1.3, far)) * smoothstep(60.0, 20.0, d);
  c.rgb = mix(c.rgb, gold * (1.5 + 0.8 * rim), rim * k); c.rgb += gold * haze * exp(-far * far * 9.0) * (d < 60.0 ? 0.55 : 0.12);
  gl_FragColor = vec4(c.rgb, 1.0);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));n.frustumCulled=!1;let s=new xr,r=new Gs;return s.add(n),{u:t,dispose(){e.depthTexture.dispose(),e.dispose(),n.geometry.dispose(),n.material.dispose()},size(o,a){e.setSize(o,a),t.res.value.set(o,a)},render(o,a){i.setRenderTarget(e),i.render(o,a),i.setRenderTarget(null),i.render(s,r)}}}async function Ib(i,e){let t=document.createElement("canvas"),n=e.style==="pixel";ap=!n;let s=new hh({canvas:t,antialias:!n,alpha:!!e.debug,powerPreference:"default",preserveDrawingBuffer:!!e.debug});s.outputColorSpace=Un,s.toneMapping=Ea,s.toneMappingExposure=.98,s.shadowMap.enabled=!0,s.shadowMap.type=vr;let r=new xr,o=new kn(27,1.6,.5,90);r.fog=new ia(13626101,13,46);let a=()=>({value:new it}),l={top:a(),mid:a(),low:a(),sunC:a(),sunAt:{value:we(.1,.05,-1)},moonAt:{value:we(0,.05,-1)},day:{value:1},night:{value:0},clear:{value:1},phase:{value:.5},south:{value:1},time:{value:0},flash:{value:0},moonlight:{value:0},big:{value:n?1:0},dusk:{value:0},pulse:{value:1}},c=new Pt(new Fi(70,32,20),new si({side:On,depthWrite:!1,fog:!1,uniforms:l,vertexShader:"varying vec3 d; void main(){ d = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`varying vec3 d; uniform vec3 top, mid, low, sunC, sunAt, moonAt; uniform float day, night, clear, phase, south, time, flash, big, moonlight, pulse, dusk;
float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
void main(){ vec3 n = normalize(d); float h = n.y;
  vec3 c = mix(low, mid, smoothstep(-0.02, 0.085, h)); c = mix(c, top, smoothstep(0.06, 0.3, h));
  vec2 g = vec2(atan(n.x, -n.z), asin(h)) * mix(46.0, 30.0, big), cell = floor(g); float k = hash(cell);
  if (k > 0.72 + 0.2 * moonlight) { vec2 o = fract(g) - 0.5 - 0.6 * (vec2(hash(cell + 7.0), hash(cell + 13.0)) - 0.5); float r = length(o); float s = mix(smoothstep(0.13 * (k - 0.35) * 1.6, 0.0, r), step(r, 0.09 + 0.08 * hash(cell + 3.0)), big);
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
}`}));r.add(c);let d=new ya,h=new yo,m=new Vs(16756832,0,7,1.6);h.castShadow=!0,h.shadow.mapSize.set(2048,2048),h.shadow.radius=3,h.shadow.bias=-4e-4,h.shadow.normalBias=.022,Object.assign(h.shadow.camera,{left:-9,right:9,top:7,bottom:-6,near:1,far:34});let g=new yo(16770764,.95);g.position.set(.6,2.4,9),r.add(g);let x=new Vs(16757854,0,6.5,1.5);D(x,-2.1,1.35,-2.2);let E=new Pt(new cn(.1,1),new En({color:16767370})),y=on(D(je(D(Bn(.16,.13,6,4866120),0,.17,0),D(ut(.15,.04,.15,4866120),0,-.12,0)),-2.1,1.1,-2.55));D(E,-2.1,1.1,-2.55);let _=new Pt(new xi(.4,.4),ts(new En({color:16765040,opacity:0})));{let u=we(0,2.45,1.405).applyAxisAngle(we(0,1,0),.5);D(_,-4.7+u.x,u.y,-4.3+u.z,0,.5)}let w=(()=>{let u=Object.assign(document.createElement("canvas"),{width:64,height:64}),v=u.getContext("2d"),N=v.createRadialGradient(32,32,1,32,32,32);return N.addColorStop(0,"rgba(255,255,255,0.75)"),N.addColorStop(.35,"rgba(255,255,255,0.28)"),N.addColorStop(1,"rgba(255,255,255,0)"),v.fillStyle=N,v.fillRect(0,0,64,64),new Os(u)})(),C=(u,v,N,B,F,G=16755018)=>{let ue=D(new Pt(new xi(B,B),ts(new En({map:w,color:G,opacity:0,fog:!1,toneMapped:!1}))),u,v,N);return ue.userData.k=F,ue.renderOrder=3,r.add(ue),ue},R=[C(_.position.x+.05,_.position.y,_.position.z+.1,1.7,.8),C(-2.1,1.12,-2.45,1.2,.8)],L=C(Ln.x,.4,Ln.z+.05,2.4,.6,16747061),b=new Vs(16766632,0,3.4,1.1);r.add(x,E,y,_,b),D(m,-3.9,1.6,-2.2),r.add(d,h,m);let p=cv();n&&ai(p.root.children[0]),r.add(p.root);let S=new _d(r,[["grain",150,16764741],["drop",60,9427448],["dust",40,15982520],["feather",60,16777215],["heart",24,16731501,!0],["star",30,16767053,!0],["fly",40,15269770,!0],["snow",60,16777215],["leaf",40,8176218],["zed",14,16777215,!0],["spark",50,16752700,!0],["marsh",8,16773596],["note",12,16769162,!0]]),O=zi("egg",0,0,0),I=Q0();I.children.slice(0,2).forEach(u=>O.add(u)),I.add(O),on(I,{ink:.02}),I.scale.setScalar(.52),D(I,2.75,0,1.2),n&&ai(I),r.add(I);let z=je();for(let u=0;u<4;u++){let v=K0();v.children.slice(-3).forEach((B,F)=>{(F===0||u)&&B.removeFromParent()}),v.position.set(0,0,0);let N=je(D(v,0,0,.62));v.scale.x=.94,N.rotation.y=u*lt/2,z.add(N)}z.add(D(ut(2.7,.12,2.7,11039039),0,2.74,0),D(_t(new ii(.2,.05,6,12),_e.gold,{jitter:0}),0,2.95,0)),on(z,{ink:.02}),z.scale.set(.52,.5,.52),z.visible=!1,n&&z.traverse(u=>{u.isMesh&&(u.material=Xa(u.material.side))}),r.add(z);let Y=(u,v,N,B)=>{let F=new _s(u,ts(new En({color:v,opacity:B})),N);return F.frustumCulled=!1,F.count=0,r.add(F),{m:F,n:N,p:Array.from({length:N},()=>({x:$(-8,8),y:$(0,7),z:$(-6,4.5),k:$(.75,1.25)}))}},U=Y(new mi(n?.03:.013,.42,n?.03:.013),n?5214152:13624567,460,n?.95:.7),X=Y(new cn(n?.045:.035,0),16777215,300,.95),Z=[[-1.7,1.35,.55],[1.5,1.55,.42],[.1,-.75,.5],[-3.2,.3,.36]].map(([u,v,N],B)=>{let F=new mo(1,9).rotateX(-lt/2),G=F.attributes.position;for(let Se=1;Se<G.count;Se++){let ke=Se===G.count-1?1:.75+wt(Se,B,1)*.4;G.setX(Se,G.getX(Se)*ke),G.setZ(Se,G.getZ(Se)*ke*.55)}G.setXYZ(G.count-1,G.getX(1),0,G.getZ(1));let ue=new Pt(F,ts(new Cn({color:8828120,roughness:.15,opacity:.6})));return ue.receiveShadow=!0,ue.userData.s=N,ue.visible=!1,r.add(D(ue,u,.012,v)),ue}),re=0,J=0,ce=4,ne=new Fn,se={...Ga};function Ne({m:u,n:v,p:N},B,F,G,ue,Se){if(u.count=Math.round(v*B),!!u.count){for(let ke=0;ke<u.count;ke++){let Ge=N[ke];Ge.y-=F*Ge.k*ue,Ge.x+=G*ue*Ge.k+(Se?0:ie(K*1.3+ke)*.3*ue),Ge.y<0&&(Se&&ke%9===0&&Ge.z>-2&&S.add("drop",Ge.x,.04,Ge.z,$(-.4,.4),$(.5,1),$(-.2,.2),.3,{size:.6}),Ge.y+=7,Ge.x=$(-8,8),Ge.z=$(-6,4.5)),ne.position.set(Ge.x,Ge.y,Ge.z),ne.rotation.z=Se?G/F:0,ne.updateMatrix(),u.setMatrixAt(ke,ne.matrix)}u.instanceMatrix.needsUpdate=!0}}function Ve(u){let v=k.sky||Ga,N=As?1-Math.exp(-.9*u):1;for(let B of["cloud","rain","snow","fog","wind"])se[B]=He(se[B],v[B],N);Ne(U,se.rain<.03?0:.2+se.rain*.8,9,-1-se.wind*4,u,!0),Ne(X,se.snow<.03?0:.3+se.snow*.7,.9,-.2-se.wind,u,!1),re=He(re,se.rain>.1?1:0,As?1-Math.exp(-.25*u):1),Z.forEach(B=>{B.visible=re>.05,B.scale.setScalar(B.userData.s*(.5+re*.5)),B.material.opacity=.6*re}),J=Ot(0,J-u*3.2),v.storm&&(ce-=u)<0&&(ce=J>0||Mt()<.7?$(5,14):.22,J<.05&&Re("thunder",.8),J=1)}let k={hour:12,awake:[],sky:null,hat:"",form:-1,stage:0,caught:!1,chase:0,loot:!1,still:!1},M=null,f=null,K=0,Ee=null,xe=0,Ze=[],yt=0,qe=0,vt=0,St=0,de=0,me=[new Js(gd(16775920,15852752,.47)),new Js(hv()),new Js(gd(16775920,15852752,.44)),new Js(ep()),new Js(ep())];me.forEach((u,v)=>{u.pos.set([-2.6,1.7,.5,2.2,2][v],0,[1.1,-.6,-.9,-.2,.1][v]),u.h=$(-1,1),u.home=u.pos.clone(),n&&ai(u.root),r.add(u.root)});let Ae=()=>[M,...me],Pe=we(.45,0,.45),Te=we(1.6,0,.05),ct=on(j0(),{ink:.02});ct.scale.setScalar(.57),ct.position.copy(Te),ct.visible=!1,n&&ai(ct),r.add(ct);let nt=()=>ct.visible&&!k.caught;function Dt(u){let v=M;M=new Js(dv(u,k.hat),{hop:!1}),M.chad=!0,ct.visible=Wa[u]==="puff",M.flies=u>=Wa.indexOf("flyer"),v?(M.pos.copy(v.pos),M.h=v.h,v.root.removeFromParent(),ht(v.pos,12,"star")):(M.pos.set(.75,0,.55),M.h=-.1),v&&v.asleep&&(M.asleep=!0,M.sl=1),M.seated&&(M.pos.copy(Pe),M.h=.25),n&&ai(M.root),r.add(M.root)}function kt(u){let v=f;f=new xd(u),f.home=!!(v&&v.home),j&&v&&(j.hit=j.alert),v?(f.pos.copy(v.pos),f.h=v.h,v.root.removeFromParent(),f.home||ht(we(v.pos.x,.8,v.pos.z),22,"dust",1.8)):f.pos.set(-4.4,0,.1),n&&ai(f.root),r.add(f.root)}let ht=(u,v,N="dust",B=1)=>{for(let F=0;F<v;F++){let G=$(0,6.3),ue=$(.4,1.3);S.add(N,u.x+ie(G)*.15,(u.y||0)+$(.1,.4),u.z+pt(G)*.15,ie(G)*ue,$(.4,1.5),pt(G)*ue,$(.5,.9),{g:N==="dust"?-.2:4,drag:2.5,size:B,grow:N==="dust"?1.6:0})}},W=(u,v)=>S.add("heart",u.x+$(-.3,.3),v,u.z+.25,$(-.12,.12),$(.45,.7),0,1.7,{g:0,flat:!0,size:$(.7,1.15),sway:.25}),Jt=(u,v)=>{for(let N=0;N<v;N++)S.add("feather",u.pos.x+$(-.15,.15),$(.3,.7),u.pos.z,$(-.8,.8),$(.8,1.9),$(-.5,.5),$(1.4,2.4),{g:2.2,drag:2.2,sway:.6})},Re=(u,v)=>{e.sound&&e.sound(u,v)},rt=u=>{u&&(Es||["ufo","fight","won"].includes(u)||u==="morning"&&er.has("joe"))&&(e.say(u),k.stage===3&&u==="line"&&Re("grumble",.7),f.talk=1.3)},pe=(...u)=>{let v=K+9;return()=>K>v||u.every(N=>!N.busy)},Et=(u,v,N)=>{u.faceH=Dn(v-u.pos.x,N-u.pos.z)},st=(u,v=0)=>{u.faceH=v};function*mt(){f.hold(),f.do("idle",f.stage===1?"smile":f.stage===2?"bored":"sneak"),yield $(.6,1.4)}function*P(u,v){let N=M.pos.clone();M.goal=null,M.tub="hop",M.jump(3.5,!0);for(let B=0;B<1;B+=ge/.72)M.pos.lerpVectors(N,u,Yn(B)),v&&B>.55&&(M.tub="in"),yield 0;M.pos.copy(u),M.tub=v?"in":!1}function*T(){f.go(-.7,.4,.7),M.go(Te.x-.68,Te.z+.4,.7),yield pe(M),Et(M,Te.x,Te.z),yield .5,yield*P(Te,!0),st(M,-.15),ht(we(Te.x,.6,Te.z),5,"star"),M.wob=1,yield 1,Et(f,Te.x,Te.z),f.look=we(Te.x,.7,Te.z),f.stage===1&&f.do("wave","smile"),M.doze=1,yield 4.5,rt("line"),yield 1.5,M.doze=0,M.startled=1,M.jump(1.7),yield .9,M.startled=0,M.joy=1,yield 1.1,M.joy=0,f.look=null,yield*P(we(Te.x-.8,0,.75),!1)}let ee=function*(u){f.hold(),f.do("idle","smile"),f.go(li.x+.05,li.z+.36,.8),yield pe(f),f.goal=null,f.faceH=u,f.look=null,f.do("roast");let v=f.pos.clone();for(let N=0;N<1;N+=ge/.45)f.pos.x=He(v.x,li.x,N),f.pos.z=He(v.z,li.z,N),f.seat=!0,yield 0},ye=function*(){f.hold(),f.do("idle","smile");let u=f.pos.clone();for(let v=0;v<1;v+=ge/.4)f.pos.z=He(u.z,li.z+.36,v),yield 0;f.seat=!1},fe=()=>{M.seated||M.go(-1.25,1.05,.7),me.forEach((u,v)=>{u.eat=null,u.think=K+14,!u.busy&&v!==1&&u.go([-1.55,0,-.95,-1.65,-1.05][v],[.35,0,.6,1.35,1.45][v],.6)})};function*Fe(){yield*ee(.3),f.hold("guitar"),f.do("strum","smile"),fe(),yield .8,rt("sing");for(let u=0;u<3;u++){Re("strum",.8),u===1&&(f.face="love",M.joy=1,M.seated||st(M,0));for(let v=0;v<8;v++){let N=f.world(.1,.5,.4);if(S.add("note",N.x+$(-.1,.4),N.y,N.z,$(.05,.3),$(.3,.5),0,2.2,{g:0,sway:.4,flat:!0,size:$(.8,1.2)}),u){let B=Qn(me);Mt()<.4&&!B.busy&&B.jump(1.3)}yield .6}}M.joy=0,f.face="laugh",yield .8,yield*ye()}function*Oe(u=!0){let v=new it(16777215),N=new it(14259786);yield*ee(Dn(Ln.x-li.x,Ln.z-li.z)-.05),f.marsh.visible=!0,f.marsh.material.color.copy(v),f.hold("stick"),f.do("roast",u?"care":"drool"),fe(),f.look=we(Ln.x,.6,Ln.z);for(let F=0;F<1;F+=ge/6)f.marsh.material.color.lerpColors(v,N,F),f.items.stick.rotation.z+=ge*1.2,Mt()<ge*3&&Sh(1),yield 0;if(f.hold(),f.look=null,f.faceH=.35,f.do("munch","laugh"),f.talk=1.8,yield 2.2,!u){rt("line"),f.do("munch","drool"),f.talk=2,yield 2.4,yield*ye();return}for(let F=0;F<2;F++){let G=F?me[2]:M,ue=G.pos.x+(G.seated?-.3:-.28),Se=G.pos.z+.3;Et(f,G.pos.x,G.pos.z),f.look=we(G.pos.x,.4,G.pos.z),F||rt("share"),f.do("toss","smile"),yield .6;let ke=f.world(.3,.5,.48),Ge=.75,at={landed:!1};S.add("marsh",ke.x,ke.y,ke.z,(ue-ke.x)/Ge,(4.5*Ge*Ge-ke.y)/Ge,(Se-ke.z)/Ge,5,at);let Kt=S.k.marsh.list.at(-1);yield Ge,Re("plop",.2),F?me.forEach(tn=>{tn.eat={x:ue+$(-.2,.2),z:Se+$(-.1,.2),until:K+2.6}}):G.eat={x:ue,z:Se,until:K+1.9},f.do("roast","laugh"),yield 1.7,Kt.gone=!0,ht(we(ue,.05,Se),4,"star",.7),F||(M.joy=1,M.jump(1.9),No(M),W(M.pos,M.height+.2)),yield 1.3,M.joy=0}f.look=null,f.faceH=.35,f.do("munch","love"),f.talk=1.2,yield 1.8,yield*ye()}let he={nap:T,guitar:Fe,roast:Oe,*feed(){let u=et(M.pos.x-1.25,-1.7,.6);f.hold("bowl"),f.do("bowl","smile"),f.go(u,.35,.85),M.go(u+1.25,.85,.5),yield pe(f,M),f.faceH=.6,f.look=we(u+1.1,0,.9),yield .35,f.do("scatter","laugh"),rt("line"),Re("cluck",.7);for(let v=0;v<4;v++){yield .62;let N=f.world(.45,.2,.42);for(let B=0;B<16;B++)S.add("grain",N.x,N.y,N.z,$(.25,1.25),$(.2,1.1),$(-.1,.75),$(9,14),{size:$(.8,1.4),feed:!0});v===0&&[M,...me].forEach((B,F)=>{B.eat={x:u+$(.75,1.6),z:$(.55,1.35),until:K+8.5-F*.3},M.seated&&F&&(B.eat={x:F%2?$(-.45,-.15):$(1.1,1.5),z:$(.6,1.4),until:B.eat.until})}),yield .63}f.do("bowl","care"),yield 3,qe=.25,yield 2.2,qe=0},*water(){f.hold(),f.do("idle","smile"),f.go(-2.35,-1.05,.95),yield pe(f),Et(f,-2.9,-1.35),f.do("stoop","smile"),Re("plop",.4),yield .8,f.hold("can"),f.do("idle","smile"),f.go(.45,-1,.85),yield pe(f),f.faceH=1.75,f.look=we(1.45,.2,-1.35),f.do("pour","care"),me.slice(0,3).forEach((u,v)=>{u.eat={x:1.05+v*.4,z:-.85,until:K+7}});for(let u=0;u<34;u++){let v=f.world(.22,.3,.86);S.add("drop",v.x+$(-.03,.03),v.y,v.z,ie(f.h)*.3,0,pt(f.h)*.3,1.2,{splash:!0}),yield .07}f.do("idle","smile"),yield 1.2},*worm(){f.hold("worm"),f.do("idle","smile"),M.go(.7,.8,.6),f.go(-.2,.38,.85),yield pe(f,M),Et(f,M.pos.x,M.pos.z),Et(M,f.pos.x,f.pos.z),f.look=we(M.pos.x,.5,M.pos.z),f.do("offer","wow"),yield 1.3,M.jump(2.4),yield .28,f.hold(),f.face="laugh",M.joy=1,rt("line"),ht(we(M.pos.x,.5,M.pos.z),6,"star"),yield 1.7,M.joy=0},*cuddle(u=M){f.hold(),f.do("idle","wow"),f.look=null,u.eat=null,u.want=0,u.seated||u.go(et(u.pos.x,-1.2,1),et(u.pos.z,.3,.9),.6),yield .15,f.go((u.goal?u.goal.x:u.pos.x)-.6,(u.goal?u.goal.z:u.pos.z)-.02,1),yield pe(f,u),Et(f,u.pos.x,u.pos.z),f.do("lift","care"),u.jump(1.4),yield .35,qt=u,u.held=!0,u.lift=0,yield .6,f.faceH=.12,f.do("cuddle","love"),qe=1,u.joy=1,Re(u.chad?"coo":me.indexOf(u)>2?"peep":"coo",.8),yield .7,rt("care");for(let v=0;v<12;v++)W(f.pos,1.75),v===4&&(f.face="laugh"),v===6&&(f.face="love",rt("care")),yield .6;if(u.seated){Et(f,Pe.x,Pe.z),f.do("lift","smile"),qe=0,yield .3,u.lower=!0,yield .6,js(),u.joy=0,u.wob=1,f.do("wave","laugh"),yield 1.6;return}f.do("lift","smile"),f.at=0,qe=0,yield .5,js(),u.pos.set(f.pos.x+.3,0,f.pos.z+.42),u.y=.45,u.h=.6,u.joy=0,f.do("wave","laugh"),u.go(u.pos.x+.9,.7,.9),u.think=K+3,yield 1.6},*stand(){f.hold(),f.do("idle","smile"),ns=!0;for(let u=0,v=2+fd(Mt()*3);u<v;u++)f.faceH=$(-.5,.7),f.look=Qn([null,null,M.root.position,me[0].root.position,we($(-3,4),3.4,-4)]),Mt()<.12&&(f.do("yawn","yawn"),yield 2.4,f.do("idle","smile")),yield $(3.5,6.5);ns=!1},*amble(){f.hold(),f.do("idle","smile"),ns=!0,f.go($(-1.7,.4),$(-.7,.5),.55),yield pe(f),f.faceH=$(-.3,.6),yield $(2,4),ns=!1},*lap(){if(M.seated){f.hold(),f.go(-.55,.6,.8),yield pe(f),Et(f,Pe.x,Pe.z),f.look=we(Pe.x,.4,Pe.z),rt("line");for(let u=0;u<4;u++)f.do("wave",u%2?"smile":"laugh"),M.wob=1,M.joy=1,yield .9;M.joy=0;return}f.hold(),f.do("wave","laugh"),f.look=M.root.position,yield*Ue(1.9),f.do("idle","smile")},*parade(){if(M.seated){yield*this.lap();return}f.hold(),f.go(.05,-.1,.8),f.do("idle","smile"),yield pe(f),f.faceH=.1,f.look=M.root.position,f.do("wave","laugh"),rt("line"),yield*Ye(.85),f.do("idle","smile")},*fly(){if(!M.flies){yield*this.parade();return}f.hold(),f.go(.05,.1,.8),yield pe(f),f.faceH=.1,f.look=M.root.position,f.do("wave","wow"),yield*H(1.7),f.do("wave","laugh"),rt("line"),M.joy=1,yield 1.2,M.joy=0},*stroll(){f.hold(),f.do("idle","smile"),f.go($(-2.4,-.6),$(-.6,.6),.7),M.go($(-.6,1.9),$(.2,1.1),.55),yield pe(f,M),f.faceH=.3,f.do("wave","smile"),M.want=1,yield .4,M.want=0,yield .3,M.want=1,yield .4,M.want=0,yield 1}},le=(u,v=1)=>[.05+ie(u)*2.25*v,.15+pt(u)*.95*v];function*Ue(u){let v=Dn((M.pos.x-.05)/2.25,(M.pos.z-.15)/.95),N=v+lt*2;for(;v<N;)v+=.45,M.go(...le(v),u),yield()=>!M.goal||rn(M.goal.x-M.pos.x,M.goal.z-M.pos.z)<.4}function*Ye(u){let v=Dn((M.pos.x-.05)/2.25,(M.pos.z-.15)/.95),N=v+lt*2+.3,B=F=>le(v-.36-F*.3);for(ae=me.filter(F=>!F.away),ae.forEach(F=>{F.eat=null,F.want=0});v<N;){let F=rn(M.pos.x-le(v)[0],M.pos.z-le(v)[1]);F<.5&&(v+=u*ge/rn(pt(v)*2.25,ie(v)*.95)),M.go(...le(v+.12),u*(F>.3?1.35:1)),ae.forEach((G,ue)=>{let[Se,ke]=B(ue),Ge=rn(Se-G.pos.x,ke-G.pos.z);Ge>.12&&G.go(Se,ke,et(Ge*2.2,.5,1.5))}),yield 0}ae=null,M.goal=null}function*H(u){st(M,1.2),M.want=1,yield .3,M.want=0,M.jump(2.6),Jt(M,5),Re("squawk",.4),yield .2,M.sail=.85,yield*Ue(u),M.sail=.12,yield .7,M.sail=0,ht(M.pos,6)}let ae=null,ve={*roast(){yield*Oe(!1)},nap:T,*rumble(){f.hold("spoon"),f.do("rub","hungry"),f.look=null,f.faceH=.35,yield .8,rt("line");for(let u=0;u<6;u++)f.shiver=.25,yield .35;yield 1.2},*book(){f.hold("book"),f.do("idle","bored"),f.go(M.pos.x>.4?-.75:-1.5,.35,.6),yield pe(f),f.faceH=.55,f.look=M.root.position,f.do("read","sly"),yield 4.5,Et(M,f.pos.x,f.pos.z),M.startled=1,yield .4,f.do("hide","smile"),f.look=we(2,3,2),yield 1.8,M.startled=0,rt("line"),M.go(et(M.pos.x+.9,-1,2),M.pos.z,.8),f.do("read","sly"),yield 1.8},*drink(){f.hold("cup"),f.faceH=.4,f.look=null,f.do("drink","sip"),yield 3.4,f.do("idle","bored"),rt("line"),yield 1.6},*stare(){f.hold("spoon"),f.do("stir","bored");let u=M.pos.x;f.go(et(u-.95,-2.4,1),.45,.5),yield pe(f),Et(f,M.pos.x,M.pos.z),f.look=M.root.position,f.do("stir","drool"),qe=.6,yield .8,rt("line"),yield 1.6,Et(M,f.pos.x,f.pos.z),M.startled=1,yield .6,f.face="sly",M.go(et(u+1,0,2.1),.7,1.4),yield 1.6,M.startled=0,qe=0,f.look=null},*stroll(){f.hold("spoon"),f.do("idle","bored"),f.go($(-2.4,0),$(-.6,.6),.5),M.go($(-.4,1.9),$(.2,1.1),.55),yield pe(f,M),f.faceH=.2,yield 1},*lap(){if(M.seated){yield*this.stare();return}f.look=M.root.position,f.hold("spoon"),f.do("stir","sly"),yield*M.flies&&Mt()<.5?H(1.6):Ue(1.7)},*parade(){if(M.seated){yield*this.stare();return}f.hold("spoon"),f.go(.05,-.1,.6),f.do("idle","bored"),yield pe(f),f.faceH=.1,f.look=M.root.position,f.do("rub","drool"),rt("line"),yield*Ye(.85)}},Le={*chase(){if(M.seated){yield*this.siege();return}f.hold("pan","knife"),f.do("sneak","sneak"),f.look=M.root.position;let u=M.pos.x>0?-1:1;f.go(et(M.pos.x+u*1.35,-2.6,2.4),M.pos.z-.1,.42+k.chase*.25),yield pe(f),Et(f,M.pos.x,M.pos.z),M.startled=1,Et(M,f.pos.x,f.pos.z),M.jump(2),yield .3,f.do("shout","rage"),de=.4,rt("line"),Jt(M,6),Re("squawk",.7),me.forEach(ke=>ke.jump(1.8)),yield .75;let v=u<0?1:-1,N=2.15,B=He(1.15,.42,k.chase),F=2.2+k.chase,G=Dn((M.pos.x-.05)/2.25,(M.pos.z-.15)/.95),ue=G,Se=Mt()<.5?ue+v*lt*2*F*$(.55,.9):null;for(f.do("chase","rage"),De=!0;mn(G-ue)<lt*2*F;){yield 0;let ke=rn(M.pos.x-f.pos.x,M.pos.z-f.pos.z),Ge=N*et(1.5-(ke-B)*.3,.8,1.35);G+=v*Ge*ge/rn(pt(G)*2.25,ie(G)*.95);let at=G+v*.35;M.go(...le(at),Ge*1.15);let Kt=G-v*(B/1.55);if(f.go(...le(Kt,.98),et(N*(.85+(ke-B)*.6),1.2,3)),Mt()<ge*5&&Jt(M,1),Mt()<ge*9&&ht(we(f.pos.x,0,f.pos.z),1),Mt()<ge*6&&ht(we(M.pos.x,0,M.pos.z),1,"dust",.7),M.flies&&(M.sail=ie((G-ue)*1.1)*v>.25?.62:0),Se&&v*(G-Se)>0){yield*dt(v);break}}De=!1,M.startled=0,M.sail=0,f.goal=null,M.go(M.pos.x>0?1.7:-1.2,.8,1.6),f.do("idle","rage"),yield 1.2,f.do("shout","rage"),rt("line"),yield 1,f.do("idle","sneak"),yield 1.6},*siege(){f.hold("pan","knife"),f.do("sneak","sneak"),f.look=we(Pe.x,.4,Pe.z),f.go(-.75,.5,.45+k.chase*.25),yield pe(f),Et(f,Pe.x,Pe.z),f.do("shout","rage"),de=.3,rt("line"),M.startled=1,M.wob=1,Jt(M,4),Re("squawk",.6),me.forEach(N=>N.jump(1.8)),yield 1,De=!0,f.do("sneak","sneak");let u=Dn(f.pos.x-Pe.x,f.pos.z-Pe.z),v=He(1.25,.9,k.chase);for(let N=0;N<14;N++)u-=.5,f.go(Pe.x+ie(u)*v,Pe.z+pt(u)*v*.9,.95),N%5===2&&(M.wob=.7,Jt(M,1)),yield()=>!f.goal||rn(f.goal.x-f.pos.x,f.goal.z-f.pos.z)<.25;yield pe(f),De=!1,Et(f,Pe.x,Pe.z),f.do("idle","bored"),yield 1.6,f.do("shout","rage"),rt("line"),yield 1,f.go(-1.6,.2,.8),f.do("idle","sneak"),yield pe(f),M.startled=0,M.wob=.6,yield 1.8},*sulk(){f.hold("pan","knife"),f.do("sneak","evilgrin"),f.go(2.2,-.8,.6),yield pe(f),f.faceH=.1,f.look=M.root.position,yield 2.2,rt("line"),yield 1.2}},De=!1,ge=0;function*dt(u){f.goal=null,f.do("down","wow");for(let v=0;v<1;v+=ge/.32)f.down=Yn(v),f.pos.x+=ie(f.h)*ge*1.6,yield 0;f.down=1,ht(we(f.pos.x+ie(f.h)*.8,0,f.pos.z+pt(f.h)*.8),16,"dust",1.6),de=.35,f.face="dizzy",De=!1,M.sail=0,M.go(...le(Dn(M.pos.x/2.25,M.pos.z/.95)+u*1.2),1.8);for(let v=0;v<12;v++){let N=v*1.1;S.add("star",f.pos.x+ie(f.h)*1.25+ie(N)*.3,.75,f.pos.z+pt(f.h)*1.25+pt(N)*.3,0,.12,0,.8,{g:0,spin:4,flat:!0}),v===5&&(M.startled=0,Et(M,f.pos.x,f.pos.z),M.joy=1),yield .2}M.joy=0;for(let v=1;v>0;v-=ge/.6)f.down=Yn(v),yield 0;f.down=0}let Me={*dance(){f.hold("key"),f.go(-.95,.75,1),f.do("idle","evilgrin"),yield pe(f),f.faceH=.25,f.do("dance","evilgrin"),rt("line"),yield 3.6},*key(){f.hold("key"),f.go(-.7,.8,.8),f.do("idle","evilgrin"),yield pe(f),f.faceH=.35,f.look=we(.45,.6,.5),f.do("key","evilgrin"),rt("line"),yield 3},*prowl(){f.hold("key"),f.look=we(.45,.6,.45),f.do("sneak","evilgrin"),f.go(-.6,-.5,.7),yield pe(f),f.go(1.5,-.5,.7),yield pe(f),f.go(1.65,.7,.7),yield pe(f),f.faceH=-.4,yield 1.4,f.go(-.8,1.45,.8),yield pe(f)}};function*At(){M.held=!1,f.hold("pan","knife"),f.do("chase","rage"),M.go(.45,.45,2),f.go(-.85,.6,2),yield M.seated?.9:pe(M),st(M,.2),z.visible=!0,z.position.set(.45,0,.45);let u=0;for(St=5;St>0;)u+=14*ge,St=Ot(0,St-u*ge),yield 0;ht(we(.45,0,.45),26,"dust",1.8),de=.45,Re("clang",.8),Jt(M,10),M.squash=1,Ie=!0,yield .8}function*tt(){let u=0;for(Ie=!1,ht(we(.45,.5,.45),18,"star"),M.joy=1;St<7;)u+=9*ge,St+=u*ge,yield 0;z.visible=!1,M.jump(2.6),W(M.pos,1),yield .8,M.joy=0}let Ie=!1,Rt={1:[he,["stand","amble","stand","parade","amble","fly"]],2:[ve,["rumble","book","stare","drink","stroll","parade","book","lap"]],3:[Le,["chase","chase","sulk"]],4:[Me,["dance","key","prowl"]]};function*fn(){let u="";k.caught&&!Ie&&(yield*At()),!k.caught&&Ie&&(yield*tt()),!is&&!k.caught&&f.stage!==3&&(f.do("idle",f.stage===1?"smile":"bored"),f.go(-1.2,.35,1),yield pe(f));let v=!0;for(;;){if(is){let G=is;is=null,Es=!0,ci=G.name,yield*he[G.name](G.b),Es=!1,ci="",f.look=null,f.faceH=void 0,v=!1,yield*mt();continue}let[N,B]=Rt[k.caught?4:k.stage],F=v&&!k.caught?B[0]:u!=="nap"&&N.nap&&nt()&&Mt()<.3?"nap":Qn(B.filter(G=>G!==u));Rd()&&k.stage<3&&!k.caught&&Mt()<.6&&(F=u==="roast"&&N.guitar?"guitar":u==="guitar"||!N.guitar||Mt()<.5?"roast":"guitar"),N[e.debug?.act]&&(F=e.debug.act),v=!1,u=ci=F,yield*N[F](),f.look=null,f.faceH=void 0,yield*mt()}}let qt=null,ns=!1,ci="",is=null,Es=!1;function js(){qt&&(qt.held=qt.lower=!1,qt.root.scale.setScalar(qt.scale)),qt=null}function ei(u,v){return k.stage===3||k.caught||j||f.home||Nr||M.asleep||k.still||ci===u?!1:(is={name:u,b:v},(["stand","amble","stroll","rumble","stare","drink","book"].includes(ci)||u==="cuddle"&&["feed","water"].includes(ci))&&hi(),!0)}function hi(){js(),ns=Es=!1,ci="",f.seat=!1,De=!1,ae=null,qe=0,M&&(M.sail=0,M.held=M.lower=M.tub=!1,M.doze=0,M.joy=0,M.want=0,M.startled=0,M.goal=null,M.faceH=void 0),f.down=0,f.goal=null,f.look=null,Ee=Nr?gp():f.home||M.asleep?_p():fn(),xe=0}let Zn=je(),Lr=je(Cr([[0,-.16],[.3,-.15],[.52,-.07],[.86,0],[.88,.035],[.52,.11],[.36,.17],[0,.17]],12174552,18),D(_t(new ii(.87,.035,6,20),8220624,{jitter:0}),0,.015,0,lt/2),D(_t(new Ht(.2,.26,.07,12),6971320,{jitter:0}),0,-.18,0)),Mi=je(D(Ce(.13,.15,.12,8379490,{detail:2,jitter:.003}),0,.36,0),D(Ce(.08,.1,.07,8379490,{detail:1}),0,.2,0));for(let u of[-1,1])Mi.add(D(Ce(.042,.06,.03,1511966,{detail:1,jitter:0}),u*.055,.37,.1,0,0,u*-.35),Lt([u*.05,.47,0],[u*.09,.57,0],.01,8379490),D(hn(.022,16767053),u*.09,.585,0));on(Lr,{ink:.018}),on(Mi,{ink:.01});let Ro=Xa(yi);Ro.emissive.set(4160048),Mi.traverse(u=>{u.isMesh&&u.material===vd.front&&(u.material=Ro)}),n&&(ai(Lr),ai(Mi));let Dr=new Pt(new Fi(.38,18,10,0,lt*2,0,lt/2),ts(new Cn({color:10874111,opacity:.34,roughness:.1})));D(Dr,0,.14,0),Dr.scale.y=1.25;let Ts=Array.from({length:9},(u,v)=>{let N=v/9*lt*2,B=new Pt(new cn(.055,1),new En({color:16777215}));return D(B,ie(N)*.68,-.055,pt(N)*.68)}),ss=new Pt(new Ht(.2,.62,1,18,1,!0).translate(0,-.5,0),ts(new En({color:11075535,opacity:.4,side:nn,fog:!1}))),rs=new Pt(new mo(.64,20).rotateX(-lt/2),ts(new En({color:13959140,opacity:.5,fog:!1})));Zn.add(Lr,Mi,Dr,...Ts),Zn.scale.setScalar(.72),[Zn,ss,rs].forEach(u=>{u.visible=!1,r.add(u)}),Zn.traverse(u=>{u.frustumCulled=!1});let qa=_t(new cn(.13,2).scale(.82,1.08,.82),16180168,{jitter:.004}),pn=on(je(qa),{ink:.014});pn.visible=!1,n&&ai(pn),r.add(pn);let j=null,ki=null,os={s:null,w:0},A={s:null,w:0},V=[],oe=e.debug?.visit??$(12,30);function Q(u,v){let N=0;for(typeof u.w=="number"&&(u.w-=v);u.s&&N++<4&&(typeof u.w=="function"?u.w():u.w<=0);){let B=u.s.next();if(B.done){u.s=null;break}if(u.w=B.value??0,u.w===0)break}}function*te(u,v,N){let B=j.pos.clone();for(let F=0;F<1;F+=ge/v){if(j.alert&&!N)return;j.pos.lerpVectors(B,u,Yn(F)),yield 0}}function*Be(u){for(let v=0;v<u&&!j.alert;v+=ge)yield 0}function*Je(){let u=Mt()<.65?1:-1,v=me.filter(ue=>!ue.away),N=e.debug?.loot||(Mt()<.6?"hen":"egg");j={pos:we(u*9,4.4,-14),alert:!1,seen:!1,hit:!1,hits:0,wob:0,beam:0,cargo:null,egg:!1,gone:!1,age:0},Zn.visible=!0,Re("ufo",.8),yield*te(we(u*4.2,2.6,-6.5),3.4),j.alert||(yield*Be(.5)),j.seen=!0,k.ufo=!1,e.visit?.();let B=j,F=N==="hen"?Qn(v):null;F?(j.cargo=F,F.goal=null,F.eat=null,F.want=0,F.pos.x=et(F.pos.x,-2.6,2)):(pn.position.set($(-.3,1.5),.13,$(1,1.35)),pn.visible=!0,j.egg=!0,ht(pn.position,5,"star"),Re("cluck",.5));let G=F?F.pos:pn.position;if(Ee=We(G),xe=0,yield*te(we(G.x,2.32,G.z),3),yield*Be(.6),!j.alert){Re("beam",.8);for(let ue=0;ue<1&&!j.alert;ue+=ge/.5)j.beam=ue,yield 0;F&&(F.held=!0,F.startled=1,F.flap=1,Jt(F,4),Re("squawk",.5));for(let ue=0;ue<1&&!j.alert;ue+=ge/3.4)j.lift=Yn(ue)*2.3,F&&Mt()<ge*3&&Jt(F,1),yield 0}if(j.alert){let ue=j.lift||0;j.beam=0,j.wob=1,F?(F.held=!1,F.flap=0,F.root.scale.setScalar(F.scale),F.root.rotation.set(0,F.h,0),ue>.05&&(F.y=ue,F.vy=.01,Jt(F,6)),j.cargo=null):ki=0;let Se=0;for(;!j.hit&&Se<9;)Se+=ge,yield 0;Re("panic",.9),j.gone=!0,j.smoke=1;let ke=j.pos.x;yield*te(we(ke+.9,3.1,j.pos.z-.6),.45,!0),yield*te(we(ke-1,2.7,j.pos.z-.8),.45,!0),yield*te(we(ke+.7,3.3,j.pos.z-1.2),.45,!0),yield*te(we(ke>0?9:-9,6.2,-13),1.5,!0)}else{for(F?(F.held=!1,F.away=K+$(18,32),F.root.visible=!1,F.root.scale.setScalar(F.scale),F.pos.set(-6,0,.4),F.y=0,F.flap=0,F.h=1.5,j.cargo=null):(pn.visible=!1,j.egg=!1),j.lift=0,ht(we(j.pos.x,j.pos.y-.3,j.pos.z),8,"star");j.beam>0;)j.beam=Ot(0,j.beam-ge*3),yield 0;j.gone=!0,j.happy=1,yield .7,Re("zip",.8),yield*te(we(u*-8,6.5,-12),1.3,!0)}j===B&&ze()}function ze(){let u=j&&j.alert;[Zn,ss,rs].forEach(v=>{v.visible=!1}),j&&j.cargo&&(j.cargo.held=!1,j.cargo.flap=0),(!j||!j.egg||!u)&&(pn.visible=!1),j=null,oe=e.debug?.visit??$(12,30),Ae().forEach(v=>{v.gaze=0,v.startled=0}),u||hi()}function*We(u){ot(),f.do("idle","wow"),f.look=j.pos;let v=u.x>-.9?-1:1;for(mn(f.pos.x-u.x)<1.4&&(f.go(u.x+v*1.6,.35,1.2),yield pe(f)),f.hold(),f.do("gaze","wow"),rt("ufo");j&&!j.gone;)Et(f,j.pos.x,j.pos.z+.6),yield 0;f.do("idle","wow"),f.look=null,yield 6}function ot(){js(),De=!1,qe=0,M.held=M.lower=!1,M.doze=0,M.joy=0,M.want=0,M.goal=null,f.down=0,f.goal=null,f.shiver=0}let gt={stone:()=>on(je(Ce(.085,.075,.08,10131104,{detail:1})),{ink:.01}),pan:()=>f.items.pan.clone(),knife:()=>f.items.knife.clone()};function Bt(u,v,N,B){let F=gt[u]();F.visible=!0,n&&ai(F),r.add(F),V.push({kind:u,mesh:F,from:v,k:0,end:N,last:B,off:N?we($(-.2,.2),-.05,.3):we(1.1,.75,-.5),vy:0,spin:$(9,14)}),Re("whoosh",.8)}function Ke(u,v){j&&(j.hits++,j.wob=1.6,S.add("star",j.pos.x,j.pos.y,j.pos.z+.7,0,1,.5,.7,{g:0,size:2.2,flat:!0}),ht(we(j.pos.x,j.pos.y-.2,j.pos.z+.5),8,"star"),Re(v,.9),u&&(j.hit=!0))}function Nt(u){for(let v=V.length-1;v>=0;v--){let N=V[v],B=N.mesh;if(B.rotation.x-=N.spin*u,B.rotation.z+=N.spin*.4*u,N.k<1&&j){N.k=Tn(1,N.k+u/.5),Mn.copy(j.pos).add(N.off),B.position.lerpVectors(N.from,Mn,N.k),B.position.y+=ie(N.k*lt)*.35,N.k===1&&(N.vx=N.end?$(-.8,.8):2,N.end&&Ke(N.last,N.kind==="pan"?"clang":"tink"),N.vy=N.end?1.6:1);continue}N.k=1,N.vy-=9*u,B.position.x+=(N.vx||0)*u,B.position.y+=N.vy*u,B.position.z+=(N.end?.25:-1)*u,B.position.y<.08&&(ht(we(B.position.x,0,B.position.z),5),B.removeFromParent(),V.splice(v,1),N.end&&Re(N.kind==="pan"?"clang":"tink",.3))}ki!==null&&(ki-=9*u,pn.position.y+=ki*u,pn.rotation.z+=u*2,pn.position.y<.13&&(pn.position.y=.13,ki<-1.2?ki*=-.35:(ki=null,pn.rotation.z=0)))}let an=()=>{Et(f,j.pos.x,j.pos.z),f.look=j.pos,f.aimUp=zt(f.aimUp,Dn(j.pos.y-1.25,rn(j.pos.x-f.pos.x,j.pos.z-f.pos.z)),9,ge)};function*Yt(u,v){for(let N=0;N<u&&j&&!(v&&v());N+=ge)an(),yield 0}function*jt(){ot(),Ae().forEach(v=>{v.goal=null}),f.hold();let u=()=>j.hit;if(mn(f.pos.x-j.pos.x)<.8||f.pos.z>j.pos.z-.25){f.do("idle","rage");let v=f.pos.x<j.pos.x?-1:1;f.go(et(mn(f.pos.x-j.pos.x)<.9?j.pos.x+v*1.3:f.pos.x,-2.8,2.6),Ot(-.9,j.pos.z-.5),2.6),yield pe(f)}if(f.stage===1){f.hold("gun"),f.do("aim","rage"),Re("pump",.9),rt("fight"),yield*Yt(.95);for(let v=0;v<2&&j;v++){f.items.gun.updateWorldMatrix(!0,!1);let N=f.items.gun.localToWorld(we(0,0,.7));f.kick=1,de=.22,Re("shot"),ht(N,9,"dust",.9),S.add("star",N.x,N.y,N.z,0,0,0,.22,{g:0,size:3,flat:!0});for(let B=0;B<9;B++){let F=we(j.pos.x+$(-.5,.5),j.pos.y+$(-.3,.3),j.pos.z).sub(N).multiplyScalar(5.5);S.add("grain",N.x,N.y,N.z,F.x,F.y,F.z,.2,{g:0,size:.9})}yield .17,Ke(v===1,"tink"),yield*Yt(v?.3:.75)}}else if(f.stage===2){rt("fight");for(let v=0;v<5&&j&&!u()&&(f.hold(),f.left=!1,f.do("stoop","rage"),yield .42,!!j);v++)f.do("throw","rage"),an(),yield .24,Bt("stone",f.world(.25,.8,.35),v>0,v>1),yield*Yt(.4);yield .5}else{let v=Mt()<.5?["pan","knife"]:["knife","pan"];f.hold("pan","knife"),f.do("shout","rage"),rt("fight"),yield*Yt(.7);for(let N=0;N<2&&j;N++){let B=v[N];if(f.left=B==="pan",f.do("throw","rage"),yield*Yt(.26),!j)break;f.items[B].visible=!1,Bt(B,f.world(f.left?-.25:.25,.8,.35),!0,N===1),yield*Yt(.65)}}for(f.do("gaze","rage");j;)Et(f,j.pos.x,j.pos.z+.6),yield 0;f.look=null,f.hold(),f.faceH=.2,f.do("shout",f.stage===3?"evilgrin":"laugh"),rt("won"),e.won?.(),Ie||M.jump(2.4),me.forEach(v=>{v.away||(v.jump($(1.6,2.4)),v.joy=1)}),M.joy=1,Re("cluck"),yield 1.8,Ae().forEach(v=>{v.joy=0}),pn.visible=!1,hi()}function Nn(){return!j||!j.seen||j.alert||j.gone?!1:(j.alert=!0,Ee=jt(),xe=0,!0)}function $e(u){if(j){j.age+=u;let v=j.age,N=j.wob;if(j.wob=zt(j.wob,j.gone&&j.smoke?1:0,2.2,u),Zn.position.set(j.pos.x+ie(v*27)*.05*N,j.pos.y+ie(v*2.4)*.05+(j.happy?mn(ie(v*11))*.12:0),j.pos.z),Zn.rotation.set(.16+ie(v*1.9)*.05+ie(v*21)*.2*N,ie(v*1.1)*.3,ie(v*1.6)*.07+ie(v*17)*.28*N),Mi.rotation.y=ie(v*1.7)*.7,Mi.position.y=j.alert?mn(ie(v*14))*.05:0,Ts.forEach((B,F)=>B.material.color.set(j.alert?Qs(v*7+F)%2?16730698:5904930:[16769126,6746367,16743120][(F+Qs(v*5))%3])),j.smoke&&Mt()<u*26&&S.add("dust",Zn.position.x,Zn.position.y,Zn.position.z,$(-.3,.3),$(0,.5),0,.9,{g:-.3,size:1.1,grow:1.4}),ss.visible=rs.visible=j.beam>.02,ss.visible){let B=Zn.position.y-.16;ss.position.set(j.pos.x,B,j.pos.z),ss.scale.set(j.beam,B*j.beam,j.beam),ss.material.opacity=(.36+ie(v*19)*.06)*j.beam,rs.position.set(j.pos.x,.03,j.pos.z),rs.scale.setScalar(j.beam*(1+ie(v*9)*.05)),rs.material.opacity=.5*j.beam}if(j.cargo&&j.cargo.held){let B=j.cargo,F=j.lift||0;B.root.position.set(j.pos.x+ie(v*3)*.05,F,j.pos.z),B.root.rotation.set(ie(v*5)*.2,B.h+F*2.6,ie(v*6)*.2),B.root.scale.setScalar(B.scale*He(1,.4,et((F-1.5)/.8)))}else j.egg&&j.beam&&(pn.position.y=.13+(j.lift||0),pn.rotation.set(v*2,0,v*1.4),pn.scale.setScalar(He(1,.4,et(((j.lift||0)-1.5)/.8))))}else(k.ufo||e.debug?.visit!=null)&&!k.still&&!f.home&&!M.asleep&&!Nr&&!os.s&&!(k.stage===3&&De&&Mt()<.98)&&(oe-=u)<0&&(pn.scale.setScalar(1),pn.rotation.set(0,0,0),ki=null,os.s=Je(),os.w=0);os.s&&Q(os,u),Nt(u)}let An=1800,Ct=new _s(new cn(n?.12:.085,0),Object.assign(ts(new En({color:16777215,fog:!1,toneMapped:!1})),{blendDst:Sa}),An),Jn=[],gn=0,Ks=e.debug?.show??$(3,6),ui=new Fn,as=new it;Ct.instanceColor=new Us(new Float32Array(An*3),3),Ct.frustumCulled=!1,Ct.count=0,Ct.renderOrder=-1,r.add(Ct);let Vt=[16734810,16763196,6283402,6080767,13208575,16747216,16773572],un=u=>{Jn.length>=An&&Jn.shift(),Jn.push({age:0,size:1,g:.9,drag:1.5,...u})};function di(u,v,N){let B=Qn(["ball","ball","ring","willow","heart","double"]),F=Qn(Vt),G=Qn(Vt),ue=B==="heart"||B==="ring"?44:84,Se=$(3.6,5),ke=$(-.5,.5);gn=1,Re("boom",.45);for(let Ge=0;Ge<ue;Ge++){let at=Ge/ue*lt*2,Kt;if(B==="heart")Kt=we(16*ie(at)**3,13*pt(at)-5*pt(2*at)-2*pt(3*at)-pt(4*at),0).multiplyScalar(Se/15);else if(B==="ring")Kt=we(pt(at),ie(at)*.45,ie(at)).multiplyScalar(Se).applyAxisAngle(we(0,0,1),ke);else{let Qe=1-2*(Ge+.5)/ue,It=Ao(1-Qe*Qe),Gn=Ge*2.39996;Kt=we(It*pt(Gn),Qe,It*ie(Gn)).multiplyScalar(Se*$(.86,1.04)*(B==="double"&&Ge%2?.5:1))}let tn=Mt(),_n=Mt()<.4;for(let[Qe,It]of[[1,1],[.93,.62],[.86,.4]])un({x:u,y:v,z:N,vx:Kt.x*Qe,vy:Kt.y*Qe,vz:Kt.z*Qe,size:It,life:B==="willow"?2.2+tn*.8:1.3+tn*.6,c:B==="willow"?16765562:B==="double"&&Ge%2?G:F,g:B==="willow"?1.5:.8,twinkle:_n})}}function*en(){let u=$(-3.5,8),v=$(-24,-18),N=$(4,6)-se.cloud*.8,B={x:u,y:.5,z:v};Mt()<.5&&Re("rocket",.4);for(let F=0;F<1;F+=ge/1.05)B.y=He(.5,N,1-(1-F)**2),B.x=u+ie(F*9)*.1,un({x:B.x,y:B.y,z:v,vx:$(-.15,.15),vy:-.6,vz:0,life:.45,c:16767392,size:.7}),yield 0;di(B.x,B.y,v)}function*xn(u){let v=u?18+Qs(Mt()*6):10+Qs(Mt()*4);for(let N=0;N<v;N++)zn.push({s:en(),w:0}),Mt()<(u?.5:.3)&&zn.push({s:en(),w:.25}),yield $(.9,2.2);Ks=$(3,6)}let zn=[],Qs=Math.floor;function hp(u){let v=k.sky||Ga,N=Tt.alt<-5&&se.rain<.25&&se.snow<.35&&se.fog<.4&&!v.storm&&!k.still,B=k.show||(e.debug?.show!=null?2:0);N&&B&&!A.s&&(Ks-=u)<=0&&(A.s=xn(B===2),A.w=0,k.show=0,e.shown?.()),N||(A.s=null),A.s&&Q(A,u);for(let ue=zn.length-1;ue>=0;ue--)Q(zn[ue],u),zn[ue].s||zn.splice(ue,1);gn=Ot(0,gn-u*1.6);let F=1-et((se.cloud-.6)/.4)*.45,G=0;for(let ue=Jn.length-1;ue>=0;ue--){let Se=Jn[ue];if(Se.age+=u,Se.age>Se.life){Jn.splice(ue,1);continue}let ke=Math.exp(-Se.drag*u);Se.vx*=ke,Se.vy=Se.vy*ke-Se.g*u,Se.vz*=ke,Se.x+=Se.vx*u,Se.y+=Se.vy*u,Se.z+=Se.vz*u;let Ge=Se.age/Se.life,at=Se.size*(1-Ge*Ge)*(Se.twinkle&&Ge>.5?.45+.55*mn(ie(Se.age*31)):1);ui.position.set(Se.x,Se.y,Se.z),ui.scale.setScalar(Ot(.01,at)),ui.updateMatrix(),Ct.setMatrixAt(G,ui.matrix),Ct.setColorAt(G,as.set(Ge<.06?16777215:Se.c).multiplyScalar(F)),G++}Ct.count=G,G&&(Ct.instanceMatrix.needsUpdate=!0,Ct.instanceColor.needsUpdate=!0)}function up(u,v,N){if(!u.asleep){if(u.away){K>u.away&&(u.away=0,u.root.visible=!0,u.pos.set(-4.6,0,.5),u.go(-2.2,.7,1.1),u.think=K+4,ht(u.pos,6));return}if(j&&j.seen&&!j.gone){if(u!==j.cargo){u.want=0,u.eat=null;let B=u.pos.x-j.pos.x,F=j.beam>.02&&rn(B,u.pos.z-j.pos.z)<.95&&!(u.chad&&Ie);F&&!u.busy?u.go(u.pos.x+(B<0?-.5:.5),et(u.pos.z,-.6,1.5),1.3):F||(u.goal=null),u.gaze=1,u.startled=1,Et(u,j.pos.x+.01,j.pos.z+.4)}return}if(u.gaze=0,De||k.stage===3&&!k.caught&&f&&rn(u.pos.x-f.pos.x,u.pos.z-f.pos.z)<.95){let B=u.pos.x-f.pos.x,F=u.pos.z-f.pos.z,G=rn(B,F)||1;G<1.25&&u.think<K&&(u.think=K+.5,u.go(et(u.pos.x+B/G*1.4+$(-.4,.4),-3.4,2.4),et(u.pos.z+F/G*1.1+$(-.4,.4),-1.3,1.5),1.9),Jt(u,2),u.startled=1,Mt()<.4&&u.jump(1.8));return}if(ae&&ae.includes(u)){u.startled=0;return}if(u.chad||(u.startled=0),u.seated&&!u.held&&!Ie){if(u.eat&&K>u.eat.until&&(u.eat=null),u.eat?Et(u,u.eat.x,Pe.z+.8):K>u.think&&(u.think=K+$(2.5,5),!u.joy&&!u.startled&&(u.pecks=K+$(1.2,2.4))),u.want=!u.startled&&!u.joy&&(u.eat||u.pecks>K)&&ie(K*3.4)>-.1?1:0,u.peck>.8&&Mt()<N*5){let B=u.pos.x+ie(u.h)*.36,F=u.pos.z+pt(u.h)*.36,G=S.k.grain.list.find(ue=>ue.landed&&rn(ue.x-B,ue.z-F)<.4);G&&(G.gone=!0),S.add("grain",B,.08,F,$(-.4,.4),$(.5,1),$(0,.4),1.6,{size:.8})}return}if(u.eat){let B=rn(u.eat.x-u.pos.x,u.eat.z-u.pos.z);if(K>u.eat.until)u.eat=null,u.want=0;else if(B>.22)u.busy||u.go(u.eat.x,u.eat.z,u.chad?.9:1.15),u.want=0;else{if(u.goal=null,u.want=ie(K*(u.chad?4.2:6)+v*1.7)>-.1?1:.1,u.want===1&&Mt()<N*5){let F=S.k.grain.list.find(G=>G.landed&&rn(G.x-u.pos.x,G.z-u.pos.z)<.55);F&&(F.gone=!0)}Mt()<N*.5&&(u.eat.x+=$(-.25,.25))}return}if(!(u.held||u.chad&&(!f.home&&!ns||Ie))){if(K>u.think)if(u.think=K+$(1.4,4.5),Mt()<.5){let F=u.chad?Pe:v>3?me[0].pos:u.home;u.go(et(F.x+$(-1.1,1.1),-3.5,2.5),et(F.z+$(-.6,.6),-1.4,1.5),$(.35,.7))}else u.pecks=K+$(.6,1.6);u.want=!u.busy&&u.pecks>K&&ie(K*8+v)>0?1:0}}}function dp(){let u=Ae().filter(v=>!v.held&&!v.away);for(let v=0;v<u.length;v++){for(let N=v+1;N<u.length;N++)pp(u[v],u[N],u[v].seated?.62:.42);if(u[0].seated&&v>0){let N=u[v].pos,B=N.x-Pe.x;N.z>Pe.z&&mn(B)<.5&&(N.x+=(B<0?-1:1)*.012)}if(ct.visible&&u[v].tub!=="in"&&u[v].tub!=="hop"&&Co(u[v].pos,Te,.56),!Ie||!u[v].chad){let N=f.pos,B=u[v].pos.x-N.x,F=u[v].pos.z-N.z,G=rn(B,F)||1,ue=u[v].chad?.45:.42;G<ue&&f.act!=="lift"&&(u[v].pos.x+=B/G*(ue-G)*.3,u[v].pos.z+=F/G*(ue-G)*.3);let Se=u[v].pos.x-2.75,ke=u[v].pos.z-1.2,Ge=rn(Se,ke)||1;if(Ge<.62&&(u[v].pos.x+=Se/Ge*(.62-Ge)*.4,u[v].pos.z+=ke/Ge*(.62-Ge)*.4),Ie){let at=u[v].pos.x-.45,Kt=u[v].pos.z-.45,tn=rn(at,Kt)||1;tn<1.05&&(u[v].pos.x+=at/tn*(1.05-tn)*.4,u[v].pos.z+=Kt/tn*(1.05-tn)*.4)}}}}function Co(u,v,N){let B=u.x-v.x,F=u.z-v.z,G=rn(B,F)||1;G<N&&(u.x+=B/G*(N-G)*.35,u.z+=F/G*(N-G)*.35+.002)}function fp(){if(M.pos.copy(Pe),M.held||Ie||f.act==="lift")return;let u=f.pos.x-Pe.x,v=f.pos.z-Pe.z,N=rn(u,v)||1;N<.52&&(f.pos.x+=u/N*(.52-N)*.4,f.pos.z+=v/N*(.52-N)*.4)}function pp(u,v,N){let B=u.pos.x-v.pos.x,F=u.pos.z-v.pos.z,G=rn(B,F)||1;if(G<N){let ue=(N-G)/G*.25;u.chad||(u.pos.x+=B*ue,u.pos.z+=F*ue),v.chad||(v.pos.x-=B*ue,v.pos.z-=F*ue)}}let er=new Set,Ya=we(-3.86,0,-2.75),xh=[[-.6,.8],[1.85,.75],[-.4,-.3],[1.2,1.35],[-.15,1.3]],tr=u=>u.chad?"chad":`hen${me.indexOf(u)}`,_h=()=>k.hour>=22||k.hour<8,Io=()=>k.hour>=6&&k.hour<8,Po=u=>_h()&&!(Io()&&er.has(u)),Nr=!1,Lo=0,Md=0,Do=(u,v,N=1)=>{for(let B=0;B<N;B++)S.add("zed",u.x+.15+B*.12,v+B*.16,u.z+.2,.1,.24,0,2.6,{g:0,sway:.18,spin:.4,r:0,flat:!0,size:.75+B*.25,grow:.25})},No=u=>Re(u.chad?Wa.indexOf("tall")<=k.form?Qn(["cluck","crow"]):k.form<2?"peep":"cluck":u===me[1]?"crow":me.indexOf(u)>2?"peep":"cluck",u===me[1]||u.chad?.5:.6);function Sd(u){u.asleep=!0,u.bedAt=u.upAt=0,Object.assign(u,{goal:null,eat:null,want:0,joy:0,startled:0,gaze:0,sail:0,pecks:0,faceH:void 0,bedH:$(-.6,.6)})}function yh(u){u.asleep=!1,u.bedAt=u.upAt=0,u.think=K+$(1,2.5),u.actAt=.7,u.sq.kick(1.4),Io()&&(er.add(tr(u)),e.woke?.(tr(u))),u.chad&&hi()}function mp(){_h()&&(Po("joe")&&!k.still&&(f.home=!0,f.pos.copy(Ya)),Ae().forEach((u,v)=>{Po(tr(u))&&(v?(u.pos.set(xh[v-1][0],0,xh[v-1][1]),u.h=$(-.7,.7)):u.seated||(u.pos.set(.45,0,.45),u.h=.2),Sd(u),u.sl=1)}))}function*gp(){f.hold(),f.do("yawn","yawn"),f.look=null,yield 2.4,f.do("idle","sleepy"),f.go(-3.1,-.9,.9),yield pe(f),f.go(Ya.x,Ya.z,.75),Lo=1,yield pe(f),f.home=!0,Nr=!1,f.goal=null,yield .25,Lo=0,Re("knock",.25),hi()}function*xp(){Lo=1,Re("knock",.3),yield .5,f.home=!1,f.pos.copy(Ya),f.h=.6,f.hold(),f.do("idle","sleepy"),f.look=null,f.go(-3.1,-.9,.8),yield pe(f),Lo=0,f.go(-1.9,.3,.8),yield pe(f),f.faceH=.25,f.do("yawn","yawn"),yield 2.5,f.do("wave",f.stage===3?"evilgrin":"smile"),rt("morning"),yield 1.8,hi()}function*_p(){for(;;){if(f.home){yield 1;continue}f.hold(),f.do("idle",f.stage===3?"sneak":"smile"),f.go($(-2.4,-.7),$(-.5,.7),.6),yield pe(f),f.faceH=.3,f.do(Qn(["wave","yawn"]),Qn(["smile","yawn"])),yield 2.4,f.do("idle","smile"),yield $(1,3)}}let ti=(()=>{let u=B=>{let F=Object.assign(document.createElement("canvas"),{width:128,height:112}),G=F.getContext("2d");G.fillStyle="#ffffff";for(let[Se,ke,Ge]of[[40,40,27],[70,32,30],[94,48,25],[66,56,30],[38,86,8],[27,101,5]])G.beginPath(),G.arc(Se,ke,Ge,0,7),G.fill();G.font="44px sans-serif",G.textAlign="center",G.textBaseline="middle",G.fillStyle="#000",G.fillText(B,67,47);let ue=new Os(F);return ue.colorSpace=Un,ue},v=new Pt(new xi(1.05,.92),ts(new En({fog:!1,toneMapped:!1,opacity:0}))),N={};return v.visible=!1,v.renderOrder=5,r.add(v),{m:v,who:null,t:0,next:2,start(B){let F=Qn(B.chad?["\u{1F33D}","\u2B50","\u{1F6F8}","\u{1F308}","\u{1F34E}"]:["\u{1F33D}","\u{1F41B}","\u{1F34E}","\u{1F33B}"]);v.material.map=N[F]??(N[F]=u(F)),v.material.needsUpdate=!0,this.who=B,this.t=0}}})();function yp(u){!j&&!os.s&&!k.still&&(Ae().forEach((B,F)=>{let G=tr(B),ue=Po(G);if(ue&&!B.asleep){if(B.chad?!f.home||B.held||B.tub:B.away)return;B.bedAt||(B.bedAt=K+(B.chad?1.5:$(1,9))),K>B.bedAt&&(F&&!B.bedGo&&(B.bedGo=K+6,B.eat=null,B.go(...xh[F-1],.5)),(!F||!B.busy||K>B.bedGo)&&(B.bedGo=0,Sd(B),B.chad&&hi()))}!ue&&B.asleep&&(B.upAt||(B.upAt=K+(B===me[1]?.6:$(1.5,7))),K>B.upAt&&(yh(B),B===me[1]&&Re("crow",.45)))}),Po("joe")&&!f.home&&!Nr&&!M.held&&(Nr=!0,hi()),!Po("joe")&&f.home&&!f.up&&(f.up=!0,Ee=xp(),xe=M.asleep?.2:$(1,3)),f.home||(f.up=!1)),p.door.rotation.y=zt(p.door.rotation.y,-1.9*Lo,6,u);let N=Ae().filter(B=>B.asleep);if((Md-=u)<0){if(Md=$(1,2.2),N.length){let B=Qn(N);B!==ti.who&&Do(B.pos,B.height+.05)}f.home&&Mt()<.6&&Do(we(-3.6,0,-2.6),2.6,2)}if(ti.who){let B=ti.who,F=(ti.t+=u)/4.6;if(F>=1||!B.asleep)ti.who=null,ti.m.visible=!1,ti.next=$(1.5,4);else{let G=bs(F,.2);ti.m.visible=!0,ti.m.material.opacity=G*.92,ti.m.scale.setScalar(.55+G*.35),ti.m.position.set(B.pos.x+.42,B.height+.42+ie(K*1.4)*.03,B.pos.z+.1),ti.m.quaternion.copy(o.quaternion)}}else N.length&&(ti.next-=u)<0&&ti.start(Mt()<.5&&M.asleep?M:Qn(N))}let Za=new $s(120,5),nr={on:null,s:null,w:0},ir={s:null,w:0},Ja={s:null,w:0},Uo=0,sr=0,bd=(u,v)=>{let N=je(D(Ce(.15,.14,.21,u,{detail:1}),0,.16,-.02),D(Ce(.115,.11,.12,u,{detail:1}),0,.29,.17),D(Ce(.022,.018,.016,15043210,{detail:0,jitter:0}),0,.285,.29));for(let B of[-1,1])N.add(D(hn(.02,_e.ink),B*.062,.32,.262),D(Ce(.05,.035,.09,v,{detail:0}),B*.09,.04,.06));return N},vp={rabbit(){let u=bd(15786703,14732466);for(let v of[-1,1])u.add(D(Ce(.034,.14,.024,15786703,{detail:1}),v*.05,.48,.13,-.16,0,v*-.16),D(Ce(.018,.1,.014,15771808,{detail:1}),v*.052,.48,.152,-.16,0,v*-.16));return u.add(D(Ce(.06,.06,.06,16777215,{detail:1}),0,.2,-.23)),u},mouse(){let u=bd(11117480,14264736);for(let v of[-1,1])u.add(D(Ce(.07,.07,.02,13219e3,{detail:1}),v*.09,.4,.14));return u.add(Lt([0,.1,-.2],[.05,.2,-.45],.014,14264736,4)),u.scale.setScalar(.72),u},frog(){let v=je(D(Ce(.16,.11,.17,6273098,{detail:1}),0,.12,0),D(Ce(.13,.07,.1,13232026,{detail:1}),0,.09,.09));for(let N of[-1,1])v.add(D(Ce(.05,.05,.05,6273098,{detail:1}),N*.08,.23,.07),D(hn(.026,_e.ink),N*.082,.24,.108),D(Ce(.05,.05,.12,4889658,{detail:0}),N*.16,.06,-.04,0,N*.5));return v},hedgehog(){let u=je(D(Ce(.12,.11,.18,15255968,{detail:1}),0,.13,.06),D(hn(.024,_e.ink),0,.13,.25));for(let v of[-1,1])u.add(D(hn(.016,_e.ink),v*.05,.18,.2));for(let v=0;v<34;v++){let N=(wt(v,1,1)-.5)*2.9,B=wt(v,1,2)*2-.55,F=we(ie(N),pt(N),0).multiplyScalar(pt(B*.8)).add(we(0,0,-ie(B))).normalize(),G=Bn(.035,.15,4,v%3?8017216:6044974,{jitter:0});G.position.set(F.x*.13,.13+F.y*.12,-.04+F.z*.17),G.quaternion.setFromUnitVectors(we(0,1,0),F),u.add(G)}return u}},Ur={},Mp=u=>(Ur[u]||(Ur[u]=je(on(vp[u](),{ink:.012})),n&&ai(Ur[u]),Ur[u].visible=!1,r.add(Ur[u])),Ur[u]),Hi=(()=>{let u=je(D(Ce(.13,.12,.19,5214160,{detail:1}),0,0,0),D(Ce(.1,.08,.13,16769720,{detail:1}),0,-.045,.04),D(Ce(.1,.1,.1,5214160,{detail:1}),0,.09,.17),D(Bn(.03,.09,4,_e.beak,{jitter:0}),0,.08,.3,lt/2),D(ut(.1,.02,.2,3500190),0,.02,-.25,.2));for(let v of[-1,1]){u.add(D(hn(.018,_e.ink),v*.06,.115,.245));let N=zi("wing",v*.1,.05,0,D(Ce(.17,.02,.09,3500190,{detail:1}),v*.15,0,0));N.userData.side=v,u.add(N)}return on(u,{ink:.012}),n&&ai(u),u.visible=!1,r.add(u),u})();function*wd(u){let v=u.x>0?-1:1,N=u.clone(),B=we(u.x+v*2.4,u.y+.5,Tn(u.z+2.6,-1)),F=we(u.x+v*9,u.y+3.4,u.z-3);Hi.visible=!0,Re("chirp",.6);for(let G=0;G<1;G+=ge/3.4){let ue=N.clone().lerp(B,Tn(1,G*1.6)).lerp(B.clone().lerp(F,G),G);ue.y+=ie(G*15)*.09,Mn.copy(ue).sub(Hi.position),Hi.position.copy(ue),G>.01&&(Hi.rotation.y=ws(Hi.rotation.y,Dn(Mn.x,Mn.z),8,ge)),Hi.children.forEach(Se=>{Se.userData.side&&(Se.rotation.z=Se.userData.side*ie(K*24)*.8)}),yield 0}Hi.visible=!1}function*Sp(u,v,N){let B=Mp(u),F=v>0?1:-1;nr.on=u,B.visible=!0;let G=v,ue=N,Se=-F*.3,ke=u==="hedgehog"?.95:1,Ge=function*(at,Kt,tn,_n){let Qe=G,It=ue,Gn=Dn(at-Qe,Kt-It);Re("boing",.25);for(let Sn=0;Sn<1;Sn+=ge/_n){Se=ws(Se,Gn,14,ge),G=He(Qe,at,Sn),ue=He(It,Kt,Sn);let Rs=ie(Sn*lt)*tn,Hr=1+(Rs/(tn||1)-.4)*.22;B.position.set(G,Rs,ue),B.rotation.set((Sn-.5)*.5,Se,0),B.scale.set(ke*(1.1-Hr*.1),ke*Hr,ke),yield 0}};sr=1,yield*Ge(v+F*.1,N+.35,.5,.42),B.scale.setScalar(ke);for(let at=0;at<1;at+=ge/1.5)Se=ws(Se,ie(at*6)*.5,5,ge),B.rotation.set(0,Se,ie(at*12)*.05),B.scale.y=ke*(1+ie(at*19)*.03),yield 0;if(u==="frog"&&Re("ribbit",.4),u==="hedgehog"){let at=G,Kt=ue;for(let tn=0;tn<1;tn+=ge/2.6)G=at+F*tn*1.9,ue=Kt-tn*.5,Se=ws(Se,F*1.8,6,ge),B.position.set(G,0,ue),B.rotation.set(0,Se,ie(tn*40)*.07),yield 0}else for(let at=0;at<4;at++)yield*Ge(G+F*.62,ue-.16,.32,.36),yield .05;p.poke.value.x=G,p.poke.value.y=ue,sr=.8,Re("rustle",.3);for(let at=0;at<1;at+=ge/.25)B.scale.setScalar(ke*Ot(.01,1-at)),yield 0;B.visible=!1,nr.on=null}function*bp(u,v){Fo.setFromCamera(new be(u/Si*2-1,1-v/hs*2),o);let N=Fo.ray.at(24,we()),B=u>Si/2?-1:1;for(let F=0;F<1;F+=ge/1.1){N.x+=B*ge*7,N.y-=ge*2.1;for(let G=0;G<2;G++)un({x:N.x+$(-.05,.05),y:N.y+$(-.05,.05),z:N.z,vx:B*.6,vy:-.1,vz:0,g:.1,life:.7,size:.8,c:G?13623551:16774080});yield 0}}let Fo=new yr,$a=(u,v,N,B,F)=>{for(let G=0;G<N;G++)S.add(u,v.x+$(-B,B),v.y+$(-B,B)*.6,v.z+$(0,B),$(-.4,.4),$(-.2,.8),$(0,.5),$(1.2,2.4),{g:3,drag:1.5,sway:.4,...F})},wp={tree(u,v){if(u.busy=1.6,u.swing.kick(.62),Re("rustle",.5),Ci*u.snow>.3){Ed(u,v,1);return}$a("leaf",v,7,.8*u.size,{g:1.6});let N=p.apples.filter(B=>B.tr===u&&B.state==="on");for(let B=0;B<2&&N.length;B++){let F=N.splice(Math.floor(Mt()*N.length),1)[0];F.state="wait",F.t=.2+B*.3}!ir.s&&!me[0].asleep&&Mt()<.6&&(Hi.position.copy(v),ir.s=wd(v),ir.w=.15)},pine(u,v){u.busy=1.4,u.swing.kick(.5),Re("rustle",.35),Ci*u.snow>.3?Ed(u,v,.8):$a("leaf",v,5,.6,{g:1.6})},pumpkin(u){u.busy=1.1,u.swing.kick(3.4),u.puff.kick(-1.6),Re("thock",.5)},can(u){u.busy=1.3,u.swing.kick(2.6),Re("tink",.35),ei("water")},fire(u){u.busy=.8,Rd()&&ei(Mt()<.5?"guitar":"roast"),ls>.1?(zr=1,Re("crackle",.5),Sh(16)):(u.puff.kick(-1),Re("thock",.3),ht(Ln,5,"dust",.7))},trough(u,v){u.busy=.8,ei("water"),u.puff.kick(-1.2),Re("plop",.45);for(let N=0;N<14;N++)S.add("drop",v.x+$(-.4,.4),.35,v.z,$(-.7,.7),$(1.2,2.4),$(0,.7),1,{splash:!0,size:1.1})},barn(u,v){u.busy=1.6;let N=Ci*u.snow>.3;if(N){u.snow=0;let B=we(-3.7,2.7,-2.6);for(let F=0;F<34;F++)S.add("snow",B.x+$(-1.6,1.4),B.y+$(-.5,.5),B.z+$(-.6,.4),$(-.3,.5),$(-.4,.3),$(.2,1),$(1,1.8),{size:$(.8,2.2),g:6});Re("whoosh",.4)}if(f.home&&!f.up){Io()?(er.add("joe"),e.woke?.("joe"),Re("knock",.5),u.puff.kick(1)):(u.puff.kick(-.5),u.swing.kick(.12),Do(we(-3.6,0,-2.6),2.6,3),Re("snore",.6));return}u.puff.kick(.9),Re("knock",.5),!N&&Mt()<.6&&Re("moo",.45)}};function Ed(u,v,N){u.snow=0,$a("snow",v,16,.8*N,{size:1.3,g:5,sway:0})}function Td(u){u.asleep||u.held||(u.pokes=(u.pokes||[]).filter(v=>K-v<2.6),u.pokes.push(K),u.pokes.length>=3?(u.pokes=[],ei("cuddle",u)):u.pokes.length===1&&ci!=="cuddle"&&!(is&&is.name==="cuddle")&&ei("feed"))}function Ep(u){if(u!==j?.cargo&&Td(u),!(u.lock>K||u.held)){if(u.lock=K+1.1,u.asleep){Io()?(yh(u),No(u),u===me[1]&&me.forEach(v=>{v.asleep&&(v.upAt=K+$(.8,2.5),er.add(tr(v)),e.woke?.(tr(v)))})):(u.nudge(),Do(u.pos,u.height+.05),Re("snore",.3));return}No(u),u!==j?.cargo&&(u.busy||st(u,0),u===me[1]?(u.gaze=1,u.lock=K+1.8,u.crowTo=K+1.1,u.sq.kick(1.6)):(u.jump(1.9),Jt(u,2)))}}function Tp(u,v){if(!Si||!f)return"";o.updateMatrixWorld();let N=(Qe,It,Gn=20)=>{let Sn=o.position.distanceTo(Qe);Ii.copy(Qe).project(o);let Rs=It/(Math.tan(o.fov*lt/360)*Sn)*hs*.5;return rn((Ii.x+1)*.5*Si-u,(1-Ii.y)*.5*hs-v)/Ot(Gn,Rs)},B=null,F=1;for(let Qe of me){if(Qe.away||Qe.held)continue;let It=N(we(Qe.root.position.x,Qe.root.position.y+Qe.height*.5,Qe.root.position.z),Qe.height*.7,22);It<F&&(F=It,B=Qe)}let G=null;for(let Qe of p.pieces){let It=we(Qe.g.position.x,Qe.g.position.y+Qe.h,Qe.g.position.z),Gn=N(It,Qe.r,14),Sn=Qe.r<.6;Gn<1&&(!G||Sn&&G.o.r>=.6||Sn===G.o.r<.6&&Gn<G.d)&&(G={o:Qe,c:It,d:Gn})}if(B&&!(G&&G.o.r<.6&&G.d<F))return Ep(B),tr(B)==="hen1"?"rooster":me.indexOf(B)>2?"chick":"hen";if(G)return G.o.busy<=0&&wp[G.o.kind](G.o,G.c),G.o.kind;if(ct.visible&&N(we(Te.x,.3,Te.z),.42,18)<1)return M.tub||(Re("thock",.35),nt()&&ei("nap")),"bucket";if(N(p.sails.position,.95)<1)return Uo<1&&(Uo=9,Re("whoosh",.35)),"mill";if(N(we(-2.1,1.1,-2.55),.2,18)<1)return Oo<.2&&(Oo=1,Re("tink",.25)),"lantern";Fo.setFromCamera(new be(u/Si*2-1,1-v/hs*2),o);let ue=Fo.ray.origin,Se=Fo.ray.direction,ke=Se.y<-.001?-ue.y/Se.y:99,Ge=ue.x+Se.x*ke,at=ue.z+Se.z*ke;if(ke<40&&at>-7){if(Va(Ge,at)<1.1){ht(we(Ge,0,at),4,"dust",.8);{let Qe=me.filter(It=>!It.asleep&&!It.away&&!It.held&&!It.eat&&!j&&!De).sort((It,Gn)=>rn(It.pos.x-Ge,It.pos.z-at)-rn(Gn.pos.x-Ge,Gn.pos.z-at))[0];Qe&&(Qe.go(et(Ge,-3.4,2.4),et(at,-1.3,1.6),1.1),Qe.think=K+3,Qe.pecks=K+3)}return"yard"}if(sr<.15){if(p.poke.value.set(Ge,at,0,0),sr=1,Re("rustle",.35),me[0].asleep||Tt.alt<-7)for(let Qe=0;Qe<6;Qe++)S.add("fly",Ge+$(-.4,.4),.2,at+$(-.3,.3),$(-.3,.3),$(.2,.6),$(-.2,.2),$(2,4),{g:0,sway:.4,flat:!0});!me[0].asleep&&!nr.s&&Ci<.3?(nr.s=Sp(Qn(se.rain>.1?["frog"]:["rabbit","rabbit","frog","hedgehog"]),et(Ge,-4.4,4.4),et(at,-2,2.3)),nr.w=.12):Ci>=.3&&$a("snow",we(Ge,.2,at),8,.3,{size:.8,sway:0})}return"grass"}let Kt=null,tn=1;for(let Qe of p.clouds)if(Qe.visible){let It=N(Qe.position,1.9*Qe.scale.x,16);It<tn&&(tn=It,Kt=Qe)}if(Kt){let Qe=Kt.userData;if(!(Qe.rush>.3)&&(Qe.rush=2.6,(Qe.sq??(Qe.sq=new $s(90,5))).kick(-1.6),Re("whoosh",.2),se.rain>.1))for(let It=0;It<12;It++)S.add("drop",Kt.position.x+$(-1.5,1.5),Kt.position.y-.8,Kt.position.z,0,-1,0,1.5,{size:4});return"cloud"}let _n=we().copy(Tt.alt<-2?l.moonAt.value:l.sunAt.value).normalize().multiplyScalar(60).add(o.position);if((Tt.alt<-2||l.sunAt.value.z<0)&&N(_n,3,20)<1){if(mn(Za.v)<.2){Za.kick(2.2),Re("sparkle",.35);let Qe=we().copy(_n).sub(o.position).multiplyScalar(.35).add(o.position);for(let It=0;It<10;It++)un({x:Qe.x,y:Qe.y,z:Qe.z,vx:ie(It*.63)*2.2,vy:pt(It*.63)*2.2,vz:0,g:0,life:.9,size:.7,c:16773296})}return Tt.alt<-2?"moon":"sun"}return Tt.alt<-5&&!Ja.s?(Ja.s=bp(u,v),Ja.w=0,Re("sparkle",.35)):Tt.alt>=-5&&!ir.s&&(Hi.position.set(u>Si/2?5:-5,4.4,-7),ir.s=wd(Hi.position.clone()),ir.w=0),"sky"}let Oo=0;function Ap(u){Uo=zt(Uo,0,.9,u),Oo=zt(Oo,0,1.4,u),sr=zt(sr,0,1.7,u),p.poke.value.z=sr*1.4,p.poke.value.w+=u,Za.step(u);for(let v of p.pieces){if(v.busy-=u,v.snow=Tn(1,v.snow+u/45),!v.busy&&!v.swing.v)continue;v.g.rotation.z=v.turn+v.swing.step(u)*(v.kind==="tree"||v.kind==="pine"?1:.8);let N=v.puff.step(u)+(v.kind==="barn"&&f.home?ie(K*1.3)*.008:0);v.g.scale.set(v.size*(1-N*.4),v.size*(1+N),v.size*(1-N*.4))}{let v=Ci*p.house.snow;p.cap.visible=v>.12,p.cap.scale.set(1,He(.95,1,et(v)),1)}for(let v of p.clouds)v.userData.rush&&(v.userData.rush=zt(v.userData.rush,0,.7,u),v.userData.sq.step(u));for(let v of[nr,ir,Ja])v.s&&Q(v,u);me.forEach(v=>{v.crowTo&&K>v.crowTo?(v.crowTo=0,v.gaze=0):v.crowTo&&(v.gaze=1)}),p.apples.forEach((v,N)=>{v.t-=u;let B=v.size,F=1;if(v.state==="on"||v.state==="wait"||v.state==="grow")v.tr.g.updateWorldMatrix(!1,!1),v.pos.copy(v.on),v.tr.g.localToWorld(v.pos),v.state==="wait"&&v.t<0&&(v.state="fall",v.t=$(12,18),v.v.set($(-.5,.5),.3,$(.5,1.1))),v.state==="grow"&&(F=et(1+v.t/4),(v.t<-4||F>=1&&v.t>0)&&(v.state="on"),F=et(-v.t/4),F>=1&&(v.state="on"));else{v.v.y-=9*u,v.pos.addScaledVector(v.v,u);let G=Ir(v.pos.x,v.pos.z)+.09*B;v.pos.y<G&&(v.pos.y=G,v.v.y<-1.2&&Re("thock",.12),v.v.y=v.v.y<-.8?v.v.y*-.38:0,v.v.x*=1-Tn(1,u*1.4),v.v.z*=1-Tn(1,u*1.4)),F=et(v.t),v.t<0&&(v.state="grow",v.t=0)}ne.position.copy(v.pos),ne.rotation.set(v.pos.z*8,0,-v.pos.x*8),ne.scale.setScalar(Ot(.001,B*F*(Ci>.4&&v.state!=="fall"?.001:1))),ne.updateMatrix(),p.red.setMatrixAt(N,ne.matrix),ne.scale.setScalar(1),ne.rotation.set(0,0,0)}),p.red.instanceMatrix.needsUpdate=!0}let Fr=we(-2.75,.3,-6.4),Or={on:"",up:0},ja=on(je(Lt([0,0,0],[0,5.1,0],.04,15262940),D(Ce(.08,.08,.08,_e.gold,{detail:1}),0,5.14,0)),{ink:.012});D(ja,Fr.x,Fr.y,Fr.z),ja.visible=!1,r.add(ja);function Rp(u){let v=u==="cn"?480:640,N=320,B=Object.assign(document.createElement("canvas"),{width:v,height:N}),F=B.getContext("2d"),G=(Se,ke,Ge,at,Kt,tn)=>{F.beginPath();for(let _n=0;_n<at*2;_n++){let Qe=tn+_n*lt/at,It=_n%2?Ge*Kt:Ge;F.lineTo(Se+ie(Qe)*It,ke-pt(Qe)*It)}F.closePath(),F.fill()};if(u==="cn"){F.fillStyle="#ee1c25",F.fillRect(0,0,v,N),F.fillStyle="#ffff00",G(80,80,48,5,.382,0);for(let[ke,Ge]of[[10,2],[12,4],[12,7],[10,9]])G(ke*16,Ge*16,16,5,.382,Dn(5-ke,Ge-5));return B}F.fillStyle="#00008b",F.fillRect(0,0,v,N),F.save(),F.beginPath(),F.rect(0,0,320,160),F.clip();let ue=(Se,ke)=>{F.strokeStyle=Se,F.lineWidth=ke,F.beginPath(),F.moveTo(0,0),F.lineTo(320,160),F.moveTo(320,0),F.lineTo(0,160),F.stroke()};ue("#fff",32),F.save(),F.beginPath();for(let[Se,ke]of[[[160,80],[0,80],[0,160],[160,160]].slice(0,0)].filter(Ge=>Ge.length))F.moveTo(Se,ke);for(let Se of[[0,80,0,160],[320,80,320,0],[160,0,0,0],[160,160,320,160]])F.moveTo(160,80),F.lineTo(Se[0],Se[1]),F.lineTo(Se[2],Se[3]),F.closePath();F.clip(),ue("#e4002b",21.4),F.restore(),F.fillStyle="#fff",F.fillRect(0,53.3,320,53.4),F.fillRect(133.3,0,53.4,160),F.fillStyle="#e4002b",F.fillRect(0,64,320,32),F.fillRect(144,0,32,160),F.restore(),F.fillStyle="#fff",G(160,240,48,7,4/9,0);for(let[Se,ke,Ge,at]of[[480,320*5/6,320/14,7],[400,140,320/14,7],[480,320/6,320/14,7],[480+640/9,320*89/240,320/14,7],[512,320*13/24,320/24,5]])G(Se,ke,Ge,at,at===5?.382:4/9,0);return B}let Hn=null;function Cp(u){let v=k.sky&&k.sky.flag||"";if(v!==Or.on&&(Or.on=v,Or.up=As?0:.35,Hn&&(Hn.removeFromParent(),Hn.geometry.dispose(),Hn.material.map.dispose(),Hn.material.dispose(),Hn=null),ja.visible=!!v,v)){let F=new Os(Rp(v));F.colorSpace=Un,F.anisotropy=4;let G=v==="cn"?1.65:2;Hn=new Pt(new xi(G,v==="cn"?1.1:1,16,4).translate(G/2,0,0),new Cn({map:F,side:nn,roughness:.9,emissive:16777215,emissiveMap:F,emissiveIntensity:.22})),Hn.userData.len=G,Hn.frustumCulled=!1,n&&ai(Hn),r.add(Hn)}if(!Hn)return;Or.up=Tn(1,Or.up+u/14),Hn.position.set(Fr.x+.04,Fr.y+He(1.6,4.5,Yn(Or.up)),Fr.z);let N=Hn.geometry.attributes.position,B=Hn.userData.len;for(let F=0;F<N.count;F++){let G=N.getX(F)/B,ue=Tn(1,G*1.6);N.setZ(F,ie(G*7-K*3.2)*.13*ue)}N.needsUpdate=!0,Hn.rotation.z=-.1+ie(K*.9)*.03}let Ip=[16742946,16758062,16773280].map(u=>new En({color:u,fog:!1,toneMapped:!1})),Br=je(...[[0,0,.17,.52,0],[.09,.03,.1,.32,0],[-.09,.02,.1,.36,0],[.01,.07,.11,.36,1],[0,.11,.06,.2,2]].map(([u,v,N,B,F])=>{let G=D(new Pt(new Bs(N,B,6).translate(0,B/2,0),Ip[F]),u,.08,v);return G.userData.r=$(0,6),G}));D(Br,Ln.x,0,Ln.z);let vh=D(new Pt(new cn(.13,1).scale(1.2,.4,1.2),new En({color:16734750,fog:!1})),Ln.x,.05,Ln.z),Ad=D(new Vs(16747068,0,6.5,1.35),Ln.x+.05,.75,Ln.z+.15);n&&ai(Br),r.add(Br,vh,Ad);let ls=0,zr=0,Mh=()=>Tt.alt<.5&&se.rain<.15&&se.snow<.5&&!k.still?f.home||M.asleep&&_h()?.3:1:0,Rd=()=>Mh()===1,Sh=u=>{for(let v=0;v<u;v++)S.add("spark",Ln.x+$(-.1,.1),$(.3,.5),Ln.z+$(-.08,.1),$(-.2,.2),$(.6,1.5),$(-.1,.1),$(.8,1.8),{g:-.1,sway:.5,drag:.6})};function Pp(u){ls=As?zt(ls,Mh(),1.2,u):Mh(),zr=zt(zr,0,2,u);let v=ls>.03;Br.visible=ls>.36,vh.visible=v,L.visible=v;let N=.88+ie(K*11)*.06+ie(K*17.3)*.05;Br.children.forEach((B,F)=>{let G=K*(5+F*.7)+B.userData.r,ue=et((ls-.3)/.7)*(1+zr*.5);B.scale.set(ue*(1+ie(G*1.3)*.12),ue*(.9+ie(G*1.9)*.2),ue),B.rotation.set(0,G*.2,ie(G)*.13-se.wind*.2)}),vh.scale.setScalar(.85+N*.15),Ad.intensity=ls*N*(7+zr*5),L.material.opacity=ls*N*(.5+zr*.2),Br.visible&&(Mt()<u*4&&Sh(1),Mt()<u*.35&&Re("crackle",.15))}let Cd=new it(8359167),Lp=new it(5924040),Dp=new it(16753958),Np=we(-.3,.37,-.88),Up=g.color.clone(),rr={sky:d.color.clone(),earth:d.groundColor.clone(),sun:h.color.clone()},or=0,cs=new it,Id=new it,Tt={power:3,fill:1.5,front:.95,dir:we(-4,8,6),evil:0,dark:0,alt:45},As=!1;function Pd(u){let v=k.sky||Ga,N=As?1-Math.exp(-1.6*u):1,B=k.caught||k.stage===3?"evil":k.stage===2?"hungry":"";Tt.alt=He(Tt.alt,et(v.alt,-18,62),N);let F=(v.az??(v.south?90-180*v.track:90+180*v.track))*lt/180,G=ie(F)>.001,ue=yd[G?"am":"pm"],Se=0;for(;Se<ue.length-2&&Tt.alt>ue[Se+1].alt;)Se++;let ke=ue[Se],Ge=ue[Se+1],at=et((Tt.alt-ke.alt)/(Ge.alt-ke.alt)),[Kt,tn]=mv[B]||[Id,0],_n=et((se.cloud-.35)/.65),Qe=et((Tt.alt+4)/5),It=et((-Tt.alt-2)/7),Gn=.5-.5*pt(v.moon*lt*2),Sn=(Rn,il,sl,rl=1)=>{cs.copy(ke[il]).lerp(Ge[il],at);let cr=cs.r*.3+cs.g*.55+cs.b*.15;cs.lerp(Id.setRGB(cr*.62,cr*.68,cr*.77),_n*sl),tn&&cs.lerp(Kt,tn*rl*(.45+.55*Ot(Qe,.25))),Rn.lerp(cs,N)};Sn(l.top.value,"top",.75,.8),Sn(l.mid.value,"mid",.75),Sn(l.low.value,"low",.8),Sn(l.sunC.value,"sun",0,0),Sn(rr.sky,"sky",.5,.5),Sn(rr.earth,"earth",.5,.4),Sn(rr.sun,"sun",.7,.5),Sn(r.fog.color,"fog",.7,.7),Tt.power=He(Tt.power,He(ke.power,Ge.power,at)*(1-_n*.6-se.rain*.15)*He(1,.72+.5*Gn,It),N),Tt.fill=He(Tt.fill,He(ke.fill,Ge.fill,at)*(1-se.rain*.08),N),Tt.front=He(Tt.front,He(ke.front,Ge.front,at),N);let Rs=Tt.alt*lt/180,Hr=Math.exp(-((Tt.alt/7)**2));Tt.alt>-4.5?Mn.set(pt(Rs)*pt(F),Ot(.28,ie(Rs)),pt(Rs)*ie(F)):Mn.set(.1,.74,-.66);let tl=!n&&!G;tl&&Tt.alt>-4.5&&Mn.lerp(Np,sh.smoothstep(40-Tt.alt,0,25)),Tt.dir.lerp(Mn.normalize().multiplyScalar(11),N),h.intensity=Tt.power+J*2,d.intensity=Tt.fill+J*1.6+gn*.5,g.intensity=Tt.front;let Fd=tl?1-_n*_n:0,Ho=Fd*.95*Math.exp(-((Tt.alt/9)**2))*et((Tt.alt+5)/5),Od=et((Tt.alt+.6)/2.4);or=Fd*Hr*et((Tt.alt+6.5)/5);let kp=G?0:et(-Tt.alt/3),Bd=tl?et((Tt.alt+7)/3):0;d.color.copy(rr.sky).lerp(Cd,.75*Ho),d.groundColor.copy(rr.earth).lerp(Lp,.7*Ho),g.color.copy(Up).lerp(Cd,.3*Ho).lerp(rr.sky,.8*kp),h.color.copy(rr.sun).lerp(Dp,.6*Ho),g.intensity*=1+.55*or,d.intensity*=He(1,He(1.25,1,Od),Bd)*(1+.14*or),h.intensity*=He(1,He(.12,(1+1.3*or)*(1+.55*Ho),Od),Bd),h.position.copy(Tt.dir).multiplyScalar(1.7),l.sunAt.value.set(tl?Tt.alt*.004-.2:et(pt(F)*.08,-.035,.035)-.005,(Tt.alt+1)*.0155-.068,G?1:-1),l.moonAt.value.set(0,.092,-1),l.dusk.value=G?0:Hr,l.day.value=Qe,l.night.value=G?It:et((-Tt.alt-4.5)/8),l.clear.value=(1-_n*.94)*(1-se.fog*.95);for(let Rn of["low","mid","top"])se.fog>.02&&l[Rn].value.lerp(r.fog.color,se.fog*(Rn==="top"?.6:.95));l.phase.value=v.moon,l.pulse.value=1+Ot(-.3,Za.x),l.south.value=v.south?-1:1,l.time.value=K,l.flash.value=J,l.moonlight.value=Gn;let Gr=Ot(It,_n*.35),nl=.94+ie(K*9)*.03+ie(K*23)*.02;x.intensity=(11*Gr+Oo*14)*nl,b.intensity=4.2*It+_n*.8;{let Rn=f.home?M.pos:f.pos;b.position.set(Rn.x+.25,1.55,Rn.z+1.5)}E.material.color.setRGB(He(.45,1,Gr),He(.4,.8,Gr),He(.35,.42,Gr)),_.material.opacity=zt(_.material.opacity,Gr*(f.home?.6:1),3,u),R.forEach(Rn=>{Rn.material.opacity=_.material.opacity*Rn.userData.k*nl}),Ci=As?zt(Ci,v.cover||0,.8,u):v.cover||0,p.grassMat.emissive.setRGB(.5,.56,.64).multiplyScalar(Ci*He(.3,1,Qe)),Tt.evil=He(Tt.evil,B==="evil"?1:0,N),m.color.set(16753736).lerp(cs.set(16738890),Tt.evil),m.intensity=(Tt.evil*4.5+(1-Tt.evil)*Gr*(f.home?3:6.5))*nl,D(m,-3.75,1.7,-2.1),j&&j.beam>.02&&(m.color.set(10354632),m.intensity=j.beam*9*nl,m.position.set(j.pos.x,1.2,j.pos.z));{let Rn=11.4*((e.debug?.far??ka)-1);r.fog.near=He(13,7,se.fog)+Rn,r.fog.far=He(He(46,34,se.rain),17,se.fog)+Rn}md.color.set(16777215).lerp(l.sunC.value,Hr*.55).lerp(cs.set(7766170),_n*.8).multiplyScalar(He(.3,1,Qe)),md.emissive.copy(l.mid.value).multiplyScalar(He(.5,.75,Qe)),p.clouds.forEach((Rn,il)=>{let sl=et((se.cloud*11+(se.cloud>.08?1:0)-il)*1.5);Rn.visible=sl>.02;{let rl=Rn.userData.sq?Rn.userData.sq.x:0,cr=Rn.userData.s*Ot(.01,sl)*(1+_n*.35);Rn.scale.set(cr*(1-rl*.6),cr*(1+rl),cr)}})}let Si=0,hs=0,ar=Tn(2,devicePixelRatio||1),lr=n?gv(s):null,ni=null,bh=!1,Fp=1.45;function Ld(){let u=i.clientWidth,v=i.clientHeight;if(!(!u||!v||u===Si&&v===hs)){if(Si=u,hs=v,n){let N=devicePixelRatio||1,B=Ot(1,Math.round(Fp*N))/N,F=Math.ceil(u/B),G=Math.ceil(v/B);s.setPixelRatio(1),s.setSize(F,G,!1),lr.size(F,G),Object.assign(t.style,{width:`${F*B}px`,height:`${G*B}px`,imageRendering:"pixelated"}),o.aspect=F/G}else s.setPixelRatio(ar),s.setSize(u,v,!1),ni&&Dd(u,v),o.aspect=u/v;o.updateProjectionMatrix()}}let Dd=(u,v)=>{ni.size(u*ar,v*ar),ni.u.wide.value=1.8*ar},Op=()=>{if(n)return lr.render(r,o);if(or<.03||bh)return ni?.dispose(),ni=null,s.render(r,o);if(!ni){if(!s.extensions.has("EXT_color_buffer_float")&&!s.extensions.has("EXT_color_buffer_half_float"))return bh=!0,s.render(r,o);ni=xv(s);let u=s.getSize(new be);Dd(u.x,u.y)}Pr.copy(l.sunAt.value).normalize().multiplyScalar(40).add(o.position).project(o),ni.u.sunP.value.set((Pr.x+1)/2,(Pr.y+1)/2),ni.u.k.value=.75*or,ni.u.haze.value=.16*or,ni.render(r,o)},Ii=we(),Bo=(u,v,N,B)=>{Ii.set(u,v,N).project(o);let F=(1-Ii.y)*.5*hs,G=(Ii.x+1)*.5*Si;return Ii.set(u,B,N).project(o),{x:G,y:F,h:F-(1-Ii.y)*.5*hs}};function Ka(u){if(ge=u,K+=u,Ld(),Ee&&!k.still){let G=0;for(typeof xe=="number"&&(xe-=u);G++<4&&(typeof xe=="function"?xe():xe<=0)&&(xe=Ee.next().value??0,xe!==0););}[M,...me].forEach((G,ue)=>{up(G,ue,u),G.faceH!==void 0&&!G.busy&&(G.h=ws(G.h,G.faceH,7,u)),G.busy&&(G.faceH=void 0)}),Ie?(M.pos.set(.45,0,.45),M.goal=null,M.shake=M.asleep?0:.6,Mt()<u*.5&&M.jump(1.5)):M.shake=0,f.faceH!==void 0&&!f.busy&&(f.h=ws(f.h,f.faceH,7,u)),f.busy&&(f.faceH=void 0),yp(u),Ap(u),dp(),Ae().forEach(G=>{!G.held&&!G.seated&&Co(G.pos,Ln,.55)}),f.seat||(Co(f.pos,Ln,.52),Co(f.pos,li,.34)),Pp(u),ct.visible&&Co(f.pos,Te,.66),M.seated&&fp(),f.update(u,K);{let G=He(1,.66,et((-1.2-f.pos.z)/1.7));f.root.scale.setScalar(G),f.root.visible=!f.home}if(f.shiver>0?(f.shiver-=u,f.chest.scale.set(1+ie(K*17)*.015,1,1+ie(K*17)*.035)):f.chest.scale.setScalar(1),Ae().forEach(G=>G.update(u,K)),qt&&qt.held){qt.lift=Tn(1,Ot(0,(qt.lift||0)+u*(qt.lower?-1.8:1.8)));let G=Yn(qt.lift),ue=Tn(1,.72/qt.height),Se=f.world(.03,.02,.4);f.root.updateMatrixWorld(!0),qt.root.position.lerpVectors(qt.pos,Se,G),qt.root.scale.setScalar(qt.scale*He(1,ue,G)),qt.root.rotation.set(-.12*G,f.h+.35*G,f.torso.rotation.z*1.2*G)}qt!==M&&M.root.scale.setScalar(zt(M.root.scale.x,M.scale,6,u)),z.position.y=St,S.update(u),p.wind.value+=u*(.7+se.wind*2.4),p.sails.rotation.z=p.sails.rotation.z-u*(.35+se.wind*3.2+Uo),p.clouds.forEach((G,ue)=>{G.position.x+=u*(.05+se.wind*.35+ue*.01+(G.userData.rush||0)),G.position.x>24&&(G.position.x=-24)});let v=O;v.rotation.z=k.loot?ie(K*13)*.13*Ot(0,ie(K*2.2)):0,v.position.y=k.loot?mn(ie(K*3))*.1:0,Mt()<u*(k.loot?5:.7)&&S.add("star",2.75+$(-.35,.35),$(.35,.85),1.4,0,$(.1,.35),0,.8,{g:0,size:$(.35,.8),flat:!0}),Cp(u),$e(u),Ve(u),hp(u),Pd(u),Mt()<u*.07&&!De&&!me[0].asleep&&Re("cluck",.22),Tt.alt<-7&&se.rain<.05&&se.snow<.05&&Mt()<u*3&&S.add("fly",$(-5,5),$(.15,.9),$(-2.5,2.4),$(-.15,.15),$(-.03,.12),$(-.1,.1),$(2.5,5),{g:0,sway:.35,flat:!0,spin:1}),yt=zt(yt,qe,1.8,u),vt=zt(vt,et(((f.home?0:f.pos.x)+M.pos.x)/2,-1.2,1.2),1.2,u),de=Ot(0,de-u);let N=de?ie(K*70)*de*.12:0,B=et((o.aspect-1.5)/1.6),F=e.debug?.far??ka;o.fov=He(26,20.5,yt),o.position.set((n?0:ie(K*.12)*.35)+vt*He(.25,.7,yt),He(2.4+(F-1)*1.6,2.2,yt)+N,He(11.4*F,11.4,yt)-B*.6),o.lookAt(vt*He(.35,.95,yt)+N,He(1.74+(F-1)*1.9,1.3,yt),0),o.updateProjectionMatrix(),c.position.copy(o.position)}let Bp=0,zo=0,Qa=0,ko=0,kr=0,Nd=!1;function el(){Op(),Bp++%2===0&&e.layout({hero:Bo(M.root.position.x,M.root.position.y,M.root.position.z,M.root.position.y+M.height),man:f.home?null:Bo(f.pos.x,0,f.pos.z,f.down>.5?.7:2.05*f.root.scale.x),ufo:j&&j.seen&&!j.alert&&!j.gone?Bo(j.pos.x,j.pos.y-.3,j.pos.z,j.pos.y+.6):null,guest:j&&j.seen?Bo(j.pos.x,j.pos.y,j.pos.z,j.pos.y+.3).x:null,chest:Bo(2.75,0,1.2,.85)})}function Ud(u){if(Nd)return;if(Qa=requestAnimationFrame(Ud),e.paused()){zo=0;return}let v=zo?(u-zo)/1e3:.016;if(!k.still&&!(zo&&v<(n?.044:.0145))){zo=u;for(let N=Tn(.1,v);N>.001;N-=.05)Ka(Tn(.05,N));el(),v<.2&&!n&&(ko=ko*.96+v*.04,++kr>90&&ko>.026&&ar>1?(ar=Ot(1,ar-.35),Si=0,kr=0):kr>200&&ko>.03&&ni?(bh=!0,kr=0):kr>200&&ko>.036&&h.shadow.mapSize.x>1024&&(h.shadow.mapSize.set(1024,1024),h.shadow.map?.dispose(),h.shadow.map=null,kr=0))}}let zp=new Promise(u=>t.addEventListener("webglcontextlost",v=>{v.preventDefault(),u()}));return{canvas:t,lost:zp,set(u){let v=k.stage,N=k.caught,B=u.form,F=u.sky?.hat||"";Object.assign(k,{chase:u.chase,loot:u.loot,still:u.still,ufo:!!u.ufo,show:u.show||0,sky:u.sky?{...Ga,...u.sky}:null}),(B!==k.form||F!==k.hat)&&(k.form=B,k.hat=F,Dt(B),Ie&&st(M,.2)),typeof u.hour=="number"&&(k.hour=u.hour),u.awake&&u.awake.forEach(ue=>er.add(ue));let G=u.caught?3:u.stage;if(k.caught=u.caught,G!==v||u.caught!==N){k.stage=G;let ue=!f;(!f||f.stage!==G)&&kt(G),ue&&f.pos.set(-1.6,0,.4),u.caught&&(ue||u.still)?(Ie=!0,z.visible=!0,z.position.set(.45,0,.45),St=0,M.h=.2):u.still&&(Ie=!1,z.visible=!1),ue&&mp(),hi()}if(k.still&&(f.h=.45,f.hold(...k.caught?["key"]:[["bowl"],["spoon"],["pan","knife"]][G-1]),f.do(["bowl","rub","idle"][G-1],["laugh","hungry","evilgrin"][G-1]),Qa)){for(let ue=0;ue<30;ue++)Ka(.05);el()}},ufoTap:Nn,tap:Tp,poke:()=>Td(M),asleep:()=>!!(M&&M.asleep),heroTap(){if(M.asleep){Io()?(yh(M),No(M)):(M.nudge(),Do(M.pos,M.height+.1,2),Re("snore",.5));return}No(M),M.seated&&M.sq.kick(1.2),M.held||(M.jump(2.5),ht(M.pos,5,"star")),M.joy=1,W(M.pos,M.height+.15),setTimeout(()=>{M.held||(M.joy=0)},900)},start(){Ld();for(let u=0;u<(k.still?30:1);u++)Ka(.03);el(),Qa=requestAnimationFrame(Ud),i.appendChild(t)},destroy(){Nd=!0,cancelAnimationFrame(Qa),t.remove(),lr?.dispose(),ni?.dispose(),r.traverse(u=>{u.geometry?.dispose()}),s.dispose(),s.forceContextLoss()},picture(u,v,N,B){let F=r.children.map(ke=>[ke,ke.visible]),G=new kn(21.5,v/N,.5,90),ue=u!=="farm";if(this.set({form:4,stage:ue?u:1,caught:!1,chase:0,loot:!1,still:!0}),ue){f.pos.set(0,0,0),f.h=[.35,.3,.45][u-1],u===3&&f.do("chase","rage"),As=!1;for(let ke=0;ke<60;ke++)f.look=null,f.pos.set(0,0,0),f.goal=null,K=3,f.blink=2,ge=.03,f.update(.03,K)}As=!1,k.stage=1,Ve(1),Pd(1),r.children.forEach(ke=>{ke.isLight||(ke.visible=ue?ke===f.root:ke===c||ke===p.root)}),ue?(G.position.set(0,1.35,7),G.lookAt(0,1.14,0)):(G.fov=26,G.position.set(0,2.4+(ka-1)*1.6,11.4*ka),G.lookAt(0,1.74+(ka-1)*1.9,0)),G.updateProjectionMatrix(),s.setPixelRatio(1),s.setSize(v,N,!1),ue&&(r.fog.near=80,r.fog.far=90),n?(lr.size(v,N),lr.u.cut.value=ue?1:0,lr.render(r,G)):(s.setClearColor(0,0),s.render(r,G));let Se=t.toDataURL(B,.9);return F.forEach(([ke,Ge])=>{ke.visible=Ge}),Si=0,n&&(lr.u.cut.value=0),Se},advance:Ka,draw:el,get state(){return{doing:ci,pet:qt,asked:Es,fire:ls,sun:h.position,sunAt:l.sunAt.value,farm:p,critter:nr,awake:er,snowOn:Ci,apples:p.apples,line:ae,where:u=>(o.updateMatrixWorld(),Ii.copy(u).project(o),[(Ii.x+1)*.5*Si,(1-Ii.y)*.5*hs]),man:f,chad:M,hens:me,st:k,u:j,thrown:V,glowing:Jn,golden:!!ni,warm:h.color,shade:d.color,mid:l.mid.value,info:s.info.render}}}}export{Ib as mount};
