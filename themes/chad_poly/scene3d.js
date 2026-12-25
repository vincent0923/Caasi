/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var m0=0,zu=1,g0=2;var Dr=1,x0=2,Uo=3,oi=0,Gn=1,Kt=2,Nr=0,Fo=1,Bu=2,Hu=3,Gu=4,y0=5;var Ur=100,_0=101,v0=102,M0=103,S0=104,b0=200,Vc=201,w0=202,E0=203,Vu=204,Wu=205,T0=206,A0=207,R0=208,C0=209,I0=210,P0=211,L0=212,D0=213,N0=214,lc=0,cc=1,hc=2,xo=3,uc=4,fc=5,dc=6,pc=7,Xu=0,U0=1,F0=2,as=0,qu=1,Yu=2,Zu=3,$u=4,Ju=5,ju=6,Va=7;var Ku=300,Is=301,nr=302,Wa=303,Xa=304,yo=1e3,is=1001,mc=1002,pn=1003,Wc=1004;var Qu=1005;var Kn=1006,O0=1007;var Fr=1008;var ai=1009,ef=1010,tf=1011,Oo=1012,Xc=1013,Xi=1014,ti=1015,Mi=1016,qc=1017,Yc=1018,Or=1020,nf=35902,sf=35899,rf=1021,of=1022,qi=1023,rs=1026,ls=1027,Zc=1028,$c=1029,ir=1030,Jc=1031;var jc=1033,qa=33776,Ya=33777,Za=33778,$a=33779,Kc=35840,Qc=35841,eh=35842,th=35843,nh=36196,ih=37492,sh=37496,rh=37488,oh=37489,Ja=37490,ah=37491,lh=37808,ch=37809,hh=37810,uh=37811,fh=37812,dh=37813,ph=37814,mh=37815,gh=37816,xh=37817,yh=37818,_h=37819,vh=37820,Mh=37821,Sh=36492,bh=36494,wh=36495,Eh=36283,Th=36284,ja=36285,Ah=36286;var va=2300,gc=2301,oc=2302,Tu=2303,Au=2400,Ru=2401,Cu=2402;var k0=3200;var Rh=0,z0=1,Ps="",zn="srgb",Ma="srgb-linear",Sa="linear",jt="srgb";var ac=7680;var B0=519,H0=512,G0=513,V0=514,af=515,W0=516,X0=517,lf=518,cf=519,q0=35044;var hf="300 es",Ci=2e3,_o=2001;function ig(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var sg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(sg.Float16Array=Float16Array);function rg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ba(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Y0(){let i=ba("canvas");return i.style.display="block",i}var Ld={},vo=null;function uf(...i){let e="THREE."+i.shift();vo?vo("log",e,...i):console.log(e,...i)}function Z0(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function St(...i){i=Z0(i);let e="THREE."+i.shift();if(vo)vo("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function vt(...i){i=Z0(i);let e="THREE."+i.shift();if(vo)vo("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ss(...i){let e=i.join(" ");e in Ld||(Ld[e]=!0,St(...i))}function $0(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var J0={[lc]:lc,[hc]:dc,[uc]:uc,[xo]:fc,[cc]:cc,[dc]:hc,[pc]:pc,[fc]:xo},os=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},qn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Dd=1234567,ga=Math.PI/180,Mo=180/Math.PI;function kr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(qn[i&255]+qn[i>>8&255]+qn[i>>16&255]+qn[i>>24&255]+"-"+qn[e&255]+qn[e>>8&255]+"-"+qn[e>>16&15|64]+qn[e>>24&255]+"-"+qn[t&63|128]+qn[t>>8&255]+"-"+qn[t>>16&255]+qn[t>>24&255]+qn[n&255]+qn[n>>8&255]+qn[n>>16&255]+qn[n>>24&255]).toLowerCase()}function Ft(i,e,t){return Math.max(e,Math.min(t,i))}function ff(i,e){return(i%e+e)%e}function og(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function ag(i,e,t){return i!==e?(t-i)/(e-i):0}function xa(i,e,t){return(1-t)*i+t*e}function lg(i,e,t,n){return xa(i,e,1-Math.exp(-t*n))}function cg(i,e=1){return e-Math.abs(ff(i,e*2)-e)}function hg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function ug(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function fg(i,e){return i+Math.floor(Math.random()*(e-i+1))}function dg(i,e){return i+Math.random()*(e-i)}function pg(i){return i*(.5-Math.random())}function mg(i){i!==void 0&&(Dd=i);let e=Dd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function gg(i){return i*ga}function xg(i){return i*Mo}function yg(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function _g(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Ka(i){return Math.pow(2,Math.floor(Math.log2(i)))}function vg(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),h=r((e+n)/2),f=o((e+n)/2),u=r((e-n)/2),p=o((e-n)/2),x=r((n-e)/2),m=o((n-e)/2);switch(s){case"XYX":i.set(a*f,l*u,l*p,a*h);break;case"YZY":i.set(l*p,a*f,l*u,a*h);break;case"ZXZ":i.set(l*u,l*p,a*f,a*h);break;case"XZX":i.set(a*f,l*m,l*x,a*h);break;case"YXY":i.set(l*x,a*f,l*m,a*h);break;case"ZYZ":i.set(l*m,l*x,a*f,a*h);break;default:St("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function df(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function j0(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=df(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function K0(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=df(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Ch={DEG2RAD:ga,RAD2DEG:Mo,generateUUID:kr,clamp:Ft,euclideanModulo:ff,mapLinear:og,inverseLerp:ag,lerp:xa,damp:lg,pingpong:cg,smoothstep:hg,smootherstep:ug,randInt:fg,randFloat:dg,randFloatSpread:pg,seededRandom:mg,degToRad:gg,radToDeg:xg,isPowerOfTwo:yg,ceilPowerOfTwo:_g,floorPowerOfTwo:Ka,setQuaternionFromProperEuler:vg,normalize:K0,denormalize:j0},_f=class _f{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ft(this.x,e.x,t.x),this.y=Ft(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ft(this.x,e,t),this.y=Ft(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};_f.prototype.isVector2=!0;var Se=_f,Ii=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],h=n[s+1],f=n[s+2],u=n[s+3],p=r[o+0],x=r[o+1],m=r[o+2],T=r[o+3];if(u!==T||l!==p||h!==x||f!==m){let v=l*p+h*x+f*m+u*T;v<0&&(p=-p,x=-x,m=-m,T=-T,v=-v);let _=1-a;if(v<.9995){let E=Math.acos(v),R=Math.sin(E);_=Math.sin(_*E)/R,a=Math.sin(a*E)/R,l=l*_+p*a,h=h*_+x*a,f=f*_+m*a,u=u*_+T*a}else{l=l*_+p*a,h=h*_+x*a,f=f*_+m*a,u=u*_+T*a;let E=1/Math.sqrt(l*l+h*h+f*f+u*u);l*=E,h*=E,f*=E,u*=E}}e[t]=l,e[t+1]=h,e[t+2]=f,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],h=n[s+2],f=n[s+3],u=r[o],p=r[o+1],x=r[o+2],m=r[o+3];return e[t]=a*m+f*u+l*x-h*p,e[t+1]=l*m+f*p+h*u-a*x,e[t+2]=h*m+f*x+a*p-l*u,e[t+3]=f*m-a*u-l*p-h*x,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,h=a(n/2),f=a(s/2),u=a(r/2),p=l(n/2),x=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=p*f*u+h*x*m,this._y=h*x*u-p*f*m,this._z=h*f*m+p*x*u,this._w=h*f*u-p*x*m;break;case"YXZ":this._x=p*f*u+h*x*m,this._y=h*x*u-p*f*m,this._z=h*f*m-p*x*u,this._w=h*f*u+p*x*m;break;case"ZXY":this._x=p*f*u-h*x*m,this._y=h*x*u+p*f*m,this._z=h*f*m+p*x*u,this._w=h*f*u-p*x*m;break;case"ZYX":this._x=p*f*u-h*x*m,this._y=h*x*u+p*f*m,this._z=h*f*m-p*x*u,this._w=h*f*u+p*x*m;break;case"YZX":this._x=p*f*u+h*x*m,this._y=h*x*u+p*f*m,this._z=h*f*m-p*x*u,this._w=h*f*u-p*x*m;break;case"XZY":this._x=p*f*u-h*x*m,this._y=h*x*u-p*f*m,this._z=h*f*m+p*x*u,this._w=h*f*u+p*x*m;break;default:St("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],h=t[2],f=t[6],u=t[10],p=n+a+u;if(p>0){let x=.5/Math.sqrt(p+1);this._w=.25/x,this._x=(f-l)*x,this._y=(r-h)*x,this._z=(o-s)*x}else if(n>a&&n>u){let x=2*Math.sqrt(1+n-a-u);this._w=(f-l)/x,this._x=.25*x,this._y=(s+o)/x,this._z=(r+h)/x}else if(a>u){let x=2*Math.sqrt(1+a-n-u);this._w=(r-h)/x,this._x=(s+o)/x,this._y=.25*x,this._z=(l+f)/x}else{let x=2*Math.sqrt(1+u-n-a);this._w=(o-s)/x,this._x=(r+h)/x,this._y=(l+f)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ft(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,h=t._z,f=t._w;return this._x=n*f+o*a+s*h-r*l,this._y=s*f+o*l+r*a-n*h,this._z=r*f+o*h+n*l-s*a,this._w=o*f-n*a-s*l-r*h,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let h=Math.acos(a),f=Math.sin(h);l=Math.sin(l*h)/f,t=Math.sin(t*h)/f,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},vf=class vf{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Nd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Nd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,h=2*(o*s-a*n),f=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*h+o*u-a*f,this.y=n+l*f+a*h-r*u,this.z=s+l*u+r*f-o*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ft(this.x,e.x,t.x),this.y=Ft(this.y,e.y,t.y),this.z=Ft(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ft(this.x,e,t),this.y=Ft(this.y,e,t),this.z=Ft(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return tu.copy(this).projectOnVector(e),this.sub(tu)}reflect(e){return this.sub(tu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};vf.prototype.isVector3=!0;var J=vf,tu=new J,Nd=new Ii,Mf=class Mf{constructor(e,t,n,s,r,o,a,l,h){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,h)}set(e,t,n,s,r,o,a,l,h){let f=this.elements;return f[0]=e,f[1]=s,f[2]=a,f[3]=t,f[4]=r,f[5]=l,f[6]=n,f[7]=o,f[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],h=n[1],f=n[4],u=n[7],p=n[2],x=n[5],m=n[8],T=s[0],v=s[3],_=s[6],E=s[1],R=s[4],C=s[7],O=s[2],b=s[5],d=s[8];return r[0]=o*T+a*E+l*O,r[3]=o*v+a*R+l*b,r[6]=o*_+a*C+l*d,r[1]=h*T+f*E+u*O,r[4]=h*v+f*R+u*b,r[7]=h*_+f*C+u*d,r[2]=p*T+x*E+m*O,r[5]=p*v+x*R+m*b,r[8]=p*_+x*C+m*d,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],h=e[7],f=e[8];return t*o*f-t*a*h-n*r*f+n*a*l+s*r*h-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],h=e[7],f=e[8],u=f*o-a*h,p=a*l-f*r,x=h*r-o*l,m=t*u+n*p+s*x;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let T=1/m;return e[0]=u*T,e[1]=(s*h-f*n)*T,e[2]=(a*n-s*o)*T,e[3]=p*T,e[4]=(f*t-s*l)*T,e[5]=(s*r-a*t)*T,e[6]=x*T,e[7]=(n*l-h*t)*T,e[8]=(o*t-n*r)*T,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),h=Math.sin(r);return this.set(n*l,n*h,-n*(l*o+h*a)+o+e,-s*h,s*l,-s*(-h*o+l*a)+a+t,0,0,1),this}scale(e,t){return ss("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(nu.makeScale(e,t)),this}rotate(e){return ss("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(nu.makeRotation(-e)),this}translate(e,t){return ss("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(nu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Mf.prototype.isMatrix3=!0;var Ct=Mf,nu=new Ct,Ud=new Ct().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Fd=new Ct().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Mg(){let i={enabled:!0,workingColorSpace:Ma,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===jt&&(s.r=As(s.r),s.g=As(s.g),s.b=As(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===jt&&(s.r=go(s.r),s.g=go(s.g),s.b=go(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ps?Sa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ma]:{primaries:e,whitePoint:n,transfer:Sa,toXYZ:Ud,fromXYZ:Fd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:zn},outputColorSpaceConfig:{drawingBufferColorSpace:zn}},[zn]:{primaries:e,whitePoint:n,transfer:jt,toXYZ:Ud,fromXYZ:Fd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:zn}}}),i}var Xt=Mg();function As(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function go(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var to,xc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{to===void 0&&(to=ba("canvas")),to.width=e.width,to.height=e.height;let s=to.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=to}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ba("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=As(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(As(t[n]/255)*255):t[n]=As(t[n]);return{data:t,width:e.width,height:e.height}}else return St("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Sg=0,So=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Sg++}),this.uuid=kr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(iu(s[o].image)):r.push(iu(s[o]))}else r=iu(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function iu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?xc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(St("Texture: Unable to serialize Texture."),{})}var bg=0,su=new J,Qn=class i extends os{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=is,s=is,r=Kn,o=Fr,a=qi,l=ai,h=i.DEFAULT_ANISOTROPY,f=Ps){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bg++}),this.uuid=kr(),this.name="",this.source=new So(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Se(0,0),this.repeat=new Se(1,1),this.center=new Se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ct,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(su).x}get height(){return this.source.getSize(su).y}get depth(){return this.source.getSize(su).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){St(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){St(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ku)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case yo:e.x=e.x-Math.floor(e.x);break;case is:e.x=e.x<0?0:1;break;case mc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case yo:e.y=e.y-Math.floor(e.y);break;case is:e.y=e.y<0?0:1;break;case mc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Qn.DEFAULT_IMAGE=null;Qn.DEFAULT_MAPPING=Ku;Qn.DEFAULT_ANISOTROPY=1;var Sf=class Sf{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Ft(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,h=l[0],f=l[4],u=l[8],p=l[1],x=l[5],m=l[9],T=l[2],v=l[6],_=l[10];if(Math.abs(f-p)<.01&&Math.abs(u-T)<.01&&Math.abs(m-v)<.01){if(Math.abs(f+p)<.1&&Math.abs(u+T)<.1&&Math.abs(m+v)<.1&&Math.abs(h+x+_-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let R=(h+1)/2,C=(x+1)/2,O=(_+1)/2,b=(f+p)/4,d=(u+T)/4,w=(m+v)/4;return R>C&&R>O?R<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(R),s=b/n,r=d/n):C>O?C<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(C),n=b/s,r=w/s):O<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(O),n=d/r,s=w/r),this.set(n,s,r,t),this}let E=Math.sqrt((v-m)*(v-m)+(u-T)*(u-T)+(p-f)*(p-f));return Math.abs(E)<.001&&(E=1),this.x=(v-m)/E,this.y=(u-T)/E,this.z=(p-f)/E,this.w=Math.acos((h+x+_-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ft(this.x,e.x,t.x),this.y=Ft(this.y,e.y,t.y),this.z=Ft(this.z,e.z,t.z),this.w=Ft(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ft(this.x,e,t),this.y=Ft(this.y,e,t),this.z=Ft(this.z,e,t),this.w=Ft(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Sf.prototype.isVector4=!0;var en=Sf,yc=class extends os{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Kn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new en(0,0,e,t),this.scissorTest=!1,this.viewport=new en(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Qn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Kn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new So(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ei=class extends yc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},wa=class extends Qn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=is,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var _c=class extends Qn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=is,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Gc=class Gc{constructor(e,t,n,s,r,o,a,l,h,f,u,p,x,m,T,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,h,f,u,p,x,m,T,v)}set(e,t,n,s,r,o,a,l,h,f,u,p,x,m,T,v){let _=this.elements;return _[0]=e,_[4]=t,_[8]=n,_[12]=s,_[1]=r,_[5]=o,_[9]=a,_[13]=l,_[2]=h,_[6]=f,_[10]=u,_[14]=p,_[3]=x,_[7]=m,_[11]=T,_[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Gc().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/no.setFromMatrixColumn(e,0).length(),r=1/no.setFromMatrixColumn(e,1).length(),o=1/no.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),h=Math.sin(s),f=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let p=o*f,x=o*u,m=a*f,T=a*u;t[0]=l*f,t[4]=-l*u,t[8]=h,t[1]=x+m*h,t[5]=p-T*h,t[9]=-a*l,t[2]=T-p*h,t[6]=m+x*h,t[10]=o*l}else if(e.order==="YXZ"){let p=l*f,x=l*u,m=h*f,T=h*u;t[0]=p+T*a,t[4]=m*a-x,t[8]=o*h,t[1]=o*u,t[5]=o*f,t[9]=-a,t[2]=x*a-m,t[6]=T+p*a,t[10]=o*l}else if(e.order==="ZXY"){let p=l*f,x=l*u,m=h*f,T=h*u;t[0]=p-T*a,t[4]=-o*u,t[8]=m+x*a,t[1]=x+m*a,t[5]=o*f,t[9]=T-p*a,t[2]=-o*h,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let p=o*f,x=o*u,m=a*f,T=a*u;t[0]=l*f,t[4]=m*h-x,t[8]=p*h+T,t[1]=l*u,t[5]=T*h+p,t[9]=x*h-m,t[2]=-h,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let p=o*l,x=o*h,m=a*l,T=a*h;t[0]=l*f,t[4]=T-p*u,t[8]=m*u+x,t[1]=u,t[5]=o*f,t[9]=-a*f,t[2]=-h*f,t[6]=x*u+m,t[10]=p-T*u}else if(e.order==="XZY"){let p=o*l,x=o*h,m=a*l,T=a*h;t[0]=l*f,t[4]=-u,t[8]=h*f,t[1]=p*u+T,t[5]=o*f,t[9]=x*u-m,t[2]=m*u-x,t[6]=a*f,t[10]=T*u+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(wg,e,Eg)}lookAt(e,t,n){let s=this.elements;return di.subVectors(e,t),di.lengthSq()===0&&(di.z=1),di.normalize(),Gs.crossVectors(n,di),Gs.lengthSq()===0&&(Math.abs(n.z)===1?di.x+=1e-4:di.z+=1e-4,di.normalize(),Gs.crossVectors(n,di)),Gs.normalize(),Ll.crossVectors(di,Gs),s[0]=Gs.x,s[4]=Ll.x,s[8]=di.x,s[1]=Gs.y,s[5]=Ll.y,s[9]=di.y,s[2]=Gs.z,s[6]=Ll.z,s[10]=di.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],h=n[12],f=n[1],u=n[5],p=n[9],x=n[13],m=n[2],T=n[6],v=n[10],_=n[14],E=n[3],R=n[7],C=n[11],O=n[15],b=s[0],d=s[4],w=s[8],G=s[12],N=s[1],V=s[5],U=s[9],F=s[13],H=s[2],W=s[6],Y=s[10],X=s[14],te=s[3],Q=s[7],ne=s[11],be=s[15];return r[0]=o*b+a*N+l*H+h*te,r[4]=o*d+a*V+l*W+h*Q,r[8]=o*w+a*U+l*Y+h*ne,r[12]=o*G+a*F+l*X+h*be,r[1]=f*b+u*N+p*H+x*te,r[5]=f*d+u*V+p*W+x*Q,r[9]=f*w+u*U+p*Y+x*ne,r[13]=f*G+u*F+p*X+x*be,r[2]=m*b+T*N+v*H+_*te,r[6]=m*d+T*V+v*W+_*Q,r[10]=m*w+T*U+v*Y+_*ne,r[14]=m*G+T*F+v*X+_*be,r[3]=E*b+R*N+C*H+O*te,r[7]=E*d+R*V+C*W+O*Q,r[11]=E*w+R*U+C*Y+O*ne,r[15]=E*G+R*F+C*X+O*be,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],h=e[13],f=e[2],u=e[6],p=e[10],x=e[14],m=e[3],T=e[7],v=e[11],_=e[15],E=l*x-h*p,R=a*x-h*u,C=a*p-l*u,O=o*x-h*f,b=o*p-l*f,d=o*u-a*f;return t*(T*E-v*R+_*C)-n*(m*E-v*O+_*b)+s*(m*R-T*O+_*d)-r*(m*C-T*b+v*d)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],h=e[6],f=e[10];return t*(o*f-a*h)-n*(r*f-a*l)+s*(r*h-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],h=e[7],f=e[8],u=e[9],p=e[10],x=e[11],m=e[12],T=e[13],v=e[14],_=e[15],E=t*a-n*o,R=t*l-s*o,C=t*h-r*o,O=n*l-s*a,b=n*h-r*a,d=s*h-r*l,w=f*T-u*m,G=f*v-p*m,N=f*_-x*m,V=u*v-p*T,U=u*_-x*T,F=p*_-x*v,H=E*F-R*U+C*V+O*N-b*G+d*w;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/H;return e[0]=(a*F-l*U+h*V)*W,e[1]=(s*U-n*F-r*V)*W,e[2]=(T*d-v*b+_*O)*W,e[3]=(p*b-u*d-x*O)*W,e[4]=(l*N-o*F-h*G)*W,e[5]=(t*F-s*N+r*G)*W,e[6]=(v*C-m*d-_*R)*W,e[7]=(f*d-p*C+x*R)*W,e[8]=(o*U-a*N+h*w)*W,e[9]=(n*N-t*U-r*w)*W,e[10]=(m*b-T*C+_*E)*W,e[11]=(u*C-f*b-x*E)*W,e[12]=(a*G-o*V-l*w)*W,e[13]=(t*V-n*G+s*w)*W,e[14]=(T*R-m*O-v*E)*W,e[15]=(f*O-u*R+p*E)*W,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,h=r*o,f=r*a;return this.set(h*o+n,h*a-s*l,h*l+s*a,0,h*a+s*l,f*a+n,f*l-s*o,0,h*l-s*a,f*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,h=r+r,f=o+o,u=a+a,p=r*h,x=r*f,m=r*u,T=o*f,v=o*u,_=a*u,E=l*h,R=l*f,C=l*u,O=n.x,b=n.y,d=n.z;return s[0]=(1-(T+_))*O,s[1]=(x+C)*O,s[2]=(m-R)*O,s[3]=0,s[4]=(x-C)*b,s[5]=(1-(p+_))*b,s[6]=(v+E)*b,s[7]=0,s[8]=(m+R)*d,s[9]=(v-E)*d,s[10]=(1-(p+T))*d,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=no.set(s[0],s[1],s[2]).length(),a=no.set(s[4],s[5],s[6]).length(),l=no.set(s[8],s[9],s[10]).length();r<0&&(o=-o),ki.copy(this);let h=1/o,f=1/a,u=1/l;return ki.elements[0]*=h,ki.elements[1]*=h,ki.elements[2]*=h,ki.elements[4]*=f,ki.elements[5]*=f,ki.elements[6]*=f,ki.elements[8]*=u,ki.elements[9]*=u,ki.elements[10]*=u,t.setFromRotationMatrix(ki),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=Ci,l=!1){let h=this.elements,f=2*r/(t-e),u=2*r/(n-s),p=(t+e)/(t-e),x=(n+s)/(n-s),m,T;if(l)m=r/(o-r),T=o*r/(o-r);else if(a===Ci)m=-(o+r)/(o-r),T=-2*o*r/(o-r);else if(a===_o)m=-o/(o-r),T=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return h[0]=f,h[4]=0,h[8]=p,h[12]=0,h[1]=0,h[5]=u,h[9]=x,h[13]=0,h[2]=0,h[6]=0,h[10]=m,h[14]=T,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Ci,l=!1){let h=this.elements,f=2/(t-e),u=2/(n-s),p=-(t+e)/(t-e),x=-(n+s)/(n-s),m,T;if(l)m=1/(o-r),T=o/(o-r);else if(a===Ci)m=-2/(o-r),T=-(o+r)/(o-r);else if(a===_o)m=-1/(o-r),T=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return h[0]=f,h[4]=0,h[8]=0,h[12]=p,h[1]=0,h[5]=u,h[9]=0,h[13]=x,h[2]=0,h[6]=0,h[10]=m,h[14]=T,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Gc.prototype.isMatrix4=!0;var $t=Gc,no=new J,ki=new $t,wg=new J(0,0,0),Eg=new J(1,1,1),Gs=new J,Ll=new J,di=new J,Od=new $t,kd=new Ii,Rs=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],h=s[5],f=s[9],u=s[2],p=s[6],x=s[10];switch(t){case"XYZ":this._y=Math.asin(Ft(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,x),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Ft(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,x),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ft(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,x),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ft(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,x),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(Ft(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,h),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,x));break;case"XZY":this._z=Math.asin(-Ft(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,h),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-f,x),this._y=0);break;default:St("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Od.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Od,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return kd.setFromEuler(this),this.setFromQuaternion(kd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Rs.DEFAULT_ORDER="XYZ";var bo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Tg=0,zd=new J,io=new Ii,Ss=new $t,Dl=new J,ca=new J,Ag=new J,Rg=new Ii,Bd=new J(1,0,0),Hd=new J(0,1,0),Gd=new J(0,0,1),Vd={type:"added"},Cg={type:"removed"},so={type:"childadded",child:null},ru={type:"childremoved",child:null},ou=!0,au=!0,Bn=class i extends os{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Tg++}),this.uuid=kr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new J,t=new Rs,n=new Ii,s=new J(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new $t},normalMatrix:{value:new Ct}}),this.matrix=new $t,this.matrixWorld=new $t,this.matrixAutoUpdate=ou,this.matrixWorldAutoUpdate=au,this.matrixWorldNeedsUpdate=!1,this.layers=new bo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return io.setFromAxisAngle(e,t),this.quaternion.multiply(io),this}rotateOnWorldAxis(e,t){return io.setFromAxisAngle(e,t),this.quaternion.premultiply(io),this}rotateX(e){return this.rotateOnAxis(Bd,e)}rotateY(e){return this.rotateOnAxis(Hd,e)}rotateZ(e){return this.rotateOnAxis(Gd,e)}translateOnAxis(e,t){return zd.copy(e).applyQuaternion(this.quaternion),this.position.add(zd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Bd,e)}translateY(e){return this.translateOnAxis(Hd,e)}translateZ(e){return this.translateOnAxis(Gd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ss.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Dl.copy(e):Dl.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ca.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ss.lookAt(ca,Dl,this.up):Ss.lookAt(Dl,ca,this.up),this.quaternion.setFromRotationMatrix(Ss),s&&(Ss.extractRotation(s.matrixWorld),io.setFromRotationMatrix(Ss),this.quaternion.premultiply(io.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(vt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Vd),so.child=e,this.dispatchEvent(so),so.child=null):vt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Cg),ru.child=e,this.dispatchEvent(ru),ru.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ss.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ss.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ss),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Vd),so.child=e,this.dispatchEvent(so),so.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ca,e,Ag),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ca,Rg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let h=0,f=l.length;h<f;h++){let u=l[h];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,h=this.material.length;l<h;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),h=o(e.textures),f=o(e.images),u=o(e.shapes),p=o(e.skeletons),x=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),f.length>0&&(n.images=f),u.length>0&&(n.shapes=u),p.length>0&&(n.skeletons=p),x.length>0&&(n.animations=x),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let l=[];for(let h in a){let f=a[h];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ss('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ou}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ss('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ou=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ss('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),au}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ss('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),au=e}};Bn.DEFAULT_UP=new J(0,1,0);var Ot=class extends Bn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ig={type:"move"},wo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ot,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ot,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ot,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){o=!0;for(let T of e.hand.values()){let v=t.getJointPose(T,n),_=this._getHandJoint(h,T);v!==null&&(_.matrix.fromArray(v.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=v.radius),_.visible=v!==null}let f=h.joints["index-finger-tip"],u=h.joints["thumb-tip"],p=f.position.distanceTo(u.position),x=.02,m=.005;h.inputState.pinching&&p>x+m?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&p<=x-m&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ig)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ot;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Q0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zi={h:0,s:0,l:0},br={h:0,s:0,l:0};function lu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var rt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=zn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Xt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Xt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Xt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Xt.workingColorSpace){if(e=ff(e,1),t=Ft(t,0,1),n=Ft(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=lu(o,r,e+1/3),this.g=lu(o,r,e),this.b=lu(o,r,e-1/3)}return Xt.colorSpaceToWorking(this,s),this}setStyle(e,t=zn){function n(r){r!==void 0&&parseFloat(r)<1&&St("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:St("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);St("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=zn){let n=Q0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):St("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=As(e.r),this.g=As(e.g),this.b=As(e.b),this}copyLinearToSRGB(e){return this.r=go(e.r),this.g=go(e.g),this.b=go(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=zn){return Xt.workingToColorSpace(Yn.copy(this),e),Math.round(Ft(Yn.r*255,0,255))*65536+Math.round(Ft(Yn.g*255,0,255))*256+Math.round(Ft(Yn.b*255,0,255))}getHexString(e=zn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Xt.workingColorSpace){Xt.workingToColorSpace(Yn.copy(this),t);let n=Yn.r,s=Yn.g,r=Yn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,h,f=(a+o)/2;if(a===o)l=0,h=0;else{let u=o-a;switch(h=f<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=h,e.l=f,e}getRGB(e,t=Xt.workingColorSpace){return Xt.workingToColorSpace(Yn.copy(this),t),e.r=Yn.r,e.g=Yn.g,e.b=Yn.b,e}getStyle(e=zn){Xt.workingToColorSpace(Yn.copy(this),e);let t=Yn.r,n=Yn.g,s=Yn.b;return e!==zn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(zi),this.setHSL(zi.h+e,zi.s+t,zi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(zi),e.getHSL(br),zi.s===0&&(zi.h=br.h),br.s===0&&(br.h=zi.h);let n=xa(zi.h,br.h,t),s=xa(zi.s,br.s,t),r=xa(zi.l,br.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Yn=new rt;rt.NAMES=Q0;var Ea=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new rt(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Eo=class extends Bn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Rs,this.environmentIntensity=1,this.environmentRotation=new Rs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Bi=new J,bs=new J,cu=new J,ws=new J,ro=new J,oo=new J,Wd=new J,hu=new J,uu=new J,fu=new J,du=new en,pu=new en,mu=new en,Ta=class i{constructor(e=new J,t=new J,n=new J){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Bi.subVectors(e,t),s.cross(Bi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Bi.subVectors(s,t),bs.subVectors(n,t),cu.subVectors(e,t);let o=Bi.dot(Bi),a=Bi.dot(bs),l=Bi.dot(cu),h=bs.dot(bs),f=bs.dot(cu),u=o*h-a*a;if(u===0)return r.set(0,0,0),null;let p=1/u,x=(h*l-a*f)*p,m=(o*f-a*l)*p;return r.set(1-x-m,m,x)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ws)===null?!1:ws.x>=0&&ws.y>=0&&ws.x+ws.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,ws)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ws.x),l.addScaledVector(o,ws.y),l.addScaledVector(a,ws.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return du.setScalar(0),pu.setScalar(0),mu.setScalar(0),du.fromBufferAttribute(e,t),pu.fromBufferAttribute(e,n),mu.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(du,r.x),o.addScaledVector(pu,r.y),o.addScaledVector(mu,r.z),o}static isFrontFacing(e,t,n,s){return Bi.subVectors(n,t),bs.subVectors(e,t),Bi.cross(bs).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Bi.subVectors(this.c,this.b),bs.subVectors(this.a,this.b),Bi.cross(bs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;ro.subVectors(s,n),oo.subVectors(r,n),hu.subVectors(e,n);let l=ro.dot(hu),h=oo.dot(hu);if(l<=0&&h<=0)return t.copy(n);uu.subVectors(e,s);let f=ro.dot(uu),u=oo.dot(uu);if(f>=0&&u<=f)return t.copy(s);let p=l*u-f*h;if(p<=0&&l>=0&&f<=0&&l-f>0)return o=l/(l-f),t.copy(n).addScaledVector(ro,o);fu.subVectors(e,r);let x=ro.dot(fu),m=oo.dot(fu);if(m>=0&&x<=m)return t.copy(r);let T=x*h-l*m;if(T<=0&&h>=0&&m<=0)return a=h/(h-m),t.copy(n).addScaledVector(oo,a);let v=f*m-x*u;if(v<=0&&u-f>=0&&x-m>=0)return Wd.subVectors(r,s),a=(u-f)/(u-f+(x-m)),t.copy(s).addScaledVector(Wd,a);let _=1/(v+T+p);return o=T*_,a=p*_,t.copy(n).addScaledVector(ro,o).addScaledVector(oo,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},mi=class{constructor(e=new J(1/0,1/0,1/0),t=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Hi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Hi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Hi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Hi):Hi.fromBufferAttribute(r,o),Hi.applyMatrix4(e.matrixWorld),this.expandByPoint(Hi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Nl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Nl.copy(n.boundingBox)),Nl.applyMatrix4(e.matrixWorld),this.union(Nl)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Hi),Hi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ha),Ul.subVectors(this.max,ha),ao.subVectors(e.a,ha),lo.subVectors(e.b,ha),co.subVectors(e.c,ha),!gu(Pg,ao,lo,co,Ul)))return!1;Vs.subVectors(lo,ao),Ws.subVectors(co,lo),wr.subVectors(ao,co);let t=[0,-Vs.z,Vs.y,0,-Ws.z,Ws.y,0,-wr.z,wr.y,Vs.z,0,-Vs.x,Ws.z,0,-Ws.x,wr.z,0,-wr.x,-Vs.y,Vs.x,0,-Ws.y,Ws.x,0,-wr.y,wr.x,0];return gu(t,ao,lo,co,Ul)?(Fl.crossVectors(Vs,Ws),t=[Fl.x,Fl.y,Fl.z],gu(t,ao,lo,co,Ul)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Hi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Hi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Es[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Es[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Es[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Es[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Es[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Es[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Es[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Es[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Es),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Es=[new J,new J,new J,new J,new J,new J,new J,new J],Hi=new J,Nl=new mi,ao=new J,lo=new J,co=new J,Vs=new J,Ws=new J,wr=new J,ha=new J,Ul=new J,Fl=new J,Er=new J,Pg=[1,0,0,0,1,0,0,0,1];function gu(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Er.fromArray(i,r);let a=s.x*Math.abs(Er.x)+s.y*Math.abs(Er.y)+s.z*Math.abs(Er.z),l=e.dot(Er),h=t.dot(Er),f=n.dot(Er);if(Math.max(-Math.max(l,h,f),Math.min(l,h,f))>a)return!1}return!0}var Cn=new J,Ol=new Se,Lg=0,In=class extends os{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Lg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=q0,this.updateRanges=[],this.gpuType=ti,this.version=0,this._normalizationScale=e!==void 0?df(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ol.fromBufferAttribute(this,t),Ol.applyMatrix3(e),this.setXY(t,Ol.x,Ol.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Cn.fromBufferAttribute(this,t),Cn.applyMatrix3(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Cn.fromBufferAttribute(this,t),Cn.applyMatrix4(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Cn.fromBufferAttribute(this,t),Cn.applyNormalMatrix(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Cn.fromBufferAttribute(this,t),Cn.transformDirection(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):j0(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):K0(e,this.array)}};var To=class extends In{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ao=class extends In{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var qt=class extends In{constructor(e,t,n){super(new Float32Array(e),t,n)}},Dg=new mi,ua=new J,xu=new J,qs=class{constructor(e=new J,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Dg.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ua.subVectors(e,this.center);let t=ua.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ua,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(xu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ua.copy(e.center).add(xu)),this.expandByPoint(ua.copy(e.center).sub(xu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ng=0,Ri=new $t,yu=new Bn,ho=new J,pi=new mi,fa=new mi,ts=new J,kl=new J,zl=new J,Mn=class i extends os{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ng++}),this.uuid=kr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ig(e)?Ao:To)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ct().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ri.makeRotationFromQuaternion(e),this.applyMatrix4(Ri),this}rotateX(e){return Ri.makeRotationX(e),this.applyMatrix4(Ri),this}rotateY(e){return Ri.makeRotationY(e),this.applyMatrix4(Ri),this}rotateZ(e){return Ri.makeRotationZ(e),this.applyMatrix4(Ri),this}translate(e,t,n){return Ri.makeTranslation(e,t,n),this.applyMatrix4(Ri),this}scale(e,t,n){return Ri.makeScale(e,t,n),this.applyMatrix4(Ri),this}lookAt(e){return yu.lookAt(e),yu.updateMatrix(),this.applyMatrix4(yu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ho).negate(),this.translate(ho.x,ho.y,ho.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new qt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&St("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){vt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];pi.setFromBufferAttribute(r),this.morphTargetsRelative?(kl.addVectors(this.boundingBox.min,pi.min),zl.addVectors(this.boundingBox.max,pi.max),this.boundingBox.expandByPoint(kl),this.boundingBox.expandByPoint(zl)):(this.boundingBox.expandByPoint(pi.min),this.boundingBox.expandByPoint(pi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&vt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){vt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new J,1/0);return}if(e){let n=this.boundingSphere.center;if(pi.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];fa.setFromBufferAttribute(a),this.morphTargetsRelative?(kl.addVectors(pi.min,fa.min),zl.addVectors(pi.max,fa.max),pi.expandByPoint(kl),pi.expandByPoint(zl)):(pi.expandByPoint(fa.min),pi.expandByPoint(fa.max))}pi.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)ts.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(ts));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let h=0,f=a.count;h<f;h++)ts.fromBufferAttribute(a,h),l&&(ho.fromBufferAttribute(e,h),ts.add(ho)),s=Math.max(s,n.distanceToSquared(ts))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&vt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){vt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new In(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],h=new Uint8Array(n.count);for(let G=0;G<n.count;G++)a[G]=new J,l[G]=new J;let f=new J,u=new J,p=new J,x=new Se,m=new Se,T=new Se,v=new J,_=new J;function E(G,N,V){h[G]=h[N]=h[V]=1,f.fromBufferAttribute(n,G),u.fromBufferAttribute(n,N),p.fromBufferAttribute(n,V),x.fromBufferAttribute(r,G),m.fromBufferAttribute(r,N),T.fromBufferAttribute(r,V),u.sub(f),p.sub(f),m.sub(x),T.sub(x);let U=1/(m.x*T.y-T.x*m.y);isFinite(U)&&(v.copy(u).multiplyScalar(T.y).addScaledVector(p,-m.y).multiplyScalar(U),_.copy(p).multiplyScalar(m.x).addScaledVector(u,-T.x).multiplyScalar(U),a[G].add(v),a[N].add(v),a[V].add(v),l[G].add(_),l[N].add(_),l[V].add(_))}let R=this.groups;R.length===0&&(R=[{start:0,count:e.count}]);for(let G=0,N=R.length;G<N;++G){let V=R[G],U=V.start,F=V.count;for(let H=U,W=Math.min(e.count,U+F);H<W;H+=3)E(e.getX(H+0),e.getX(H+1),e.getX(H+2))}let C=new J,O=new J,b=new J,d=new J;function w(G){b.fromBufferAttribute(s,G),d.copy(b);let N=a[G];C.copy(N),C.sub(b.multiplyScalar(b.dot(N))).normalize(),C.lengthSq()===0&&(Math.abs(d.x)<.9?C.set(1,0,0):C.set(0,1,0),C.crossVectors(d,C).normalize()),O.crossVectors(d,N);let U=O.dot(l[G])<0?-1:1;o.setXYZW(G,C.x,C.y,C.z,U)}for(let G=0,N=n.count;G<N;++G)h[G]&&w(G);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new In(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let p=0,x=n.count;p<x;p++)n.setXYZ(p,0,0,0);let s=new J,r=new J,o=new J,a=new J,l=new J,h=new J,f=new J,u=new J;if(e)for(let p=0,x=e.count;p<x;p+=3){let m=e.getX(p+0),T=e.getX(p+1),v=e.getX(p+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,T),o.fromBufferAttribute(t,v),f.subVectors(o,r),u.subVectors(s,r),f.cross(u),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,T),h.fromBufferAttribute(n,v),a.add(f),l.add(f),h.add(f),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(T,l.x,l.y,l.z),n.setXYZ(v,h.x,h.y,h.z)}else for(let p=0,x=t.count;p<x;p+=3)s.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),o.fromBufferAttribute(t,p+2),f.subVectors(o,r),u.subVectors(s,r),f.cross(u),n.setXYZ(p+0,f.x,f.y,f.z),n.setXYZ(p+1,f.x,f.y,f.z),n.setXYZ(p+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ts.fromBufferAttribute(e,t),ts.normalize(),e.setXYZ(t,ts.x,ts.y,ts.z)}toNonIndexed(){function e(a,l){let h=a.array,f=a.itemSize,u=a.normalized,p=new h.constructor(l.length*f),x=0,m=0;for(let T=0,v=l.length;T<v;T++){a.isInterleavedBufferAttribute?x=l[T]*a.data.stride+a.offset:x=l[T]*f;for(let _=0;_<f;_++)p[m++]=h[x++]}return new In(p,f,u)}if(this.index===null)return St("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],h=e(l,n);t.setAttribute(a,h)}let r=this.morphAttributes;for(let a in r){let l=[],h=r[a];for(let f=0,u=h.length;f<u;f++){let p=h[f],x=e(p,n);l.push(x)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let h=o[a];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(e[h]=l[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let h=n[l];e.data.attributes[l]=h.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],f=[];for(let u=0,p=h.length;u<p;u++){let x=h[u];f.push(x.toJSON(e.data))}f.length>0&&(s[l]=f,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let h in s){let f=s[h];this.setAttribute(h,f.clone(t))}let r=e.morphAttributes;for(let h in r){let f=[],u=r[h];for(let p=0,x=u.length;p<x;p++)f.push(u[p].clone(t));this.morphAttributes[h]=f}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let h=0,f=o.length;h<f;h++){let u=o[h];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var _u=new J,Ug=new J,Fg=new Ct,Gi=class{constructor(e=new J(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=_u.subVectors(n,t).cross(Ug.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(_u),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Fg.getNormalMatrix(e),s=this.coplanarPoint(_u).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Og=0,Ys=class extends os{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Og++}),this.uuid=kr(),this.name="",this.type="Material",this.blending=Fo,this.side=oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Vu,this.blendDst=Wu,this.blendEquation=Ur,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new rt(0,0,0),this.blendAlpha=0,this.depthFunc=xo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=B0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ac,this.stencilZFail=ac,this.stencilZPass=ac,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){St(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){St(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new rt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Gi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Se().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Se().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Ts=new J,vu=new J,Bl=new J,Hl=new J,Aa=class{constructor(e=new J,t=new J(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ts)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ts.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ts.copy(this.origin).addScaledVector(this.direction,t),Ts.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){vu.copy(e).add(t).multiplyScalar(.5),Bl.copy(t).sub(e).normalize(),Hl.copy(this.origin).sub(vu);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Bl),a=Hl.dot(this.direction),l=-Hl.dot(Bl),h=Hl.lengthSq(),f=Math.abs(1-o*o),u,p,x,m;if(f>0)if(u=o*l-a,p=o*a-l,m=r*f,u>=0)if(p>=-m)if(p<=m){let T=1/f;u*=T,p*=T,x=u*(u+o*p+2*a)+p*(o*u+p+2*l)+h}else p=r,u=Math.max(0,-(o*p+a)),x=-u*u+p*(p+2*l)+h;else p=-r,u=Math.max(0,-(o*p+a)),x=-u*u+p*(p+2*l)+h;else p<=-m?(u=Math.max(0,-(-o*r+a)),p=u>0?-r:Math.min(Math.max(-r,-l),r),x=-u*u+p*(p+2*l)+h):p<=m?(u=0,p=Math.min(Math.max(-r,-l),r),x=p*(p+2*l)+h):(u=Math.max(0,-(o*r+a)),p=u>0?r:Math.min(Math.max(-r,-l),r),x=-u*u+p*(p+2*l)+h);else p=o>0?-r:r,u=Math.max(0,-(o*p+a)),x=-u*u+p*(p+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(vu).addScaledVector(Bl,p),x}intersectSphere(e,t){if(e.radius<0)return null;Ts.subVectors(e.center,this.origin);let n=Ts.dot(this.direction),s=Ts.dot(Ts)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,h=1/this.direction.x,f=1/this.direction.y,u=1/this.direction.z,p=this.origin;return h>=0?(n=(e.min.x-p.x)*h,s=(e.max.x-p.x)*h):(n=(e.max.x-p.x)*h,s=(e.min.x-p.x)*h),f>=0?(r=(e.min.y-p.y)*f,o=(e.max.y-p.y)*f):(r=(e.max.y-p.y)*f,o=(e.min.y-p.y)*f),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-p.z)*u,l=(e.max.z-p.z)*u):(a=(e.max.z-p.z)*u,l=(e.min.z-p.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ts)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,h=a.y,f=a.z,u=e.x-o.x,p=e.y-o.y,x=e.z-o.z,m=t.x-o.x,T=t.y-o.y,v=t.z-o.z,_=n.x-o.x,E=n.y-o.y,R=n.z-o.z,C=Math.abs(l),O=Math.abs(h),b=Math.abs(f),d,w,G,N,V,U,F,H,W,Y,X,te;if(C>=O&&C>=b?(G=l,U=u,W=m,te=_,l>=0?(d=h,w=f,N=p,V=x,F=T,H=v,Y=E,X=R):(d=f,w=h,N=x,V=p,F=v,H=T,Y=R,X=E)):O>=b?(G=h,U=p,W=T,te=E,h>=0?(d=f,w=l,N=x,V=u,F=v,H=m,Y=R,X=_):(d=l,w=f,N=u,V=x,F=m,H=v,Y=_,X=R)):(G=f,U=x,W=v,te=R,f>=0?(d=l,w=h,N=u,V=p,F=m,H=T,Y=_,X=E):(d=h,w=l,N=p,V=u,F=T,H=m,Y=E,X=_)),G===0)return null;let Q=d/G,ne=w/G,be=1/G,Ue=N-Q*U,ce=V-ne*U,A=F-Q*W,g=H-ne*W,oe=Y-Q*te,ot=X-ne*te,Ie=oe*g-ot*A,nt=Ue*ot-ce*oe,Vt=A*ce-g*Ue;if(s){if(Ie<0||nt<0||Vt<0)return null}else if((Ie<0||nt<0||Vt<0)&&(Ie>0||nt>0||Vt>0))return null;let ft=Ie+nt+Vt;if(ft===0)return null;let wt=be*(Ie*U+nt*W+Vt*te);return(ft>0?wt<0:wt>0)?null:this.at(wt/ft,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},mn=class extends Ys{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rs,this.combine=Xu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Xd=new $t,Tr=new Aa,Gl=new qs,qd=new J,Vl=new J,Wl=new J,Xl=new J,Yd=new J,Zd=new J,$d=new J,ql=new Se,Yl=new Se,Zl=new Se,Mu=new en,$l=new en,Jd=new J,Jl=new J,Pt=class extends Bn{constructor(e=new Mn,t=new mn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){$l.setScalar(0);for(let h=0,f=o.length;h<f;h++){let u=l[h];u!==0&&(Mu.fromBufferAttribute(o[h],t),a?$l.addScaledVector(Mu,u):$l.addScaledVector(Mu.sub(n),u))}n.add($l)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Gl.copy(n.boundingSphere),Gl.applyMatrix4(r),Tr.copy(e.ray).recast(e.near),!(Gl.containsPoint(Tr.origin)===!1&&(Tr.intersectSphere(Gl,qd)===null||Tr.origin.distanceToSquared(qd)>(e.far-e.near)**2))&&(Xd.copy(r).invert(),Tr.copy(e.ray).applyMatrix4(Xd),!(n.boundingBox!==null&&Tr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Tr)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,h=r.attributes.uv,f=r.attributes.uv1,u=r.attributes.normal,p=r.groups,x=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,T=p.length;m<T;m++){let v=p[m],_=o[v.materialIndex],E=Math.max(v.start,x.start),R=Math.min(a.count,Math.min(v.start+v.count,x.start+x.count));for(let C=E,O=R;C<O;C+=3){let b=a.getX(C),d=a.getX(C+1),w=a.getX(C+2);s=jl(this,_,e,n,h,f,u,b,d,w),s&&(s.faceIndex=Math.floor(C/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{let m=Math.max(0,x.start),T=Math.min(a.count,x.start+x.count);for(let v=m,_=T;v<_;v+=3){let E=a.getX(v),R=a.getX(v+1),C=a.getX(v+2);s=jl(this,o,e,n,h,f,u,E,R,C),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,T=p.length;m<T;m++){let v=p[m],_=o[v.materialIndex],E=Math.max(v.start,x.start),R=Math.min(l.count,Math.min(v.start+v.count,x.start+x.count));for(let C=E,O=R;C<O;C+=3){let b=C,d=C+1,w=C+2;s=jl(this,_,e,n,h,f,u,b,d,w),s&&(s.faceIndex=Math.floor(C/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{let m=Math.max(0,x.start),T=Math.min(l.count,x.start+x.count);for(let v=m,_=T;v<_;v+=3){let E=v,R=v+1,C=v+2;s=jl(this,o,e,n,h,f,u,E,R,C),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}}};function kg(i,e,t,n,s,r,o,a){let l;if(e.side===Gn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===oi,a),l===null)return null;Jl.copy(a),Jl.applyMatrix4(i.matrixWorld);let h=t.ray.origin.distanceTo(Jl);return h<t.near||h>t.far?null:{distance:h,point:Jl.clone(),object:i}}function jl(i,e,t,n,s,r,o,a,l,h){i.getVertexAttribute("position",a,Vl),i.getVertexAttribute("position",l,Wl),i.getVertexAttribute("position",h,Xl);let f=kg(i,e,t,n,Vl,Wl,Xl,Jd);if(f){let u=new J;Ta.getBarycoord(Jd,Vl,Wl,Xl,u),s&&(i.getVertexAttribute("uv",a,ql),i.getVertexAttribute("uv",l,Yl),i.getVertexAttribute("uv",h,Zl),f.uv=new Se().addScaledVector(ql,u.x).addScaledVector(Yl,u.y).addScaledVector(Zl,u.z)),r&&(i.getVertexAttribute("uv1",a,ql),i.getVertexAttribute("uv1",l,Yl),i.getVertexAttribute("uv1",h,Zl),f.uv1=new Se().addScaledVector(ql,u.x).addScaledVector(Yl,u.y).addScaledVector(Zl,u.z)),o&&(i.getVertexAttribute("normal",a,Yd),i.getVertexAttribute("normal",l,Zd),i.getVertexAttribute("normal",h,$d),f.normal=new J().addScaledVector(Yd,u.x).addScaledVector(Zd,u.y).addScaledVector($d,u.z),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let p={a,b:l,c:h,normal:new J,materialIndex:0};Ta.getNormal(Vl,Wl,Xl,p.normal),f.face=p,f.barycoord=u}return f}var Ra=class extends Qn{constructor(e=null,t=1,n=1,s,r,o,a,l,h=pn,f=pn,u,p){super(null,o,a,l,h,f,s,r,u,p),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Zs=class extends In{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},uo=new $t,jd=new $t,Kl=[],Kd=new mi,zg=new $t,da=new Pt,pa=new qs,Cs=class extends Pt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Zs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,zg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new mi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,uo),Kd.copy(e.boundingBox).applyMatrix4(uo),this.boundingBox.union(Kd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new qs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,uo),pa.copy(e.boundingSphere).applyMatrix4(uo),this.boundingSphere.union(pa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(da.geometry=this.geometry,da.material=this.material,da.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),pa.copy(this.boundingSphere),pa.applyMatrix4(n),e.ray.intersectsSphere(pa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,uo),jd.multiplyMatrices(n,uo),da.matrixWorld=jd,da.raycast(e,Kl);for(let o=0,a=Kl.length;o<a;o++){let l=Kl[o];l.instanceId=r,l.object=this,t.push(l)}Kl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Zs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ra(new Float32Array(s*this.count),s,this.count,Zc,ti));let r=this.morphTexture.source.data.data,o=0;for(let h=0;h<n.length;h++)o+=n[h];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ar=new qs,Bg=new Se(.5,.5),Ql=new J,$s=class{constructor(e=new Gi,t=new Gi,n=new Gi,s=new Gi,r=new Gi,o=new Gi){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ci,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],h=r[3],f=r[4],u=r[5],p=r[6],x=r[7],m=r[8],T=r[9],v=r[10],_=r[11],E=r[12],R=r[13],C=r[14],O=r[15];if(s[0].setComponents(h-o,x-f,_-m,O-E).normalize(),s[1].setComponents(h+o,x+f,_+m,O+E).normalize(),s[2].setComponents(h+a,x+u,_+T,O+R).normalize(),s[3].setComponents(h-a,x-u,_-T,O-R).normalize(),n)s[4].setComponents(l,p,v,C).normalize(),s[5].setComponents(h-l,x-p,_-v,O-C).normalize();else if(s[4].setComponents(h-l,x-p,_-v,O-C).normalize(),t===Ci)s[5].setComponents(h+l,x+p,_+v,O+C).normalize();else if(t===_o)s[5].setComponents(l,p,v,C).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ar.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ar.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ar)}intersectsSprite(e){Ar.center.set(0,0,0);let t=Bg.distanceTo(e.center);return Ar.radius=.7071067811865476+t,Ar.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ar)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ql.x=s.normal.x>0?e.max.x:e.min.x,Ql.y=s.normal.y>0?e.max.y:e.min.y,Ql.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ql)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Qd=new $t,vc=class i{constructor(){this.coordinateSystem=Ci,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Qd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new $s),n[s].setFromProjectionMatrix(Qd,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new $s),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Ca=class extends Qn{constructor(e=[],t=Is,n,s,r,o,a,l,h,f){super(e,t,n,s,r,o,a,l,h,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Js=class extends Qn{constructor(e,t,n,s,r,o,a,l,h){super(e,t,n,s,r,o,a,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Vi=class extends Qn{constructor(e,t,n=Xi,s,r,o,a=pn,l=pn,h,f=rs,u=1){if(f!==rs&&f!==ls)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:e,height:t,depth:u};super(p,s,r,o,a,l,f,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new So(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ia=class extends Vi{constructor(e,t=Xi,n=Is,s,r,o=pn,a=pn,l,h=rs){let f={width:e,height:e,depth:1},u=[f,f,f,f,f,f];super(e,e,t,n,s,r,o,a,l,h),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Pa=class extends Qn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ri=class i extends Mn{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],h=[],f=[],u=[],p=0,x=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,s,o,2),m("x","z","y",1,-1,e,n,-t,s,o,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new qt(h,3)),this.setAttribute("normal",new qt(f,3)),this.setAttribute("uv",new qt(u,2));function m(T,v,_,E,R,C,O,b,d,w,G){let N=C/d,V=O/w,U=C/2,F=O/2,H=b/2,W=d+1,Y=w+1,X=0,te=0,Q=new J;for(let ne=0;ne<Y;ne++){let be=ne*V-F;for(let Ue=0;Ue<W;Ue++){let ce=Ue*N-U;Q[T]=ce*E,Q[v]=be*R,Q[_]=H,h.push(Q.x,Q.y,Q.z),Q[T]=0,Q[v]=0,Q[_]=b>0?1:-1,f.push(Q.x,Q.y,Q.z),u.push(Ue/d),u.push(1-ne/w),X+=1}}for(let ne=0;ne<w;ne++)for(let be=0;be<d;be++){let Ue=p+be+W*ne,ce=p+be+W*(ne+1),A=p+(be+1)+W*(ne+1),g=p+(be+1)+W*ne;l.push(Ue,ce,g),l.push(ce,A,g),te+=6}a.addGroup(x,te,G),x+=te,p+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Ro=class i extends Mn{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],h=[],f=t/2,u=Math.PI/2*e,p=t,x=2*u+p,m=n*2+r,T=s+1,v=new J,_=new J;for(let E=0;E<=m;E++){let R=0,C=0,O=0,b=0;if(E<=n){let G=E/n,N=G*Math.PI/2;C=-f-e*Math.cos(N),O=e*Math.sin(N),b=-e*Math.cos(N),R=G*u}else if(E<=n+r){let G=(E-n)/r;C=-f+G*t,O=e,b=0,R=u+G*p}else{let G=(E-n-r)/n,N=G*Math.PI/2;C=f+e*Math.sin(N),O=e*Math.cos(N),b=e*Math.sin(N),R=u+p+G*u}let d=Math.max(0,Math.min(1,R/x)),w=0;E===0?w=-.5/s:E===m&&(w=.5/s);for(let G=0;G<=s;G++){let N=G/s,V=N*Math.PI*2,U=Math.sin(V),F=Math.cos(V);_.x=-O*F,_.y=C,_.z=O*U,a.push(_.x,_.y,_.z),v.set(-O*F,b,O*U),v.normalize(),l.push(v.x,v.y,v.z),h.push(N+w,d)}if(E>0){let G=(E-1)*T;for(let N=0;N<s;N++){let V=G+N,U=G+N+1,F=E*T+N,H=E*T+N+1;o.push(V,U,F),o.push(U,H,F)}}}this.setIndex(o),this.setAttribute("position",new qt(a,3)),this.setAttribute("normal",new qt(l,3)),this.setAttribute("uv",new qt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Co=class i extends Mn{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],h=new J,f=new Se;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,p=3;u<=t;u++,p+=3){let x=n+u/t*s;h.x=e*Math.cos(x),h.y=e*Math.sin(x),o.push(h.x,h.y,h.z),a.push(0,0,1),f.x=(o[p]/e+1)/2,f.y=(o[p+1]/e+1)/2,l.push(f.x,f.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new qt(o,3)),this.setAttribute("normal",new qt(a,3)),this.setAttribute("uv",new qt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},lt=class i extends Mn{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let h=this;s=Math.floor(s),r=Math.floor(r);let f=[],u=[],p=[],x=[],m=0,T=[],v=n/2,_=0;E(),o===!1&&(e>0&&R(!0),t>0&&R(!1)),this.setIndex(f),this.setAttribute("position",new qt(u,3)),this.setAttribute("normal",new qt(p,3)),this.setAttribute("uv",new qt(x,2));function E(){let C=new J,O=new J,b=0,d=(t-e)/n;for(let w=0;w<=r;w++){let G=[],N=w/r,V=N*(t-e)+e;for(let U=0;U<=s;U++){let F=U/s,H=F*l+a,W=Math.sin(H),Y=Math.cos(H);O.x=V*W,O.y=-N*n+v,O.z=V*Y,u.push(O.x,O.y,O.z),C.set(W,d,Y).normalize(),p.push(C.x,C.y,C.z),x.push(F,1-N),G.push(m++)}T.push(G)}for(let w=0;w<s;w++)for(let G=0;G<r;G++){let N=T[G][w],V=T[G+1][w],U=T[G+1][w+1],F=T[G][w+1];(e>0||G!==0)&&(f.push(N,V,F),b+=3),(t>0||G!==r-1)&&(f.push(V,U,F),b+=3)}h.addGroup(_,b,0),_+=b}function R(C){let O=m,b=new Se,d=new J,w=0,G=C===!0?e:t,N=C===!0?1:-1;for(let U=1;U<=s;U++)u.push(0,v*N,0),p.push(0,N,0),x.push(.5,.5),m++;let V=m;for(let U=0;U<=s;U++){let H=U/s*l+a,W=Math.cos(H),Y=Math.sin(H);d.x=G*Y,d.y=v*N,d.z=G*W,u.push(d.x,d.y,d.z),p.push(0,N,0),b.x=W*.5+.5,b.y=Y*.5*N+.5,x.push(b.x,b.y),m++}for(let U=0;U<s;U++){let F=O+U,H=V+U;C===!0?f.push(H,H+1,F):f.push(H+1,H,F),w+=3}h.addGroup(_,w,C===!0?1:2),_+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},js=class i extends lt{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Mc=class i extends Mn{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),h(n),f(),this.setAttribute("position",new qt(r,3)),this.setAttribute("normal",new qt(r.slice(),3)),this.setAttribute("uv",new qt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(E){let R=new J,C=new J,O=new J;for(let b=0;b<t.length;b+=3)x(t[b+0],R),x(t[b+1],C),x(t[b+2],O),l(R,C,O,E)}function l(E,R,C,O){let b=O+1,d=[];for(let w=0;w<=b;w++){d[w]=[];let G=E.clone().lerp(C,w/b),N=R.clone().lerp(C,w/b),V=b-w;for(let U=0;U<=V;U++)U===0&&w===b?d[w][U]=G:d[w][U]=G.clone().lerp(N,U/V)}for(let w=0;w<b;w++)for(let G=0;G<2*(b-w)-1;G++){let N=Math.floor(G/2);G%2===0?(p(d[w][N+1]),p(d[w+1][N]),p(d[w][N])):(p(d[w][N+1]),p(d[w+1][N+1]),p(d[w+1][N]))}}function h(E){let R=new J;for(let C=0;C<r.length;C+=3)R.x=r[C+0],R.y=r[C+1],R.z=r[C+2],R.normalize().multiplyScalar(E),r[C+0]=R.x,r[C+1]=R.y,r[C+2]=R.z}function f(){let E=new J;for(let R=0;R<r.length;R+=3){E.x=r[R+0],E.y=r[R+1],E.z=r[R+2];let C=v(E)/2/Math.PI+.5,O=_(E)/Math.PI+.5;o.push(C,1-O)}m(),u()}function u(){for(let E=0;E<o.length;E+=6){let R=o[E+0],C=o[E+2],O=o[E+4],b=Math.max(R,C,O),d=Math.min(R,C,O);b>.9&&d<.1&&(R<.2&&(o[E+0]+=1),C<.2&&(o[E+2]+=1),O<.2&&(o[E+4]+=1))}}function p(E){r.push(E.x,E.y,E.z)}function x(E,R){let C=E*3;R.x=e[C+0],R.y=e[C+1],R.z=e[C+2]}function m(){let E=new J,R=new J,C=new J,O=new J,b=new Se,d=new Se,w=new Se;for(let G=0,N=0;G<r.length;G+=9,N+=6){E.set(r[G+0],r[G+1],r[G+2]),R.set(r[G+3],r[G+4],r[G+5]),C.set(r[G+6],r[G+7],r[G+8]),b.set(o[N+0],o[N+1]),d.set(o[N+2],o[N+3]),w.set(o[N+4],o[N+5]),O.copy(E).add(R).add(C).divideScalar(3);let V=v(O);T(b,N+0,E,V),T(d,N+2,R,V),T(w,N+4,C,V)}}function T(E,R,C,O){O<0&&E.x===1&&(o[R]=E.x-1),C.x===0&&C.z===0&&(o[R]=O/2/Math.PI+.5)}function v(E){return Math.atan2(E.z,-E.x)}function _(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var gi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){St("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,h;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),h=n[s]-o,h<0)a=s+1;else if(h>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let f=n[s],p=n[s+1]-f,x=(o-f)/p;return(s+x)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new Se:new J);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new J,s=[],r=[],o=[],a=new J,l=new $t;for(let x=0;x<=e;x++){let m=x/e;s[x]=this.getTangentAt(m,new J)}r[0]=new J,o[0]=new J;let h=Number.MAX_VALUE,f=Math.abs(s[0].x),u=Math.abs(s[0].y),p=Math.abs(s[0].z);f<=h&&(h=f,n.set(1,0,0)),u<=h&&(h=u,n.set(0,1,0)),p<=h&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let x=1;x<=e;x++){if(r[x]=r[x-1].clone(),o[x]=o[x-1].clone(),a.crossVectors(s[x-1],s[x]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(Ft(s[x-1].dot(s[x]),-1,1));r[x].applyMatrix4(l.makeRotationAxis(a,m))}o[x].crossVectors(s[x],r[x])}if(t===!0){let x=Math.acos(Ft(r[0].dot(r[e]),-1,1));x/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(x=-x);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],x*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Io=class extends gi{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Se){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),h=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let f=Math.cos(this.aRotation),u=Math.sin(this.aRotation),p=l-this.aX,x=h-this.aY;l=p*f-x*u+this.aX,h=p*u+x*f+this.aY}return n.set(l,h)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Sc=class extends Io{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function pf(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,h){s(o,a,h*(a-r),h*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,h,f,u){let p=(o-r)/h-(a-r)/(h+f)+(a-o)/f,x=(a-o)/f-(l-o)/(f+u)+(l-a)/u;p*=f,x*=f,s(o,a,p,x)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var e0=new J,t0=new J,Su=new pf,bu=new pf,wu=new pf,bc=class extends gi{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new J){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let h,f;this.closed||a>0?h=s[(a-1)%r]:(t0.subVectors(s[0],s[1]).add(s[0]),h=t0);let u=s[a%r],p=s[(a+1)%r];if(this.closed||a+2<r?f=s[(a+2)%r]:(e0.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=e0),this.curveType==="centripetal"||this.curveType==="chordal"){let x=this.curveType==="chordal"?.5:.25,m=Math.pow(h.distanceToSquared(u),x),T=Math.pow(u.distanceToSquared(p),x),v=Math.pow(p.distanceToSquared(f),x);T<1e-4&&(T=1),m<1e-4&&(m=T),v<1e-4&&(v=T),Su.initNonuniformCatmullRom(h.x,u.x,p.x,f.x,m,T,v),bu.initNonuniformCatmullRom(h.y,u.y,p.y,f.y,m,T,v),wu.initNonuniformCatmullRom(h.z,u.z,p.z,f.z,m,T,v)}else this.curveType==="catmullrom"&&(Su.initCatmullRom(h.x,u.x,p.x,f.x,this.tension),bu.initCatmullRom(h.y,u.y,p.y,f.y,this.tension),wu.initCatmullRom(h.z,u.z,p.z,f.z,this.tension));return n.set(Su.calc(l),bu.calc(l),wu.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new J().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function n0(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function Hg(i,e){let t=1-i;return t*t*e}function Gg(i,e){return 2*(1-i)*i*e}function Vg(i,e){return i*i*e}function ya(i,e,t,n){return Hg(i,e)+Gg(i,t)+Vg(i,n)}function Wg(i,e){let t=1-i;return t*t*t*e}function Xg(i,e){let t=1-i;return 3*t*t*i*e}function qg(i,e){return 3*(1-i)*i*i*e}function Yg(i,e){return i*i*i*e}function _a(i,e,t,n,s){return Wg(i,e)+Xg(i,t)+qg(i,n)+Yg(i,s)}var La=class extends gi{constructor(e=new Se,t=new Se,n=new Se,s=new Se){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Se){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(_a(e,s.x,r.x,o.x,a.x),_a(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},wc=class extends gi{constructor(e=new J,t=new J,n=new J,s=new J){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new J){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(_a(e,s.x,r.x,o.x,a.x),_a(e,s.y,r.y,o.y,a.y),_a(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Da=class extends gi{constructor(e=new Se,t=new Se){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Se){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ec=class extends gi{constructor(e=new J,t=new J){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new J){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new J){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Na=class extends gi{constructor(e=new Se,t=new Se,n=new Se){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Se){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(ya(e,s.x,r.x,o.x),ya(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Tc=class extends gi{constructor(e=new J,t=new J,n=new J){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new J){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(ya(e,s.x,r.x,o.x),ya(e,s.y,r.y,o.y),ya(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ua=class extends gi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Se){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],h=s[o],f=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(n0(a,l.x,h.x,f.x,u.x),n0(a,l.y,h.y,f.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Se().fromArray(s))}return this}},Iu=Object.freeze({__proto__:null,ArcCurve:Sc,CatmullRomCurve3:bc,CubicBezierCurve:La,CubicBezierCurve3:wc,EllipseCurve:Io,LineCurve:Da,LineCurve3:Ec,QuadraticBezierCurve:Na,QuadraticBezierCurve3:Tc,SplineCurve:Ua}),Ac=class extends gi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Iu[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),h=l===0?0:1-o/l;return a.getPointAt(h,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let h=0;h<l.length;h++){let f=l[h];n&&n.equals(f)||(t.push(f),n=f)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Iu[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Fa=class extends Ac{constructor(e){super(),this.type="Path",this.currentPoint=new Se,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Da(this.currentPoint.clone(),new Se(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Na(this.currentPoint.clone(),new Se(e,t),new Se(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new La(this.currentPoint.clone(),new Se(e,t),new Se(n,s),new Se(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ua(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let h=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(e+h,t+f,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let h=new Io(e,t,n,s,r,o,a,l);if(this.curves.length>0){let u=h.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(h);let f=h.getPoint(1);return this.currentPoint.copy(f),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Pi=class extends Fa{constructor(e){super(e),this.uuid=kr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Fa().fromJSON(s))}return this}};function Zg(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=ep(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,h;if(n&&(r=Qg(i,e,r,t)),i.length>80*t){a=i[0],l=i[1];let f=a,u=l;for(let p=t;p<s;p+=t){let x=i[p],m=i[p+1];x<a&&(a=x),m<l&&(l=m),x>f&&(f=x),m>u&&(u=m)}h=Math.max(f-a,u-l),h=h!==0?32767/h:0}return Oa(r,o,t,a,l,h,0),o}function ep(i,e,t,n,s){let r;if(s===hx(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=i0(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=i0(o/n|0,i[o],i[o+1],r);return r&&Po(r,r.next)&&(za(r),r=r.next),r}function Cr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Po(t,t.next)||dn(t.prev,t,t.next)===0)){if(za(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Oa(i,e,t,n,s,r,o){if(!i)return;!o&&r&&sx(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,h=i.next;if(r?Jg(i,n,s,r):$g(i)){e.push(l.i,i.i,h.i),za(i),i=h.next,a=h.next;continue}if(i=h,i===a){o?o===1?(i=jg(Cr(i),e),Oa(i,e,t,n,s,r,2)):o===2&&Kg(i,e,t,n,s,r):Oa(Cr(i),e,t,n,s,r,1);break}}}function $g(i){let e=i.prev,t=i,n=i.next;if(dn(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,h=n.y,f=Math.min(s,r,o),u=Math.min(a,l,h),p=Math.max(s,r,o),x=Math.max(a,l,h),m=n.next;for(;m!==e;){if(m.x>=f&&m.x<=p&&m.y>=u&&m.y<=x&&ma(s,a,r,l,o,h,m.x,m.y)&&dn(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Jg(i,e,t,n){let s=i.prev,r=i,o=i.next;if(dn(s,r,o)>=0)return!1;let a=s.x,l=r.x,h=o.x,f=s.y,u=r.y,p=o.y,x=Math.min(a,l,h),m=Math.min(f,u,p),T=Math.max(a,l,h),v=Math.max(f,u,p),_=Pu(x,m,e,t,n),E=Pu(T,v,e,t,n),R=i.prevZ,C=i.nextZ;for(;R&&R.z>=_&&C&&C.z<=E;){if(R.x>=x&&R.x<=T&&R.y>=m&&R.y<=v&&R!==s&&R!==o&&ma(a,f,l,u,h,p,R.x,R.y)&&dn(R.prev,R,R.next)>=0||(R=R.prevZ,C.x>=x&&C.x<=T&&C.y>=m&&C.y<=v&&C!==s&&C!==o&&ma(a,f,l,u,h,p,C.x,C.y)&&dn(C.prev,C,C.next)>=0))return!1;C=C.nextZ}for(;R&&R.z>=_;){if(R.x>=x&&R.x<=T&&R.y>=m&&R.y<=v&&R!==s&&R!==o&&ma(a,f,l,u,h,p,R.x,R.y)&&dn(R.prev,R,R.next)>=0)return!1;R=R.prevZ}for(;C&&C.z<=E;){if(C.x>=x&&C.x<=T&&C.y>=m&&C.y<=v&&C!==s&&C!==o&&ma(a,f,l,u,h,p,C.x,C.y)&&dn(C.prev,C,C.next)>=0)return!1;C=C.nextZ}return!0}function jg(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Po(n,s)&&np(n,t,t.next,s)&&ka(n,s)&&ka(s,n)&&(e.push(n.i,t.i,s.i),za(t),za(t.next),t=i=s),t=t.next}while(t!==i);return Cr(t)}function Kg(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&ax(o,a)){let l=ip(o,a);o=Cr(o,o.next),l=Cr(l,l.next),Oa(o,e,t,n,s,r,0),Oa(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Qg(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,h=ep(i,a,l,n,!1);h===h.next&&(h.steiner=!0),s.push(ox(h))}s.sort(ex);for(let r=0;r<s.length;r++)t=tx(s[r],t);return t}function ex(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function tx(i,e){let t=nx(i,e);if(!t)return e;let n=ip(t,i);return Cr(n,n.next),Cr(t,t.next)}function nx(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(Po(i,t))return t;do{if(Po(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,h=o.y,f=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&tp(s<h?n:r,s,l,h,s<h?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);ka(t,i)&&(u<f||u===f&&(t.x>o.x||t.x===o.x&&ix(o,t)))&&(o=t,f=u)}t=t.next}while(t!==a);return o}function ix(i,e){return dn(i.prev,i,e.prev)<0&&dn(e.next,i,i.next)<0}function sx(i,e,t,n){let s=i;do s.z===0&&(s.z=Pu(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,rx(s)}function rx(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let h=0;h<t&&(a++,o=o.nextZ,!!o);h++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Pu(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function ox(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function tp(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function ma(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&tp(i,e,t,n,s,r,o,a)}function ax(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!lx(i,e)&&(ka(i,e)&&ka(e,i)&&cx(i,e)&&(dn(i.prev,i,e.prev)||dn(i,e.prev,e))||Po(i,e)&&dn(i.prev,i,i.next)>0&&dn(e.prev,e,e.next)>0)}function dn(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Po(i,e){return i.x===e.x&&i.y===e.y}function np(i,e,t,n){let s=tc(dn(i,e,t)),r=tc(dn(i,e,n)),o=tc(dn(t,n,i)),a=tc(dn(t,n,e));return!!(s!==r&&o!==a||s===0&&ec(i,t,e)||r===0&&ec(i,n,e)||o===0&&ec(t,i,n)||a===0&&ec(t,e,n))}function ec(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function tc(i){return i>0?1:i<0?-1:0}function lx(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&np(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function ka(i,e){return dn(i.prev,i,i.next)<0?dn(i,e,i.next)>=0&&dn(i,i.prev,e)>=0:dn(i,e,i.prev)<0||dn(i,i.next,e)<0}function cx(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function ip(i,e){let t=Lu(i.i,i.x,i.y),n=Lu(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function i0(i,e,t,n){let s=Lu(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function za(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Lu(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function hx(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Du=class{static triangulate(e,t,n=2){return Zg(e,t,n)}},Rr=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];s0(e),r0(n,e);let o=e.length;t.forEach(s0);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,r0(n,t[l]);let a=Du.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function s0(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function r0(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Wi=class i extends Mn{constructor(e=new Pi([new Se(.5,.5),new Se(-.5,.5),new Se(-.5,-.5),new Se(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let h=e[a];o(h)}this.setAttribute("position",new qt(s,3)),this.setAttribute("uv",new qt(r,2)),this.computeVertexNormals();function o(a){let l=[],h=t.curveSegments!==void 0?t.curveSegments:12,f=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,p=t.bevelEnabled!==void 0?t.bevelEnabled:!0,x=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:x-.1,T=t.bevelOffset!==void 0?t.bevelOffset:0,v=t.bevelSegments!==void 0?t.bevelSegments:3,_=t.extrudePath,E=t.UVGenerator!==void 0?t.UVGenerator:ux,R,C=!1,O,b,d,w;if(_){R=_.getSpacedPoints(f),C=!0,p=!1;let ge=_.isCatmullRomCurve3?_.closed:!1;O=_.computeFrenetFrames(f,ge),b=new J,d=new J,w=new J}p||(v=0,x=0,m=0,T=0);let G=a.extractPoints(h),N=G.shape,V=G.holes;!Rr.isClockWise(N)&&(N=N.reverse());for(let ge=0,De=V.length;ge<De;ge++){let we=V[ge];Rr.isClockWise(we)&&(V[ge]=we.reverse())}function F(ge){let we=10000000000000001e-36,qe=ge[0];for(let Fe=1;Fe<=ge.length;Fe++){let Ge=Fe%ge.length,je=ge[Ge],tt=je.x-qe.x,mt=je.y-qe.y,Lt=tt*tt+mt*mt,j=Math.max(Math.abs(je.x),Math.abs(je.y),Math.abs(qe.x),Math.abs(qe.y)),_n=we*j*j;if(Lt<=_n){ge.splice(Ge,1),Fe--;continue}qe=je}}F(N),V.forEach(F);let H=V.length,W=N;for(let ge=0;ge<H;ge++){let De=V[ge];N=N.concat(De)}function Y(ge,De,we){return De||vt("ExtrudeGeometry: vec does not exist"),ge.clone().addScaledVector(De,we)}let X=N.length;function te(ge,De,we){let qe,Fe,Ge,je=ge.x-De.x,tt=ge.y-De.y,mt=we.x-ge.x,Lt=we.y-ge.y,j=je*je+tt*tt,_n=je*Lt-tt*mt;if(Math.abs(_n)>Number.EPSILON){let Ut=Math.sqrt(j),Et=Math.sqrt(mt*mt+Lt*Lt),Ae=De.x-tt/Ut,Ht=De.y+je/Ut,gt=we.x-Lt/Et,Mt=we.y+mt/Et,k=((gt-Ae)*Lt-(Mt-Ht)*mt)/(je*Lt-tt*mt);qe=Ae+je*k-ge.x,Fe=Ht+tt*k-ge.y;let S=qe*qe+Fe*Fe;if(S<=2)return new Se(qe,Fe);Ge=Math.sqrt(S/2)}else{let Ut=!1;je>Number.EPSILON?mt>Number.EPSILON&&(Ut=!0):je<-Number.EPSILON?mt<-Number.EPSILON&&(Ut=!0):Math.sign(tt)===Math.sign(Lt)&&(Ut=!0),Ut?(qe=-tt,Fe=je,Ge=Math.sqrt(j)):(qe=je,Fe=tt,Ge=Math.sqrt(j/2))}return new Se(qe/Ge,Fe/Ge)}let Q=[];for(let ge=0,De=W.length,we=De-1,qe=ge+1;ge<De;ge++,we++,qe++)we===De&&(we=0),qe===De&&(qe=0),Q[ge]=te(W[ge],W[we],W[qe]);let ne=[],be,Ue=Q.concat();for(let ge=0,De=H;ge<De;ge++){let we=V[ge];be=[];for(let qe=0,Fe=we.length,Ge=Fe-1,je=qe+1;qe<Fe;qe++,Ge++,je++)Ge===Fe&&(Ge=0),je===Fe&&(je=0),be[qe]=te(we[qe],we[Ge],we[je]);ne.push(be),Ue=Ue.concat(be)}let ce;if(v===0)ce=Rr.triangulateShape(W,V);else{let ge=[],De=[];for(let we=0;we<v;we++){let qe=we/v,Fe=x*Math.cos(qe*Math.PI/2),Ge=m*Math.sin(qe*Math.PI/2)+T;for(let je=0,tt=W.length;je<tt;je++){let mt=Y(W[je],Q[je],Ge);nt(mt.x,mt.y,-Fe),qe===0&&ge.push(mt)}for(let je=0,tt=H;je<tt;je++){let mt=V[je];be=ne[je];let Lt=[];for(let j=0,_n=mt.length;j<_n;j++){let Ut=Y(mt[j],be[j],Ge);nt(Ut.x,Ut.y,-Fe),qe===0&&Lt.push(Ut)}qe===0&&De.push(Lt)}}ce=Rr.triangulateShape(ge,De)}let A=ce.length,g=m+T;for(let ge=0;ge<X;ge++){let De=p?Y(N[ge],Ue[ge],g):N[ge];C?(d.copy(O.normals[0]).multiplyScalar(De.x),b.copy(O.binormals[0]).multiplyScalar(De.y),w.copy(R[0]).add(d).add(b),nt(w.x,w.y,w.z)):nt(De.x,De.y,0)}for(let ge=1;ge<=f;ge++)for(let De=0;De<X;De++){let we=p?Y(N[De],Ue[De],g):N[De];C?(d.copy(O.normals[ge]).multiplyScalar(we.x),b.copy(O.binormals[ge]).multiplyScalar(we.y),w.copy(R[ge]).add(d).add(b),nt(w.x,w.y,w.z)):nt(we.x,we.y,u/f*ge)}for(let ge=v-1;ge>=0;ge--){let De=ge/v,we=x*Math.cos(De*Math.PI/2),qe=m*Math.sin(De*Math.PI/2)+T;for(let Fe=0,Ge=W.length;Fe<Ge;Fe++){let je=Y(W[Fe],Q[Fe],qe);nt(je.x,je.y,u+we)}for(let Fe=0,Ge=V.length;Fe<Ge;Fe++){let je=V[Fe];be=ne[Fe];for(let tt=0,mt=je.length;tt<mt;tt++){let Lt=Y(je[tt],be[tt],qe);C?nt(Lt.x,Lt.y+R[f-1].y,R[f-1].x+we):nt(Lt.x,Lt.y,u+we)}}}oe(),ot();function oe(){let ge=s.length/3;if(p){let De=0,we=X*De;for(let qe=0;qe<A;qe++){let Fe=ce[qe];Vt(Fe[2]+we,Fe[1]+we,Fe[0]+we)}De=f+v*2,we=X*De;for(let qe=0;qe<A;qe++){let Fe=ce[qe];Vt(Fe[0]+we,Fe[1]+we,Fe[2]+we)}}else{for(let De=0;De<A;De++){let we=ce[De];Vt(we[2],we[1],we[0])}for(let De=0;De<A;De++){let we=ce[De];Vt(we[0]+X*f,we[1]+X*f,we[2]+X*f)}}n.addGroup(ge,s.length/3-ge,0)}function ot(){let ge=s.length/3,De=0;Ie(W,De),De+=W.length;for(let we=0,qe=V.length;we<qe;we++){let Fe=V[we];Ie(Fe,De),De+=Fe.length}n.addGroup(ge,s.length/3-ge,1)}function Ie(ge,De){let we=ge.length;for(;--we>=0;){let qe=we,Fe=we-1;Fe<0&&(Fe=ge.length-1);for(let Ge=0,je=f+v*2;Ge<je;Ge++){let tt=X*Ge,mt=X*(Ge+1),Lt=De+qe+tt,j=De+Fe+tt,_n=De+Fe+mt,Ut=De+qe+mt;ft(Lt,j,_n,Ut)}}}function nt(ge,De,we){l.push(ge),l.push(De),l.push(we)}function Vt(ge,De,we){wt(ge),wt(De),wt(we);let qe=s.length/3,Fe=E.generateTopUV(n,s,qe-3,qe-2,qe-1);At(Fe[0]),At(Fe[1]),At(Fe[2])}function ft(ge,De,we,qe){wt(ge),wt(De),wt(qe),wt(De),wt(we),wt(qe);let Fe=s.length/3,Ge=E.generateSideWallUV(n,s,Fe-6,Fe-3,Fe-2,Fe-1);At(Ge[0]),At(Ge[1]),At(Ge[3]),At(Ge[1]),At(Ge[2]),At(Ge[3])}function wt(ge){s.push(l[ge*3+0]),s.push(l[ge*3+1]),s.push(l[ge*3+2])}function At(ge){r.push(ge.x),r.push(ge.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return fx(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Iu[s.type]().fromJSON(s)),new i(n,e.options)}},ux={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],h=e[s*3],f=e[s*3+1];return[new Se(r,o),new Se(a,l),new Se(h,f)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],h=e[n*3],f=e[n*3+1],u=e[n*3+2],p=e[s*3],x=e[s*3+1],m=e[s*3+2],T=e[r*3],v=e[r*3+1],_=e[r*3+2];return Math.abs(a-f)<Math.abs(o-h)?[new Se(o,1-l),new Se(h,1-u),new Se(p,1-m),new Se(T,1-_)]:[new Se(a,1-l),new Se(f,1-u),new Se(x,1-m),new Se(v,1-_)]}};function fx(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var gn=class i extends Mc{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},xi=class i extends Mn{constructor(e=[new Se(0,-.5),new Se(.5,0),new Se(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Ft(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],h=[],f=1/t,u=new J,p=new Se,x=new J,m=new J,T=new J,v=0,_=0;for(let E=0;E<=e.length-1;E++)switch(E){case 0:v=e[E+1].x-e[E].x,_=e[E+1].y-e[E].y,x.x=_*1,x.y=-v,x.z=_*0,T.copy(x),x.normalize(),l.push(x.x,x.y,x.z);break;case e.length-1:T.normalize(),l.push(T.x,T.y,T.z);break;default:v=e[E+1].x-e[E].x,_=e[E+1].y-e[E].y,x.x=_*1,x.y=-v,x.z=_*0,m.copy(x),x.x+=T.x,x.y+=T.y,x.z+=T.z,x.normalize(),l.push(x.x,x.y,x.z),T.copy(m)}for(let E=0;E<=t;E++){let R=n+E*f*s,C=Math.sin(R),O=Math.cos(R);for(let b=0;b<=e.length-1;b++){u.x=e[b].x*C,u.y=e[b].y,u.z=e[b].x*O,o.push(u.x,u.y,u.z),p.x=E/t,p.y=b/(e.length-1),a.push(p.x,p.y);let d=l[3*b+0]*C,w=l[3*b+1],G=l[3*b+0]*O;h.push(d,w,G)}}for(let E=0;E<t;E++)for(let R=0;R<e.length-1;R++){let C=R+E*e.length,O=C,b=C+e.length,d=C+e.length+1,w=C+1;r.push(O,b,w),r.push(d,w,b)}this.setIndex(r),this.setAttribute("position",new qt(o,3)),this.setAttribute("uv",new qt(a,2)),this.setAttribute("normal",new qt(h,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Li=class i extends Mn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),h=a+1,f=l+1,u=e/a,p=t/l,x=[],m=[],T=[],v=[];for(let _=0;_<f;_++){let E=_*p-o;for(let R=0;R<h;R++){let C=R*u-r;m.push(C,-E,0),T.push(0,0,1),v.push(R/a),v.push(1-_/l)}}for(let _=0;_<l;_++)for(let E=0;E<a;E++){let R=E+h*_,C=E+h*(_+1),O=E+1+h*(_+1),b=E+1+h*_;x.push(R,C,b),x.push(C,O,b)}this.setIndex(x),this.setAttribute("position",new qt(m,3)),this.setAttribute("normal",new qt(T,3)),this.setAttribute("uv",new qt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var yi=class i extends Mn{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),h=0,f=[],u=new J,p=new J,x=[],m=[],T=[],v=[];for(let _=0;_<=n;_++){let E=[],R=_/n,C=o+R*a,O=e*Math.cos(C),b=Math.sqrt(e*e-O*O),d=0;_===0&&o===0?d=.5/t:_===n&&l===Math.PI&&(d=-.5/t);for(let w=0;w<=t;w++){let G=w/t,N=s+G*r;u.x=-b*Math.cos(N),u.y=O,u.z=b*Math.sin(N),m.push(u.x,u.y,u.z),p.copy(u).normalize(),T.push(p.x,p.y,p.z),v.push(G+d,1-R),E.push(h++)}f.push(E)}for(let _=0;_<n;_++)for(let E=0;E<t;E++){let R=f[_][E+1],C=f[_][E],O=f[_+1][E],b=f[_+1][E+1];(_!==0||o>0)&&x.push(R,C,b),(_!==n-1||l<Math.PI)&&x.push(C,O,b)}this.setIndex(x),this.setAttribute("position",new qt(m,3)),this.setAttribute("normal",new qt(T,3)),this.setAttribute("uv",new qt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Hn=class i extends Mn{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],h=[],f=[],u=[],p=new J,x=new J,m=new J;for(let T=0;T<=n;T++){let v=o+T/n*a;for(let _=0;_<=s;_++){let E=_/s*r;x.x=(e+t*Math.cos(v))*Math.cos(E),x.y=(e+t*Math.cos(v))*Math.sin(E),x.z=t*Math.sin(v),h.push(x.x,x.y,x.z),p.x=e*Math.cos(E),p.y=e*Math.sin(E),m.subVectors(x,p).normalize(),f.push(m.x,m.y,m.z),u.push(_/s),u.push(T/n)}}for(let T=1;T<=n;T++)for(let v=1;v<=s;v++){let _=(s+1)*T+v-1,E=(s+1)*(T-1)+v-1,R=(s+1)*(T-1)+v,C=(s+1)*T+v;l.push(_,E,C),l.push(E,R,C)}this.setIndex(l),this.setAttribute("position",new qt(h,3)),this.setAttribute("normal",new qt(f,3)),this.setAttribute("uv",new qt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function zr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(o0(s))s.isRenderTargetTexture?(St("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(o0(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Zn(i){let e={};for(let t=0;t<i.length;t++){let n=zr(i[t]);for(let s in n)e[s]=n[s]}return e}function o0(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function dx(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function mf(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Xt.workingColorSpace}var sp={clone:zr,merge:Zn},px=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,mx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,_i=class extends Ys{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=px,this.fragmentShader=mx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=zr(e.uniforms),this.uniformsGroups=dx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new rt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Se().fromArray(s.value);break;case"v3":this.uniforms[n].value=new J().fromArray(s.value);break;case"v4":this.uniforms[n].value=new en().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ct().fromArray(s.value);break;case"m4":this.uniforms[n].value=new $t().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Rc=class extends _i{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},wn=class extends Ys{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new rt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Rh,this.normalScale=new Se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rs,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Cc=class extends Ys{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=k0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ic=class extends Ys{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function fo(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function nc(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ks=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Pc=class extends Ks{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Au,endingEnd:Au}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ru:r=e,a=2*t-n;break;case Cu:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ru:o=e,l=2*n-t;break;case Cu:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let h=(n-t)*.5,f=this.valueSize;this._weightPrev=h/(t-a),this._weightNext=h/(l-n),this._offsetPrev=r*f,this._offsetNext=o*f}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,h=l-a,f=this._offsetPrev,u=this._offsetNext,p=this._weightPrev,x=this._weightNext,m=(n-t)/(s-t),T=m*m,v=T*m,_=-p*v+2*p*T-p*m,E=(1+p)*v+(-1.5-2*p)*T+(-.5+p)*m+1,R=(-1-x)*v+(1.5+x)*T+.5*m,C=x*v-x*T;for(let O=0;O!==a;++O)r[O]=_*o[f+O]+E*o[h+O]+R*o[l+O]+C*o[u+O];return r}},Lc=class extends Ks{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,h=l-a,f=(n-t)/(s-t),u=1-f;for(let p=0;p!==a;++p)r[p]=o[h+p]*u+o[l+p]*f;return r}},Dc=class extends Ks{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Nc=class extends Ks{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,h=l-a,f=this.inTangents,u=this.outTangents;if(!f||!u){let m=(n-t)/(s-t),T=1-m;for(let v=0;v!==a;++v)r[v]=o[h+v]*T+o[l+v]*m;return r}let p=a*2,x=e-1;for(let m=0;m!==a;++m){let T=o[h+m],v=o[l+m],_=x*p+m*2,E=u[_],R=u[_+1],C=e*p+m*2,O=f[C],b=f[C+1],d=xx(n,t,E,O,s);r[m]=rp(d,T,R,b,v)}return r}};function rp(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function gx(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function xx(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=rp(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=gx(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var vi=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=fo(t,this.TimeBufferType),this.values=fo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:fo(e.times,Array),values:fo(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),nc(e.settings)&&(n.settings={inTangents:fo(e.settings.inTangents,Array),outTangents:fo(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Dc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Lc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Pc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Nc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case va:t=this.InterpolantFactoryMethodDiscrete;break;case gc:t=this.InterpolantFactoryMethodLinear;break;case oc:t=this.InterpolantFactoryMethodSmooth;break;case Tu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return St("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return va;case this.InterpolantFactoryMethodLinear:return gc;case this.InterpolantFactoryMethodSmooth:return oc;case this.InterpolantFactoryMethodBezier:return Tu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;nc(this.settings)&&(a0(this.settings.inTangents,e),a0(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;nc(this.settings)&&(l0(this.settings.inTangents,e),l0(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(vt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(vt("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){vt("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){vt("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&rg(s))for(let a=0,l=s.length;a!==l;++a){let h=s[a];if(isNaN(h)){vt("KeyframeTrack: Value is not a valid number.",this,a,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===oc,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,h=e[a],f=e[a+1];if(h!==f&&(a!==1||h!==e[0]))if(s)l=!0;else{let u=a*n,p=u-n,x=u+n;for(let m=0;m!==n;++m){let T=t[u+m];if(T!==t[p+m]||T!==t[x+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,p=o*n;for(let x=0;x!==n;++x)t[p+x]=t[u+x]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,h=0;h!==n;++h)t[l+h]=t[a+h];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,nc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function a0(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function l0(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}vi.prototype.ValueTypeName="";vi.prototype.TimeBufferType=Float32Array;vi.prototype.ValueBufferType=Float32Array;vi.prototype.DefaultInterpolation=gc;var Qs=class extends vi{constructor(e,t,n){super(e,t,n)}};Qs.prototype.ValueTypeName="bool";Qs.prototype.ValueBufferType=Array;Qs.prototype.DefaultInterpolation=va;Qs.prototype.InterpolantFactoryMethodLinear=void 0;Qs.prototype.InterpolantFactoryMethodSmooth=void 0;var Uc=class extends vi{constructor(e,t,n,s){super(e,t,n,s)}};Uc.prototype.ValueTypeName="color";var Fc=class extends vi{constructor(e,t,n,s){super(e,t,n,s)}};Fc.prototype.ValueTypeName="number";var Oc=class extends Ks{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),h=e*a;for(let f=h+a;h!==f;h+=4)Ii.slerpFlat(r,0,o,h-a,o,h,l);return r}},Ba=class extends vi{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Oc(this.times,this.values,this.getValueSize(),e)}};Ba.prototype.ValueTypeName="quaternion";Ba.prototype.InterpolantFactoryMethodSmooth=void 0;var er=class extends vi{constructor(e,t,n){super(e,t,n)}};er.prototype.ValueTypeName="string";er.prototype.ValueBufferType=Array;er.prototype.DefaultInterpolation=va;er.prototype.InterpolantFactoryMethodLinear=void 0;er.prototype.InterpolantFactoryMethodSmooth=void 0;var kc=class extends vi{constructor(e,t,n,s){super(e,t,n,s)}};kc.prototype.ValueTypeName="vector";var zc=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(f){a++,r===!1&&s.onStart!==void 0&&s.onStart(f,o,a),r=!0},this.itemEnd=function(f){o++,s.onProgress!==void 0&&s.onProgress(f,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,u){return h.push(f,u),this},this.removeHandler=function(f){let u=h.indexOf(f);return u!==-1&&h.splice(u,2),this},this.getHandler=function(f){for(let u=0,p=h.length;u<p;u+=2){let x=h[u],m=h[u+1];if(x.global&&(x.lastIndex=0),x.test(f))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},op=new zc,Bc=class{constructor(e){this.manager=e!==void 0?e:op,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Bc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Lo=class extends Bn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new rt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ha=class extends Lo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Bn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new rt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Eu=new $t,c0=new J,h0=new J,Ga=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Se(512,512),this.mapType=ai,this.map=null,this.mapPass=null,this.matrix=new $t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $s,this._frameExtents=new Se(1,1),this._viewportCount=1,this._viewports=[new en(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;c0.setFromMatrixPosition(e.matrixWorld),t.position.copy(c0),h0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(h0),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Eu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Eu,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,h=s?s.y/r.y:0;e.coordinateSystem===_o||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+h,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+h,0,0,.5,.5,0,0,0,1),t.multiply(Eu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ic=new J,sc=new Ii,ns=new J,Ir=class extends Bn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $t,this.projectionMatrix=new $t,this.projectionMatrixInverse=new $t,this.coordinateSystem=Ci,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ic,sc,ns),ns.x===1&&ns.y===1&&ns.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ic,sc,ns.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(ic,sc,ns),ns.x===1&&ns.y===1&&ns.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ic,sc,ns.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Xs=new J,u0=new Se,f0=new Se,Wn=class extends Ir{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Mo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ga*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Mo*2*Math.atan(Math.tan(ga*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Xs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Xs.x,Xs.y).multiplyScalar(-e/Xs.z),Xs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Xs.x,Xs.y).multiplyScalar(-e/Xs.z)}getViewSize(e,t){return this.getViewBounds(e,u0,f0),t.subVectors(f0,u0)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ga*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,h=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/h,s*=o.width/l,n*=o.height/h}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Nu=class extends Ga{constructor(){super(new Wn(90,1,.5,500)),this.isPointLightShadow=!0}},tr=class extends Lo{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Nu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Pr=class extends Ir{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,a-=f*this.view.offsetY,l=a-f*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Uu=class extends Ga{constructor(){super(new Pr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Do=class extends Lo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Bn.DEFAULT_UP),this.updateMatrix(),this.target=new Bn,this.shadow=new Uu}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var po=-90,mo=1,No=class extends Bn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Wn(po,mo,e,t);s.layers=this.layers,this.add(s);let r=new Wn(po,mo,e,t);r.layers=this.layers,this.add(r);let o=new Wn(po,mo,e,t);o.layers=this.layers,this.add(o);let a=new Wn(po,mo,e,t);a.layers=this.layers,this.add(a);let l=new Wn(po,mo,e,t);l.layers=this.layers,this.add(l);let h=new Wn(po,mo,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let h of t)this.remove(h);if(e===Ci)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===_o)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,h,f]=this.children,u=e.getRenderTarget(),p=e.getActiveCubeFace(),x=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let T=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let v=!1;e.isWebGLRenderer===!0?v=e.state.buffers.depth.getReversed():v=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),n.texture.mipmapsAutoUpdate=T,e.setRenderTarget(n,5,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(u,p,x),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Hc=class extends Wn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var gf="\\[\\]\\.:\\/",yx=new RegExp("["+gf+"]","g"),xf="[^"+gf+"]",_x="[^"+gf.replace("\\.","")+"]",vx=/((?:WC+[\/:])*)/.source.replace("WC",xf),Mx=/(WCOD+)?/.source.replace("WCOD",_x),Sx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",xf),bx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",xf),wx=new RegExp("^"+vx+Mx+Sx+bx+"$"),Ex=["material","materials","bones","map"],rc=["__proto__","constructor","prototype"],Fu=class{constructor(e,t,n){let s=n||hn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},hn=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(yx,"")}static parseTrackName(e){let t=wx.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Ex.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){St("PropertyBinding: No target node found for track: "+this.path+".");return}if(rc.includes(n)||rc.includes(t.objectIndex)||rc.includes(s)||rc.includes(r)){vt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let h=t.objectIndex;switch(n){case"materials":if(!e.material){vt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){vt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){vt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===h){h=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){vt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){vt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){vt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(h!==void 0){if(e[h]===void 0){vt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let o=e[s];if(o===void 0){let h=t.nodeName;vt("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){vt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){vt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){vt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};hn.Composite=Fu;hn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};hn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};hn.prototype.GetterByBindingType=[hn.prototype._getValue_direct,hn.prototype._getValue_array,hn.prototype._getValue_arrayElement,hn.prototype._getValue_toArray];hn.prototype.SetterByBindingTypeAndVersioning=[[hn.prototype._setValue_direct,hn.prototype._setValue_direct_setNeedsUpdate,hn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[hn.prototype._setValue_array,hn.prototype._setValue_array_setNeedsUpdate,hn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[hn.prototype._setValue_arrayElement,hn.prototype._setValue_arrayElement_setNeedsUpdate,hn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[hn.prototype._setValue_fromArray,hn.prototype._setValue_fromArray_setNeedsUpdate,hn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var G2=new Float32Array(1);var d0=new $t,Lr=class{constructor(e,t,n=0,s=1/0){this.ray=new Aa(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new bo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):vt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return d0.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(d0),this}intersectObject(e,t=!0,n=[]){return Ou(e,this,n,t),n.sort(p0),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Ou(e[s],this,n,t);return n.sort(p0),n}};function p0(i,e){return i.distance-e.distance}function Ou(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Ou(r[o],e,t,!0)}}var bf=class bf{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};bf.prototype.isMatrix2=!0;var ku=bf;function yf(i,e,t,n){let s=Tx(n);switch(t){case rf:return i*e;case Zc:return i*e/s.components*s.byteLength;case $c:return i*e/s.components*s.byteLength;case ir:return i*e*2/s.components*s.byteLength;case Jc:return i*e*2/s.components*s.byteLength;case of:return i*e*3/s.components*s.byteLength;case qi:return i*e*4/s.components*s.byteLength;case jc:return i*e*4/s.components*s.byteLength;case qa:case Ya:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Za:case $a:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Qc:case th:return Math.max(i,16)*Math.max(e,8)/4;case Kc:case eh:return Math.max(i,8)*Math.max(e,8)/2;case nh:case ih:case rh:case oh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case sh:case Ja:case ah:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case lh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ch:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case hh:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case uh:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case fh:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case dh:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ph:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case mh:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case gh:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case xh:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case yh:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case _h:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case vh:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Mh:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Sh:case bh:case wh:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Eh:case Th:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ja:case Ah:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Tx(i){switch(i){case ai:case ef:return{byteLength:1,components:1};case Oo:case tf:case Mi:return{byteLength:2,components:1};case qc:case Yc:return{byteLength:2,components:4};case Xi:case Xc:case ti:return{byteLength:4,components:1};case nf:case sf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?St("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Rp(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Dx(i){let e=new WeakMap;function t(l,h){let f=l.array,u=l.usage,p=f.byteLength,x=i.createBuffer();i.bindBuffer(h,x),i.bufferData(h,f,u),l.onUploadCallback();let m;if(f instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)m=i.HALF_FLOAT;else if(f instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(f instanceof Int16Array)m=i.SHORT;else if(f instanceof Uint32Array)m=i.UNSIGNED_INT;else if(f instanceof Int32Array)m=i.INT;else if(f instanceof Int8Array)m=i.BYTE;else if(f instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:x,type:m,bytesPerElement:f.BYTES_PER_ELEMENT,version:l.version,size:p}}function n(l,h,f){let u=h.array,p=h.updateRanges;if(i.bindBuffer(f,l),p.length===0)i.bufferSubData(f,0,u);else{p.sort(s);let x=0;for(let m=1;m<p.length;m++){let T=p[x],v=p[m];v.start<=T.start+T.count+1?T.count=Math.max(T.count,v.start+v.count-T.start):(++x,p[x]=v)}p.length=x+1;for(let m=0,T=p.length;m<T;m++){let v=p[m];i.bufferSubData(f,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(l,h){return l.start-h.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=e.get(l);h&&(i.deleteBuffer(h.buffer),e.delete(l))}function a(l,h){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let f=e.get(l);if(f===void 0)e.set(l,t(l,h));else if(f.version<l.version){if(f.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(f.buffer,l,h),f.version=l.version}}return{get:r,remove:o,update:a}}var Nx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ux=`#ifdef USE_ALPHAHASH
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
#endif`,Fx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ox=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,kx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,zx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Bx=`#ifdef USE_AOMAP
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
#endif`,Hx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Gx=`#ifdef USE_BATCHING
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
#endif`,Vx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Wx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Xx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,qx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Yx=`#ifdef USE_IRIDESCENCE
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
#endif`,Zx=`#ifdef USE_BUMPMAP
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
#endif`,$x=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Jx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,jx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Kx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Qx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,e1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,t1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,n1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,i1=`#define PI 3.141592653589793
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
} // validated`,s1=`vec3 transformedNormal = objectNormal;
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
#endif`,r1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,o1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,a1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,l1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,c1="gl_FragColor = linearToOutputTexel( gl_FragColor );",h1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,u1=`#ifdef USE_ENVMAP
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
#endif`,f1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,d1=`#ifdef USE_ENVMAP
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
#endif`,p1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,m1=`#ifdef USE_ENVMAP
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
#endif`,g1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,x1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,y1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,v1=`#ifdef USE_GRADIENTMAP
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
}`,M1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,S1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,b1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,w1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,E1=`#ifdef USE_ANISOTROPY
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
#endif`,T1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,A1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,R1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,C1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,I1=`PhysicalMaterial material;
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
#endif`,P1=`uniform sampler2D dfgLUT;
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
}`,L1=`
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
#endif`,D1=`#if defined( RE_IndirectDiffuse )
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
#endif`,N1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,U1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,F1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,O1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,k1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,z1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,B1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,H1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,G1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,V1=`#if defined( USE_POINTS_UV )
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
#endif`,W1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,X1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,q1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Y1=`#if defined( USE_MORPHCOLORS )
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
#endif`,Z1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$1=`#ifdef USE_MORPHTARGETS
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
#endif`,J1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,j1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,K1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Q1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ey=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ty=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ny=`#ifdef USE_NORMALMAP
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
#endif`,iy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,sy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ry=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,oy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ay=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ly=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,cy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,hy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,uy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,fy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,dy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,py=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,my=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,yy=`float getShadowMask() {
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
}`,_y=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,vy=`#ifdef USE_SKINNING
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
#endif`,My=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Sy=`#ifdef USE_SKINNING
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
#endif`,by=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,wy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ey=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ty=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ay=`#ifdef USE_TRANSMISSION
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
#endif`,Ry=`#ifdef USE_TRANSMISSION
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
#endif`,Cy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Iy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Py=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ly=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Dy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ny=`uniform sampler2D t2D;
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
}`,Uy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fy=`uniform float backgroundBlurriness;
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
}`,Oy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ky=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zy=`#include <common>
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
}`,By=`#if DEPTH_PACKING == 3200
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
}`,Hy=`#define DISTANCE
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
}`,Gy=`#define DISTANCE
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
}`,Vy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Wy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xy=`uniform float scale;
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
}`,qy=`uniform vec3 diffuse;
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
}`,Yy=`#include <common>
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
}`,Zy=`uniform vec3 diffuse;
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
}`,$y=`#define LAMBERT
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
}`,Jy=`#define LAMBERT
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
}`,jy=`#define MATCAP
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
}`,Ky=`#define MATCAP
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
}`,Qy=`#define NORMAL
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
}`,e_=`#define NORMAL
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
}`,t_=`#define PHONG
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
}`,n_=`#define PHONG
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
}`,i_=`#define STANDARD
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
}`,s_=`#define STANDARD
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
}`,r_=`#define TOON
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
}`,o_=`#define TOON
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
}`,a_=`uniform float size;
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
}`,l_=`uniform vec3 diffuse;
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
}`,c_=`#include <common>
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
}`,h_=`uniform vec3 color;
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
}`,u_=`uniform float rotation;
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
}`,f_=`uniform vec3 diffuse;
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
}`,kt={alphahash_fragment:Nx,alphahash_pars_fragment:Ux,alphamap_fragment:Fx,alphamap_pars_fragment:Ox,alphatest_fragment:kx,alphatest_pars_fragment:zx,aomap_fragment:Bx,aomap_pars_fragment:Hx,batching_pars_vertex:Gx,batching_vertex:Vx,begin_vertex:Wx,beginnormal_vertex:Xx,bsdfs:qx,iridescence_fragment:Yx,bumpmap_pars_fragment:Zx,clipping_planes_fragment:$x,clipping_planes_pars_fragment:Jx,clipping_planes_pars_vertex:jx,clipping_planes_vertex:Kx,color_fragment:Qx,color_pars_fragment:e1,color_pars_vertex:t1,color_vertex:n1,common:i1,defaultnormal_vertex:s1,displacementmap_pars_vertex:r1,displacementmap_vertex:o1,emissivemap_fragment:a1,emissivemap_pars_fragment:l1,colorspace_fragment:c1,colorspace_pars_fragment:h1,envmap_fragment:u1,envmap_common_pars_fragment:f1,envmap_pars_fragment:d1,envmap_pars_vertex:p1,envmap_physical_pars_fragment:E1,envmap_vertex:m1,fog_vertex:g1,fog_pars_vertex:x1,fog_fragment:y1,fog_pars_fragment:_1,gradientmap_pars_fragment:v1,lightmap_pars_fragment:M1,lights_lambert_fragment:S1,lights_lambert_pars_fragment:b1,lights_pars_begin:w1,lights_toon_fragment:T1,lights_toon_pars_fragment:A1,lights_phong_fragment:R1,lights_phong_pars_fragment:C1,lights_physical_fragment:I1,lights_physical_pars_fragment:P1,lights_fragment_begin:L1,lights_fragment_maps:D1,lights_fragment_end:N1,lightprobes_pars_fragment:U1,logdepthbuf_fragment:F1,logdepthbuf_pars_fragment:O1,logdepthbuf_pars_vertex:k1,logdepthbuf_vertex:z1,map_fragment:B1,map_pars_fragment:H1,map_particle_fragment:G1,map_particle_pars_fragment:V1,metalnessmap_fragment:W1,metalnessmap_pars_fragment:X1,morphinstance_vertex:q1,morphcolor_vertex:Y1,morphnormal_vertex:Z1,morphtarget_pars_vertex:$1,morphtarget_vertex:J1,normal_fragment_begin:j1,normal_fragment_maps:K1,normal_pars_fragment:Q1,normal_pars_vertex:ey,normal_vertex:ty,normalmap_pars_fragment:ny,clearcoat_normal_fragment_begin:iy,clearcoat_normal_fragment_maps:sy,clearcoat_pars_fragment:ry,iridescence_pars_fragment:oy,opaque_fragment:ay,packing:ly,premultiplied_alpha_fragment:cy,project_vertex:hy,dithering_fragment:uy,dithering_pars_fragment:fy,roughnessmap_fragment:dy,roughnessmap_pars_fragment:py,shadowmap_pars_fragment:my,shadowmap_pars_vertex:gy,shadowmap_vertex:xy,shadowmask_pars_fragment:yy,skinbase_vertex:_y,skinning_pars_vertex:vy,skinning_vertex:My,skinnormal_vertex:Sy,specularmap_fragment:by,specularmap_pars_fragment:wy,tonemapping_fragment:Ey,tonemapping_pars_fragment:Ty,transmission_fragment:Ay,transmission_pars_fragment:Ry,uv_pars_fragment:Cy,uv_pars_vertex:Iy,uv_vertex:Py,worldpos_vertex:Ly,background_vert:Dy,background_frag:Ny,backgroundCube_vert:Uy,backgroundCube_frag:Fy,cube_vert:Oy,cube_frag:ky,depth_vert:zy,depth_frag:By,distance_vert:Hy,distance_frag:Gy,equirect_vert:Vy,equirect_frag:Wy,linedashed_vert:Xy,linedashed_frag:qy,meshbasic_vert:Yy,meshbasic_frag:Zy,meshlambert_vert:$y,meshlambert_frag:Jy,meshmatcap_vert:jy,meshmatcap_frag:Ky,meshnormal_vert:Qy,meshnormal_frag:e_,meshphong_vert:t_,meshphong_frag:n_,meshphysical_vert:i_,meshphysical_frag:s_,meshtoon_vert:r_,meshtoon_frag:o_,points_vert:a_,points_frag:l_,shadow_vert:c_,shadow_frag:h_,sprite_vert:u_,sprite_frag:f_},tl=class extends ei{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ca(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ri(5,5,5),r=new _i({name:"CubemapFromEquirect",uniforms:zr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Gn,blending:Nr});r.uniforms.tEquirect.value=t;let o=new Pt(s,r),a=t.minFilter;return t.minFilter===Fr&&(t.minFilter=Kn),new No(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Lh=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new No(1,10,null),this._boxMesh=new Pt(new ri(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Is||e.mapping===nr?(this._cubemapMaterial===null&&(this._cubemapMaterial=lp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ap(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=lp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ap(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Dh(i,e,t){return new tl(i,{minFilter:Fr,generateMipmaps:e,type:Mi,colorSpace:Ma,depthBuffer:t})}function zo(i,e,t){return new _i({name:i,uniforms:e,vertexShader:kt.cube_vert,fragmentShader:t,side:Gn,blending:Nr,depthTest:!1,depthWrite:!1})}function ap(i){return zo(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function lp(i){return zo(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var d_=256,cp=256,p_=512,Tf=class{constructor(e){this._cubeMapGenerator=new Lh(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Ka(6/r),16),d_),a=Math.min(2*o,cp),l=2/a,h=2/o,f=Math.max(Math.sqrt(Math.max(r*r-h*h/3-l*l/6,0)),.25*h);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Dh(o,!1,!1),n.texture.minFilter=Kn);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=m_());let p=this._blurMaterial.uniforms;return p.envMap.value=u.texture,p.falloff.value=-.5/(f*f),p.level.value=Math.log2(u.width/a),p.sourceSize.value=a,p.radius.value=o>16?Math.ceil(4*f/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Is||e.mapping===nr?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Ka(s),cp),p_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Dh(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function m_(){return zo("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ye={common:{diffuse:{value:new rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ct},alphaMap:{value:null},alphaMapTransform:{value:new Ct},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ct}},envmap:{envMap:{value:null},envMapRotation:{value:new Ct},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ct}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ct}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ct},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ct},normalScale:{value:new Se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ct},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ct}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ct}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ct}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new rt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ct},alphaTest:{value:0},uvTransform:{value:new Ct}},sprite:{diffuse:{value:new rt(16777215)},opacity:{value:1},center:{value:new Se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ct},alphaMap:{value:null},alphaMapTransform:{value:new Ct},alphaTest:{value:0}}},hs={basic:{uniforms:Zn([Ye.common,Ye.specularmap,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.fog]),vertexShader:kt.meshbasic_vert,fragmentShader:kt.meshbasic_frag},lambert:{uniforms:Zn([Ye.common,Ye.specularmap,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.fog,Ye.lights,{emissive:{value:new rt(0)},envMapIntensity:{value:1}}]),vertexShader:kt.meshlambert_vert,fragmentShader:kt.meshlambert_frag},phong:{uniforms:Zn([Ye.common,Ye.specularmap,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.fog,Ye.lights,{emissive:{value:new rt(0)},specular:{value:new rt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:kt.meshphong_vert,fragmentShader:kt.meshphong_frag},standard:{uniforms:Zn([Ye.common,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.roughnessmap,Ye.metalnessmap,Ye.fog,Ye.lights,{emissive:{value:new rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:kt.meshphysical_vert,fragmentShader:kt.meshphysical_frag},toon:{uniforms:Zn([Ye.common,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.gradientmap,Ye.fog,Ye.lights,{emissive:{value:new rt(0)}}]),vertexShader:kt.meshtoon_vert,fragmentShader:kt.meshtoon_frag},matcap:{uniforms:Zn([Ye.common,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.fog,{matcap:{value:null}}]),vertexShader:kt.meshmatcap_vert,fragmentShader:kt.meshmatcap_frag},points:{uniforms:Zn([Ye.points,Ye.fog]),vertexShader:kt.points_vert,fragmentShader:kt.points_frag},dashed:{uniforms:Zn([Ye.common,Ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:kt.linedashed_vert,fragmentShader:kt.linedashed_frag},depth:{uniforms:Zn([Ye.common,Ye.displacementmap]),vertexShader:kt.depth_vert,fragmentShader:kt.depth_frag},normal:{uniforms:Zn([Ye.common,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,{opacity:{value:1}}]),vertexShader:kt.meshnormal_vert,fragmentShader:kt.meshnormal_frag},sprite:{uniforms:Zn([Ye.sprite,Ye.fog]),vertexShader:kt.sprite_vert,fragmentShader:kt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ct},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:kt.background_vert,fragmentShader:kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ct}},vertexShader:kt.backgroundCube_vert,fragmentShader:kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:kt.cube_vert,fragmentShader:kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:kt.equirect_vert,fragmentShader:kt.equirect_frag},distance:{uniforms:Zn([Ye.common,Ye.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:kt.distance_vert,fragmentShader:kt.distance_frag},shadow:{uniforms:Zn([Ye.lights,Ye.fog,{color:{value:new rt(0)},opacity:{value:1}}]),vertexShader:kt.shadow_vert,fragmentShader:kt.shadow_frag}};hs.physical={uniforms:Zn([hs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ct},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ct},clearcoatNormalScale:{value:new Se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ct},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ct},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ct},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ct},sheen:{value:0},sheenColor:{value:new rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ct},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ct},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ct},transmissionSamplerSize:{value:new Se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ct},attenuationDistance:{value:0},attenuationColor:{value:new rt(0)},specularColor:{value:new rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ct},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ct},anisotropyVector:{value:new Se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ct}}]),vertexShader:kt.meshphysical_vert,fragmentShader:kt.meshphysical_frag};var Ih={r:0,b:0,g:0},g_=new $t,Cp=new Ct;Cp.set(-1,0,0,0,1,0,0,0,1);function x_(i,e,t,n,s,r){let o=new rt(0),a=s===!0?0:1,l,h,f=null,u=0,p=null,x=new WeakMap,m=null;function T(O){let b=O.isScene===!0?O.background:null;if(b&&b.isTexture){let d=b.mapping;(d===Is||d===nr||d===Wa||d===Xa)&&O.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=v(O):b=e.get(b)}return b}function v(O){let b=O.background,d=x.get(O);d===void 0&&(d={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){d.texture.removeEventListener("dispose",d.onTextureDispose),d.texture=null,d.renderTarget.dispose(),d.renderTarget=null}},x.set(O,d));let w=O.backgroundBlurriness;if(d.texture!==b||d.version!==b.pmremVersion||d.blurriness!==w){let G=b.image;if(!(G&&(b.isCubeTexture===!0?G.length===6&&G.includes(void 0)===!1:G.height>0)))return null;m===null&&(m=new Tf(i)),d.renderTarget=m.fromTexture(b,w,d.renderTarget),d.texture!==b&&(d.texture!==null&&d.texture.removeEventListener("dispose",d.onTextureDispose),b.addEventListener("dispose",d.onTextureDispose),d.texture=b),d.version=b.pmremVersion,d.blurriness=w}return d.renderTarget.texture}function _(O){let b=!1,d=T(O);d===null?R(o,a):d&&d.isColor&&(R(d,1),b=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function E(O,b){let d=T(b);d&&d.isCubeTexture?(h===void 0&&(h=new Pt(new ri(1,1,1),new _i({name:"BackgroundCubeMaterial",uniforms:zr(hs.backgroundCube.uniforms),vertexShader:hs.backgroundCube.vertexShader,fragmentShader:hs.backgroundCube.fragmentShader,side:Gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,G,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=d,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(g_.makeRotationFromEuler(b.backgroundRotation)).transpose(),d.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(Cp),h.material.toneMapped=Xt.getTransfer(d.colorSpace)!==jt,(f!==d||u!==d.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,f=d,u=d.version,p=i.toneMapping),h.layers.enableAll(),O.unshift(h,h.geometry,h.material,0,0,null)):d&&d.isTexture&&(l===void 0&&(l=new Pt(new Li(2,2),new _i({name:"BackgroundMaterial",uniforms:zr(hs.background.uniforms),vertexShader:hs.background.vertexShader,fragmentShader:hs.background.fragmentShader,side:oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=d,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=Xt.getTransfer(d.colorSpace)!==jt,d.matrixAutoUpdate===!0&&d.updateMatrix(),l.material.uniforms.uvTransform.value.copy(d.matrix),(f!==d||u!==d.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,f=d,u=d.version,p=i.toneMapping),l.layers.enableAll(),O.unshift(l,l.geometry,l.material,0,0,null))}function R(O,b){O.getRGB(Ih,mf(i)),t.buffers.color.setClear(Ih.r,Ih.g,Ih.b,b,r)}function C(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),x=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return o},setClearColor:function(O,b=1){o.set(O),a=b,R(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(O){a=O,R(o,a)},render:_,addToRenderList:E,dispose:C}}function y_(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,o=!1;function a(V,U,F,H,W){let Y=!1,X=u(V,H,F,U);r!==X&&(r=X,h(r.object)),Y=x(V,H,F,W),Y&&m(V,H,F,W),W!==null&&e.update(W,i.ELEMENT_ARRAY_BUFFER),(Y||o)&&(o=!1,C(V,U,F,H),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function l(){return i.createVertexArray()}function h(V){return i.bindVertexArray(V)}function f(V){return i.deleteVertexArray(V)}function u(V,U,F,H){let W=H.wireframe===!0,Y=n[U.id];Y===void 0&&(Y={},n[U.id]=Y);let X=V.isInstancedMesh===!0?V.id:0,te=Y[X];te===void 0&&(te={},Y[X]=te);let Q=te[F.id];Q===void 0&&(Q={},te[F.id]=Q);let ne=Q[W];return ne===void 0&&(ne=p(l()),Q[W]=ne),ne}function p(V){let U=[],F=[],H=[];for(let W=0;W<t;W++)U[W]=0,F[W]=0,H[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:F,attributeDivisors:H,object:V,attributes:{},index:null}}function x(V,U,F,H){let W=r.attributes,Y=U.attributes,X=0,te=F.getAttributes();for(let Q in te)if(te[Q].location>=0){let be=W[Q],Ue=Y[Q];if(Ue===void 0&&(Q==="instanceMatrix"&&V.instanceMatrix&&(Ue=V.instanceMatrix),Q==="instanceColor"&&V.instanceColor&&(Ue=V.instanceColor)),be===void 0||be.attribute!==Ue||Ue&&be.data!==Ue.data)return!0;X++}return r.attributesNum!==X||r.index!==H}function m(V,U,F,H){let W={},Y=U.attributes,X=0,te=F.getAttributes();for(let Q in te)if(te[Q].location>=0){let be=Y[Q];be===void 0&&(Q==="instanceMatrix"&&V.instanceMatrix&&(be=V.instanceMatrix),Q==="instanceColor"&&V.instanceColor&&(be=V.instanceColor));let Ue={};Ue.attribute=be,be&&be.data&&(Ue.data=be.data),W[Q]=Ue,X++}r.attributes=W,r.attributesNum=X,r.index=H}function T(){let V=r.newAttributes;for(let U=0,F=V.length;U<F;U++)V[U]=0}function v(V){_(V,0)}function _(V,U){let F=r.newAttributes,H=r.enabledAttributes,W=r.attributeDivisors;F[V]=1,H[V]===0&&(i.enableVertexAttribArray(V),H[V]=1),W[V]!==U&&(i.vertexAttribDivisor(V,U),W[V]=U)}function E(){let V=r.newAttributes,U=r.enabledAttributes;for(let F=0,H=U.length;F<H;F++)U[F]!==V[F]&&(i.disableVertexAttribArray(F),U[F]=0)}function R(V,U,F,H,W,Y,X){X===!0?i.vertexAttribIPointer(V,U,F,W,Y):i.vertexAttribPointer(V,U,F,H,W,Y)}function C(V,U,F,H){T();let W=H.attributes,Y=F.getAttributes(),X=U.defaultAttributeValues;for(let te in Y){let Q=Y[te];if(Q.location>=0){let ne=W[te];if(ne===void 0&&(te==="instanceMatrix"&&V.instanceMatrix&&(ne=V.instanceMatrix),te==="instanceColor"&&V.instanceColor&&(ne=V.instanceColor)),ne!==void 0){let be=ne.normalized,Ue=ne.itemSize,ce=e.get(ne);if(ce===void 0)continue;let A=ce.buffer,g=ce.type,oe=ce.bytesPerElement,ot=g===i.INT||g===i.UNSIGNED_INT||ne.gpuType===Xc;if(ne.isInterleavedBufferAttribute){let Ie=ne.data,nt=Ie.isInterleavedBuffer===!0?Ie.stride:Ie.itemSize,Vt=ne.offset;if(Ie.isInstancedInterleavedBuffer||Ie.isInstancedBufferAttribute){for(let ft=0;ft<Q.locationSize;ft++)_(Q.location+ft,Ie.meshPerAttribute);V.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=Ie.meshPerAttribute*Ie.count)}else for(let ft=0;ft<Q.locationSize;ft++)v(Q.location+ft);i.bindBuffer(i.ARRAY_BUFFER,A);for(let ft=0;ft<Q.locationSize;ft++)R(Q.location+ft,Ue/Q.locationSize,g,be,nt*oe,(Vt+Ue/Q.locationSize*ft)*oe,ot)}else{if(ne.isInstancedBufferAttribute){for(let Ie=0;Ie<Q.locationSize;Ie++)_(Q.location+Ie,ne.meshPerAttribute);V.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let Ie=0;Ie<Q.locationSize;Ie++)v(Q.location+Ie);i.bindBuffer(i.ARRAY_BUFFER,A);for(let Ie=0;Ie<Q.locationSize;Ie++)R(Q.location+Ie,Ue/Q.locationSize,g,be,Ue*oe,Ue/Q.locationSize*Ie*oe,ot)}}else if(X!==void 0){let be=X[te];if(be!==void 0)switch(be.length){case 2:i.vertexAttrib2fv(Q.location,be);break;case 3:i.vertexAttrib3fv(Q.location,be);break;case 4:i.vertexAttrib4fv(Q.location,be);break;default:i.vertexAttrib1fv(Q.location,be)}}}}E()}function O(){G();for(let V in n){let U=n[V];for(let F in U){let H=U[F];for(let W in H){let Y=H[W];for(let X in Y)f(Y[X].object),delete Y[X];delete H[W]}}delete n[V]}}function b(V){if(n[V.id]===void 0)return;let U=n[V.id];for(let F in U){let H=U[F];for(let W in H){let Y=H[W];for(let X in Y)f(Y[X].object),delete Y[X];delete H[W]}}delete n[V.id]}function d(V){for(let U in n){let F=n[U];for(let H in F){let W=F[H];if(W[V.id]===void 0)continue;let Y=W[V.id];for(let X in Y)f(Y[X].object),delete Y[X];delete W[V.id]}}}function w(V){for(let U in n){let F=n[U],H=V.isInstancedMesh===!0?V.id:0,W=F[H];if(W!==void 0){for(let Y in W){let X=W[Y];for(let te in X)f(X[te].object),delete X[te];delete W[Y]}delete F[H],Object.keys(F).length===0&&delete n[U]}}}function G(){N(),o=!0,r!==s&&(r=s,h(r.object))}function N(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:G,resetDefaultState:N,dispose:O,releaseStatesOfGeometry:b,releaseStatesOfObject:w,releaseStatesOfProgram:d,initAttributes:T,enableAttribute:v,disableUnusedAttributes:E}}function __(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,f){f!==0&&(i.drawArraysInstanced(n,l,h,f),t.update(h,n,f))}function a(l,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,f);let p=0;for(let x=0;x<f;x++)p+=h[x];t.update(p,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function v_(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let d=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(d){return!(d!==qi&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(d){let w=d===Mi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(d!==ai&&d!==ti&&!w&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(d){if(d==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp",f=l(h);f!==h&&(St("WebGLRenderer:",h,"not supported, using",f,"instead."),h=f);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&St("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&St("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let x=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=i.getParameter(i.MAX_TEXTURE_SIZE),v=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),_=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),R=i.getParameter(i.MAX_VARYING_VECTORS),C=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),O=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:h,logarithmicDepthBuffer:p,reversedDepthBuffer:u,maxTextures:x,maxVertexTextures:m,maxTextureSize:T,maxCubemapSize:v,maxAttributes:_,maxVertexUniforms:E,maxVaryings:R,maxFragmentUniforms:C,maxSamples:O,samples:b}}function M_(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Gi,a=new Ct,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){let x=u.length!==0||p||n!==0||s;return s=p,n=u.length,x},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,p){t=f(u,p,0)},this.setState=function(u,p,x){let m=u.clippingPlanes,T=u.clipIntersection,v=u.clipShadows,_=i.get(u);if(!s||m===null||m.length===0||r&&!v)r?f(null):h();else{let E=r?0:n,R=E*4,C=_.clippingState||null;l.value=C,C=f(m,p,R,x);for(let O=0;O!==R;++O)C[O]=t[O];_.clippingState=C,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=E}};function h(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function f(u,p,x,m){let T=u!==null?u.length:0,v=null;if(T!==0){if(v=l.value,m!==!0||v===null){let _=x+T*4,E=p.matrixWorldInverse;a.getNormalMatrix(E),(v===null||v.length<_)&&(v=new Float32Array(_));for(let R=0,C=x;R!==T;++R,C+=4)o.copy(u[R]).applyMatrix4(E,a),o.normal.toArray(v,C),v[C+3]=o.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=T,e.numIntersection=0,v}}var hp=256,S_=3,b_=20,Ip=256,Pp=16,w_=3,E_=new J,T_=new rt,Nh=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Lh(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=E_}=r,l=this._renderer;this._setSize(o);let h=this._allocateTarget(),f=this._getSourceTarget(!0);t>0&&(f.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,p=l.autoClearColor,x=l.autoClearDepth,m=l.autoClearStencil,T=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,T===null&&(e.background=l.getClearColor(T_));let v=new No(n,s,f);return v.position.copy(a),v.update(l,e),l.autoClear=u,l.autoClearColor=p,l.autoClearDepth=x,l.autoClearStencil=m,e.background=T,t>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(h,t)),this._applyPMREM(h),h}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(hp,Ka(e))}_fromTexture(e,t){e.mapping===Is||e.mapping===nr?this._setSize(e.image.length===0?hp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Dh(e,!1,!1),n=Math.log2(e)-S_;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Dh(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=A_(),this._integrationMaterial=R_());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Pp);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-w_)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Ip*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=C_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function A_(){return zo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ip}u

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
	`)}function R_(){return zo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Pp}},`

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
	`)}function C_(){return zo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${b_}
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
	`)}function I_(i){let e=new WeakMap,t=new WeakMap,n=null;function s(p,x=!1){return p==null?null:x?o(p):r(p)}function r(p){if(p&&p.isTexture){let x=p.mapping;if(x===Wa||x===Xa)if(e.has(p)){let m=e.get(p).texture;return a(m,p.mapping)}else{let m=p.image;if(m&&m.height>0){let T=new tl(m.height);return T.fromEquirectangularTexture(i,p),e.set(p,T),p.addEventListener("dispose",h),a(T.texture,p.mapping)}else return null}}return p}function o(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let x=p.mapping,m=x===Wa||x===Xa,T=x===Is||x===nr;if(m||T){let v=t.get(p),_=v!==void 0?v.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==_)return n===null&&(n=new Nh(i)),v=m?n.fromEquirectangular(p,v):n.fromCubemap(p,v),v.texture.pmremVersion=p.pmremVersion,t.set(p,v),v.texture;if(v!==void 0)return v.texture;{let E=p.image;return m&&E&&E.height>0||T&&E&&l(E)?(n===null&&(n=new Nh(i)),v=m?n.fromEquirectangular(p):n.fromCubemap(p),v.texture.pmremVersion=p.pmremVersion,t.set(p,v),p.addEventListener("dispose",f),v.texture):null}}}return p}function a(p,x){return x===Wa?p.mapping=Is:x===Xa&&(p.mapping=nr),p}function l(p){let x=0,m=6;for(let T=0;T<m;T++)p[T]!==void 0&&x++;return x===m}function h(p){let x=p.target;x.removeEventListener("dispose",h);let m=e.get(x);m!==void 0&&(e.delete(x),m.dispose())}function f(p){let x=p.target;x.removeEventListener("dispose",f);let m=t.get(x);m!==void 0&&(t.delete(x),m.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function P_(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ss("WebGLRenderer: "+n+" extension not supported."),s}}}function L_(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let v in m.attributes)e.remove(m.attributes[v]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let T=r.get(m);T&&(e.remove(T),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function h(m,T){return s[T.id]!==void 0||(T.addEventListener("dispose",a),s[T.id]=new WeakRef(T),o.register(T,T.id,T),t.memory.geometries++),T}function f(m){let T=m.attributes;for(let v in T)e.update(T[v],i.ARRAY_BUFFER)}function u(m){let T=m.index,v=m.attributes.position,_=0;if(v===void 0)return;let E=T!==null?T.count:v.count-1,R=v.count>=65535?Ao:To,C=new R(Math.ceil(E/3)*6,1),O=C.array;if(T!==null){let d=T.array;_=T.version;for(let w=0,G=0;w<E;w+=3){let N=d[w+0],V=d[w+1],U=d[w+2];O[G++]=N,O[G++]=V,O[G++]=V,O[G++]=U,O[G++]=U,O[G++]=N}}else{_=v.version;for(let d=0,w=0;d<E;d+=3){let G=d+0,N=d+1,V=d+2;O[w++]=G,O[w++]=N,O[w++]=N,O[w++]=V,O[w++]=V,O[w++]=G}}C.version=_;let b=r.get(m);b&&e.remove(b),r.set(m,C)}function p(m){let T=r.get(m);if(T){let v=m.index;v!==null&&T.version<v.version&&u(m)}else u(m);return r.get(m)}function x(){for(let m in s){let T=s[m].deref();T!==void 0&&l(T)}}return{get:h,update:f,getWireframeAttribute:p,dispose:x}}function D_(i,e,t){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,p){i.drawElements(n,p,r,u*o),t.update(p,n,1)}function h(u,p,x){x!==0&&(i.drawElementsInstanced(n,p,r,u*o,x),t.update(p,n,x))}function f(u,p,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,u,0,x);let T=0;for(let v=0;v<x;v++)T+=p[v];t.update(T,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=h,this.renderMultiDraw=f}function N_(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:vt("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function U_(i,e,t){let n=new WeakMap,s=new en;function r(o,a,l){let h=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=f!==void 0?f.length:0,p=n.get(a);if(p===void 0||p.count!==u){let G=function(){d.dispose(),n.delete(a),a.removeEventListener("dispose",G)};p!==void 0&&p.texture.dispose();let x=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,T=a.morphAttributes.color!==void 0,v=a.morphAttributes.position||[],_=a.morphAttributes.normal||[],E=a.morphAttributes.color||[],R=0;x===!0&&(R=1),m===!0&&(R=2),T===!0&&(R=3);let C=a.attributes.position.count*R,O=1;C>e.maxTextureSize&&(O=Math.ceil(C/e.maxTextureSize),C=e.maxTextureSize);let b=new Float32Array(C*O*4*u),d=new wa(b,C,O,u);d.type=ti,d.needsUpdate=!0;let w=R*4;for(let N=0;N<u;N++){let V=v[N],U=_[N],F=E[N],H=C*O*4*N;for(let W=0;W<V.count;W++){let Y=W*w;x===!0&&(s.fromBufferAttribute(V,W),b[H+Y+0]=s.x,b[H+Y+1]=s.y,b[H+Y+2]=s.z,b[H+Y+3]=0),m===!0&&(s.fromBufferAttribute(U,W),b[H+Y+4]=s.x,b[H+Y+5]=s.y,b[H+Y+6]=s.z,b[H+Y+7]=0),T===!0&&(s.fromBufferAttribute(F,W),b[H+Y+8]=s.x,b[H+Y+9]=s.y,b[H+Y+10]=s.z,b[H+Y+11]=F.itemSize===4?s.w:1)}}p={count:u,texture:d,size:new Se(C,O)},n.set(a,p),a.addEventListener("dispose",G)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let x=0;for(let T=0;T<h.length;T++)x+=h[T];let m=a.morphTargetsRelative?1:1-x;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",h)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function F_(i,e,t,n,s){let r=new WeakMap;function o(h){let f=s.render.frame,u=h.geometry,p=e.get(h,u);if(r.get(p)!==f&&(e.update(p),r.set(p,f)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),r.get(h)!==f&&(t.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,i.ARRAY_BUFFER),r.set(h,f))),h.isSkinnedMesh){let x=h.skeleton;r.get(x)!==f&&(x.update(),r.set(x,f))}return p}function a(){r=new WeakMap}function l(h){let f=h.target;f.removeEventListener("dispose",l),n.releaseStatesOfObject(f),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:o,dispose:a}}var O_={[qu]:"LINEAR_TONE_MAPPING",[Yu]:"REINHARD_TONE_MAPPING",[Zu]:"CINEON_TONE_MAPPING",[$u]:"ACES_FILMIC_TONE_MAPPING",[ju]:"AGX_TONE_MAPPING",[Va]:"NEUTRAL_TONE_MAPPING",[Ju]:"CUSTOM_TONE_MAPPING"};function k_(i,e,t,n,s,r){let o=new ei(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,h=null,f=new Mn;f.setAttribute("position",new qt([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new qt([0,2,0,0,2,0],2));let u=new Rc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new Pt(f,u),x=new Pr(-1,1,1,-1,0,1),m=null,T=null,v=!1,_,E=null,R=[],C=!1,O=performance.now();this.setSize=function(b,d){o.setSize(b,d),a!==null&&a.setSize(b,d),l!==null&&l.setSize(b,d);for(let w=0;w<R.length;w++){let G=R[w];G.setSize&&G.setSize(b,d)}},this.setEffects=function(b){R=b,C=R.length>0&&R[0].isRenderPass===!0;let d=o.width,w=o.height;R.length>0&&a===null&&(a=new ei(d,w,{type:Mi,depthBuffer:!1,stencilBuffer:!1}),l=new ei(d,w,{type:Mi,depthBuffer:!1,stencilBuffer:!1}));let G=s===!0&&R.some(N=>N.needsDepthTexture===!0);G!==(o.depthTexture!==null)&&(G===!0&&h===null&&(h=new Vi(d,w),r===!0&&(h.format=ls,h.type=Or)),o.dispose(),o.depthTexture=G?h:null,o.resolveDepthBuffer=G,o.storeMultisampledDepthBuffer=G);for(let N=0;N<R.length;N++){let V=R[N];V.setSize&&V.setSize(d,w),G&&V.needsDepthTexture===!0&&V.setDepthTexture&&V.setDepthTexture(h)}},this.begin=function(b,d){if(v||b.toneMapping===as&&R.length===0)return!1;if(E=d,d!==null){let w=d.width,G=d.height;(o.width!==w||o.height!==G)&&this.setSize(w,G)}return C===!1&&b.setRenderTarget(o),_=b.toneMapping,b.toneMapping=as,!0},this.hasRenderPass=function(){return C},this.end=function(b){b.toneMapping=_,v=!0;let d=performance.now(),w=(d-O)/1e3;O=d;let G=o,N=a;for(let V=0;V<R.length;V++){let U=R[V];U.enabled!==!1&&(U.render(b,N,G,w),U.needsSwap!==!1&&(G=N,N=N===a?l:a))}if(m!==b.outputColorSpace||T!==b.toneMapping){m=b.outputColorSpace,T=b.toneMapping,u.defines={},Xt.getTransfer(m)===jt&&(u.defines.SRGB_TRANSFER="");let V=O_[T];V&&(u.defines[V]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=G.texture,b.setRenderTarget(E),b.render(p,x),E=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h!==null&&h.dispose(),f.dispose(),u.dispose()}}var Lp=new Qn,Dp=new Vi(1,1),Np=new Ia(1),Up=new wa,Fp=new _c,Op=new Ca,up=[],fp=[],dp=new Float32Array(16),pp=new Float32Array(9),mp=new Float32Array(4);function Bo(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=up[s];if(r===void 0&&(r=new Float32Array(s),up[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Nn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Un(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Fh(i,e){let t=fp[e];t===void 0&&(t=new Int32Array(e),fp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function z_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function B_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nn(t,e))return;i.uniform2fv(this.addr,e),Un(t,e)}}function H_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Nn(t,e))return;i.uniform3fv(this.addr,e),Un(t,e)}}function G_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nn(t,e))return;i.uniform4fv(this.addr,e),Un(t,e)}}function V_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Nn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Un(t,e)}else{if(Nn(t,n))return;mp.set(n),i.uniformMatrix2fv(this.addr,!1,mp),Un(t,n)}}function W_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Nn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Un(t,e)}else{if(Nn(t,n))return;pp.set(n),i.uniformMatrix3fv(this.addr,!1,pp),Un(t,n)}}function X_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Nn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Un(t,e)}else{if(Nn(t,n))return;dp.set(n),i.uniformMatrix4fv(this.addr,!1,dp),Un(t,n)}}function q_(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Y_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nn(t,e))return;i.uniform2iv(this.addr,e),Un(t,e)}}function Z_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nn(t,e))return;i.uniform3iv(this.addr,e),Un(t,e)}}function $_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nn(t,e))return;i.uniform4iv(this.addr,e),Un(t,e)}}function J_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function j_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nn(t,e))return;i.uniform2uiv(this.addr,e),Un(t,e)}}function K_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nn(t,e))return;i.uniform3uiv(this.addr,e),Un(t,e)}}function Q_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nn(t,e))return;i.uniform4uiv(this.addr,e),Un(t,e)}}function Oh(i){return i.version===0&&(i.compareFunction=cf,i.needsUpdate=!0),i}function ev(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Oh(Dp):r=Lp,t.setTexture2D(e||r,s)}function tv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Fp,s)}function nv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Oh(Np):r=Op,t.setTextureCube(e||r,s)}function iv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Up,s)}function sv(i){switch(i){case 5126:return z_;case 35664:return B_;case 35665:return H_;case 35666:return G_;case 35674:return V_;case 35675:return W_;case 35676:return X_;case 5124:case 35670:return q_;case 35667:case 35671:return Y_;case 35668:case 35672:return Z_;case 35669:case 35673:return $_;case 5125:return J_;case 36294:return j_;case 36295:return K_;case 36296:return Q_;case 35678:case 36198:case 36298:case 36306:case 35682:return ev;case 35679:case 36299:case 36307:return tv;case 35680:case 36300:case 36308:case 36293:return nv;case 36289:case 36303:case 36311:case 36292:return iv}}function rv(i,e){i.uniform1fv(this.addr,e)}function ov(i,e){let t=Bo(e,this.size,2);i.uniform2fv(this.addr,t)}function av(i,e){let t=Bo(e,this.size,3);i.uniform3fv(this.addr,t)}function lv(i,e){let t=Bo(e,this.size,4);i.uniform4fv(this.addr,t)}function cv(i,e){let t=Bo(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function hv(i,e){let t=Bo(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function uv(i,e){let t=Bo(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function fv(i,e){i.uniform1iv(this.addr,e)}function dv(i,e){i.uniform2iv(this.addr,e)}function pv(i,e){i.uniform3iv(this.addr,e)}function mv(i,e){i.uniform4iv(this.addr,e)}function gv(i,e){i.uniform1uiv(this.addr,e)}function xv(i,e){i.uniform2uiv(this.addr,e)}function yv(i,e){i.uniform3uiv(this.addr,e)}function _v(i,e){i.uniform4uiv(this.addr,e)}function vv(i,e,t){let n=this.cache,s=e.length,r=Fh(t,s);Nn(n,r)||(i.uniform1iv(this.addr,r),Un(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Oh(Dp):o=Lp;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function Mv(i,e,t){let n=this.cache,s=e.length,r=Fh(t,s);Nn(n,r)||(i.uniform1iv(this.addr,r),Un(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Fp,r[o])}function Sv(i,e,t){let n=this.cache,s=e.length,r=Fh(t,s);Nn(n,r)||(i.uniform1iv(this.addr,r),Un(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Oh(Np):o=Op;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function bv(i,e,t){let n=this.cache,s=e.length,r=Fh(t,s);Nn(n,r)||(i.uniform1iv(this.addr,r),Un(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Up,r[o])}function wv(i){switch(i){case 5126:return rv;case 35664:return ov;case 35665:return av;case 35666:return lv;case 35674:return cv;case 35675:return hv;case 35676:return uv;case 5124:case 35670:return fv;case 35667:case 35671:return dv;case 35668:case 35672:return pv;case 35669:case 35673:return mv;case 5125:return gv;case 36294:return xv;case 36295:return yv;case 36296:return _v;case 35678:case 36198:case 36298:case 36306:case 35682:return vv;case 35679:case 36299:case 36307:return Mv;case 35680:case 36300:case 36308:case 36293:return Sv;case 36289:case 36303:case 36311:case 36292:return bv}}var Af=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=sv(t.type)}},Rf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=wv(t.type)}},Cf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},wf=/(\w+)(\])?(\[|\.)?/g;function gp(i,e){i.seq.push(e),i.map[e.id]=e}function Ev(i,e,t){let n=i.name,s=n.length;for(wf.lastIndex=0;;){let r=wf.exec(n),o=wf.lastIndex,a=r[1],l=r[2]==="]",h=r[3];if(l&&(a=a|0),h===void 0||h==="["&&o+2===s){gp(t,h===void 0?new Af(a,i,e):new Rf(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new Cf(a),gp(t,u)),t=u}}}var ko=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);Ev(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function xp(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Tv=37297,Av=0;function Rv(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var yp=new Ct;function Cv(i){Xt._getMatrix(yp,Xt.workingColorSpace,i);let e=`mat3( ${yp.elements.map(t=>t.toFixed(4))} )`;switch(Xt.getTransfer(i)){case Sa:return[e,"LinearTransferOETF"];case jt:return[e,"sRGBTransferOETF"];default:return St("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function _p(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Rv(i.getShaderSource(e),a)}else return r}function Iv(i,e){let t=Cv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Pv={[qu]:"Linear",[Yu]:"Reinhard",[Zu]:"Cineon",[$u]:"ACESFilmic",[ju]:"AgX",[Va]:"Neutral",[Ju]:"Custom"};function Lv(i,e){let t=Pv[e];return t===void 0?(St("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ph=new J;function Dv(){Xt.getLuminanceCoefficients(Ph);let i=Ph.x.toFixed(4),e=Ph.y.toFixed(4),t=Ph.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Nv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(el).join(`
`)}function Uv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Fv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function el(i){return i!==""}function vp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Mp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Ov=/^[ \t]*#include +<([\w\d./]+)>/gm;function If(i){return i.replace(Ov,kv)}function kv(i,e){let t=kt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return If(t)}var zv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Sp(i){return i.replace(zv,Bv)}function Bv(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function bp(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Hv={[Dr]:"SHADOWMAP_TYPE_PCF",[Uo]:"SHADOWMAP_TYPE_VSM"};function Gv(i){return Hv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Vv={[nr]:"ENVMAP_MODE_REFRACTION"};function Wv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Vv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Xv={[Xu]:"ENVMAP_BLENDING_MULTIPLY",[U0]:"ENVMAP_BLENDING_MIX",[F0]:"ENVMAP_BLENDING_ADD"};function qv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Xv[i.combine]||"ENVMAP_BLENDING_NONE"}function Yv(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Gv(t),h=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=Wv(t),u=qv(t),p=Nv(t),x=Uv(r),m=s.createProgram(),T,v,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(T=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(el).join(`
`),T.length>0&&(T+=`
`),v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(el).join(`
`),v.length>0&&(v+=`
`)):(T=[bp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(el).join(`
`),v=[bp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==as?"#define TONE_MAPPING":"",t.toneMapping!==as?kt.tonemapping_pars_fragment:"",t.toneMapping!==as?Lv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",kt.colorspace_pars_fragment,Iv("linearToOutputTexel",t.outputColorSpace),Dv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(el).join(`
`)),o=If(o),o=vp(o,t),o=Mp(o,t),a=If(a),a=vp(a,t),a=Mp(a,t),o=Sp(o),a=Sp(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,T=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+T,v=["#define varying in",t.glslVersion===hf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===hf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let E=_+T+o,R=_+v+a,C=xp(s,s.VERTEX_SHADER,E),O=xp(s,s.FRAGMENT_SHADER,R);s.attachShader(m,C),s.attachShader(m,O),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function b(N){if(i.debug.checkShaderErrors){let V=s.getProgramInfoLog(m)||"",U=s.getShaderInfoLog(C)||"",F=s.getShaderInfoLog(O)||"",H=V.trim(),W=U.trim(),Y=F.trim(),X=!0,te=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,C,O);else{let Q=_p(s,C,"vertex"),ne=_p(s,O,"fragment");vt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+H+`
`+Q+`
`+ne)}else H!==""?St("WebGLProgram: Program Info Log:",H):(W===""||Y==="")&&(te=!1);te&&(N.diagnostics={runnable:X,programLog:H,vertexShader:{log:W,prefix:T},fragmentShader:{log:Y,prefix:v}})}s.deleteShader(C),s.deleteShader(O),d=new ko(s,m),w=Fv(s,m)}let d;this.getUniforms=function(){return d===void 0&&b(this),d};let w;this.getAttributes=function(){return w===void 0&&b(this),w};let G=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return G===!1&&(G=s.getProgramParameter(m,Tv)),G},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Av++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=C,this.fragmentShader=O,this}var Zv=0,Pf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Lf(e),t.set(e,n)),n}},Lf=class{constructor(e){this.id=Zv++,this.code=e,this.usedTimes=0}};function $v(i){return i===ir||i===Ja||i===ja}function Jv(i,e,t,n,s,r){let o=new bo,a=new Pf,l=new Set,h=[],f=new Map,u=n.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(d){return l.add(d),d===0?"uv":`uv${d}`}function m(d,w,G,N,V,U){let F=N.fog,H=V.geometry,W=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?N.environment:null,Y=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,X=e.get(d.envMap||W,Y),te=p[d.type],Q=n.precision;d.precision!==null&&(Q=n.getMaxPrecision(d.precision),Q!==d.precision&&St("WebGLProgram.getParameters:",d.precision,"not supported, using",Q,"instead."));let ne=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,be=ne!==void 0?ne.length:0,Ue=0;H.morphAttributes.position!==void 0&&(Ue=1),H.morphAttributes.normal!==void 0&&(Ue=2),H.morphAttributes.color!==void 0&&(Ue=3);let ce,A,g,oe;if(te){let Ne=hs[te];ce=Ne.vertexShader,A=Ne.fragmentShader}else{ce=d.vertexShader,A=d.fragmentShader;let Ne=a.getVertexShaderStage(d),Pe=a.getFragmentShaderStage(d);a.update(d,Ne,Pe),g=Ne.id,oe=Pe.id}let ot=i.getRenderTarget(),Ie=i.state.buffers.depth.getReversed(),nt=V.isInstancedMesh===!0,Vt=V.isBatchedMesh===!0,ft=!!d.map,wt=!!d.matcap,At=!!X,ge=At&&X.isPMREMTexture===!0,De=!!d.aoMap,we=!!d.lightMap,qe=!!d.bumpMap&&d.wireframe===!1,Fe=!!d.normalMap,Ge=!!d.displacementMap,je=!!d.emissiveMap,tt=!!d.metalnessMap,mt=!!d.roughnessMap,Lt=d.anisotropy>0,j=d.clearcoat>0,_n=d.diffuseRoughness>0,Ut=d.dispersion>0,Et=d.retroreflectivity>0,Ae=d.iridescence>0,Ht=d.sheen>0,gt=d.transmission>0,Mt=Lt&&!!d.anisotropyMap,k=j&&!!d.clearcoatMap,S=j&&!!d.clearcoatNormalMap,K=j&&!!d.clearcoatRoughnessMap,pe=_n&&!!d.diffuseRoughnessMap,fe=Ae&&!!d.iridescenceMap,Oe=Ae&&!!d.iridescenceThicknessMap,ze=Ht&&!!d.sheenColorMap,he=Ht&&!!d.sheenRoughnessMap,ue=!!d.specularMap,ke=!!d.specularColorMap,Ke=!!d.specularIntensityMap,q=gt&&!!d.transmissionMap,le=gt&&!!d.thicknessMap,Me=!!d.gradientMap,Ee=!!d.alphaMap,He=d.alphaTest>0,Ve=!!d.alphaHash,yt=!!d.extensions,xe=as;d.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(xe=i.toneMapping);let Dt=ge?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,at={shaderID:te,shaderType:d.type,shaderName:d.name,vertexShader:ce,fragmentShader:A,defines:d.defines,customVertexShaderID:g,customFragmentShaderID:oe,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:Q,batching:Vt,batchingColor:Vt&&V._colorsTexture!==null,instancing:nt,instancingColor:nt&&V.instanceColor!==null,instancingMorph:nt&&V.morphTexture!==null,outputColorSpace:ot===null?i.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:Xt.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:ft,matcap:wt,envMap:At,envMapMode:At&&X.mapping,envMapPMREM:ge,envMapMaxLod:ge?Dt.length-1:null,envMapSize:ge?Dt[0].width:null,aoMap:De,lightMap:we,bumpMap:qe,normalMap:Fe,displacementMap:Ge,emissiveMap:je,normalMapObjectSpace:Fe&&d.normalMapType===z0,normalMapTangentSpace:Fe&&d.normalMapType===Rh,packedNormalMap:Fe&&d.normalMapType===Rh&&$v(d.normalMap.format),metalnessMap:tt,roughnessMap:mt,anisotropy:Lt,anisotropyMap:Mt,clearcoat:j,clearcoatMap:k,clearcoatNormalMap:S,clearcoatRoughnessMap:K,diffuseRoughness:_n,diffuseRoughnessMap:pe,dispersion:Ut,retroreflection:Et,iridescence:Ae,iridescenceMap:fe,iridescenceThicknessMap:Oe,sheen:Ht,sheenColorMap:ze,sheenRoughnessMap:he,specularMap:ue,specularColorMap:ke,specularIntensityMap:Ke,transmission:gt,transmissionMap:q,thicknessMap:le,gradientMap:Me,opaque:d.transparent===!1&&d.blending===Fo&&d.alphaToCoverage===!1,alphaMap:Ee,alphaTest:He,alphaHash:Ve,combine:d.combine,mapUv:ft&&x(d.map.channel),aoMapUv:De&&x(d.aoMap.channel),lightMapUv:we&&x(d.lightMap.channel),bumpMapUv:qe&&x(d.bumpMap.channel),normalMapUv:Fe&&x(d.normalMap.channel),displacementMapUv:Ge&&x(d.displacementMap.channel),emissiveMapUv:je&&x(d.emissiveMap.channel),metalnessMapUv:tt&&x(d.metalnessMap.channel),roughnessMapUv:mt&&x(d.roughnessMap.channel),anisotropyMapUv:Mt&&x(d.anisotropyMap.channel),clearcoatMapUv:k&&x(d.clearcoatMap.channel),clearcoatNormalMapUv:S&&x(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&x(d.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:pe&&x(d.diffuseRoughnessMap.channel),iridescenceMapUv:fe&&x(d.iridescenceMap.channel),iridescenceThicknessMapUv:Oe&&x(d.iridescenceThicknessMap.channel),sheenColorMapUv:ze&&x(d.sheenColorMap.channel),sheenRoughnessMapUv:he&&x(d.sheenRoughnessMap.channel),specularMapUv:ue&&x(d.specularMap.channel),specularColorMapUv:ke&&x(d.specularColorMap.channel),specularIntensityMapUv:Ke&&x(d.specularIntensityMap.channel),transmissionMapUv:q&&x(d.transmissionMap.channel),thicknessMapUv:le&&x(d.thicknessMap.channel),alphaMapUv:Ee&&x(d.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(Fe||Lt),vertexNormals:!!H.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!H.attributes.uv&&(ft||Ee),fog:!!F,useFog:d.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||H.attributes.normal===void 0&&Fe===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Ie,skinning:V.isSkinnedMesh===!0,hasPositionAttribute:H.attributes.position!==void 0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:be,morphTextureStride:Ue,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(Ne=>Ne.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:d.dithering,shadowMapEnabled:i.shadowMap.enabled&&G.length>0,shadowMapType:i.shadowMap.type,toneMapping:xe,decodeVideoTexture:ft&&d.map.isVideoTexture===!0&&Xt.getTransfer(d.map.colorSpace)===jt,decodeVideoTextureEmissive:je&&d.emissiveMap.isVideoTexture===!0&&Xt.getTransfer(d.emissiveMap.colorSpace)===jt,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===Kt,flipSided:d.side===Gn,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:yt&&d.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(yt&&d.extensions.multiDraw===!0||Vt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return at.vertexUv1s=l.has(1),at.vertexUv2s=l.has(2),at.vertexUv3s=l.has(3),l.clear(),at}function T(d){let w=[];if(d.shaderID?w.push(d.shaderID):(w.push(d.customVertexShaderID),w.push(d.customFragmentShaderID)),d.defines!==void 0)for(let G in d.defines)w.push(G),w.push(d.defines[G]);return d.isRawShaderMaterial===!1&&(v(w,d),_(w,d)),w.push(d.customProgramCacheKey),w.join()}function v(d,w){d.push(w.precision),d.push(w.outputColorSpace),d.push(w.envMapMode),d.push(w.envMapPMREM),d.push(w.envMapMaxLod),d.push(w.envMapSize),d.push(w.mapUv),d.push(w.alphaMapUv),d.push(w.lightMapUv),d.push(w.aoMapUv),d.push(w.bumpMapUv),d.push(w.normalMapUv),d.push(w.displacementMapUv),d.push(w.emissiveMapUv),d.push(w.metalnessMapUv),d.push(w.roughnessMapUv),d.push(w.anisotropyMapUv),d.push(w.clearcoatMapUv),d.push(w.clearcoatNormalMapUv),d.push(w.clearcoatRoughnessMapUv),d.push(w.diffuseRoughnessMapUv),d.push(w.iridescenceMapUv),d.push(w.iridescenceThicknessMapUv),d.push(w.sheenColorMapUv),d.push(w.sheenRoughnessMapUv),d.push(w.specularMapUv),d.push(w.specularColorMapUv),d.push(w.specularIntensityMapUv),d.push(w.transmissionMapUv),d.push(w.thicknessMapUv),d.push(w.combine),d.push(w.fogExp2),d.push(w.sizeAttenuation),d.push(w.morphTargetsCount),d.push(w.numSunLights),d.push(w.numDirLights),d.push(w.numPointLights),d.push(w.numSpotLights),d.push(w.numSpotLightMaps),d.push(w.numHemiLights),d.push(w.numRectAreaLights),d.push(w.numSunLightShadows),d.push(w.numDirLightShadows),d.push(w.numPointLightShadows),d.push(w.numSpotLightShadows),d.push(w.numSpotLightShadowsWithMaps),d.push(w.numLightProbeGrids),d.push(w.shadowMapType),d.push(w.toneMapping),d.push(w.numClippingPlanes),d.push(w.numClipIntersection),d.push(w.depthPacking)}function _(d,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.diffuseRoughness&&o.enable(25),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),d.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),d.push(o.mask)}function E(d){let w=p[d.type],G;if(w){let N=hs[w];G=sp.clone(N.uniforms)}else G=d.uniforms;return G}function R(d,w){let G=f.get(w);return G!==void 0?++G.usedTimes:(G=new Yv(i,w,d,s),h.push(G),f.set(w,G)),G}function C(d){if(--d.usedTimes===0){let w=h.indexOf(d);h[w]=h[h.length-1],h.pop(),f.delete(d.cacheKey),d.destroy()}}function O(d){a.remove(d)}function b(){a.dispose()}return{getParameters:m,getProgramCacheKey:T,getUniforms:E,acquireProgram:R,releaseProgram:C,releaseShaderCache:O,programs:h,dispose:b}}function jv(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Kv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function wp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Ep(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(p){let x=0;return p.isInstancedMesh&&(x+=2),p.isSkinnedMesh&&(x+=1),x}function a(p,x,m,T,v,_){let E=i[e];return E===void 0?(E={id:p.id,object:p,geometry:x,material:m,materialVariant:o(p),groupOrder:T,renderOrder:p.renderOrder,z:v,group:_},i[e]=E):(E.id=p.id,E.object=p,E.geometry=x,E.material=m,E.materialVariant=o(p),E.groupOrder=T,E.renderOrder=p.renderOrder,E.z=v,E.group=_),e++,E}function l(p,x,m,T,v,_,E){E.reversedDepth===!0&&(v=-v);let R=a(p,x,m,T,v,_);m.transmission>0?n.push(R):m.transparent===!0?s.push(R):t.push(R)}function h(p,x,m,T,v,_){let E=a(p,x,m,T,v,_);m.transmission>0?n.unshift(E):m.transparent===!0?s.unshift(E):t.unshift(E)}function f(p,x){t.length>1&&t.sort(p||Kv),n.length>1&&n.sort(x||wp),s.length>1&&s.sort(x||wp)}function u(){for(let p=e,x=i.length;p<x;p++){let m=i[p];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:h,finish:u,sort:f}}function Qv(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Ep,i.set(n,[o])):s>=r.length?(o=new Ep,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function e2(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new J,color:new rt};break;case"SpotLight":t={position:new J,direction:new J,color:new rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new J,color:new rt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new J,skyColor:new rt,groundColor:new rt};break;case"RectAreaLight":t={color:new rt,position:new J,halfWidth:new J,halfHeight:new J};break}return i[e.id]=t,t}}}function t2(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var n2=0;function i2(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function s2(i){let e=new e2,t=t2(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new J,r=new $t,o=new $t;function a(h){let f=0,u=0,p=0,x=0,m=0,T=0,v=0,_=0,E=0,R=0,C=0,O=0,b=0,d=0,w=0,G=0;h.sort(i2);for(let V=0,U=h.length;V<U;V++){let F=h[V],H=F.color,W=F.intensity,Y=F.distance,X=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===ir?X=F.shadow.map.texture:X=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)f+=H.r*W,u+=H.g*W,p+=H.b*W;else if(F.isSunLight){let te=e.get(F);if(te.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let Q=F.shadow,ne=t.get(F);ne.shadowIntensity=Q.intensity,ne.shadowBias=Q.bias,ne.shadowNormalBias=Q.normalBias,ne.shadowRadius=Q.radius,ne.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()),n.sunShadow[m]=ne,n.sunShadowMap[m]=X;let be=Q.getViewportCount();for(let Ue=0;Ue<be;Ue++)n.sunShadowMatrix[T+Ue]=Q.getMatrix(Ue),n.sunShadowCascade[T+Ue]=Q._cascadeData[Ue];T+=be,m++}n.sun[x]=te,x++}else if(F.isDirectionalLight){let te=e.get(F);if(te.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let Q=F.shadow,ne=t.get(F);ne.shadowIntensity=Q.intensity,ne.shadowBias=Q.bias,ne.shadowNormalBias=Q.normalBias,ne.shadowRadius=Q.radius,ne.shadowMapSize=Q.mapSize,n.directionalShadow[v]=ne,n.directionalShadowMap[v]=X,n.directionalShadowMatrix[v]=F.shadow.matrix,O++}n.directional[v]=te,v++}else if(F.isSpotLight){let te=e.get(F);te.position.setFromMatrixPosition(F.matrixWorld),te.color.copy(H).multiplyScalar(W),te.distance=Y,te.coneCos=Math.cos(F.angle),te.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),te.decay=F.decay,n.spot[E]=te;let Q=F.shadow;if(F.map&&(n.spotLightMap[w]=F.map,w++,Q.updateMatrices(F),F.castShadow&&G++),n.spotLightMatrix[E]=Q.matrix,F.castShadow){let ne=t.get(F);ne.shadowIntensity=Q.intensity,ne.shadowBias=Q.bias,ne.shadowNormalBias=Q.normalBias,ne.shadowRadius=Q.radius,ne.shadowMapSize=Q.mapSize,n.spotShadow[E]=ne,n.spotShadowMap[E]=X,d++}E++}else if(F.isRectAreaLight){let te=e.get(F);te.color.copy(H).multiplyScalar(W),te.halfWidth.set(F.width*.5,0,0),te.halfHeight.set(0,F.height*.5,0),n.rectArea[R]=te,R++}else if(F.isPointLight){let te=e.get(F);if(te.color.copy(F.color).multiplyScalar(F.intensity),te.distance=F.distance,te.decay=F.decay,F.castShadow){let Q=F.shadow,ne=t.get(F);ne.shadowIntensity=Q.intensity,ne.shadowBias=Q.bias,ne.shadowNormalBias=Q.normalBias,ne.shadowRadius=Q.radius,ne.shadowMapSize=Q.mapSize,ne.shadowCameraNear=Q.camera.near,ne.shadowCameraFar=Q.camera.far,n.pointShadow[_]=ne,n.pointShadowMap[_]=X,n.pointShadowMatrix[_]=F.shadow.matrix,b++}n.point[_]=te,_++}else if(F.isHemisphereLight){let te=e.get(F);te.skyColor.copy(F.color).multiplyScalar(W),te.groundColor.copy(F.groundColor).multiplyScalar(W),n.hemi[C]=te,C++}}R>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ye.LTC_FLOAT_1,n.rectAreaLTC2=Ye.LTC_FLOAT_2):(n.rectAreaLTC1=Ye.LTC_HALF_1,n.rectAreaLTC2=Ye.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=u,n.ambient[2]=p;let N=n.hash;(N.sunLength!==x||N.directionalLength!==v||N.pointLength!==_||N.spotLength!==E||N.rectAreaLength!==R||N.hemiLength!==C||N.numSunShadows!==m||N.numDirectionalShadows!==O||N.numPointShadows!==b||N.numSpotShadows!==d||N.numSpotMaps!==w)&&(n.sun.length=x,n.directional.length=v,n.spot.length=E,n.rectArea.length=R,n.point.length=_,n.hemi.length=C,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=T,n.sunShadowCascade.length=T,n.directionalShadow.length=O,n.directionalShadowMap.length=O,n.directionalShadowMatrix.length=O,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=d,n.spotShadowMap.length=d,n.spotLightMatrix.length=d+w-G,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=G,N.sunLength=x,N.directionalLength=v,N.pointLength=_,N.spotLength=E,N.rectAreaLength=R,N.hemiLength=C,N.numSunShadows=m,N.numDirectionalShadows=O,N.numPointShadows=b,N.numSpotShadows=d,N.numSpotMaps=w,n.version=n2++)}function l(h,f){let u=0,p=0,x=0,m=0,T=0,v=0,_=f.matrixWorldInverse;for(let E=0,R=h.length;E<R;E++){let C=h[E];if(C.isSunLight){let O=n.sun[u];O.direction.setFromMatrixPosition(C.matrixWorld),O.direction.transformDirection(_),u++}else if(C.isDirectionalLight){let O=n.directional[p];O.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),O.direction.sub(s),O.direction.transformDirection(_),p++}else if(C.isSpotLight){let O=n.spot[m];O.position.setFromMatrixPosition(C.matrixWorld),O.position.applyMatrix4(_),O.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),O.direction.sub(s),O.direction.transformDirection(_),m++}else if(C.isRectAreaLight){let O=n.rectArea[T];O.position.setFromMatrixPosition(C.matrixWorld),O.position.applyMatrix4(_),o.identity(),r.copy(C.matrixWorld),r.premultiply(_),o.extractRotation(r),O.halfWidth.set(C.width*.5,0,0),O.halfHeight.set(0,C.height*.5,0),O.halfWidth.applyMatrix4(o),O.halfHeight.applyMatrix4(o),T++}else if(C.isPointLight){let O=n.point[x];O.position.setFromMatrixPosition(C.matrixWorld),O.position.applyMatrix4(_),x++}else if(C.isHemisphereLight){let O=n.hemi[v];O.direction.setFromMatrixPosition(C.matrixWorld),O.direction.transformDirection(_),v++}}}return{setup:a,setupView:l,state:n}}function Tp(i){let e=new s2(i),t=[],n=[],s=[];function r(u){f.camera=u,t.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):t.push(u)}function a(u){n.push(u)}function l(){e.setup(t),s.sort((u,p)=>u.priority-p.priority||u.id-p.id)}function h(u){e.setupView(t,u)}let f={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:l,setupLightsView:h,pushLight:o,pushShadow:a}}function r2(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Tp(i),e.set(s,[a])):r>=o.length?(a=new Tp(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var o2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,a2=`uniform sampler2D shadow_pass;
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
}`,l2=[new J(1,0,0),new J(-1,0,0),new J(0,1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1)],c2=[new J(0,-1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1),new J(0,-1,0),new J(0,-1,0)],Ap=new $t,Qa=new J,Ef=new J;function h2(i,e,t){let n=new $s,s=new Se,r=new Se,o=new en,a=new Cc,l=new Ic,h={},f=t.maxTextureSize,u={[oi]:Gn,[Gn]:oi,[Kt]:Kt},p=new _i({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Se},radius:{value:4}},vertexShader:o2,fragmentShader:a2}),x=p.clone();x.defines.HORIZONTAL_PASS=1;let m=new Mn;m.setAttribute("position",new In(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let T=new Pt(m,p),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Dr;let _=this.type;this.render=function(b,d,w){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||b.length===0)return;this.type===x0&&(St("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Dr);let G=i.getRenderTarget(),N=i.getActiveCubeFace(),V=i.getActiveMipmapLevel(),U=i.state;U.setBlending(Nr),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let F=_!==this.type;F&&d.traverse(function(H){H.material&&(Array.isArray(H.material)?H.material.forEach(W=>W.needsUpdate=!0):H.material.needsUpdate=!0)});for(let H=0,W=b.length;H<W;H++){let Y=b[H],X=Y.shadow;if(X===void 0){St("WebGLShadowMap:",Y,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let te=X.getFrameExtents();s.multiply(te),r.copy(X.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/te.x),s.x=r.x*te.x,X.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/te.y),s.y=r.y*te.y,X.mapSize.y=r.y));let Q=i.state.buffers.depth.getReversed();if(X.camera._reversedDepth=Q,X.map===null||F===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===Uo){if(Y.isPointLight){St("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new ei(s.x,s.y,{format:ir,type:Mi,minFilter:Kn,magFilter:Kn,generateMipmaps:!1}),X.map.texture.name=Y.name+".shadowMap",X.map.depthTexture=new Vi(s.x,s.y,ti),X.map.depthTexture.name=Y.name+".shadowMapDepth",X.map.depthTexture.format=rs,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=pn,X.map.depthTexture.magFilter=pn}else Y.isPointLight?(X.map=new tl(s.x),X.map.depthTexture=new Ia(s.x,Xi)):(X.map=new ei(s.x,s.y),X.map.depthTexture=new Vi(s.x,s.y,Xi)),X.map.depthTexture.name=Y.name+".shadowMap",X.map.depthTexture.format=rs,this.type===Dr?(X.map.depthTexture.compareFunction=Q?lf:af,X.map.depthTexture.minFilter=Kn,X.map.depthTexture.magFilter=Kn):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=pn,X.map.depthTexture.magFilter=pn);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==s.x||X.map.height!==s.y)&&X.map.setSize(s.x,s.y);let ne=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();Y.isPointLight!==!0&&X.updateMatrices(Y,w);let be=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:w.layers;for(let Ue=0;Ue<ne;Ue++){let ce=X.getCamera(Ue);if(Y.isPointLight){let A=X.camera,g=X.matrix,oe=Y.distance||A.far;oe!==A.far&&(A.far=oe,A.updateProjectionMatrix()),Qa.setFromMatrixPosition(Y.matrixWorld),A.position.copy(Qa),Ef.copy(A.position),Ef.add(l2[Ue]),A.up.copy(c2[Ue]),A.lookAt(Ef),A.updateMatrixWorld(),g.makeTranslation(-Qa.x,-Qa.y,-Qa.z),Ap.multiplyMatrices(A.projectionMatrix,A.matrixWorldInverse),X._frustum.setFromProjectionMatrix(Ap,A.coordinateSystem,A.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)i.setRenderTarget(X.map,Ue),i.clear();else{Ue===0&&(i.setRenderTarget(X.map),i.clear());let A=X.getViewport(Ue);o.set(r.x*A.x,r.y*A.y,r.x*A.z,r.y*A.w),U.viewport(o)}n=X.getFrustum(Ue),C(d,w,ce,Y,be,this.type)}X.isPointLightShadow!==!0&&this.type===Uo&&E(X,w),X.needsUpdate=!1}_=this.type,v.needsUpdate=!1,i.setRenderTarget(G,N,V)};function E(b,d){let w=e.update(T);p.defines.VSM_SAMPLES!==b.blurSamples&&(p.defines.VSM_SAMPLES=b.blurSamples,x.defines.VSM_SAMPLES=b.blurSamples,p.needsUpdate=!0,x.needsUpdate=!0),b.mapPass===null?b.mapPass=new ei(s.x,s.y,{format:ir,type:Mi}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),p.uniforms.shadow_pass.value=b.map.depthTexture,p.uniforms.resolution.value.set(b.map.width,b.map.height),p.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(d,null,w,p,T,null),x.uniforms.shadow_pass.value=b.mapPass.texture,x.uniforms.resolution.value.set(b.map.width,b.map.height),x.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(d,null,w,x,T,null)}function R(b,d,w,G){let N=null,V=w.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(V!==void 0)N=V;else if(N=w.isPointLight===!0?l:a,i.localClippingEnabled&&d.clipShadows===!0&&Array.isArray(d.clippingPlanes)&&d.clippingPlanes.length!==0||d.displacementMap&&d.displacementScale!==0||d.alphaMap&&d.alphaTest>0||d.map&&d.alphaTest>0||d.alphaToCoverage===!0){let U=N.uuid,F=d.uuid,H=h[U];H===void 0&&(H={},h[U]=H);let W=H[F];W===void 0&&(W=N.clone(),H[F]=W,d.addEventListener("dispose",O)),N=W}if(N.visible=d.visible,N.wireframe=d.wireframe,G===Uo?N.side=d.shadowSide!==null?d.shadowSide:d.side:N.side=d.shadowSide!==null?d.shadowSide:u[d.side],N.alphaMap=d.alphaMap,N.alphaTest=d.alphaToCoverage===!0?.5:d.alphaTest,N.map=d.map,N.clipShadows=d.clipShadows,N.clippingPlanes=d.clippingPlanes,N.clipIntersection=d.clipIntersection,N.displacementMap=d.displacementMap,N.displacementScale=d.displacementScale,N.displacementBias=d.displacementBias,N.wireframeLinewidth=d.wireframeLinewidth,N.linewidth=d.linewidth,w.isPointLight===!0&&N.isMeshDistanceMaterial===!0){let U=i.properties.get(N);U.light=w}return N}function C(b,d,w,G,N,V){if(b.visible===!1)return;if(b.layers.test(N)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&V===Uo)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,b.matrixWorld);let H=e.update(b),W=b.material;if(Array.isArray(W)){let Y=H.groups;for(let X=0,te=Y.length;X<te;X++){let Q=Y[X],ne=W[Q.materialIndex];if(ne&&ne.visible){let be=R(b,ne,G,V);b.onBeforeShadow(i,b,d,w,H,be,Q),i.renderBufferDirect(w,null,H,be,b,Q),b.onAfterShadow(i,b,d,w,H,be,Q)}}}else if(W.visible){let Y=R(b,W,G,V);b.onBeforeShadow(i,b,d,w,H,Y,null),i.renderBufferDirect(w,null,H,Y,b,null),b.onAfterShadow(i,b,d,w,H,Y,null)}}let F=b.children;for(let H=0,W=F.length;H<W;H++)C(F[H],d,w,G,N,V)}function O(b){b.target.removeEventListener("dispose",O);for(let w in h){let G=h[w],N=b.target.uuid;N in G&&(G[N].dispose(),delete G[N])}}}function u2(i,e){function t(){let q=!1,le=new en,Me=null,Ee=new en(0,0,0,0);return{setMask:function(He){Me!==He&&!q&&(i.colorMask(He,He,He,He),Me=He)},setLocked:function(He){q=He},setClear:function(He,Ve,yt,xe,Dt){Dt===!0&&(He*=xe,Ve*=xe,yt*=xe),le.set(He,Ve,yt,xe),Ee.equals(le)===!1&&(i.clearColor(He,Ve,yt,xe),Ee.copy(le))},reset:function(){q=!1,Me=null,Ee.set(-1,0,0,0)}}}function n(){let q=!1,le=!1,Me=null,Ee=null,He=null;return{setReversed:function(Ve){if(le!==Ve){let yt=e.get("EXT_clip_control");Ve?yt.clipControlEXT(yt.LOWER_LEFT_EXT,yt.ZERO_TO_ONE_EXT):yt.clipControlEXT(yt.LOWER_LEFT_EXT,yt.NEGATIVE_ONE_TO_ONE_EXT),le=Ve;let xe=He;He=null,this.setClear(xe)}},getReversed:function(){return le},setTest:function(Ve){Ve?Ie(i.DEPTH_TEST):nt(i.DEPTH_TEST)},setMask:function(Ve){Me!==Ve&&!q&&(i.depthMask(Ve),Me=Ve)},setFunc:function(Ve){if(le&&(Ve=J0[Ve]),Ee!==Ve){switch(Ve){case lc:i.depthFunc(i.NEVER);break;case cc:i.depthFunc(i.ALWAYS);break;case hc:i.depthFunc(i.LESS);break;case xo:i.depthFunc(i.LEQUAL);break;case uc:i.depthFunc(i.EQUAL);break;case fc:i.depthFunc(i.GEQUAL);break;case dc:i.depthFunc(i.GREATER);break;case pc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ee=Ve}},setLocked:function(Ve){q=Ve},setClear:function(Ve){He!==Ve&&(He=Ve,le&&(Ve=1-Ve),i.clearDepth(Ve))},reset:function(){q=!1,Me=null,Ee=null,He=null,le=!1}}}function s(){let q=!1,le=null,Me=null,Ee=null,He=null,Ve=null,yt=null,xe=null,Dt=null;return{setTest:function(at){q||(at?Ie(i.STENCIL_TEST):nt(i.STENCIL_TEST))},setMask:function(at){le!==at&&!q&&(i.stencilMask(at),le=at)},setFunc:function(at,Ne,Pe){(Me!==at||Ee!==Ne||He!==Pe)&&(i.stencilFunc(at,Ne,Pe),Me=at,Ee=Ne,He=Pe)},setOp:function(at,Ne,Pe){(Ve!==at||yt!==Ne||xe!==Pe)&&(i.stencilOp(at,Ne,Pe),Ve=at,yt=Ne,xe=Pe)},setLocked:function(at){q=at},setClear:function(at){Dt!==at&&(i.clearStencil(at),Dt=at)},reset:function(){q=!1,le=null,Me=null,Ee=null,He=null,Ve=null,yt=null,xe=null,Dt=null}}}let r=new t,o=new n,a=new s,l={},h=new WeakMap,f={},u={},p={},x=new WeakMap,m=[],T=null,v=!1,_=null,E=null,R=null,C=null,O=null,b=null,d=null,w=new rt(0,0,0),G=0,N=!1,V=null,U=null,F=null,H=null,W=null,Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,te=0,Q=i.getParameter(i.VERSION);Q.indexOf("WebGL")!==-1?(te=parseFloat(/^WebGL (\d)/.exec(Q)[1]),X=te>=1):Q.indexOf("OpenGL ES")!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),X=te>=2);let ne=null,be={},Ue=i.getParameter(i.SCISSOR_BOX),ce=i.getParameter(i.VIEWPORT),A=new en().fromArray(Ue),g=new en().fromArray(ce);function oe(q,le,Me,Ee){let He=new Uint8Array(4),Ve=i.createTexture();i.bindTexture(q,Ve),i.texParameteri(q,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(q,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let yt=0;yt<Me;yt++)q===i.TEXTURE_3D||q===i.TEXTURE_2D_ARRAY?i.texImage3D(le,0,i.RGBA,1,1,Ee,0,i.RGBA,i.UNSIGNED_BYTE,He):i.texImage2D(le+yt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,He);return Ve}let ot={};ot[i.TEXTURE_2D]=oe(i.TEXTURE_2D,i.TEXTURE_2D,1),ot[i.TEXTURE_CUBE_MAP]=oe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ot[i.TEXTURE_2D_ARRAY]=oe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ot[i.TEXTURE_3D]=oe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Ie(i.DEPTH_TEST),o.setFunc(xo),Fe(!1),Ge(zu),Ie(i.CULL_FACE),we(Nr);function Ie(q){f[q]!==!0&&(i.enable(q),f[q]=!0)}function nt(q){f[q]!==!1&&(i.disable(q),f[q]=!1)}function Vt(q,le){return q===i.FRAMEBUFFER?p[i.DRAW_FRAMEBUFFER]===le&&p[i.READ_FRAMEBUFFER]===le?!1:(i.bindFramebuffer(i.FRAMEBUFFER,le),p[i.DRAW_FRAMEBUFFER]=le,p[i.READ_FRAMEBUFFER]=le,!0):p[q]===le?!1:(i.bindFramebuffer(q,le),p[q]=le,!0)}function ft(q){return q===i.FRAMEBUFFER&&(q=i.DRAW_FRAMEBUFFER),p[q]||null}function wt(q,le){let Me=m,Ee=!1;if(q){Me=x.get(le),Me===void 0&&(Me=[],x.set(le,Me));let He=q.textures;if(Me.length!==He.length||Me[0]!==i.COLOR_ATTACHMENT0){for(let Ve=0,yt=He.length;Ve<yt;Ve++)Me[Ve]=i.COLOR_ATTACHMENT0+Ve;Me.length=He.length,Ee=!0}}else Me[0]!==i.BACK&&(Me[0]=i.BACK,Ee=!0);Ee&&i.drawBuffers(Me)}function At(q){return T!==q?(i.useProgram(q),T=q,!0):!1}let ge={[Ur]:i.FUNC_ADD,[_0]:i.FUNC_SUBTRACT,[v0]:i.FUNC_REVERSE_SUBTRACT};ge[M0]=i.MIN,ge[S0]=i.MAX;let De={[b0]:i.ZERO,[Vc]:i.ONE,[w0]:i.SRC_COLOR,[Vu]:i.SRC_ALPHA,[I0]:i.SRC_ALPHA_SATURATE,[R0]:i.DST_COLOR,[T0]:i.DST_ALPHA,[E0]:i.ONE_MINUS_SRC_COLOR,[Wu]:i.ONE_MINUS_SRC_ALPHA,[C0]:i.ONE_MINUS_DST_COLOR,[A0]:i.ONE_MINUS_DST_ALPHA,[P0]:i.CONSTANT_COLOR,[L0]:i.ONE_MINUS_CONSTANT_COLOR,[D0]:i.CONSTANT_ALPHA,[N0]:i.ONE_MINUS_CONSTANT_ALPHA};function we(q,le,Me,Ee,He,Ve,yt,xe,Dt,at){if(q===Nr){v===!0&&(nt(i.BLEND),v=!1);return}if(v===!1&&(Ie(i.BLEND),v=!0),q!==y0){if(q!==_||at!==N){if((E!==Ur||O!==Ur)&&(i.blendEquation(i.FUNC_ADD),E=Ur,O=Ur),at)switch(q){case Fo:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Bu:i.blendFunc(i.ONE,i.ONE);break;case Hu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Gu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:vt("WebGLState: Invalid blending: ",q);break}else switch(q){case Fo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Bu:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Hu:vt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Gu:vt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:vt("WebGLState: Invalid blending: ",q);break}R=null,C=null,b=null,d=null,w.set(0,0,0),G=0,_=q,N=at}return}He=He||le,Ve=Ve||Me,yt=yt||Ee,(le!==E||He!==O)&&(i.blendEquationSeparate(ge[le],ge[He]),E=le,O=He),(Me!==R||Ee!==C||Ve!==b||yt!==d)&&(i.blendFuncSeparate(De[Me],De[Ee],De[Ve],De[yt]),R=Me,C=Ee,b=Ve,d=yt),(xe.equals(w)===!1||Dt!==G)&&(i.blendColor(xe.r,xe.g,xe.b,Dt),w.copy(xe),G=Dt),_=q,N=!1}function qe(q,le){q.side===Kt?nt(i.CULL_FACE):Ie(i.CULL_FACE);let Me=q.side===Gn;le&&(Me=!Me),Fe(Me),q.blending===Fo&&q.transparent===!1?we(Nr):we(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),o.setFunc(q.depthFunc),o.setTest(q.depthTest),o.setMask(q.depthWrite),r.setMask(q.colorWrite);let Ee=q.stencilWrite;a.setTest(Ee),Ee&&(a.setMask(q.stencilWriteMask),a.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),a.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),tt(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?Ie(i.SAMPLE_ALPHA_TO_COVERAGE):nt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Fe(q){V!==q&&(q?i.frontFace(i.CW):i.frontFace(i.CCW),V=q)}function Ge(q){q!==m0?(Ie(i.CULL_FACE),q!==U&&(q===zu?i.cullFace(i.BACK):q===g0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):nt(i.CULL_FACE),U=q}function je(q){q!==F&&(X&&i.lineWidth(q),F=q)}function tt(q,le,Me){q?(Ie(i.POLYGON_OFFSET_FILL),(H!==le||W!==Me)&&(H=le,W=Me,o.getReversed()&&(le=-le,Me=-Me),i.polygonOffset(le,Me))):nt(i.POLYGON_OFFSET_FILL)}function mt(q){q?Ie(i.SCISSOR_TEST):nt(i.SCISSOR_TEST)}function Lt(q){q===void 0&&(q=i.TEXTURE0+Y-1),ne!==q&&(i.activeTexture(q),ne=q)}function j(q,le,Me){Me===void 0&&(ne===null?Me=i.TEXTURE0+Y-1:Me=ne);let Ee=be[Me];Ee===void 0&&(Ee={type:void 0,texture:void 0},be[Me]=Ee),(Ee.type!==q||Ee.texture!==le)&&(ne!==Me&&(i.activeTexture(Me),ne=Me),i.bindTexture(q,le||ot[q]),Ee.type=q,Ee.texture=le)}function _n(){let q=be[ne];q!==void 0&&q.type!==void 0&&(i.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function Ut(){try{i.compressedTexImage2D(...arguments)}catch(q){vt("WebGLState:",q)}}function Et(){try{i.compressedTexImage3D(...arguments)}catch(q){vt("WebGLState:",q)}}function Ae(){try{i.texSubImage2D(...arguments)}catch(q){vt("WebGLState:",q)}}function Ht(){try{i.texSubImage3D(...arguments)}catch(q){vt("WebGLState:",q)}}function gt(){try{i.compressedTexSubImage2D(...arguments)}catch(q){vt("WebGLState:",q)}}function Mt(){try{i.compressedTexSubImage3D(...arguments)}catch(q){vt("WebGLState:",q)}}function k(){try{i.texStorage2D(...arguments)}catch(q){vt("WebGLState:",q)}}function S(){try{i.texStorage3D(...arguments)}catch(q){vt("WebGLState:",q)}}function K(){try{i.texImage2D(...arguments)}catch(q){vt("WebGLState:",q)}}function pe(){try{i.texImage3D(...arguments)}catch(q){vt("WebGLState:",q)}}function fe(q){return u[q]!==void 0?u[q]:i.getParameter(q)}function Oe(q,le){u[q]!==le&&(i.pixelStorei(q,le),u[q]=le)}function ze(q){A.equals(q)===!1&&(i.scissor(q.x,q.y,q.z,q.w),A.copy(q))}function he(q){g.equals(q)===!1&&(i.viewport(q.x,q.y,q.z,q.w),g.copy(q))}function ue(q,le){let Me=h.get(le);Me===void 0&&(Me=new WeakMap,h.set(le,Me));let Ee=Me.get(q);Ee===void 0&&(Ee=i.getUniformBlockIndex(le,q.name),i.uniformBlockBinding(le,Ee,Ee),Me.set(q,Ee))}function ke(q,le,Me){let He=h.get(le).get(q);l[He]!==Me&&(i.bindBufferBase(i.UNIFORM_BUFFER,He,Me),l[He]=Me)}function Ke(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},u={},ne=null,be={},p={},l={},x=new WeakMap,m=[],T=null,v=!1,_=null,E=null,R=null,C=null,O=null,b=null,d=null,w=new rt(0,0,0),G=0,N=!1,V=null,U=null,F=null,H=null,W=null,A.set(0,0,i.canvas.width,i.canvas.height),g.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Ie,disable:nt,bindFramebuffer:Vt,getBoundFramebuffer:ft,drawBuffers:wt,useProgram:At,setBlending:we,setMaterial:qe,setFlipSided:Fe,setCullFace:Ge,setLineWidth:je,setPolygonOffset:tt,setScissorTest:mt,activeTexture:Lt,bindTexture:j,unbindTexture:_n,compressedTexImage2D:Ut,compressedTexImage3D:Et,texImage2D:K,texImage3D:pe,pixelStorei:Oe,getParameter:fe,updateUBOMapping:ue,uniformBlockBinding:ke,texStorage2D:k,texStorage3D:S,texSubImage2D:Ae,texSubImage3D:Ht,compressedTexSubImage2D:gt,compressedTexSubImage3D:Mt,scissor:ze,viewport:he,reset:Ke}}function f2(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Se,f=new WeakMap,u=new Set,p,x=new WeakMap,m=new Set,T=new FinalizationRegistry(k=>m.delete(k)),v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(k,S){return v?new OffscreenCanvas(k,S):ba("canvas")}function E(k,S,K){let pe=1,fe=Mt(k);if((fe.width>K||fe.height>K)&&(pe=K/Math.max(fe.width,fe.height)),pe<1)if(typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&k instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&k instanceof ImageBitmap||typeof VideoFrame<"u"&&k instanceof VideoFrame){let Oe=Math.floor(pe*fe.width),ze=Math.floor(pe*fe.height);p===void 0&&(p=_(Oe,ze));let he=S?_(Oe,ze):p;return he.width=Oe,he.height=ze,he.getContext("2d").drawImage(k,0,0,Oe,ze),St("WebGLRenderer: Texture has been resized from ("+fe.width+"x"+fe.height+") to ("+Oe+"x"+ze+")."),he}else return"data"in k&&St("WebGLRenderer: Image in DataTexture is too big ("+fe.width+"x"+fe.height+")."),k;return k}function R(k){return k.type===ti&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:k.generateMipmaps}function C(k){i.generateMipmap(k)}function O(k){return k.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:k.isWebGL3DRenderTarget?i.TEXTURE_3D:k.isWebGLArrayRenderTarget||k.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(k,S,K,pe,fe,Oe=!1){if(k!==null){if(i[k]!==void 0)return i[k];St("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+k+"'")}let ze;pe&&(ze=e.get("EXT_texture_norm16"),ze||St("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let he=S;if(S===i.RED&&(K===i.FLOAT&&(he=i.R32F),K===i.HALF_FLOAT&&(he=i.R16F),K===i.UNSIGNED_BYTE&&(he=i.R8),K===i.UNSIGNED_SHORT&&ze&&(he=ze.R16_EXT),K===i.SHORT&&ze&&(he=ze.R16_SNORM_EXT)),S===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(he=i.R8UI),K===i.UNSIGNED_SHORT&&(he=i.R16UI),K===i.UNSIGNED_INT&&(he=i.R32UI),K===i.BYTE&&(he=i.R8I),K===i.SHORT&&(he=i.R16I),K===i.INT&&(he=i.R32I)),S===i.RG&&(K===i.FLOAT&&(he=i.RG32F),K===i.HALF_FLOAT&&(he=i.RG16F),K===i.UNSIGNED_BYTE&&(he=i.RG8),K===i.UNSIGNED_SHORT&&ze&&(he=ze.RG16_EXT),K===i.SHORT&&ze&&(he=ze.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(K===i.UNSIGNED_BYTE&&(he=i.RG8UI),K===i.UNSIGNED_SHORT&&(he=i.RG16UI),K===i.UNSIGNED_INT&&(he=i.RG32UI),K===i.BYTE&&(he=i.RG8I),K===i.SHORT&&(he=i.RG16I),K===i.INT&&(he=i.RG32I)),S===i.RGB_INTEGER&&(K===i.UNSIGNED_BYTE&&(he=i.RGB8UI),K===i.UNSIGNED_SHORT&&(he=i.RGB16UI),K===i.UNSIGNED_INT&&(he=i.RGB32UI),K===i.BYTE&&(he=i.RGB8I),K===i.SHORT&&(he=i.RGB16I),K===i.INT&&(he=i.RGB32I)),S===i.RGBA_INTEGER&&(K===i.UNSIGNED_BYTE&&(he=i.RGBA8UI),K===i.UNSIGNED_SHORT&&(he=i.RGBA16UI),K===i.UNSIGNED_INT&&(he=i.RGBA32UI),K===i.BYTE&&(he=i.RGBA8I),K===i.SHORT&&(he=i.RGBA16I),K===i.INT&&(he=i.RGBA32I)),S===i.RGB&&(K===i.UNSIGNED_SHORT&&ze&&(he=ze.RGB16_EXT),K===i.SHORT&&ze&&(he=ze.RGB16_SNORM_EXT),K===i.UNSIGNED_INT_5_9_9_9_REV&&(he=i.RGB9_E5),K===i.UNSIGNED_INT_10F_11F_11F_REV&&(he=i.R11F_G11F_B10F)),S===i.RGBA){let ue=Oe?Sa:Xt.getTransfer(fe);K===i.FLOAT&&(he=i.RGBA32F),K===i.HALF_FLOAT&&(he=i.RGBA16F),K===i.UNSIGNED_BYTE&&(he=ue===jt?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT&&ze&&(he=ze.RGBA16_EXT),K===i.SHORT&&ze&&(he=ze.RGBA16_SNORM_EXT),K===i.UNSIGNED_SHORT_4_4_4_4&&(he=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(he=i.RGB5_A1)}return(he===i.R16F||he===i.R32F||he===i.RG16F||he===i.RG32F||he===i.RGBA16F||he===i.RGBA32F)&&e.get("EXT_color_buffer_float"),he}function d(k,S){let K;return k?S===null||S===Xi||S===Or?K=i.DEPTH24_STENCIL8:S===ti?K=i.DEPTH32F_STENCIL8:S===Oo&&(K=i.DEPTH24_STENCIL8,St("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Xi||S===Or?K=i.DEPTH_COMPONENT24:S===ti?K=i.DEPTH_COMPONENT32F:S===Oo&&(K=i.DEPTH_COMPONENT16),K}function w(k,S){return R(k)===!0||k.isFramebufferTexture&&k.minFilter!==pn&&k.minFilter!==Kn?Math.log2(Math.max(S.width,S.height))+1:k.mipmaps.length>0?k.mipmaps.length:k.isCompressedTexture&&Array.isArray(k.image)?S.mipmaps.length:1}function G(k){let S=new WeakRef(k);n.get(k).__ref=S,m.add(S),T.register(k,S,S)}function N(k){let S=n.get(k).__ref;S!==void 0&&(m.delete(S),T.unregister(S))}function V(k){F(k.target)}function U(k){H(k.target)}function F(k){k.removeEventListener("dispose",V),N(k),Y(k),k.isVideoTexture&&f.delete(k),k.isHTMLTexture&&u.delete(k)}function H(k){k.removeEventListener("dispose",U),N(k),te(k)}function W(){for(let k of m){let S=k.deref();S!==void 0&&(S.isRenderTarget===!0?H(S):F(S))}m.clear(),u.clear()}function Y(k){let S=n.get(k);if(S.__webglInit===void 0)return;let K=k.source,pe=x.get(K);if(pe){let fe=pe[S.__cacheKey];fe.usedTimes--,fe.usedTimes===0&&X(k),Object.keys(pe).length===0&&x.delete(K)}n.remove(k)}function X(k){let S=n.get(k);i.deleteTexture(S.__webglTexture);let K=k.source,pe=x.get(K);delete pe[S.__cacheKey],o.memory.textures--}function te(k){let S=n.get(k);S.__depthDisposeCallback&&S.__depthDisposeCallback();let K=k.depthTexture;if(K&&K.renderTarget===k&&F(K),k.isWebGLCubeRenderTarget)for(let fe=0;fe<6;fe++){if(Array.isArray(S.__webglFramebuffer[fe]))for(let Oe=0;Oe<S.__webglFramebuffer[fe].length;Oe++)i.deleteFramebuffer(S.__webglFramebuffer[fe][Oe]);else i.deleteFramebuffer(S.__webglFramebuffer[fe]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[fe])}else{if(Array.isArray(S.__webglFramebuffer))for(let fe=0;fe<S.__webglFramebuffer.length;fe++)i.deleteFramebuffer(S.__webglFramebuffer[fe]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let fe=0;fe<S.__webglColorRenderbuffer.length;fe++)S.__webglColorRenderbuffer[fe]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[fe]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let pe=k.textures;for(let fe=0,Oe=pe.length;fe<Oe;fe++){let ze=n.get(pe[fe]);ze.__webglTexture&&(i.deleteTexture(ze.__webglTexture),o.memory.textures--),n.remove(pe[fe])}n.remove(k)}let Q=0;function ne(){Q=0}function be(){return Q}function Ue(k){Q=k}function ce(){let k=Q;return k>=s.maxTextures&&St("WebGLTextures: Trying to use "+(k+1)+" texture units while this GPU supports only "+s.maxTextures),Q+=1,k}function A(k){let S=[];return S.push(k.wrapS),S.push(k.wrapT),S.push(k.wrapR||0),S.push(k.magFilter),S.push(k.minFilter),S.push(k.anisotropy),S.push(k.internalFormat),S.push(k.format),S.push(k.type),S.push(k.generateMipmaps),S.push(k.mipmapsAutoUpdate),S.push(k.premultiplyAlpha),S.push(k.flipY),S.push(k.unpackAlignment),S.push(k.colorSpace),S.join()}function g(k,S){let K=n.get(k);if(k.isVideoTexture&&Ht(k),k.isRenderTargetTexture===!1&&k.isExternalTexture!==!0&&k.version>0&&K.__version!==k.version){let pe=k.image;if(pe===null)St("WebGLRenderer: Texture marked for update but no image data found.");else if(pe.complete===!1)St("WebGLRenderer: Texture marked for update but image is incomplete");else{we(K,k,S);return}}else k.isExternalTexture&&(K.__webglTexture=k.sourceTexture?k.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+S)}function oe(k,S){let K=n.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&K.__version!==k.version){we(K,k,S);return}else k.isExternalTexture&&(K.__webglTexture=k.sourceTexture?k.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+S)}function ot(k,S){let K=n.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&K.__version!==k.version){we(K,k,S);return}t.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+S)}function Ie(k,S){let K=n.get(k);if(k.version>0&&K.__version!==k.version){qe(K,k,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+S)}let nt={[yo]:i.REPEAT,[is]:i.CLAMP_TO_EDGE,[mc]:i.MIRRORED_REPEAT},Vt={[pn]:i.NEAREST,[Wc]:i.NEAREST_MIPMAP_NEAREST,[Qu]:i.NEAREST_MIPMAP_LINEAR,[Kn]:i.LINEAR,[O0]:i.LINEAR_MIPMAP_NEAREST,[Fr]:i.LINEAR_MIPMAP_LINEAR},ft={[H0]:i.NEVER,[cf]:i.ALWAYS,[G0]:i.LESS,[af]:i.LEQUAL,[V0]:i.EQUAL,[lf]:i.GEQUAL,[W0]:i.GREATER,[X0]:i.NOTEQUAL};function wt(k,S){let K=S.magFilter,pe=S.minFilter;if(S.type===ti&&S.format!==rs&&S.format!==ls&&e.has("OES_texture_float_linear")===!1&&((K!==pn||pe!==pn&&pe!==Wc)&&ss("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),K=pn,pe=pe!==pn&&pe!==Kn&&S.mipmaps.length>0?Wc:pn),i.texParameteri(k,i.TEXTURE_WRAP_S,nt[S.wrapS]),i.texParameteri(k,i.TEXTURE_WRAP_T,nt[S.wrapT]),(k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY)&&i.texParameteri(k,i.TEXTURE_WRAP_R,nt[S.wrapR]),i.texParameteri(k,i.TEXTURE_MAG_FILTER,Vt[K]),i.texParameteri(k,i.TEXTURE_MIN_FILTER,Vt[pe]),S.compareFunction&&(i.texParameteri(k,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(k,i.TEXTURE_COMPARE_FUNC,ft[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===pn||S.minFilter!==Qu&&S.minFilter!==Fr||S.type===ti&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let fe=e.get("EXT_texture_filter_anisotropic");i.texParameterf(k,fe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function At(k,S){let K=!1;k.__webglInit===void 0&&(k.__webglInit=!0,S.addEventListener("dispose",V),G(S));let pe=S.source,fe=x.get(pe);fe===void 0&&(fe={},x.set(pe,fe));let Oe=A(S);if(Oe!==k.__cacheKey){fe[Oe]===void 0&&(fe[Oe]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,K=!0),fe[Oe].usedTimes++;let ze=fe[k.__cacheKey];ze!==void 0&&(fe[k.__cacheKey].usedTimes--,ze.usedTimes===0&&X(S)),k.__cacheKey=Oe,k.__webglTexture=fe[Oe].texture}return K}function ge(k,S,K){return Math.floor(Math.floor(k/K)/S)}function De(k,S,K,pe){let Oe=k.updateRanges;if(Oe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,K,pe,S.data);else{Oe.sort((Ke,q)=>Ke.start-q.start);let ze=0;for(let Ke=1;Ke<Oe.length;Ke++){let q=Oe[ze],le=Oe[Ke],Me=q.start+q.count,Ee=ge(le.start,S.width,4),He=ge(q.start,S.width,4);le.start<=Me+1&&Ee===He&&ge(le.start+le.count-1,S.width,4)===Ee?q.count=Math.max(q.count,le.start+le.count-q.start):(++ze,Oe[ze]=le)}Oe.length=ze+1;let he=t.getParameter(i.UNPACK_ROW_LENGTH),ue=t.getParameter(i.UNPACK_SKIP_PIXELS),ke=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let Ke=0,q=Oe.length;Ke<q;Ke++){let le=Oe[Ke],Me=Math.floor(le.start/4),Ee=Math.ceil(le.count/4),He=Me%S.width,Ve=Math.floor(Me/S.width),yt=Ee,xe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,He),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ve),t.texSubImage2D(i.TEXTURE_2D,0,He,Ve,yt,xe,K,pe,S.data)}k.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,he),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ue),t.pixelStorei(i.UNPACK_SKIP_ROWS,ke)}}function we(k,S,K){let pe=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(pe=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(pe=i.TEXTURE_3D);let fe=At(k,S),Oe=S.source;t.bindTexture(pe,k.__webglTexture,i.TEXTURE0+K);let ze=n.get(Oe);if(Oe.version!==ze.__version||fe===!0){if(t.activeTexture(i.TEXTURE0+K),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let xe=Xt.getPrimaries(Xt.workingColorSpace),Dt=S.colorSpace===Ps?null:Xt.getPrimaries(S.colorSpace),at=S.colorSpace===Ps||xe===Dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,at)}t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let ue=E(S.image,!1,s.maxTextureSize);ue=gt(S,ue);let ke=r.convert(S.format,S.colorSpace),Ke=r.convert(S.type),q=b(S.internalFormat,ke,Ke,S.normalized,S.colorSpace,S.isVideoTexture);wt(pe,S);let le,Me=S.mipmaps,Ee=S.isVideoTexture!==!0,He=ze.__version===void 0||fe===!0,Ve=Oe.dataReady,yt=w(S,ue);if(S.isDepthTexture)q=d(S.format===ls,S.type),He&&(Ee?t.texStorage2D(i.TEXTURE_2D,1,q,ue.width,ue.height):t.texImage2D(i.TEXTURE_2D,0,q,ue.width,ue.height,0,ke,Ke,null));else if(S.isDataTexture)if(Me.length>0){Ee&&He&&t.texStorage2D(i.TEXTURE_2D,yt,q,Me[0].width,Me[0].height);for(let xe=0,Dt=Me.length;xe<Dt;xe++)le=Me[xe],Ee?Ve&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,le.width,le.height,ke,Ke,le.data):t.texImage2D(i.TEXTURE_2D,xe,q,le.width,le.height,0,ke,Ke,le.data);S.generateMipmaps=!1}else Ee?(He&&t.texStorage2D(i.TEXTURE_2D,yt,q,ue.width,ue.height),Ve&&De(S,ue,ke,Ke)):t.texImage2D(i.TEXTURE_2D,0,q,ue.width,ue.height,0,ke,Ke,ue.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Ee&&He&&t.texStorage3D(i.TEXTURE_2D_ARRAY,yt,q,Me[0].width,Me[0].height,ue.depth);for(let xe=0,Dt=Me.length;xe<Dt;xe++)if(le=Me[xe],S.format!==qi)if(ke!==null)if(Ee){if(Ve)if(S.layerUpdates.size>0){let at=yf(le.width,le.height,S.format,S.type);for(let Ne of S.layerUpdates){let Pe=le.data.subarray(Ne*at/le.data.BYTES_PER_ELEMENT,(Ne+1)*at/le.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,Ne,le.width,le.height,1,ke,Pe)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,0,le.width,le.height,ue.depth,ke,le.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,xe,q,le.width,le.height,ue.depth,0,le.data,0,0);else St("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ee?Ve&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,0,le.width,le.height,ue.depth,ke,Ke,le.data):t.texImage3D(i.TEXTURE_2D_ARRAY,xe,q,le.width,le.height,ue.depth,0,ke,Ke,le.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{Ee&&He&&t.texStorage2D(i.TEXTURE_2D,yt,q,Me[0].width,Me[0].height);for(let xe=0,Dt=Me.length;xe<Dt;xe++)le=Me[xe],S.format!==qi?ke!==null?Ee?Ve&&t.compressedTexSubImage2D(i.TEXTURE_2D,xe,0,0,le.width,le.height,ke,le.data):t.compressedTexImage2D(i.TEXTURE_2D,xe,q,le.width,le.height,0,le.data):St("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ee?Ve&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,le.width,le.height,ke,Ke,le.data):t.texImage2D(i.TEXTURE_2D,xe,q,le.width,le.height,0,ke,Ke,le.data)}else if(S.isDataArrayTexture)if(Ee){if(He&&t.texStorage3D(i.TEXTURE_2D_ARRAY,yt,q,ue.width,ue.height,ue.depth),Ve)if(S.layerUpdates.size>0){let xe=yf(ue.width,ue.height,S.format,S.type);for(let Dt of S.layerUpdates){let at=ue.data.subarray(Dt*xe/ue.data.BYTES_PER_ELEMENT,(Dt+1)*xe/ue.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Dt,ue.width,ue.height,1,ke,Ke,at)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ue.width,ue.height,ue.depth,ke,Ke,ue.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,q,ue.width,ue.height,ue.depth,0,ke,Ke,ue.data);else if(S.isData3DTexture)Ee?(He&&t.texStorage3D(i.TEXTURE_3D,yt,q,ue.width,ue.height,ue.depth),Ve&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ue.width,ue.height,ue.depth,ke,Ke,ue.data)):t.texImage3D(i.TEXTURE_3D,0,q,ue.width,ue.height,ue.depth,0,ke,Ke,ue.data);else if(S.isFramebufferTexture){if(He)if(Ee)t.texStorage2D(i.TEXTURE_2D,yt,q,ue.width,ue.height);else{let xe=ue.width,Dt=ue.height;for(let at=0;at<yt;at++)t.texImage2D(i.TEXTURE_2D,at,q,xe,Dt,0,ke,Ke,null),xe>>=1,Dt>>=1}}else if(S.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let xe=i.canvas;if(xe.getAttribute("content")!=="drawable"&&xe.setAttribute("content","drawable"),ue.hasAttribute("drawable")||ue.setAttribute("drawable",""),ue.parentNode!==xe){xe.appendChild(ue),u.add(S),xe.onpaint=Pe=>{let vn=Pe.changedElements;for(let hi of u)vn.includes(hi.image)&&(hi.needsUpdate=!0)},xe.requestPaint();return}let Dt;try{Dt=xe.getElementImageDefaultSize(ue)}catch(Pe){if(Pe.name!=="InvalidStateError")throw Pe;xe.requestPaint();return}let at=Math.ceil(Dt.width),Ne=Math.ceil(Dt.height);if(at===0||Ne===0)return;(He||k.__width!==at||k.__height!==Ne)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,at,Ne,0,i.RGBA,i.UNSIGNED_BYTE,null),k.__width=at,k.__height=Ne),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ue,{width:at,height:Ne}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Me.length>0){if(Ee&&He){let xe=Mt(Me[0]);t.texStorage2D(i.TEXTURE_2D,yt,q,xe.width,xe.height)}for(let xe=0,Dt=Me.length;xe<Dt;xe++)le=Me[xe],Ee?Ve&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,ke,Ke,le):t.texImage2D(i.TEXTURE_2D,xe,q,ke,Ke,le);S.generateMipmaps=!1}else if(Ee){if(He){let xe=Mt(ue);t.texStorage2D(i.TEXTURE_2D,yt,q,xe.width,xe.height)}Ve&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ke,Ke,ue)}else t.texImage2D(i.TEXTURE_2D,0,q,ke,Ke,ue);R(S)&&S.mipmapsAutoUpdate===!0&&C(pe),ze.__version=Oe.version,S.onUpdate&&S.onUpdate(S)}k.__version=S.version}function qe(k,S,K){if(S.image.length!==6)return;let pe=At(k,S),fe=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+K);let Oe=n.get(fe);if(fe.version!==Oe.__version||pe===!0){t.activeTexture(i.TEXTURE0+K);let ze=Xt.getPrimaries(Xt.workingColorSpace),he=S.colorSpace===Ps?null:Xt.getPrimaries(S.colorSpace),ue=S.colorSpace===Ps||ze===he?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ue);let ke=S.isCompressedTexture||S.image[0].isCompressedTexture,Ke=S.image[0]&&S.image[0].isDataTexture,q=[];for(let Ne=0;Ne<6;Ne++)!ke&&!Ke?q[Ne]=E(S.image[Ne],!0,s.maxCubemapSize):q[Ne]=Ke?S.image[Ne].image:S.image[Ne],q[Ne]=gt(S,q[Ne]);let le=q[0],Me=r.convert(S.format,S.colorSpace),Ee=r.convert(S.type),He=b(S.internalFormat,Me,Ee,S.normalized,S.colorSpace),Ve=S.isVideoTexture!==!0,yt=Oe.__version===void 0||pe===!0,xe=fe.dataReady,Dt=w(S,le);wt(i.TEXTURE_CUBE_MAP,S);let at;if(S.isDepthTexture){if(He=d(S.format===ls,S.type),yt)if(Ve)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,He,le.width,le.height);else for(let Ne=0;Ne<6;Ne++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,He,le.width,le.height,0,Me,Ee,null)}else if(ke){Ve&&yt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Dt,He,le.width,le.height);for(let Ne=0;Ne<6;Ne++){at=q[Ne].mipmaps;for(let Pe=0;Pe<at.length;Pe++){let vn=at[Pe];S.format!==qi?Me!==null?Ve?xe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Pe,0,0,vn.width,vn.height,Me,vn.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Pe,He,vn.width,vn.height,0,vn.data):St("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ve?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Pe,0,0,vn.width,vn.height,Me,Ee,vn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Pe,He,vn.width,vn.height,0,Me,Ee,vn.data)}}}else{if(at=S.mipmaps,Ve&&yt){at.length>0&&Dt++;let Ne=Mt(q[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Dt,He,Ne.width,Ne.height)}for(let Ne=0;Ne<6;Ne++)if(Ke){Ve?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,0,0,q[Ne].width,q[Ne].height,Me,Ee,q[Ne].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,He,q[Ne].width,q[Ne].height,0,Me,Ee,q[Ne].data);for(let Pe=0;Pe<at.length;Pe++){let hi=at[Pe].image[Ne].image;Ve?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Pe+1,0,0,hi.width,hi.height,Me,Ee,hi.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Pe+1,He,hi.width,hi.height,0,Me,Ee,hi.data)}}else{Ve?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,0,0,Me,Ee,q[Ne]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,He,Me,Ee,q[Ne]);for(let Pe=0;Pe<at.length;Pe++){let vn=at[Pe];Ve?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Pe+1,0,0,Me,Ee,vn.image[Ne]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Pe+1,He,Me,Ee,vn.image[Ne])}}}R(S)&&S.mipmapsAutoUpdate===!0&&C(i.TEXTURE_CUBE_MAP),Oe.__version=fe.version,S.onUpdate&&S.onUpdate(S)}k.__version=S.version}function Fe(k,S,K,pe,fe,Oe){let ze=r.convert(K.format,K.colorSpace),he=r.convert(K.type),ue=b(K.internalFormat,ze,he,K.normalized,K.colorSpace),ke=n.get(S),Ke=n.get(K);if(Ke.__renderTarget=S,!ke.__hasExternalTextures){let q=Math.max(1,S.width>>Oe),le=Math.max(1,S.height>>Oe);fe===i.TEXTURE_3D||fe===i.TEXTURE_2D_ARRAY?t.texImage3D(fe,Oe,ue,q,le,S.depth,0,ze,he,null):t.texImage2D(fe,Oe,ue,q,le,0,ze,he,null)}t.bindFramebuffer(i.FRAMEBUFFER,k),Ae(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pe,fe,Ke.__webglTexture,0,Et(S)):(fe===i.TEXTURE_2D||fe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&fe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,pe,fe,Ke.__webglTexture,Oe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ge(k,S,K){if(i.bindRenderbuffer(i.RENDERBUFFER,k),S.depthBuffer){let pe=S.depthTexture,fe=pe&&pe.isDepthTexture?pe.type:null,Oe=d(S.stencilBuffer,fe),ze=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ae(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Et(S),Oe,S.width,S.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,Et(S),Oe,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Oe,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ze,i.RENDERBUFFER,k)}else{let pe=S.textures;for(let fe=0;fe<pe.length;fe++){let Oe=pe[fe],ze=r.convert(Oe.format,Oe.colorSpace),he=r.convert(Oe.type),ue=b(Oe.internalFormat,ze,he,Oe.normalized,Oe.colorSpace);Ae(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Et(S),ue,S.width,S.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,Et(S),ue,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,ue,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function je(k,S,K){let pe=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,k),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let fe=n.get(S.depthTexture);fe.__renderTarget=S;let Oe=pe?S.depthTexture.image[0]:S.depthTexture.image;(!fe.__webglTexture||Oe.width!==S.width||Oe.height!==S.height)&&(Oe.width=S.width,Oe.height=S.height,S.depthTexture.needsUpdate=!0),pe?Ie(S.depthTexture,0):g(S.depthTexture,0);let ze=fe.__webglTexture,he=Et(S),ue=pe?i.TEXTURE_CUBE_MAP_POSITIVE_X+K:i.TEXTURE_2D,ke=S.depthTexture.format===ls?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===rs)Ae(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ke,ue,ze,0,he):i.framebufferTexture2D(i.FRAMEBUFFER,ke,ue,ze,0);else if(S.depthTexture.format===ls)Ae(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ke,ue,ze,0,he):i.framebufferTexture2D(i.FRAMEBUFFER,ke,ue,ze,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function tt(k){let S=n.get(k),K=k.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==k.depthTexture){let pe=k.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),pe){let fe=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,pe.removeEventListener("dispose",fe)};pe.addEventListener("dispose",fe),S.__depthDisposeCallback=fe}S.__boundDepthTexture=pe}if(k.depthTexture&&!S.__autoAllocateDepthBuffer)if(K)for(let pe=0;pe<6;pe++)je(S.__webglFramebuffer[pe],k,pe);else k.texture.mipmaps.length>0?je(S.__webglFramebuffer[0],k,0):je(S.__webglFramebuffer,k,0);else if(K){S.__webglDepthbuffer=[];for(let pe=0;pe<6;pe++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[pe]),S.__webglDepthbuffer[pe]===void 0)S.__webglDepthbuffer[pe]=i.createRenderbuffer(),Ge(S.__webglDepthbuffer[pe],k,!1);else{let fe=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Oe=S.__webglDepthbuffer[pe];i.bindRenderbuffer(i.RENDERBUFFER,Oe),i.framebufferRenderbuffer(i.FRAMEBUFFER,fe,i.RENDERBUFFER,Oe)}}else if(k.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),Ge(S.__webglDepthbuffer,k,!1);else{let fe=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Oe=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Oe),i.framebufferRenderbuffer(i.FRAMEBUFFER,fe,i.RENDERBUFFER,Oe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function mt(k,S,K){let pe=n.get(k);S!==void 0&&Fe(pe.__webglFramebuffer,k,k.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&tt(k)}function Lt(k){let S=k.texture,K=n.get(k),pe=n.get(S);k.addEventListener("dispose",U),G(k);let fe=k.textures,Oe=k.isWebGLCubeRenderTarget===!0,ze=fe.length>1;if(ze||(pe.__webglTexture===void 0&&(pe.__webglTexture=i.createTexture()),pe.__version=S.version,o.memory.textures++),Oe){K.__webglFramebuffer=[];for(let he=0;he<6;he++)if(S.mipmaps.length>0){K.__webglFramebuffer[he]=[];for(let ue=0;ue<S.mipmaps.length;ue++)K.__webglFramebuffer[he][ue]=i.createFramebuffer()}else K.__webglFramebuffer[he]=i.createFramebuffer()}else{if(S.mipmaps.length>0){K.__webglFramebuffer=[];for(let he=0;he<S.mipmaps.length;he++)K.__webglFramebuffer[he]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(ze)for(let he=0,ue=fe.length;he<ue;he++){let ke=n.get(fe[he]);ke.__webglTexture===void 0&&(ke.__webglTexture=i.createTexture(),o.memory.textures++)}if(k.samples>0&&Ae(k)===!1){K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let he=0;he<fe.length;he++){let ue=fe[he];K.__webglColorRenderbuffer[he]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[he]);let ke=r.convert(ue.format,ue.colorSpace),Ke=r.convert(ue.type),q=b(ue.internalFormat,ke,Ke,ue.normalized,ue.colorSpace,k.isXRRenderTarget===!0),le=Et(k);i.renderbufferStorageMultisample(i.RENDERBUFFER,le,q,k.width,k.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,K.__webglColorRenderbuffer[he])}i.bindRenderbuffer(i.RENDERBUFFER,null),k.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),Ge(K.__webglDepthRenderbuffer,k,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Oe){t.bindTexture(i.TEXTURE_CUBE_MAP,pe.__webglTexture),wt(i.TEXTURE_CUBE_MAP,S);for(let he=0;he<6;he++)if(S.mipmaps.length>0)for(let ue=0;ue<S.mipmaps.length;ue++)Fe(K.__webglFramebuffer[he][ue],k,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+he,ue);else Fe(K.__webglFramebuffer[he],k,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0);R(S)?C(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}else if(ze){for(let he=0,ue=fe.length;he<ue;he++){let ke=fe[he],Ke=n.get(ke),q=i.TEXTURE_2D;(k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(q=k.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(q,Ke.__webglTexture),wt(q,ke),Fe(K.__webglFramebuffer,k,ke,i.COLOR_ATTACHMENT0+he,q,0),R(ke)&&C(q)}t.unbindTexture()}else{let he=i.TEXTURE_2D;if((k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(he=k.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(he,pe.__webglTexture),wt(he,S),S.mipmaps.length>0)for(let ue=0;ue<S.mipmaps.length;ue++)Fe(K.__webglFramebuffer[ue],k,S,i.COLOR_ATTACHMENT0,he,ue);else Fe(K.__webglFramebuffer,k,S,i.COLOR_ATTACHMENT0,he,0);R(S)?C(he):S.mipmaps.length>0&&i.texParameteri(he,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}k.depthBuffer&&tt(k)}function j(k){let S=k.textures;for(let K=0,pe=S.length;K<pe;K++){let fe=S[K];if(R(fe)&&fe.mipmapsAutoUpdate===!0){let Oe=O(k),ze=n.get(fe).__webglTexture;t.bindTexture(Oe,ze),C(Oe),t.unbindTexture()}}}let _n=[];function Ut(k){if(k.samples>0){if(Ae(k)===!1){let S=k.textures,K=k.width,pe=k.height,fe=i.COLOR_BUFFER_BIT,Oe=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ze=n.get(k),he=S.length>1;if(he)for(let ke=0;ke<S.length;ke++)t.bindFramebuffer(i.FRAMEBUFFER,ze.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ke,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ze.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ke,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ze.__webglMultisampledFramebuffer),k.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ze.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ze.__webglFramebuffer);for(let ke=0;ke<S.length;ke++){if(k.resolveDepthBuffer&&(k.depthBuffer&&(fe|=i.DEPTH_BUFFER_BIT),k.stencilBuffer&&k.resolveStencilBuffer&&(fe|=i.STENCIL_BUFFER_BIT)),he){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ze.__webglColorRenderbuffer[ke]);let Ke=n.get(S[ke]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ke,0)}i.blitFramebuffer(0,0,K,pe,0,0,K,pe,fe,i.NEAREST),l===!0&&(_n.length=0,_n.push(i.COLOR_ATTACHMENT0+ke),k.depthBuffer&&k.storeMultisampledDepthBuffer===!1&&_n.push(Oe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,_n))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),he)for(let ke=0;ke<S.length;ke++){t.bindFramebuffer(i.FRAMEBUFFER,ze.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ke,i.RENDERBUFFER,ze.__webglColorRenderbuffer[ke]);let Ke=n.get(S[ke]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ze.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ke,i.TEXTURE_2D,Ke,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ze.__webglMultisampledFramebuffer)}else if(k.depthBuffer&&k.storeMultisampledDepthBuffer===!1&&l){let S=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function Et(k){return Math.min(s.maxSamples,k.samples)}function Ae(k){let S=n.get(k);return k.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Ht(k){let S=o.render.frame;f.get(k)!==S&&(f.set(k,S),k.update())}function gt(k,S){let K=k.colorSpace,pe=k.format,fe=k.type;return k.isCompressedTexture===!0||k.isVideoTexture===!0||K!==Ma&&K!==Ps&&(Xt.getTransfer(K)===jt?(pe!==qi||fe!==ai)&&St("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):vt("WebGLTextures: Unsupported texture color space:",K)),S}function Mt(k){return typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement?(h.width=k.naturalWidth||k.width,h.height=k.naturalHeight||k.height):typeof VideoFrame<"u"&&k instanceof VideoFrame?(h.width=k.displayWidth,h.height=k.displayHeight):(h.width=k.width,h.height=k.height),h}this.allocateTextureUnit=ce,this.resetTextureUnits=ne,this.getTextureUnits=be,this.setTextureUnits=Ue,this.setTexture2D=g,this.setTexture2DArray=oe,this.setTexture3D=ot,this.setTextureCube=Ie,this.rebindTextures=mt,this.setupRenderTarget=Lt,this.updateRenderTargetMipmap=j,this.updateMultisampleRenderTarget=Ut,this.setupDepthRenderbuffer=tt,this.setupFrameBufferTexture=Fe,this.useMultisampledRTT=Ae,this.dispose=W}function d2(i,e){function t(n,s=Ps){let r,o=Xt.getTransfer(s);if(n===ai)return i.UNSIGNED_BYTE;if(n===qc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Yc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===nf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===sf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ef)return i.BYTE;if(n===tf)return i.SHORT;if(n===Oo)return i.UNSIGNED_SHORT;if(n===Xc)return i.INT;if(n===Xi)return i.UNSIGNED_INT;if(n===ti)return i.FLOAT;if(n===Mi)return i.HALF_FLOAT;if(n===rf)return i.ALPHA;if(n===of)return i.RGB;if(n===qi)return i.RGBA;if(n===rs)return i.DEPTH_COMPONENT;if(n===ls)return i.DEPTH_STENCIL;if(n===Zc)return i.RED;if(n===$c)return i.RED_INTEGER;if(n===ir)return i.RG;if(n===Jc)return i.RG_INTEGER;if(n===jc)return i.RGBA_INTEGER;if(n===qa||n===Ya||n===Za||n===$a)if(o===jt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===qa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===$a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===qa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ya)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Za)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===$a)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Kc||n===Qc||n===eh||n===th)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Kc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Qc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===eh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===th)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===nh||n===ih||n===sh||n===rh||n===oh||n===Ja||n===ah)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===nh||n===ih)return o===jt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===sh)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===rh)return r.COMPRESSED_R11_EAC;if(n===oh)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ja)return r.COMPRESSED_RG11_EAC;if(n===ah)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===lh||n===ch||n===hh||n===uh||n===fh||n===dh||n===ph||n===mh||n===gh||n===xh||n===yh||n===_h||n===vh||n===Mh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===lh)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ch)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===hh)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===uh)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===fh)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===dh)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ph)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===mh)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===gh)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===xh)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===yh)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===_h)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===vh)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Mh)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Sh||n===bh||n===wh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Sh)return o===jt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===bh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===wh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Eh||n===Th||n===ja||n===Ah)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Eh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Th)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ja)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ah)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Or?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var p2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,m2=`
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

}`,Df=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Pa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new _i({vertexShader:p2,fragmentShader:m2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Pt(new Li(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Nf=class extends os{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,h=null,f=null,u=null,p=null,x=null,m=null,T=typeof XRWebGLBinding<"u",v=new Df,_={},E=t.getContextAttributes(),R=null,C=null,O=[],b=[],d=new Se,w=null,G=null,N=new Wn;N.viewport=new en;let V=new Wn;V.viewport=new en;let U=[N,V],F=new Hc,H=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(A){let g=O[A];return g===void 0&&(g=new wo,O[A]=g),g.getTargetRaySpace()},this.getControllerGrip=function(A){let g=O[A];return g===void 0&&(g=new wo,O[A]=g),g.getGripSpace()},this.getHand=function(A){let g=O[A];return g===void 0&&(g=new wo,O[A]=g),g.getHandSpace()};function Y(A){let g=b.indexOf(A.inputSource);if(g===-1)return;let oe=O[g];oe!==void 0&&(oe.update(A.inputSource,A.frame,h||o),oe.dispatchEvent({type:A.type,data:A.inputSource}))}function X(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",te);for(let A=0;A<O.length;A++){let g=b[A];g!==null&&(b[A]=null,O[A].disconnect(g))}H=null,W=null,v.reset();for(let A in _)delete _[A];if(e.setRenderTarget(R),x=null,p=null,u=null,s=null,C=null,ce.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(d.width,d.height,!1),G!==null){let A=G.camera;A.fov=G.fov,A.zoom=G.zoom,A.updateProjectionMatrix(),G=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(A){r=A,n.isPresenting===!0&&St("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(A){a=A,n.isPresenting===!0&&St("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(A){h=A},this.getBaseLayer=function(){return p!==null?p:x},this.getBinding=function(){return u===null&&T&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(A){if(s=A,s!==null){if(R=e.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",X),s.addEventListener("inputsourceschange",te),E.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(d),T&&"createProjectionLayer"in XRWebGLBinding.prototype){let oe=null,ot=null,Ie=null;E.depth&&(Ie=E.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=E.stencil?ls:rs,ot=E.stencil?Or:Xi);let nt={colorFormat:t.RGBA8,depthFormat:Ie,scaleFactor:r};u=this.getBinding(),p=u.createProjectionLayer(nt),s.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),C=new ei(p.textureWidth,p.textureHeight,{format:qi,type:ai,depthTexture:new Vi(p.textureWidth,p.textureHeight,ot,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:E.stencil,colorSpace:e.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let oe={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:r};x=new XRWebGLLayer(s,t,oe),s.updateRenderState({baseLayer:x}),e.setPixelRatio(1),e.setSize(x.framebufferWidth,x.framebufferHeight,!1),C=new ei(x.framebufferWidth,x.framebufferHeight,{format:qi,type:ai,colorSpace:e.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(l),h=null,o=await s.requestReferenceSpace(a),ce.setContext(s),ce.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function te(A){for(let g=0;g<A.removed.length;g++){let oe=A.removed[g],ot=b.indexOf(oe);ot>=0&&(b[ot]=null,O[ot].disconnect(oe))}for(let g=0;g<A.added.length;g++){let oe=A.added[g],ot=b.indexOf(oe);if(ot===-1){for(let nt=0;nt<O.length;nt++)if(nt>=b.length){b.push(oe),ot=nt;break}else if(b[nt]===null){b[nt]=oe,ot=nt;break}if(ot===-1)break}let Ie=O[ot];Ie&&Ie.connect(oe)}}function Q(A,g){g===null?A.matrixWorld.copy(A.matrix):A.matrixWorld.multiplyMatrices(g.matrixWorld,A.matrix),A.matrixWorldInverse.copy(A.matrixWorld).invert()}this.updateCamera=function(A){if(s===null)return;let g=A.near,oe=A.far;v.texture!==null&&(v.depthNear>0&&(g=v.depthNear),v.depthFar>0&&(oe=v.depthFar)),F.near=V.near=N.near=g,F.far=V.far=N.far=oe,(H!==F.near||W!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),H=F.near,W=F.far),F.layers.mask=A.layers.mask|6,N.layers.mask=F.layers.mask&-5,V.layers.mask=F.layers.mask&-3;let ot=A.parent,Ie=F.cameras;Q(F,ot);for(let nt=0;nt<Ie.length;nt++)Q(Ie[nt],ot);F.projectionMatrix.copy(N.projectionMatrix),F.projectionMatrixInverse.copy(N.projectionMatrixInverse),G===null&&A.isPerspectiveCamera&&(G={camera:A,fov:A.fov,zoom:A.zoom}),ne(A,F,ot)};function ne(A,g,oe){oe===null?A.matrix.copy(g.matrixWorld):(A.matrix.copy(oe.matrixWorld),A.matrix.invert(),A.matrix.multiply(g.matrixWorld)),A.matrix.decompose(A.position,A.quaternion,A.scale),A.updateMatrixWorld(!0),A.projectionMatrix.copy(g.projectionMatrix),A.projectionMatrixInverse.copy(g.projectionMatrixInverse),A.isPerspectiveCamera&&(A.fov=Mo*2*Math.atan(1/A.projectionMatrix.elements[5]),A.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(p===null&&x===null))return l},this.setFoveation=function(A){l=A,p!==null&&(p.fixedFoveation=A),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=A)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(F)},this.getCameraTexture=function(A){return _[A]};let be=null;function Ue(A,g){if(f=g.getViewerPose(h||o),m=g,f!==null){let oe=f.views;x!==null&&(e.setRenderTargetFramebuffer(C,x.framebuffer),e.setRenderTarget(C));let ot=!1;oe.length!==F.cameras.length&&(F.cameras.length=0,ot=!0);for(let ft=0;ft<oe.length;ft++){let wt=oe[ft],At=null;if(x!==null)At=x.getViewport(wt);else{let De=u.getViewSubImage(p,wt);At=De.viewport,ft===0&&(e.setRenderTargetTextures(C,De.colorTexture,De.depthStencilTexture),e.setRenderTarget(C))}let ge=U[ft];ge===void 0&&(ge=new Wn,ge.layers.enable(ft),ge.viewport=new en,U[ft]=ge),ge.matrix.fromArray(wt.transform.matrix),ge.matrix.decompose(ge.position,ge.quaternion,ge.scale),ge.projectionMatrix.fromArray(wt.projectionMatrix),ge.projectionMatrixInverse.copy(ge.projectionMatrix).invert(),ge.viewport.set(At.x,At.y,At.width,At.height),ft===0&&(F.matrix.copy(ge.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),ot===!0&&F.cameras.push(ge)}let Ie=s.enabledFeatures;if(Ie&&Ie.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&T){u=n.getBinding();let ft=u.getDepthInformation(oe[0]);ft&&ft.isValid&&ft.texture&&v.init(ft,s.renderState)}if(Ie&&Ie.includes("camera-access")&&T){e.state.unbindTexture(),u=n.getBinding();for(let ft=0;ft<oe.length;ft++){let wt=oe[ft].camera;if(wt){let At=_[wt];At||(At=new Pa,_[wt]=At);let ge=u.getCameraImage(wt);At.sourceTexture=ge}}}}for(let oe=0;oe<O.length;oe++){let ot=b[oe],Ie=O[oe];ot!==null&&Ie!==void 0&&Ie.update(ot,g,h||o)}be&&be(A,g),g.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:g}),m=null}let ce=new Rp;ce.setAnimationLoop(Ue),this.setAnimationLoop=function(A){be=A},this.dispose=function(){}}},g2=new $t,kp=new Ct;kp.set(-1,0,0,0,1,0,0,0,1);function x2(i,e){function t(v,_){v.matrixAutoUpdate===!0&&v.updateMatrix(),_.value.copy(v.matrix)}function n(v,_){_.color.getRGB(v.fogColor.value,mf(i)),_.isFog?(v.fogNear.value=_.near,v.fogFar.value=_.far):_.isFogExp2&&(v.fogDensity.value=_.density)}function s(v,_,E,R,C){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?r(v,_):_.isMeshLambertMaterial?(r(v,_),_.envMap&&(v.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(r(v,_),u(v,_)):_.isMeshPhongMaterial?(r(v,_),f(v,_),_.envMap&&(v.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(r(v,_),p(v,_),_.isMeshPhysicalMaterial&&x(v,_,C)):_.isMeshMatcapMaterial?(r(v,_),m(v,_)):_.isMeshDepthMaterial?r(v,_):_.isMeshDistanceMaterial?(r(v,_),T(v,_)):_.isMeshNormalMaterial?r(v,_):_.isLineBasicMaterial?(o(v,_),_.isLineDashedMaterial&&a(v,_)):_.isPointsMaterial?l(v,_,E,R):_.isSpriteMaterial?h(v,_):_.isShadowMaterial?(v.color.value.copy(_.color),v.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function r(v,_){v.opacity.value=_.opacity,_.color&&v.diffuse.value.copy(_.color),_.emissive&&v.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(v.map.value=_.map,t(_.map,v.mapTransform)),_.alphaMap&&(v.alphaMap.value=_.alphaMap,t(_.alphaMap,v.alphaMapTransform)),_.bumpMap&&(v.bumpMap.value=_.bumpMap,t(_.bumpMap,v.bumpMapTransform),v.bumpScale.value=_.bumpScale,_.side===Gn&&(v.bumpScale.value*=-1)),_.normalMap&&(v.normalMap.value=_.normalMap,t(_.normalMap,v.normalMapTransform),v.normalScale.value.copy(_.normalScale),_.side===Gn&&v.normalScale.value.negate()),_.displacementMap&&(v.displacementMap.value=_.displacementMap,t(_.displacementMap,v.displacementMapTransform),v.displacementScale.value=_.displacementScale,v.displacementBias.value=_.displacementBias),_.emissiveMap&&(v.emissiveMap.value=_.emissiveMap,t(_.emissiveMap,v.emissiveMapTransform)),_.specularMap&&(v.specularMap.value=_.specularMap,t(_.specularMap,v.specularMapTransform)),_.alphaTest>0&&(v.alphaTest.value=_.alphaTest);let E=e.get(_),R=E.envMap,C=E.envMapRotation;R&&(v.envMap.value=R,v.envMapRotation.value.setFromMatrix4(g2.makeRotationFromEuler(C)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(kp),v.reflectivity.value=_.reflectivity,v.ior.value=_.ior,v.refractionRatio.value=_.refractionRatio),_.lightMap&&(v.lightMap.value=_.lightMap,v.lightMapIntensity.value=_.lightMapIntensity,t(_.lightMap,v.lightMapTransform)),_.aoMap&&(v.aoMap.value=_.aoMap,v.aoMapIntensity.value=_.aoMapIntensity,t(_.aoMap,v.aoMapTransform))}function o(v,_){v.diffuse.value.copy(_.color),v.opacity.value=_.opacity,_.map&&(v.map.value=_.map,t(_.map,v.mapTransform))}function a(v,_){v.dashSize.value=_.dashSize,v.totalSize.value=_.dashSize+_.gapSize,v.scale.value=_.scale}function l(v,_,E,R){v.diffuse.value.copy(_.color),v.opacity.value=_.opacity,v.size.value=_.size*E,v.scale.value=R*.5,_.map&&(v.map.value=_.map,t(_.map,v.uvTransform)),_.alphaMap&&(v.alphaMap.value=_.alphaMap,t(_.alphaMap,v.alphaMapTransform)),_.alphaTest>0&&(v.alphaTest.value=_.alphaTest)}function h(v,_){v.diffuse.value.copy(_.color),v.opacity.value=_.opacity,v.rotation.value=_.rotation,_.map&&(v.map.value=_.map,t(_.map,v.mapTransform)),_.alphaMap&&(v.alphaMap.value=_.alphaMap,t(_.alphaMap,v.alphaMapTransform)),_.alphaTest>0&&(v.alphaTest.value=_.alphaTest)}function f(v,_){v.specular.value.copy(_.specular),v.shininess.value=Math.max(_.shininess,1e-4)}function u(v,_){_.gradientMap&&(v.gradientMap.value=_.gradientMap)}function p(v,_){v.metalness.value=_.metalness,_.metalnessMap&&(v.metalnessMap.value=_.metalnessMap,t(_.metalnessMap,v.metalnessMapTransform)),v.roughness.value=_.roughness,_.roughnessMap&&(v.roughnessMap.value=_.roughnessMap,t(_.roughnessMap,v.roughnessMapTransform)),_.envMap&&(v.envMapIntensity.value=_.envMapIntensity)}function x(v,_,E){v.ior.value=_.ior,_.diffuseRoughness>0&&(v.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(v.diffuseRoughnessMap.value=_.diffuseRoughnessMap,t(_.diffuseRoughnessMap,v.diffuseRoughnessMapTransform))),_.sheen>0&&(v.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),v.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(v.sheenColorMap.value=_.sheenColorMap,t(_.sheenColorMap,v.sheenColorMapTransform)),_.sheenRoughnessMap&&(v.sheenRoughnessMap.value=_.sheenRoughnessMap,t(_.sheenRoughnessMap,v.sheenRoughnessMapTransform))),_.clearcoat>0&&(v.clearcoat.value=_.clearcoat,v.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(v.clearcoatMap.value=_.clearcoatMap,t(_.clearcoatMap,v.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,t(_.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(v.clearcoatNormalMap.value=_.clearcoatNormalMap,t(_.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===Gn&&v.clearcoatNormalScale.value.negate())),_.dispersion>0&&(v.dispersion.value=_.dispersion),_.retroreflectivity>0&&(v.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(v.iridescence.value=_.iridescence,v.iridescenceIOR.value=_.iridescenceIOR,v.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,v.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(v.iridescenceMap.value=_.iridescenceMap,t(_.iridescenceMap,v.iridescenceMapTransform)),_.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=_.iridescenceThicknessMap,t(_.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),_.transmission>0&&(v.transmission.value=_.transmission,v.transmissionSamplerMap.value=E.texture,v.transmissionSamplerSize.value.set(E.width,E.height),_.transmissionMap&&(v.transmissionMap.value=_.transmissionMap,t(_.transmissionMap,v.transmissionMapTransform)),v.thickness.value=_.thickness,_.thicknessMap&&(v.thicknessMap.value=_.thicknessMap,t(_.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=_.attenuationDistance,v.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(v.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(v.anisotropyMap.value=_.anisotropyMap,t(_.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=_.specularIntensity,v.specularColor.value.copy(_.specularColor),_.specularColorMap&&(v.specularColorMap.value=_.specularColorMap,t(_.specularColorMap,v.specularColorMapTransform)),_.specularIntensityMap&&(v.specularIntensityMap.value=_.specularIntensityMap,t(_.specularIntensityMap,v.specularIntensityMapTransform))}function m(v,_){_.matcap&&(v.matcap.value=_.matcap)}function T(v,_){let E=e.get(_).light;v.referencePosition.value.setFromMatrixPosition(E.matrixWorld),v.nearDistance.value=E.shadow.camera.near,v.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function y2(i,e,t,n){let s={},r={};function o(E,R){let C=R.program;n.uniformBlockBinding(E,C,s[E.id])}function a(E,R){let C=s[E.id];C===void 0&&(m(E),C=l(E),s[E.id]=C,E.addEventListener("dispose",v));let O=R.program;n.updateUBOMapping(E,O);let b=e.render.frame;r[E.id]!==b&&(h(E),r[E.id]=b)}function l(E){let R=i.createBuffer(),C=E.__size,O=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,R),i.bufferData(i.UNIFORM_BUFFER,C,O),i.bindBuffer(i.UNIFORM_BUFFER,null),R}function h(E){let R=s[E.id],C=E.uniforms,O=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,R);for(let b=0,d=C.length;b<d;b++){let w=C[b];if(Array.isArray(w))for(let G=0,N=w.length;G<N;G++)f(w[G],b,G,O);else f(w,b,0,O)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(E,R,C,O){if(p(E,R,C,O)===!0){let b=E.__offset,d=E.value;if(Array.isArray(d)){let w=0;for(let G=0;G<d.length;G++){let N=d[G],V=T(N,!0);u(N,E.__data,w),w+=V.storage/Float32Array.BYTES_PER_ELEMENT}}else u(d,E.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,E.__data)}}function u(E,R,C){typeof E=="number"||typeof E=="boolean"?R[C]=E:E.isMatrix3?(R[C]=E.elements[0],R[C+1]=E.elements[1],R[C+2]=E.elements[2],R[C+3]=0,R[C+4]=E.elements[3],R[C+5]=E.elements[4],R[C+6]=E.elements[5],R[C+7]=0,R[C+8]=E.elements[6],R[C+9]=E.elements[7],R[C+10]=E.elements[8],R[C+11]=0):ArrayBuffer.isView(E)?R.set(E.subarray(0,R.length-C),C):E.toArray(R,C)}function p(E,R,C,O){let b=E.value,d=R+"_"+C;if(Array.isArray(b)){O[d]===void 0&&(O[d]=[]);let w=O[d],G=!1;for(let N=0;N<b.length;N++)x(b[N],w,N)===!0&&(G=!0);return G}return x(b,O,d)}function x(E,R,C){if(R[C]===void 0)return typeof E=="number"||typeof E=="boolean"?R[C]=E:ArrayBuffer.isView(E)?R[C]=E.slice():R[C]=E.clone(),!0;{let O=R[C];if(typeof E=="number"||typeof E=="boolean"){if(O!==E)return R[C]=E,!0}else{if(ArrayBuffer.isView(E))return!0;if(O.equals(E)===!1)return O.copy(E),!0}}return!1}function m(E){let R=E.uniforms,C=0,O=16;for(let d=0,w=R.length;d<w;d++){let G=Array.isArray(R[d])?R[d]:[R[d]];for(let N=0,V=G.length;N<V;N++){let U=G[N],F=Array.isArray(U.value)?U.value:[U.value],H=Array.isArray(R[d])||Array.isArray(U.value),W=C;for(let X=0,te=F.length;X<te;X++){let Q=F[X],ne=T(Q,H),be=C%O,Ue=be%ne.boundary,ce=be+Ue;C+=Ue,ce!==0&&O-ce<ne.storage&&(C+=O-ce),X===0&&(W=C),C+=ne.storage}let Y=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new Y((C-W)/Float32Array.BYTES_PER_ELEMENT),U.__offset=W}}let b=C%O;return b>0&&(C+=O-b),E.__size=C,E.__cache={},this}function T(E,R){let C={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(C.boundary=4,C.storage=4):E.isVector2?(C.boundary=8,C.storage=8):E.isVector3||E.isColor?(C.boundary=16,C.storage=12):E.isVector4?(C.boundary=16,C.storage=16):E.isMatrix3?(C.boundary=16,C.storage=48):E.isMatrix4?(C.boundary=16,C.storage=64):E.isTexture?St("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(E)?(C.boundary=16,C.storage=E.byteLength):St("WebGLRenderer: Unsupported uniform value type.",E),R===!0&&(C.boundary=16,C.storage=Math.ceil(C.storage/16)*16),C}function v(E){let R=E.target;R.removeEventListener("dispose",v),i.deleteBuffer(s[R.id]),delete s[R.id],delete r[R.id]}function _(){for(let E in s)i.deleteBuffer(s[E]);s={},r={}}return{bind:o,update:a,dispose:_}}var _2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),cs=null;function v2(){return cs===null&&(cs=new Ra(_2,16,16,ir,Mi),cs.name="DFG_LUT",cs.minFilter=Kn,cs.magFilter=Kn,cs.wrapS=is,cs.wrapT=is,cs.generateMipmaps=!1,cs.needsUpdate=!0),cs}var Uh=class{constructor(e={}){let{canvas:t=Y0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:p=!1,outputBufferType:x=ai}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let T=x,v=new Set([jc,Jc,$c]),_=new Set([ai,Xi,Oo,Or,qc,Yc]),E=new Uint32Array(4),R=new Int32Array(4),C={textures:[],min:[],max:[],resolution:[],intensity:[]},O=null,b=null,d=[],w=[],G=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=as,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,V=!1,U=null,F=null,H=null,W=null;this._outputColorSpace=zn;let Y=0,X=0,te=null,Q=-1,ne=null,be=new en,Ue=new en,ce=null,A=new rt(0),g=0,oe=t.width,ot=t.height,Ie=1,nt=null,Vt=null,ft=new en(0,0,oe,ot),wt=new en(0,0,oe,ot),At=!1,ge=new $s,De=new vc,we=!1,qe=!1,Fe=new $t,Ge=new J,je=new en,tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},mt=!1;function Lt(){return te===null?Ie:1}let j=n;function _n(P,$){return t.getContext(P,$)}let Ut,Et,Ae,Ht,gt,Mt,k,S,K,pe,fe,Oe,ze,he,ue,ke,Ke,q,le,Me,Ee,He,Ve;try{let P={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:f,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Dt,!1),t.addEventListener("webglcontextrestored",at,!1),t.addEventListener("webglcontextcreationerror",Ne,!1),j===null){let $="webgl2";if(j=_n($,P),j===null)throw _n($)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}yt()}catch(P){throw t.removeEventListener("webglcontextlost",Dt,!1),t.removeEventListener("webglcontextrestored",at,!1),t.removeEventListener("webglcontextcreationerror",Ne,!1),vt("WebGLRenderer: "+P.message),P}function yt(){Ut=new P_(j),Ut.init(),Ee=new d2(j,Ut),Et=new v_(j,Ut,e,Ee),Ae=new u2(j,Ut),Et.reversedDepthBuffer&&p&&Ae.buffers.depth.setReversed(!0),F=j.createFramebuffer(),H=j.createFramebuffer(),W=j.createFramebuffer(),Ht=new N_(j),gt=new jv,Mt=new f2(j,Ut,Ae,gt,Et,Ee,Ht),k=new I_(N),S=new Dx(j),He=new y_(j,S),K=new L_(j,S,Ht,He),pe=new F_(j,K,S,He,Ht),q=new U_(j,Et,Mt),ue=new M_(gt),fe=new Jv(N,k,Ut,Et,He,ue),Oe=new x2(N,gt),ze=new Qv,he=new r2(Ut),Ke=new x_(N,k,Ae,pe,m,l),ke=new h2(N,pe,Et),Ve=new y2(j,Ht,Et,Ae),le=new __(j,Ut,Ht),Me=new D_(j,Ut,Ht),Ht.programs=fe.programs,N.capabilities=Et,N.extensions=Ut,N.properties=gt,N.renderLists=ze,N.shadowMap=ke,N.state=Ae,N.info=Ht}T!==ai&&(G=new k_(T,t.width,t.height,a,s,r));let xe=new Nf(N,j);this.xr=xe,this.getContext=function(){return j},this.getContextAttributes=function(){return j.getContextAttributes()},this.forceContextLoss=function(){let P=Ut.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=Ut.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return Ie},this.setPixelRatio=function(P){P===void 0||P===Ie||(Ie=P,this.setSize(oe,ot,!1))},this.getSize=function(P){return P.set(oe,ot)},this.setSize=function(P,$,re=!0){if(xe.isPresenting){St("WebGLRenderer: Can't change size while VR device is presenting.");return}oe=P,ot=$,t.width=Math.floor(P*Ie),t.height=Math.floor($*Ie),re===!0&&(t.style.width=P+"px",t.style.height=$+"px"),G!==null&&G.setSize(t.width,t.height),this.setViewport(0,0,P,$)},this.getDrawingBufferSize=function(P){return P.set(oe*Ie,ot*Ie).floor()},this.setDrawingBufferSize=function(P,$,re){oe=P,ot=$,Ie=re,t.width=Math.floor(P*re),t.height=Math.floor($*re),G!==null&&G.setSize(t.width,t.height),this.setViewport(0,0,P,$)},this.setEffects=function(P){if(T===ai){vt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let $=0;$<P.length;$++)if(P[$].isOutputPass===!0){St("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}G.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy(be)},this.getViewport=function(P){return P.copy(ft)},this.setViewport=function(P,$,re,ie){P.isVector4?ft.set(P.x,P.y,P.z,P.w):ft.set(P,$,re,ie),Ae.viewport(be.copy(ft).multiplyScalar(Lt()).round())},this.getScissor=function(P){return P.copy(wt)},this.setScissor=function(P,$,re,ie){P.isVector4?wt.set(P.x,P.y,P.z,P.w):wt.set(P,$,re,ie),Ae.scissor(Ue.copy(wt).multiplyScalar(Lt()).round())},this.getScissorTest=function(){return At},this.setScissorTest=function(P){Ae.setScissorTest(At=P)},this.setOpaqueSort=function(P){nt=P},this.setTransparentSort=function(P){Vt=P},this.getClearColor=function(P){return P.copy(Ke.getClearColor())},this.setClearColor=function(){Ke.setClearColor(...arguments)},this.getClearAlpha=function(){return Ke.getClearAlpha()},this.setClearAlpha=function(){Ke.setClearAlpha(...arguments)},this.clear=function(P=!0,$=!0,re=!0){let ie=0;if(P){let M=!1;if(te!==null){let Re=te.texture.format;M=v.has(Re)}if(M){let Re=te.texture.type,$e=_.has(Re),Be=Ke.getClearColor(),We=Ke.getClearAlpha(),dt=Be.r,it=Be.g,zt=Be.b;$e?(E[0]=dt,E[1]=it,E[2]=zt,E[3]=We,j.clearBufferuiv(j.COLOR,0,E)):(R[0]=dt,R[1]=it,R[2]=zt,R[3]=We,j.clearBufferiv(j.COLOR,0,R))}else ie|=j.COLOR_BUFFER_BIT}$&&(ie|=j.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),re&&(ie|=j.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ie!==0&&j.clear(ie)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(P){P.setRenderer(this),U=P},this.dispose=function(){t.removeEventListener("webglcontextlost",Dt,!1),t.removeEventListener("webglcontextrestored",at,!1),t.removeEventListener("webglcontextcreationerror",Ne,!1),G!==null&&G.dispose(),Ke.dispose(),ze.dispose(),he.dispose(),Mt.dispose(),gt.dispose(),k.dispose(),pe.dispose(),K.dispose(),He.dispose(),Ve.dispose(),fe.dispose(),xe.dispose(),xe.removeEventListener("sessionstart",fl),xe.removeEventListener("sessionend",dl),Jt.stop()};function Dt(P){P.preventDefault(),uf("WebGLRenderer: Context Lost."),V=!0}function at(){uf("WebGLRenderer: Context Restored."),V=!1;let P=Ht.autoReset,$=ke.enabled,re=ke.autoUpdate,ie=ke.needsUpdate,M=ke.type;yt(),Ht.autoReset=P,ke.enabled=$,ke.autoUpdate=re,ke.needsUpdate=ie,ke.type=M}function Ne(P){vt("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function Pe(P){let $=P.target;$.removeEventListener("dispose",Pe),vn($)}function vn(P){hi(P),gt.remove(P)}function hi(P){let $=gt.get(P).programs;$!==void 0&&($.forEach(function(re){fe.releaseProgram(re)}),(P.isShaderMaterial||P.isNodeMaterial)&&fe.releaseShaderCache(P))}this.renderBufferDirect=function(P,$,re,ie,M,Re){$===null&&($=tt);let $e=M.isMesh&&M.matrixWorld.determinantAffine()<0,Be=$o(P,$,re,ie,M);Ae.setMaterial(ie,$e);let We=re.index,dt=1;if(ie.wireframe===!0){if(We=K.getWireframeAttribute(re),We===void 0)return;dt=2}let it=re.drawRange,zt=re.attributes.position,st=it.start*dt,It=(it.start+it.count)*dt;Re!==null&&(st=Math.max(st,Re.start*dt),It=Math.min(It,(Re.start+Re.count)*dt)),We!==null?(st=Math.max(st,0),It=Math.min(It,We.count)):zt!=null&&(st=Math.max(st,0),It=Math.min(It,zt.count));let cn=It-st;if(cn<0||cn===1/0)return;He.setup(M,ie,Be,re,We);let Qt,Zt=le;if(We!==null&&(Qt=S.get(We),Zt=Me,Zt.setIndex(Qt)),M.isMesh)ie.wireframe===!0?(Ae.setLineWidth(ie.wireframeLinewidth*Lt()),Zt.setMode(j.LINES)):Zt.setMode(j.TRIANGLES);else if(M.isLine){let Sn=ie.linewidth;Sn===void 0&&(Sn=1),Ae.setLineWidth(Sn*Lt()),M.isLineSegments?Zt.setMode(j.LINES):M.isLineLoop?Zt.setMode(j.LINE_LOOP):Zt.setMode(j.LINE_STRIP)}else M.isPoints?Zt.setMode(j.POINTS):M.isSprite&&Zt.setMode(j.TRIANGLES);if(M.isBatchedMesh)if(Ut.get("WEBGL_multi_draw"))Zt.renderMultiDraw(M._multiDrawStarts,M._multiDrawCounts,M._multiDrawCount);else{let Sn=M._multiDrawStarts,Ze=M._multiDrawCounts,kn=M._multiDrawCount,Yt=We?S.get(We).bytesPerElement:1,Ji=gt.get(ie).currentProgram.getUniforms();for(let Tn=0;Tn<kn;Tn++)Ji.setValue(j,"_gl_DrawID",Tn),Zt.render(Sn[Tn]/Yt,Ze[Tn])}else if(M.isInstancedMesh)Zt.renderInstances(st,cn,M.count);else if(re.isInstancedBufferGeometry){let Sn=re._maxInstanceCount!==void 0?re._maxInstanceCount:1/0,Ze=Math.min(re.instanceCount,Sn);Zt.renderInstances(st,cn,Ze)}else Zt.render(st,cn)};function ul(P,$,re,ie){U!==null&&P.isNodeMaterial&&U.setObject(ie,P),we===!0&&ue.setState(P,re,!1),P.transparent===!0&&P.side===Kt&&P.forceSinglePass===!1?(P.side=Gn,P.needsUpdate=!0,un(P,$,ie),P.side=oi,P.needsUpdate=!0,un(P,$,ie),P.side=Kt):un(P,$,ie)}this.compile=function(P,$,re=null){re===null&&(re=P),U!==null&&U.renderStart(P,$,re),b=he.get(re),b.init($),w.push(b),re.traverseVisible(function(M){M.isLight&&M.layers.test($.layers)&&(b.pushLight(M),M.castShadow&&b.pushShadow(M))}),P!==re&&P.traverseVisible(function(M){M.isLight&&M.layers.test($.layers)&&(b.pushLight(M),M.castShadow&&b.pushShadow(M))}),b.setupLights(),U!==null&&U.updateLights(b.state.lightsArray),qe=this.localClippingEnabled,we=ue.init(this.clippingPlanes,qe),we===!0&&ue.setGlobalState(this.clippingPlanes,$),U!==null&&ke.render(b.state.shadowsArray,re,$);let ie=new Set;return P.traverse(function(M){if(!(M.isMesh||M.isPoints||M.isLine||M.isSprite))return;let Re=M.material;if(Re)if(Array.isArray(Re))for(let $e=0;$e<Re.length;$e++){let Be=Re[$e];ul(Be,re,$,M),ie.add(Be)}else ul(Re,re,$,M),ie.add(Re)}),b=w.pop(),U!==null&&U.renderEnd(),ie},this.compileAsync=function(P,$,re=null){let ie=this.compile(P,$,re);return new Promise(M=>{function Re(){if(ie.forEach(function($e){let We=gt.get($e).currentProgram;(We===void 0||We.isReady())&&ie.delete($e)}),ie.size===0){M(P);return}setTimeout(Re,10)}Ut.get("KHR_parallel_shader_compile")!==null?Re():setTimeout(Re,10)})};let Yo=null;function On(P){Yo&&Yo(P)}function fl(){Jt.stop()}function dl(){Jt.start()}let Jt=new Rp;Jt.setAnimationLoop(On),typeof self<"u"&&Jt.setContext(self),this.setAnimationLoop=function(P){Yo=P,xe.setAnimationLoop(P),P===null?Jt.stop():Jt.start()},xe.addEventListener("sessionstart",fl),xe.addEventListener("sessionend",dl),this.render=function(P,$){if($!==void 0&&$.isCamera!==!0){vt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(V===!0)return;U!==null&&U.renderStart(P,$);let re=xe.enabled===!0&&xe.isPresenting===!0,ie=G!==null&&(te===null||re)&&G.begin(N,te);if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),xe.enabled===!0&&xe.isPresenting===!0&&(G===null||G.isCompositing()===!1)&&(xe.cameraAutoUpdate===!0&&xe.updateCamera($),$=xe.getCamera()),P.isScene===!0&&P.onBeforeRender(N,P,$,te),b=he.get(P,w.length),b.init($),b.state.textureUnits=Mt.getTextureUnits(),w.push(b),Fe.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),$.isArrayCamera?De.setFromArrayCamera($):ge.setFromProjectionMatrix(Fe,Ci,$.reversedDepth),qe=this.localClippingEnabled,we=ue.init(this.clippingPlanes,qe),O=ze.get(P,d.length),O.init(),d.push(O),this.info.render.frame++,xe.enabled===!0&&xe.isPresenting===!0){let $e=N.xr.getDepthSensingMesh();$e!==null&&Yi($e,$,-1/0,N.sortObjects)}Yi(P,$,0,N.sortObjects),O.finish(),U!==null&&U.updateLights(b.state.lightsArray),N.sortObjects===!0&&O.sort(nt,Vt),mt=xe.enabled===!1||xe.isPresenting===!1||xe.hasDepthSensing()===!1,mt&&Ke.addToRenderList(O,P),this.info.autoReset===!0&&this.info.reset(),we===!0&&ue.beginShadows();let M=b.state.shadowsArray;if(ke.render(M,P,$),we===!0&&ue.endShadows(),(ie&&G.hasRenderPass())===!1){let $e=O.opaque,Be=O.transmissive;if(b.setupLights(),$.isArrayCamera){let We=$.cameras;if(Be.length>0)for(let dt=0,it=We.length;dt<it;dt++){let zt=We[dt];Zi($e,Be,P,zt)}mt&&Ke.render(P);for(let dt=0,it=We.length;dt<it;dt++){let zt=We[dt];wi(O,P,zt,zt.viewport)}}else Be.length>0&&Zi($e,Be,P,$),mt&&Ke.render(P),wi(O,P,$)}te!==null&&X===0&&(Mt.updateMultisampleRenderTarget(te),Mt.updateRenderTargetMipmap(te)),ie&&G.end(N),P.isScene===!0&&P.onAfterRender(N,P,$),He.resetDefaultState(),Q=-1,ne=null,w.pop(),w.length>0?(b=w[w.length-1],Mt.setTextureUnits(b.state.textureUnits),we===!0&&ue.setGlobalState(N.clippingPlanes,b.state.camera)):b=null,d.pop(),d.length>0?O=d[d.length-1]:O=null,U!==null&&U.renderEnd()};function Yi(P,$,re,ie){if(P.visible===!1)return;if(P.layers.test($.layers)){if(P.isGroup)re=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update($);else if(P.isLight)b.pushLight(P),P.castShadow&&b.pushShadow(P);else if(P.isSprite){let $e=$.isArrayCamera?De:ge;if(!P.frustumCulled||P.intersectsFrustum($e)){ie&&je.setFromMatrixPosition(P.matrixWorld).applyMatrix4(Fe);let Be=pe.update(P),We=P.material;We.visible&&O.push(P,Be,We,re,je.z,null,$)}}else if(P.isMesh||P.isLine||P.isPoints){let $e=$.isArrayCamera?De:ge;if(!P.frustumCulled||P.intersectsFrustum($e)){let Be=pe.update(P),We=P.material;if(ie&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),je.copy(P.boundingSphere.center)):(Be.boundingSphere===null&&Be.computeBoundingSphere(),je.copy(Be.boundingSphere.center)),je.applyMatrix4(P.matrixWorld).applyMatrix4(Fe)),Array.isArray(We)){let dt=Be.groups;for(let it=0,zt=dt.length;it<zt;it++){let st=dt[it],It=We[st.materialIndex];It&&It.visible&&O.push(P,Be,It,re,je.z,st,$)}}else We.visible&&O.push(P,Be,We,re,je.z,null,$)}}}let Re=P.children;for(let $e=0,Be=Re.length;$e<Be;$e++)Yi(Re[$e],$,re,ie)}function wi(P,$,re,ie){let{opaque:M,transmissive:Re,transparent:$e}=P;b.setupLightsView(re),we===!0&&ue.setGlobalState(N.clippingPlanes,re),ie&&Ae.viewport(be.copy(ie)),M.length>0&&ms(M,$,re),Re.length>0&&ms(Re,$,re),$e.length>0&&ms($e,$,re),Ae.buffers.depth.setTest(!0),Ae.buffers.depth.setMask(!0),Ae.buffers.color.setMask(!0),Ae.setPolygonOffset(!1)}function Zi(P,$,re,ie){if((re.isScene===!0?re.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[ie.id]===void 0){let st=Ut.has("EXT_color_buffer_half_float")||Ut.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[ie.id]=new ei(1,1,{generateMipmaps:!0,type:st?Mi:ai,minFilter:Fr,samples:Math.max(4,Et.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Xt.workingColorSpace})}let Re=b.state.transmissionRenderTarget[ie.id],$e=ie.viewport||be;Re.setSize($e.z*N.transmissionResolutionScale,$e.w*N.transmissionResolutionScale);let Be=N.getRenderTarget(),We=N.getActiveCubeFace(),dt=N.getActiveMipmapLevel();N.setRenderTarget(Re),N.getClearColor(A),g=N.getClearAlpha(),g<1&&N.setClearColor(16777215,.5),N.clear(),mt&&Ke.render(re);let it=N.toneMapping;N.toneMapping=as;let zt=ie.viewport;if(ie.viewport!==void 0&&(ie.viewport=void 0),b.setupLightsView(ie),we===!0&&ue.setGlobalState(N.clippingPlanes,ie),ms(P,re,ie),Mt.updateMultisampleRenderTarget(Re),Mt.updateRenderTargetMipmap(Re),Ut.has("WEBGL_multisampled_render_to_texture")===!1){let st=!1;for(let It=0,cn=$.length;It<cn;It++){let Qt=$[It],{object:Zt,geometry:Sn,material:Ze,group:kn}=Qt;if(Ze.side===Kt&&Zt.layers.test(ie.layers)){let Yt=Ze.side;Ze.side=Gn,Ze.needsUpdate=!0,gs(Zt,re,ie,Sn,Ze,kn),Ze.side=Yt,Ze.needsUpdate=!0,st=!0}}st===!0&&(Mt.updateMultisampleRenderTarget(Re),Mt.updateRenderTargetMipmap(Re))}N.setRenderTarget(Be,We,dt),N.setClearColor(A,g),zt!==void 0&&(ie.viewport=zt),N.toneMapping=it}function ms(P,$,re){let ie=$.isScene===!0?$.overrideMaterial:null;for(let M=0,Re=P.length;M<Re;M++){let $e=P[M],{object:Be,geometry:We,group:dt}=$e,it=$e.material;it.allowOverride===!0&&ie!==null&&(it=ie),Be.layers.test(re.layers)&&gs(Be,$,re,We,it,dt)}}function gs(P,$,re,ie,M,Re){U!==null&&M.isNodeMaterial&&U.setObject(P,M),P.onBeforeRender(N,$,re,ie,M,Re),P.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),M.onBeforeRender(N,$,re,ie,P,Re),M.transparent===!0&&M.side===Kt&&M.forceSinglePass===!1?(M.side=Gn,M.needsUpdate=!0,N.renderBufferDirect(re,$,ie,M,P,Re),M.side=oi,M.needsUpdate=!0,N.renderBufferDirect(re,$,ie,M,P,Re),M.side=Kt):N.renderBufferDirect(re,$,ie,M,P,Re),P.onAfterRender(N,$,re,ie,M,Re)}function Ei(P){let $=0;for(let re of P)re.texture!==null&&$++;return $}function un(P,$,re){$.isScene!==!0&&($=tt);let ie=gt.get(P),M=b.state.lights,Re=b.state.shadowsArray,$e=M.state.version,Be=fe.getParameters(P,M.state,Re,$,re,b.state.lightProbeGridArray),We=fe.getProgramCacheKey(Be),dt=ie.programs;ie.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?$.environment:null,ie.fog=$.fog;let it=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;ie.envMap=k.get(P.envMap||ie.environment,it),ie.envMapRotation=ie.environment!==null&&P.envMap===null?$.environmentRotation:P.envMapRotation,dt===void 0&&(P.addEventListener("dispose",Pe),dt=new Map,ie.programs=dt,ie.programVariants=new Map);let zt=dt.get(We);if(zt!==void 0){if(ie.currentProgram===zt&&ie.lightsStateVersion===$e)return Xr(P,Be),zt}else Be.uniforms=fe.getUniforms(P),U!==null&&P.isNodeMaterial&&U.build(P,re,Be),P.onBeforeCompile(Be,N),zt=fe.acquireProgram(Be,We),dt.set(We,zt),ie.uniforms=Be.uniforms;let st=ie.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(st.clippingPlanes=ue.uniform),Xr(P,Be),ie.needsLights=jo(P),ie.lightsStateVersion=$e,ie.needsLights&&(st.ambientLightColor.value=M.state.ambient,st.sunLights.value=M.state.sun,st.sunLightShadows.value=M.state.sunShadow,st.directionalLights.value=M.state.directional,st.directionalLightShadows.value=M.state.directionalShadow,st.spotLights.value=M.state.spot,st.spotLightShadows.value=M.state.spotShadow,st.rectAreaLights.value=M.state.rectArea,st.ltc_1.value=M.state.rectAreaLTC1,st.ltc_2.value=M.state.rectAreaLTC2,st.pointLights.value=M.state.point,st.pointLightShadows.value=M.state.pointShadow,st.hemisphereLights.value=M.state.hemi,st.sunShadowMatrix.value=M.state.sunShadowMatrix,st.sunShadowCascade.value=M.state.sunShadowCascade,st.directionalShadowMatrix.value=M.state.directionalShadowMatrix,st.spotLightMatrix.value=M.state.spotLightMatrix,st.spotLightMap.value=M.state.spotLightMap,st.pointShadowMatrix.value=M.state.pointShadowMatrix),ie.numLightProbeGrids=Ei(b.state.lightProbeGridArray),ie.currentProgram=zt,ie.uniformsList=null,zt}function Zo(P,$,re,ie,M){let Re=gt.get(P),$e=Re.currentProgram.id+","+ie+","+M,Be=Re.programVariants.get($e);return Be===void 0?(Be=un(P,$,re),Re.programVariants.set($e,Be)):(Re.currentProgram=Be,Re.uniformsList=null,Re.outputColorSpace=ie,Re.toneMapping=M),Be}function $i(P){if(P.uniformsList===null){let $=P.currentProgram.getUniforms();P.uniformsList=ko.seqWithValue($.seq,P.uniforms)}return P.uniformsList}function Xr(P,$){let re=gt.get(P);re.outputColorSpace=$.outputColorSpace,re.batching=$.batching,re.batchingColor=$.batchingColor,re.instancing=$.instancing,re.instancingColor=$.instancingColor,re.instancingMorph=$.instancingMorph,re.skinning=$.skinning,re.morphTargets=$.morphTargets,re.morphNormals=$.morphNormals,re.morphColors=$.morphColors,re.morphTargetsCount=$.morphTargetsCount,re.numClippingPlanes=$.numClippingPlanes,re.numIntersection=$.numClipIntersection,re.vertexAlphas=$.vertexAlphas,re.vertexTangents=$.vertexTangents,re.toneMapping=$.toneMapping}function $o(P,$,re,ie,M){$.isScene!==!0&&($=tt),Mt.resetTextureUnits();let Re=$.fog,$e=ie.isMeshStandardMaterial||ie.isMeshLambertMaterial||ie.isMeshPhongMaterial?$.environment:null,Be=te===null?N.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:Xt.workingColorSpace,We=ie.isMeshStandardMaterial||ie.isMeshLambertMaterial&&!ie.envMap||ie.isMeshPhongMaterial&&!ie.envMap,dt=k.get(ie.envMap||$e,We),it=ie.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,zt=!!re.attributes.tangent&&(!!ie.normalMap||ie.anisotropy>0),st=!!re.morphAttributes.position,It=!!re.morphAttributes.normal,cn=!!re.morphAttributes.color,Qt=as;ie.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(Qt=N.toneMapping);let Zt=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,Sn=Zt!==void 0?Zt.length:0,Ze=gt.get(ie),kn=b.state.lights;if(we===!0&&(qe===!0||P!==ne)){let sn=P===ne&&ie.id===Q;ue.setState(ie,P,sn)}let Yt=!1,Ji=!1;ie.version===Ze.__version?Ze.needsLights&&Ze.lightsStateVersion!==kn.state.version||M.isBatchedMesh&&Ze.batching===!1||!M.isBatchedMesh&&Ze.batching===!0||M.isBatchedMesh&&Ze.batchingColor===!0&&M._colorsTexture===null||M.isBatchedMesh&&Ze.batchingColor===!1&&M._colorsTexture!==null||M.isInstancedMesh&&Ze.instancing===!1||!M.isInstancedMesh&&Ze.instancing===!0||M.isSkinnedMesh&&Ze.skinning===!1||!M.isSkinnedMesh&&Ze.skinning===!0||M.isInstancedMesh&&Ze.instancingColor===!0&&M.instanceColor===null||M.isInstancedMesh&&Ze.instancingColor===!1&&M.instanceColor!==null||M.isInstancedMesh&&Ze.instancingMorph===!0&&M.morphTexture===null||M.isInstancedMesh&&Ze.instancingMorph===!1&&M.morphTexture!==null||Ze.envMap!==dt||ie.fog===!0&&Ze.fog!==Re||Ze.numClippingPlanes!==void 0&&(Ze.numClippingPlanes!==ue.numPlanes||Ze.numIntersection!==ue.numIntersection)||Ze.vertexAlphas!==it||Ze.vertexTangents!==zt||Ze.morphTargets!==st||Ze.morphNormals!==It||Ze.morphColors!==cn||Ze.morphTargetsCount!==Sn||Ze.numLightProbeGrids!==Ei(b.state.lightProbeGridArray)?Yt=!0:(Ze.outputColorSpace!==Be||Ze.toneMapping!==Qt)&&(Ji=!0):(Yt=!0,Ze.__version=ie.version);let Tn=Ze.currentProgram;(Yt===!0||Ji===!0)&&(Tn=Ji===!0?Zo(ie,$,M,Be,Qt):un(ie,$,M),U&&ie.isNodeMaterial&&U.onUpdateProgram(ie,Tn,Ze));let qr=!1,ji=!1,Ki=!1,Wt=Tn.getUniforms(),An=Ze.uniforms;if(Ae.useProgram(Tn.program)&&(qr=!0,ji=!0,Ki=!0),ie.id!==Q&&(Q=ie.id,ji=!0),qr||ne!==P){Ae.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),Wt.setValue(j,"projectionMatrix",P.projectionMatrix),Wt.setValue(j,"viewMatrix",P.matrixWorldInverse);let bn=Wt.map.cameraPosition;bn!==void 0&&bn.setValue(j,Ge.setFromMatrixPosition(P.matrixWorld)),Et.logarithmicDepthBuffer&&Wt.setValue(j,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(ie.isMeshPhongMaterial||ie.isMeshToonMaterial||ie.isMeshLambertMaterial||ie.isMeshBasicMaterial||ie.isMeshStandardMaterial||ie.isShaderMaterial)&&Wt.setValue(j,"isOrthographic",P.isOrthographicCamera===!0),ne!==P&&(ne=P,ji=!0,Ki=!0)}if(Ze.needsLights&&(kn.state.sunShadowMap.length>0&&Wt.setValue(j,"sunShadowMap",kn.state.sunShadowMap,Mt),kn.state.directionalShadowMap.length>0&&Wt.setValue(j,"directionalShadowMap",kn.state.directionalShadowMap,Mt),kn.state.spotShadowMap.length>0&&Wt.setValue(j,"spotShadowMap",kn.state.spotShadowMap,Mt),kn.state.pointShadowMap.length>0&&Wt.setValue(j,"pointShadowMap",kn.state.pointShadowMap,Mt)),M.isSkinnedMesh){Wt.setOptional(j,M,"bindMatrix"),Wt.setOptional(j,M,"bindMatrixInverse");let sn=M.skeleton;sn&&(sn.boneTexture===null&&sn.computeBoneTexture(),Wt.setValue(j,"boneTexture",sn.boneTexture,Mt))}M.isBatchedMesh&&(Wt.setOptional(j,M,"batchingTexture"),Wt.setValue(j,"batchingTexture",M._matricesTexture,Mt),Wt.setOptional(j,M,"batchingIdTexture"),Wt.setValue(j,"batchingIdTexture",M._indirectTexture,Mt),Wt.setOptional(j,M,"batchingColorTexture"),M._colorsTexture!==null&&Wt.setValue(j,"batchingColorTexture",M._colorsTexture,Mt));let ui=re.morphAttributes;if((ui.position!==void 0||ui.normal!==void 0||ui.color!==void 0)&&q.update(M,re,Tn),(ji||Ze.receiveShadow!==M.receiveShadow)&&(Ze.receiveShadow=M.receiveShadow,Wt.setValue(j,"receiveShadow",M.receiveShadow)),(ie.isMeshStandardMaterial||ie.isMeshLambertMaterial||ie.isMeshPhongMaterial)&&ie.envMap===null&&$.environment!==null&&(An.envMapIntensity.value=$.environmentIntensity),An.dfgLUT!==void 0&&(An.dfgLUT.value=v2()),ji){if(Wt.setValue(j,"toneMappingExposure",N.toneMappingExposure),Ze.needsLights&&Jo(An,Ki),Re&&ie.fog===!0&&Oe.refreshFogUniforms(An,Re),Oe.refreshMaterialUniforms(An,ie,Ie,ot,b.state.transmissionRenderTarget[P.id]),Ze.needsLights&&Ze.numLightProbeGrids>0){let sn=C,bn=0;for(let Ti of b.state.lightProbeGridArray)Ti.texture!==null&&(sn.textures[bn]=Ti.texture,sn.min[bn]=Ti.boundingBox.min,sn.max[bn]=Ti.boundingBox.max,sn.resolution[bn]=Ti.resolution,sn.intensity[bn]=Ti.intensity,bn++);for(let Ti in sn)sn[Ti].length=bn;An.probesSH.value=sn.textures,An.probesMin.value=sn.min,An.probesMax.value=sn.max,An.probesResolution.value=sn.resolution,An.probesIntensity.value=sn.intensity}ko.upload(j,$i(Ze),An,Mt)}if(ie.isShaderMaterial&&ie.uniformsNeedUpdate===!0&&(ko.upload(j,$i(Ze),An,Mt),ie.uniformsNeedUpdate=!1),ie.isSpriteMaterial&&Wt.setValue(j,"center",M.center),Wt.setValue(j,"modelViewMatrix",M.modelViewMatrix),Wt.setValue(j,"normalMatrix",M.normalMatrix),Wt.setValue(j,"modelMatrix",M.matrixWorld),ie.uniformsGroups!==void 0){let sn=ie.uniformsGroups;for(let bn=0,Ti=sn.length;bn<Ti;bn++){let pl=sn[bn];Ve.update(pl,Tn),Ve.bind(pl,Tn)}}return Tn}function Jo(P,$){P.ambientLightColor.needsUpdate=$,P.sunLights.needsUpdate=$,P.sunLightShadows.needsUpdate=$,P.directionalLights.needsUpdate=$,P.directionalLightShadows.needsUpdate=$,P.pointLights.needsUpdate=$,P.pointLightShadows.needsUpdate=$,P.spotLights.needsUpdate=$,P.spotLightShadows.needsUpdate=$,P.rectAreaLights.needsUpdate=$,P.hemisphereLights.needsUpdate=$}function jo(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return te},this.setRenderTargetTextures=function(P,$,re){let ie=gt.get(P);ie.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,ie.__autoAllocateDepthBuffer===!1&&(ie.__useRenderToTexture=!1),gt.get(P.texture).__webglTexture=$,gt.get(P.depthTexture).__webglTexture=ie.__autoAllocateDepthBuffer?void 0:re,ie.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,$){let re=gt.get(P);re.__webglFramebuffer=$,re.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(P,$=0,re=0){te=P,Y=$,X=re;let ie=null,M=!1,Re=!1;if(P){let Be=gt.get(P);if(Be.__useDefaultFramebuffer!==void 0){Ae.bindFramebuffer(j.FRAMEBUFFER,Be.__webglFramebuffer),be.copy(P.viewport),Ue.copy(P.scissor),ce=P.scissorTest,Ae.viewport(be),Ae.scissor(Ue),Ae.setScissorTest(ce),Q=-1;return}else if(Be.__webglFramebuffer===void 0)Mt.setupRenderTarget(P);else if(Be.__hasExternalTextures)Mt.rebindTextures(P,gt.get(P.texture).__webglTexture,gt.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let it=P.depthTexture;if(Be.__boundDepthTexture!==it){if(it!==null&&gt.has(it)&&(P.width!==it.image.width||P.height!==it.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Mt.setupDepthRenderbuffer(P)}}let We=P.texture;(We.isData3DTexture||We.isDataArrayTexture||We.isCompressedArrayTexture)&&(Re=!0);let dt=gt.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(dt[$])?ie=dt[$][re]:ie=dt[$],M=!0):P.samples>0&&Mt.useMultisampledRTT(P)===!1?ie=gt.get(P).__webglMultisampledFramebuffer:Array.isArray(dt)?ie=dt[re]:ie=dt,be.copy(P.viewport),Ue.copy(P.scissor),ce=P.scissorTest}else be.copy(ft).multiplyScalar(Ie).round(),Ue.copy(wt).multiplyScalar(Ie).round(),ce=At;if(re!==0&&(ie=F),Ae.bindFramebuffer(j.FRAMEBUFFER,ie)&&Ae.drawBuffers(P,ie),Ae.viewport(be),Ae.scissor(Ue),Ae.setScissorTest(ce),M){let Be=gt.get(P.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_CUBE_MAP_POSITIVE_X+$,Be.__webglTexture,re)}else if(Re){let Be=$;for(let We=0;We<P.textures.length;We++){let dt=gt.get(P.textures[We]);j.framebufferTextureLayer(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0+We,dt.__webglTexture,re,Be)}}else if(P!==null&&re!==0){let Be=gt.get(P.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,Be.__webglTexture,re)}Q=-1};function Ni(P){let $=gt.get(P);return($.__readFormat!==P.format||$.__readType!==P.type)&&($.__readFormat=P.format,$.__readType=P.type,$.__formatReadable=Et.textureFormatReadable(P.format),$.__typeReadable=Et.textureTypeReadable(P.type)),$}this.readRenderTargetPixels=function(P,$,re,ie,M,Re,$e,Be=0){if(!(P&&P.isWebGLRenderTarget)){vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let We=gt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&$e!==void 0&&(We=We[$e]),Array.isArray(We)&&(We=We[0]),We){let dt=Ae.getBoundFramebuffer(j.READ_FRAMEBUFFER);Ae.bindFramebuffer(j.READ_FRAMEBUFFER,We);try{let it=P.textures[Be],zt=it.format,st=it.type;P.textures.length>1&&j.readBuffer(j.COLOR_ATTACHMENT0+Be);let It=Ni(it);if(It.__formatReadable===!1){vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(It.__typeReadable===!1){vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=P.width-ie&&re>=0&&re<=P.height-M&&j.readPixels($,re,ie,M,Ee.convert(zt),Ee.convert(st),Re)}finally{Ae.bindFramebuffer(j.READ_FRAMEBUFFER,dt)}}},this.readRenderTargetPixelsAsync=async function(P,$,re,ie,M,Re,$e,Be=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let We=gt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&$e!==void 0&&(We=We[$e]),Array.isArray(We)&&(We=We[0]),We)if($>=0&&$<=P.width-ie&&re>=0&&re<=P.height-M){let dt=Ae.getBoundFramebuffer(j.READ_FRAMEBUFFER);Ae.bindFramebuffer(j.READ_FRAMEBUFFER,We);let it=P.textures[Be],zt=it.format,st=it.type;P.textures.length>1&&j.readBuffer(j.COLOR_ATTACHMENT0+Be);let It=Ni(it);if(It.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(It.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let cn=j.createBuffer();j.bindBuffer(j.PIXEL_PACK_BUFFER,cn),j.bufferData(j.PIXEL_PACK_BUFFER,Re.byteLength,j.STREAM_READ),j.readPixels($,re,ie,M,Ee.convert(zt),Ee.convert(st),0),j.bindBuffer(j.PIXEL_PACK_BUFFER,null),Ae.bindFramebuffer(j.READ_FRAMEBUFFER,dt);let Qt=j.fenceSync(j.SYNC_GPU_COMMANDS_COMPLETE,0);return j.flush(),await $0(j,Qt,4),j.bindBuffer(j.PIXEL_PACK_BUFFER,cn),j.getBufferSubData(j.PIXEL_PACK_BUFFER,0,Re),j.bindBuffer(j.PIXEL_PACK_BUFFER,null),j.deleteBuffer(cn),j.deleteSync(Qt),Re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,$=null,re=0){let ie=Math.pow(2,-re),M=Math.floor(P.image.width*ie),Re=Math.floor(P.image.height*ie),$e=$!==null?$.x:0,Be=$!==null?$.y:0;Mt.setTexture2D(P,0),Ae.activeTexture(j.TEXTURE0),j.copyTexSubImage2D(j.TEXTURE_2D,re,0,0,$e,Be,M,Re),Ae.unbindTexture()},this.copyTextureToTexture=function(P,$,re=null,ie=null,M=0,Re=0){let $e,Be,We,dt,it,zt,st,It,cn,Qt=P.isCompressedTexture?P.mipmaps[Re]:P.image;if(re!==null)$e=re.max.x-re.min.x,Be=re.max.y-re.min.y,We=re.isBox3?re.max.z-re.min.z:1,dt=re.min.x,it=re.min.y,zt=re.isBox3?re.min.z:0;else{let Wt=Math.pow(2,-M);$e=Math.floor(P.width*Wt),Be=Math.floor(P.height*Wt),P.isDataArrayTexture?We=Qt.depth:P.isData3DTexture?We=Math.floor(Qt.depth*Wt):We=1,dt=0,it=0,zt=0}ie!==null?(st=ie.x,It=ie.y,cn=ie.z):(st=0,It=0,cn=0);let Zt=Ee.convert($.format),Sn=Ee.convert($.type),Ze;$.isData3DTexture?(Mt.setTexture3D($,0),Ze=j.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(Mt.setTexture2DArray($,0),Ze=j.TEXTURE_2D_ARRAY):(Mt.setTexture2D($,0),Ze=j.TEXTURE_2D),Ae.activeTexture(j.TEXTURE0),Ae.pixelStorei(j.UNPACK_FLIP_Y_WEBGL,$.flipY),Ae.pixelStorei(j.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),Ae.pixelStorei(j.UNPACK_ALIGNMENT,$.unpackAlignment);let kn=Ae.getParameter(j.UNPACK_ROW_LENGTH),Yt=Ae.getParameter(j.UNPACK_IMAGE_HEIGHT),Ji=Ae.getParameter(j.UNPACK_SKIP_PIXELS),Tn=Ae.getParameter(j.UNPACK_SKIP_ROWS),qr=Ae.getParameter(j.UNPACK_SKIP_IMAGES);Ae.pixelStorei(j.UNPACK_ROW_LENGTH,Qt.width),Ae.pixelStorei(j.UNPACK_IMAGE_HEIGHT,Qt.height),Ae.pixelStorei(j.UNPACK_SKIP_PIXELS,dt),Ae.pixelStorei(j.UNPACK_SKIP_ROWS,it),Ae.pixelStorei(j.UNPACK_SKIP_IMAGES,zt);let ji=P.isDataArrayTexture||P.isData3DTexture,Ki=$.isDataArrayTexture||$.isData3DTexture;if(P.isDepthTexture){let Wt=gt.get(P),An=gt.get($),ui=gt.get(Wt.__renderTarget),sn=gt.get(An.__renderTarget);Ae.bindFramebuffer(j.READ_FRAMEBUFFER,ui.__webglFramebuffer),Ae.bindFramebuffer(j.DRAW_FRAMEBUFFER,sn.__webglFramebuffer);for(let bn=0;bn<We;bn++)ji&&(j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,gt.get(P).__webglTexture,M,zt+bn),j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,gt.get($).__webglTexture,Re,cn+bn)),j.blitFramebuffer(dt,it,dt+$e,it+Be,st,It,st+$e,It+Be,j.DEPTH_BUFFER_BIT,j.NEAREST);Ae.bindFramebuffer(j.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else if(M!==0||P.isRenderTargetTexture||gt.has(P)){let Wt=gt.get(P),An=gt.get($);Ae.bindFramebuffer(j.READ_FRAMEBUFFER,H),Ae.bindFramebuffer(j.DRAW_FRAMEBUFFER,W);for(let ui=0;ui<We;ui++)ji?j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,Wt.__webglTexture,M,zt+ui):j.framebufferTexture2D(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,Wt.__webglTexture,M),Ki?j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,An.__webglTexture,Re,cn+ui):j.framebufferTexture2D(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,An.__webglTexture,Re),M!==0?j.blitFramebuffer(dt,it,dt+$e,it+Be,st,It,st+$e,It+Be,j.COLOR_BUFFER_BIT,j.NEAREST):Ki?j.copyTexSubImage3D(Ze,Re,st,It,cn+ui,dt,it,$e,Be):j.copyTexSubImage2D(Ze,Re,st,It,dt,it,$e,Be);Ae.bindFramebuffer(j.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else Ki?P.isDataTexture||P.isData3DTexture?j.texSubImage3D(Ze,Re,st,It,cn,$e,Be,We,Zt,Sn,Qt.data):$.isCompressedArrayTexture?j.compressedTexSubImage3D(Ze,Re,st,It,cn,Qt.width,Qt.height,We,Zt,Qt.data):j.texSubImage3D(Ze,Re,st,It,cn,$e,Be,We,Zt,Sn,Qt):P.isDataTexture?j.texSubImage2D(j.TEXTURE_2D,Re,st,It,$e,Be,Zt,Sn,Qt.data):P.isCompressedTexture?j.compressedTexSubImage2D(j.TEXTURE_2D,Re,st,It,Qt.width,Qt.height,Zt,Qt.data):j.texSubImage2D(j.TEXTURE_2D,Re,st,It,$e,Be,Zt,Sn,Qt);Ae.pixelStorei(j.UNPACK_ROW_LENGTH,kn),Ae.pixelStorei(j.UNPACK_IMAGE_HEIGHT,Yt),Ae.pixelStorei(j.UNPACK_SKIP_PIXELS,Ji),Ae.pixelStorei(j.UNPACK_SKIP_ROWS,Tn),Ae.pixelStorei(j.UNPACK_SKIP_IMAGES,qr),Re===0&&$.generateMipmaps===!0&&$.mipmapsAutoUpdate===!0&&j.generateMipmap(Ze),Ae.unbindTexture()},this.initRenderTarget=function(P){gt.get(P).__webglFramebuffer===void 0&&Mt.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?Mt.setTextureCube(P,0):P.isData3DTexture?Mt.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?Mt.setTexture2DArray(P,0):Mt.setTexture2D(P,0),Ae.unbindTexture()},this.resetState=function(){Y=0,X=0,te=null,Ae.reset(),He.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Xt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Xt._getUnpackColorSpace()}};function nl(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Mn;l.morphTargetsRelative=a;let h=0;for(let f=0;f<i.length;++f){let u=i[f],p=0,x=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in u.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(u.attributes[m]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in u.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[m].length!==i[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;o[m]===void 0&&(o[m]=[]),o[m].push(u.morphAttributes[m]),x++}if(x!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=u.index.count;else if(u.attributes.position!==void 0)m=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;l.addGroup(h,m,f),h+=m}}if(t){let f=0,u=[];for(let p=0;p<i.length;++p){let x=i[p].index;for(let m=0;m<x.count;++m)u.push(x.getX(m)+f);f+=i[p].attributes.position.count}l.setIndex(u)}for(let f in r){let u=zp(r[f]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;l.setAttribute(f,u)}for(let f in o){let u=o[f][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[f]=[];for(let p=0;p<u;++p){let x=[];for(let T=0;T<o[f].length;++T)x.push(o[f][T][p]);let m=zp(x);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;l.morphAttributes[f].push(m)}}}return l}function zp(i){let e,t,n,s=-1,r=0;for(let h=0;h<i.length;++h){let f=i[h];if(e===void 0&&(e=f.array.constructor),e!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=f.itemSize),t!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=f.normalized),n!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=f.isInterleavedBufferAttribute?ti:f.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=f.count*t}let o=new e(r),a=new In(o,t,n),l=0;for(let h=0;h<i.length;++h){let f=i[h];if(f.isInterleavedBufferAttribute){let u=l/t;for(let p=0,x=f.count;p<x;p++)for(let m=0;m<t;m++){let T=f.getComponent(p,m);a.setComponent(p+u,m,T)}}else o.set(f.array,l);l+=f.count*t}return s!==void 0&&(a.gpuType=s),a}var M2=new Float64Array(1),Xb=new Int32Array(M2.buffer);var de={white:16775920,belly:16773078,yellow:16766556,red:15747390,beak:16754726,leg:16091692,ink:2827312,black:4537170,shell:16773596,wood:12154431,gold:16762170,coat:16767078,feather:15974468,hair:4928812,blue:5223656,green:8177242},bt=(i,e,t,n=0)=>{let s=Math.sin(i*127.1+e*311.7+t*74.7+n*19.3)*43758.5453;return s-Math.floor(s)};function S2(i,e={}){return new wn({color:i,roughness:.72,metalness:0,flatShading:!0,vertexColors:!0,...e})}function Xe(i,e,{jitter:t=.03,tint:n=.05,extra:s}={}){let r=i.index?i.toNonIndexed():i,o=r.attributes.position,a=new Float32Array(o.count*3);for(let h=0;h<o.count;h++){let[f,u,p]=[o.getX(h),o.getY(h),o.getZ(h)].map(x=>Math.round(x*1e3)/1e3);o.setXYZ(h,f+(bt(f,u,p,1)-.5)*t,u+(bt(f,u,p,2)-.5)*t,p+(bt(f,u,p,3)-.5)*t)}for(let h=0;h<o.count;h+=3){let f=1-bt(o.getX(h),o.getY(h+1),o.getZ(h+2),4)*n;for(let u=0;u<9;u++)a[h*3+u]=f}r.setAttribute("color",new In(a,3)),r.computeVertexNormals();let l=new Pt(r,S2(e,s));return l.castShadow=l.receiveShadow=!0,l}var I=(i,e,t,n,s=0,r=0,o=0)=>(i.position.set(e,t,n),i.rotation.set(s,r,o),i),_e=(i,e,t,n,s={})=>Xe(new gn(1,s.detail??2).scale(i,e,t),n,s),Hr=(i,e,t=11,n={})=>Xe(new xi(i.map(([s,r])=>new Se(s,r)),t),e,n),fn=(i,e,t,n,s)=>Xe(new js(i,e,t),n,s),Le=(i,e,t,n,s)=>Xe(new ri(i,e,t),n,{jitter:.01,...s}),Rt=(i,e,t,n,s=6)=>{let[r,o]=[new J(...i),new J(...e)],a=Xe(new lt(t,t,r.distanceTo(o),s),n,{jitter:0});return a.position.copy(r).lerp(o,.5),a.quaternion.setFromUnitVectors(new J(0,1,0),o.sub(r).normalize()),a};function rn(i,e,t=.18){return new Pt(new yi(i,24,16),new wn({color:e,roughness:t}))}function li(i,e,t){i.updateMatrixWorld(!0);let n=new Lr(new J(e,t,9),new J(0,0,-1)).intersectObject(i,!0)[0];return n?n.point.z:0}var Ls=null,Ff=(i=0)=>Ls?.act==="walk"?Math.sin((Ls.t+i)*Math.PI*2):0;function kh(i=1){let e=new Ot;return e.add(I(_e(.13,.17,.09,de.red,{detail:1}),0,.03,.15),I(_e(.15,.22,.1,de.red,{detail:1}),0,.09,0),I(_e(.12,.16,.09,de.red,{detail:1}),0,.02,-.16)),e.scale.setScalar(i),e}function Br(i,e,t,{gap:n=.24,eye:s=.075,s:r=1,lens:o=0,wattle:a=!0}={}){for(let u of[-n,n]){let p=li(e,u,t),x=I(new Ot,u,t,p);if(x.userData={part:"eye"},o){let m=rn(o,16777215,.35);m.scale.z=.5,x.add(m,I(rn(o*.62,de.ink),u*-.06,0,o*.24),I(rn(o*.2,16777215),u*-.06-o*.2,o*.24,o*.8))}else{let m=rn(s,de.ink);m.scale.set(.9,1.15,.6),x.add(m,I(rn(s*.3,16777215),-s*.25,s*.45,s*.5))}i.add(x),i.add(I(_e(.09*r,.05*r,.03,16757665,{detail:1}),u*1.45,t-.17*r,li(e,u*1.45,t-.17*r)))}let l=t-.13*r,h=li(e,0,l),f=fn(.13*r,.3*r,4,de.beak,{jitter:0});f.scale.y=1,f.scale.x=1.15,i.add(I(f,0,l,h+.09*r,Math.PI/2,0,0)),a&&i.add(I(_e(.065*r,.12*r,.05*r,de.red,{detail:1}),0,l-.17*r,h+.05*r))}function En(i,e,t=0){let n=new Ot,s=-e;n.add(Rt([0,0,0],[0,s+.06,0],.045,de.leg));for(let o of[-.6,0,.6])n.add(Rt([0,s+.05,0],[Math.sin(o)*.24,s+.035,Math.cos(o)*.24],.04,de.leg,5));n.add(Rt([0,s+.05,0],[0,s+.035,-.13],.035,de.leg,5));let r=i<0?0:.5;return n.userData={part:"leg",side:i<0?-1:1,top:e},I(n,i,e+Math.max(0,Ff(r+.25))*.13,t,-Ff(r)*.75)}function Di(i,e,t,n,{s=1,lift:r=0,color:o=de.feather}={}){let a=new Ot;return[[0,0,.34],[-.13,-.1,.27],[-.24,-.17,.2]].forEach(([l,h,f],u)=>{a.add(I(_e(.09,f,.16,o,{detail:1}),.02*u,h-.12,l,.35+u*.12,0,0))}),a.scale.setScalar(s),a.userData={part:"wing",side:i},I(a,i*e,t,n,0,0,i*(.28+r*2.1+Math.abs(Ff())*.35+(Ls?.act==="happy"?.5+Ls.t*.7:0)))}function sr(i,e,t,n=de.black,s=1){let r=new Ot;return[-.75,-.38,0,.38,.75].forEach((o,a)=>{let l=_e(.1,.42-Math.abs(o)*.12,.055,n,{detail:1});l.position.set(Math.sin(o)*.3,Math.cos(o)*.3,-.02*Math.abs(a-2)),l.rotation.z=-o,r.add(l)}),r.scale.setScalar(s),r.userData={part:"tail"},I(r,i,e,t,-.75,0,0)}var rr="",Ho=i=>{rr=Vp[i]?i:""},Vp={none:()=>new Ot,party(){let i=new Ot;for(let e=0;e<5;e++){let t=n=>.42*(1-n);i.add(I(Xe(new lt(t((e+1)/5)+.001,t(e/5),.19,9),e%2?de.gold:de.blue,{jitter:0}),0,.19*(e+.5),0))}return i.add(I(_e(.12,.12,.12,de.red,{detail:1}),0,.98,0)),i},santa(){let i=new Ot;return i.add(I(Xe(new Hn(.43,.12,6,12),16777215,{jitter:.03}),0,0,0,Math.PI/2),or([[.43,0],[.4,.22],[.3,.45],[.2,.58],[0,.62]],de.red,.02,10)),i.add(Xn([.08,.52,0],[.5,.48,.05],.2,.13,de.red),Xn([.48,.5,.05],[.72,.16,.1],.14,.07,de.red),I(_e(.15,.15,.15,16777215,{detail:1}),.74,.06,.1)),i},wealth(){let i=new Ot,e={jitter:0,extra:{metalness:.3,roughness:.35}};i.add(or([[.44,-.04],[.46,.24],[.4,.3]],de.red,0,12),or([[.36,.24],[.37,.5],[.28,.62],[0,.66]],13185068,0,12));for(let[t,n]of[[.455,0],[.45,.26]])i.add(I(Xe(new Hn(t,.045,6,14),de.gold,e),0,n,0,Math.PI/2));i.add(I(_e(.2,.09,.08,de.gold,e),0,.12,.46),I(_e(.09,.1,.08,16767336,e),0,.19,.46),I(_e(.075,.075,.06,de.red,{detail:1}),0,.42,.37));for(let t of[-1,1])i.add(Rt([t*.4,.2,-.08],[t*.68,.24,-.08],.035,de.gold),I(_e(.3,.13,.04,de.gold,e),t*.86,.27,-.08,0,0,t*.12),I(_e(.23,.085,.05,de.red,{jitter:0}),t*.86,.27,-.07,0,0,t*.12));return i}};function us(i,e,t,n,s,r,o=0){if(!rr)return I(kh(i),e,t,n,o);let a=Vp[rr]();return a.scale.setScalar(r),I(a,e,s,n,o-.06)}function Wp(){let i=new Ot;for(let e=0;e<14;e++){let t=e/14*Math.PI*2,n=Math.PI/7,s=Xe(new lt(.84,.6,1.08,1,1,!0,t,n),e%2?de.red:16777215,{jitter:0,extra:{side:Kt}});i.add(I(s,0,.56,0))}return i.add(I(Xe(new Hn(.85,.065,6,14),de.red,{jitter:0}),0,1.1,0,Math.PI/2,0,Math.PI/14)),i.add(I(Xe(new lt(.33,.33,.05,12),de.gold,{jitter:0}),0,.57,.77,Math.PI/2-.2),I(ar(.21,de.red),0,.575,.8,-.2)),i}function Bp(i,e,t,n=1){let s=li(e,.2*n,t)+.06*n;for(let r of[-.22*n,.22*n]){let o=Xe(new lt(.2*n,.17*n,.07*n,7),de.ink,{jitter:0,extra:{roughness:.15}});i.add(I(o,r,t,s,Math.PI/2,0,0)),i.add(I(Le(.1*n,.025*n,.01,10475775),r-.03*n,t+.07*n,s+.04*n,0,0,.6)),i.add(Rt([Math.sign(r)*.4*n,t+.05*n,s-.02],[Math.sign(r)*.53*n,t+.06*n,e.position.z],.025*n,de.ink))}i.add(I(Le(.16*n,.05*n,.05*n,de.ink),0,t+.05*n,s))}function Hp(i,e,t,n,s){let r=new Ot;return e.position.set(-t,-n,-s),r.add(e),r.userData={part:i},I(r,t,n,s)}var Go={egg(){let i=new Ot,e=new Ot,t=I(_e(.56,.68,.54,de.yellow),0,.86,0);if(e.add(t),rr)e.add(us(.72,0,1.53,0,1.31,.98));else{let o=new xi([[.6,1.24],[.61,1.36],[.5,1.6],[.3,1.78],[0,1.86]].map(([l,h])=>new Se(l,h)),14),a=o.attributes.position;for(let l=0;l<a.count;l++)a.getY(l)<1.3&&a.setY(l,1.27+(Math.floor(l/5)%2?.1:-.1));e.add(I(Xe(o,de.shell,{jitter:.015,extra:{side:Kt}}),.03,.05,-.05,-.12,0,-.07))}let n=[[0,.02],[.36,.06],[.6,.26],[.71,.52],[.7,.78]],s=new xi(n.map(([o,a])=>new Se(o,a)),14),r=s.attributes.position;for(let o=0;o<r.count;o++)r.getY(o)>.7&&r.setY(o,.74+(Math.floor(o/n.length)%2?.17:-.09));return i.add(Xe(s,de.shell,{jitter:.015,extra:{side:Kt}})),Br(e,t,1.08,{gap:.21,lens:.155,s:.82,wattle:!1}),[[.24,.74],[.3,.6],[.2,.48],[.27,.34]].reduce((o,a)=>{let l=([h,f])=>[h,f,li(i,h,f)+.004];return i.add(Rt(l(o),l(a),.013,12163704,4)),a}),i.add(Hp("sit",e,0,.5,0)),i.userData.seated=!0,i},chick(){let i=new Ot,e=new Ot,t=I(_e(.45,.42,.42,16768870),0,1.36,.08);if(e.add(t),rr)e.add(us(.62,0,1.76,.08,1.6,.88));else for(let n of[-.55,-.05,.45])e.add(Rt([n*.08,1.74,.06],[n*.2,1.93,.04],.02,de.hair,4),Rt([n*.2,1.93,.04],[n*.48,2.05,.08],.015,de.hair,4));return Bp(e,t,1.42,.84),e.add(I(fn(.1,.22,4,de.beak,{jitter:0}),0,1.25,li(t,0,1.25)+.07,Math.PI/2)),i.add(I(_e(.5,.46,.5,de.yellow),0,.78,0),Hp("neck",e,0,1.05,.05)),i.add(Di(-1,.47,.92,0,{s:.62,color:16172087,lift:.12}),Di(1,.47,.92,0,{s:.62,color:16172087,lift:.12})),i.add(sr(0,.92,-.4,16172087,.34),En(-.17,.42),En(.17,.42)),i.userData.waddle=.17,i},noodle(){let i=new Ot,e=I(_e(.46,.42,.42,de.yellow),0,1.75,0);return i.add(e,or([[.15,0],[.11,.25],[.11,.5],[.16,.72]],de.yellow,.86,8)),i.add(I(_e(.48,.34,.44,de.yellow),0,.72,0),us(.72,0,2.17,0,1.97,.93)),i.add(Di(-1,.46,.86,0,{s:.68,color:de.yellow,lift:.18}),Di(1,.46,.86,0,{s:.68,color:de.yellow,lift:.18}),En(-.18,.5),En(.18,.5)),Br(i,e,1.8,{gap:.17,eye:.065,s:.85}),i.add(sr(0,.84,-.36,de.yellow,.42)),i},cool(){let i=new Ot,e=or([[0,0],[.36,.02],[.6,.2],[.64,.45],[.55,.72],[.49,.95],[.5,1.18],[.43,1.42],[.24,1.58],[0,1.62]],de.coat,.48,12);if(i.add(e,sr(0,.95,-.5,de.feather,.45),En(-.22,.52),En(.22,.52)),rr)i.add(us(1,0,2.1,0,1.92,1));else for(let[t,n,s,r]of[[0,.3,.5,.35],[0,.12,.72,.12],[.02,-.08,.78,-.12],[0,-.28,.6,-.45],[-.17,.2,.42,.2],[.17,.2,.46,.2],[-.2,0,.5,0],[.2,0,.56,0],[-.17,-.2,.46,-.3],[.18,-.2,.46,-.3],[-.32,.06,.28,.1],[.32,.06,.3,.1]])i.add(I(fn(.17,s,4,de.hair,{jitter:.03,tint:.16}),t*1.12+.03,2-Math.abs(t)*.45-Math.abs(n)*.3+s*.36,n,r,.5,-t*1.5-.12));Bp(i,e,1.66,.98),i.add(I(fn(.12,.26,4,de.beak,{jitter:0}),0,1.44,li(e,0,1.44)+.08,Math.PI/2));for(let t of[-1,1]){let n=new Ot,s=(r,o,a,l)=>{let h=Xn(r,o,a,a*.75,l);return h.scale.z=.6,h};n.add(s([0,.04,0],[t*.3,-.26,.02],.13,de.feather),I(_e(.13,.13,.1,de.feather,{detail:1}),t*.31,-.27,.02),s([t*.31,-.27,.02],[t*.06,-.46,.2],.12,de.feather));for(let r of[-.05,.03,.1])n.add(Rt([t*.08,-.45,.2],[t*-.03,-.49-r,.27],.035,de.feather,5));n.userData={part:"wing",side:t},i.add(I(n,t*.47,1.3,0))}return i},puff(){let i=new Ot,e=I(_e(.98,.76,.8,de.coat),0,1.13,0);return i.add(e,us(.95,0,1.92,0,1.76,1.15),Di(-1,.93,1.2,0,{s:.95,lift:.12}),Di(1,.93,1.2,0,{s:.95,lift:.12})),i.add(sr(.2,1.5,-.62,de.coat,.8),En(-.3,.5),En(.3,.5)),Br(i,e,1.28,{gap:.36,lens:.23,s:1.15}),i},tall(){let i=new Ot,e=or([[0,0],[.42,.03],[.66,.24],[.68,.5],[.52,.78],[.38,1.05],[.34,1.4],[.34,1.7],[.28,1.95],[.14,2.09],[0,2.12]],de.coat,.44,12);return i.add(e,us(.95,0,2.58,0,2.31,.76),Di(-1,.62,1.12,0),Di(1,.62,1.12,0),sr(.12,1.16,-.52,de.black,1.05),En(-.24,.55),En(.24,.55)),Br(i,e,2.12,{gap:.17,s:.95}),i},runner(){let i=new Ot,e=new Ot,t=I(_e(.56,.52,.86,de.coat),0,1.1,-.1),n=Hr([[.42,0],[.33,.35],[.27,.7],[.29,.95],[.25,1.15],[.12,1.28],[0,1.3]],de.coat,10);I(n,0,1.18,.38,.38),e.add(t,n,us(.95,0,2.42,.86,2.3,.68,.3),Di(-1,.52,1.36,.05,{s:1.1,lift:.3}),Di(1,.52,1.36,.05,{s:1.1,lift:.3}),sr(0,1.35,-.84,de.black,1.1));for(let s of[-.24,.24]){let r=rn(.15,16777215,.35);e.add(I(r,s,2.12,.92)),e.add(I(rn(.09,de.ink),s*1.32,2.13,.99),I(rn(.028,16777215),s*1.55,2.17,1.04))}if(e.add(I(fn(.14,.38,4,de.beak,{jitter:0}),0,2.1,1.24,Math.PI/2-.22),I(fn(.11,.27,4,de.beak,{jitter:0}),0,1.89,1.14,Math.PI/2+.38),I(_e(.08,.17,.07,de.red,{detail:1}),0,1.68,1.02)),Ls)e.add(En(-.22,.78,0),En(.22,.78,0));else{e.add(Rt([-.2,.72,.05],[-.2,.42,.32],.05,de.leg),Rt([-.2,.42,.32],[-.2,.07,.2],.045,de.leg));for(let s of[-.5,0,.5])e.add(Rt([-.2,.06,.2],[-.2+Math.sin(s)*.26,.04,.2+Math.cos(s)*.26],.04,de.leg,5));e.add(Rt([.2,.75,-.2],[.2,.5,-.62],.05,de.leg),Rt([.2,.5,-.62],[.2,.62,-1.05],.045,de.leg));for(let s of[-.5,0,.5])e.add(Rt([.2,.62,-1.05],[.2+Math.sin(s)*.3,.62-Math.cos(s)*.3+.08,-1.2],.04,de.leg,5))}return e.rotation.y=Math.PI/2-.12,e.position.x=-.1,i.add(e),i.userData.turn=0,i},flyer(){let i=new Ot,e=new Ot,t=or([[0,0],[.34,.03],[.57,.22],[.6,.5],[.48,.82],[.4,1.1],[.42,1.36],[.35,1.6],[.18,1.74],[0,1.77]],de.coat,.44,12);e.add(t,us(1,0,2.27,0,2.04,.84),sr(0,1,-.5,de.feather,.9),En(-.22,.52),En(.22,.52)),Br(e,t,1.86,{gap:.24,lens:.17,s:.01});let n=li(t,0,1.66);e.add(I(fn(.14,.32,4,de.beak,{jitter:0}),0,1.71,n+.1,Math.PI/2-.25),I(fn(.11,.24,4,de.beak,{jitter:0}),0,1.53,n+.06,Math.PI/2+.45),I(_e(.09,.06,.06,9381410,{detail:1}),0,1.62,n+.03));for(let s of[-.06,.06])e.add(I(_e(.06,.14,.06,de.red,{detail:1}),s,1.36,n+.04));for(let s of[-1,1]){let r=new Ot;r.add(I(_e(.12,.42,.1,de.coat,{detail:1}),0,-.34,0));for(let o=0;o<7;o++){let a=o*.24,l=.46-o*.035;r.add(I(_e(.1,l,.045,o%2?de.feather:de.coat,{detail:1}),s*-Math.sin(a)*l*.75,-.72+o*.1-Math.cos(a)*l*.65,-.02*o,0,0,s*-a))}r.userData={part:"wing",side:s},e.add(I(r,s*.42,1.36,0,0,0,s*(Ls?.2:1.72)))}return Ls||(e.scale.setScalar(.86),e.position.y=.5),i.add(e),Ls&&i.add(...[...e.children].filter(s=>s.userData.part==="leg")),i.userData.turn=-.2,i},big(){let i=Gp(1);return Br(i,i.userData.body,1.62,{gap:.21}),i.add(us(1,0,2.1,0,1.93,.96),sr(-.1,1.05,-.72,de.coat,.95)),i},king(){let i=Gp(1.12);if(Br(i,i.userData.body,1.8,{gap:.23,eye:.085,s:1.1}),rr!=="none"){let e=new xi([[.5,1.5],[.8,1.15],[1.04,.65],[1.22,.1]].map(([t,n])=>new Se(t,n)),14,Math.PI*.3,Math.PI*1.4);i.add(Xe(e,de.red,{jitter:.03,extra:{side:Kt}}));for(let t=0;t<=14;t++){let n=Math.PI*.3+t/14*Math.PI*1.4;i.add(I(_e(.15,.11,.13,t%3===1?15326667:16777215,{detail:1}),Math.sin(n)*1.22,.12,Math.cos(n)*1.22))}i.add(I(Xe(new Hn(.52,.1,6,12),16777215,{jitter:.03}),0,1.45,0,Math.PI/2))}if(i.userData.turn=-.3,rr)return i.add(us(1,0,2.3,0,2.16,1.06)),i;i.add(I(Xe(new lt(.47,.45,.17,12,1,!0),de.gold,{jitter:0,extra:{side:Kt,metalness:.25,roughness:.4}}),0,2.2,0));for(let e=0;e<9;e++){let t=e/9*Math.PI*2;i.add(I(fn(.17,.62,4,de.black,{jitter:.02}),Math.sin(t)*.4,2.55,Math.cos(t)*.4,Math.cos(t)*.24,0,-Math.sin(t)*.24))}return[de.red,de.blue,de.green,de.blue,de.red].forEach((e,t)=>{let n=(t-2)*.52;i.add(I(_e(.06,.06,.04,e,{detail:1,extra:{roughness:.2}}),Math.sin(n)*.47,2.2,Math.cos(n)*.47))}),i}};function or(i,e,t,n){return I(Hr(i,e,n),0,t,0)}function Xn(i,e,t,n,s){let[r,o]=[new J(...i),new J(...e)],a=Xe(new lt(n,t,r.distanceTo(o),8),s,{jitter:.01});return a.position.copy(r).lerp(o,.5),a.quaternion.setFromUnitVectors(new J(0,1,0),o.sub(r).normalize()),a}function ar(i,e){let t=new Pi;for(let n=0;n<10;n++){let s=n/10*Math.PI*2,r=n%2?i*.45:i;t[n?"lineTo":"moveTo"](Math.sin(s)*r,Math.cos(s)*r)}return Xe(new Wi(t,{depth:.04,bevelEnabled:!1}),e,{jitter:0})}function Gp(i){let e=new Ot,t=or([[0,0],[.5,.03],[.82,.26],[.86,.55],[.68,.88],[.5,1.12],[.46,1.4],[.38,1.62],[.2,1.76],[0,1.79]].map(([n,s])=>[n*i,s*i]),de.coat,.3,13);return e.add(t,Di(-1,.8*i,.98*i,.12,{s:i}),Di(1,.8*i,.98*i,.12,{s:i}),En(-.3*i,.42),En(.3*i,.42)),e.userData.body=t,e}function Xp(){let i=new Ot,e=11039039,t=8344112;for(let n=0;n<7;n++)i.add(I(Le(.1,2.5,.1,n%2?e:12157001),-1.2+n*.4,1.36,.6));for(let n of[.12,2.6])i.add(I(Le(2.75,.2,.2,t),0,n,.62));for(let n of[-1.3,1.3])i.add(I(Le(.18,2.6,.18,t),n,1.36,.62),I(Le(.14,.14,1.2,t),n,2.6,0));return i.add(I(Le(2.7,.1,1.2,e),0,2.72,.05)),i.add(I(Le(.3,.3,.12,de.gold,{extra:{metalness:.4,roughness:.35}}),0,1.3,.72),I(Le(.07,.12,.02,de.ink),0,1.28,.79)),i.userData.turn=0,i}function qp(){let i=new Ot,e=(t,n)=>_e(.5*t,.68*t,.5*t,n,{jitter:.01,extra:n===de.gold?{metalness:.3,roughness:.35}:{}});i.add(I(e(1,de.gold),0,.86,0),I(ar(.2,16774863),0,.92,.5,-.1));for(let t=0;t<90;t++){let n=bt(t,1,2)*Math.PI*2,s=.12+bt(t,5,2)*.42,r=.62+s*.42+(bt(t,2,8)-.5)*.12,o=n+.55+bt(t,3,3)*.35;i.add(Rt([Math.sin(n)*r,s,Math.cos(n)*r],[Math.sin(o)*r,s+(bt(t,7,7)-.5)*.22,Math.cos(o)*r],.045,[14129742,12154431,15251304][t%3],4))}return i.add(I(Hr([[0,.02],[.5,.04],[.72,.25],[.8,.5],[.66,.42],[0,.3]],11101999,12),0,0,0)),i}var Of=i=>{Ls=i};var xn=()=>new Ot,nn=Math.PI,ut=(i=.38,e=.25)=>({jitter:0,tint:.06,extra:{roughness:i,metalness:e}}),zh={side:Kt},qo=i=>(i.userData.keep=!0,i.castShadow=!1,i),Gr=i=>({jitter:0,tint:0,extra:{emissive:i,emissiveIntensity:.55,roughness:.25}}),Xo=(i,e,t,n=ut(),s=14)=>Xe(new xi(i.map(([r,o])=>new Se(r,o)),s,e,nn*2-e*2),t,{...n,extra:{...n.extra,...zh}}),Vo=(i,e,t=ut(),n=14)=>Xo(i,0,e,t,n),b2=(i,e,t,n=ut())=>{let s=Xe(new Hn(i,e,6,16),t,n);return s.rotation.x=nn/2,s},zf=(i,e,t,n=ut())=>{let s=new Pi(i.map(([r,o])=>new Se(r,o)));return Xe(new Wi(s,{depth:e,bevelEnabled:!1}),t,n)},lr={robot(){let i=xn(),e=16184570;i.add(Xo([[.6,1.2],[.62,1.5],[.6,1.74]],.92,e),Vo([[.61,1.74],[.6,1.9],[.5,2.12],[.3,2.26],[0,2.3]],e)),i.add(I(Le(.2,.42,.62,e,ut()),0,2.2,.05),I(Le(.12,.15,.1,3654832,Gr(2067068)),0,2.24,.38));for(let t of[-1,1])i.add(I(zf([[0,0],[.09,.14],[.78,.66],[.2,.02]].map(([n,s])=>[n*t,s]),.05,de.gold,ut(.3,.35)),0,1.93,.56,-.1)),i.add(I(Le(.16,.42,.34,14277608,ut()),t*.62,1.56,.02),I(Le(.06,.24,.2,4026326,ut()),t*.71,1.56,.02)),i.add(I(Le(.18,.13,.12,e,ut()),t*.4,1.27,.48,0,t*.62));return i.add(I(Le(.2,.16,.12,14697786,ut()),0,1.93,.6),I(Le(.3,.15,.14,14697786,ut()),0,1.2,.6)),i},titan(){let i=xn(),e=3888504,t=2767960;i.add(Xo([[.66,1.16],[.68,1.46]],.6,e,ut(),10),Vo([[.67,1.44],[.67,1.86],[.52,2.1],[.26,2.2],[0,2.2]],e,ut(),10));let n=qo(Xe(new lt(.69,.69,.2,14,1,!0,-.85,1.7),16756782,{...Gr(16747008),extra:{emissive:16747008,emissiveIntensity:.7,...zh}}));i.add(I(n,0,1.68,.02)),i.add(I(Le(.24,.5,.5,t,ut()),0,2.12,-.04),I(Le(.9,.09,.16,t,ut()),0,1.86,.6),I(Le(.62,.09,.14,t,ut()),0,1.51,.63));for(let s of[-1,1])i.add(I(Xe(new lt(.2,.2,.2,8),14066234,ut()),s*.72,1.62,0,0,0,nn/2),I(Le(.12,.62,.3,t,ut()),s*.62,2.06,-.16,-.2,0,-s*.18),Rt([s*.62,2.3,-.2],[s*.7,2.62,-.28],.03,14066234));return i},diamond(){let i=xn(),e=5234902,t=3127732,n=10286574,s=.6,r=.3;for(let o=-2;o<2;o++)for(let a=-2;a<2;a++)i.add(I(Le(r,.22,r,[e,n,e,t][(o*3+a*5+40)%4],ut(.2,.1)),(o+.5)*r,2.08,(a+.5)*r));for(let o=0;o<3;o++)for(let a=-2;a<2;a++){let l=(a+.5)*r,h=1.83-o*r,f=u=>[e,t,e,n][(a+o*3+u+40)%4];i.add(I(Le(.12,r,r,f(0),ut(.2,.1)),-s,h,l),I(Le(.12,r,r,f(1),ut(.2,.1)),s,h,l),I(Le(r,r,.12,f(2),ut(.2,.1)),l,h,-s)),(o===0||a===-2||a===1)&&i.add(I(Le(o&&Math.abs(l)>.3?.18:r,r,.12,f(3),ut(.2,.1)),o?Math.sign(l)*.51:l,h,s))}return i},hunter(){let i=xn(),e=15695658;i.add(Xo([[.62,1.18],[.66,1.5],[.64,1.72]],.8,e),Vo([[.65,1.7],[.62,1.92],[.46,2.16],[.22,2.27],[0,2.28]],e));let t=qo(new Pt(new yi(.665,16,8,nn/2-.82,1.64,nn/2-.36,.42),new wn({color:6090890,emissive:2076245,emissiveIntensity:.4,transparent:!0,opacity:.5,roughness:.1,depthWrite:!1,side:Kt})));i.add(I(t,0,1.6,.03));for(let n of[-1,1])i.add(I(Xe(new lt(.19,.23,.18,8),13122094,ut()),n*.68,1.6,0,0,0,nn/2),I(fn(.09,.46,4,16765272,ut()),n*.72,1.98,-.06,-.2,0,-n*.2));return i.add(I(Le(.13,.1,.5,13122094,ut()),0,2.28,0)),i},kaiju(){let i=xn(),e=5008222,t={jitter:.035,tint:.12};i.add(Xo([[.5,1.12],[.6,1.3],[.62,1.62],[.58,1.86]],.85,e,t),Vo([[.6,1.84],[.56,2],[.4,2.2],[0,2.32]],e,t)),i.add(I(_e(.36,.13,.26,6127472,t),0,2,.5,.12));for(let n of[-.27,-.09,.09,.27])i.add(I(fn(.05,.14,4,16777215,{jitter:0}),n,1.86,.66-Math.abs(n)*.35,nn));for(let n of[-1,1])i.add(I(rn(.1,16769658),n*.27,2.16,.42),I(rn(.05,de.ink),n*.28,2.17,.5));return[[2.42,-.16,.24],[2.22,-.48,.3],[1.9,-.66,.34]].forEach(([n,s,r])=>i.add(I(zf([[-r,0],[-r*.5,r*.9],[0,r*.55],[r*.15,r*1.5],[r*.5,r*.6],[r,r*.5],[r*.9,0]],.06,5951999,Gr(1806304)),.03,n-.1,s,0,nn/2,0))),i},afro(){let i=xn();for(let[e,t,n,s]of[[0,2.24,-.08,.5],[-.4,2.12,-.06,.38],[.4,2.12,-.06,.38],[-.5,1.8,-.18,.3],[.5,1.8,-.18,.3],[0,2,-.42,.44],[-.22,2.42,.02,.32],[.24,2.42,0,.32],[0,2.14,.26,.3]])i.add(I(_e(s,s*.92,s,5913390,{detail:1,jitter:.09,tint:.2}),e,t,n));return i.add(I(Xe(new Hn(.5,.055,6,16),14697786,{jitter:0}),0,1.92,.03,nn/2+.12)),i},quiff(){let i=xn(),e=3352636,t={jitter:.03,tint:.2,detail:1};i.add(Vo([[.51,1.74],[.53,1.9],[.42,2.1],[0,2.18]],e,{jitter:.02,tint:.18,extra:{}}),I(_e(.42,.24,.5,e,t),0,2.2,.22,-.35),I(_e(.34,.26,.3,4535889,t),0,2.38,.5,-.2),I(_e(.2,.16,.18,5917290,t),.04,2.36,.7));for(let n of[-1,1])i.add(I(Le(.07,.34,.16,e),n*.49,1.6,.12));return i},star(){let i=xn();return i.add(Vo([[.52,1.82],[.56,2],[.48,2.2],[.26,2.32],[0,2.35]],14826292,{jitter:.015,tint:.08,extra:{}}),I(_e(.4,.045,.3,12922666,{jitter:.01}),0,1.87,.6,.14),I(Xe(new lt(.2,.2,.05,12),16777215,{jitter:0}),0,2.08,.51,nn/2-.25),I(ar(.16,de.gold),0,2.075,.53,-.25)),i}},w2=i=>{let e=xn(),t=.5,n=i==="gold"?7024522:de.ink,s=i==="gold"?de.gold:de.ink;for(let r of[-1,1])i==="gold"&&e.add(I(Xe(new lt(.21,.21,.06,10),s,ut(.3,.35)),r*.22,1.63,t,nn/2)),e.add(I(i==="gold"?Xe(new lt(.165,.165,.08,10),n,{jitter:0,extra:{roughness:.1}}):zf([[-.21,.12],[.21,.12],[.18,-.08],[.08,-.14],[-.1,-.14],[-.2,-.05]].map(([o,a])=>[o*r,a]),.07,n,{jitter:0,extra:{roughness:.12}}),r*.22,1.63,t-(i==="gold"?0:.03),i==="gold"?nn/2:0)),e.add(I(Le(.1,.028,.012,12576511),r*.22-.05,1.69,t+.055,0,0,.6),Rt([r*.41,1.67,t-.03],[r*.5,1.68,0],.025,s));return e.add(I(Le(.12,.045,.05,s),0,1.68,t)),e},fs=(i,e)=>li(i.body,0,i.y(e)),Yp=(i,e,t,n)=>{let s=fs(i,e);return I(Xe(new lt(s+.03,s+.035,t*i.k,18,1,!0),n,{...ut(.5,.1),extra:{roughness:.5,metalness:.1,...zh}}),0,i.y(e),0)},Ds={chain(i,e){let t=fs(e,1.28);for(let r=2;r<17;r++){let o=(r/18-.5)*3.4,a=Math.sin(o)*t*.98,l=e.y(1.28-Math.cos(o)*.17),h=Math.max(-.1,li(e.body,a,l))+.035;i.add(I(_e(.05,.05,.05,de.gold,{detail:1,...ut(.3,.4)}),a,l,h))}let n=fs(e,.98)+.05,s=xn();s.add(I(Xe(new lt(.17,.17,.06,12),de.gold,ut(.3,.4)),0,0,0,nn/2),I(Xe(new Hn(.08,.026,6,10,nn*1.45),9657344,{jitter:0}),0,0,.045,0,0,nn*.28)),s.scale.setScalar(Math.min(1,e.k*1.2)),i.add(I(s,0,e.y(.98),n,-.35))},belt(i,e,t=4861726){i.add(Yp(e,.74,.17,t));let n=xn();n.add(Le(.32,.25,.07,de.gold,ut(.3,.4)),I(ar(.09,14697786),0,0,.03)),n.scale.setScalar(Math.min(1,e.k*1.2)),i.add(I(n,0,e.y(.74),fs(e,.74)+.05))},cape(i,e,t,n){let s=fs(e,1.36),r=Math.max(fs(e,.78),s),o=.22,a=e.y(1.4),l=new xi([[s+.03,0],[(s+r)/2+.1,(o-a)*.24],[r+.12,(o-a)*.6],[r+.26,o-a]].map(([f,u])=>new Se(f,u)),14,nn*.36,nn*1.28),h=xn();h.add(Xe(l,t,{jitter:.035,tint:.14,extra:zh})),h.userData={part:"tail"},i.add(I(h,0,a,0));for(let f of[-1,1])i.add(I(_e(.09,.09,.07,n,ut(.3,.4)),f*s*.72,e.y(1.32),li(e.body,f*s*.72,e.y(1.32))+.03))},chest(i,e,t,n,s,r){i.add(Xo([.8,1.02,1.24].map(l=>[fs(e,l)+.05,e.y(l)]),0,t,ut(),14),Yp(e,.66,.16,n));let o=-.35,a=xn();if(r)a.add(I(Xe(new lt(.15,.17,.08,8),n,ut()),0,0,0,nn/2),I(qo(Xe(new lt(.1,.1,.1,8),s,Gr(s))),0,0,.02,nn/2));else for(let l of[-1,1])a.add(I(Le(.26,.13,.08,s,ut()),l*.24,.05,-.03,0,l*.25));a.scale.setScalar(Math.min(1,e.k*1.15)),i.add(I(a,0,e.y(.98),fs(e,.98)+.08,o));for(let l of[-1,1]){let h=xn();h.add(_e(.27,.2,.27,t,ut()),I(Le(.2,.05,.3,s,ut()),l*.04,.18,0,0,0,-l*.4)),h.scale.setScalar(e.k*.95),i.add(I(h,l*(fs(e,1.24)+.2*e.k),e.y(1.24),0))}},blocks(i,e){let t=[5234902,3127732,5234902,10286574],n=.27*e.k;for(let s=0;s<3;s++){let r=e.y(1.08)-s*n,o=Math.max(li(e.body,0,r-n/2),li(e.body,0,r+n/2))+.02,a=Math.round(o*nn*2/n);for(let l=0;l<a;l++){let h=l/a*nn*2;s===0&&Math.abs(Math.sin(h))>.86||i.add(I(Le(n*1.08,n,.12,t[(l*3+s)%4],ut(.2,.1)),Math.sin(h)*o,r,Math.cos(h)*o,0,h))}}for(let s of[-1,1])i.add(I(Le(.36*e.k,.2*e.k,.42*e.k,5234902,ut(.2,.1)),s*(fs(e,1.24)+.18*e.k),e.y(1.26),0,0,0,-s*.2))}},kf=(i,e=16777215,t=16777215,n=.2)=>{let s=xn();return s.add(I(Le(.3,.07,.48,e),0,.04,.06),I(_e(.16,.12,.25,i,{detail:1,jitter:.01}),0,.13,.1),I(Xe(new lt(.12,.14,n,8),i,{jitter:0}),0,.14+n/2,-.06),I(Le(.31,.04,.1,t),0,.17,.08)),s},il=(i,e)=>{let t=xn();return t.add(I(Le(.34,.3,.38,i,ut()),0,.17,0),I(Le(.42,.12,.6,e,ut()),0,.06,.07)),t},Wo={robot(){let i=xn();i.add(I(Xe(new lt(.06,.07,.42,8),15329780,ut()),0,0,0),I(Xe(new lt(.095,.075,.1,8),4026326,ut()),0,.23,0)),i.add(I(qo(Xe(new Ro(.055,1.35,3,8),16777215,Gr(16757724))),0,1,0));for(let[e,t]of[[.1,.5],[.16,.2]])i.add(I(qo(new Pt(new Ro(e,1.35,4,12),new mn({color:16736180,transparent:!0,opacity:t,depthWrite:!1}))),0,1,0));return i},titan(){let i=xn(),e=12174550;i.add(I(Xe(new lt(.07,.07,.4,8),1911621,ut()),0,0,0),I(Le(.46,.12,.2,14066234,ut()),0,.23,0));for(let t=0;t<6;t++){let n=.42+t*.235,s=.3-t*.022;i.add(I(Le(s,.2,.09,t%2?e:14673649,ut(.25,.4)),0,n,0),I(Le(.07,.07,.11,16751150,Gr(16747008)),0,n+.115,0));for(let r of[-1,1])i.add(I(fn(.06,.12,4,e,ut()),r*(s/2+.03),n,0,0,0,-r*nn/2))}return i.add(I(fn(.13,.26,4,14673649,ut(.25,.4)),0,1.9,0,0,nn/4)),i},diamond(){let i=xn(),e=.125,t=(n,s,r)=>i.add(I(Le(e,e,e,r,ut(.2,.1)),(n-s)*e*.7071,(n+s)*e*.7071,0,0,0,nn/4));[[-1,-1],[0,0],[1,1]].forEach(([n,s])=>t(n,s,8015142)),[[2,2],[3,1],[1,3],[4,1],[1,4],[3,2],[2,3]].forEach(([n,s])=>t(n,s,1937298));for(let n=3;n<11;n++)t(n,n,11860980),t(n+1,n,5234902),t(n,n+1,5234902);return t(11,11,14221307),i},hunter(){let i=xn();i.add(I(qo(Xe(new lt(.2,.17,.5,10),5937758,ut()),0,0,0),I(Xe(new lt(.235,.235,.12,10),3960644,ut()),0,.05,0),I(Xe(new lt(.15,.2,.2,10),8635526,ut()),0,.35,0),I(Xe(new lt(.1,.1,.05,10),16769658,Gr(16762170))),0,.45,0));for(let t of[0,nn/2,nn,-nn/2])i.add(I(Le(.06,.3,.06,16765272,ut()),Math.sin(t)*.2,.15,Math.cos(t)*.2,0,t));return i},street(){return Zp(de.gold,16771496)},rock(){let i=Zp(2827312,14277608);return i.add(I(Xe(new lt(.03,.03,1.12,8),12896472,ut(.25,.5)),0,-.72,0),I(Xe(new lt(.24,.27,.06,12),3352636,ut()),0,-1.27,0)),i}};function Zp(i,e){let t=xn();return t.add(I(Xe(new lt(.085,.055,.46,8),i,ut(.3,.3)),0,.04,0),I(b2(.115,.03,16777215),0,.3,0,nn/2),I(_e(.145,.16,.145,e,{detail:1,...ut(.35,.4),tint:.25}),0,.4,0)),t}var E2={robot:{head:lr.robot,chest:(i,e)=>Ds.chest(i,e,16184570,4026326,16762170),feet:()=>il(16184570,14697786),hold:Wo.robot,lean:[.25,0,-.12]},titan:{head:lr.titan,chest:(i,e)=>Ds.chest(i,e,3888504,2767960,16751150,!0),feet:()=>il(3888504,2767960),hold:Wo.titan,lean:[.2,0,-.1]},diamond:{head:lr.diamond,chest:(i,e)=>Ds.blocks(i,e),feet:()=>il(5234902,3127732),hold:Wo.diamond,lean:[.15,.42,-.12]},hunter:{head:lr.hunter,chest:(i,e)=>Ds.chest(i,e,15695658,13122094,6090890,!0),feet:()=>il(15695658,13122094),hold:Wo.hunter,lean:[1.25,0,-.75]},kaiju:{head:lr.kaiju,feet:()=>il(5008222,6127472)},street:{head:lr.afro,eyes:"gold",chest:(i,e)=>Ds.chain(i,e),feet:()=>kf(14697786),hold:Wo.street,lean:[-.35,0,.5],high:!0},rock:{head:lr.quiff,eyes:"dark",chest:(i,e)=>{Ds.cape(i,e,4535889,14211302),Ds.belt(i,e,3352636)},feet:()=>kf(3352636,5917290,de.gold,.3),hold:Wo.rock,lean:[0,0,0],high:!0},star:{head:lr.star,chest:(i,e)=>{Ds.cape(i,e,4026326,de.gold),Ds.belt(i,e,14826292)},feet:()=>kf(14826292,16777215,de.gold)}},T2={egg:{head:[0,1.1,0,1.12]},chick:{head:[0,1.4,.08,.93],body:[.8,.6],feet:.75},noodle:{head:[0,1.78,0,.93],body:[.75,.5],feet:.75},cool:{head:[0,1.66,0,1.06],body:[1.05,.85]},puff:{head:[0,1.32,0,1.45,1.9],body:[.72,.42]},tall:{head:[0,2.1,0,.78],body:[1.02,.95]},runner:{head:[0,2.1,.84,.68,.68,.12]},flyer:{head:[0,1.84,0,.88],body:[1,.85]},big:{head:[0,1.62,0,1],body:[1.02,1]},king:{head:[0,1.8,0,1.1],body:[1.14,1.12]}};function $p(i,e){let t=E2[e],n=T2[i];if(!t||!n)return Go[i]();Ho("none");let s=Go[i]();Ho("");let r=(T,v)=>{let _=null;return s.traverse(E=>{E.userData.part===T&&(v===void 0||E.userData.side===v)&&(_??(_=E))}),_},[o,a,l,h,f=h,u=0]=n.head,p=xn(),x=t.head();if(x.position.y=-1.62,t.eyes){let T=w2(t.eyes);T.position.y=-1.62,p.add(T)}if(p.add(x),e==="diamond"&&(p.children.at(-1).position.y+=.1),p.scale.set(f,h,i==="puff"?1.55:h),I(p,o,a,l,u),(i==="runner"?s.children[0]:r("neck")?.children[0]||r("sit")?.children[0]||s).add(p),n.body&&t.chest){let T=i==="flyer"?s.children[0]:s,v=T.children.filter(C=>C.isMesh),_=s.userData.body||v[i==="noodle"?2:0],[E,R]=n.body;t.chest(T,{body:_,k:R,y:C=>E+(C-1.02)*R})}if(!s.userData.seated&&t.feet)for(let T of[-1,1]){let v=r("leg",T);if(!v)continue;let _=t.feet();_.scale.setScalar(n.feet||1),v.add(I(_,0,-(v.userData.top??v.position.y),0,0,T*.12))}let m=t.hold&&!s.userData.seated&&r("wing",1);if(m){let T=i==="big"||i==="king"||i==="puff"?1:i==="chick"||i==="noodle"?.66:.85,v=xn(),_=(t.high?new J(-.1,.05,.86):new J(.24,-.38,.48)).multiplyScalar(T);t.high&&i==="puff"&&(_.z=1.05);let E=Xn([0,0,0],_.toArray(),.19*T,.13*T,de.feather),R=t.hold();R.scale.setScalar(T),e==="rock"&&(R.scale.y=(m.position.y+_.y)/1.3),v.add(E,I(_e(.16*T,.14*T,.16*T,de.feather,{detail:1}),..._.toArray()),I(R,..._.toArray(),...t.lean)),v.userData={part:"wing",side:1},m.parent.add(I(v,m.position.x-.06,m.position.y,m.position.z)),m.removeFromParent()}return s}var{sin:Jb,cos:jb,PI:Kb,abs:Qb,max:ew,min:tw,round:nw,floor:iw,hypot:sw,exp:rw,sqrt:ow}=Math;var A2=i=>[0,2,4].map(e=>parseInt(i.slice(e,e+2),16));var ci=(i,e,t,n,s)=>({alt:i,v:[...e,...t,...n,...s]}),Jp=[[.2,.29,.55],[.23,.33,.6],[.17,.25,.5],[.42,.48,.8]],jp=ci(38,[1,1,1],[1,1,1],[.62,.69,.85],[1,1,1]),aw={pm:[ci(-17,...Jp),ci(-13,[.28,.38,.74],[.32,.42,.78],[.26,.34,.68],[.48,.54,.9]),ci(-10,[.36,.42,.88],[.41,.47,.92],[.34,.38,.8],[.54,.57,.98]),ci(-7,[.52,.44,.84],[.58,.5,.88],[.48,.4,.78],[.64,.56,.94]),ci(-4,[.7,.5,.74],[.78,.58,.8],[.64,.46,.72],[.78,.62,.86]),ci(-1,[.98,.66,.66],[1.04,.78,.68],[.64,.5,.8],[.9,.7,.84]),ci(4,[1.12,.8,.62],[1.32,1.02,.54],[.52,.56,.92],[.98,.83,.9]),ci(14,[1.05,.94,.82],[1.14,1.01,.78],[.58,.64,.9],[1.02,.96,.92]),jp],am:[ci(-15,...Jp),ci(-9,[.4,.5,.72],[.45,.55,.74],[.38,.47,.68],[.58,.64,.86]),ci(-3.5,[.8,.7,.86],[.84,.76,.88],[.72,.65,.82],[.86,.79,.92]),ci(2,[1.04,.9,.9],[1.08,.95,.86],[.7,.68,.86],[1,.92,.92]),ci(12,[1.02,1.01,.97],[1.03,1.02,.94],[.64,.7,.86],[1.01,1,.98]),jp]};var Bf={skin:"E09468 FCC898 FCE4C8",red:"A81C34 EC4038 FC8C70",blue:"2C4498 4878E0 80ACFC",shirt:"A89060 DCCCA4 F8F0D8",navy:"242A40 444C64 6C7690",leg:"D06C14 F88C20 FCB850"};for(let i in Bf){let e=Bf[i].split(" ").map(A2);Bf[i]=[...e,e[0].map((t,n)=>t*.36+[6,0,14][n])]}var ye=(i=0,e=0,t=0)=>new J(i,e,t),{sin:ee,cos:pt,PI:ct,abs:yn,max:xt,min:an,random:_t,hypot:on,atan2:Vn,sqrt:Wr}=Math,Je=(i,e=0,t=1)=>xt(e,an(t,i)),Ce=(i,e,t)=>i+(e-i)*t,ii=i=>{let e=Je(i);return e*e*(3-2*e)},Nt=(i,e,t,n)=>Ce(e,i,Math.exp(-t*n)),Fs=(i,e,t,n)=>i+Vn(ee(e-i),pt(e-i))*(1-Math.exp(-t*n)),Pn=i=>i[Math.floor(_t()*i.length)],Z=(i,e)=>i+_t()*(e-i),qf=Math.floor,Ns=(i,e=.25)=>ii(i/e)*(1-ii((i-1+e)/e)),ps=class{constructor(e=200,t=9){Object.assign(this,{k:e,c:t,x:0,v:0})}kick(e){this.v+=e}step(e,t=0){return this.v+=((t-this.x)*this.k-this.v*this.c)*e,this.x+=this.v*e,this.x}};function hl(i){let e=new wn({vertexColors:!0,roughness:.78,side:i});return e.onBeforeCompile=t=>{t.fragmentShader=t.fragmentShader.replace("#include <opaque_fragment>",`float rimK = pow(1.0 - saturate(dot(normalize(normal), normalize(vViewPosition))), 3.0);
outgoingLight += diffuseColor.rgb * rimK * 0.55;
#include <opaque_fragment>`)},e}var Gh={front:hl(oi),double:hl(Kt)},sm={value:0};function Yf(i){let e=hl(i),t=e.onBeforeCompile;return e.onBeforeCompile=n=>{t(n),n.uniforms.cover=sm,n.vertexShader=`varying float upK; varying vec3 onGround;
${n.vertexShader}`.replace("#include <begin_vertex>",`#include <begin_vertex>
upK = normalize(mat3(modelMatrix) * objectNormal).y; onGround = (modelMatrix * vec4(position, 1.0)).xyz;`),n.fragmentShader=`uniform float cover; varying float upK; varying vec3 onGround;
${n.fragmentShader}`.replace("#include <color_fragment>",`#include <color_fragment>
float yd = pow(onGround.x / 4.6, 2.0) + pow((onGround.z - 0.35) / 1.95, 2.0);
diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.9, 0.95, 1.0), cover * smoothstep(0.3, 0.6, upK) * (onGround.y < 0.05 ? smoothstep(0.7, 1.7, yd) : 1.0));`)},e}var Hf={front:Yf(oi),double:Yf(Kt)},Si=0,Gf=(i,e)=>i.traverse(t=>{t.isMesh&&(t.onBeforeRender=()=>{sm.value=Si*(e?e.snow:1),t.material.uniformsNeedUpdate=!0})}),ds=i=>Object.assign(i,{transparent:!0,depthWrite:!1}),sl=1.5,rm=new mn({color:4861738,side:Gn});rm.onBeforeCompile=i=>{i.vertexShader=`attribute vec3 grow;
${i.vertexShader}`.replace("#include <begin_vertex>","vec3 transformed = position + grow;")};function om(i,e){let t=i.map(n=>{let s=(n.geometry.index?n.geometry.toNonIndexed():n.geometry.clone()).applyMatrix4(new $t().multiplyMatrices(e,n.matrixWorld)),r=s.attributes.position.count,o=s.attributes.color,a=new Float32Array(r*3),l=n.material.color;for(let f=0;f<r;f++)a[f*3]=l.r*(o?o.getX(f):1),a[f*3+1]=l.g*(o?o.getY(f):1),a[f*3+2]=l.b*(o?o.getZ(f):1);let h=new Mn;return h.setAttribute("position",s.attributes.position),h.setAttribute("normal",s.attributes.normal),h.setAttribute("color",new In(a,3)),h});return nl(t)}function R2(i,e){let t=i.attributes.position,n=i.attributes.normal,s=new Map,r=l=>`${Math.round(t.getX(l)*400)},${Math.round(t.getY(l)*400)},${Math.round(t.getZ(l)*400)}`;for(let l=0;l<t.count;l++){let h=r(l),f=s.get(h)||ye();f.x+=n.getX(l),f.y+=n.getY(l),f.z+=n.getZ(l),s.set(h,f)}let o=new Float32Array(t.count*3);s.forEach(l=>l.normalize().multiplyScalar(e));for(let l=0;l<t.count;l++)s.get(r(l)).toArray(o,l*3);let a=new Mn;return a.setAttribute("position",t),a.setAttribute("grow",new In(o,3)),new Pt(a,rm)}function ln(i,{ink:e=0,cast:t=!0,mat:n=Gh}={}){let s=[],r={front:[],double:[]},o=[];i.updateMatrixWorld(!0),(function h(f){for(let u of f.children){if(u.userData.part){s.push(u);continue}u.isMesh&&!u.userData.keep&&((u.material.side===Kt?r.double:r.front).push(u),o.push(u)),h(u)}})(i);let a=i.matrixWorld.clone().invert(),l=[];for(let h of["front","double"])if(r[h].length){let f=new Pt(om(r[h],a),n[h]);f.castShadow=t,f.receiveShadow=!0,l.push(f),e&&h==="front"&&l.push(R2(f.geometry,e))}return s.forEach(h=>i.attach(h)),o.forEach(h=>h.removeFromParent()),l.length&&i.add(...l),s.forEach(h=>{h.userData.base=h.rotation.clone(),ln(h,{ink:e/(h.scale.x||1),cast:t,mat:n})}),i}var et=(...i)=>{let e=new Ot;return i.length&&e.add(...i),e},bi=(i,e,t,n,...s)=>{let r=I(et(...s),e,t,n);return r.userData.part=i,r},Vr=(i,e)=>e>-3.2?0:(-e-3.2)*.035+xt(0,ee(i*.24+1.4)+.55)*an(1,(-e-3.2)/9)*.95,Ln={x:-2.35,y:0,z:.95},ni={x:-2.72,z:.16},cl=(i,e)=>(i/4.6)**2+((e-.35)/1.95)**2;function C2(){let i=et(),e=[],t=[],n=(U,F,H,W,Y=90,X=3.2)=>{let te={kind:U,g:F,h:H,r:W,busy:0,snow:1,turn:F.rotation.z,size:F.scale.x,swing:new ps(Y,X),puff:new ps(180,8)};return e.push(te),te},s;{let U=new Li(80,46,100,62).rotateX(-ct/2).translate(0,0,-12).toNonIndexed(),F=U.attributes.position;for(let X=0;X<F.count;X++){let te=Math.round(F.getX(X)*100)/100,Q=Math.round(F.getZ(X)*100)/100,ne=te+(bt(te,Q,1)-.5)*.5,be=Q+(bt(te,Q,2)-.5)*.5;F.setXYZ(X,ne,Vr(ne,be)+(be<-3?(bt(te,Q,3)-.5)*.12:0),be)}let H=new Float32Array(F.count*3),W=new rt,Y=new rt;for(let X=0;X<F.count;X+=3){let te=(F.getX(X)+F.getX(X+1)+F.getX(X+2))/3,Q=(F.getZ(X)+F.getZ(X+1)+F.getZ(X+2))/3,ne=bt(te,Q,5),be=ee(te*.55+Q*.8)*.5+.5;W.set(8373585).lerp(Y.set(10737761),be*.55+ne*.25).lerp(Y.set(5941324),ne>.82?.45:0);let Ue=cl(te,Q)+(ne-.5)*.3,ce=yn(te+3.6+(Q+1)*.35)<.75&&Q<-.6&&Q>-4?.8:9;an(Ue,ce)<1?W.set(15320971).lerp(Y.set(14200172),ne*.8):Ue<1.22&&W.lerp(Y.set(13482860),.55);for(let A=0;A<3;A++)W.toArray(H,(X+A)*3)}U.setAttribute("color",new In(H,3)),U.computeVertexNormals(),s=new Pt(U,Yf(oi)),s.receiveShadow=!0}let r=et(),o=14174266,a=12139056,l=16773592,h=7029592;r.add(I(Le(3,2,2.6,o),0,1,0));for(let U=0;U<9;U++)r.add(I(Le(.03,2,.02,a),-1.32+U*.33,1,1.31));let f=new Pi([[-1.5,2],[-1.32,2.7],[0,3.4],[1.32,2.7],[1.5,2]].map(([U,F])=>new Se(U,F)));r.add(I(Xe(new Wi(f,{depth:2.6,bevelEnabled:!1}),o,{jitter:0}),0,0,-1.3));for(let U of[-1,1]){r.add(I(Le(.92,.13,3.05,h),U*1.5,2.32,0,0,0,U*-1.32),I(Le(1.64,.13,3.05,h),U*.68,3.1,0,0,0,U*-.49));for(let F=0;F<7;F++)r.add(I(Le(1.62,.05,.05,8541805),U*.69,3.19,-1.35+F*.45,0,0,U*-.49));r.add(I(Le(.1,2.05,.1,l),U*1.5,1,1.3))}r.add(I(Le(1.34,1.5,.08,l),0,.75,1.32),I(Le(1.1,1.28,.06,3809320,{jitter:0}),0,.67,1.345),I(Le(.62,.62,.08,l),0,2.45,1.32),I(Le(.42,.42,.08,16767354),0,2.45,1.36));let u=bi("cap",0,0,0,...[-1,1].map(U=>I(Le(1.72,.2,3.16,16777215),U*.7,3.2,0,0,0,U*-.47)),I(_e(.32,.16,1.58,16777215,{detail:1}),0,3.52,0));u.visible=!1,r.add(u);let p=bi("door",-.56,.68,1.39,I(Le(1.12,1.3,.05,11023405),.56,0,0));for(let U of[-1,1])p.add(I(Le(.11,1.6,.04,l),.56,0,.035,0,0,U*.7));r.add(p),r.add(I(Le(.04,.42,.03,l),0,2.45,1.41),I(Le(.42,.04,.03,l),0,2.45,1.41)),I(r,-4.7,0,-4.3,0,.5);let x=n("barn",r,1.6,1.75,160,7),m=et();for(let[U,F]of[[-.5,-.5],[.5,-.5],[-.5,.5],[.5,.5]])m.add(Rt([U,0,F],[U*.25,3.5,F*.25],.045,12169894,4));for(let U of[.9,1.8,2.7]){let F=.5*(1-U/4.7);for(let H of[-1,1])m.add(Rt([-F,U,H*F],[F,U,H*F],.03,12169894,4),Rt([H*F,U,-F],[H*F,U,F],.03,12169894,4))}I(m,4.1,Vr(4.1,-7)-.1,-7),i.add(m);let T=I(et(),4.1,Vr(4.1,-7)+3.5,-6.7);for(let U=0;U<10;U++){let F=I(Le(.2,.78,.03,U%2?16183266:14703176),0,.62,0,0,.35),H=et(F);H.rotation.z=U/10*ct*2,T.add(H)}T.add(I(_e(.13,.13,.1,8022624,{detail:1}),0,0,.03)),ln(T,{mat:Hf});let v=(U,F,H,W,Y=!0)=>{let X=et();X.add(Xn([0,0,0],[.03,1.3,0],.21,.13,9067068),Xn([0,.9,0],[.5,1.6,.1],.1,.06,9067068)),[[0,1.9,0,.95],[.62,2,.1,.62],[-.6,1.95,.12,.6],[.12,2.6,0,.72],[-.2,2.1,.55,.55]].forEach(([Q,ne,be,Ue],ce)=>X.add(I(_e(Ue,Ue*.88,Ue,new rt(W).offsetHSL(0,0,(ce-2)*.018).getHex(),{detail:1,jitter:.16,tint:.16}),Q,ne,be))),X.scale.setScalar(H),I(X,U,Vr(U,F),F,0,bt(U,F,1)*.6-.3);let te=n("tree",X,1.75*H,1.25*H,60,2.6);if(Y)for(let Q=0;Q<8;Q++){let ne=-1.4+bt(Q,U,1)*2.8,be=1.6+bt(Q,U,2)*1.2;t.push({tr:te,on:ye(ee(ne)*.98,be,.25+pt(ne)*.75),pos:ye(),v:ye(),state:"on",t:0,size:H})}};v(4.7,-2.9,1.05,5614927),v(6.9,-4.6,1.15,6797654),v(-8.4,-4.2,1.2,6074451),v(2.5,-8.8,.8,7979106,!1),v(9.8,-3.2,1.1,5614927),v(-11.4,-3.4,1.15,6797654);let _=(U,F,H)=>{let W=et(Xn([0,0,0],[0,.8,0],.15,.12,9067068));[[.95,1],[.78,1.55],[.58,2.05],[.36,2.5]].forEach(([Y,X],te)=>W.add(I(fn(Y,.95,8,new rt(3115612).offsetHSL(0,0,te*.025).getHex(),{jitter:.09,tint:.12}),0,X,0,0,te))),W.scale.setScalar(H),I(W,U,Vr(U,F),F),F>-11.2&&yn(U)<8?n("pine",W,1.6*H,.95*H,70,3):i.add(W)};[[-3.4,-9.5,.8],[-2.5,-11,1],[3.6,-10.4,.75],[7.6,-10,1.1],[9,-11.5,1.3],[-7.6,-10,1],[-9.4,-11,1.25],[12.5,-9,1.2],[-13.5,-8.5,1.2],[5,-13,.9],[-4.6,-13,1.1],[5.6,-12.4,.9]].forEach(U=>_(...U));{let U=(W,Y)=>i.add(I(Le(.17,.95,.17,9396546,{jitter:.04}),W,.45,Y,0,bt(W,Y,1)*.4,(bt(W,Y,2)-.5)*.08)),F=(W,Y,X,te)=>{for(let Q of[.36,.7])i.add(Rt([W,Q+(bt(W,Q,1)-.5)*.06,Y+.1],[X,Q+(bt(X,Q,2)-.5)*.06,te+.1],.055,Q>.5?11040081:10185288,5))},H=[[-2.1,-2.55],[-.85,-2.7],[.4,-2.75],[1.65,-2.7],[2.9,-2.55],[3.95,-2.15],[6.2,-2],[7.5,-2.1],[8.8,-2.2],[10.1,-2.2]];H.forEach(([W,Y],X)=>{U(W,Y),X&&X!==6&&F(...H[X-1],W,Y)}),[[-6.8,-2.3],[-8,-2.2],[-9.3,-2.2],[-10.6,-2.1]].forEach(([W,Y],X,te)=>{U(W,Y),X&&F(...te[X-1],W,Y)})}let E=et();for(let U=0;U<9;U++){let F=U/9*ct*2;E.add(I(_e(.075+bt(U,5,1)*.025,.06,.07,U%2?10130332:8354438,{detail:1}),ee(F)*.29,.04,pt(F)*.29,0,F))}for(let U=0;U<5;U++){let F=U*1.257+.3;E.add(Rt([ee(F)*.24,.05,pt(F)*.24],[ee(F)*-.03,.27,pt(F)*-.03],.034,U%2?7030320:8213046))}I(E,Ln.x,0,Ln.z),n("fire",E,.25,.42,200,9),i.add(Rt([ni.x-.5,.15,ni.z-.12],[ni.x+.42,.15,ni.z-.04],.14,9068349),...[[-.505,-.12],[.425,-.04]].map(([U,F])=>I(_e(.012,.118,.118,14728068,{detail:1}),ni.x+U,.15,ni.z+F)));let R=et(I(Le(1.15,.08,.42,10185288),0,.12,0),I(Le(1.15,.26,.06,11040081),0,.24,.22,.15),I(Le(1.15,.26,.06,9396546),0,.24,-.22,-.15),I(Le(.06,.3,.5,9396546),-.58,.22,0),I(Le(.06,.3,.5,9396546),.58,.22,0),I(Le(1.08,.02,.4,8376562),0,.29,0));I(R,1.45,0,-1.35,0,-.08),n("trough",R,.25,.5,260,10),n("can",I(et(Hr([[0,0],[.2,0],[.22,.38],[.13,.5],[.15,.6],[0,.6]],12175055,10)),-2.9,0,-1.35),.3,.3,120,3.5);let C=(U,F,H)=>{let W=et();for(let Y=0;Y<7;Y++){let X=Y/7*ct*2;W.add(I(_e(.15,.19,.15,Y%2?16091948:15235615,{detail:1}),ee(X)*.12,.18,pt(X)*.12))}W.add(Rt([0,.32,0],[.04,.46,0],.03,6064700,5)),W.scale.setScalar(H),n("pumpkin",I(W,U,0,F),.2*H,.32*H,110,3)};C(-3.45,-1.15,1),C(-3.85,-.8,.75),C(4.95,.2,.9);for(let U=0;U<26;U++){let F=(bt(U,9,1)-.5)*24,H=-2+bt(U,9,2)*5;cl(F,H)<1.35||i.add(I(_e(.09+bt(U,1,9)*.1,.07,.1,12170152,{detail:0}),F,.03,H))}for(let U=0;U<44;U++){let F=(bt(U,4,1)-.5)*24,H=-2.3+bt(U,4,2)*5.4;if(cl(F,H)<1.25)continue;let W=[16777215,16767053,16748448,12164336][U%4],Y=.2+bt(U,4,3)*.1;i.add(Rt([F,0,H],[F,Y,H],.012,5020222,3));for(let X=0;X<5;X++)i.add(I(_e(.05,.028,.05,W,{detail:0,jitter:0}),F+ee(X*1.257)*.065,Y,H+pt(X*1.257)*.065));i.add(I(_e(.04,.035,.04,16098851,{detail:0,jitter:0}),F,Y+.02,H))}ln(i,{mat:Hf}),s&&i.add(s),Gf(i);let O={};e.forEach(U=>{ln(U.g,{mat:Hf}),Gf(U.g,U),U.home=U.g.position.clone(),U.id=`${U.kind}${O[U.kind]=(O[U.kind]??-1)+1}`}),Gf(T);let b=new Cs(om([_e(.095,.1,.095,15877947,{detail:1})],new $t),Gh.front,t.length);b.castShadow=!0,b.frustumCulled=!1,t.forEach((U,F)=>{U.tr.g.updateWorldMatrix(!0,!1);let H=U.tr.g.localToWorld(U.pos.copy(U.on));b.setMatrixAt(F,new $t().makeTranslation(H.x,H.y,H.z))});let d={value:0},w={value:new en(0,0,0,0)},G=new wn({roughness:.9}),N=et();{let U=nl([-1,0,1].map(te=>new js(.035,.3+(te?0:.08),3).translate(0,.15,0).rotateZ(-te*.38).translate(te*.05,0,0)));G.onBeforeCompile=te=>{te.uniforms.wind=d,te.uniforms.poke=w,te.vertexShader=`uniform float wind; uniform vec4 poke;
${te.vertexShader}`.replace("#include <begin_vertex>",`#include <begin_vertex>
float ph = instanceMatrix[3][0] * 0.9 + instanceMatrix[3][2];
transformed.x += (sin(wind * 1.7 + ph) * 0.09 + sin(wind * 3.9 + ph * 2.0) * 0.025) * position.y * 3.0;
vec2 away = vec2(instanceMatrix[3][0], instanceMatrix[3][2]) - poke.xy; transformed.x += poke.z * exp(-dot(away, away) * 1.6) * sin(poke.w * 11.0 + ph) * position.y * 1.5;`)};let F=new rt,H=new rt,W=[];for(let te=0;te<520;te++){let Q=(bt(te,7,1)-.5)*26,ne=-6.5+bt(te,7,2)*9.8;cl(Q,ne)>1.2&&W.push([Q,ne,te])}N=new Cs(U,G,W.length);let Y=new $t,X=new Ii;W.forEach(([te,Q,ne],be)=>{let Ue=.7+bt(ne,7,3)*.8;Y.compose(ye(te,Vr(te,Q),Q),X.setFromAxisAngle(ye(0,1,0),bt(ne,7,4)*6),ye(Ue,Ue,Ue)),N.setMatrixAt(be,Y),N.setColorAt(be,F.set(6270527).lerp(H.set(10935388),bt(ne,7,5)))}),N.receiveShadow=!0}let V=[[2.9,6.3,-20,.8],[8,5.6,-20,.95],[-9,6,-21,.9],[16,6.6,-23,1],[-17,6.4,-22,1],[4,7,-25,1.3],[-5,6.9,-25,1.25],[12,5.2,-26,1.1],[-13,5.1,-26,1.15],[0,5,-27,1.1]].map(([U,F,H,W])=>{let Y=et();return[[-1.4,0,.8],[-.4,.42,1.15],[.75,.3,.95],[1.6,-.05,.7],[.2,-.2,1]].forEach(([X,te,Q])=>Y.add(I(_e(Q,Q*.72,Q*.7,16777215,{detail:2,jitter:.08,tint:.02}),X,te,0))),ln(Y,{cast:!1}),Y.scale.setScalar(W),Y.userData.s=W,Y.children.forEach(X=>{X.receiveShadow=!1,X.material=Zf}),I(Y,U,F,H)});return{root:et(i,N,T,b,...e.map(U=>U.g),...V),wind:d,sails:T,clouds:V,pieces:e,apples:t,red:b,poke:w,grassMat:G,house:x,door:p,cap:u}}var Zf=new wn({color:16777215,emissive:10470616,emissiveIntensity:.55,roughness:1});function $f(i,e,t){let n=et();n.add(I(_e(.36,.34,.47,i,{detail:2}),0,.66,-.02,-.12),I(_e(.27,.3,.27,i),0,.72,.27));let s=bi("neck",0,.78,.26);s.add(Xn([0,-.04,0],[0,.36,.14],.2,.115,i),I(_e(.15,.155,.16,i),0,.42,.16));let r=I(kh(.55),0,.57,.17);s.add(r,I(fn(.055,.15,4,de.beak,{jitter:0}),0,.4,.35,ct/2+.1),I(_e(.035,.075,.035,de.red,{detail:1}),0,.3,.29));for(let a of[-1,1]){let l=I(et(),a*.105,.46,.255);l.userData.part="eye",l.add(rn(.042,16777215),I(rn(.028,de.ink),a*.012,0,.02)),s.add(l)}n.add(s);for(let a of[-1,1]){let l=bi("wing",a*.33,.8,.06);l.userData.side=a,[[0,.3],[-.13,.25],[-.25,.19]].forEach(([h,f],u)=>l.add(I(_e(.055,f,.13,u?e:i,{detail:1}),0,-.14-u*.015,h,.75))),n.add(l)}let o=bi("tail",0,.86,-.42);return[-.6,-.2,.2,.6].forEach((a,l)=>{let h=I(_e(.07,.3-yn(a)*.1,.04,l%2?e:i,{detail:1}),ee(a)*.16,.16,-.05);h.rotation.z=-a*.7,o.add(h)}),o.rotation.x=-.5,n.add(o),n.add(En(-.15,.4),En(.15,.4)),n.scale.setScalar(t),n}function I2(){let i=$f(12866348,8204066,.52),e=i.children.find(n=>n.userData.part==="neck"),t=i.children.find(n=>n.userData.part==="tail");return e.add(I(kh(.85),0,.6,.17),I(_e(.19,.2,.17,15903034),0,.12,.06),I(_e(.05,.12,.04,de.red,{detail:1}),0,.26,.3)),t.clear(),[[-.5,2059095],[-.22,2853484],[0,1527621],[.22,2853484],[.5,2059095]].forEach(([n,s],r)=>{let o=.62-yn(n)*.35;t.add(Xn([n*.2,0,0],[n*.5,o,-.16],.085,.07,s),Xn([n*.5,o,-.16],[n*.75,o+.02-r%2*.05,-.5],.07,.015,s))}),i}function Kp(){let i=et();i.add(I(_e(.3,.29,.31,16767055),0,.38,0));let e=bi("neck",0,.55,.06);e.add(I(_e(.23,.22,.22,16769130),0,.14,.05),I(fn(.055,.12,4,de.beak,{jitter:0}),0,.12,.29,ct/2));for(let t of[-.11,.11]){let n=bi("eye",t,.18,.235,rn(.034,de.ink));e.add(n)}i.add(e);for(let t of[-1,1]){let n=bi("wing",t*.27,.46,0,I(_e(.05,.14,.11,16172087,{detail:1}),0,-.1,-.02,.4));n.userData.side=t,i.add(n)}return i.add(En(-.1,.2),En(.1,.2)),i.scale.setScalar(.42),i}var Us=Object.keys(Go),P2=["robot","titan","diamond","hunter","kaiju","street","rock","star"],L2={egg:.4,chick:.385,noodle:.335,cool:.38,puff:.42,tall:.375,runner:.415,flyer:.425,big:.45,king:.45};function D2(i,e,t){Of({act:"idle",t:0}),Ho(e);let n=Us[i]||Us[0],s=t?$p(n,t):Go[n]();return Of(null),Ho(""),n==="runner"&&(s.children[0].rotation.y=0,s.children[0].position.x=0),s.scale.setScalar(L2[n]),s}var cr=class{constructor(e,{ink:t=.02,hop:n=!1,size:s=1,flat:r=null}={}){this.flat=r,this.root=et(),this.body=et(),this.tilt=et(this.body),this.root.add(this.tilt);let o=e.scale.x;e.scale.setScalar(1),ln(e,{ink:t}),this.p={leg:[],wing:[],tail:[],eye:[],neck:[],sit:[]},this.seated=!!e.userData.seated,this.waddle=e.userData.waddle||.07;let a=this.seated?0:.5;this.hip=a;let l=I(et(),0,-a,0);for(let h of[...e.children])h.userData.part==="leg"?this.root.add(h):l.add(h);this.body.add(l),this.tilt.position.y=a,this.root.traverse(h=>{h.userData.part&&this.p[h.userData.part].push(h)}),this.scale=o*s,this.root.scale.setScalar(this.scale),this.height=r?r.height:new mi().setFromObject(this.root).max.y,Object.assign(this,{hop:n||!this.p.leg.length,pos:ye(),h:0,v:0,phase:_t(),peck:0,flap:0,joy:0,blink:Z(1,4),goal:null,held:!1,y:0,vy:0,want:0,shake:0,think:Z(0,3),startled:0,gaze:0,wob:0,duck:0,sail:0,glide:0,tub:!1,perch:0,doze:0,asleep:!1,sl:0,crouch:0,leap:0,act:null,actAt:Z(1,4)}),this.sq=new ps(210,9.5),this.roll=new ps(70,3.6),this.t={beat:Z(0,6),rock:Z(0,6),tail:0,flap:0,sleep:Z(0,6)},this.s={joy:0,wob:0,scare:0,run:0}}go(e,t,n){!this.seated&&!this.tub&&!this.asleep&&(this.goal={x:e,z:t,speed:n})}get busy(){return!!this.goal}jump(e=2.2,t=!1){this.asleep||(this.seated?(this.wob=1,this.sq.kick(-1.6)):this.y<=0&&!this.crouch&&(this.leap=e,this.crouch=t?.001:.13))}nudge(e=1){this.roll.kick((_t()<.5?-1:1)*1.5*e),this.sq.kick(-.6*e)}idle(e){if(!(!this.goal&&!this.held&&!this.asleep&&!this.doze&&!this.startled&&!this.want&&!this.sail&&this.y<=0&&!this.gaze&&this.joy<.5))return this.act=null,this.actAt=Z(1.2,3),{yaw:0,roll:0,up:0,wing:0,hop:0,nod:0};if(!this.act&&(this.actAt-=e)<0){let a=["look","look","tilt","bop","fluff","stretch"].filter(l=>l!==this.lastAct);this.act={n:this.lastAct=Pn(a),t:0,side:_t()<.5?-1:1}}let n={yaw:0,roll:0,up:0,wing:0,hop:0,nod:0},s=this.act;if(!s)return n;let r={look:2.6,tilt:1.9,bop:1.15,fluff:1.3,stretch:1.8}[s.n],o=(s.t+=e)/r;if(o>=1)return this.act=null,this.actAt=this.chad?Z(1,3.2):Z(3,8),n;if(s.n==="look")n.yaw=s.side*.6*(o<.5?Ns(o*2,.3):-Ns(o*2-1,.3));else if(s.n==="tilt")n.roll=s.side*.2*Ns(o,.22),n.up=.03*Ns(o,.22);else if(s.n==="bop"){let a=yn(ee(o*ct*2));n.hop=a*.16,n.up=(a-.45)*.1*Ns(o,.15),n.wing=a*.5}else if(s.n==="fluff"){let a=ee(o*ct);n.roll=ee(o*ct*6)*.085*a,n.wing=a*.35,n.up=-.04*a}else{let a=Ns(o,.3);n.up=.085*a,n.wing=a*.9,n.nod=-.16*a}return n}update(e,t){if(this.goal&&!this.held){let R=this.goal.x-this.pos.x,C=this.goal.z-this.pos.z,O=on(R,C);O<.07?this.goal=null:(this.h=Fs(this.h,Vn(R,C),7,e),this.v=Nt(this.v,an(this.goal.speed,O*5+.15),6,e))}this.goal||(this.v=Nt(this.v,0,9,e)),this.held||(this.pos.x+=ee(this.h)*this.v*e,this.pos.z+=pt(this.h)*this.v*e),this.asleep&&!this.seated&&!this.held&&(this.h=Fs(this.h,this.bedH,1.6,e));let n=this.s,s=this.t,r=this.small??(this.small={yaw:0,roll:0,up:0,wing:0,hop:0,nod:0}),o=this.idle(e);for(let R in r)r[R]=Nt(r[R],o[R],R==="roll"?9:18,e);n.joy=Nt(n.joy,this.joy,5,e),n.scare=Nt(n.scare,this.startled?1:0,8,e),this.sl=Nt(this.sl,this.asleep?1:0,2.2,e),this.glide=Nt(this.glide,this.sail?1:0,6,e),this.crouch&&(this.crouch-=e)<=0&&(this.crouch=0,this.vy=this.leap,this.sq.kick(2.1)),this.sail&&!this.held?(this.y=Nt(this.y,this.sail+ee(t*2.6)*.07,1.9,e),this.vy=0):(this.y>0||this.vy>0)&&(this.vy-=9*e,this.y+=this.vy*e,this.y<=0&&(this.sq.kick(xt(-3,this.vy*1.05)),this.y=0,this.vy=0));let a=n.run=Je(this.v/.6)*(1-this.glide),l=Je((this.v-1)/1.5),h=xt(this.y>.02?.9:0,this.flap,l*.8);this.phase+=this.v*e/(this.hop?.55:.62*xt(.6,this.scale/.4)),s.beat+=e*(2.6+n.joy*4.4),s.tail+=e*(2.6+a*7+n.joy*5),s.flap+=e*(h>.3?23:10),s.sleep+=e*1.35;let f=this.phase*ct*2,u=this.sl;this.p.leg.forEach(R=>{var O;let C=f+(R.userData.side>0?ct:0);R.visible=u<.7,R.rotation.x=R.userData.base.x+(this.held?.5+ee(t*2.4+R.userData.side)*.12:-ee(C)*(.65+l*.35)*a),R.position.y=((O=R.userData).y??(O.y=R.position.y))+xt(0,pt(C))*.1*a}),this.peck=Nt(this.peck,this.want,this.chad?9:12,e),this.flapS=Nt(this.flapS||0,xt(h,n.joy*.5,r.wing),12,e),this.p.wing.forEach(R=>{let C=R.userData.side;R.rotation.z=R.userData.base.z+C*Ce(this.flapS*(.75+(r.wing&&!h?.12:.6)*ee(s.flap))+.05*ee(s.beat*.9),1.45+.28*ee(t*6),this.glide)}),this.p.tail.forEach(R=>{R.rotation.z=R.userData.base.z+ee(s.tail)*(.06+n.joy*.2)*(1-u)}),this.p.neck.forEach(R=>{R.rotation.x=R.userData.base.x+this.peck*1.45+l*.35+ee(f*2)*.12*a+ee(s.beat-.9)*.03+r.nod-this.sq.x*.5+u*(this.chad?.35:.5),R.rotation.y=r.yaw+u*(this.chad?0:1.1),R.rotation.z=r.roll*.7+u*.12}),this.blink-=e,this.blink<0&&(this.blink=_t()<.2?.32:Z(1.8,5));let p=this.asleep||this.doze?.08:this.joy>.6?.25:this.blink<.13?.1:this.startled?1.2:1;this.p.eye.forEach(R=>{R.scale.y=Nt(R.scale.y,p,24,e)});let x=1-a,m=(this.hop?yn(ee(f/2))*.32*a:yn(ee(f))*.05*a)+(yn(ee(s.beat))*.13*n.joy+r.hop)*x*(1-u),T=this.p.neck.length?.35:1,v=this.p.neck.length?.45:this.hop?.4:.72,_=this.roll.step(e);if(this.up=Nt(this.up||0,this.gaze,5,e),this.tilt.rotation.set(this.peck*v-this.up*.42+l*.22-n.joy*.08+r.nod*.5+u*.06,r.yaw*.5*T,(this.hop?0:ee(f)*this.waddle*a)+ee(t*5)*this.shake*.05+ee(s.beat)*n.joy*.09*x+r.roll*T+_-this.glide*.16*ee(t*1.7)),this.tilt.position.y=this.hip+m-this.peck*(this.p.neck.length?.03:.06)-u*(this.p.leg.length?.27:0),this.seated){this.wob=Nt(this.wob,this.joy*.45,1.3,e),n.wob=Nt(n.wob,this.wob,7,e),s.rock+=e*(1.8+n.wob*2.4);let R=this.startled&&!this.held?1-.5*Ns(t*.28%1,.3):u*.32;this.duck=Nt(this.duck,R,6,e);let C=(.04+n.wob*.2)*(1-u*.7);this.tilt.rotation.set(ee(s.rock*.8+1)*C*.45+this.peck*.2-this.up*.12,0,ee(s.rock)*C+_),this.p.sit.forEach(O=>{var b;O.position.y=((b=O.userData).y??(b.y=O.position.y))-this.duck*.42+ee(s.beat)*.018+xt(0,r.up)*1.2+r.hop*.8,O.rotation.set(this.peck*.95-this.up*.2+r.nod+u*.12,(ee(t*.7)*.12+r.yaw*1.2)*(1-this.peck)*(1-u),ee(s.rock-.8)*C*.8+r.roll+_*.6+u*.13)})}let E=this.sq.step(e,this.crouch?-.17:0)+ee(s.beat)*(.016+n.joy*.03)*(1-u)+ee(s.sleep)*.045*u+r.up-n.scare*.05;this.body.scale.set(1-E*.55,1+E,1-E*.55),this.perch=Nt(this.perch,this.tub==="in"?.26:0,14,e),this.held||(this.root.position.set(this.pos.x,this.y+this.perch,this.pos.z),this.root.rotation.set(0,this.h,0))}},N2=[16237469,15973783,15902601],rl=4862246,Bh={smile:[.02,-.12,.05,.9,0,1],laugh:[.04,-.15,.2,1,.75,1],love:[.045,-.3,.82,1,0,1],care:[.03,-.3,.3,.7,.1,1.05],wow:[.07,-.1,-.1,.4,.6,1.1],bored:[-.015,.12,.42,-.55,0,.95],sly:[-.01,.42,.45,.55,0,.95],hungry:[.03,-.4,.3,-.7,.15,1],drool:[.05,-.05,0,.25,.45,1.25],sip:[.03,0,.75,0,.12,1],sad:[.05,-.5,.3,-.85,0,1.1],yawn:[.05,-.25,.97,0,.95,1],sleepy:[.01,-.1,.62,.2,0,.95],rage:[-.035,.8,-.1,-.35,1,.55],sneak:[-.03,.75,.25,.85,.12,.6],evilgrin:[-.03,.75,.05,1,.8,.6],dizzy:[.05,-.4,.55,-.3,.35,.5]};function U2(){let i=Object.assign(document.createElement("canvas"),{width:64,height:64}),e=i.getContext("2d");e.fillStyle="#c04a36",e.fillRect(0,0,64,64),e.globalAlpha=.55,e.fillStyle="#66261f";for(let n of[4,36])e.fillRect(n,0,14,64),e.fillRect(0,n,64,14);e.globalAlpha=.8,e.fillStyle="#e8a37a";for(let n of[26,58])e.fillRect(n,0,3,64),e.fillRect(0,n,64,3);let t=new Js(i);return t.colorSpace=zn,t.wrapS=t.wrapT=yo,(n,s)=>{let r=t.clone();return r.repeat.set(n,s),new wn({map:r,roughness:.9})}}var ol=.27,Qp=.26,em=.33,Vf=.33,al=.72,F2=ye(0,1.7,9),tm=ye(0,-1,0),tn=ye(),Fn=ye(),Wf=ye(),Hh=ye();function Xf(i,e,t,n){let{a:s,b:r,up:o,lo:a,end:l}=i;tn.copy(t).sub(e);let h=Je(tn.length(),.06,s+r-.002);tn.normalize();let f=Je((s*s+h*h-r*r)/(2*s*h),-1,1);Fn.copy(n).addScaledVector(tn,-n.dot(tn)).normalize(),Hh.copy(e).addScaledVector(tn,s*f).addScaledVector(Fn,s*Wr(1-f*f)),Wf.copy(e).addScaledVector(tn,h),o.position.copy(e),o.quaternion.setFromUnitVectors(tm,Fn.copy(Hh).sub(e).normalize()),a.position.copy(Hh),a.quaternion.setFromUnitVectors(tm,Fn.copy(Wf).sub(Hh).normalize()),l.position.copy(Wf)}var Jf=class{constructor(e,t=!1){this.stage=e,this.aunt=t,this.hi=0,this.shoulder=ye(t?.222:.25,.5,0);let n=e===1,s=e===3,r=.011,o=N2[e-1];this.root=et(),this.fall=et(),this.root.add(this.fall),this.torso=et(),this.head=et(),this.fall.add(this.torso);let a=U2(),l=14207398,h=4682655,f=n?h:4541274,u=(H,W)=>n?a(H,W):null,p=(H,W,Y)=>{let X=Xe(H,l,{jitter:.008});if(n){let te=new Pt(H.index?H.toNonIndexed():H,u(W,Y));return te.geometry.computeVertexNormals(),te.castShadow=te.receiveShadow=!0,te.userData.keep=!0,te}return X},x=(H,W,Y,X)=>I(Xe(new lt(H,W,Y,9),X,{jitter:.008}),0,-Y/2,0),m=et();m.add(p(new xi([[0,-.03],[.215,-.03],[.235,.1],[.225,.28],[.265,.45],[.23,.56],[.1,.62],[0,.62]].map(([H,W])=>new Se(H,W)),14).scale(1,1,.86),6,3)),m.add(I(Xe(new lt(.09,.1,.14,9),o,{jitter:0}),0,.64,0));let T=(H,W,Y,X,te,Q,ne)=>{for(let be=0;be<Q;be++){let Ue=te*2/Q,ce=Xe(new lt(H,W,Y,1,1,!0,-te+be*Ue,Ue).scale(1,1,.9),ne(be),{jitter:0,extra:{side:Kt}});m.add(I(ce,0,X,0))}};if(n){T(.25,.25,.2,.09,ct,14,()=>h),T(.268,.25,.26,.31,.78,5,()=>h),m.add(I(Le(.17,.12,.025,3827354),0,.33,.24,.05),I(Le(.17,.02,.03,15978374),0,.385,.245,.05));for(let H of[-.14,.14])m.add(Rt([H,.42,.215],[H*1.05,.6,.06],.028,3827354),Rt([H*1.05,.6,.06],[H*.7,.2,-.215],.028,3827354),I(rn(.026,16764757),H,.42,.24))}else{T(.226,.23,.12,.02,ct,12,()=>f);let H=16644851,W=15656922;T(.268,.258,.32,.32,.72,5,()=>H);for(let Y of[-1,1])m.add(Rt([Y*.16,.47,.2],[Y*.09,.64,.02],.016,W),Rt([Y*.2,.17,.155],[Y*.05,.17,-.215],.016,W),I(_e(.09,.04,.025,H,{detail:1}),Y*.08,.17,-.235,0,0,Y*.5));s&&m.add(I(ar(.085,15221039),0,.34,.235,.04)),this.skirt=bi("skirt",0,.17,0);for(let Y=0;Y<6;Y++){let X=.31666666666666665;this.skirt.add(I(Xe(new lt(.262,s?.36:.33,.44,1,2,!0,-.95+Y*X,X).scale(1,1,.92),Y%2?W:H,{jitter:0,extra:{side:Kt}}),0,-.22,0))}this.skirt.add(I(Le(.2,.11,.02,W),0,-.13,.275,-.12)),m.add(this.skirt)}if(this.chest=ln(m,{ink:r}),this.torso.add(m),t){let H=W=>1+.1*Math.exp(-(((W-.02)/.1)**2))-.17*Math.exp(-(((W-.27)/.12)**2))-.12*Math.exp(-(((W-.52)/.12)**2));m.children.forEach(W=>{if(!W.isMesh)return;let Y=W.geometry.attributes.position;for(let X=0;X<Y.count;X++){let te=H(Y.getY(X));Y.setXYZ(X,Y.getX(X)*te,Y.getY(X),Y.getZ(X)*te)}Y.needsUpdate=!0}),this.skirt&&this.skirt.scale.set(.96,1,.96)}let v=(H,W,Y,X,te,Q)=>([X,te,Q].forEach(ne=>{ln(ne,{ink:r}),H.add(ne)}),{a:W,b:Y,up:X,lo:te,end:Q}),_=H=>{let W=et(),Y=et(),X=et(),te=n?ol:ol*.62;W.add(I(p(new lt(.088,n?.08:.092,te,9),3,1.4),0,-te/2,0),I(p(new gn(.094,1),2,1),0,0,0)),n?W.add(I(Xe(new lt(.088,.088,.06,9),14854264,{jitter:0}),0,-ol+.02,0)):W.add(x(.062,.056,ol,o)),Y.add(rn(.058,o,.8),x(.056,.045,Qp,o)),X.add(I(_e(.062,.068,.056,o,{detail:2,jitter:.004}),0,-.02,0));for(let Q=0;Q<4;Q++)X.add(I(_e(.018,.038,.02,o,{detail:1,jitter:0}),-.036+Q*.024,-.075,.018));return X.add(I(_e(.02,.036,.022,o,{detail:1,jitter:0}),H*-.058,-.03,.03,0,0,H*-.6)),v(this.torso,ol,Qp,W,Y,X)},E=()=>{let H=et(x(.115,.098,em,f)),W=et(rn(.098,f,.9),x(.098,.088,Vf-.05,f),I(Xe(new lt(.102,.105,.06,9),n?11127782:9143688,{jitter:.01}),0,-Vf+.08,0)),Y=et();return n&&H.add(I(Le(.1,.1,.02,13998690),.01,-.24,.105,0,0,.2)),Y.add(I(_e(.088,.07,.15,8013099,{detail:2}),0,-.035,.05),I(Le(.15,.03,.27,5122844),0,-.095,.05),I(Xe(new lt(.078,.085,.1,9),8013099),0,.02,0)),v(this.fall,em,Vf,H,W,Y)};this.arms=[_(-1),_(1)],this.legs=[E(),E()],t&&(this.arms.forEach(({up:H,lo:W,end:Y})=>{for(let X of[H,W])X.scale.set(.84,1,.84);Y.scale.setScalar(.9)}),this.legs.forEach(({up:H,lo:W})=>{H.scale.set(.95,1,.95),W.scale.set(.9,1,.9)})),this.eyes=[],this.brows=[],this.makeHead(n,s,o,r),this.head.traverse(H=>{H.receiveShadow=!1}),this.torso.add(this.head),this.head.position.set(0,.67,.015),this.head.scale.setScalar(1.24),this.items={};let R=(H,W,Y)=>{ln(Y,{ink:.008}),Y.visible=!1,this.arms[W].end.add(Y),this.items[H]=Y},C=et(Hr([[0,0],[.1,.01],[.17,.08],[.195,.16],[.17,.16],[.14,.09]],9264184,10,{extra:{side:Kt}}),I(_e(.165,.07,.165,16238145,{detail:2}),0,.125,0));for(let H=0;H<12;H++)C.add(I(_e(.02,.02,.02,16768890,{detail:0}),(bt(H,1,8)-.5)*.22,.185,(bt(H,2,8)-.5)*.22));R("bowl",0,I(C,.05,-.07,.07));let O=et(Xe(new lt(.12,.14,.24,10),5223656),Xn([0,-.06,.12],[0,.15,.36],.036,.026,5223656),I(Xe(new lt(.065,.03,.05,8),3839176),0,.17,.38,.85));O.add(I(Xe(new Hn(.1,.016,5,10,ct),3839176,{jitter:0}),0,.11,0,0,ct/2)),R("can",1,I(O,0,-.2,.02));let b=et();for(let H=0;H<6;H++)b.add(I(_e(.032,.032,.032,H%2?15963027:15235192,{detail:1}),ee(H*1.1)*.03,-.05-H*.042,.02));R("worm",1,b),R("spoon",1,I(et(Rt([0,-.12,0],[0,.3,0],.018,11039039),I(_e(.062,.088,.03,12421200,{detail:1}),0,.36,0)),0,0,.03,0,0,-2.6)),R("cup",1,I(et(Xe(new lt(.065,.055,.14,10),15227466,{jitter:.004}),I(Xe(new lt(.055,.055,.01,10),12577019,{jitter:0}),0,.068,0)),0,.02,.075));let d=et(I(Le(.2,.28,.03,13124666),-.1,0,0,0,.3),I(Le(.2,.28,.03,13124666),.1,0,0,0,-.3),I(Le(.18,.25,.03,16775400),-.095,0,.018,0,.3),I(Le(.18,.25,.03,16775400),.095,0,.018,0,-.3));d.add(I(_e(.045,.04,.012,16777215,{detail:1}),.1,0,-.022,0,-.3),I(_e(.025,.025,.012,16777215,{detail:1}),.128,.05,-.028),I(_e(.012,.016,.01,16767053,{detail:0}),.15,.048,-.034)),R("book",0,I(d,.12,.03,.05,-.35,ct));let w=et(Rt([0,-.08,0],[0,.2,0],.022,3486268),I(Xe(new lt(.19,.155,.065,14),4933973,{jitter:0}),0,.38,0,ct/2),I(Xe(new lt(.155,.155,.012,14),7697023,{jitter:0}),0,.38,.032,ct/2));R("pan",0,I(w,0,0,.02));let G=new Pi([[-.035,0],[.045,0],[.045,.22],[-.028,.34]].map(([H,W])=>new Se(H,W)));R("knife",1,I(et(Rt([0,-.07,0],[0,.09,0],.022,3877434),I(Xe(new Wi(G,{depth:.016,bevelEnabled:!1}),15134452,{jitter:0}),0,.09,-.008)),0,0,.02)),R("key",1,I(et(I(Xe(new Hn(.05,.015,5,12),de.gold,{jitter:0}),0,-.13,0),Rt([0,-.18,0],[0,-.32,0],.014,de.gold),I(Le(.05,.03,.014,de.gold),.025,-.3,0)),0,0,.03));let N=et(Rt([0,0,-.62],[0,0,.66],.078,7309898),Rt([0,0,.6],[0,0,.72],.098,5136950),Xn([0,0,-.58],[0,0,-.74],.08,.12,5136950),Rt([0,0,.12],[0,0,.18],.084,15978374),I(Le(.05,.17,.07,3817810),0,-.13,.1),I(Le(.07,.11,.15,3817810),-.1,.08,.2),I(Le(.075,.07,.02,6746367),-.1,.09,.29));ln(N,{ink:.008}),N.visible=!1,N.scale.setScalar(1.1),I(N,.16,.58,.12),this.torso.add(N),this.items.tube=N,this.aimUp=.6,this.kick=0;let V=12088122,U=et(I(Xe(new lt(.175,.175,.085,14),V,{jitter:0}),-.12,0,0,ct/2),I(Xe(new lt(.13,.13,.085,12),V,{jitter:0}),.09,0,0,ct/2),I(Xe(new lt(.16,.16,.01,14),15117154,{jitter:0}),-.12,0,.042,ct/2),I(Xe(new lt(.115,.115,.01,12),15117154,{jitter:0}),.09,0,.042,ct/2),I(Xe(new lt(.05,.05,.012,10),4860958,{jitter:0}),0,0,.044,ct/2),I(Le(.42,.042,.03,6043686),.38,0,.04),I(Le(.12,.07,.03,V),.63,0,.03),I(Le(.03,.09,.02,4860958),-.18,0,.05));ln(U,{ink:.008}),I(U,0,.24,.32,0,-.12,.33),U.visible=!1,this.torso.add(U),this.items.guitar=U;let F=et(Xn([0,0,-.08],[0,0,.72],.014,.009,8213046));ln(F,{ink:.005}),this.marsh=new Pt(new lt(.055,.055,.09,10).rotateX(ct/2),new wn({color:16777215})),this.marsh.position.z=.71,F.add(this.marsh),I(F,.15,.2,.38,-.12),F.visible=!1,this.torso.add(F),this.items.stick=F,this.root.traverse(H=>{H.isMesh&&(H.frustumCulled=!1)}),Object.assign(this,{pos:ye(),h:0,v:0,phase:0,goal:null,act:"idle",at:0,face:"smile",f:[...Bh.smile],look:null,talk:0,blink:2,down:0,wild:0}),this.cur={hip:al,lean:0,twist:0,roll:0,hx:0,hy:0,hz:0,L:ye(-.34,0,.06),R:ye(.34,0,.06),gx:0,gz:0,kneel:0,sit:0}}makeHead(e,t,n,s){let r=this.head,o=et(),a=et(),l=new gn(1,5),h=l.attributes.position;for(let d=0;d<h.count;d++){let w=h.getX(d),G=h.getY(d),N=h.getZ(d),V=G<0?1+G*.2:1;h.setXYZ(d,w*.272*V,.29+G*(G<0?.285:.3),N*.262*V)}let f=new Pt(l,new wn({color:n}));l.computeVertexNormals();let u=new gn(1,5).attributes.position;for(let d=0;d<h.count;d++){let w=ye(u.getX(d)/.272,u.getY(d)/.29,u.getZ(d)/.262).normalize();l.attributes.normal.setXYZ(d,w.x,w.y,w.z)}o.add(f),this.surface=(d,w)=>p(d,w);let p=(d,w)=>{let G=(w-.29)/(w<.29?.285:.3),N=G<0?1+G*.2:1;return Wr(xt(.02,1-G*G-(d/(.272*N))**2))*.262*N};for(let d of[-1,1])o.add(I(_e(.04,.072,.052,n,{detail:2,jitter:.003}),d*.278,.28,0,0,0,d*-.15),I(_e(.02,.042,.02,14916216,{detail:1,jitter:0}),d*.292,.28,.025));o.add(I(_e(.285,.21,.275,rl,{detail:2,jitter:.015}),0,.42,-.035),I(_e(.268,.25,.17,rl,{detail:2,jitter:.015}),0,.31,-.13));let x=(d,w,G,N)=>{let V=fn(N,G,4,new rt(rl).offsetHSL(0,0,(bt(G,N,w.x)-.4)*.06).getHex(),{jitter:.006});V.position.copy(w).addScaledVector(d,G*.3),V.quaternion.setFromUnitVectors(ye(0,1,0),d),o.add(V)},m=e?[]:t?[[.5,.2,9,.3,1.5],[.56,.11,6,.36,2.2],[.42,.255,11,.24,.8]]:[[.51,.19,9,.17,-.15],[.58,.1,6,.2,.12],[.42,.255,11,.14,-.7]],T=t?.25:.75,v=t?.085:.08;m.forEach(([d,w,G,N,V],U)=>{for(let F=0;F<G;F++){let H=F/G*ct*2+U*.4;U===2&&pt(H)>.45||x(ye(ee(H)+T+(bt(F,U,1)-.5)*.7,V+(bt(F,U,2)-.5)*.4,pt(H)+(bt(F,U,3)-.5)*.5).normalize(),ye(ee(H)*w,d,pt(H)*w-.03),N*(.8+bt(F,U,4)*.5),v)}});for(let d=0;d<7;d++){let w=-.2+d*.066,G=d<3?-.5:.35;x(ye(G+(bt(d,6,1)-.5)*.5,t?-.35:-1,t?.75:.3).normalize(),ye(w,.5,Wr(xt(.01,.07-w*w))-.02),.15+bt(d,6,2)*.05,e?.05:.062)}a.add(I(_e(.036,.042,.05,new rt(n).offsetHSL(0,.03,-.045).getHex(),{detail:2,jitter:0}),0,.215,p(0,.215)+.02));for(let d of[-.165,.165])a.add(I(_e(.042,.027,.012,t?14243135:16095878,{detail:2,jitter:0}),d,.17,p(d,.17)-.002,0,d*3));let _=.108,E=.29,R=p(_,E),C=2958119;for(let d of[-1,1]){let w=new Pt(new Hn(.098,.0115,8,26),new wn({color:C}));a.add(I(w,d*_,E,R+.052,0,d*.12),Rt([d*(_+.095),E+.02,R+.03],[d*.283,E+.03,.02],.0095,C,5))}if(a.add(Rt([-.018,E+.02,R+.062],[.018,E+.02,R+.062],.0105,C,5)),e){let w=et(),G=Xe(new lt(.47,.49,.03,20,1),15779685,{jitter:.03,tint:.14});w.add(G,I(Xe(new lt(.2,.268,.21,12),15779685,{tint:.12}),0,.11,0),I(_e(.2,.045,.2,15779685,{detail:1}),0,.21,0),I(Xe(new lt(.262,.274,.055,14),11551535,{jitter:0}),0,.045,0));for(let N=0;N<22;N++){let V=N/22*ct*2;w.add(I(fn(.012,.09,3,16768916,{jitter:0}),ee(V)*.485,0,pt(V)*.485,ct/2,0,-V+(bt(N,1,1)-.5)))}o.add(I(w,0,.475,-.03,-.13,0,.05));for(let N=0;N<9;N++){let V=ct*.62+N/8*ct*.76;x(ye(ee(V)*.5,-.8,pt(V)*.4).normalize(),ye(ee(V)*.25,.32,pt(V)*.24-.03),.13,.05)}}this.aunt&&this.longHair(e,t,o),ln(o,{ink:s*.7}),ln(a),r.add(o,a),this.eyes=[-1,1].map(d=>{let w=I(et(),d*_,E,R-.012);w.rotation.y=d*.2,w.scale.z=.62;let G=rn(.079,t?16773356:16777215,.3);if(w.add(G),t)for(let H=0;H<7;H++){let W=H*.9+d,Y=(X,te)=>{let Q=pt(te)*X,ne=ee(te)*X;return[Q,ne,Wr(xt(0,.0063-Q*Q-ne*ne))]};w.add(Rt(Y(.074,W),Y(.056,W+.12),.0028,14169644,4),Rt(Y(.056,W+.12),Y(.042,W-.05),.002,14169644,4))}let N=et(I(rn(.04,7028518,.3),0,0,0),I(rn(.029,1905174,.2),0,0,.022),I(new Pt(new yi(.0125,10,8),new mn({color:16777215})),.016,.02,.043));w.add(N);let V=new wn({color:new rt(n).offsetHSL(0,0,-.03),side:Kt,roughness:.8}),U=new Pt(new yi(.0865,18,10,0,ct*2,0,ct/2),V),F=new Pt(U.geometry,V);return w.add(U,F),r.add(w),{e:w,pupil:N,lid:U,low:F}}),this.brows=[-1,1].map(d=>{let w=I(et(_e(.075,t?.024:.018,.02,rl,{detail:2,jitter:.003})),d*.112,.42,p(.112,.4)+.045);return ln(w),r.add(w),w});let O=14,b=d=>{let w=new Mn;w.setAttribute("position",new In(new Float32Array((O+1)*2*3),3));let G=[];for(let V=0;V<O;V++)G.push(V*2,V*2+1,V*2+2,V*2+1,V*2+3,V*2+2);w.setIndex(G);let N=new Pt(w,new mn({color:d,side:Kt}));return r.add(N),N};this.mouth={N:O,inside:b(5903894),tongue:b(14704730),teeth:b(16777215),lipT:b(8138792),lipB:b(8138792)}}longHair(e,t,n){let s=a=>new rt(rl).offsetHSL(0,0,(bt(a,9,2)-.4)*.05).getHex(),r=e?0:t?1:.55,o=(a,l,h,f,u,p,x=0)=>{let m=x+(bt(p,7,1)-.5)*.5*r,T=f*(1+(bt(p,7,2)-.5)*.35*r),v=et(I(_e(u,T*.5,u*.8,s(p),{detail:2,jitter:.006}),0,-T*.45,0),I(fn(u*.72,T*.36,5,s(p),{jitter:.004}),0,-T*.95,0,ct));a.add(I(v,l,0,h,0,0,m))};this.mane=bi("mane",0,.36,-.13),this.strands=bi("strands",0,.36,.02);for(let a=0;a<7;a++){let l=(a-3)/3;o(this.mane,l*.225,-.1+l*l*.1,.74-yn(l)*.06,.088,a,l*(.08+r*.22))}for(let a=0;a<4;a++){let l=(a-1.5)/1.5;o(this.mane,l*.14,-.15,.6,.075,a+10,l*.1*(1+r*2))}for(let a of[-1,1])o(this.strands,a*.262,.07,.6,.05,a+20,a*(.03+r*.12)),o(this.strands,a*.278,-.02,.64,.06,a+30,a*(.06+r*.2));n.add(this.mane,this.strands)}setMouth(e,t,n=1){let{N:s,inside:r,tongue:o,teeth:a,lipT:l,lipB:h}=this.mouth,f=.118,u=(.108+xt(0,e)*.02-t*.012)*n,p=(x,m,T,v,_,E)=>{let R=x.geometry.attributes.position;R.setXYZ(m*2,T,v,this.surface(T,v)+E),R.setXYZ(m*2+1,T,_,this.surface(T,_)+E),R.needsUpdate=!0};for(let x=0;x<=s;x++){let m=x/s*2-1,T=m*u,v=1-m*m,_=e*.042*(m*m-.5),E=f+_+t*.018*v,R=f+_-t*.12*Wr(xt(0,v)),C=.0085*(1-m*m*.5);p(r,x,T,E,R,.007),p(o,x,T,Ce(E,R,.62+m*m*.3),R,t>.3?.009:-.05),p(a,x,T,E,Ce(E,R,Je(t*1.2)*.3),t>.18?.0105:-.05),p(l,x,T,E+C,E-C,.012),p(h,x,T,R+C,R-C,t>.05?.012:.0115)}}go(e,t,n){this.goal={x:e,z:t,speed:n}}get busy(){return!!this.goal}do(e,t){this.act=e,this.at=0,t&&(this.face=t)}hold(...e){Object.entries(this.items).forEach(([t,n])=>{n.visible=e.includes(t)})}greet(e){return this.hi>0?!1:(this.hi=1.5,this.feel=e,!0)}world(e,t,n){return this.torso.localToWorld(ye(e,t,n))}update(e,t){if(this.at+=e,this.goal){let b=this.goal.x-this.pos.x,d=this.goal.z-this.pos.z,w=on(b,d);w<.07?this.goal=null:(this.h=Fs(this.h,Vn(b,d),7,e),this.v=Nt(this.v,an(this.goal.speed,w*4+.15),7,e))}this.goal||(this.v=Nt(this.v,0,11,e)),this.pos.x+=ee(this.h)*this.v*e,this.pos.z+=pt(this.h)*this.v*e,this.root.position.set(this.pos.x,0,this.pos.z),this.root.rotation.y=this.h;let n=this.at,s=Je(this.v/.5),r=Je((this.v-1.1)/1),o=.17+this.v*.085,a=this.act==="sneak";this.phase+=this.v*e/(o*4);let l=this.phase*ct*2,h=ee(l),f=ee(t*2)*.006,u={hip:al-.015+f,lean:.03+s*.04+r*.24,twist:h*.12*s,roll:0,hx:0,hy:0,hz:0,sit:0,L:ye(-.33-s*.01,0+s*.06+r*.16,.07-h*(.17+r*.15)*s),R:ye(.33+s*.01,0+s*.06+r*.16,.07+h*(.17+r*.15)*s),kneel:0,rate:11},p=()=>u.L.set(-.2,.2,.33),x=ee(t*3);switch(this.act){case"bowl":p();break;case"scatter":{p();let b=n%1.25/1.25;if(u.lean=.12,u.hx=-.05,b<.35)u.R.set(-.04,.36,.36);else{let d=ii((b-.35)/.35);u.R.set(Ce(-.04,.5,d),Ce(.42,.14,d),Ce(.42,.42,d)),u.twist=Ce(.25,-.35,d)}u.rate=14;break}case"pour":u.R.set(.22,.26,.46),u.L.set(-.3,.1,.2),u.lean=.2,u.roll=-.06,u.hx=.15;break;case"offer":u.hip=.52,u.kneel=.7,u.lean=.28,u.R.set(.1,.24,.5+x*.015),u.L.set(-.24,.02,.26);break;case"lift":{let b=1-ii(n/.9-.45);u.hip=Ce(al,.6,b),u.lean=.72*b,u.hx=-.25*b,u.L.set(-.2,.12,.36),u.R.set(.2,.1,.38);break}case"cuddle":{let b=n*.62%1,d=Je(b/.7),w=b>.7?ee((b-.7)/.3*ct):0;u.L.set(.06,.03,.4),u.R.set(.22+w*.05,Ce(.62,.3,b>.7?1-(b-.7)/.3:d),.5+w*.05),u.roll=ee(n*1.3)*.05,u.hz=-.14+ee(n*1.3)*.05,u.hx=.2,u.lean=-.07;break}case"strum":{let b=n*7;u.sit=1,u.lean=.05,u.L.set(-.12+ee(b)*.02,.2+ee(b)*.075,.43),u.R.set(.4-qf(n/1.7)%3*.05,.42-qf(n/1.7)%3*.02,.35),u.roll=ee(n*1.75)*.05,u.hz=ee(n*1.75)*.13,u.hx=.08;break}case"roast":u.sit=1,u.lean=.12,u.R.set(.15,.2,.36),u.L.set(-.22,.08,.3),u.roll=x*.012,u.hx=.1;break;case"munch":{let b=Je(n/.6);u.sit=1,u.R.set(Ce(.2,.05,b),Ce(.3,.7,b)+xt(0,ee(n*5))*.015,.33),u.L.set(-.24,.06,.28),u.hz=x*.04,u.lean=0;break}case"toss":{let b=ii((n-.45)/.25);u.sit=1,u.R.set(Ce(.42,.3,b),Ce(.6,.5,b),Ce(-.05,.48,b)),u.L.set(-.24,.06,.28),u.lean=.12*b,u.rate=16;break}case"yawn":{let b=Ns(n/2.4,.3);u.L.set(-.34-b*.12,Ce(.05,.98,b),.06),u.R.set(Ce(.33,.1,b),Ce(.05,.62,b),Ce(.08,.34,b)),u.lean=-.1*b,u.hx=-.22*b,u.hz=.08*b,u.rate=7;break}case"wave":u.R.set(.44+ee(n*9)*.08,.92,.12),u.hz=.1;break;case"rub":u.L.set(-.06+pt(n*4)*.07,.14+ee(n*4)*.05,.29),u.R.set(.35,.06,.15),u.lean=.13,u.hx=.25,u.roll=x*.02;break;case"drink":{let b=ii(n/.7)*(n>2.6?1-ii((n-2.6)/.6):1);u.R.set(Ce(.3,.05,b),Ce(.18,.72,b),Ce(.3,.33,b)),u.hx=-.28*b,u.lean=-.05*b;break}case"read":{u.L.set(-.12,.36,.36),u.R.set(.16,.34,.34);let b=ee(n*1.3)>.1;u.hx=b?.02:.32,this.face=b?"sly":"drool";break}case"hide":u.L.set(-.16,.14,-.26),u.R.set(.18,.16,-.24),u.lean=-.06,u.hy=.5,u.hx=-.15,u.roll=ee(n*3)*.04;break;case"stir":u.R.set(.3,.36+ee(n*3)*.02,.3),u.L.set(-.02+pt(n*4)*.05,.14+ee(n*4)*.04,.28),u.hz=x*.05;break;case"chase":u.L.set(-.46,.8+h*.05,-.08),u.R.set(.46,.3-h*.06,.36),u.lean=.3,u.hx=-.22;break;case"sneak":u.hip=.6+yn(h)*.03,u.L.set(-.42,.66,-.02),u.R.set(.3,.26,.42),u.lean=.4,u.hx=-.3,u.roll=h*.08;break;case"shout":u.L.set(-.44,.88+ee(n*16)*.05,.1),u.R.set(.46,.66+ee(n*16+1)*.05,.24),u.lean=.12,u.hx=-.1+ee(n*20)*.02;break;case"aim":{let b=this.aimUp,d=this.kick*.09;u.lean=-.04-this.kick*.12,u.twist=0,u.R.set(.14,.42,.24-d),u.L.set(.08,.47+ee(b)*.27,.22+pt(b)*.27-d),u.hz=.16,u.rate=16;break}case"stoop":u.hip=.46,u.kneel=.8,u.lean=.55,u.R.set(.24,-.12,.36),u.L.set(-.24,.05,.28),u.rate=14;break;case"cheer":{let b=n*9;u.hip=al-.04-yn(ee(b))*.05,u.lean=-.08,u.R.set(.16,.66+ee(b)*.04,.24),u.L.set(-.42,.95+ee(b)*.07,.06),u.hx=-.12,u.roll=ee(b/2)*.05,u.rate=13;break}case"gaze":u.L.set(-.3,.02,.08),u.R.set(.13,.86,.3),u.lean=-.1,u.hx=-.12;break;case"down":u.L.set(-.46,.7,.16),u.R.set(.46,.66,.18),u.hx=-.5+ee(n*3)*.06;break;case"dance":{let b=n*5.2;u.hip=al-.05-yn(ee(b))*.05,u.roll=ee(b)*.14,u.twist=ee(b/2)*.35,u.L.set(-.4,.62+ee(b)*.25,.16),u.R.set(.4,.62-ee(b)*.25,.16),u.hz=-ee(b)*.16;break}case"key":u.R.set(.32+ee(n*6)*.03,.62,.32),u.L.set(-.3,.12,.14),u.hz=.12,u.roll=x*.03;break;default:u.hz=ee(t*.7)*.03,this.items.spoon.visible&&(u.R.set(.35,.06,.15),u.L.set(-.05,.13,.29)),this.items.pan.visible&&(u.L.set(-.36,.3,.26),u.R.set(.36,.24,.3))}if(this.hi>0){this.hi-=e;let b=1.5-this.hi;this.feel==="sad"?(u.hx+=.32,u.hz+=.1,u.lean+=.06):this.feel==="angry"?(u.twist+=ee(b*26)*.09*xt(0,1-b),u.lean+=.1):(u.hip-=.07*xt(0,ee(b*11))*(b<.6?1:0),u.hz+=ee(b*6)*.1),["calm","fond"].includes(this.feel)&&["idle","bowl","gaze","rub"].includes(this.act)&&!this.items.knife.visible&&!this.items.tube.visible&&(u.R.set(.44+ee(b*11)*.08,.92,.12),u.rate=14)}let m=this.cur,T=u.rate;u.sit&&(u.hip=.37+f);for(let b of["sit","hip","lean","twist","roll","hx","hy","hz","kneel"])m[b]=Nt(m[b],u[b],T,e);m.L.lerp(u.L,1-Math.exp(-T*e)),m.R.lerp(u.R,1-Math.exp(-T*e));let v=this.hi>0?F2:this.look;if(v){tn.copy(v);let b=tn.x-this.pos.x,d=tn.z-this.pos.z,w=Vn(ee(Vn(b,d)-this.h),pt(Vn(b,d)-this.h)),G=Vn(1.4-tn.y,xt(.35,on(b,d)));m.gx=Nt(m.gx,Je(w,-1.2,1.2),6,e),m.gz=Nt(m.gz,Je(G,this.act==="gaze"||this.act==="aim"?-.95:-.4,.45),6,e)}else m.gx=Nt(m.gx,ee(t*.43)*.35,2,e),m.gz=Nt(m.gz,.05,2,e);let _=yn(pt(l))*(.02+r*.05)*s;if(this.torso.position.set(0,m.hip-.02+_-s*.015,0),this.torso.rotation.set(m.lean,m.twist,m.roll),this.head.rotation.set(m.hx-m.lean*.7+m.gz*.4,m.hy+m.gx*.5-m.twist-Je(Vn(ee(this.h),pt(this.h)),-1,1)*.32,m.hz-m.roll*.5),Xf(this.arms[0],tn.clone().copy(this.shoulder).setX(-this.shoulder.x),m.L,ye(-.75,-.6,-.5)),Xf(this.arms[1],this.shoulder,m.R,ye(.75,-.6,-.5)),this.arms.forEach((b,d)=>{let w=this.act==="pour"?.75:0;b.end.rotation.set(-m.lean+(d?w:0)+(this.act==="drink"&&d?-m.hx*-3.2:0),d?-.1:.1,this.act==="chase"||this.act==="shout"||this.act==="sneak"?d?-.25:.35:0)}),this.kick=Nt(this.kick,0,7,e),this.items.tube.rotation.x=this.act==="cheer"?-1.15+ee(this.at*9)*.12:-this.aimUp-this.kick*.2,this.items.tube.position.z=.12-this.kick*.1,this.legs.forEach((b,d)=>{let w=d?1:-1,G=((this.phase+(d?.5:0))%1+1)%1,N=Ce(.6,.38,r),V,U=0,F=0;if(G<N)V=Ce(o,-o,G/N);else{let W=(G-N)/(1-N);V=Ce(-o,o,ii(W)),U=ee(W*ct)*(.09+r*.2+(a?.12:0)),F=ee(W*ct)*(.5+r*.7)*(W<.6?1:.2)}V*=s,U*=s,m.kneel>.02&&(V=Ce(V,d?.2:-.3,m.kneel),U=Ce(U,d?0:.03,m.kneel),F=d?F:Ce(F,1.2,m.kneel)),this.act==="dance"&&(U=xt(0,ee(n*5.2+(d?ct:0)))*.12),m.sit>.02&&(V=Ce(V,.4,m.sit),U=Ce(U,0,m.sit));let H=ye(w*.115,m.hip-.02+_,0);Xf(b,H,ye(w*(.13+(this.act==="dance"?.05:0)),.12+U,V),ye(w*(.12+m.sit*.2),m.sit*1.2,1)),b.end.rotation.x=F}),this.mane){let b=this.head.rotation,d=xt(0,-m.lean)+this.v*.12,w=ee(t*1.7)*.025+ee(l*2)*.05*s;this.mane.rotation.x=Nt(this.mane.rotation.x,Je(-b.x+d,-.5,.7),7,e),this.mane.rotation.z=Nt(this.mane.rotation.z,-b.z*.8+w,7,e),this.strands.rotation.x=-b.x*.8,this.strands.rotation.z=-b.z*.6}this.skirt&&(this.skirt.rotation.x=Nt(this.skirt.rotation.x,-m.lean*.7-s*.12-r*.2+ee(l*2)*.06*s,9,e)),this.fall.rotation.x=this.down*1.42,this.fall.position.set(0,this.down*.12,this.down*-.55);let E=this.hi>0?Bh[{fond:"love",angry:"rage",sad:"sad"}[this.feel]||(this.stage===1?"smile":"bored")]:Bh[this.face]||Bh.smile;this.talk=xt(0,this.talk-e),this.f=this.f.map((b,d)=>Nt(b,E[d],9,e)),this.blink-=e,this.blink<0&&(this.blink=Z(2,5));let R=this.blink<.14&&this.face!=="rage"?1:Je(this.f[2]+ee(t*.9)*.02,-.15,1);this.eyes.forEach(({pupil:b,lid:d,low:w},G)=>{let N=this.face==="rage"?ee(t*31+G)*.003:0,V=this.face==="dizzy";b.position.set(Je(m.gx*.045+(G?-.006:.006),-.034,.034)+N+(V?pt(t*9+G*2)*.025:0),Je(-m.gz*.035,-.028,.028)+(V?ee(t*9+G*2)*.025:0),.081-.037*this.f[5]),b.scale.setScalar(this.f[5]),d.rotation.x=Ce(-.75,1.15,R),w.rotation.x=ct+Ce(.9,.35,xt(0,R))+(this.f[3]>.5?-.22:0),d.visible=R>-.1}),this.brows.forEach((b,d)=>{let w=d?1:-1;b.position.y=.412+this.f[0],b.position.x=w*(.112-xt(0,this.f[1])*.014),b.rotation.z=w*this.f[1]*.75,b.rotation.y=w*.3}),this.lid=R;let C=this.talk?yn(ee(t*13))*.45:0,O=this.face==="rage"?ee(t*17)*.08:0;this.open=Je(xt(this.f[4]+O,C),0,1.1),this.setMouth(this.f[3],this.open,this.act==="drink"?.55:1)}},jf=class{constructor(e,t){this.k={};let n=new Pi;n.moveTo(0,-.5),n.bezierCurveTo(-.9,.05,-.5,.65,0,.25),n.bezierCurveTo(.5,.65,.9,.05,0,-.5);let s={chip:new ri(.11,.11,.11),grain:new gn(.028,0),drop:new gn(.024,0).scale(1,1.7,1),dust:new gn(.1,1),feather:new gn(.06,0).scale(.45,1.3,.14),heart:new Wi(n,{depth:.18,bevelEnabled:!1}).scale(.13,.13,.13),star:ar(.075,16777215).geometry,fly:new gn(.022,0),snow:new gn(.07,0),leaf:new gn(.06,0).scale(1,.25,.6),spark:new gn(.018,0),marsh:new gn(.05,1),note:nl([new yi(.05,8,6).scale(1.2,.85,.6).toNonIndexed(),new ri(.018,.2,.018).translate(.05,.1,0).toNonIndexed(),new ri(.08,.04,.018).rotateZ(-.5).translate(.085,.18,0).toNonIndexed()]),zed:nl([[0,.5,.9,0],[0,0,1.15,.86],[0,-.5,.9,0]].map(([r,o,a,l])=>new ri(a,.2,.12).rotateZ(l).translate(r,o,0))).scale(.13,.13,.13)};for(let[r,o,a,l]of t){let h=new Cs(s[r],new(l?mn:wn)({color:a,transparent:r==="dust",opacity:r==="dust"?.55:1,depthWrite:r!=="dust"}),o);r==="dust"&&ds(h.material),h.frustumCulled=!1,h.count=0,h.castShadow=r==="grain",e.add(h),this.k[r]={m:h,n:o,list:[]}}this.o=new Bn}add(e,t,n,s,r,o,a,l,h={}){let f=this.k[e];f.list.length>=f.n&&f.list.shift(),f.list.push({x:t,y:n,z:s,vx:r,vy:o,vz:a,life:l,age:0,g:9,size:1,spin:Z(-5,5),r:Z(0,6),...h})}update(e){for(let{m:t,list:n}of Object.values(this.k)){for(let s=n.length-1;s>=0;s--){let r=n[s];if(r.age+=e,r.age>r.life||r.gone){n.splice(s,1);continue}if(r.vy-=r.g*e,r.drag){let o=Math.exp(-r.drag*e);r.vx*=o,r.vy*=o,r.vz*=o}r.x+=r.vx*e+(r.sway?ee(r.age*5+r.r)*r.sway*e:0),r.y+=r.vy*e,r.z+=r.vz*e,r.r+=r.spin*e,r.y<.03&&r.g>0&&(r.y=.03,r.vx*=.3,r.vz*=.3,r.vy=r.vy<-1?-r.vy*.25:0,r.spin=0,r.landed=!0,r.splash&&(r.gone=!0))}t.count=n.length,n.forEach((s,r)=>{let o=an(1,s.age*7)*an(1,(s.life-s.age)*4),a=s.size*(s.grow?1+s.age*s.grow:1)*xt(.01,o);this.o.position.set(s.x,s.y,s.z),this.o.rotation.set(s.flat?0:s.r,s.flat?ee(s.r)*.4:s.r*.7,s.flat?ee(s.r*.7)*.25:0),this.o.scale.setScalar(a),this.o.updateMatrix(),t.setMatrixAt(r,this.o.matrix)}),t.instanceMatrix.needsUpdate=!0}}},nm={alt:-14,top:330274,mid:923712,low:1978984,sun:10336501,power:1.05,sky:5599416,earth:2634586,fill:.95,fog:1582671,front:.85},im=[{alt:38,top:4169702,mid:10214648,low:15661294,sun:16773846,power:3.3,sky:13626111,earth:15912858,fill:1.6,fog:13626101,front:.95},{alt:62,top:2064344,mid:7128310,low:14086911,sun:16777215,power:3.6,sky:12904191,earth:15388832,fill:1.6,fog:12904698,front:.9}],Kf={am:[nm,{alt:-9,top:1189978,mid:3107482,low:8368312,sun:10141928,power:.6,sky:8037580,earth:4479084,fill:1.15,fog:4484240,front:.95},{alt:-3.5,top:3824796,mid:15769780,low:7375036,sun:16762048,power:.7,sky:12891356,earth:9206936,fill:1.4,fog:11052232,front:1},{alt:2,top:6065872,mid:16762032,low:12101844,sun:16757896,power:2.5,sky:15256792,earth:14198920,fill:1.4,fog:14467276,front:.85},{alt:12,top:5943526,mid:12577006,low:16774364,sun:16771520,power:3,sky:14217460,earth:14996640,fill:1.55,fog:14479596,front:.85},...im],pm:[{...nm,alt:-17},{alt:-13,top:594752,mid:1321584,low:2770576,sun:9480436,power:.9,sky:4481224,earth:2108514,fill:1,fog:1847412,front:.88},{alt:-10,top:1056874,mid:2312364,low:5273812,sun:9348344,power:.75,sky:4219108,earth:2635400,fill:1.12,fog:2771104,front:.9},{alt:-7,top:2434684,mid:5588660,low:10513092,sun:11049720,power:.65,sky:7100644,earth:4469914,fill:1.22,fog:5589156,front:.95},{alt:-4.5,top:3484030,mid:9191580,low:15492228,sun:15243968,power:.6,sky:11032792,earth:7616652,fill:1.32,fog:8670872,front:1.02},{alt:-2,top:4145296,mid:12082312,low:16745030,sun:16751226,power:.8,sky:14190768,earth:10769512,fill:1.4,fog:12087434,front:1.1},{alt:0,top:3955364,mid:14715516,low:16749112,sun:16744512,power:2.2,sky:13674680,earth:12615772,fill:1.45,fog:14719604,front:1.15},{alt:7,top:4885196,mid:15255452,low:16761962,sun:16758882,power:3,sky:14865612,earth:15247464,fill:1.45,fog:15517846,front:1.15},{alt:18,top:4889310,mid:11853036,low:16770736,sun:16768934,power:3.3,sky:14215410,earth:15779976,fill:1.55,fog:14542556,front:1.1},...im]};for(let i of new Set([...Kf.am,...Kf.pm]))for(let e of["top","mid","low","sun","sky","earth","fog"])i[e]=new rt(i[e]);var O2={hungry:[new rt(16761994),.14],evil:[new rt(13123676),.26]},ll={alt:45,track:.35,south:!0,moon:.4,cloud:.2,rain:0,snow:0,fog:0,storm:!1,wind:.2};function k2(i){let e=new ei(4,4,{type:Mi,samples:4,depthTexture:new Vi(4,4)}),t={map:{value:e.texture},depth:{value:e.depthTexture},res:{value:new Se},sunP:{value:new Se(.7,.6)},k:{value:0},wide:{value:1.8},haze:{value:0},gold:{value:new rt(16756810)}},n=new Pt(new Li(2,2),new _i({uniforms:t,depthTest:!1,depthWrite:!1,vertexShader:"void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`uniform sampler2D map, depth; uniform vec2 res, sunP; uniform float k, wide, haze; uniform vec3 gold;
float dist(vec2 p){ float z = texture2D(depth, p / res).r * 2.0 - 1.0; return 90.0 / (90.5 - z * 89.5); }
void main(){ vec2 p = gl_FragCoord.xy; vec4 c = texture2D(map, p / res); float d = dist(p); vec2 to = sunP * res - p; float far = length(to / res.y); vec2 dir = normalize(to);
  dir = normalize(dir + vec2(-0.25, 0.75)); float rim = 0.0; // light comes from behind and above, a little from the sun's side
  if (d < 60.0) for (int i = 1; i <= 6; i++) { float s = float(i) / 6.0; for (int j = -1; j <= 1; j++) { float a = float(j) * 0.7; vec2 q = mat2(cos(a), sin(a), -sin(a), cos(a)) * dir * wide * s; float gap = dist(p + q) - d; rim += step(0.42 + d * 0.012, gap) * (1.0 - s * 0.75) * (j == 0 ? 1.0 : 0.6); } }
  rim = clamp(rim / 3.2, 0.0, 1.0) * mix(1.0, 0.45, smoothstep(0.25, 1.3, far)) * smoothstep(60.0, 20.0, d);
  c.rgb = mix(c.rgb, gold * (1.5 + 0.8 * rim), rim * k); c.rgb += gold * haze * exp(-far * far * 9.0) * (d < 60.0 ? 0.55 : 0.12);
  gl_FragColor = vec4(c.rgb, 1.0);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));n.frustumCulled=!1;let s=new Eo,r=new Ir;return s.add(n),{u:t,dispose(){e.depthTexture.dispose(),e.dispose(),n.geometry.dispose(),n.material.dispose()},size(o,a){e.setSize(o,a),t.res.value.set(o,a)},render(o,a){i.setRenderTarget(e),i.render(o,a),i.setRenderTarget(null),i.render(s,r)}}}async function pw(i,e){let t=document.createElement("canvas"),n=null,s=new Uh({canvas:t,antialias:!0,alpha:!!e.debug,powerPreference:"default",preserveDrawingBuffer:!!e.debug});s.outputColorSpace=zn,s.toneMapping=Va,s.toneMappingExposure=.98,s.shadowMap.enabled=!0,s.shadowMap.type=Dr;let r=new Eo,o=new Wn(27,1.6,.5,90);r.fog=new Ea(13626101,13,46);let a=()=>({value:new rt}),l={top:a(),mid:a(),low:a(),sunC:a(),sunAt:{value:ye(.1,.05,-1)},moonAt:{value:ye(0,.05,-1)},day:{value:1},night:{value:0},clear:{value:1},phase:{value:.5},south:{value:1},time:{value:0},flash:{value:0},moonlight:{value:0},dusk:{value:0},pulse:{value:1}},h=new Pt(new yi(70,32,20),new _i({side:Gn,depthWrite:!1,fog:!1,uniforms:l,vertexShader:"varying vec3 d; void main(){ d = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`varying vec3 d; uniform vec3 top, mid, low, sunC, sunAt, moonAt; uniform float day, night, clear, phase, south, time, flash, moonlight, pulse, dusk;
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
}`}));r.add(h);let f=new Ha,u=new Do,p=new tr(16756832,0,7,1.6);u.castShadow=!0,u.shadow.mapSize.set(2048,2048),u.shadow.radius=3,u.shadow.bias=-4e-4,u.shadow.normalBias=.022,Object.assign(u.shadow.camera,{left:-9,right:9,top:7,bottom:-6,near:1,far:34});let x=new Do(16770764,.95);x.position.set(.6,2.4,9),r.add(x);let m=new tr(16757854,0,6.5,1.5);I(m,-2.1,1.35,-2.2);let T=new Pt(new gn(.1,1),new mn({color:16767370})),v=ln(I(et(I(fn(.16,.13,6,4866120),0,.17,0),I(Le(.15,.04,.15,4866120),0,-.12,0)),-2.1,1.1,-2.55));I(T,-2.1,1.1,-2.55);let _=new Pt(new Li(.4,.4),ds(new mn({color:16765040,opacity:0})));{let c=ye(0,2.45,1.405).applyAxisAngle(ye(0,1,0),.5);I(_,-4.7+c.x,c.y,-4.3+c.z,0,.5)}let E=(()=>{let c=Object.assign(document.createElement("canvas"),{width:64,height:64}),y=c.getContext("2d"),L=y.createRadialGradient(32,32,1,32,32,32);return L.addColorStop(0,"rgba(255,255,255,0.75)"),L.addColorStop(.35,"rgba(255,255,255,0.28)"),L.addColorStop(1,"rgba(255,255,255,0)"),y.fillStyle=L,y.fillRect(0,0,64,64),new Js(c)})(),R=(c,y,L,D,B,z=16755018)=>{let se=I(new Pt(new Li(D,D),ds(new mn({map:E,color:z,opacity:0,fog:!1,toneMapped:!1}))),c,y,L);return se.userData.k=B,se.renderOrder=3,r.add(se),se},C=[R(_.position.x+.05,_.position.y,_.position.z+.1,1.7,.8),R(-2.1,1.12,-2.45,1.2,.8)],O=R(Ln.x,.4,Ln.z+.05,2.4,.6,16747061),b=new tr(16766632,0,3.4,1.1);r.add(m,T,v,_,b),I(p,-3.9,1.6,-2.2),r.add(f,u,p);let d=C2();r.add(d.root);let w=new jf(r,[["grain",150,16764741],["drop",60,9427448],["dust",40,15982520],["feather",60,16777215],["heart",24,16731501,!0],["star",30,16767053,!0],["fly",40,15269770,!0],["snow",60,16777215],["leaf",40,8176218],["zed",14,16777215,!0],["spark",50,16752700,!0],["marsh",8,16773596],["chip",60,13226726,!0],["note",12,16769162,!0]]),G=bi("egg",0,0,0),N=qp();N.children.slice(0,2).forEach(c=>G.add(c)),N.add(G),ln(N,{ink:.02}),N.scale.setScalar(.52),I(N,2.75,0,1.2),r.add(N);let V=et();for(let c=0;c<4;c++){let y=Xp();y.children.slice(-3).forEach((D,B)=>{(B===0||c)&&D.removeFromParent()}),y.position.set(0,0,0);let L=et(I(y,0,0,.62));y.scale.x=.94,L.rotation.y=c*ct/2,V.add(L)}V.add(I(Le(2.7,.12,2.7,11039039),0,2.74,0),I(Xe(new Hn(.2,.05,6,12),de.gold,{jitter:0}),0,2.95,0)),ln(V,{ink:.02}),V.scale.set(.52,.5,.52),V.visible=!1,r.add(V);let U=(c,y,L,D)=>{let B=new Cs(c,ds(new mn({color:y,opacity:D})),L);return B.frustumCulled=!1,B.count=0,r.add(B),{m:B,n:L,p:Array.from({length:L},()=>({x:Z(-8,8),y:Z(0,7),z:Z(-6,4.5),k:Z(.75,1.25)}))}},F=U(new ri(.013,.42,.013),13624567,460,.7),H=U(new gn(.035,0),16777215,300,.95),W=[[-1.7,1.35,.55],[1.5,1.55,.42],[.1,-.75,.5],[-3.2,.3,.36]].map(([c,y,L],D)=>{let B=new Co(1,9).rotateX(-ct/2),z=B.attributes.position;for(let ae=1;ae<z.count;ae++){let Te=ae===z.count-1?1:.75+bt(ae,D,1)*.4;z.setX(ae,z.getX(ae)*Te),z.setZ(ae,z.getZ(ae)*Te*.55)}z.setXYZ(z.count-1,z.getX(1),0,z.getZ(1));let se=new Pt(B,ds(new wn({color:8828120,roughness:.15,opacity:.6})));return se.receiveShadow=!0,se.userData.s=L,se.visible=!1,r.add(I(se,c,.012,y)),se}),Y=0,X=0,te=4,Q=new Bn,ne={...ll};function be({m:c,n:y,p:L},D,B,z,se,ae){if(c.count=Math.round(y*D),!!c.count){for(let Te=0;Te<c.count;Te++){let ve=L[Te];ve.y-=B*ve.k*se,ve.x+=z*se*ve.k+(ae?0:ee(oe*1.3+Te)*.3*se),ve.y<0&&(ae&&Te%9===0&&ve.z>-2&&w.add("drop",ve.x,.04,ve.z,Z(-.4,.4),Z(.5,1),Z(-.2,.2),.3,{size:.6}),ve.y+=7,ve.x=Z(-8,8),ve.z=Z(-6,4.5)),Q.position.set(ve.x,ve.y,ve.z),Q.rotation.z=ae?z/B:0,Q.updateMatrix(),c.setMatrixAt(Te,Q.matrix)}c.instanceMatrix.needsUpdate=!0}}function Ue(c){let y=ce.sky||ll,L=vs?1-Math.exp(-.9*c):1;for(let D of["cloud","rain","snow","fog","wind"])ne[D]=Ce(ne[D],y[D],L);be(F,ne.rain<.03?0:.2+ne.rain*.8,9,-1-ne.wind*4,c,!0),be(H,ne.snow<.03?0:.3+ne.snow*.7,.9,-.2-ne.wind,c,!1),Y=Ce(Y,ne.rain>.1?1:0,vs?1-Math.exp(-.25*c):1),W.forEach(D=>{D.visible=Y>.05,D.scale.setScalar(D.userData.s*(.5+Y*.5)),D.material.opacity=.6*Y}),X=xt(0,X-c*3.2),y.storm&&(te-=c)<0&&(te=X>0||_t()<.7?Z(5,14):.22,X<.05&&S("thunder",.8),X=1)}let ce={hour:12,awake:[],sky:null,hat:"",outfit:"",form:-1,stage:0,caught:!1,chase:0,loot:!1,still:!1},A=null,g=null,oe=0,ot=null,Ie=0,nt=0,Vt=0,ft=0,wt=0,At=0,ge=0,De=0,we=0,qe=0,Fe=(c,y)=>({}),Ge=[new cr($f(16775920,15852752,.47),Fe("hen",.95)),new cr(I2(),Fe("roo",1.05)),new cr($f(16775920,15852752,.44),Fe("hen",.95)),new cr(Kp(),Fe("chk",.5)),new cr(Kp(),Fe("chk",.5))];Ge.forEach((c,y)=>{c.pos.set([-2.6,1.7,.5,2.2,2][y],0,[1.1,-.6,-.9,-.2,.1][y]),c.h=Z(-1,1),c.home=c.pos.clone(),r.add(c.root)});let je=()=>[A,...Ge],tt=ye(.45,0,.45),mt=ye(1.6,0,.05),Lt=ln(Wp(),{ink:.02});Lt.scale.setScalar(.57),Lt.position.copy(mt),Lt.visible=!1,r.add(Lt);let j=()=>Lt.visible&&!ce.caught;function _n(c){let y=A,L=P2.includes(ce.outfit)&&(ce.outfit!=="diamond"||c>=Us.indexOf("big"))?ce.outfit:"",D=Us[c]==="big"&&ce.hat&&!L?ce.hat:Us[c]||Us[0];A=new cr(D2(c,ce.hat,L),{hop:!1,...Fe(D,0)}),A.chad=!0,Lt.visible=Us[c]==="puff",A.flies=c>=Us.indexOf("flyer"),y?(A.pos.copy(y.pos),A.h=y.h,y.root.removeFromParent(),Et(y.pos,12,"star")):(A.pos.set(.75,0,.55),A.h=-.1),y&&y.asleep&&(A.asleep=!0,A.sl=1),A.seated&&(A.pos.copy(tt),A.h=.25),r.add(A.root)}function Ut(c){let y=g;g=new Jf(c,ce.aunt),g.home=!!(y&&y.home),M&&y&&(M.hit=M.alert),y?(g.pos.copy(y.pos),g.h=y.h,y.root.removeFromParent(),g.home||Et(ye(y.pos.x,.8,y.pos.z),22,"dust",1.8)):g.pos.set(-4.4,0,.1),r.add(g.root)}let Et=(c,y,L="dust",D=1)=>{for(let B=0;B<y;B++){let z=Z(0,6.3),se=Z(.4,1.3);w.add(L,c.x+ee(z)*.15,(c.y||0)+Z(.1,.4),c.z+pt(z)*.15,ee(z)*se,Z(.4,1.5),pt(z)*se,Z(.5,.9),{g:L==="dust"?-.2:4,drag:2.5,size:D,grow:L==="dust"?1.6:0})}},Ae=(c,y)=>w.add("heart",c.x+Z(-.3,.3),y,c.z+.25,Z(-.12,.12),Z(.45,.7),0,1.7,{g:0,flat:!0,size:Z(.7,1.15),sway:.25}),Ht=(c,y)=>{for(let L=0;L<y;L++)w.add("feather",c.pos.x+Z(-.15,.15),Z(.3,.7),c.pos.z,Z(-.8,.8),Z(.8,1.9),Z(-.5,.5),Z(1.4,2.4),{g:2.2,drag:2.2,sway:.6})},gt=["cluck","squawk","coo","peep","moo"],Mt=Z(20,60),k=-99,S=(c,y)=>{if(gt.includes(c)&&!M&&oe-k>12){if(oe<Mt)return;Mt=oe+Z(90,180)}e.sound&&e.sound(c,y)},K=(...c)=>{let y=oe+9;return()=>oe>y||c.every(L=>!L.busy)},pe=(c,y,L)=>{c.faceH=Vn(y-c.pos.x,L-c.pos.z)},fe=(c,y=0)=>{c.faceH=y};function*Oe(){g.hold(),g.do("idle",g.stage===1?"smile":g.stage===2?"bored":"sneak"),yield Z(.6,1.4)}function*ze(c,y){let L=A.pos.clone();A.goal=null,A.tub="hop",A.jump(3.5,!0);for(let D=0;D<1;D+=Pe/.72)A.pos.lerpVectors(L,c,ii(D)),y&&D>.55&&(A.tub="in"),yield 0;A.pos.copy(c),A.tub=y?"in":!1}function*he(){g.go(-.7,.4,.7),A.go(mt.x-.68,mt.z+.4,.7),yield K(A),pe(A,mt.x,mt.z),yield .5,yield*ze(mt,!0),fe(A,-.15),Et(ye(mt.x,.6,mt.z),5,"star"),A.wob=1,yield 1,pe(g,mt.x,mt.z),g.look=ye(mt.x,.7,mt.z),g.stage===1&&g.do("wave","smile"),A.doze=1,yield 4.5,yield 1.5,A.doze=0,A.startled=1,A.jump(1.7),yield .9,A.startled=0,A.joy=1,yield 1.1,A.joy=0,g.look=null,yield*ze(ye(mt.x-.8,0,.75),!1)}let ue=function*(c){g.hold(),g.do("idle","smile"),g.go(ni.x+.05,ni.z+.36,.8),yield K(g),g.goal=null,g.faceH=c,g.look=null,g.do("roast");let y=g.pos.clone();for(let L=0;L<1;L+=Pe/.45)g.pos.x=Ce(y.x,ni.x,L),g.pos.z=Ce(y.z,ni.z,L),g.seat=!0,yield 0},ke=function*(){g.hold(),g.do("idle","smile");let c=g.pos.clone();for(let y=0;y<1;y+=Pe/.4)g.pos.z=Ce(c.z,ni.z+.36,y),yield 0;g.seat=!1},Ke=()=>{A.seated||A.go(-1.25,1.05,.7),Ge.forEach((c,y)=>{c.eat=null,c.think=oe+14,!c.busy&&y!==1&&c.go([-1.55,0,-.95,-1.65,-1.05][y],[.35,0,.6,1.35,1.45][y],.6)})};function*q(){yield*ue(.3),g.hold("guitar"),g.do("strum","smile"),Ke(),yield .8;for(let c=0;c<3;c++){S("strum",.8),c===1&&(g.face="love",A.joy=1,A.seated||fe(A,0));for(let y=0;y<8;y++){let L=g.world(.1,.5,.4);if(w.add("note",L.x+Z(-.1,.4),L.y,L.z,Z(.05,.3),Z(.3,.5),0,2.2,{g:0,sway:.4,flat:!0,size:Z(.8,1.2)}),c){let D=Pn(Ge);_t()<.4&&!D.busy&&!D.away&&D.jump(1.3)}yield .6}}A.joy=0,g.face="laugh",yield .8,yield*ke()}function*le(c=!0){let y=new rt(16777215),L=new rt(14259786);yield*ue(Vn(Ln.x-ni.x,Ln.z-ni.z)-.05),g.marsh.visible=!0,g.marsh.material.color.copy(y),g.hold("stick"),g.do("roast",c?"care":"drool"),Ke(),g.look=ye(Ln.x,.6,Ln.z);for(let B=0;B<1;B+=Pe/6)g.marsh.material.color.lerpColors(y,L,B),g.items.stick.rotation.z+=Pe*1.2,_t()<Pe*3&&Jh(1),yield 0;if(g.hold(),g.look=null,g.faceH=.35,g.do("munch","laugh"),g.talk=1.8,yield 2.2,!c){g.do("munch","drool"),g.talk=2,yield 2.4,yield*ke();return}for(let B=0;B<2;B++){let z=B?Ge.find(ht=>!ht.away&&!ht.asleep):A;if(!z)break;let se=z.pos.x+(z.seated?-.3:-.28),ae=z.pos.z+.3;pe(g,z.pos.x,z.pos.z),g.look=ye(z.pos.x,.4,z.pos.z),g.do("toss","smile"),yield .6;let Te=g.world(.3,.5,.48),ve=.75,me={landed:!1};w.add("marsh",Te.x,Te.y,Te.z,(se-Te.x)/ve,(4.5*ve*ve-Te.y)/ve,(ae-Te.z)/ve,5,me);let Qe=w.k.marsh.list.at(-1);yield ve,S("plop",.2),B?Ge.forEach(ht=>{ht.eat={x:se+Z(-.2,.2),z:ae+Z(-.1,.2),until:oe+2.6}}):z.eat={x:se,z:ae,until:oe+1.9},g.do("roast","laugh"),yield 1.7,Qe.gone=!0,Et(ye(se,.05,ae),4,"star",.7),B||(A.joy=1,A.jump(1.9),fr(A),Ae(A.pos,A.height+.2)),yield 1.3,A.joy=0}g.look=null,g.faceH=.35,g.do("munch","love"),g.talk=1.2,yield 1.8,yield*ke()}let Me={nap:he,guitar:q,roast:le,*feed(){let c=Je(A.pos.x-1.25,-1.7,.6);g.hold("bowl"),g.do("bowl","smile"),g.go(c,.35,.85),A.go(c+1.25,.85,.5),yield K(g,A),g.faceH=.6,g.look=ye(c+1.1,0,.9),yield .35,g.do("scatter","laugh"),S("cluck",.7);for(let y=0;y<4;y++){yield .62;let L=g.world(.45,.2,.42);for(let D=0;D<16;D++)w.add("grain",L.x,L.y,L.z,Z(.25,1.25),Z(.2,1.1),Z(-.1,.75),Z(9,14),{size:Z(.8,1.4),feed:!0});y===0&&[A,...Ge].forEach((D,B)=>{D.eat={x:c+Z(.75,1.6),z:Z(.55,1.35),until:oe+8.5-B*.3},A.seated&&B&&(D.eat={x:B%2?Z(-.45,-.15):Z(1.1,1.5),z:Z(.6,1.4),until:D.eat.until})}),yield .63}g.do("bowl","care"),yield 3,Vt=.25,yield 2.2,Vt=0},*water(){if(d.pieces.some(c=>(c.kind==="can"||c.kind==="trough")&&(c.gone||c.held))){yield*this.amble();return}g.hold(),g.do("idle","smile"),g.go(-2.35,-1.05,.95),yield K(g),pe(g,-2.9,-1.35),g.do("stoop","smile"),S("plop",.4),yield .8,g.hold("can"),g.do("idle","smile"),g.go(.45,-1,.85),yield K(g),g.faceH=1.75,g.look=ye(1.45,.2,-1.35),g.do("pour","care"),Ge.slice(0,3).forEach((c,y)=>{c.eat={x:1.05+y*.4,z:-.85,until:oe+7}});for(let c=0;c<34;c++){let y=g.world(.22,.3,.86);w.add("drop",y.x+Z(-.03,.03),y.y,y.z,ee(g.h)*.3,0,pt(g.h)*.3,1.2,{splash:!0}),yield .07}g.do("idle","smile"),yield 1.2},*worm(){g.hold("worm"),g.do("idle","smile"),A.go(.7,.8,.6),g.go(-.2,.38,.85),yield K(g,A),pe(g,A.pos.x,A.pos.z),pe(A,g.pos.x,g.pos.z),g.look=ye(A.pos.x,.5,A.pos.z),g.do("offer","wow"),yield 1.3,A.jump(2.4),yield .28,g.hold(),g.face="laugh",A.joy=1,Et(ye(A.pos.x,.5,A.pos.z),6,"star"),yield 1.7,A.joy=0},*cuddle(c=A){g.hold(),g.do("idle","wow"),g.look=null,c.eat=null,c.want=0,c.seated||c.go(Je(c.pos.x,-1.2,1),Je(c.pos.z,.3,.9),.6),yield .15,g.go((c.goal?c.goal.x:c.pos.x)-.6,(c.goal?c.goal.z:c.pos.z)-.02,1),yield K(g,c),pe(g,c.pos.x,c.pos.z),g.do("lift","care"),c.jump(1.4),yield .35,Jt=c,c.held=!0,c.lift=0,yield .6,g.faceH=.12,g.do("cuddle","love"),Vt=1,c.joy=1,S(c.chad?"coo":Ge.indexOf(c)>2?"peep":"coo",.8),yield .7;for(let y=0;y<12;y++)Ae(g.pos,1.75),y===4&&(g.face="laugh"),y===6&&(g.face="love"),yield .6;if(c.seated){pe(g,tt.x,tt.z),g.do("lift","smile"),Vt=0,yield .3,c.lower=!0,yield .6,ms(),c.joy=0,c.wob=1,g.do("wave","laugh"),yield 1.6;return}g.do("lift","smile"),g.at=0,Vt=0,yield .5,ms(),c.pos.set(g.pos.x+.3,0,g.pos.z+.42),c.y=.45,c.h=.6,c.joy=0,g.do("wave","laugh"),c.go(c.pos.x+.9,.7,.9),c.think=oe+3,yield 1.6},*stand(){g.hold(),g.do("idle","smile"),Yi=!0;for(let c=0,y=2+qf(_t()*3);c<y;c++)g.faceH=Z(-.5,.7),g.look=Pn([null,null,A.root.position,(Ge.find(L=>!L.away)||A).root.position,ye(Z(-3,4),3.4,-4)]),_t()<.12&&(g.do("yawn","yawn"),yield 2.4,g.do("idle","smile")),yield Z(3.5,6.5);Yi=!1},*amble(){g.hold(),g.do("idle","smile"),Yi=!0,g.go(Z(-1.7,.4),Z(-.7,.5),.55),yield K(g),g.faceH=Z(-.3,.6),yield Z(2,4),Yi=!1},*lap(){if(A.seated){g.hold(),g.go(-.55,.6,.8),yield K(g),pe(g,tt.x,tt.z),g.look=ye(tt.x,.4,tt.z);for(let c=0;c<4;c++)g.do("wave",c%2?"smile":"laugh"),A.wob=1,A.joy=1,yield .9;A.joy=0;return}g.hold(),g.do("wave","laugh"),g.look=A.root.position,yield*He(1.9),g.do("idle","smile")},*parade(){if(A.seated){yield*this.lap();return}g.hold(),g.go(.05,-.1,.8),g.do("idle","smile"),yield K(g),g.faceH=.1,g.look=A.root.position,g.do("wave","laugh"),yield*Ve(.85),g.do("idle","smile")},*fly(){if(!A.flies){yield*this.parade();return}g.hold(),g.go(.05,.1,.8),yield K(g),g.faceH=.1,g.look=A.root.position,g.do("wave","wow"),yield*yt(1.7),g.do("wave","laugh"),A.joy=1,yield 1.2,A.joy=0},*stroll(){g.hold(),g.do("idle","smile"),g.go(Z(-2.4,-.6),Z(-.6,.6),.7),A.go(Z(-.6,1.9),Z(.2,1.1),.55),yield K(g,A),g.faceH=.3,g.do("wave","smile"),A.want=1,yield .4,A.want=0,yield .3,A.want=1,yield .4,A.want=0,yield 1}},Ee=(c,y=1)=>[.05+ee(c)*2.25*y,.15+pt(c)*.95*y];function*He(c){let y=Vn((A.pos.x-.05)/2.25,(A.pos.z-.15)/.95),L=y+ct*2;for(;y<L;)y+=.45,A.go(...Ee(y),c),yield()=>!A.goal||on(A.goal.x-A.pos.x,A.goal.z-A.pos.z)<.4}function*Ve(c){let y=Vn((A.pos.x-.05)/2.25,(A.pos.z-.15)/.95),L=y+ct*2+.3,D=B=>Ee(y-.36-B*.3);for(xe=Ge.filter(B=>!B.away),xe.forEach(B=>{B.eat=null,B.want=0});y<L;){let B=on(A.pos.x-Ee(y)[0],A.pos.z-Ee(y)[1]);B<.5&&(y+=c*Pe/on(pt(y)*2.25,ee(y)*.95)),A.go(...Ee(y+.12),c*(B>.3?1.35:1)),xe.forEach((z,se)=>{let[ae,Te]=D(se),ve=on(ae-z.pos.x,Te-z.pos.z);ve>.12&&z.go(ae,Te,Je(ve*2.2,.5,1.5))}),yield 0}xe=null,A.goal=null}function*yt(c){fe(A,1.2),A.want=1,yield .3,A.want=0,A.jump(2.6),Ht(A,5),S("squawk",.4),yield .2,A.sail=.85,yield*He(c),A.sail=.12,yield .7,A.sail=0,Et(A.pos,6)}let xe=null,Dt={*roast(){yield*le(!1)},nap:he,*rumble(){g.hold("spoon"),g.do("rub","hungry"),g.look=null,g.faceH=.35,yield .8;for(let c=0;c<6;c++)g.shiver=.25,yield .35;yield 1.2},*book(){g.hold("book"),g.do("idle","bored"),g.go(A.pos.x>.4?-.75:-1.5,.35,.6),yield K(g),g.faceH=.55,g.look=A.root.position,g.do("read","sly"),yield 4.5,pe(A,g.pos.x,g.pos.z),A.startled=1,yield .4,g.do("hide","smile"),g.look=ye(2,3,2),yield 1.8,A.startled=0,A.go(Je(A.pos.x+.9,-1,2),A.pos.z,.8),g.do("read","sly"),yield 1.8},*drink(){g.hold("cup"),g.faceH=.4,g.look=null,g.do("drink","sip"),yield 3.4,g.do("idle","bored"),yield 1.6},*stare(){g.hold("spoon"),g.do("stir","bored");let c=A.pos.x;g.go(Je(c-.95,-2.4,1),.45,.5),yield K(g),pe(g,A.pos.x,A.pos.z),g.look=A.root.position,g.do("stir","drool"),Vt=.6,yield .8,yield 1.6,pe(A,g.pos.x,g.pos.z),A.startled=1,yield .6,g.face="sly",A.go(Je(c+1,0,2.1),.7,1.4),yield 1.6,A.startled=0,Vt=0,g.look=null},*stroll(){g.hold("spoon"),g.do("idle","bored"),g.go(Z(-2.4,0),Z(-.6,.6),.5),A.go(Z(-.4,1.9),Z(.2,1.1),.55),yield K(g,A),g.faceH=.2,yield 1},*lap(){if(A.seated){yield*this.stare();return}g.look=A.root.position,g.hold("spoon"),g.do("stir","sly"),yield*A.flies&&_t()<.5?yt(1.6):He(1.7)},*parade(){if(A.seated){yield*this.stare();return}g.hold("spoon"),g.go(.05,-.1,.6),g.do("idle","bored"),yield K(g),g.faceH=.1,g.look=A.root.position,g.do("rub","drool"),yield*Ve(.85)}},at={*chase(){if(A.seated){yield*this.siege();return}g.hold("pan","knife"),g.do("sneak","sneak"),g.look=A.root.position;let c=A.pos.x>0?-1:1;g.go(Je(A.pos.x+c*1.35,-2.6,2.4),A.pos.z-.1,.42+ce.chase*.25),yield K(g),pe(g,A.pos.x,A.pos.z),A.startled=1,pe(A,g.pos.x,g.pos.z),A.jump(2),yield .3,g.do("shout","rage"),At=.4,Ht(A,6),S("squawk",.7),Ge.forEach(Te=>Te.jump(1.8)),yield .75;let y=c<0?1:-1,L=2.15,D=Ce(1.15,.42,ce.chase),B=2.2+ce.chase,z=Vn((A.pos.x-.05)/2.25,(A.pos.z-.15)/.95),se=z,ae=_t()<.5?se+y*ct*2*B*Z(.55,.9):null;for(g.do("chase","rage"),Ne=!0;yn(z-se)<ct*2*B;){yield 0;let Te=on(A.pos.x-g.pos.x,A.pos.z-g.pos.z),ve=L*Je(1.5-(Te-D)*.3,.8,1.35);z+=y*ve*Pe/on(pt(z)*2.25,ee(z)*.95);let me=z+y*.35;A.go(...Ee(me),ve*1.15);let Qe=z-y*(D/1.55);if(g.go(...Ee(Qe,.98),Je(L*(.85+(Te-D)*.6),1.2,3)),_t()<Pe*5&&Ht(A,1),_t()<Pe*9&&Et(ye(g.pos.x,0,g.pos.z),1),_t()<Pe*6&&Et(ye(A.pos.x,0,A.pos.z),1,"dust",.7),A.flies&&(A.sail=ee((z-se)*1.1)*y>.25?.62:0),ae&&y*(z-ae)>0){yield*vn(y);break}}Ne=!1,A.startled=0,A.sail=0,g.goal=null,A.go(A.pos.x>0?1.7:-1.2,.8,1.6),g.do("idle","rage"),yield 1.2,g.do("shout","rage"),yield 1,g.do("idle","sneak"),yield 1.6},*siege(){g.hold("pan","knife"),g.do("sneak","sneak"),g.look=ye(tt.x,.4,tt.z),g.go(-.75,.5,.45+ce.chase*.25),yield K(g),pe(g,tt.x,tt.z),g.do("shout","rage"),At=.3,A.startled=1,A.wob=1,Ht(A,4),S("squawk",.6),Ge.forEach(L=>L.jump(1.8)),yield 1,Ne=!0,g.do("sneak","sneak");let c=Vn(g.pos.x-tt.x,g.pos.z-tt.z),y=Ce(1.25,.9,ce.chase);for(let L=0;L<14;L++)c-=.5,g.go(tt.x+ee(c)*y,tt.z+pt(c)*y*.9,.95),L%5===2&&(A.wob=.7,Ht(A,1)),yield()=>!g.goal||on(g.goal.x-g.pos.x,g.goal.z-g.pos.z)<.25;yield K(g),Ne=!1,pe(g,tt.x,tt.z),g.do("idle","bored"),yield 1.6,g.do("shout","rage"),yield 1,g.go(-1.6,.2,.8),g.do("idle","sneak"),yield K(g),A.startled=0,A.wob=.6,yield 1.8},*sulk(){g.hold("pan","knife"),g.do("sneak","evilgrin"),g.go(2.2,-.8,.6),yield K(g),g.faceH=.1,g.look=A.root.position,yield 2.2,yield 1.2}},Ne=!1,Pe=0;function*vn(c){g.goal=null,g.do("down","wow");for(let y=0;y<1;y+=Pe/.32)g.down=ii(y),g.pos.x+=ee(g.h)*Pe*1.6,yield 0;g.down=1,Et(ye(g.pos.x+ee(g.h)*.8,0,g.pos.z+pt(g.h)*.8),16,"dust",1.6),At=.35,g.face="dizzy",Ne=!1,A.sail=0,A.go(...Ee(Vn(A.pos.x/2.25,A.pos.z/.95)+c*1.2),1.8);for(let y=0;y<12;y++){let L=y*1.1;w.add("star",g.pos.x+ee(g.h)*1.25+ee(L)*.3,.75,g.pos.z+pt(g.h)*1.25+pt(L)*.3,0,.12,0,.8,{g:0,spin:4,flat:!0}),y===5&&(A.startled=0,pe(A,g.pos.x,g.pos.z),A.joy=1),yield .2}A.joy=0;for(let y=1;y>0;y-=Pe/.6)g.down=ii(y),yield 0;g.down=0}let hi={*dance(){g.hold("key"),g.go(-.95,.75,1),g.do("idle","evilgrin"),yield K(g),g.faceH=.25,g.do("dance","evilgrin"),yield 3.6},*key(){g.hold("key"),g.go(-.7,.8,.8),g.do("idle","evilgrin"),yield K(g),g.faceH=.35,g.look=ye(.45,.6,.5),g.do("key","evilgrin"),yield 3},*prowl(){g.hold("key"),g.look=ye(.45,.6,.45),g.do("sneak","evilgrin"),g.go(-.6,-.5,.7),yield K(g),g.go(1.5,-.5,.7),yield K(g),g.go(1.65,.7,.7),yield K(g),g.faceH=-.4,yield 1.4,g.go(-.8,1.45,.8),yield K(g)}};function*ul(){A.held=!1,g.hold("pan","knife"),g.do("chase","rage"),A.go(.45,.45,2),g.go(-.85,.6,2),yield A.seated?.9:K(A),fe(A,.2),V.visible=!0,V.position.set(.45,0,.45);let c=0;for(wt=5;wt>0;)c+=14*Pe,wt=xt(0,wt-c*Pe),yield 0;Et(ye(.45,0,.45),26,"dust",1.8),At=.45,S("clang",.8),Ht(A,10),A.squash=1,On=!0,yield .8}function*Yo(){let c=0;for(On=!1,Et(ye(.45,.5,.45),18,"star"),A.joy=1;wt<7;)c+=9*Pe,wt+=c*Pe,yield 0;V.visible=!1,A.jump(2.6),Ae(A.pos,1),yield .8,A.joy=0}let On=!1,fl={1:[Me,["stand","amble","stand","parade","amble","fly"]],2:[Dt,["rumble","book","stare","drink","stroll","parade","book","lap"]],3:[at,["chase","chase","sulk"]],4:[hi,["dance","key","prowl"]]};function*dl(){let c="";ce.caught&&!On&&(yield*ul()),!ce.caught&&On&&(yield*Yo()),!Zi&&!ce.caught&&g.stage!==3&&(g.do("idle",g.stage===1?"smile":"bored"),g.go(-1.2,.35,1),yield K(g));let y=!0;for(;;){if(Zi){let z=Zi;Zi=null,wi=z.name,yield*Me[z.name](z.b),wi="",g.look=null,g.faceH=void 0,y=!1,yield*Oe();continue}let[L,D]=fl[ce.caught?4:ce.stage],B=y&&!ce.caught?D[0]:c!=="nap"&&L.nap&&j()&&_t()<.3?"nap":Pn(D.filter(z=>z!==c));vd()&&ce.stage<3&&!ce.caught&&_t()<.6&&(B=c==="roast"&&L.guitar?"guitar":c==="guitar"||!L.guitar||_t()<.5?"roast":"guitar"),L[e.debug?.act]&&(B=e.debug.act),y=!1,c=wi=B,yield*L[B](),g.look=null,g.faceH=void 0,yield*Oe()}}let Jt=null,Yi=!1,wi="",Zi=null;function ms(){Jt&&(Jt.held=Jt.lower=!1,Jt.root.scale.setScalar(Jt.scale)),Jt=null}function gs(c,y){return ce.stage===3||ce.caught||M||g.home||ur||A.asleep||ce.still||wi===c?!1:(Zi={name:c,b:y},(["stand","amble","stroll","rumble","stare","drink","book"].includes(wi)||c==="cuddle"&&["feed","water"].includes(wi))&&Ei(),!0)}function Ei(){ms(),Yi=wi="",g.seat=!1,Ne=!1,xe=null,Vt=0,A&&(A.sail=0,A.held=A.lower=A.tub=!1,A.doze=0,A.joy=0,A.want=0,A.startled=0,A.goal=null,A.faceH=void 0),g.down=0,g.goal=null,g.look=null,ot=ur?Pm():g.home||A.asleep?Dm():dl(),Ie=0}let un=et(),Zo=et(Hr([[0,-.16],[.3,-.15],[.52,-.07],[.86,0],[.88,.035],[.52,.11],[.36,.17],[0,.17]],12174552,18),I(Xe(new Hn(.87,.035,6,20),8220624,{jitter:0}),0,.015,0,ct/2),I(Xe(new lt(.2,.26,.07,12),6971320,{jitter:0}),0,-.18,0)),$i=et(I(_e(.13,.15,.12,8379490,{detail:2,jitter:.003}),0,.36,0),I(_e(.08,.1,.07,8379490,{detail:1}),0,.2,0));for(let c of[-1,1])$i.add(I(_e(.042,.06,.03,1511966,{detail:1,jitter:0}),c*.055,.37,.1,0,0,c*-.35),Rt([c*.05,.47,0],[c*.09,.57,0],.01,8379490),I(rn(.022,16767053),c*.09,.585,0));ln(Zo,{ink:.018}),ln($i,{ink:.01});let Xr=hl(oi);Xr.emissive.set(4160048);let $o=hl(oi);$o.emissive.set(1843256),Xr.fog=$o.fog=!1,Zo.traverse(c=>{c.isMesh&&c.material===Gh.front&&(c.material=$o)}),$i.traverse(c=>{c.isMesh&&c.material===Gh.front&&(c.material=Xr)});let Jo=new Pt(new yi(.38,18,10,0,ct*2,0,ct/2),ds(new wn({color:10874111,opacity:.34,roughness:.1})));I(Jo,0,.14,0),Jo.scale.y=1.25;let jo=Array.from({length:9},(c,y)=>{let L=y/9*ct*2,D=new Pt(new gn(.055,1),new mn({color:16777215}));return I(D,ee(L)*.68,-.055,pt(L)*.68)}),Ni=2.7,P=R(0,0,0,1,1,10479871),$=R(0,0,0,1,1,16773280);[P,$].forEach(c=>{c.visible=!1}),jo.forEach(c=>{c.scale.setScalar(1.5),c.material.fog=!1,c.material.toneMapped=!1});let re=new Pt(new lt(.2,.62,1,18,1,!0).translate(0,-.5,0),ds(new mn({color:11075535,opacity:.4,side:Kt,fog:!1}))),ie=new Pt(new Co(.64,20).rotateX(-ct/2),ds(new mn({color:13959140,opacity:.5,fog:!1})));un.add(Zo,$i,Jo,...jo),un.scale.setScalar(Ni),[un,re,ie].forEach(c=>{c.visible=!1,r.add(c)}),un.traverse(c=>{c.frustumCulled=!1});let M=null,Re={s:null,w:0},$e={s:null,w:0},Be=e.debug?.visit??Z(12,30);function We(c,y){let L=0;for(typeof c.w=="number"&&(c.w-=y);c.s&&L++<4&&(typeof c.w=="function"?c.w():c.w<=0);){let D=c.s.next();if(D.done){c.s=null;break}if(c.w=D.value??0,c.w===0)break}}let dt=()=>{[un,re,ie,P,$].forEach(c=>{c.visible=!1})};function*it(c,y,L,D,B,z=1.5){M.to.set(c,y,L),M.pull=z;for(let se=0;se<D;se+=Pe*(B?1:M.fast)){if(!B&&(M.alert||M.age>M.until))return;yield 0}}function*zt(c,y){for(let L=0;L<c&&!M.alert;L++)M.side*=-1,yield*it(M.side*Z(3.4,5.2),Z(5.6,7.4),Z(-25,-17),Z(2.6,3.6),!1,y)}let st=["tree","pine","pumpkin","can","trough"],It=[],cn=null,Qt=2.5,Zt=[...Ge.map((c,y)=>({id:`hen${y}`,b:c})),...d.pieces.filter(c=>st.includes(c.kind)).map(c=>({id:c.id,o:c}))],Sn=c=>c.b?c.b.stolen:c.o.gone,Ze=c=>c.o?c.o.home:ye(c.b.home.x,0,c.b.home.z);function kn(c,y,L,D,B,z){if(c.b){let ae=c.b;ae.held=!0,ae.root.position.set(y,L,D),ae.root.rotation.set(ee(z*1.7)*.2,ae.h+z,ee(z*2)*.2),ae.root.scale.setScalar(ae.scale*B);return}let se=c.o;se.held=!0,se.small=B,se.g.position.set(y,L,D),se.g.rotation.z=se.turn+ee(z*2)*.16,se.g.scale.setScalar(se.size*B)}function Yt(c,y,L){if(c.b){let B=c.b;B.held=B.stolen=!1,B.away=0,B.flap=0,B.y=0,B.root.visible=!0,B.root.scale.setScalar(B.scale),B.root.rotation.set(0,B.h,0),B.pos.set(y,0,L),B.think=oe+3;return}let D=c.o;D.held=D.gone=!1,D.small=1,D.g.visible=!0,D.g.position.copy(D.home),D.g.rotation.z=D.turn,D.g.scale.setScalar(D.size)}function Ji(c){if(c.b){let L=c.b;L.held=!1,L.stolen=!0,L.away=1e9,L.flap=0,L.y=0,L.asleep=!1,L.eat=L.goal=null,L.root.visible=!1,L.root.scale.setScalar(L.scale),L.pos.set(-6,0,.4);return}let y=c.o;y.held=!1,y.gone=!0,y.small=1,y.g.visible=!1,y.g.position.copy(y.home),y.g.scale.setScalar(y.size)}function Tn(c,y,L){let D=M&&M.thing===c&&c.b?M.spot:Ze(c);It.push({t:c,from:y.clone(),to:ye(D.x,c.o?c.o.home.y:0,D.z),small:c.small||1,k:0,secs:L}),c.b?(c.b.stolen=!1,c.b.away=0,c.b.held=!0,c.b.flap=1,c.b.root.visible=!0):(c.o.gone=!1,c.o.held=!0,c.o.g.visible=!0)}function qr(c){for(let y=It.length-1;y>=0;y--){let L=It[y];L.k=an(1,L.k+c/L.secs);let D=L.k,B=D*D*(3-2*D),z=ee(D*14)*.35*(1-D);_t()<c*14&&xs({x:Ce(L.from.x,L.to.x,B)+Z(-.4,.4),y:Ce(L.from.y,L.to.y,D)+Z(0,.8),z:Ce(L.from.z,L.to.z,B)+.3,vx:Z(-.2,.2),vy:Z(0,.4),vz:0,life:Z(.5,.9),size:.8,c:Pn([16769126,16774864,10479871]),g:.2,near:!0}),kn(L.t,Ce(L.from.x,L.to.x,B)+z,Ce(L.from.y,L.to.y,D),Ce(L.from.z,L.to.z,B),Ce(L.small,1,B),ee(D*9)*(1-D)*.8),D===1&&(It.splice(y,1),Yt(L.t,L.to.x,L.to.z),Et(ye(L.to.x,L.to.y+.15,L.to.z+.2),9,"dust",.9),S("plop",.5),L.t.b?(fr(L.t.b),L.t.b.jump(1.6),Ht(L.t.b,3)):(L.t.o.busy=1.2,L.t.o.puff.kick(-1.6),L.t.o.swing.kick(.5)))}}function ji(c,y){if(!c)return;let L=cn===null;cn=c;for(let D of Zt){let B=c.includes(D.id);if(!(It.some(z=>z.t===D)||M&&(M.thing===D||M.aboard===D))){if(B&&!Sn(D))Ji(D);else if(!B&&Sn(D))if(L||y){let z=Ze(D);Yt(D,z.x,z.z)}else D.small=.5,Tn(D,Ze(D).setY?ye(Ze(D).x+Z(-1,1),6.5,Ze(D).z):Ze(D),4),S("sparkle",.6)}}}let Ki=c=>({hen1:"roo",hen3:"chick",hen4:"chick"})[c]||c.replace(/\d+$/,"");function Wt(c,y){return M={pos:ye(c*17,9,-36),vel:ye(),to:ye(c*5,7,-24),pull:.9,side:c,alert:!1,seen:!1,hit:!1,hits:0,safe:0,won:!1,wob:0,beam:0,lift:0,thing:null,aboard:null,fast:1.15,shield:!1,zig:ye(),turn:0,trail:[],until:1e9,spot:null,gone:!1,age:0,...y},un.visible=P.visible=$.visible=!0,S("ufo",.8),M}let An=e.debug?.roam??45,ui=15,sn=20,bn=3,Ti=3,pl=c=>{o.updateMatrixWorld();let y=c.b?c.b.root.position:c.o.home,[L]=Ms(y);return L>fi*.06&&L<fi*.94&&y.z>-6};function*am(){let c=_t()<.65?1:-1,y=Wt(c);for(yield*it(c*5,7,-24,3.2,!1,.9),M.seen=!0,ce.ufo=!1,e.visit?.(),ot=td(),Ie=0,M.until=M.age+An;!M.alert&&M.age<M.until;)yield*zt(1);M.until=1e9;let L=Zt.filter(z=>!Sn(z)&&!It.some(se=>se.t===z)&&!(z.b&&(z.b.asleep||z.b.held))),D=L.filter(pl),B=L.find(z=>z.id===e.debug?.loot)||(D.length?Pn(D):L.length?Pn(L):null);if(!M.alert&&B){let z=M.age,se=B.b;M.thing=B,se&&(se.goal=null,se.eat=null,se.want=0,se.pos.x=Je(se.pos.x,-2.6,2));let ae=M.spot=(se?se.pos:B.o.home).clone();if(se&&(ae.y=0),S("ufo",.9),yield*it(ae.x*.5+c*.4,4.7,-7.5,3.4,!1,1.7),pr=xt(pr,4),!M.alert){S("beam",.8);for(let ve=0;ve<1&&!M.alert;ve+=Pe/.5)M.beam=ve,yield 0;M.beam=1,M.alert||(M.lifting=!0,se?(se.held=!0,se.startled=1,se.flap=1,Ht(se,4),S("squawk",.5)):(S("rustle",.5),d.apples.forEach(ve=>{ve.tr===B.o&&ve.state==="on"&&(ve.state="wait",ve.t=Z(0,2))})));let Te=ui-(M.age-z);for(let ve=0,me=0;ve<1&&!M.alert;ve+=Pe/Te)M.lift=ii(ve),se&&_t()<Pe*3&&Ht(se,1),(me+=Pe)>3&&(me=0,S("beam",.5)),yield 0}if(!M.alert){for(M.thing=null,M.lifting=!1,M.lift=0,Ji(B),M.aboard=B,Et(ye(M.pos.x,M.pos.y-1,M.pos.z),8,"star"),S("sparkle",.4);M.beam>0;)M.beam=xt(0,M.beam-Pe*3),yield 0;M.spot=null}}if(!M.alert)for(M.until=M.age+sn,M.aboard&&(M.happy=1);!M.alert&&M.age<M.until;)yield*zt(1,1.25);if(M.alert){if(M.beam=0,M.wob=.6,M.happy=0,M.aboard)B.small=.45,M.aboard=null,Tn(B,M.pos,4.5);else if(M.lifting){let ae=B.b?B.b.root.position:B.o.g.position;B.small=Ce(1,.45,M.lift),Tn(B,ae,xt(.7,3.4*M.lift)),B.b&&Ht(B.b,6)}M.lifting=!1,M.thing=null,S("zip",.6),M.side=M.pos.x>g.pos.x?1:-1,yield*it(M.side*4.6,7.2,-25,1.6,!0,2.4);for(let ae=0;!M.hit&&ae<16;ae+=Pe){let Te=M.age;M.to.set(M.side*(Ui?3+ee(Te*3.4)*2.6:3.6+ee(Te*.9)*1.2),Ui?6+ee(Te*5)*1.7:6.8,-24),M.pull=Ui?3:1.7,yield 0}M.hit||id(),M.gone=!0,M.smoke=1,S("panic",.8);let z=M.pos.x,se=z>0?1:-1;yield*it(z-se*1.6,M.pos.y-1.2,-25,.6,!0,3.4),yield*it(z+se*1.2,M.pos.y+.5,-27,.7,!0,3.4),yield*it(se*26,7.5,-38,2.6,!0,1.3)}else{M.gone=!0;let z=M.aboard?.id;M.aboard=null,z&&e.took?.(z),yield .6,S("zip",.8),yield*it(c*-26,13,-34,2.2,!0,1.8)}M===y&&ed()}let Qf=()=>Zt.find(c=>ce.back.includes(c.id)&&Sn(c));function*lm(){let c=_t()<.65?1:-1,y=Wt(c,{friend:!0,fast:1});yield*it(c*5,7,-24,3.2,!0,.9),M.seen=!0,ot=td(),Ie=0,yield*it(c*-3,7,-22,1.8,!0,1.1);for(let L;L=Qf();){let D=L.b,B=M.spot=Ze(L).clone();B.y=0,D&&(B.x=Je(B.x,-2.6,2)),yield*it(B.x*.5+c*.4,4.7,-7.5,3.2,!0,1.7),S("beam",.8);for(let z=0;z<1;z+=Pe/.5)M.beam=z,yield 0;M.beam=1,M.lift=1,M.thing=L,M.lifting=!0,D?(D.stolen=!1,D.held=!0,D.away=0,D.flap=1,D.root.visible=!0):(L.o.gone=!1,L.o.held=!0,L.o.g.visible=!0);for(let z=0,se=0;z<1;z+=Pe/5)M.lift=1-ii(z),D&&_t()<Pe*3&&Ht(D,1),(se+=Pe)>2.5&&(se=0,S("beam",.5)),yield 0;for(M.lifting=!1,M.thing=null,M.lift=0,Yt(L,B.x,B.z),Et(ye(B.x,.15,B.z+.2),9,"dust",.9),Et(ye(B.x,.8,B.z+.3),10,"star"),S("plop",.5),S("sparkle",.7),D?(fr(D),D.jump(2),Ht(D,3),Ae(D.pos,D.height+.15)):(L.o.busy=1.2,L.o.puff.kick(-1.6),L.o.swing.kick(.5)),!On&&!A.asleep&&A.jump(2.2),e.returned?.(L.id);M.beam>0;)M.beam=xt(0,M.beam-Pe*3),yield 0;M.spot=null,yield .4}M.happy=1,yield*it(c*3,6.6,-18,1.6,!0,1.5),M.gone=!0,S("zip",.8),yield*it(c*-26,13,-34,2.2,!0,1.8),M===y&&ed()}function ed(){let c=M&&M.alert;dt(),M=null,Be=e.debug?.visit??Z(12,30),je().forEach(y=>{y.gaze=0,y.startled=0}),c||Ei()}function*td(){nd(),g.hold(),g.do("gaze","wow"),g.look=M.pos;let c=!1,y=oe+6;for(;M&&!M.gone;){if(M.spot&&!c&&yn(g.pos.x-M.spot.x)<1.2)c=!0,g.do("idle","wow"),g.go(M.spot.x+(M.spot.x>-.9?-1.6:1.6),.35,1.2),yield K(g),g.do("gaze","wow");else if(oe>y&&!M.spot){y=oe+Z(5,9);let L=_t();if(L<.45)g.do("idle","wow"),g.go(Z(-1.6,.8),Z(-.4,.5),1),yield K(g);else if(L<.75){g.do("wave",M.friend?"laugh":"rage");for(let D=0;D<1.6&&M&&!M.spot;D+=Pe)pe(g,M.pos.x,M.pos.z),yield 0}if(!M)break;g.do("gaze","wow")}M&&pe(g,M.pos.x,M.pos.z),yield 0}g.do("idle","wow"),g.look=null,yield 6}function nd(){ms(),Ne=!1,Vt=0,A.held=A.lower=!1,A.doze=0,A.joy=0,A.want=0,A.goal=null,g.down=0,g.goal=null,g.shiver=0}let Ui=null,ml=null,Os=ln(et(Rt([0,0,-.3],[0,0,.26],.075,15921910),Xn([0,0,.26],[0,0,.5],.075,.005,15747132),I(Le(.34,.02,.14,15747132),0,0,-.26),I(Le(.02,.34,.14,15747132),0,0,-.26)),{ink:.014}),ks=R(0,0,0,1,1,16752704);Os.visible=ks.visible=!1,r.add(Os);function cm(c){Ui={pos:c.clone(),vel:ye(M.side*4,4.4,-1.5),t:0}}function id(){if(!M||M.hit)return;M.hit=!0,M.wob=1.6,Ui=null,Os.visible=ks.visible=!1,At=.3,Ko=1,od(3),De=.35,S("blast",1);let{x:c,y,z:L}=M.pos;for(let D=0;D<150;D++){let B=1-2*(D+.5)/150,z=Wr(1-B*B),se=D*2.39996,ae=Z(3,11);xs({x:c,y,z:L+1.5,vx:z*pt(se)*ae,vy:B*ae,vz:z*ee(se)*ae*.4,life:Z(.8,1.8),size:Z(1.3,2.8),c:Pn([16769126,16751164,16774864,16738890]),g:.8,twinkle:D%3===0,near:!0})}for(let D=0;D<12;D++)w.add("dust",c+Z(-1.4,1.4),y+Z(-.7,.7),L+1.6,Z(-1.4,1.4),Z(-.5,1),0,Z(1,1.8),{g:-.2,size:3.4,grow:1.4});ml={from:ye(c,y-.6,L+1),k:0}}function hm(){(!M||!M.won)&&(M&&(M.won=!0),e.won?.())}function um(c){if(Ui&&M&&!M.hit){let y=Ui;y.t+=c,tn.copy(M.pos).sub(y.pos);let L=tn.length(),D=Ce(6,17,an(1,y.t/.9));tn.multiplyScalar(D/xt(L,.01)),tn.x+=ee(y.t*5)*3.4*Je((L-5)/10),tn.y+=pt(y.t*4)*2.4*Je((L-5)/10),y.vel.lerp(tn,1-Math.exp(-c*Ce(.8,7,Je((y.t-.35)/1.3)))),y.pos.addScaledVector(y.vel,c),Os.visible=ks.visible=!0;let B=1+Je(-y.pos.z/16)*1.6;Os.position.copy(y.pos),Os.scale.setScalar(B),Os.lookAt(Fn.copy(y.pos).add(y.vel)),Fn.copy(y.vel).normalize().multiplyScalar(-.45*B).add(y.pos),ks.position.copy(Fn),ks.quaternion.copy(o.quaternion),ks.scale.setScalar(B*Z(1.3,1.8)),ks.material.opacity=.95,w.add("dust",Fn.x,Fn.y,Fn.z,Z(-.2,.2),Z(-.1,.2),0,Z(1.2,2),{g:-.05,size:.8*B,grow:1});for(let z=0;z<2;z++)xs({x:Fn.x,y:Fn.y,z:Fn.z,vx:Z(-.5,.5),vy:Z(-.5,.5),vz:Z(0,1),life:.3,size:.7,c:16760928,near:!0});(L<D*c+1.4||y.t>4.5)&&id()}else Ui&&(Ui=null,Os.visible=ks.visible=!1);if(ml){let y=ml;y.k=an(1,y.k+c/1.9);let L=y.k*y.k*(1.6-.6*y.k),D=Ce(y.from.x,2.75,L),B=Ce(y.from.y,1.15,L)+ee(y.k*ct)*1.3,z=Ce(y.from.z,1.3,L);for(let se=0;se<3;se++)xs({x:D+Z(-.06,.06),y:B+Z(-.06,.06),z,vx:Z(-.4,.4),vy:Z(-.1,.6),vz:0,life:Z(.4,.8),size:Ce(2,1,L),c:Pn([3718645,15138303,9303039]),g:.4,near:!0});y.k===1&&(ml=null,Et(ye(2.75,1.15,1.4),14,"star"),S("sparkle",.8),hm())}}let fm=()=>{g.faceH=M.side*1.85,g.look=M.pos,g.aimUp=Nt(g.aimUp,.72+ee(oe*2.3)*.05,9,Pe)},dm=ye(0,-1,0);function*Vh(c,y){for(let L=0;L<c&&M&&!(y&&y());L+=Pe)fm(),yield 0}function*pm(){nd(),je().forEach(c=>{c.goal=null}),g.hold(),g.do("idle","rage"),g.look=M.pos,pe(g,M.pos.x,M.pos.z),yield .9,Ai.n=0,S("pump",.7),g.go(Je(g.pos.x,-1.5,.7),.2,2.8),yield K(g),g.hold("tube"),g.do("aim","rage"),S("thock",.5),yield*Vh(6,()=>M.hit||M.pos.z<-19);for(let c=0;c<4&&M&&!M.hit;c++)S("lock",c===3?.9:.6),M.lock=c+1,yield*Vh(c===3?.55:.32);if(M&&!M.hit){g.items.tube.updateWorldMatrix(!0,!1);let c=g.items.tube.localToWorld(ye(0,0,.72)),y=g.items.tube.localToWorld(ye(0,0,-.7));g.kick=1,At=.25,S("missile"),cm(c),w.add("star",c.x,c.y,c.z,0,0,0,.22,{g:0,size:3,flat:!0});for(let L=0;L<14;L++)w.add("dust",y.x,y.y,y.z,Z(-.7,.7)+(y.x-c.x)*1.5,Z(-.6,.5),Z(.2,1.4),Z(.8,1.5),{g:-.2,size:1.3,grow:1.6});yield*Vh(6,()=>M.hit)}for(g.hold("tube"),g.faceH=.2,g.look=null,g.do("cheer",g.stage===3?"evilgrin":"laugh"),On||A.jump(2.4),Ge.forEach(c=>{!c.away&&!c.y&&(c.jump(Z(1.6,2.4)),c.joy=1)}),A.joy=1,S("cluck"),yield 2.1,g.hold(),g.do(g.stage===3?"rub":"dance",g.stage===3?"evilgrin":"laugh"),yield 2.2;M;)yield 0;je().forEach(c=>{c.joy=0}),Ei()}let sd=[];un.traverse(c=>{c.isMesh&&sd.push([c,c.material])});let[mm,gm]=[16777215,16730168].map(c=>new mn({color:c,fog:!1,toneMapped:!1})),rd=new ps(260,9),zs={t:0,c:""};function od(c){ge=[.09,.11,.17][c-1],we=[.6,.72,1][c-1],zs.t=ge+.18,rd.kick(5+c*2),c===3&&(De=.5)}function xm(c){zs.t=xt(0,zs.t-c);let y=zs.t?zs.t>.13?"white":"red":"";y!==zs.c&&sd.forEach(([D,B])=>{D.material=y?y==="white"?mm:gm:B}),zs.c=y;let L=Je(rd.step(c),-.3,.3);un.scale.set(Ni*(1+L),Ni*(1-L),Ni*(1+L))}function ad(c){let[y,L]=Ms(c),D=bl(c)*Ni;return[y,L-D*.12,xt(44,D*.92+16),xt(40,D*.5+16)]}let ld=(c,y)=>[M.pos,...M.trail.map(L=>L.p)].some(L=>{let[D,B,z,se]=ad(L);return on((c-D)/z,(y-B)/se)<1});function ym(c,y){if(!M||M.friend||!M.seen||M.alert||M.gone||(c!==void 0&&o.updateMatrixWorld(),c!==void 0&&!ld(c,y)))return 0;if(M.age<M.safe)return qe-(M.ping??-9)>.15&&(M.ping=qe,S("tink",.3)),-1;M.hits++,M.fast*=1.3,M.safe=M.age+Ti,M.turn=.35,M.wob=1.5;let L=M.hits,[D]=Ms(M.pos),B=c===void 0||yn(c-D)<4?_t()<.5?-1:1:Math.sign(D-c);od(L),S(`hit/${L}`,1),M.vel.x+=B*Z(4,5.5),M.vel.y+=Z(1.5,3),M.thing||(M.to.x=(M.pos.x>0?-1:1)*Z(2.5,5));let z=ye(M.pos.x-B*.5,M.pos.y,M.pos.z+1.5);for(let se=0;se<26+L*10;se++){let ae=Z(0,ct*2),Te=Z(2,6+L);xs({x:z.x,y:z.y,z:z.z,vx:pt(ae)*Te,vy:ee(ae)*Te,vz:0,life:Z(.3,.8),size:Z(.8,1.7),c:Pn([16769126,16751164,16774864]),g:1.6,near:!0})}for(let se=0;se<6+L*4;se++)w.add("chip",z.x,z.y,z.z,B*Z(-3,1)+Z(-1.5,1.5),Z(1,5),Z(0,1.5),Z(.8,1.4),{g:8,size:Z(1.2,2.8)});return Ai.n=L,Ai.pop.kick(9),L>=bn&&(M.alert=!0,ot=pm(),Ie=0),L}let Ai={n:0,pop:new ps(170,9),at:ye()},_m=[0,1,2].map(()=>{let c=et(Xn([0,.1,0],[0,.34,0],.03,.062,16730682),I(_e(.042,.042,.042,16730682,{detail:1}),0,0,0));return ln(c,{ink:.02}),c.traverse(y=>{y.material&&y.material.emissive&&(y.material=y.material.clone(),y.material.emissive.set(16724e3),y.material.emissiveIntensity=.7)}),c.visible=!1,r.add(c),c});function vm(c){(!M||M.gone)&&(Ai.n=0);let y=Ai.pop.step(c);Ai.at.set(g.root.position.x,g.root.position.y+2.4+xt(0,y)*.5,g.root.position.z+.1),_m.forEach((L,D)=>{L.visible=D<Ai.n&&!0,L.visible&&(L.position.copy(Ai.at),L.position.x+=(D-(Ai.n-1)/2)*.27,L.rotation.z=-(D-(Ai.n-1)/2)*.16,L.scale.setScalar(1.5*(1+y)))})}function Mm(c){if(M){M.age+=c;let y=M.age,L=M.wob,D=M.vel,B=an(c,.05),z=M.pull*(M.alert||M.gone?1:M.fast);M.wob=Nt(M.wob,M.gone&&M.smoke?1:0,2.2,c),M.shield=y<M.safe&&!M.alert&&!M.gone,M.shield&&(M.turn-=c)<0&&(M.turn=Z(.32,.6),M.spot?M.zig.set(M.to.x+(M.pos.x>M.to.x?-1:1)*Z(1.4,2.6),M.to.y+Z(-.4,1.4),M.to.z):M.zig.set((M.pos.x>0?-1:1)*Z(1.5,5.5),Z(4.8,7.8),Z(-24,-16)));let se=M.shield&&M.turn<.6&&M.zig.lengthSq()?M.zig:M.to;if(M.shield&&(z=4),D.x+=((se.x-M.pos.x)*z*z-2*z*D.x)*B,D.y+=((se.y-M.pos.y)*z*z-2*z*D.y)*B,D.z+=((se.z-M.pos.z)*z*z-2*z*D.z)*B,M.pos.addScaledVector(D,B),M.trail=[{p:M.pos.clone(),t:qe},...M.trail.filter(me=>qe-me.t<.2)],M.seen&&!M.gone){let[me,Qe]=Ms(M.pos),ht=bl(M.pos),Bt=Ni*.7*ht+5-Qe,Gt=Ni*.8*ht,Rn=an(1,c*9);Bt>0&&(M.pos.y-=Bt/ht*Rn,D.y=an(D.y,0));let Oi=xt(0,Gt-me)-xt(0,me+Gt-fi);Oi&&(M.pos.x+=Oi/ht*Rn,D.x*Oi<0&&(D.x=0))}let ae=Ni;un.position.set(M.pos.x+ee(y*27)*.14*L,M.pos.y+ee(y*1.3)*.16+(M.happy?yn(ee(y*11))*.4:0),M.pos.z),un.rotation.set(.2+ee(y*.9)*.05+Je(D.z*.03,-.25,.25)+ee(y*17)*.16*L,ee(y*.5)*.3,Je(-D.x*.075,-.6,.6)+ee(y*1.1)*.04+ee(y*13)*.24*L),$i.rotation.y=ee(y*1.7)*.7,$i.position.y=M.alert?yn(ee(y*14))*.05:0;let Te=M.alert?[16730698,16747098]:[16769126,6746367,16743120];jo.forEach((me,Qe)=>me.material.color.set(M.alert?Qo(y*7+Qe)%2?Te[0]:5904930:Qe<M.hits*3?_t()<.12?16756832:2759202:Te[(Qe+Qo(y*5))%3]));let ve=.55+.45*ee(y*(M.alert?15:5));P.material.color.set(M.alert?16743014:10479871),$.material.color.set(Te[M.alert?0:Qo(y*1.6)%3]);for(let[me,Qe,ht,Bt]of[[P,M.shield?4.4+ee(y*16)*.4:3.5,M.shield?.95:.34,.05],[$,1.7,.5+.45*ve,-.2]])me.position.set(un.position.x,un.position.y+Bt*ae,un.position.z+(Bt<0?ae*.5:-ae)),me.quaternion.copy(o.quaternion),me.scale.setScalar(Qe*ae),me.material.opacity=ht;if(_t()<c*(M.smoke?40:M.hits*5)&&w.add("dust",un.position.x+Z(-.6,.6),un.position.y,un.position.z+1,Z(-.3,.3),Z(0,.7),0,1.7,{g:-.3,size:2.6,grow:1.4}),re.visible=ie.visible=M.beam>.02&&!!M.spot,re.visible){tn.copy(un.position),tn.y-=.16*ae,Fn.copy(M.spot).sub(tn);let me=Fn.length();re.position.copy(tn),re.quaternion.setFromUnitVectors(dm,Fn.multiplyScalar(1/me)),re.scale.set(M.beam*1.5,me*M.beam,M.beam*1.5),re.material.opacity=(.36+ee(y*19)*.06)*M.beam,ie.position.set(M.spot.x,.03,M.spot.z),ie.scale.setScalar(M.beam*1.5*(1+ee(y*9)*.05)),ie.material.opacity=.5*M.beam}if(M.lifting&&M.thing){let me=M.lift,Qe=me*me,ht=M.thing.o?M.thing.o.home.y:0;kn(M.thing,Ce(M.spot.x,M.pos.x,Qe)+ee(y*3)*.05,ht+me*(M.pos.y-.4-ht),Ce(M.spot.z,M.pos.z,Qe),Ce(1,.45,me),me*9)}}else Qf()&&!ce.still&&!g.home&&!A.asleep&&!ur&&!Re.s?(Qt-=c)<0&&(Qt=2,Re.s=lm(),Re.w=0):(ce.ufo||e.debug?.visit!=null)&&!ce.still&&!g.home&&!A.asleep&&!ur&&!Re.s&&!(ce.stage===3&&Ne&&_t()<.98)&&(Be-=c)<0&&(Re.s=am(),Re.w=0);Re.s&&We(Re,c),um(c),qr(c),vm(c)}let Wh=1800,Qi=new Cs(new gn(.085,0),Object.assign(ds(new mn({color:16777215,fog:!1,toneMapped:!1})),{blendDst:Vc}),Wh),Bs=[],Ko=0,cd=e.debug?.show??Z(3,6),gl=new Bn,Sm=new rt;Qi.instanceColor=new Zs(new Float32Array(Wh*3),3),Qi.frustumCulled=!1,Qi.count=0,Qi.renderOrder=-1,r.add(Qi);let hd=[16734810,16763196,6283402,6080767,13208575,16747216,16773572],xs=c=>{Bs.length>=Wh&&Bs.shift(),Bs.push({age:0,size:1,g:.9,drag:1.5,...c})};function bm(c,y,L){let D=Pn(["ball","ball","ring","willow","heart","double"]),B=Pn(hd),z=Pn(hd),se=D==="heart"||D==="ring"?44:84,ae=Z(3.6,5),Te=Z(-.5,.5);Ko=1,S("boom",.45);for(let ve=0;ve<se;ve++){let me=ve/se*ct*2,Qe;if(D==="heart")Qe=ye(16*ee(me)**3,13*pt(me)-5*pt(2*me)-2*pt(3*me)-pt(4*me),0).multiplyScalar(ae/15);else if(D==="ring")Qe=ye(pt(me),ee(me)*.45,ee(me)).multiplyScalar(ae).applyAxisAngle(ye(0,0,1),Te);else{let Gt=1-2*(ve+.5)/se,Rn=Wr(1-Gt*Gt),Oi=ve*2.39996;Qe=ye(Rn*pt(Oi),Gt,Rn*ee(Oi)).multiplyScalar(ae*Z(.86,1.04)*(D==="double"&&ve%2?.5:1))}let ht=_t(),Bt=_t()<.4;for(let[Gt,Rn]of[[1,1],[.93,.62],[.86,.4]])xs({x:c,y,z:L,vx:Qe.x*Gt,vy:Qe.y*Gt,vz:Qe.z*Gt,size:Rn,life:D==="willow"?2.2+ht*.8:1.3+ht*.6,c:D==="willow"?16765562:D==="double"&&ve%2?z:B,g:D==="willow"?1.5:.8,twinkle:Bt})}}function*ud(){let c=Z(-3.5,8),y=Z(-24,-18),L=Z(4,6)-ne.cloud*.8,D={x:c,y:.5,z:y};_t()<.5&&S("rocket",.4);for(let B=0;B<1;B+=Pe/1.05)D.y=Ce(.5,L,1-(1-B)**2),D.x=c+ee(B*9)*.1,xs({x:D.x,y:D.y,z:y,vx:Z(-.15,.15),vy:-.6,vz:0,life:.45,c:16767392,size:.7}),yield 0;bm(D.x,D.y,y)}function*wm(c){let y=c?18+Qo(_t()*6):10+Qo(_t()*4);for(let L=0;L<y;L++)Yr.push({s:ud(),w:0}),_t()<(c?.5:.3)&&Yr.push({s:ud(),w:.25}),yield Z(.9,2.2);cd=Z(3,6)}let Yr=[],Qo=Math.floor;function Em(c){let y=ce.sky||ll,L=Tt.alt<-5&&ne.rain<.25&&ne.snow<.35&&ne.fog<.4&&!y.storm&&!ce.still,D=ce.show||(e.debug?.show!=null?2:0);L&&D&&!$e.s&&(cd-=c)<=0&&($e.s=wm(D===2),$e.w=0,ce.show=0,e.shown?.()),L||($e.s=null),$e.s&&We($e,c);for(let se=Yr.length-1;se>=0;se--)We(Yr[se],c),Yr[se].s||Yr.splice(se,1);Ko=xt(0,Ko-c*1.6);let B=1-Je((ne.cloud-.6)/.4)*.45,z=0;for(let se=Bs.length-1;se>=0;se--){let ae=Bs[se];if(ae.age+=c,ae.age>ae.life){Bs.splice(se,1);continue}let Te=Math.exp(-ae.drag*c);ae.vx*=Te,ae.vy=ae.vy*Te-ae.g*c,ae.vz*=Te,ae.x+=ae.vx*c,ae.y+=ae.vy*c,ae.z+=ae.vz*c;let ve=ae.age/ae.life,me=ae.size*(1-ve*ve)*(ae.twinkle&&ve>.5?.45+.55*yn(ee(ae.age*31)):1);gl.position.set(ae.x,ae.y,ae.z),gl.scale.setScalar(xt(.01,me)),gl.updateMatrix(),Qi.setMatrixAt(z,gl.matrix),Qi.setColorAt(z,Sm.set(ve<.06?16777215:ae.c).multiplyScalar(B)),z++}Qi.count=z,z&&(Qi.instanceMatrix.needsUpdate=!0,Qi.instanceColor.needsUpdate=!0)}function Tm(c,y,L){if(!c.asleep){if(c.away){oe>c.away&&(c.away=0,c.root.visible=!0,c.pos.set(-4.6,0,.5),c.go(-2.2,.7,1.1),c.think=oe+4,Et(c.pos,6));return}if(M&&M.seen&&!M.gone){if(c!==M.thing?.b){c.want=0,c.eat=null;let D=c.pos.x-M.pos.x,B=M.beam>.02&&on(D,c.pos.z-M.pos.z)<.95&&!(c.chad&&On);B&&!c.busy?c.go(c.pos.x+(D<0?-.5:.5),Je(c.pos.z,-.6,1.5),1.3):B||(c.goal=null),c.gaze=1,c.startled=1,pe(c,M.pos.x+.01,M.pos.z+.4)}return}if(c.gaze=0,Ne||ce.stage===3&&!ce.caught&&g&&on(c.pos.x-g.pos.x,c.pos.z-g.pos.z)<.95){let D=c.pos.x-g.pos.x,B=c.pos.z-g.pos.z,z=on(D,B)||1;z<1.25&&c.think<oe&&(c.think=oe+.5,c.go(Je(c.pos.x+D/z*1.4+Z(-.4,.4),-3.4,2.4),Je(c.pos.z+B/z*1.1+Z(-.4,.4),-1.3,1.5),1.9),Ht(c,2),c.startled=1,_t()<.4&&c.jump(1.8));return}if(xe&&xe.includes(c)){c.startled=0;return}if(c.chad||(c.startled=0),c.seated&&!c.held&&!On){if(c.eat&&oe>c.eat.until&&(c.eat=null),c.eat?pe(c,c.eat.x,tt.z+.8):oe>c.think&&(c.think=oe+Z(2.5,5),!c.joy&&!c.startled&&(c.pecks=oe+Z(1.2,2.4))),c.want=!c.startled&&!c.joy&&(c.eat||c.pecks>oe)&&ee(oe*3.4)>-.1?1:0,c.peck>.8&&_t()<L*5){let D=c.pos.x+ee(c.h)*.36,B=c.pos.z+pt(c.h)*.36,z=w.k.grain.list.find(se=>se.landed&&on(se.x-D,se.z-B)<.4);z&&(z.gone=!0),w.add("grain",D,.08,B,Z(-.4,.4),Z(.5,1),Z(0,.4),1.6,{size:.8})}return}if(c.eat){let D=on(c.eat.x-c.pos.x,c.eat.z-c.pos.z);if(oe>c.eat.until)c.eat=null,c.want=0;else if(D>.22)c.busy||c.go(c.eat.x,c.eat.z,c.chad?.9:1.15),c.want=0;else{if(c.goal=null,c.want=ee(oe*(c.chad?4.2:6)+y*1.7)>-.1?1:.1,c.want===1&&_t()<L*5){let B=w.k.grain.list.find(z=>z.landed&&on(z.x-c.pos.x,z.z-c.pos.z)<.55);B&&(B.gone=!0)}_t()<L*.5&&(c.eat.x+=Z(-.25,.25))}return}if(!(c.held||c.chad&&(!g.home&&!Yi||On))){if(oe>c.think)if(c.think=oe+Z(1.4,4.5),_t()<.5){let B=c.chad?tt:y>3&&!Ge[0].stolen?Ge[0].pos:c.home;c.go(Je(B.x+Z(-1.1,1.1),-3.5,2.5),Je(B.z+Z(-.6,.6),-1.4,1.5),Z(.35,.7))}else c.pecks=oe+Z(.6,1.6);c.want=!c.busy&&c.pecks>oe&&ee(oe*8+y)>0?1:0}}}function Am(){let c=je().filter(y=>!y.held&&!y.away);for(let y=0;y<c.length;y++){for(let L=y+1;L<c.length;L++)Cm(c[y],c[L],c[y].seated?.62:.42);if(c[0].seated&&y>0){let L=c[y].pos,D=L.x-tt.x;L.z>tt.z&&yn(D)<.5&&(L.x+=(D<0?-1:1)*.012)}if(Lt.visible&&c[y].tub!=="in"&&c[y].tub!=="hop"&&ea(c[y].pos,mt,.56),!On||!c[y].chad){let L=g.pos,D=c[y].pos.x-L.x,B=c[y].pos.z-L.z,z=on(D,B)||1,se=c[y].chad?.45:.42;z<se&&g.act!=="lift"&&(c[y].pos.x+=D/z*(se-z)*.3,c[y].pos.z+=B/z*(se-z)*.3);let ae=c[y].pos.x-2.75,Te=c[y].pos.z-1.2,ve=on(ae,Te)||1;if(ve<.62&&(c[y].pos.x+=ae/ve*(.62-ve)*.4,c[y].pos.z+=Te/ve*(.62-ve)*.4),On){let me=c[y].pos.x-.45,Qe=c[y].pos.z-.45,ht=on(me,Qe)||1;ht<1.05&&(c[y].pos.x+=me/ht*(1.05-ht)*.4,c[y].pos.z+=Qe/ht*(1.05-ht)*.4)}}}}function ea(c,y,L){let D=c.x-y.x,B=c.z-y.z,z=on(D,B)||1;z<L&&(c.x+=D/z*(L-z)*.35,c.z+=B/z*(L-z)*.35+.002)}function Rm(){if(A.pos.copy(tt),A.held||On||g.act==="lift")return;let c=g.pos.x-tt.x,y=g.pos.z-tt.z,L=on(c,y)||1;L<.52&&(g.pos.x+=c/L*(.52-L)*.4,g.pos.z+=y/L*(.52-L)*.4)}function Cm(c,y,L){let D=c.pos.x-y.pos.x,B=c.pos.z-y.pos.z,z=on(D,B)||1;if(z<L){let se=(L-z)/z*.25;c.chad||(c.pos.x+=D*se,c.pos.z+=B*se),y.chad||(y.pos.x-=D*se,y.pos.z-=B*se)}}let Zr=new Set,xl=ye(-3.86,0,-2.75),Xh=[[-.6,.8],[1.85,.75],[-.4,-.3],[1.2,1.35],[-.15,1.3]],hr=c=>c.chad?"chad":`hen${Ge.indexOf(c)}`,qh=()=>ce.hour>=22||ce.hour<8,ta=()=>ce.hour>=6&&ce.hour<8,ys=c=>qh()&&!(ta()&&Zr.has(c)),ur=!1,na=0,fd=0,ia=(c,y,L=1)=>{for(let D=0;D<L;D++)w.add("zed",c.x+.15+D*.12,y+D*.16,c.z+.2,.1,.24,0,2.6,{g:0,sway:.18,spin:.4,r:0,flat:!0,size:.75+D*.25,grow:.25})},fr=c=>S(c.chad?Us.indexOf("tall")<=ce.form?Pn(["cluck","crow"]):ce.form<2?"peep":"cluck":c===Ge[1]?"crow":Ge.indexOf(c)>2?"peep":"cluck",c===Ge[1]||c.chad?.5:.6);function dd(c){c.asleep=!0,c.bedAt=c.upAt=0,Object.assign(c,{goal:null,eat:null,want:0,joy:0,startled:0,gaze:0,sail:0,pecks:0,faceH:void 0,bedH:Z(-.6,.6)})}function Yh(c){c.asleep=!1,c.bedAt=c.upAt=0,c.think=oe+Z(1,2.5),c.actAt=.7,c.sq.kick(1.4),ta()&&(Zr.add(hr(c)),e.woke?.(hr(c))),c.chad&&Ei()}function Im(){qh()&&(ys("keeper")&&!ce.still&&(g.home=!0,g.pos.copy(xl)),je().forEach((c,y)=>{ys(hr(c))&&(y?(c.pos.set(Xh[y-1][0],0,Xh[y-1][1]),c.h=Z(-.7,.7)):c.seated||(c.pos.set(.45,0,.45),c.h=.2),dd(c),c.sl=1)}))}function*Pm(){g.hold(),g.do("yawn","yawn"),g.look=null,yield 2.4,g.do("idle","sleepy"),g.go(-3.1,-.9,.9),yield K(g),g.go(xl.x,xl.z,.75),na=1,yield K(g),g.home=!0,ur=!1,g.goal=null,yield .25,na=0,S("knock",.25),Ei()}function*Lm(){na=1,S("knock",.3),yield .5,g.home=!1,g.pos.copy(xl),g.h=.6,g.hold(),g.do("idle","sleepy"),g.look=null,g.go(-3.1,-.9,.8),yield K(g),na=0,g.go(-1.9,.3,.8),yield K(g),g.faceH=.25,g.do("yawn","yawn"),yield 2.5,g.do("wave",g.stage===3?"evilgrin":"smile"),yield 1.8,Ei()}function*Dm(){for(;;){if(g.home){yield 1;continue}g.hold(),g.do("idle",g.stage===3?"sneak":"smile"),g.go(Z(-2.4,-.7),Z(-.5,.7),.6),yield K(g),g.faceH=.3,g.do(Pn(["wave","yawn"]),Pn(["smile","yawn"])),yield 2.4,g.do("idle","smile"),yield Z(1,3)}}let $n=(()=>{let c=D=>{let B=Object.assign(document.createElement("canvas"),{width:128,height:112}),z=B.getContext("2d");z.fillStyle="#ffffff";for(let[ae,Te,ve]of[[40,40,27],[70,32,30],[94,48,25],[66,56,30],[38,86,8],[27,101,5]])z.beginPath(),z.arc(ae,Te,ve,0,7),z.fill();z.font="44px sans-serif",z.textAlign="center",z.textBaseline="middle",z.fillStyle="#000",z.fillText(D,67,47);let se=new Js(B);return se.colorSpace=zn,se},y=new Pt(new Li(1.05,.92),ds(new mn({fog:!1,toneMapped:!1,opacity:0}))),L={};return y.visible=!1,y.renderOrder=5,r.add(y),{m:y,who:null,t:0,next:2,start(D){let B=Pn(D.chad?["\u{1F33D}","\u2B50","\u{1F6F8}","\u{1F308}","\u{1F34E}"]:["\u{1F33D}","\u{1F41B}","\u{1F34E}","\u{1F33B}"]);this.icon=B,y.material.map=L[B]??(L[B]=c(B)),y.material.needsUpdate=!0,this.who=D,this.t=0}}})();function Nm(c){!M&&!Re.s&&!ce.still&&(je().forEach((D,B)=>{let z=hr(D),se=ys(z);if(se&&!D.asleep){if(D.chad?!g.home||D.held||D.tub:D.away||D.held)return;D.bedAt||(D.bedAt=oe+(D.chad?1.5:Z(1,9))),oe>D.bedAt&&(B&&!D.bedGo&&(D.bedGo=oe+6,D.eat=null,D.go(...Xh[B-1],.5)),(!B||!D.busy||oe>D.bedGo)&&(D.bedGo=0,dd(D),D.chad&&Ei()))}!se&&D.asleep&&(D.upAt||(D.upAt=oe+(D===Ge[1]?.6:Z(1.5,7))),oe>D.upAt&&(Yh(D),D===Ge[1]&&S("crow",.45)))}),ys("keeper")&&!g.home&&!ur&&!A.held&&!M&&(ur=!0,Ei()),!ys("keeper")&&g.home&&!g.up&&(g.up=!0,ot=Lm(),Ie=A.asleep?.2:Z(1,3)),g.home||(g.up=!1)),d.door.rotation.y=Nt(d.door.rotation.y,-1.9*na,6,c);let L=je().filter(D=>D.asleep);if((fd-=c)<0){if(fd=Z(1,2.2),L.length){let D=Pn(L);D!==$n.who&&ia(D.pos,D.height+.05)}g.home&&_t()<.6&&ia(ye(-3.6,0,-2.6),2.6,2)}if($n.who){let D=$n.who,B=($n.t+=c)/4.6;if(B>=1||!D.asleep)$n.who=null,$n.m.visible=!1,$n.next=Z(1.5,4);else{let z=Ns(B,.2);$n.m.visible=!0,$n.m.material.opacity=z*.92,$n.m.scale.setScalar(.55+z*.35),$n.m.position.set(D.pos.x+.42,D.height+.42+ee(oe*1.4)*.03,D.pos.z+.1),$n.m.quaternion.copy(o.quaternion)}}else L.length&&($n.next-=c)<0&&$n.start(_t()<.5&&A.asleep?A:Pn(L))}let yl=new ps(120,5),Hs={on:null,s:null,w:0},dr={s:null,w:0},_l={s:null,w:0},pr=0,mr=0,pd=(c,y)=>{let L=et(I(_e(.15,.14,.21,c,{detail:1}),0,.16,-.02),I(_e(.115,.11,.12,c,{detail:1}),0,.29,.17),I(_e(.022,.018,.016,15043210,{detail:0,jitter:0}),0,.285,.29));for(let D of[-1,1])L.add(I(rn(.02,de.ink),D*.062,.32,.262),I(_e(.05,.035,.09,y,{detail:0}),D*.09,.04,.06));return L},Um={rabbit(){let c=pd(15786703,14732466);for(let y of[-1,1])c.add(I(_e(.034,.14,.024,15786703,{detail:1}),y*.05,.48,.13,-.16,0,y*-.16),I(_e(.018,.1,.014,15771808,{detail:1}),y*.052,.48,.152,-.16,0,y*-.16));return c.add(I(_e(.06,.06,.06,16777215,{detail:1}),0,.2,-.23)),c},mouse(){let c=pd(11117480,14264736);for(let y of[-1,1])c.add(I(_e(.07,.07,.02,13219e3,{detail:1}),y*.09,.4,.14));return c.add(Rt([0,.1,-.2],[.05,.2,-.45],.014,14264736,4)),c.scale.setScalar(.72),c},frog(){let y=et(I(_e(.16,.11,.17,6273098,{detail:1}),0,.12,0),I(_e(.13,.07,.1,13232026,{detail:1}),0,.09,.09));for(let L of[-1,1])y.add(I(_e(.05,.05,.05,6273098,{detail:1}),L*.08,.23,.07),I(rn(.026,de.ink),L*.082,.24,.108),I(_e(.05,.05,.12,4889658,{detail:0}),L*.16,.06,-.04,0,L*.5));return y},hedgehog(){let c=et(I(_e(.12,.11,.18,15255968,{detail:1}),0,.13,.06),I(rn(.024,de.ink),0,.13,.25));for(let y of[-1,1])c.add(I(rn(.016,de.ink),y*.05,.18,.2));for(let y=0;y<34;y++){let L=(bt(y,1,1)-.5)*2.9,D=bt(y,1,2)*2-.55,B=ye(ee(L),pt(L),0).multiplyScalar(pt(D*.8)).add(ye(0,0,-ee(D))).normalize(),z=fn(.035,.15,4,y%3?8017216:6044974,{jitter:0});z.position.set(B.x*.13,.13+B.y*.12,-.04+B.z*.17),z.quaternion.setFromUnitVectors(ye(0,1,0),B),c.add(z)}return c}},$r={},Fm=c=>($r[c]||($r[c]=et(ln(Um[c](),{ink:.012})),$r[c].visible=!1,r.add($r[c])),$r[c]),Fi=(()=>{let c=et(I(_e(.13,.12,.19,5214160,{detail:1}),0,0,0),I(_e(.1,.08,.13,16769720,{detail:1}),0,-.045,.04),I(_e(.1,.1,.1,5214160,{detail:1}),0,.09,.17),I(fn(.03,.09,4,de.beak,{jitter:0}),0,.08,.3,ct/2),I(Le(.1,.02,.2,3500190),0,.02,-.25,.2));for(let y of[-1,1]){c.add(I(rn(.018,de.ink),y*.06,.115,.245));let L=bi("wing",y*.1,.05,0,I(_e(.17,.02,.09,3500190,{detail:1}),y*.15,0,0));L.userData.side=y,c.add(L)}return ln(c,{ink:.012}),c.visible=!1,r.add(c),c})();function*md(c){let y=c.x>0?-1:1,L=c.clone(),D=ye(c.x+y*2.4,c.y+.5,an(c.z+2.6,-1)),B=ye(c.x+y*9,c.y+3.4,c.z-3);Fi.visible=!0,S("chirp",.6);for(let z=0;z<1;z+=Pe/3.4){let se=L.clone().lerp(D,an(1,z*1.6)).lerp(D.clone().lerp(B,z),z);se.y+=ee(z*15)*.09,tn.copy(se).sub(Fi.position),Fi.position.copy(se),z>.01&&(Fi.rotation.y=Fs(Fi.rotation.y,Vn(tn.x,tn.z),8,Pe)),Fi.children.forEach(ae=>{ae.userData.side&&(ae.rotation.z=ae.userData.side*ee(oe*24)*.8)}),yield 0}Fi.visible=!1}function*Om(c,y,L){let D=Fm(c),B=y>0?1:-1;Hs.on=c,D.visible=!0;let z=y,se=L,ae=-B*.3,Te=c==="hedgehog"?.95:1,ve=function*(me,Qe,ht,Bt){let Gt=z,Rn=se,Oi=Vn(me-Gt,Qe-Rn);S("boing",.25);for(let jn=0;jn<1;jn+=Pe/Bt){ae=Fs(ae,Oi,14,Pe),z=Ce(Gt,me,jn),se=Ce(Rn,Qe,jn);let Kr=ee(jn*ct)*ht,Qr=1+(Kr/(ht||1)-.4)*.22;D.position.set(z,Kr,se),D.rotation.set((jn-.5)*.5,ae,0),D.scale.set(Te*(1.1-Qr*.1),Te*Qr,Te),yield 0}};mr=1,yield*ve(y+B*.1,L+.35,.5,.42),D.scale.setScalar(Te);for(let me=0;me<1;me+=Pe/1.5)ae=Fs(ae,ee(me*6)*.5,5,Pe),D.rotation.set(0,ae,ee(me*12)*.05),D.scale.y=Te*(1+ee(me*19)*.03),yield 0;if(c==="frog"&&S("ribbit",.4),c==="hedgehog"){let me=z,Qe=se;for(let ht=0;ht<1;ht+=Pe/2.6)z=me+B*ht*1.9,se=Qe-ht*.5,ae=Fs(ae,B*1.8,6,Pe),D.position.set(z,0,se),D.rotation.set(0,ae,ee(ht*40)*.07),yield 0}else for(let me=0;me<4;me++)yield*ve(z+B*.62,se-.16,.32,.36),yield .05;d.poke.value.x=z,d.poke.value.y=se,mr=.8,S("rustle",.3);for(let me=0;me<1;me+=Pe/.25)D.scale.setScalar(Te*xt(.01,1-me)),yield 0;D.visible=!1,Hs.on=null}function*km(c,y){let L=Td(c,y),D=c>fi/2?-1:1;for(let B=0;B<1;B+=Pe/1.1){L.x+=D*Pe*7,L.y-=Pe*2.1;for(let z=0;z<2;z++)xs({x:L.x+Z(-.05,.05),y:L.y+Z(-.05,.05),z:L.z,vx:D*.6,vy:-.1,vz:0,g:.1,life:.7,size:.8,c:z?13623551:16774080});yield 0}}let vl=(c,y,L,D,B)=>{for(let z=0;z<L;z++)w.add(c,y.x+Z(-D,D),y.y+Z(-D,D)*.6,y.z+Z(0,D),Z(-.4,.4),Z(-.2,.8),Z(0,.5),Z(1.2,2.4),{g:3,drag:1.5,sway:.4,...B})},zm={tree(c,y){if(c.busy=1.6,c.swing.kick(.62),S("rustle",.5),Si*c.snow>.3){gd(c,y,1);return}vl("leaf",y,7,.8*c.size,{g:1.6});let L=d.apples.filter(D=>D.tr===c&&D.state==="on");for(let D=0;D<2&&L.length;D++){let B=L.splice(Math.floor(_t()*L.length),1)[0];B.state="wait",B.t=.2+D*.3}!dr.s&&!ys("hen0")&&_t()<.6&&(Fi.position.copy(y),dr.s=md(y),dr.w=.15)},pine(c,y){c.busy=1.4,c.swing.kick(.5),S("rustle",.35),Si*c.snow>.3?gd(c,y,.8):vl("leaf",y,5,.6,{g:1.6})},pumpkin(c){c.busy=1.1,c.swing.kick(3.4),c.puff.kick(-1.6),S("thock",.5)},can(c){c.busy=1.3,c.swing.kick(2.6),S("tink",.35),gs("water")},fire(c){c.busy=.8,vd()&&gs(_t()<.5?"guitar":"roast"),es>.1?(yr=1,S("crackle",.5),Jh(16)):(c.puff.kick(-1),S("thock",.3),Et(Ln,5,"dust",.7))},trough(c,y){c.busy=.8,gs("water"),c.puff.kick(-1.2),S("plop",.45);for(let L=0;L<14;L++)w.add("drop",y.x+Z(-.4,.4),.35,y.z,Z(-.7,.7),Z(1.2,2.4),Z(0,.7),1,{splash:!0,size:1.1})},barn(c){c.busy=1.6;let y=Si*c.snow>.3;if(y){c.snow=0;let L=ye(-3.7,2.7,-2.6);for(let D=0;D<34;D++)w.add("snow",L.x+Z(-1.6,1.4),L.y+Z(-.5,.5),L.z+Z(-.6,.4),Z(-.3,.5),Z(-.4,.3),Z(.2,1),Z(1,1.8),{size:Z(.8,2.2),g:6});S("whoosh",.4)}if(g.home&&!g.up){ta()?(Zr.add("keeper"),e.woke?.("keeper"),S("knock",.5),c.puff.kick(1)):(c.puff.kick(-.5),c.swing.kick(.12),ia(ye(-3.6,0,-2.6),2.6,3),S("snore",.6));return}c.puff.kick(.9),S("knock",.5),!y&&_t()<.6&&S("moo",.45)}};function gd(c,y,L){c.snow=0,vl("snow",y,16,.8*L,{size:1.3,g:5,sway:0})}function xd(c){k=oe,!(c.asleep||c.held)&&(c.pokes=(c.pokes||[]).filter(y=>oe-y<2.6),c.pokes.push(oe),c.pokes.length>=3?(c.pokes=[],gs("cuddle",c)):c.pokes.length===1&&wi!=="cuddle"&&!(Zi&&Zi.name==="cuddle")&&gs("feed"))}function Bm(c){if(c!==M?.thing?.b&&xd(c),!(c.lock>oe||c.held)){if(c.lock=oe+1.1,c.asleep){ta()?(Yh(c),fr(c),c===Ge[1]&&Ge.forEach(y=>{y.asleep&&(y.upAt=oe+Z(.8,2.5),Zr.add(hr(y)),e.woke?.(hr(y)))})):(c.nudge(),ia(c.pos,c.height+.05),S("snore",.3));return}fr(c),c!==M?.thing?.b&&(c.busy||fe(c,0),c===Ge[1]?(c.gaze=1,c.lock=oe+1.8,c.crowTo=oe+1.1,c.sq.kick(1.6)):(c.jump(1.9),Ht(c,2)))}}function Hm(c,y){if(!fi||!g)return"";k=oe,o.updateMatrixWorld();let L=(me,Qe,ht=20)=>{let[Bt,Gt]=Ms(me);return on(Bt-c,Gt-y)/xt(ht,Qe*bl(me))},D=null,B=1;for(let me of Ge){if(me.away||me.held)continue;let Qe=L(ye(me.root.position.x,me.root.position.y+me.height*.5,me.root.position.z),me.height*.7,22);Qe<B&&(B=Qe,D=me)}let z=null;for(let me of d.pieces){if(me.gone||me.held)continue;let Qe=ye(me.g.position.x,me.g.position.y+me.h,me.g.position.z),ht=L(Qe,me.r,14),Bt=me.r<.6;ht<1&&(!z||Bt&&z.o.r>=.6||Bt===z.o.r<.6&&ht<z.d)&&(z={o:me,c:Qe,d:ht})}if(D&&!(z&&z.o.r<.6&&z.d<B))return Bm(D),hr(D)==="hen1"?"rooster":Ge.indexOf(D)>2?"chick":"hen";if(z)return z.o.busy<=0&&zm[z.o.kind](z.o,z.c),z.o.kind;if(Lt.visible&&L(ye(mt.x,.3,mt.z),.42,18)<1)return A.tub||(S("thock",.35),j()&&gs("nap")),"bucket";if(L(d.sails.position,.95)<1)return pr<1&&(pr=9,S("whoosh",.35)),"mill";if(L(ye(-2.1,1.1,-2.55),.2,18)<1)return Jr<.2&&(Jr=1,S("tink",.25)),"lantern";let se=Km(c,y);if(se&&se[1]>-7){let[me,Qe]=se;if(cl(me,Qe)<1.1){Et(ye(me,0,Qe),4,"dust",.8);{let ht=Ge.filter(Bt=>!Bt.asleep&&!Bt.away&&!Bt.held&&!Bt.eat&&!M&&!Ne).sort((Bt,Gt)=>on(Bt.pos.x-me,Bt.pos.z-Qe)-on(Gt.pos.x-me,Gt.pos.z-Qe))[0];ht&&(ht.go(Je(me,-3.4,2.4),Je(Qe,-1.3,1.6),1.1),ht.think=oe+3,ht.pecks=oe+3)}return"yard"}if(mr<.15){if(d.poke.value.set(me,Qe,0,0),mr=1,S("rustle",.35),ys("hen0")||Tt.alt<-7)for(let ht=0;ht<6;ht++)w.add("fly",me+Z(-.4,.4),.2,Qe+Z(-.3,.3),Z(-.3,.3),Z(.2,.6),Z(-.2,.2),Z(2,4),{g:0,sway:.4,flat:!0});!ys("hen0")&&!Hs.s&&Si<.3?(Hs.s=Om(Pn(ne.rain>.1?["frog"]:["rabbit","rabbit","frog","hedgehog"]),Je(me,-4.4,4.4),Je(Qe,-2,2.3)),Hs.w=.12):Si>=.3&&vl("snow",ye(me,.2,Qe),8,.3,{size:.8,sway:0})}return"grass"}if(M&&M.seen&&!M.alert&&!M.gone)return S("whoosh",.4),"miss";let ae=null,Te=1;for(let me of d.clouds)if(me.visible){let Qe=L(me.position,1.9*me.scale.x,16);Qe<Te&&(Te=Qe,ae=me)}if(ae){let me=ae.userData;if(!(me.rush>.3)&&(me.rush=2.6,(me.sq??(me.sq=new ps(90,5))).kick(-1.6),S("whoosh",.2),ne.rain>.1))for(let Qe=0;Qe<12;Qe++)w.add("drop",ae.position.x+Z(-1.5,1.5),ae.position.y-.8,ae.position.z,0,-1,0,1.5,{size:4});return"cloud"}let ve=Qm();if(ve&&on(ve[0]-c,ve[1]-y)<xt(20,ve[2])){if(yn(yl.v)<.2){yl.kick(2.2),S("sparkle",.35);let me=Td(ve[0],ve[1]);for(let Qe=0;Qe<10;Qe++)xs({x:me.x,y:me.y,z:me.z,vx:ee(Qe*.63)*2.2,vy:pt(Qe*.63)*2.2,vz:0,g:0,life:.9,size:.7,c:16773296})}return Tt.alt<-2?"moon":"sun"}return Tt.alt<-5&&!_l.s?(_l.s=km(c,y),_l.w=0,S("sparkle",.35)):Tt.alt>=-5&&!dr.s&&(Fi.position.set(c>fi/2?5:-5,4.4,-7),dr.s=md(Fi.position.clone()),dr.w=0),"sky"}let Jr=0;function Gm(c){pr=Nt(pr,0,.9,c),Jr=Nt(Jr,0,1.4,c),mr=Nt(mr,0,1.7,c),d.poke.value.z=mr*1.4,d.poke.value.w+=c,yl.step(c);for(let y of d.pieces){if(y.gone||y.held||(y.busy-=c,y.snow=an(1,y.snow+c/45),!y.busy&&!y.swing.v))continue;y.g.rotation.z=y.turn+y.swing.step(c)*(y.kind==="tree"||y.kind==="pine"?1:.8);let L=y.puff.step(c)+(y.kind==="barn"&&g.home?ee(oe*1.3)*.008:0);y.g.scale.set(y.size*(1-L*.4),y.size*(1+L),y.size*(1-L*.4))}{let y=Si*d.house.snow;d.cap.visible=y>.12,d.cap.scale.set(1,Ce(.95,1,Je(y)),1)}for(let y of d.clouds)y.userData.rush&&(y.userData.rush=Nt(y.userData.rush,0,.7,c),y.userData.sq.step(c));for(let y of[Hs,dr,_l])y.s&&We(y,c);Ge.forEach(y=>{y.crowTo&&oe>y.crowTo?(y.crowTo=0,y.gaze=0):y.crowTo&&(y.gaze=1)}),d.apples.forEach((y,L)=>{y.t-=c;let D=y.size,B=1;if(y.state==="on"||y.state==="wait"||y.state==="grow")y.tr.g.updateWorldMatrix(!1,!1),y.pos.copy(y.on),y.tr.g.localToWorld(y.pos),y.state==="wait"&&y.t<0&&(y.state="fall",y.t=Z(12,18),y.v.set(Z(-.5,.5),.3,Z(.5,1.1))),y.state==="grow"&&(B=Je(1+y.t/4),(y.t<-4||B>=1&&y.t>0)&&(y.state="on"),B=Je(-y.t/4),B>=1&&(y.state="on"));else{y.v.y-=9*c,y.pos.addScaledVector(y.v,c);let z=Vr(y.pos.x,y.pos.z)+.09*D;y.pos.y<z&&(y.pos.y=z,y.v.y<-1.2&&S("thock",.12),y.v.y=y.v.y<-.8?y.v.y*-.38:0,y.v.x*=1-an(1,c*1.4),y.v.z*=1-an(1,c*1.4)),B=Je(y.t),y.t<0&&(y.state="grow",y.t=0)}y.show=B*(y.tr.gone&&y.state!=="fall"?0:1)*(Si>.4&&y.state!=="fall"?0:1),Q.position.copy(y.pos),Q.rotation.set(y.pos.z*8,0,-y.pos.x*8),Q.scale.setScalar(xt(.001,D*y.show)),Q.updateMatrix(),d.red.setMatrixAt(L,Q.matrix),Q.scale.setScalar(1),Q.rotation.set(0,0,0)}),d.red.instanceMatrix.needsUpdate=!0}let gr=ye(-2.75,.3,-6.4),xr={on:"",up:0},Ml=ln(et(Rt([0,0,0],[0,5.1,0],.04,15262940),I(_e(.08,.08,.08,de.gold,{detail:1}),0,5.14,0)),{ink:.012});I(Ml,gr.x,gr.y,gr.z),Ml.visible=!1,r.add(Ml);function yd(c){let y=c==="cn"?480:640,L=320,D=Object.assign(document.createElement("canvas"),{width:y,height:L}),B=D.getContext("2d"),z=(ae,Te,ve,me,Qe,ht)=>{B.beginPath();for(let Bt=0;Bt<me*2;Bt++){let Gt=ht+Bt*ct/me,Rn=Bt%2?ve*Qe:ve;B.lineTo(ae+ee(Gt)*Rn,Te-pt(Gt)*Rn)}B.closePath(),B.fill()};if(c==="cn"){B.fillStyle="#ee1c25",B.fillRect(0,0,y,L),B.fillStyle="#ffff00",z(80,80,48,5,.382,0);for(let[Te,ve]of[[10,2],[12,4],[12,7],[10,9]])z(Te*16,ve*16,16,5,.382,Vn(5-Te,ve-5));return D}B.fillStyle="#00008b",B.fillRect(0,0,y,L),B.save(),B.beginPath(),B.rect(0,0,320,160),B.clip();let se=(ae,Te)=>{B.strokeStyle=ae,B.lineWidth=Te,B.beginPath(),B.moveTo(0,0),B.lineTo(320,160),B.moveTo(320,0),B.lineTo(0,160),B.stroke()};se("#fff",32),B.save(),B.beginPath();for(let[ae,Te]of[[[160,80],[0,80],[0,160],[160,160]].slice(0,0)].filter(ve=>ve.length))B.moveTo(ae,Te);for(let ae of[[0,80,0,160],[320,80,320,0],[160,0,0,0],[160,160,320,160]])B.moveTo(160,80),B.lineTo(ae[0],ae[1]),B.lineTo(ae[2],ae[3]),B.closePath();B.clip(),se("#e4002b",21.4),B.restore(),B.fillStyle="#fff",B.fillRect(0,53.3,320,53.4),B.fillRect(133.3,0,53.4,160),B.fillStyle="#e4002b",B.fillRect(0,64,320,32),B.fillRect(144,0,32,160),B.restore(),B.fillStyle="#fff",z(160,240,48,7,4/9,0);for(let[ae,Te,ve,me]of[[480,320*5/6,320/14,7],[400,140,320/14,7],[480,320/6,320/14,7],[480+640/9,320*89/240,320/14,7],[512,320*13/24,320/24,5]])z(ae,Te,ve,me,me===5?.382:4/9,0);return D}let Jn=null;function Vm(c){let y=ce.sky&&ce.sky.flag||"";if(y!==xr.on&&(xr.on=y,xr.up=vs?0:.35,Jn&&(Jn.removeFromParent(),Jn.geometry.dispose(),Jn.material.map.dispose(),Jn.material.dispose(),Jn=null),Ml.visible=!!y,y)){let B=new Js(yd(y));B.colorSpace=zn,B.anisotropy=4;let z=y==="cn"?1.65:2;Jn=new Pt(new Li(z,y==="cn"?1.1:1,16,4).translate(z/2,0,0),new wn({map:B,side:Kt,roughness:.9,emissive:16777215,emissiveMap:B,emissiveIntensity:.22})),Jn.userData.len=z,Jn.frustumCulled=!1,r.add(Jn)}if(y&&(xr.up=an(1,xr.up+c/14)),!Jn)return;Jn.position.set(gr.x+.04,gr.y+Ce(1.6,4.5,ii(xr.up)),gr.z);let L=Jn.geometry.attributes.position,D=Jn.userData.len;for(let B=0;B<L.count;B++){let z=L.getX(B)/D,se=an(1,z*1.6);L.setZ(B,ee(z*7-oe*3.2)*.13*se)}L.needsUpdate=!0,Jn.rotation.z=-.1+ee(oe*.9)*.03}let Wm=[16742946,16758062,16773280].map(c=>new mn({color:c,fog:!1,toneMapped:!1})),sa=et(...[[0,0,.17,.52,0],[.09,.03,.1,.32,0],[-.09,.02,.1,.36,0],[.01,.07,.11,.36,1],[0,.11,.06,.2,2]].map(([c,y,L,D,B])=>{let z=I(new Pt(new js(L,D,6).translate(0,D/2,0),Wm[B]),c,.08,y);return z.userData.r=Z(0,6),z}));I(sa,Ln.x,0,Ln.z);let Zh=I(new Pt(new gn(.13,1).scale(1.2,.4,1.2),new mn({color:16734750,fog:!1})),Ln.x,.05,Ln.z),_d=I(new tr(16747068,0,6.5,1.35),Ln.x+.05,.75,Ln.z+.15);r.add(sa,Zh,_d);let es=0,yr=0,$h=()=>Tt.alt<.5&&ne.rain<.15&&ne.snow<.5&&!ce.still?g.home||A.asleep&&qh()?.3:1:0,vd=()=>$h()===1,Jh=c=>{for(let y=0;y<c;y++)w.add("spark",Ln.x+Z(-.1,.1),Z(.3,.5),Ln.z+Z(-.08,.1),Z(-.2,.2),Z(.6,1.5),Z(-.1,.1),Z(.8,1.8),{g:-.1,sway:.5,drag:.6})};function Xm(c){es=vs?Nt(es,$h(),1.2,c):$h(),yr=Nt(yr,0,2,c);let y=es>.03;sa.visible=es>.36,Zh.visible=y,O.visible=y;let L=.88+ee(oe*11)*.06+ee(oe*17.3)*.05;sa.children.forEach((D,B)=>{let z=oe*(5+B*.7)+D.userData.r,se=Je((es-.3)/.7)*(1+yr*.5);D.scale.set(se*(1+ee(z*1.3)*.12),se*(.9+ee(z*1.9)*.2),se),D.rotation.set(0,z*.2,ee(z)*.13-ne.wind*.2)}),Zh.scale.setScalar(.85+L*.15),_d.intensity=es*L*(7+yr*5),O.material.opacity=es*L*(.5+yr*.2),sa.visible&&(_t()<c*4&&Jh(1),_t()<c*.35&&S("crackle",.15))}let Md=new rt(8359167),qm=new rt(5924040),Ym=new rt(16753958),Zm=ye(-.3,.37,-.88),$m=x.color.clone(),_r={sky:f.color.clone(),earth:f.groundColor.clone(),sun:u.color.clone()},vr=0,_s=new rt,Sd=new rt,Tt={power:3,fill:1.5,front:.95,dir:ye(-4,8,6),evil:0,dark:0,alt:45},vs=!1;function jh(c){let y=ce.sky||ll,L=vs?1-Math.exp(-1.6*c):1,D=ce.caught||ce.stage===3?"evil":ce.stage===2?"hungry":"";Tt.alt=Ce(Tt.alt,Je(y.alt,-18,62),L);let B=(y.az??(y.south?90-180*y.track:90+180*y.track))*ct/180,z=ee(B)>.001,se=Kf[z?"am":"pm"],ae=0;for(;ae<se.length-2&&Tt.alt>se[ae+1].alt;)ae++;let Te=se[ae],ve=se[ae+1],me=Je((Tt.alt-Te.alt)/(ve.alt-Te.alt)),[Qe,ht]=O2[D]||[Sd,0],Bt=Je((ne.cloud-.35)/.65),Gt=Je((Tt.alt+4)/5),Rn=Je((-Tt.alt-2)/7),Oi=.5-.5*pt(y.moon*ct*2),jn=(Dn,Cl,Il,Pl=1)=>{_s.copy(Te[Cl]).lerp(ve[Cl],me);let Sr=_s.r*.3+_s.g*.55+_s.b*.15;_s.lerp(Sd.setRGB(Sr*.62,Sr*.68,Sr*.77),Bt*Il),ht&&_s.lerp(Qe,ht*Pl*(.45+.55*xt(Gt,.25))),Dn.lerp(_s,L)};jn(l.top.value,"top",.75,.8),jn(l.mid.value,"mid",.75),jn(l.low.value,"low",.8),jn(l.sunC.value,"sun",0,0),jn(_r.sky,"sky",.5,.5),jn(_r.earth,"earth",.5,.4),jn(_r.sun,"sun",.7,.5),jn(r.fog.color,"fog",.7,.7),Tt.power=Ce(Tt.power,Ce(Te.power,ve.power,me)*(1-Bt*.6-ne.rain*.15)*Ce(1,.72+.5*Oi,Rn),L),Tt.fill=Ce(Tt.fill,Ce(Te.fill,ve.fill,me)*(1-ne.rain*.08),L),Tt.front=Ce(Tt.front,Ce(Te.front,ve.front,me),L);let Kr=Tt.alt*ct/180,Qr=Math.exp(-((Tt.alt/7)**2));Tt.alt>-4.5?tn.set(pt(Kr)*pt(B),xt(.28,ee(Kr)),pt(Kr)*ee(B)):tn.set(.1,.74,-.66);let Al=!z;Al&&Tt.alt>-4.5&&tn.lerp(Zm,Ch.smoothstep(40-Tt.alt,0,25)),Tt.rising=z,Tt.dir.lerp(tn.normalize().multiplyScalar(11),L),u.intensity=Tt.power+X*2,f.intensity=Tt.fill+X*1.6+Ko*.5,x.intensity=Tt.front;let Cd=Al?1-Bt*Bt:0,la=Cd*.95*Math.exp(-((Tt.alt/9)**2))*Je((Tt.alt+5)/5),Id=Je((Tt.alt+.6)/2.4);vr=Cd*Qr*Je((Tt.alt+6.5)/5);let ng=z?0:Je(-Tt.alt/3),Pd=Al?Je((Tt.alt+7)/3):0;f.color.copy(_r.sky).lerp(Md,.75*la),f.groundColor.copy(_r.earth).lerp(qm,.7*la),x.color.copy($m).lerp(Md,.3*la).lerp(_r.sky,.8*ng),u.color.copy(_r.sun).lerp(Ym,.6*la),x.intensity*=1+.55*vr,f.intensity*=Ce(1,Ce(1.25,1,Id),Pd)*(1+.14*vr),u.intensity*=Ce(1,Ce(.12,(1+1.3*vr)*(1+.55*la),Id),Pd),u.position.copy(Tt.dir).multiplyScalar(1.7),l.sunAt.value.set(Al?Tt.alt*.004-.2:Je(pt(B)*.08,-.035,.035)-.005,(Tt.alt+1)*.0155-.068,z?1:-1),l.moonAt.value.set(0,.092,-1),l.dusk.value=z?0:Qr,l.day.value=Gt,l.night.value=z?Rn:Je((-Tt.alt-4.5)/8),l.clear.value=(1-Bt*.94)*(1-ne.fog*.95);for(let Dn of["low","mid","top"])ne.fog>.02&&l[Dn].value.lerp(r.fog.color,ne.fog*(Dn==="top"?.6:.95));l.phase.value=y.moon,l.pulse.value=1+xt(-.3,yl.x),l.south.value=y.south?-1:1,l.time.value=oe,l.flash.value=X,l.moonlight.value=Oi;let eo=xt(Rn,Bt*.35),Rl=.94+ee(oe*9)*.03+ee(oe*23)*.02;m.intensity=(11*eo+Jr*14)*Rl,b.intensity=4.2*Rn+Bt*.8;{let Dn=g.home?A.pos:g.pos;b.position.set(Dn.x+.25,1.55,Dn.z+1.5)}T.material.color.setRGB(Ce(.45,1,eo),Ce(.4,.8,eo),Ce(.35,.42,eo)),_.material.opacity=Nt(_.material.opacity,eo*(g.home?.6:1),3,c),C.forEach(Dn=>{Dn.material.opacity=_.material.opacity*Dn.userData.k*Rl}),Si=vs?Nt(Si,y.cover||0,.8,c):y.cover||0,d.grassMat.emissive.setRGB(.5,.56,.64).multiplyScalar(Si*Ce(.3,1,Gt)),Tt.evil=Ce(Tt.evil,D==="evil"?1:0,L),p.color.set(16753736).lerp(_s.set(16738890),Tt.evil),p.intensity=(Tt.evil*4.5+(1-Tt.evil)*eo*(g.home?3:6.5))*Rl,I(p,-3.75,1.7,-2.1),M&&M.beam>.02&&(p.color.set(10354632),p.intensity=M.beam*9*Rl,p.position.set(M.pos.x,1.2,M.pos.z));{let Dn=11.4*((e.debug?.far??sl)-1);r.fog.near=Ce(13,7,ne.fog)+Dn,r.fog.far=Ce(Ce(46,34,ne.rain),17,ne.fog)+Dn}Zf.color.set(16777215).lerp(l.sunC.value,Qr*.55).lerp(_s.set(7766170),Bt*.8).multiplyScalar(Ce(.3,1,Gt)),Zf.emissive.copy(l.mid.value).multiplyScalar(Ce(.5,.75,Gt)),d.clouds.forEach((Dn,Cl)=>{let Il=Je((ne.cloud*11+(ne.cloud>.08?1:0)-Cl)*1.5);Dn.visible=Il>.02;{let Pl=Dn.userData.sq?Dn.userData.sq.x:0,Sr=Dn.userData.s*xt(.01,Il)*(1+Bt*.35);Dn.scale.set(Sr*(1-Pl*.6),Sr*(1+Pl),Sr)}})}let fi=0,ra=0,Mr=an(2,devicePixelRatio||1),si=null,Kh=!1,z2=1;function bd(){let c=i.clientWidth,y=i.clientHeight;!c||!y||c===fi&&y===ra||(fi=c,ra=y,s.setPixelRatio(Mr),s.setSize(c,y,!1),si&&wd(c,y),o.aspect=c/y,o.updateProjectionMatrix())}let wd=(c,y)=>{si.size(c*Mr,y*Mr),si.u.wide.value=1.8*Mr},Jm=()=>{if(vr<.03||Kh)return si?.dispose(),si=null,s.render(r,o);if(!si){if(!s.extensions.has("EXT_color_buffer_float")&&!s.extensions.has("EXT_color_buffer_half_float"))return Kh=!0,s.render(r,o);si=k2(s);let c=s.getSize(new Se);wd(c.x,c.y)}Fn.copy(l.sunAt.value).normalize().multiplyScalar(40).add(o.position).project(o),si.u.sunP.value.set((Fn.x+1)/2,(Fn.y+1)/2),si.u.k.value=.75*vr,si.u.haze.value=.16*vr,si.render(r,o)},B2=()=>({man:g,chad:A,hens:Ge,farm:d,now:Tt,air:ne,sky:l,time:oe,st:ce,u:M,bits:w,snowOn:Si,flash:X,wet:Y,puddles:W,glowing:Bs,rocket:Ui,alarm:Ai,flag:xr,flagPicture:yd,POLE:gr,CAMP:Ln,SEAT:ni,tub:Lt,cage:V,critter:Hs,animals:$r,sparrow:Fi,saucer:un,pilot:$i,rain:F,snow:H,dream:$n,blaze:yr,rising:Tt.rising,fire:es,hungry:ce.stage===2,nest:N,egg:G,pet:Jt,lamp:an(1,T.material.color.r-.45+Jr),pane:_.material.opacity,shake:(At?ee(oe*70)*At*8:0)+pt(qe*53)*we*we*5,sway:ee(qe*61)*we*we*6,hurt:zs.c,empty:jm}),Qh=ye(),Sl=new Lr,Ed=(c,y)=>Sl.setFromCamera(new Se(c/fi*2-1,1-y/ra*2),o),jm=!1,Ms=c=>(Qh.copy(c).project(o),[(Qh.x+1)*.5*fi,(1-Qh.y)*.5*ra]),bl=c=>ra*.5/(Math.tan(o.fov*ct/360)*o.position.distanceTo(c)),Km=(c,y)=>{Ed(c,y);let L=Sl.ray.origin,D=Sl.ray.direction,B=D.y<-.001?-L.y/D.y:99;return B<40?[L.x+D.x*B,L.z+D.z*B]:null},Td=(c,y)=>(Ed(c,y),Sl.ray.at(24,ye())),Qm=()=>{if(Tt.alt>=-2&&l.sunAt.value.z>=0)return null;let c=ye().copy(Tt.alt<-2?l.moonAt.value:l.sunAt.value).normalize().multiplyScalar(60).add(o.position);return[...Ms(c),3*bl(c)]},eu=(c,y,L,D)=>{let[B,z]=Ms(ye(c,y,L));return{x:B,y:z,h:z-Ms(ye(c,D,L))[1]}};function wl(c){if(bd(),qe+=c,we=xt(0,we-c*2.4),xm(c),ge>0){ge-=c;return}if(De>0&&(De-=c,c*=.35),Pe=c,oe+=c,ot&&!ce.still){let z=0;for(typeof Ie=="number"&&(Ie-=c);z++<4&&(typeof Ie=="function"?Ie():Ie<=0)&&(Ie=ot.next().value??0,Ie!==0););}[A,...Ge].forEach((z,se)=>{Tm(z,se,c),z.faceH!==void 0&&!z.busy&&(z.h=Fs(z.h,z.faceH,7,c)),z.busy&&(z.faceH=void 0)}),On?(A.pos.set(.45,0,.45),A.goal=null,A.shake=A.asleep?0:.6,_t()<c*.5&&A.jump(1.5)):A.shake=0,g.faceH!==void 0&&!g.busy&&(g.h=Fs(g.h,g.faceH,7,c)),g.busy&&(g.faceH=void 0),Nm(c),Gm(c),Am(),je().forEach(z=>{!z.held&&!z.seated&&ea(z.pos,Ln,.55)}),g.seat||(ea(g.pos,Ln,.52),ea(g.pos,ni,.34)),Xm(c),Lt.visible&&ea(g.pos,mt,.66),A.seated&&Rm(),g.update(c,oe);{let z=Ce(1,.66,Je((-1.2-g.pos.z)/1.7));g.root.scale.setScalar(z),g.root.visible=!g.home}if(g.shiver>0?(g.shiver-=c,g.chest.scale.set(1+ee(oe*17)*.015,1,1+ee(oe*17)*.035)):g.chest.scale.setScalar(1),je().forEach(z=>z.update(c,oe)),Jt&&Jt.held){Jt.lift=an(1,xt(0,(Jt.lift||0)+c*(Jt.lower?-1.8:1.8)));let z=ii(Jt.lift),se=an(1,.72/Jt.height),ae=g.world(.03,.02,.4);g.root.updateMatrixWorld(!0),Jt.root.position.lerpVectors(Jt.pos,ae,z),Jt.root.scale.setScalar(Jt.scale*Ce(1,se,z)),Jt.root.rotation.set(-.12*z,g.h+.35*z,g.torso.rotation.z*1.2*z)}Jt!==A&&A.root.scale.setScalar(Nt(A.root.scale.x,A.scale,6,c)),V.position.y=wt,w.update(c),d.wind.value+=c*(.7+ne.wind*2.4),d.sails.rotation.z=d.sails.rotation.z-c*(.35+ne.wind*3.2+pr),d.clouds.forEach((z,se)=>{z.position.x+=c*(.05+ne.wind*.35+se*.01+(z.userData.rush||0)),z.position.x>24&&(z.position.x=-24)});let y=G;y.rotation.z=ce.loot?ee(oe*13)*.13*xt(0,ee(oe*2.2)):0,y.position.y=ce.loot?yn(ee(oe*3))*.1:0,_t()<c*(ce.loot?5:.7)&&w.add("star",2.75+Z(-.35,.35),Z(.35,.85),1.4,0,Z(.1,.35),0,.8,{g:0,size:Z(.35,.8),flat:!0}),Vm(c),Mm(c),Ue(c),Em(c),jh(c),_t()<c*.07&&!Ne&&!ys("hen0")&&S("cluck",.22),Tt.alt<-7&&ne.rain<.05&&ne.snow<.05&&_t()<c*3&&w.add("fly",Z(-5,5),Z(.15,.9),Z(-2.5,2.4),Z(-.15,.15),Z(-.03,.12),Z(-.1,.1),Z(2.5,5),{g:0,sway:.35,flat:!0,spin:1}),nt=Nt(nt,Vt,1.8,c),ft=Nt(ft,Je(((g.home?0:g.pos.x)+A.pos.x)/2,-1.2,1.2),1.2,c),At=xt(0,At-c);let L=At?ee(oe*70)*At*.12:0,D=Je((o.aspect-1.5)/1.6),B=e.debug?.far??sl;o.fov=Ce(26,20.5,nt),o.position.set(ee(oe*.12)*.35+ft*Ce(.25,.7,nt),Ce(2.4+(B-1)*1.6,2.2,nt)+L,Ce(11.4*B,11.4,nt)-D*.6),o.lookAt(ft*Ce(.35,.95,nt)+L,Ce(1.74+(B-1)*1.9,1.3,nt),0),o.updateProjectionMatrix(),h.position.copy(o.position)}let eg=0,oa=0,El=0,aa=0,jr=0,Ad=!1;function Tl(){if(we){let c=we*we;o.rotateZ(ee(qe*47)*c*.02),o.translateX(ee(qe*61)*c*.16),o.translateY(pt(qe*53)*c*.13)}Jm(),eg++%2===0&&e.layout({hero:eu(A.root.position.x,A.root.position.y,A.root.position.z,A.root.position.y+A.height),man:g.home?null:eu(g.pos.x,0,g.pos.z,g.down>.5?.7:2.05*g.root.scale.x),ufo:M&&M.seen&&!M.friend&&!M.alert&&!M.gone?(c=>({x:c[0],y:c[1]+c[3],w:c[2]*2,h:c[3]*2}))(ad(M.pos)):null,chest:eu(2.75,0,1.2,.85)})}function Rd(c){if(Ad)return;if(El=requestAnimationFrame(Rd),e.paused()){oa=0;return}let y=oa?(c-oa)/1e3:.016;if(!ce.still&&!(oa&&y<.0145)){oa=c;for(let L=an(.1,y);L>.001;L-=.05)wl(an(.05,L));Tl(),y<.2&&(aa=aa*.96+y*.04,++jr>90&&aa>.026&&Mr>1?(Mr=xt(1,Mr-.35),fi=0,jr=0):jr>200&&aa>.03&&si?(Kh=!0,jr=0):jr>200&&aa>.036&&u.shadow.mapSize.x>1024&&(u.shadow.mapSize.set(1024,1024),u.shadow.map?.dispose(),u.shadow.map=null,jr=0))}}let tg=new Promise(c=>t.addEventListener("webglcontextlost",y=>{y.preventDefault(),c()}));return{canvas:t,lost:tg,set(c){let y=ce.stage,L=ce.caught,D=!!c.aunt!=!!ce.aunt,B=c.form,z=c.sky?.hat||"",se=c.outfit||"";Object.assign(ce,{aunt:!!c.aunt,chase:c.chase,loot:c.loot,still:c.still,ufo:!!c.ufo,show:c.show||0,sky:c.sky?{...ll,...c.sky}:null}),(B!==ce.form||z!==ce.hat||se!==ce.outfit)&&(ce.form=B,ce.hat=z,ce.outfit=se,_n(B),On&&fe(A,.2)),typeof c.hour=="number"&&(ce.hour=c.hour),c.awake&&c.awake.forEach(Te=>Zr.add(Te));let ae=c.caught?3:c.stage;if(ce.caught=c.caught,ae!==y||c.caught!==L||D){ce.stage=ae;let Te=!g;(!g||D||g.stage!==ae)&&Ut(ae),Te&&g.pos.set(-1.6,0,.4),c.caught&&(Te||c.still)?(On=!0,V.visible=!0,V.position.set(.45,0,.45),wt=0,A.h=.2):c.still&&(On=!1,V.visible=!1),Te&&Im(),Ei()}if(ji(c.gone,c.still),ce.back=c.back||[],ce.back.filter(Te=>!Zt.some(ve=>ve.id===Te)).forEach(Te=>setTimeout(()=>e.returned?.(Te))),ce.still&&(g.h=.45,g.hold(...ce.caught?["key"]:[["bowl"],["spoon"],["pan","knife"]][ae-1]),g.do(["bowl","rub","idle"][ae-1],["laugh","hungry","evilgrin"][ae-1]),El)){for(let Te=0;Te<30;Te++)wl(.05);Tl()}},ufoTap:ym,tap:Hm,poke:()=>xd(A),asleep:()=>!!(A&&A.asleep),manTap(){if(!g||g.home||ce.still)return"";let c=g.stage===3||M&&M.seen&&!M.gone&&!M.friend?"angry":Jt?"fond":Ge.some(y=>y.stolen)?"sad":g.stage===1&&oe-(g.hummed??-9)<5?"fond":"calm";return g.greet(c)?(g.hummed=oe,S(`hum-${g.aunt?"aunt":"uncle"}-${c}`),c==="fond"&&Ae(g.pos,2),c):""},heroTap(){if(k=oe,A.asleep){ta()?(Yh(A),fr(A)):(A.nudge(),ia(A.pos,A.height+.1,2),S("snore",.5));return}fr(A),A.seated&&A.sq.kick(1.2),A.held||(A.jump(2.5),Et(A.pos,5,"star")),A.joy=1,Ae(A.pos,A.height+.15),setTimeout(()=>{A.held||(A.joy=0)},900)},start(){bd();for(let c=0;c<(ce.still?30:1);c++)wl(.03);Tl(),El=requestAnimationFrame(Rd),i.appendChild(t)},destroy(){Ad=!0,cancelAnimationFrame(El),t.remove(),si?.dispose(),r.traverse(c=>{c.geometry?.dispose()}),s?.dispose(),s?.forceContextLoss()},kinds:()=>[...new Set(Zt.map(c=>Ki(c.id)))],thingPicture(c,y,L){let D=Zt.find(Gt=>Ki(Gt.id)===c);this.set({form:4,stage:1,caught:!1,chase:0,loot:!1,still:!0}),ce.stage=1,vs=!1,Ue(1),jh(1);let B=r.children.map(Gt=>[Gt,Gt.visible]),z=D.b?D.b.root:D.o.g,se=z.parent,ae=z.position.clone(),Te=z.rotation.clone();B.forEach(([Gt])=>{Gt.isLight||(Gt.visible=!1)}),r.add(z),z.visible=!0,z.position.set(0,0,0),D.b&&z.rotation.set(0,.75,0),z.updateMatrixWorld(!0);let ve=new mi().setFromObject(z),me=ve.getCenter(ye()),Qe=ve.getSize(ye()).length()/2,ht=new Pr(-Qe,Qe,Qe,-Qe,.1,60);ht.position.set(me.x,me.y+3,me.z+14),ht.lookAt(me),ht.zoom=1.2,ht.updateProjectionMatrix(),r.fog.near=80,r.fog.far=90,s.setPixelRatio(1),s.setSize(y,y,!1),s.setClearColor(0,0),s.render(r,ht);let Bt=t.toDataURL(L,.85);return se.add(z),z.position.copy(ae),z.rotation.copy(Te),B.forEach(([Gt,Rn])=>{Gt.visible=Rn}),fi=0,Bt},picture(c,y,L,D,B=!1){let z=r.children.map(ve=>[ve,ve.visible]),se=new Wn(21.5,y/L,.5,90),ae=c!=="farm";if(this.set({form:4,stage:ae?c:1,aunt:B,caught:!1,chase:0,loot:!1,still:!0}),ae){g.pos.set(0,0,0),g.h=[.35,.3,.45][c-1],c===3&&g.do("chase","rage"),vs=!1;for(let ve=0;ve<60;ve++)g.look=null,g.pos.set(0,0,0),g.goal=null,oe=3,g.blink=2,Pe=.03,g.update(.03,oe)}vs=!1,ce.stage=1,Ue(1),jh(1),r.children.forEach(ve=>{ve.isLight||(ve.visible=ae?ve===g.root:ve===h||ve===d.root)}),ae?(se.position.set(0,1.35,7),se.lookAt(0,1.14,0)):(se.fov=26,se.position.set(0,2.4+(sl-1)*1.6,11.4*sl),se.lookAt(0,1.74+(sl-1)*1.9,0)),se.updateProjectionMatrix(),s.setPixelRatio(1),s.setSize(y,L,!1),ae&&(r.fog.near=80,r.fog.far=90),s.setClearColor(0,0),s.render(r,se);let Te=t.toDataURL(D,.9);return z.forEach(([ve,me])=>{ve.visible=me}),fi=0,Te},advance:wl,draw:Tl,get state(){return{alarm:Ai,doing:wi,pet:Jt,fire:es,sun:u.position,sunAt:l.sunAt.value,farm:d,critter:Hs,awake:Zr,touches:(c,y)=>(o.updateMatrixWorld(),ld(c,y)),snowOn:Si,apples:d.apples,line:xe,where:c=>(o.updateMatrixWorld(),Ms(c)),man:g,chad:A,hens:Ge,st:ce,u:M,get rocket(){return Ui},glowing:Bs,golden:!!si,warm:u.color,shade:f.color,mid:l.mid.value,info:s?s.info.render:null}}}}export{pw as mount};
