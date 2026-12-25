/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var g0=0,Bu=1,x0=2;var Ur=1,y0=2,Fo=3,ni=0,Fn=1,Kt=2,Fr=0,Oo=1,Hu=2,Gu=3,Vu=4,_0=5;var Or=100,v0=101,M0=102,S0=103,b0=104,w0=200,Vc=201,E0=202,T0=203,Wu=204,Xu=205,A0=206,R0=207,C0=208,I0=209,P0=210,L0=211,D0=212,N0=213,U0=214,lc=0,cc=1,hc=2,yo=3,uc=4,fc=5,dc=6,pc=7,qu=0,F0=1,O0=2,as=0,Yu=1,Zu=2,$u=3,Ju=4,ju=5,Ku=6,Wa=7;var Qu=300,Is=301,sr=302,Xa=303,qa=304,_o=1e3,is=1001,mc=1002,_n=1003,Wc=1004;var ef=1005;var Qn=1006,k0=1007;var kr=1008;var li=1009,tf=1010,nf=1011,ko=1012,Xc=1013,Yi=1014,ii=1015,bi=1016,qc=1017,Yc=1018,zr=1020,sf=35902,rf=35899,of=1021,af=1022,Zi=1023,rs=1026,ls=1027,Zc=1028,$c=1029,rr=1030,Jc=1031;var jc=1033,Ya=33776,Za=33777,$a=33778,Ja=33779,Kc=35840,Qc=35841,eh=35842,th=35843,nh=36196,ih=37492,sh=37496,rh=37488,oh=37489,ja=37490,ah=37491,lh=37808,ch=37809,hh=37810,uh=37811,fh=37812,dh=37813,ph=37814,mh=37815,gh=37816,xh=37817,yh=37818,_h=37819,vh=37820,Mh=37821,Sh=36492,bh=36494,wh=36495,Eh=36283,Th=36284,Ka=36285,Ah=36286;var Ma=2300,gc=2301,oc=2302,Au=2303,Ru=2400,Cu=2401,Iu=2402;var z0=3200;var Rh=0,B0=1,Ps="",Hn="srgb",Sa="srgb-linear",ba="linear",jt="srgb";var ac=7680;var H0=519,G0=512,V0=513,W0=514,lf=515,X0=516,q0=517,cf=518,hf=519,Y0=35044;var uf="300 es",Pi=2e3,vo=2001;function lg(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var cg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(cg.Float16Array=Float16Array);function hg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function wa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Z0(){let i=wa("canvas");return i.style.display="block",i}var Dd={},Mo=null;function ff(...i){let e="THREE."+i.shift();Mo?Mo("log",e,...i):console.log(e,...i)}function $0(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function bt(...i){i=$0(i);let e="THREE."+i.shift();if(Mo)Mo("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function _t(...i){i=$0(i);let e="THREE."+i.shift();if(Mo)Mo("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ss(...i){let e=i.join(" ");e in Dd||(Dd[e]=!0,bt(...i))}function J0(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var j0={[lc]:lc,[hc]:dc,[uc]:uc,[yo]:fc,[cc]:cc,[dc]:hc,[pc]:pc,[fc]:yo},os=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Nd=1234567,xa=Math.PI/180,So=180/Math.PI;function Br(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Yn[i&255]+Yn[i>>8&255]+Yn[i>>16&255]+Yn[i>>24&255]+"-"+Yn[e&255]+Yn[e>>8&255]+"-"+Yn[e>>16&15|64]+Yn[e>>24&255]+"-"+Yn[t&63|128]+Yn[t>>8&255]+"-"+Yn[t>>16&255]+Yn[t>>24&255]+Yn[n&255]+Yn[n>>8&255]+Yn[n>>16&255]+Yn[n>>24&255]).toLowerCase()}function kt(i,e,t){return Math.max(e,Math.min(t,i))}function df(i,e){return(i%e+e)%e}function ug(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function fg(i,e,t){return i!==e?(t-i)/(e-i):0}function ya(i,e,t){return(1-t)*i+t*e}function dg(i,e,t,n){return ya(i,e,1-Math.exp(-t*n))}function pg(i,e=1){return e-Math.abs(df(i,e*2)-e)}function mg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function gg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function xg(i,e){return i+Math.floor(Math.random()*(e-i+1))}function yg(i,e){return i+Math.random()*(e-i)}function _g(i){return i*(.5-Math.random())}function vg(i){i!==void 0&&(Nd=i);let e=Nd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Mg(i){return i*xa}function Sg(i){return i*So}function bg(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function wg(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Qa(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Eg(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),h=r((e+n)/2),f=o((e+n)/2),u=r((e-n)/2),p=o((e-n)/2),y=r((n-e)/2),m=o((n-e)/2);switch(s){case"XYX":i.set(a*f,l*u,l*p,a*h);break;case"YZY":i.set(l*p,a*f,l*u,a*h);break;case"ZXZ":i.set(l*u,l*p,a*f,a*h);break;case"XZX":i.set(a*f,l*m,l*y,a*h);break;case"YXY":i.set(l*y,a*f,l*m,a*h);break;case"ZYZ":i.set(l*m,l*y,a*f,a*h);break;default:bt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function pf(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function K0(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=pf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Q0(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=pf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Ch={DEG2RAD:xa,RAD2DEG:So,generateUUID:Br,clamp:kt,euclideanModulo:df,mapLinear:ug,inverseLerp:fg,lerp:ya,damp:dg,pingpong:pg,smoothstep:mg,smootherstep:gg,randInt:xg,randFloat:yg,randFloatSpread:_g,seededRandom:vg,degToRad:Mg,radToDeg:Sg,isPowerOfTwo:bg,ceilPowerOfTwo:wg,floorPowerOfTwo:Qa,setQuaternionFromProperEuler:Eg,normalize:Q0,denormalize:K0},vf=class vf{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=kt(this.x,e.x,t.x),this.y=kt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=kt(this.x,e,t),this.y=kt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(kt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(kt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};vf.prototype.isVector2=!0;var be=vf,Li=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],h=n[s+1],f=n[s+2],u=n[s+3],p=r[o+0],y=r[o+1],m=r[o+2],T=r[o+3];if(u!==T||l!==p||h!==y||f!==m){let v=l*p+h*y+f*m+u*T;v<0&&(p=-p,y=-y,m=-m,T=-T,v=-v);let _=1-a;if(v<.9995){let E=Math.acos(v),R=Math.sin(E);_=Math.sin(_*E)/R,a=Math.sin(a*E)/R,l=l*_+p*a,h=h*_+y*a,f=f*_+m*a,u=u*_+T*a}else{l=l*_+p*a,h=h*_+y*a,f=f*_+m*a,u=u*_+T*a;let E=1/Math.sqrt(l*l+h*h+f*f+u*u);l*=E,h*=E,f*=E,u*=E}}e[t]=l,e[t+1]=h,e[t+2]=f,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],h=n[s+2],f=n[s+3],u=r[o],p=r[o+1],y=r[o+2],m=r[o+3];return e[t]=a*m+f*u+l*y-h*p,e[t+1]=l*m+f*p+h*u-a*y,e[t+2]=h*m+f*y+a*p-l*u,e[t+3]=f*m-a*u-l*p-h*y,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,h=a(n/2),f=a(s/2),u=a(r/2),p=l(n/2),y=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=p*f*u+h*y*m,this._y=h*y*u-p*f*m,this._z=h*f*m+p*y*u,this._w=h*f*u-p*y*m;break;case"YXZ":this._x=p*f*u+h*y*m,this._y=h*y*u-p*f*m,this._z=h*f*m-p*y*u,this._w=h*f*u+p*y*m;break;case"ZXY":this._x=p*f*u-h*y*m,this._y=h*y*u+p*f*m,this._z=h*f*m+p*y*u,this._w=h*f*u-p*y*m;break;case"ZYX":this._x=p*f*u-h*y*m,this._y=h*y*u+p*f*m,this._z=h*f*m-p*y*u,this._w=h*f*u+p*y*m;break;case"YZX":this._x=p*f*u+h*y*m,this._y=h*y*u+p*f*m,this._z=h*f*m-p*y*u,this._w=h*f*u-p*y*m;break;case"XZY":this._x=p*f*u-h*y*m,this._y=h*y*u-p*f*m,this._z=h*f*m+p*y*u,this._w=h*f*u+p*y*m;break;default:bt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],h=t[2],f=t[6],u=t[10],p=n+a+u;if(p>0){let y=.5/Math.sqrt(p+1);this._w=.25/y,this._x=(f-l)*y,this._y=(r-h)*y,this._z=(o-s)*y}else if(n>a&&n>u){let y=2*Math.sqrt(1+n-a-u);this._w=(f-l)/y,this._x=.25*y,this._y=(s+o)/y,this._z=(r+h)/y}else if(a>u){let y=2*Math.sqrt(1+a-n-u);this._w=(r-h)/y,this._x=(s+o)/y,this._y=.25*y,this._z=(l+f)/y}else{let y=2*Math.sqrt(1+u-n-a);this._w=(o-s)/y,this._x=(r+h)/y,this._y=(l+f)/y,this._z=.25*y}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(kt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,h=t._z,f=t._w;return this._x=n*f+o*a+s*h-r*l,this._y=s*f+o*l+r*a-n*h,this._z=r*f+o*h+n*l-s*a,this._w=o*f-n*a-s*l-r*h,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let h=Math.acos(a),f=Math.sin(h);l=Math.sin(l*h)/f,t=Math.sin(t*h)/f,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Mf=class Mf{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ud.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ud.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,h=2*(o*s-a*n),f=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*h+o*u-a*f,this.y=n+l*f+a*h-r*u,this.z=s+l*u+r*f-o*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=kt(this.x,e.x,t.x),this.y=kt(this.y,e.y,t.y),this.z=kt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=kt(this.x,e,t),this.y=kt(this.y,e,t),this.z=kt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(kt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return nu.copy(this).projectOnVector(e),this.sub(nu)}reflect(e){return this.sub(nu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(kt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Mf.prototype.isVector3=!0;var J=Mf,nu=new J,Ud=new Li,Sf=class Sf{constructor(e,t,n,s,r,o,a,l,h){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,h)}set(e,t,n,s,r,o,a,l,h){let f=this.elements;return f[0]=e,f[1]=s,f[2]=a,f[3]=t,f[4]=r,f[5]=l,f[6]=n,f[7]=o,f[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],h=n[1],f=n[4],u=n[7],p=n[2],y=n[5],m=n[8],T=s[0],v=s[3],_=s[6],E=s[1],R=s[4],C=s[7],O=s[2],S=s[5],d=s[8];return r[0]=o*T+a*E+l*O,r[3]=o*v+a*R+l*S,r[6]=o*_+a*C+l*d,r[1]=h*T+f*E+u*O,r[4]=h*v+f*R+u*S,r[7]=h*_+f*C+u*d,r[2]=p*T+y*E+m*O,r[5]=p*v+y*R+m*S,r[8]=p*_+y*C+m*d,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],h=e[7],f=e[8];return t*o*f-t*a*h-n*r*f+n*a*l+s*r*h-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],h=e[7],f=e[8],u=f*o-a*h,p=a*l-f*r,y=h*r-o*l,m=t*u+n*p+s*y;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let T=1/m;return e[0]=u*T,e[1]=(s*h-f*n)*T,e[2]=(a*n-s*o)*T,e[3]=p*T,e[4]=(f*t-s*l)*T,e[5]=(s*r-a*t)*T,e[6]=y*T,e[7]=(n*l-h*t)*T,e[8]=(o*t-n*r)*T,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),h=Math.sin(r);return this.set(n*l,n*h,-n*(l*o+h*a)+o+e,-s*h,s*l,-s*(-h*o+l*a)+a+t,0,0,1),this}scale(e,t){return ss("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(iu.makeScale(e,t)),this}rotate(e){return ss("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(iu.makeRotation(-e)),this}translate(e,t){return ss("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(iu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Sf.prototype.isMatrix3=!0;var It=Sf,iu=new It,Fd=new It().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Od=new It().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Tg(){let i={enabled:!0,workingColorSpace:Sa,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===jt&&(s.r=As(s.r),s.g=As(s.g),s.b=As(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===jt&&(s.r=xo(s.r),s.g=xo(s.g),s.b=xo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ps?ba:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Sa]:{primaries:e,whitePoint:n,transfer:ba,toXYZ:Fd,fromXYZ:Od,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Hn},outputColorSpaceConfig:{drawingBufferColorSpace:Hn}},[Hn]:{primaries:e,whitePoint:n,transfer:jt,toXYZ:Fd,fromXYZ:Od,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Hn}}}),i}var Xt=Tg();function As(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function xo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var no,xc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{no===void 0&&(no=wa("canvas")),no.width=e.width,no.height=e.height;let s=no.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=no}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=wa("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=As(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(As(t[n]/255)*255):t[n]=As(t[n]);return{data:t,width:e.width,height:e.height}}else return bt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ag=0,bo=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ag++}),this.uuid=Br(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(su(s[o].image)):r.push(su(s[o]))}else r=su(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function su(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?xc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(bt("Texture: Unable to serialize Texture."),{})}var Rg=0,ru=new J,ei=class i extends os{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=is,s=is,r=Qn,o=kr,a=Zi,l=li,h=i.DEFAULT_ANISOTROPY,f=Ps){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Rg++}),this.uuid=Br(),this.name="",this.source=new bo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=l,this.offset=new be(0,0),this.repeat=new be(1,1),this.center=new be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new It,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ru).x}get height(){return this.source.getSize(ru).y}get depth(){return this.source.getSize(ru).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){bt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){bt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Qu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case _o:e.x=e.x-Math.floor(e.x);break;case is:e.x=e.x<0?0:1;break;case mc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case _o:e.y=e.y-Math.floor(e.y);break;case is:e.y=e.y<0?0:1;break;case mc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ei.DEFAULT_IMAGE=null;ei.DEFAULT_MAPPING=Qu;ei.DEFAULT_ANISOTROPY=1;var bf=class bf{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=kt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,h=l[0],f=l[4],u=l[8],p=l[1],y=l[5],m=l[9],T=l[2],v=l[6],_=l[10];if(Math.abs(f-p)<.01&&Math.abs(u-T)<.01&&Math.abs(m-v)<.01){if(Math.abs(f+p)<.1&&Math.abs(u+T)<.1&&Math.abs(m+v)<.1&&Math.abs(h+y+_-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let R=(h+1)/2,C=(y+1)/2,O=(_+1)/2,S=(f+p)/4,d=(u+T)/4,b=(m+v)/4;return R>C&&R>O?R<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(R),s=S/n,r=d/n):C>O?C<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(C),n=S/s,r=b/s):O<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(O),n=d/r,s=b/r),this.set(n,s,r,t),this}let E=Math.sqrt((v-m)*(v-m)+(u-T)*(u-T)+(p-f)*(p-f));return Math.abs(E)<.001&&(E=1),this.x=(v-m)/E,this.y=(u-T)/E,this.z=(p-f)/E,this.w=Math.acos((h+y+_-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=kt(this.x,e.x,t.x),this.y=kt(this.y,e.y,t.y),this.z=kt(this.z,e.z,t.z),this.w=kt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=kt(this.x,e,t),this.y=kt(this.y,e,t),this.z=kt(this.z,e,t),this.w=kt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(kt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};bf.prototype.isVector4=!0;var tn=bf,yc=class extends os{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new tn(0,0,e,t),this.scissorTest=!1,this.viewport=new tn(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new ei({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Qn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new bo(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ti=class extends yc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ea=class extends ei{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=_n,this.minFilter=_n,this.wrapR=is,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var _c=class extends ei{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=_n,this.minFilter=_n,this.wrapR=is,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Gc=class Gc{constructor(e,t,n,s,r,o,a,l,h,f,u,p,y,m,T,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,h,f,u,p,y,m,T,v)}set(e,t,n,s,r,o,a,l,h,f,u,p,y,m,T,v){let _=this.elements;return _[0]=e,_[4]=t,_[8]=n,_[12]=s,_[1]=r,_[5]=o,_[9]=a,_[13]=l,_[2]=h,_[6]=f,_[10]=u,_[14]=p,_[3]=y,_[7]=m,_[11]=T,_[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Gc().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/io.setFromMatrixColumn(e,0).length(),r=1/io.setFromMatrixColumn(e,1).length(),o=1/io.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),h=Math.sin(s),f=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let p=o*f,y=o*u,m=a*f,T=a*u;t[0]=l*f,t[4]=-l*u,t[8]=h,t[1]=y+m*h,t[5]=p-T*h,t[9]=-a*l,t[2]=T-p*h,t[6]=m+y*h,t[10]=o*l}else if(e.order==="YXZ"){let p=l*f,y=l*u,m=h*f,T=h*u;t[0]=p+T*a,t[4]=m*a-y,t[8]=o*h,t[1]=o*u,t[5]=o*f,t[9]=-a,t[2]=y*a-m,t[6]=T+p*a,t[10]=o*l}else if(e.order==="ZXY"){let p=l*f,y=l*u,m=h*f,T=h*u;t[0]=p-T*a,t[4]=-o*u,t[8]=m+y*a,t[1]=y+m*a,t[5]=o*f,t[9]=T-p*a,t[2]=-o*h,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let p=o*f,y=o*u,m=a*f,T=a*u;t[0]=l*f,t[4]=m*h-y,t[8]=p*h+T,t[1]=l*u,t[5]=T*h+p,t[9]=y*h-m,t[2]=-h,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let p=o*l,y=o*h,m=a*l,T=a*h;t[0]=l*f,t[4]=T-p*u,t[8]=m*u+y,t[1]=u,t[5]=o*f,t[9]=-a*f,t[2]=-h*f,t[6]=y*u+m,t[10]=p-T*u}else if(e.order==="XZY"){let p=o*l,y=o*h,m=a*l,T=a*h;t[0]=l*f,t[4]=-u,t[8]=h*f,t[1]=p*u+T,t[5]=o*f,t[9]=y*u-m,t[2]=m*u-y,t[6]=a*f,t[10]=T*u+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Cg,e,Ig)}lookAt(e,t,n){let s=this.elements;return mi.subVectors(e,t),mi.lengthSq()===0&&(mi.z=1),mi.normalize(),Ws.crossVectors(n,mi),Ws.lengthSq()===0&&(Math.abs(n.z)===1?mi.x+=1e-4:mi.z+=1e-4,mi.normalize(),Ws.crossVectors(n,mi)),Ws.normalize(),Ll.crossVectors(mi,Ws),s[0]=Ws.x,s[4]=Ll.x,s[8]=mi.x,s[1]=Ws.y,s[5]=Ll.y,s[9]=mi.y,s[2]=Ws.z,s[6]=Ll.z,s[10]=mi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],h=n[12],f=n[1],u=n[5],p=n[9],y=n[13],m=n[2],T=n[6],v=n[10],_=n[14],E=n[3],R=n[7],C=n[11],O=n[15],S=s[0],d=s[4],b=s[8],G=s[12],N=s[1],V=s[5],U=s[9],F=s[13],H=s[2],W=s[6],Z=s[10],X=s[14],te=s[3],Q=s[7],ne=s[11],we=s[15];return r[0]=o*S+a*N+l*H+h*te,r[4]=o*d+a*V+l*W+h*Q,r[8]=o*b+a*U+l*Z+h*ne,r[12]=o*G+a*F+l*X+h*we,r[1]=f*S+u*N+p*H+y*te,r[5]=f*d+u*V+p*W+y*Q,r[9]=f*b+u*U+p*Z+y*ne,r[13]=f*G+u*F+p*X+y*we,r[2]=m*S+T*N+v*H+_*te,r[6]=m*d+T*V+v*W+_*Q,r[10]=m*b+T*U+v*Z+_*ne,r[14]=m*G+T*F+v*X+_*we,r[3]=E*S+R*N+C*H+O*te,r[7]=E*d+R*V+C*W+O*Q,r[11]=E*b+R*U+C*Z+O*ne,r[15]=E*G+R*F+C*X+O*we,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],h=e[13],f=e[2],u=e[6],p=e[10],y=e[14],m=e[3],T=e[7],v=e[11],_=e[15],E=l*y-h*p,R=a*y-h*u,C=a*p-l*u,O=o*y-h*f,S=o*p-l*f,d=o*u-a*f;return t*(T*E-v*R+_*C)-n*(m*E-v*O+_*S)+s*(m*R-T*O+_*d)-r*(m*C-T*S+v*d)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],h=e[6],f=e[10];return t*(o*f-a*h)-n*(r*f-a*l)+s*(r*h-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],h=e[7],f=e[8],u=e[9],p=e[10],y=e[11],m=e[12],T=e[13],v=e[14],_=e[15],E=t*a-n*o,R=t*l-s*o,C=t*h-r*o,O=n*l-s*a,S=n*h-r*a,d=s*h-r*l,b=f*T-u*m,G=f*v-p*m,N=f*_-y*m,V=u*v-p*T,U=u*_-y*T,F=p*_-y*v,H=E*F-R*U+C*V+O*N-S*G+d*b;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/H;return e[0]=(a*F-l*U+h*V)*W,e[1]=(s*U-n*F-r*V)*W,e[2]=(T*d-v*S+_*O)*W,e[3]=(p*S-u*d-y*O)*W,e[4]=(l*N-o*F-h*G)*W,e[5]=(t*F-s*N+r*G)*W,e[6]=(v*C-m*d-_*R)*W,e[7]=(f*d-p*C+y*R)*W,e[8]=(o*U-a*N+h*b)*W,e[9]=(n*N-t*U-r*b)*W,e[10]=(m*S-T*C+_*E)*W,e[11]=(u*C-f*S-y*E)*W,e[12]=(a*G-o*V-l*b)*W,e[13]=(t*V-n*G+s*b)*W,e[14]=(T*R-m*O-v*E)*W,e[15]=(f*O-u*R+p*E)*W,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,h=r*o,f=r*a;return this.set(h*o+n,h*a-s*l,h*l+s*a,0,h*a+s*l,f*a+n,f*l-s*o,0,h*l-s*a,f*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,h=r+r,f=o+o,u=a+a,p=r*h,y=r*f,m=r*u,T=o*f,v=o*u,_=a*u,E=l*h,R=l*f,C=l*u,O=n.x,S=n.y,d=n.z;return s[0]=(1-(T+_))*O,s[1]=(y+C)*O,s[2]=(m-R)*O,s[3]=0,s[4]=(y-C)*S,s[5]=(1-(p+_))*S,s[6]=(v+E)*S,s[7]=0,s[8]=(m+R)*d,s[9]=(v-E)*d,s[10]=(1-(p+T))*d,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=io.set(s[0],s[1],s[2]).length(),a=io.set(s[4],s[5],s[6]).length(),l=io.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Bi.copy(this);let h=1/o,f=1/a,u=1/l;return Bi.elements[0]*=h,Bi.elements[1]*=h,Bi.elements[2]*=h,Bi.elements[4]*=f,Bi.elements[5]*=f,Bi.elements[6]*=f,Bi.elements[8]*=u,Bi.elements[9]*=u,Bi.elements[10]*=u,t.setFromRotationMatrix(Bi),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=Pi,l=!1){let h=this.elements,f=2*r/(t-e),u=2*r/(n-s),p=(t+e)/(t-e),y=(n+s)/(n-s),m,T;if(l)m=r/(o-r),T=o*r/(o-r);else if(a===Pi)m=-(o+r)/(o-r),T=-2*o*r/(o-r);else if(a===vo)m=-o/(o-r),T=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return h[0]=f,h[4]=0,h[8]=p,h[12]=0,h[1]=0,h[5]=u,h[9]=y,h[13]=0,h[2]=0,h[6]=0,h[10]=m,h[14]=T,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Pi,l=!1){let h=this.elements,f=2/(t-e),u=2/(n-s),p=-(t+e)/(t-e),y=-(n+s)/(n-s),m,T;if(l)m=1/(o-r),T=o/(o-r);else if(a===Pi)m=-2/(o-r),T=-(o+r)/(o-r);else if(a===vo)m=-1/(o-r),T=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return h[0]=f,h[4]=0,h[8]=0,h[12]=p,h[1]=0,h[5]=u,h[9]=0,h[13]=y,h[2]=0,h[6]=0,h[10]=m,h[14]=T,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Gc.prototype.isMatrix4=!0;var Zt=Gc,io=new J,Bi=new Zt,Cg=new J(0,0,0),Ig=new J(1,1,1),Ws=new J,Ll=new J,mi=new J,kd=new Zt,zd=new Li,Rs=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],h=s[5],f=s[9],u=s[2],p=s[6],y=s[10];switch(t){case"XYZ":this._y=Math.asin(kt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,y),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,h),this._z=0);break;case"YXZ":this._x=Math.asin(-kt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,y),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(kt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,y),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-kt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,y),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(kt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,h),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,y));break;case"XZY":this._z=Math.asin(-kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,h),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-f,y),this._y=0);break;default:bt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return kd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(kd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return zd.setFromEuler(this),this.setFromQuaternion(zd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Rs.DEFAULT_ORDER="XYZ";var wo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Pg=0,Bd=new J,so=new Li,Ss=new Zt,Dl=new J,ha=new J,Lg=new J,Dg=new Li,Hd=new J(1,0,0),Gd=new J(0,1,0),Vd=new J(0,0,1),Wd={type:"added"},Ng={type:"removed"},ro={type:"childadded",child:null},ou={type:"childremoved",child:null},au=!0,lu=!0,Gn=class i extends os{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Pg++}),this.uuid=Br(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new J,t=new Rs,n=new Li,s=new J(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Zt},normalMatrix:{value:new It}}),this.matrix=new Zt,this.matrixWorld=new Zt,this.matrixAutoUpdate=au,this.matrixWorldAutoUpdate=lu,this.matrixWorldNeedsUpdate=!1,this.layers=new wo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return so.setFromAxisAngle(e,t),this.quaternion.multiply(so),this}rotateOnWorldAxis(e,t){return so.setFromAxisAngle(e,t),this.quaternion.premultiply(so),this}rotateX(e){return this.rotateOnAxis(Hd,e)}rotateY(e){return this.rotateOnAxis(Gd,e)}rotateZ(e){return this.rotateOnAxis(Vd,e)}translateOnAxis(e,t){return Bd.copy(e).applyQuaternion(this.quaternion),this.position.add(Bd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Hd,e)}translateY(e){return this.translateOnAxis(Gd,e)}translateZ(e){return this.translateOnAxis(Vd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ss.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Dl.copy(e):Dl.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ha.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ss.lookAt(ha,Dl,this.up):Ss.lookAt(Dl,ha,this.up),this.quaternion.setFromRotationMatrix(Ss),s&&(Ss.extractRotation(s.matrixWorld),so.setFromRotationMatrix(Ss),this.quaternion.premultiply(so.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(_t("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Wd),ro.child=e,this.dispatchEvent(ro),ro.child=null):_t("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ng),ou.child=e,this.dispatchEvent(ou),ou.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ss.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ss.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ss),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Wd),ro.child=e,this.dispatchEvent(ro),ro.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ha,e,Lg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ha,Dg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let h=0,f=l.length;h<f;h++){let u=l[h];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,h=this.material.length;l<h;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),h=o(e.textures),f=o(e.images),u=o(e.shapes),p=o(e.skeletons),y=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),f.length>0&&(n.images=f),u.length>0&&(n.shapes=u),p.length>0&&(n.skeletons=p),y.length>0&&(n.animations=y),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let l=[];for(let h in a){let f=a[h];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ss('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),au}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ss('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),au=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ss('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),lu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ss('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),lu=e}};Gn.DEFAULT_UP=new J(0,1,0);var zt=class extends Gn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ug={type:"move"},Eo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new zt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new zt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new zt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){o=!0;for(let T of e.hand.values()){let v=t.getJointPose(T,n),_=this._getHandJoint(h,T);v!==null&&(_.matrix.fromArray(v.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=v.radius),_.visible=v!==null}let f=h.joints["index-finger-tip"],u=h.joints["thumb-tip"],p=f.position.distanceTo(u.position),y=.02,m=.005;h.inputState.pinching&&p>y+m?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&p<=y-m&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ug)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new zt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ep={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hi={h:0,s:0,l:0},Er={h:0,s:0,l:0};function cu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var st=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Hn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Xt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Xt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Xt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Xt.workingColorSpace){if(e=df(e,1),t=kt(t,0,1),n=kt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=cu(o,r,e+1/3),this.g=cu(o,r,e),this.b=cu(o,r,e-1/3)}return Xt.colorSpaceToWorking(this,s),this}setStyle(e,t=Hn){function n(r){r!==void 0&&parseFloat(r)<1&&bt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:bt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);bt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Hn){let n=ep[e.toLowerCase()];return n!==void 0?this.setHex(n,t):bt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=As(e.r),this.g=As(e.g),this.b=As(e.b),this}copyLinearToSRGB(e){return this.r=xo(e.r),this.g=xo(e.g),this.b=xo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Hn){return Xt.workingToColorSpace(Zn.copy(this),e),Math.round(kt(Zn.r*255,0,255))*65536+Math.round(kt(Zn.g*255,0,255))*256+Math.round(kt(Zn.b*255,0,255))}getHexString(e=Hn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Xt.workingColorSpace){Xt.workingToColorSpace(Zn.copy(this),t);let n=Zn.r,s=Zn.g,r=Zn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,h,f=(a+o)/2;if(a===o)l=0,h=0;else{let u=o-a;switch(h=f<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=h,e.l=f,e}getRGB(e,t=Xt.workingColorSpace){return Xt.workingToColorSpace(Zn.copy(this),t),e.r=Zn.r,e.g=Zn.g,e.b=Zn.b,e}getStyle(e=Hn){Xt.workingToColorSpace(Zn.copy(this),e);let t=Zn.r,n=Zn.g,s=Zn.b;return e!==Hn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Hi),this.setHSL(Hi.h+e,Hi.s+t,Hi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Hi),e.getHSL(Er),Hi.s===0&&(Hi.h=Er.h),Er.s===0&&(Er.h=Hi.h);let n=ya(Hi.h,Er.h,t),s=ya(Hi.s,Er.s,t),r=ya(Hi.l,Er.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Zn=new st;st.NAMES=ep;var Ta=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new st(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},To=class extends Gn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Rs,this.environmentIntensity=1,this.environmentRotation=new Rs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Gi=new J,bs=new J,hu=new J,ws=new J,oo=new J,ao=new J,Xd=new J,uu=new J,fu=new J,du=new J,pu=new tn,mu=new tn,gu=new tn,Aa=class i{constructor(e=new J,t=new J,n=new J){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Gi.subVectors(e,t),s.cross(Gi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Gi.subVectors(s,t),bs.subVectors(n,t),hu.subVectors(e,t);let o=Gi.dot(Gi),a=Gi.dot(bs),l=Gi.dot(hu),h=bs.dot(bs),f=bs.dot(hu),u=o*h-a*a;if(u===0)return r.set(0,0,0),null;let p=1/u,y=(h*l-a*f)*p,m=(o*f-a*l)*p;return r.set(1-y-m,m,y)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ws)===null?!1:ws.x>=0&&ws.y>=0&&ws.x+ws.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,ws)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ws.x),l.addScaledVector(o,ws.y),l.addScaledVector(a,ws.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return pu.setScalar(0),mu.setScalar(0),gu.setScalar(0),pu.fromBufferAttribute(e,t),mu.fromBufferAttribute(e,n),gu.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(pu,r.x),o.addScaledVector(mu,r.y),o.addScaledVector(gu,r.z),o}static isFrontFacing(e,t,n,s){return Gi.subVectors(n,t),bs.subVectors(e,t),Gi.cross(bs).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Gi.subVectors(this.c,this.b),bs.subVectors(this.a,this.b),Gi.cross(bs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;oo.subVectors(s,n),ao.subVectors(r,n),uu.subVectors(e,n);let l=oo.dot(uu),h=ao.dot(uu);if(l<=0&&h<=0)return t.copy(n);fu.subVectors(e,s);let f=oo.dot(fu),u=ao.dot(fu);if(f>=0&&u<=f)return t.copy(s);let p=l*u-f*h;if(p<=0&&l>=0&&f<=0&&l-f>0)return o=l/(l-f),t.copy(n).addScaledVector(oo,o);du.subVectors(e,r);let y=oo.dot(du),m=ao.dot(du);if(m>=0&&y<=m)return t.copy(r);let T=y*h-l*m;if(T<=0&&h>=0&&m<=0)return a=h/(h-m),t.copy(n).addScaledVector(ao,a);let v=f*m-y*u;if(v<=0&&u-f>=0&&y-m>=0)return Xd.subVectors(r,s),a=(u-f)/(u-f+(y-m)),t.copy(s).addScaledVector(Xd,a);let _=1/(v+T+p);return o=T*_,a=p*_,t.copy(n).addScaledVector(oo,o).addScaledVector(ao,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},xi=class{constructor(e=new J(1/0,1/0,1/0),t=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Vi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Vi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Vi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Vi):Vi.fromBufferAttribute(r,o),Vi.applyMatrix4(e.matrixWorld),this.expandByPoint(Vi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Nl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Nl.copy(n.boundingBox)),Nl.applyMatrix4(e.matrixWorld),this.union(Nl)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Vi),Vi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ua),Ul.subVectors(this.max,ua),lo.subVectors(e.a,ua),co.subVectors(e.b,ua),ho.subVectors(e.c,ua),!xu(Fg,lo,co,ho,Ul)))return!1;Xs.subVectors(co,lo),qs.subVectors(ho,co),Tr.subVectors(lo,ho);let t=[0,-Xs.z,Xs.y,0,-qs.z,qs.y,0,-Tr.z,Tr.y,Xs.z,0,-Xs.x,qs.z,0,-qs.x,Tr.z,0,-Tr.x,-Xs.y,Xs.x,0,-qs.y,qs.x,0,-Tr.y,Tr.x,0];return xu(t,lo,co,ho,Ul)?(Fl.crossVectors(Xs,qs),t=[Fl.x,Fl.y,Fl.z],xu(t,lo,co,ho,Ul)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Vi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Vi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Es[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Es[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Es[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Es[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Es[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Es[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Es[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Es[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Es),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Es=[new J,new J,new J,new J,new J,new J,new J,new J],Vi=new J,Nl=new xi,lo=new J,co=new J,ho=new J,Xs=new J,qs=new J,Tr=new J,ua=new J,Ul=new J,Fl=new J,Ar=new J,Fg=[1,0,0,0,1,0,0,0,1];function xu(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ar.fromArray(i,r);let a=s.x*Math.abs(Ar.x)+s.y*Math.abs(Ar.y)+s.z*Math.abs(Ar.z),l=e.dot(Ar),h=t.dot(Ar),f=n.dot(Ar);if(Math.max(-Math.max(l,h,f),Math.min(l,h,f))>a)return!1}return!0}var In=new J,Ol=new be,Og=0,Pn=class extends os{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Og++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Y0,this.updateRanges=[],this.gpuType=ii,this.version=0,this._normalizationScale=e!==void 0?pf(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ol.fromBufferAttribute(this,t),Ol.applyMatrix3(e),this.setXY(t,Ol.x,Ol.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)In.fromBufferAttribute(this,t),In.applyMatrix3(e),this.setXYZ(t,In.x,In.y,In.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)In.fromBufferAttribute(this,t),In.applyMatrix4(e),this.setXYZ(t,In.x,In.y,In.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)In.fromBufferAttribute(this,t),In.applyNormalMatrix(e),this.setXYZ(t,In.x,In.y,In.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)In.fromBufferAttribute(this,t),In.transformDirection(e),this.setXYZ(t,In.x,In.y,In.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):K0(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Q0(e,this.array)}};var Ao=class extends Pn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ro=class extends Pn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var qt=class extends Pn{constructor(e,t,n){super(new Float32Array(e),t,n)}},kg=new xi,fa=new J,yu=new J,Zs=class{constructor(e=new J,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):kg.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;fa.subVectors(e,this.center);let t=fa.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(fa,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(yu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(fa.copy(e.center).add(yu)),this.expandByPoint(fa.copy(e.center).sub(yu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},zg=0,Ii=new Zt,_u=new Gn,uo=new J,gi=new xi,da=new xi,ts=new J,kl=new J,zl=new J,bn=class i extends os{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:zg++}),this.uuid=Br(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(lg(e)?Ro:Ao)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new It().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ii.makeRotationFromQuaternion(e),this.applyMatrix4(Ii),this}rotateX(e){return Ii.makeRotationX(e),this.applyMatrix4(Ii),this}rotateY(e){return Ii.makeRotationY(e),this.applyMatrix4(Ii),this}rotateZ(e){return Ii.makeRotationZ(e),this.applyMatrix4(Ii),this}translate(e,t,n){return Ii.makeTranslation(e,t,n),this.applyMatrix4(Ii),this}scale(e,t,n){return Ii.makeScale(e,t,n),this.applyMatrix4(Ii),this}lookAt(e){return _u.lookAt(e),_u.updateMatrix(),this.applyMatrix4(_u.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(uo).negate(),this.translate(uo.x,uo.y,uo.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new qt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&bt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){_t("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];gi.setFromBufferAttribute(r),this.morphTargetsRelative?(kl.addVectors(this.boundingBox.min,gi.min),zl.addVectors(this.boundingBox.max,gi.max),this.boundingBox.expandByPoint(kl),this.boundingBox.expandByPoint(zl)):(this.boundingBox.expandByPoint(gi.min),this.boundingBox.expandByPoint(gi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&_t('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){_t("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new J,1/0);return}if(e){let n=this.boundingSphere.center;if(gi.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];da.setFromBufferAttribute(a),this.morphTargetsRelative?(kl.addVectors(gi.min,da.min),zl.addVectors(gi.max,da.max),gi.expandByPoint(kl),gi.expandByPoint(zl)):(gi.expandByPoint(da.min),gi.expandByPoint(da.max))}gi.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)ts.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(ts));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let h=0,f=a.count;h<f;h++)ts.fromBufferAttribute(a,h),l&&(uo.fromBufferAttribute(e,h),ts.add(uo)),s=Math.max(s,n.distanceToSquared(ts))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&_t('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){_t("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Pn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],h=new Uint8Array(n.count);for(let G=0;G<n.count;G++)a[G]=new J,l[G]=new J;let f=new J,u=new J,p=new J,y=new be,m=new be,T=new be,v=new J,_=new J;function E(G,N,V){h[G]=h[N]=h[V]=1,f.fromBufferAttribute(n,G),u.fromBufferAttribute(n,N),p.fromBufferAttribute(n,V),y.fromBufferAttribute(r,G),m.fromBufferAttribute(r,N),T.fromBufferAttribute(r,V),u.sub(f),p.sub(f),m.sub(y),T.sub(y);let U=1/(m.x*T.y-T.x*m.y);isFinite(U)&&(v.copy(u).multiplyScalar(T.y).addScaledVector(p,-m.y).multiplyScalar(U),_.copy(p).multiplyScalar(m.x).addScaledVector(u,-T.x).multiplyScalar(U),a[G].add(v),a[N].add(v),a[V].add(v),l[G].add(_),l[N].add(_),l[V].add(_))}let R=this.groups;R.length===0&&(R=[{start:0,count:e.count}]);for(let G=0,N=R.length;G<N;++G){let V=R[G],U=V.start,F=V.count;for(let H=U,W=Math.min(e.count,U+F);H<W;H+=3)E(e.getX(H+0),e.getX(H+1),e.getX(H+2))}let C=new J,O=new J,S=new J,d=new J;function b(G){S.fromBufferAttribute(s,G),d.copy(S);let N=a[G];C.copy(N),C.sub(S.multiplyScalar(S.dot(N))).normalize(),C.lengthSq()===0&&(Math.abs(d.x)<.9?C.set(1,0,0):C.set(0,1,0),C.crossVectors(d,C).normalize()),O.crossVectors(d,N);let U=O.dot(l[G])<0?-1:1;o.setXYZW(G,C.x,C.y,C.z,U)}for(let G=0,N=n.count;G<N;++G)h[G]&&b(G);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Pn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let p=0,y=n.count;p<y;p++)n.setXYZ(p,0,0,0);let s=new J,r=new J,o=new J,a=new J,l=new J,h=new J,f=new J,u=new J;if(e)for(let p=0,y=e.count;p<y;p+=3){let m=e.getX(p+0),T=e.getX(p+1),v=e.getX(p+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,T),o.fromBufferAttribute(t,v),f.subVectors(o,r),u.subVectors(s,r),f.cross(u),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,T),h.fromBufferAttribute(n,v),a.add(f),l.add(f),h.add(f),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(T,l.x,l.y,l.z),n.setXYZ(v,h.x,h.y,h.z)}else for(let p=0,y=t.count;p<y;p+=3)s.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),o.fromBufferAttribute(t,p+2),f.subVectors(o,r),u.subVectors(s,r),f.cross(u),n.setXYZ(p+0,f.x,f.y,f.z),n.setXYZ(p+1,f.x,f.y,f.z),n.setXYZ(p+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ts.fromBufferAttribute(e,t),ts.normalize(),e.setXYZ(t,ts.x,ts.y,ts.z)}toNonIndexed(){function e(a,l){let h=a.array,f=a.itemSize,u=a.normalized,p=new h.constructor(l.length*f),y=0,m=0;for(let T=0,v=l.length;T<v;T++){a.isInterleavedBufferAttribute?y=l[T]*a.data.stride+a.offset:y=l[T]*f;for(let _=0;_<f;_++)p[m++]=h[y++]}return new Pn(p,f,u)}if(this.index===null)return bt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],h=e(l,n);t.setAttribute(a,h)}let r=this.morphAttributes;for(let a in r){let l=[],h=r[a];for(let f=0,u=h.length;f<u;f++){let p=h[f],y=e(p,n);l.push(y)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let h=o[a];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(e[h]=l[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let h=n[l];e.data.attributes[l]=h.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],f=[];for(let u=0,p=h.length;u<p;u++){let y=h[u];f.push(y.toJSON(e.data))}f.length>0&&(s[l]=f,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let h in s){let f=s[h];this.setAttribute(h,f.clone(t))}let r=e.morphAttributes;for(let h in r){let f=[],u=r[h];for(let p=0,y=u.length;p<y;p++)f.push(u[p].clone(t));this.morphAttributes[h]=f}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let h=0,f=o.length;h<f;h++){let u=o[h];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var vu=new J,Bg=new J,Hg=new It,Wi=class{constructor(e=new J(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=vu.subVectors(n,t).cross(Bg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(vu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Hg.getNormalMatrix(e),s=this.coplanarPoint(vu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Gg=0,$s=class extends os{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Gg++}),this.uuid=Br(),this.name="",this.type="Material",this.blending=Oo,this.side=ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wu,this.blendDst=Xu,this.blendEquation=Or,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new st(0,0,0),this.blendAlpha=0,this.depthFunc=yo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=H0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ac,this.stencilZFail=ac,this.stencilZPass=ac,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){bt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){bt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new st().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Wi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new be().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new be().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Ts=new J,Mu=new J,Bl=new J,Hl=new J,Ra=class{constructor(e=new J,t=new J(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ts)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ts.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ts.copy(this.origin).addScaledVector(this.direction,t),Ts.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Mu.copy(e).add(t).multiplyScalar(.5),Bl.copy(t).sub(e).normalize(),Hl.copy(this.origin).sub(Mu);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Bl),a=Hl.dot(this.direction),l=-Hl.dot(Bl),h=Hl.lengthSq(),f=Math.abs(1-o*o),u,p,y,m;if(f>0)if(u=o*l-a,p=o*a-l,m=r*f,u>=0)if(p>=-m)if(p<=m){let T=1/f;u*=T,p*=T,y=u*(u+o*p+2*a)+p*(o*u+p+2*l)+h}else p=r,u=Math.max(0,-(o*p+a)),y=-u*u+p*(p+2*l)+h;else p=-r,u=Math.max(0,-(o*p+a)),y=-u*u+p*(p+2*l)+h;else p<=-m?(u=Math.max(0,-(-o*r+a)),p=u>0?-r:Math.min(Math.max(-r,-l),r),y=-u*u+p*(p+2*l)+h):p<=m?(u=0,p=Math.min(Math.max(-r,-l),r),y=p*(p+2*l)+h):(u=Math.max(0,-(o*r+a)),p=u>0?r:Math.min(Math.max(-r,-l),r),y=-u*u+p*(p+2*l)+h);else p=o>0?-r:r,u=Math.max(0,-(o*p+a)),y=-u*u+p*(p+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Mu).addScaledVector(Bl,p),y}intersectSphere(e,t){if(e.radius<0)return null;Ts.subVectors(e.center,this.origin);let n=Ts.dot(this.direction),s=Ts.dot(Ts)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,h=1/this.direction.x,f=1/this.direction.y,u=1/this.direction.z,p=this.origin;return h>=0?(n=(e.min.x-p.x)*h,s=(e.max.x-p.x)*h):(n=(e.max.x-p.x)*h,s=(e.min.x-p.x)*h),f>=0?(r=(e.min.y-p.y)*f,o=(e.max.y-p.y)*f):(r=(e.max.y-p.y)*f,o=(e.min.y-p.y)*f),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-p.z)*u,l=(e.max.z-p.z)*u):(a=(e.max.z-p.z)*u,l=(e.min.z-p.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ts)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,h=a.y,f=a.z,u=e.x-o.x,p=e.y-o.y,y=e.z-o.z,m=t.x-o.x,T=t.y-o.y,v=t.z-o.z,_=n.x-o.x,E=n.y-o.y,R=n.z-o.z,C=Math.abs(l),O=Math.abs(h),S=Math.abs(f),d,b,G,N,V,U,F,H,W,Z,X,te;if(C>=O&&C>=S?(G=l,U=u,W=m,te=_,l>=0?(d=h,b=f,N=p,V=y,F=T,H=v,Z=E,X=R):(d=f,b=h,N=y,V=p,F=v,H=T,Z=R,X=E)):O>=S?(G=h,U=p,W=T,te=E,h>=0?(d=f,b=l,N=y,V=u,F=v,H=m,Z=R,X=_):(d=l,b=f,N=u,V=y,F=m,H=v,Z=_,X=R)):(G=f,U=y,W=v,te=R,f>=0?(d=l,b=h,N=u,V=p,F=m,H=T,Z=_,X=E):(d=h,b=l,N=p,V=u,F=T,H=m,Z=E,X=_)),G===0)return null;let Q=d/G,ne=b/G,we=1/G,Fe=N-Q*U,ce=V-ne*U,A=F-Q*W,g=H-ne*W,ae=Z-Q*te,rt=X-ne*te,Ie=ae*g-rt*A,tt=Fe*rt-ce*ae,Ht=A*ce-g*Fe;if(s){if(Ie<0||tt<0||Ht<0)return null}else if((Ie<0||tt<0||Ht<0)&&(Ie>0||tt>0||Ht>0))return null;let ut=Ie+tt+Ht;if(ut===0)return null;let Et=we*(Ie*U+tt*W+Ht*te);return(ut>0?Et<0:Et>0)?null:this.at(Et/ut,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},dn=class extends $s{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new st(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rs,this.combine=qu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},qd=new Zt,Rr=new Ra,Gl=new Zs,Yd=new J,Vl=new J,Wl=new J,Xl=new J,Zd=new J,$d=new J,Jd=new J,ql=new be,Yl=new be,Zl=new be,Su=new tn,$l=new tn,jd=new J,Jl=new J,Pt=class extends Gn{constructor(e=new bn,t=new dn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){$l.setScalar(0);for(let h=0,f=o.length;h<f;h++){let u=l[h];u!==0&&(Su.fromBufferAttribute(o[h],t),a?$l.addScaledVector(Su,u):$l.addScaledVector(Su.sub(n),u))}n.add($l)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Gl.copy(n.boundingSphere),Gl.applyMatrix4(r),Rr.copy(e.ray).recast(e.near),!(Gl.containsPoint(Rr.origin)===!1&&(Rr.intersectSphere(Gl,Yd)===null||Rr.origin.distanceToSquared(Yd)>(e.far-e.near)**2))&&(qd.copy(r).invert(),Rr.copy(e.ray).applyMatrix4(qd),!(n.boundingBox!==null&&Rr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Rr)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,h=r.attributes.uv,f=r.attributes.uv1,u=r.attributes.normal,p=r.groups,y=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,T=p.length;m<T;m++){let v=p[m],_=o[v.materialIndex],E=Math.max(v.start,y.start),R=Math.min(a.count,Math.min(v.start+v.count,y.start+y.count));for(let C=E,O=R;C<O;C+=3){let S=a.getX(C),d=a.getX(C+1),b=a.getX(C+2);s=jl(this,_,e,n,h,f,u,S,d,b),s&&(s.faceIndex=Math.floor(C/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{let m=Math.max(0,y.start),T=Math.min(a.count,y.start+y.count);for(let v=m,_=T;v<_;v+=3){let E=a.getX(v),R=a.getX(v+1),C=a.getX(v+2);s=jl(this,o,e,n,h,f,u,E,R,C),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,T=p.length;m<T;m++){let v=p[m],_=o[v.materialIndex],E=Math.max(v.start,y.start),R=Math.min(l.count,Math.min(v.start+v.count,y.start+y.count));for(let C=E,O=R;C<O;C+=3){let S=C,d=C+1,b=C+2;s=jl(this,_,e,n,h,f,u,S,d,b),s&&(s.faceIndex=Math.floor(C/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{let m=Math.max(0,y.start),T=Math.min(l.count,y.start+y.count);for(let v=m,_=T;v<_;v+=3){let E=v,R=v+1,C=v+2;s=jl(this,o,e,n,h,f,u,E,R,C),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}}};function Vg(i,e,t,n,s,r,o,a){let l;if(e.side===Fn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===ni,a),l===null)return null;Jl.copy(a),Jl.applyMatrix4(i.matrixWorld);let h=t.ray.origin.distanceTo(Jl);return h<t.near||h>t.far?null:{distance:h,point:Jl.clone(),object:i}}function jl(i,e,t,n,s,r,o,a,l,h){i.getVertexAttribute("position",a,Vl),i.getVertexAttribute("position",l,Wl),i.getVertexAttribute("position",h,Xl);let f=Vg(i,e,t,n,Vl,Wl,Xl,jd);if(f){let u=new J;Aa.getBarycoord(jd,Vl,Wl,Xl,u),s&&(i.getVertexAttribute("uv",a,ql),i.getVertexAttribute("uv",l,Yl),i.getVertexAttribute("uv",h,Zl),f.uv=new be().addScaledVector(ql,u.x).addScaledVector(Yl,u.y).addScaledVector(Zl,u.z)),r&&(i.getVertexAttribute("uv1",a,ql),i.getVertexAttribute("uv1",l,Yl),i.getVertexAttribute("uv1",h,Zl),f.uv1=new be().addScaledVector(ql,u.x).addScaledVector(Yl,u.y).addScaledVector(Zl,u.z)),o&&(i.getVertexAttribute("normal",a,Zd),i.getVertexAttribute("normal",l,$d),i.getVertexAttribute("normal",h,Jd),f.normal=new J().addScaledVector(Zd,u.x).addScaledVector($d,u.y).addScaledVector(Jd,u.z),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let p={a,b:l,c:h,normal:new J,materialIndex:0};Aa.getNormal(Vl,Wl,Xl,p.normal),f.face=p,f.barycoord=u}return f}var Ca=class extends ei{constructor(e=null,t=1,n=1,s,r,o,a,l,h=_n,f=_n,u,p){super(null,o,a,l,h,f,s,r,u,p),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Js=class extends Pn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},fo=new Zt,Kd=new Zt,Kl=[],Qd=new xi,Wg=new Zt,pa=new Pt,ma=new Zs,Cs=class extends Pt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Js(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Wg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new xi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,fo),Qd.copy(e.boundingBox).applyMatrix4(fo),this.boundingBox.union(Qd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Zs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,fo),ma.copy(e.boundingSphere).applyMatrix4(fo),this.boundingSphere.union(ma)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(pa.geometry=this.geometry,pa.material=this.material,pa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ma.copy(this.boundingSphere),ma.applyMatrix4(n),e.ray.intersectsSphere(ma)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,fo),Kd.multiplyMatrices(n,fo),pa.matrixWorld=Kd,pa.raycast(e,Kl);for(let o=0,a=Kl.length;o<a;o++){let l=Kl[o];l.instanceId=r,l.object=this,t.push(l)}Kl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Js(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ca(new Float32Array(s*this.count),s,this.count,Zc,ii));let r=this.morphTexture.source.data.data,o=0;for(let h=0;h<n.length;h++)o+=n[h];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Cr=new Zs,Xg=new be(.5,.5),Ql=new J,js=class{constructor(e=new Wi,t=new Wi,n=new Wi,s=new Wi,r=new Wi,o=new Wi){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Pi,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],h=r[3],f=r[4],u=r[5],p=r[6],y=r[7],m=r[8],T=r[9],v=r[10],_=r[11],E=r[12],R=r[13],C=r[14],O=r[15];if(s[0].setComponents(h-o,y-f,_-m,O-E).normalize(),s[1].setComponents(h+o,y+f,_+m,O+E).normalize(),s[2].setComponents(h+a,y+u,_+T,O+R).normalize(),s[3].setComponents(h-a,y-u,_-T,O-R).normalize(),n)s[4].setComponents(l,p,v,C).normalize(),s[5].setComponents(h-l,y-p,_-v,O-C).normalize();else if(s[4].setComponents(h-l,y-p,_-v,O-C).normalize(),t===Pi)s[5].setComponents(h+l,y+p,_+v,O+C).normalize();else if(t===vo)s[5].setComponents(l,p,v,C).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Cr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Cr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Cr)}intersectsSprite(e){Cr.center.set(0,0,0);let t=Xg.distanceTo(e.center);return Cr.radius=.7071067811865476+t,Cr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Cr)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ql.x=s.normal.x>0?e.max.x:e.min.x,Ql.y=s.normal.y>0?e.max.y:e.min.y,Ql.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ql)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},e0=new Zt,vc=class i{constructor(){this.coordinateSystem=Pi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];e0.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new js),n[s].setFromProjectionMatrix(e0,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new js),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Ia=class extends ei{constructor(e=[],t=Is,n,s,r,o,a,l,h,f){super(e,t,n,s,r,o,a,l,h,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ks=class extends ei{constructor(e,t,n,s,r,o,a,l,h){super(e,t,n,s,r,o,a,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Xi=class extends ei{constructor(e,t,n=Yi,s,r,o,a=_n,l=_n,h,f=rs,u=1){if(f!==rs&&f!==ls)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:e,height:t,depth:u};super(p,s,r,o,a,l,f,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new bo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Pa=class extends Xi{constructor(e,t=Yi,n=Is,s,r,o=_n,a=_n,l,h=rs){let f={width:e,height:e,depth:1},u=[f,f,f,f,f,f];super(e,e,t,n,s,r,o,a,l,h),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},La=class extends ei{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ai=class i extends bn{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],h=[],f=[],u=[],p=0,y=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,s,o,2),m("x","z","y",1,-1,e,n,-t,s,o,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new qt(h,3)),this.setAttribute("normal",new qt(f,3)),this.setAttribute("uv",new qt(u,2));function m(T,v,_,E,R,C,O,S,d,b,G){let N=C/d,V=O/b,U=C/2,F=O/2,H=S/2,W=d+1,Z=b+1,X=0,te=0,Q=new J;for(let ne=0;ne<Z;ne++){let we=ne*V-F;for(let Fe=0;Fe<W;Fe++){let ce=Fe*N-U;Q[T]=ce*E,Q[v]=we*R,Q[_]=H,h.push(Q.x,Q.y,Q.z),Q[T]=0,Q[v]=0,Q[_]=S>0?1:-1,f.push(Q.x,Q.y,Q.z),u.push(Fe/d),u.push(1-ne/b),X+=1}}for(let ne=0;ne<b;ne++)for(let we=0;we<d;we++){let Fe=p+we+W*ne,ce=p+we+W*(ne+1),A=p+(we+1)+W*(ne+1),g=p+(we+1)+W*ne;l.push(Fe,ce,g),l.push(ce,A,g),te+=6}a.addGroup(y,te,G),y+=te,p+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Co=class i extends bn{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],h=[],f=t/2,u=Math.PI/2*e,p=t,y=2*u+p,m=n*2+r,T=s+1,v=new J,_=new J;for(let E=0;E<=m;E++){let R=0,C=0,O=0,S=0;if(E<=n){let G=E/n,N=G*Math.PI/2;C=-f-e*Math.cos(N),O=e*Math.sin(N),S=-e*Math.cos(N),R=G*u}else if(E<=n+r){let G=(E-n)/r;C=-f+G*t,O=e,S=0,R=u+G*p}else{let G=(E-n-r)/n,N=G*Math.PI/2;C=f+e*Math.sin(N),O=e*Math.cos(N),S=e*Math.sin(N),R=u+p+G*u}let d=Math.max(0,Math.min(1,R/y)),b=0;E===0?b=-.5/s:E===m&&(b=.5/s);for(let G=0;G<=s;G++){let N=G/s,V=N*Math.PI*2,U=Math.sin(V),F=Math.cos(V);_.x=-O*F,_.y=C,_.z=O*U,a.push(_.x,_.y,_.z),v.set(-O*F,S,O*U),v.normalize(),l.push(v.x,v.y,v.z),h.push(N+b,d)}if(E>0){let G=(E-1)*T;for(let N=0;N<s;N++){let V=G+N,U=G+N+1,F=E*T+N,H=E*T+N+1;o.push(V,U,F),o.push(U,H,F)}}}this.setIndex(o),this.setAttribute("position",new qt(a,3)),this.setAttribute("normal",new qt(l,3)),this.setAttribute("uv",new qt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Io=class i extends bn{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],h=new J,f=new be;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,p=3;u<=t;u++,p+=3){let y=n+u/t*s;h.x=e*Math.cos(y),h.y=e*Math.sin(y),o.push(h.x,h.y,h.z),a.push(0,0,1),f.x=(o[p]/e+1)/2,f.y=(o[p+1]/e+1)/2,l.push(f.x,f.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new qt(o,3)),this.setAttribute("normal",new qt(a,3)),this.setAttribute("uv",new qt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},lt=class i extends bn{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let h=this;s=Math.floor(s),r=Math.floor(r);let f=[],u=[],p=[],y=[],m=0,T=[],v=n/2,_=0;E(),o===!1&&(e>0&&R(!0),t>0&&R(!1)),this.setIndex(f),this.setAttribute("position",new qt(u,3)),this.setAttribute("normal",new qt(p,3)),this.setAttribute("uv",new qt(y,2));function E(){let C=new J,O=new J,S=0,d=(t-e)/n;for(let b=0;b<=r;b++){let G=[],N=b/r,V=N*(t-e)+e;for(let U=0;U<=s;U++){let F=U/s,H=F*l+a,W=Math.sin(H),Z=Math.cos(H);O.x=V*W,O.y=-N*n+v,O.z=V*Z,u.push(O.x,O.y,O.z),C.set(W,d,Z).normalize(),p.push(C.x,C.y,C.z),y.push(F,1-N),G.push(m++)}T.push(G)}for(let b=0;b<s;b++)for(let G=0;G<r;G++){let N=T[G][b],V=T[G+1][b],U=T[G+1][b+1],F=T[G][b+1];(e>0||G!==0)&&(f.push(N,V,F),S+=3),(t>0||G!==r-1)&&(f.push(V,U,F),S+=3)}h.addGroup(_,S,0),_+=S}function R(C){let O=m,S=new be,d=new J,b=0,G=C===!0?e:t,N=C===!0?1:-1;for(let U=1;U<=s;U++)u.push(0,v*N,0),p.push(0,N,0),y.push(.5,.5),m++;let V=m;for(let U=0;U<=s;U++){let H=U/s*l+a,W=Math.cos(H),Z=Math.sin(H);d.x=G*Z,d.y=v*N,d.z=G*W,u.push(d.x,d.y,d.z),p.push(0,N,0),S.x=W*.5+.5,S.y=Z*.5*N+.5,y.push(S.x,S.y),m++}for(let U=0;U<s;U++){let F=O+U,H=V+U;C===!0?f.push(H,H+1,F):f.push(H+1,H,F),b+=3}h.addGroup(_,b,C===!0?1:2),_+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Qs=class i extends lt{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Mc=class i extends bn{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),h(n),f(),this.setAttribute("position",new qt(r,3)),this.setAttribute("normal",new qt(r.slice(),3)),this.setAttribute("uv",new qt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(E){let R=new J,C=new J,O=new J;for(let S=0;S<t.length;S+=3)y(t[S+0],R),y(t[S+1],C),y(t[S+2],O),l(R,C,O,E)}function l(E,R,C,O){let S=O+1,d=[];for(let b=0;b<=S;b++){d[b]=[];let G=E.clone().lerp(C,b/S),N=R.clone().lerp(C,b/S),V=S-b;for(let U=0;U<=V;U++)U===0&&b===S?d[b][U]=G:d[b][U]=G.clone().lerp(N,U/V)}for(let b=0;b<S;b++)for(let G=0;G<2*(S-b)-1;G++){let N=Math.floor(G/2);G%2===0?(p(d[b][N+1]),p(d[b+1][N]),p(d[b][N])):(p(d[b][N+1]),p(d[b+1][N+1]),p(d[b+1][N]))}}function h(E){let R=new J;for(let C=0;C<r.length;C+=3)R.x=r[C+0],R.y=r[C+1],R.z=r[C+2],R.normalize().multiplyScalar(E),r[C+0]=R.x,r[C+1]=R.y,r[C+2]=R.z}function f(){let E=new J;for(let R=0;R<r.length;R+=3){E.x=r[R+0],E.y=r[R+1],E.z=r[R+2];let C=v(E)/2/Math.PI+.5,O=_(E)/Math.PI+.5;o.push(C,1-O)}m(),u()}function u(){for(let E=0;E<o.length;E+=6){let R=o[E+0],C=o[E+2],O=o[E+4],S=Math.max(R,C,O),d=Math.min(R,C,O);S>.9&&d<.1&&(R<.2&&(o[E+0]+=1),C<.2&&(o[E+2]+=1),O<.2&&(o[E+4]+=1))}}function p(E){r.push(E.x,E.y,E.z)}function y(E,R){let C=E*3;R.x=e[C+0],R.y=e[C+1],R.z=e[C+2]}function m(){let E=new J,R=new J,C=new J,O=new J,S=new be,d=new be,b=new be;for(let G=0,N=0;G<r.length;G+=9,N+=6){E.set(r[G+0],r[G+1],r[G+2]),R.set(r[G+3],r[G+4],r[G+5]),C.set(r[G+6],r[G+7],r[G+8]),S.set(o[N+0],o[N+1]),d.set(o[N+2],o[N+3]),b.set(o[N+4],o[N+5]),O.copy(E).add(R).add(C).divideScalar(3);let V=v(O);T(S,N+0,E,V),T(d,N+2,R,V),T(b,N+4,C,V)}}function T(E,R,C,O){O<0&&E.x===1&&(o[R]=E.x-1),C.x===0&&C.z===0&&(o[R]=O/2/Math.PI+.5)}function v(E){return Math.atan2(E.z,-E.x)}function _(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var yi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){bt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,h;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),h=n[s]-o,h<0)a=s+1;else if(h>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let f=n[s],p=n[s+1]-f,y=(o-f)/p;return(s+y)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new be:new J);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new J,s=[],r=[],o=[],a=new J,l=new Zt;for(let y=0;y<=e;y++){let m=y/e;s[y]=this.getTangentAt(m,new J)}r[0]=new J,o[0]=new J;let h=Number.MAX_VALUE,f=Math.abs(s[0].x),u=Math.abs(s[0].y),p=Math.abs(s[0].z);f<=h&&(h=f,n.set(1,0,0)),u<=h&&(h=u,n.set(0,1,0)),p<=h&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let y=1;y<=e;y++){if(r[y]=r[y-1].clone(),o[y]=o[y-1].clone(),a.crossVectors(s[y-1],s[y]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(kt(s[y-1].dot(s[y]),-1,1));r[y].applyMatrix4(l.makeRotationAxis(a,m))}o[y].crossVectors(s[y],r[y])}if(t===!0){let y=Math.acos(kt(r[0].dot(r[e]),-1,1));y/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(y=-y);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],y*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Po=class extends yi{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new be){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),h=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let f=Math.cos(this.aRotation),u=Math.sin(this.aRotation),p=l-this.aX,y=h-this.aY;l=p*f-y*u+this.aX,h=p*u+y*f+this.aY}return n.set(l,h)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Sc=class extends Po{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function mf(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,h){s(o,a,h*(a-r),h*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,h,f,u){let p=(o-r)/h-(a-r)/(h+f)+(a-o)/f,y=(a-o)/f-(l-o)/(f+u)+(l-a)/u;p*=f,y*=f,s(o,a,p,y)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var t0=new J,n0=new J,bu=new mf,wu=new mf,Eu=new mf,bc=class extends yi{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new J){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let h,f;this.closed||a>0?h=s[(a-1)%r]:(n0.subVectors(s[0],s[1]).add(s[0]),h=n0);let u=s[a%r],p=s[(a+1)%r];if(this.closed||a+2<r?f=s[(a+2)%r]:(t0.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=t0),this.curveType==="centripetal"||this.curveType==="chordal"){let y=this.curveType==="chordal"?.5:.25,m=Math.pow(h.distanceToSquared(u),y),T=Math.pow(u.distanceToSquared(p),y),v=Math.pow(p.distanceToSquared(f),y);T<1e-4&&(T=1),m<1e-4&&(m=T),v<1e-4&&(v=T),bu.initNonuniformCatmullRom(h.x,u.x,p.x,f.x,m,T,v),wu.initNonuniformCatmullRom(h.y,u.y,p.y,f.y,m,T,v),Eu.initNonuniformCatmullRom(h.z,u.z,p.z,f.z,m,T,v)}else this.curveType==="catmullrom"&&(bu.initCatmullRom(h.x,u.x,p.x,f.x,this.tension),wu.initCatmullRom(h.y,u.y,p.y,f.y,this.tension),Eu.initCatmullRom(h.z,u.z,p.z,f.z,this.tension));return n.set(bu.calc(l),wu.calc(l),Eu.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new J().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function i0(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function qg(i,e){let t=1-i;return t*t*e}function Yg(i,e){return 2*(1-i)*i*e}function Zg(i,e){return i*i*e}function _a(i,e,t,n){return qg(i,e)+Yg(i,t)+Zg(i,n)}function $g(i,e){let t=1-i;return t*t*t*e}function Jg(i,e){let t=1-i;return 3*t*t*i*e}function jg(i,e){return 3*(1-i)*i*i*e}function Kg(i,e){return i*i*i*e}function va(i,e,t,n,s){return $g(i,e)+Jg(i,t)+jg(i,n)+Kg(i,s)}var Da=class extends yi{constructor(e=new be,t=new be,n=new be,s=new be){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new be){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(va(e,s.x,r.x,o.x,a.x),va(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},wc=class extends yi{constructor(e=new J,t=new J,n=new J,s=new J){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new J){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(va(e,s.x,r.x,o.x,a.x),va(e,s.y,r.y,o.y,a.y),va(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Na=class extends yi{constructor(e=new be,t=new be){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new be){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new be){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ec=class extends yi{constructor(e=new J,t=new J){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new J){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new J){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ua=class extends yi{constructor(e=new be,t=new be,n=new be){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new be){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(_a(e,s.x,r.x,o.x),_a(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Tc=class extends yi{constructor(e=new J,t=new J,n=new J){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new J){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(_a(e,s.x,r.x,o.x),_a(e,s.y,r.y,o.y),_a(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fa=class extends yi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new be){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],h=s[o],f=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(i0(a,l.x,h.x,f.x,u.x),i0(a,l.y,h.y,f.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new be().fromArray(s))}return this}},Pu=Object.freeze({__proto__:null,ArcCurve:Sc,CatmullRomCurve3:bc,CubicBezierCurve:Da,CubicBezierCurve3:wc,EllipseCurve:Po,LineCurve:Na,LineCurve3:Ec,QuadraticBezierCurve:Ua,QuadraticBezierCurve3:Tc,SplineCurve:Fa}),Ac=class extends yi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Pu[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),h=l===0?0:1-o/l;return a.getPointAt(h,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let h=0;h<l.length;h++){let f=l[h];n&&n.equals(f)||(t.push(f),n=f)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Pu[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Oa=class extends Ac{constructor(e){super(),this.type="Path",this.currentPoint=new be,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Na(this.currentPoint.clone(),new be(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Ua(this.currentPoint.clone(),new be(e,t),new be(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Da(this.currentPoint.clone(),new be(e,t),new be(n,s),new be(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Fa(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let h=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(e+h,t+f,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let h=new Po(e,t,n,s,r,o,a,l);if(this.curves.length>0){let u=h.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(h);let f=h.getPoint(1);return this.currentPoint.copy(f),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Di=class extends Oa{constructor(e){super(e),this.uuid=Br(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Oa().fromJSON(s))}return this}};function Qg(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=tp(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,h;if(n&&(r=sx(i,e,r,t)),i.length>80*t){a=i[0],l=i[1];let f=a,u=l;for(let p=t;p<s;p+=t){let y=i[p],m=i[p+1];y<a&&(a=y),m<l&&(l=m),y>f&&(f=y),m>u&&(u=m)}h=Math.max(f-a,u-l),h=h!==0?32767/h:0}return ka(r,o,t,a,l,h,0),o}function tp(i,e,t,n,s){let r;if(s===mx(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=s0(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=s0(o/n|0,i[o],i[o+1],r);return r&&Lo(r,r.next)&&(Ba(r),r=r.next),r}function Pr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Lo(t,t.next)||yn(t.prev,t,t.next)===0)){if(Ba(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ka(i,e,t,n,s,r,o){if(!i)return;!o&&r&&cx(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,h=i.next;if(r?tx(i,n,s,r):ex(i)){e.push(l.i,i.i,h.i),Ba(i),i=h.next,a=h.next;continue}if(i=h,i===a){o?o===1?(i=nx(Pr(i),e),ka(i,e,t,n,s,r,2)):o===2&&ix(i,e,t,n,s,r):ka(Pr(i),e,t,n,s,r,1);break}}}function ex(i){let e=i.prev,t=i,n=i.next;if(yn(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,h=n.y,f=Math.min(s,r,o),u=Math.min(a,l,h),p=Math.max(s,r,o),y=Math.max(a,l,h),m=n.next;for(;m!==e;){if(m.x>=f&&m.x<=p&&m.y>=u&&m.y<=y&&ga(s,a,r,l,o,h,m.x,m.y)&&yn(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function tx(i,e,t,n){let s=i.prev,r=i,o=i.next;if(yn(s,r,o)>=0)return!1;let a=s.x,l=r.x,h=o.x,f=s.y,u=r.y,p=o.y,y=Math.min(a,l,h),m=Math.min(f,u,p),T=Math.max(a,l,h),v=Math.max(f,u,p),_=Lu(y,m,e,t,n),E=Lu(T,v,e,t,n),R=i.prevZ,C=i.nextZ;for(;R&&R.z>=_&&C&&C.z<=E;){if(R.x>=y&&R.x<=T&&R.y>=m&&R.y<=v&&R!==s&&R!==o&&ga(a,f,l,u,h,p,R.x,R.y)&&yn(R.prev,R,R.next)>=0||(R=R.prevZ,C.x>=y&&C.x<=T&&C.y>=m&&C.y<=v&&C!==s&&C!==o&&ga(a,f,l,u,h,p,C.x,C.y)&&yn(C.prev,C,C.next)>=0))return!1;C=C.nextZ}for(;R&&R.z>=_;){if(R.x>=y&&R.x<=T&&R.y>=m&&R.y<=v&&R!==s&&R!==o&&ga(a,f,l,u,h,p,R.x,R.y)&&yn(R.prev,R,R.next)>=0)return!1;R=R.prevZ}for(;C&&C.z<=E;){if(C.x>=y&&C.x<=T&&C.y>=m&&C.y<=v&&C!==s&&C!==o&&ga(a,f,l,u,h,p,C.x,C.y)&&yn(C.prev,C,C.next)>=0)return!1;C=C.nextZ}return!0}function nx(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Lo(n,s)&&ip(n,t,t.next,s)&&za(n,s)&&za(s,n)&&(e.push(n.i,t.i,s.i),Ba(t),Ba(t.next),t=i=s),t=t.next}while(t!==i);return Pr(t)}function ix(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&fx(o,a)){let l=sp(o,a);o=Pr(o,o.next),l=Pr(l,l.next),ka(o,e,t,n,s,r,0),ka(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function sx(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,h=tp(i,a,l,n,!1);h===h.next&&(h.steiner=!0),s.push(ux(h))}s.sort(rx);for(let r=0;r<s.length;r++)t=ox(s[r],t);return t}function rx(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function ox(i,e){let t=ax(i,e);if(!t)return e;let n=sp(t,i);return Pr(n,n.next),Pr(t,t.next)}function ax(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(Lo(i,t))return t;do{if(Lo(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,h=o.y,f=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&np(s<h?n:r,s,l,h,s<h?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);za(t,i)&&(u<f||u===f&&(t.x>o.x||t.x===o.x&&lx(o,t)))&&(o=t,f=u)}t=t.next}while(t!==a);return o}function lx(i,e){return yn(i.prev,i,e.prev)<0&&yn(e.next,i,i.next)<0}function cx(i,e,t,n){let s=i;do s.z===0&&(s.z=Lu(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,hx(s)}function hx(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let h=0;h<t&&(a++,o=o.nextZ,!!o);h++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Lu(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function ux(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function np(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function ga(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&np(i,e,t,n,s,r,o,a)}function fx(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!dx(i,e)&&(za(i,e)&&za(e,i)&&px(i,e)&&(yn(i.prev,i,e.prev)||yn(i,e.prev,e))||Lo(i,e)&&yn(i.prev,i,i.next)>0&&yn(e.prev,e,e.next)>0)}function yn(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Lo(i,e){return i.x===e.x&&i.y===e.y}function ip(i,e,t,n){let s=tc(yn(i,e,t)),r=tc(yn(i,e,n)),o=tc(yn(t,n,i)),a=tc(yn(t,n,e));return!!(s!==r&&o!==a||s===0&&ec(i,t,e)||r===0&&ec(i,n,e)||o===0&&ec(t,i,n)||a===0&&ec(t,e,n))}function ec(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function tc(i){return i>0?1:i<0?-1:0}function dx(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&ip(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function za(i,e){return yn(i.prev,i,i.next)<0?yn(i,e,i.next)>=0&&yn(i,i.prev,e)>=0:yn(i,e,i.prev)<0||yn(i,i.next,e)<0}function px(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function sp(i,e){let t=Du(i.i,i.x,i.y),n=Du(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function s0(i,e,t,n){let s=Du(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ba(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Du(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function mx(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Nu=class{static triangulate(e,t,n=2){return Qg(e,t,n)}},Ir=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];r0(e),o0(n,e);let o=e.length;t.forEach(r0);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,o0(n,t[l]);let a=Nu.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function r0(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function o0(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var qi=class i extends bn{constructor(e=new Di([new be(.5,.5),new be(-.5,.5),new be(-.5,-.5),new be(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let h=e[a];o(h)}this.setAttribute("position",new qt(s,3)),this.setAttribute("uv",new qt(r,2)),this.computeVertexNormals();function o(a){let l=[],h=t.curveSegments!==void 0?t.curveSegments:12,f=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,p=t.bevelEnabled!==void 0?t.bevelEnabled:!0,y=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:y-.1,T=t.bevelOffset!==void 0?t.bevelOffset:0,v=t.bevelSegments!==void 0?t.bevelSegments:3,_=t.extrudePath,E=t.UVGenerator!==void 0?t.UVGenerator:gx,R,C=!1,O,S,d,b;if(_){R=_.getSpacedPoints(f),C=!0,p=!1;let xe=_.isCatmullRomCurve3?_.closed:!1;O=_.computeFrenetFrames(f,xe),S=new J,d=new J,b=new J}p||(v=0,y=0,m=0,T=0);let G=a.extractPoints(h),N=G.shape,V=G.holes;!Ir.isClockWise(N)&&(N=N.reverse());for(let xe=0,De=V.length;xe<De;xe++){let Ee=V[xe];Ir.isClockWise(Ee)&&(V[xe]=Ee.reverse())}function F(xe){let Ee=10000000000000001e-36,qe=xe[0];for(let Oe=1;Oe<=xe.length;Oe++){let Ge=Oe%xe.length,je=xe[Ge],nt=je.x-qe.x,gt=je.y-qe.y,Lt=nt*nt+gt*gt,j=Math.max(Math.abs(je.x),Math.abs(je.y),Math.abs(qe.x),Math.abs(qe.y)),Mn=Ee*j*j;if(Lt<=Mn){xe.splice(Ge,1),Oe--;continue}qe=je}}F(N),V.forEach(F);let H=V.length,W=N;for(let xe=0;xe<H;xe++){let De=V[xe];N=N.concat(De)}function Z(xe,De,Ee){return De||_t("ExtrudeGeometry: vec does not exist"),xe.clone().addScaledVector(De,Ee)}let X=N.length;function te(xe,De,Ee){let qe,Oe,Ge,je=xe.x-De.x,nt=xe.y-De.y,gt=Ee.x-xe.x,Lt=Ee.y-xe.y,j=je*je+nt*nt,Mn=je*Lt-nt*gt;if(Math.abs(Mn)>Number.EPSILON){let Ut=Math.sqrt(j),Tt=Math.sqrt(gt*gt+Lt*Lt),Re=De.x-nt/Ut,Gt=De.y+je/Ut,xt=Ee.x-Lt/Tt,vt=Ee.y+gt/Tt,z=((xt-Re)*Lt-(vt-Gt)*gt)/(je*Lt-nt*gt);qe=Re+je*z-xe.x,Oe=Gt+nt*z-xe.y;let M=qe*qe+Oe*Oe;if(M<=2)return new be(qe,Oe);Ge=Math.sqrt(M/2)}else{let Ut=!1;je>Number.EPSILON?gt>Number.EPSILON&&(Ut=!0):je<-Number.EPSILON?gt<-Number.EPSILON&&(Ut=!0):Math.sign(nt)===Math.sign(Lt)&&(Ut=!0),Ut?(qe=-nt,Oe=je,Ge=Math.sqrt(j)):(qe=je,Oe=nt,Ge=Math.sqrt(j/2))}return new be(qe/Ge,Oe/Ge)}let Q=[];for(let xe=0,De=W.length,Ee=De-1,qe=xe+1;xe<De;xe++,Ee++,qe++)Ee===De&&(Ee=0),qe===De&&(qe=0),Q[xe]=te(W[xe],W[Ee],W[qe]);let ne=[],we,Fe=Q.concat();for(let xe=0,De=H;xe<De;xe++){let Ee=V[xe];we=[];for(let qe=0,Oe=Ee.length,Ge=Oe-1,je=qe+1;qe<Oe;qe++,Ge++,je++)Ge===Oe&&(Ge=0),je===Oe&&(je=0),we[qe]=te(Ee[qe],Ee[Ge],Ee[je]);ne.push(we),Fe=Fe.concat(we)}let ce;if(v===0)ce=Ir.triangulateShape(W,V);else{let xe=[],De=[];for(let Ee=0;Ee<v;Ee++){let qe=Ee/v,Oe=y*Math.cos(qe*Math.PI/2),Ge=m*Math.sin(qe*Math.PI/2)+T;for(let je=0,nt=W.length;je<nt;je++){let gt=Z(W[je],Q[je],Ge);tt(gt.x,gt.y,-Oe),qe===0&&xe.push(gt)}for(let je=0,nt=H;je<nt;je++){let gt=V[je];we=ne[je];let Lt=[];for(let j=0,Mn=gt.length;j<Mn;j++){let Ut=Z(gt[j],we[j],Ge);tt(Ut.x,Ut.y,-Oe),qe===0&&Lt.push(Ut)}qe===0&&De.push(Lt)}}ce=Ir.triangulateShape(xe,De)}let A=ce.length,g=m+T;for(let xe=0;xe<X;xe++){let De=p?Z(N[xe],Fe[xe],g):N[xe];C?(d.copy(O.normals[0]).multiplyScalar(De.x),S.copy(O.binormals[0]).multiplyScalar(De.y),b.copy(R[0]).add(d).add(S),tt(b.x,b.y,b.z)):tt(De.x,De.y,0)}for(let xe=1;xe<=f;xe++)for(let De=0;De<X;De++){let Ee=p?Z(N[De],Fe[De],g):N[De];C?(d.copy(O.normals[xe]).multiplyScalar(Ee.x),S.copy(O.binormals[xe]).multiplyScalar(Ee.y),b.copy(R[xe]).add(d).add(S),tt(b.x,b.y,b.z)):tt(Ee.x,Ee.y,u/f*xe)}for(let xe=v-1;xe>=0;xe--){let De=xe/v,Ee=y*Math.cos(De*Math.PI/2),qe=m*Math.sin(De*Math.PI/2)+T;for(let Oe=0,Ge=W.length;Oe<Ge;Oe++){let je=Z(W[Oe],Q[Oe],qe);tt(je.x,je.y,u+Ee)}for(let Oe=0,Ge=V.length;Oe<Ge;Oe++){let je=V[Oe];we=ne[Oe];for(let nt=0,gt=je.length;nt<gt;nt++){let Lt=Z(je[nt],we[nt],qe);C?tt(Lt.x,Lt.y+R[f-1].y,R[f-1].x+Ee):tt(Lt.x,Lt.y,u+Ee)}}}ae(),rt();function ae(){let xe=s.length/3;if(p){let De=0,Ee=X*De;for(let qe=0;qe<A;qe++){let Oe=ce[qe];Ht(Oe[2]+Ee,Oe[1]+Ee,Oe[0]+Ee)}De=f+v*2,Ee=X*De;for(let qe=0;qe<A;qe++){let Oe=ce[qe];Ht(Oe[0]+Ee,Oe[1]+Ee,Oe[2]+Ee)}}else{for(let De=0;De<A;De++){let Ee=ce[De];Ht(Ee[2],Ee[1],Ee[0])}for(let De=0;De<A;De++){let Ee=ce[De];Ht(Ee[0]+X*f,Ee[1]+X*f,Ee[2]+X*f)}}n.addGroup(xe,s.length/3-xe,0)}function rt(){let xe=s.length/3,De=0;Ie(W,De),De+=W.length;for(let Ee=0,qe=V.length;Ee<qe;Ee++){let Oe=V[Ee];Ie(Oe,De),De+=Oe.length}n.addGroup(xe,s.length/3-xe,1)}function Ie(xe,De){let Ee=xe.length;for(;--Ee>=0;){let qe=Ee,Oe=Ee-1;Oe<0&&(Oe=xe.length-1);for(let Ge=0,je=f+v*2;Ge<je;Ge++){let nt=X*Ge,gt=X*(Ge+1),Lt=De+qe+nt,j=De+Oe+nt,Mn=De+Oe+gt,Ut=De+qe+gt;ut(Lt,j,Mn,Ut)}}}function tt(xe,De,Ee){l.push(xe),l.push(De),l.push(Ee)}function Ht(xe,De,Ee){Et(xe),Et(De),Et(Ee);let qe=s.length/3,Oe=E.generateTopUV(n,s,qe-3,qe-2,qe-1);Rt(Oe[0]),Rt(Oe[1]),Rt(Oe[2])}function ut(xe,De,Ee,qe){Et(xe),Et(De),Et(qe),Et(De),Et(Ee),Et(qe);let Oe=s.length/3,Ge=E.generateSideWallUV(n,s,Oe-6,Oe-3,Oe-2,Oe-1);Rt(Ge[0]),Rt(Ge[1]),Rt(Ge[3]),Rt(Ge[1]),Rt(Ge[2]),Rt(Ge[3])}function Et(xe){s.push(l[xe*3+0]),s.push(l[xe*3+1]),s.push(l[xe*3+2])}function Rt(xe){r.push(xe.x),r.push(xe.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return xx(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Pu[s.type]().fromJSON(s)),new i(n,e.options)}},gx={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],h=e[s*3],f=e[s*3+1];return[new be(r,o),new be(a,l),new be(h,f)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],h=e[n*3],f=e[n*3+1],u=e[n*3+2],p=e[s*3],y=e[s*3+1],m=e[s*3+2],T=e[r*3],v=e[r*3+1],_=e[r*3+2];return Math.abs(a-f)<Math.abs(o-h)?[new be(o,1-l),new be(h,1-u),new be(p,1-m),new be(T,1-_)]:[new be(a,1-l),new be(f,1-u),new be(y,1-m),new be(v,1-_)]}};function xx(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var pn=class i extends Mc{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},_i=class i extends bn{constructor(e=[new be(0,-.5),new be(.5,0),new be(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=kt(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],h=[],f=1/t,u=new J,p=new be,y=new J,m=new J,T=new J,v=0,_=0;for(let E=0;E<=e.length-1;E++)switch(E){case 0:v=e[E+1].x-e[E].x,_=e[E+1].y-e[E].y,y.x=_*1,y.y=-v,y.z=_*0,T.copy(y),y.normalize(),l.push(y.x,y.y,y.z);break;case e.length-1:T.normalize(),l.push(T.x,T.y,T.z);break;default:v=e[E+1].x-e[E].x,_=e[E+1].y-e[E].y,y.x=_*1,y.y=-v,y.z=_*0,m.copy(y),y.x+=T.x,y.y+=T.y,y.z+=T.z,y.normalize(),l.push(y.x,y.y,y.z),T.copy(m)}for(let E=0;E<=t;E++){let R=n+E*f*s,C=Math.sin(R),O=Math.cos(R);for(let S=0;S<=e.length-1;S++){u.x=e[S].x*C,u.y=e[S].y,u.z=e[S].x*O,o.push(u.x,u.y,u.z),p.x=E/t,p.y=S/(e.length-1),a.push(p.x,p.y);let d=l[3*S+0]*C,b=l[3*S+1],G=l[3*S+0]*O;h.push(d,b,G)}}for(let E=0;E<t;E++)for(let R=0;R<e.length-1;R++){let C=R+E*e.length,O=C,S=C+e.length,d=C+e.length+1,b=C+1;r.push(O,S,b),r.push(d,b,S)}this.setIndex(r),this.setAttribute("position",new qt(o,3)),this.setAttribute("uv",new qt(a,2)),this.setAttribute("normal",new qt(h,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Ni=class i extends bn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),h=a+1,f=l+1,u=e/a,p=t/l,y=[],m=[],T=[],v=[];for(let _=0;_<f;_++){let E=_*p-o;for(let R=0;R<h;R++){let C=R*u-r;m.push(C,-E,0),T.push(0,0,1),v.push(R/a),v.push(1-_/l)}}for(let _=0;_<l;_++)for(let E=0;E<a;E++){let R=E+h*_,C=E+h*(_+1),O=E+1+h*(_+1),S=E+1+h*_;y.push(R,C,S),y.push(C,O,S)}this.setIndex(y),this.setAttribute("position",new qt(m,3)),this.setAttribute("normal",new qt(T,3)),this.setAttribute("uv",new qt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var vi=class i extends bn{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),h=0,f=[],u=new J,p=new J,y=[],m=[],T=[],v=[];for(let _=0;_<=n;_++){let E=[],R=_/n,C=o+R*a,O=e*Math.cos(C),S=Math.sqrt(e*e-O*O),d=0;_===0&&o===0?d=.5/t:_===n&&l===Math.PI&&(d=-.5/t);for(let b=0;b<=t;b++){let G=b/t,N=s+G*r;u.x=-S*Math.cos(N),u.y=O,u.z=S*Math.sin(N),m.push(u.x,u.y,u.z),p.copy(u).normalize(),T.push(p.x,p.y,p.z),v.push(G+d,1-R),E.push(h++)}f.push(E)}for(let _=0;_<n;_++)for(let E=0;E<t;E++){let R=f[_][E+1],C=f[_][E],O=f[_+1][E],S=f[_+1][E+1];(_!==0||o>0)&&y.push(R,C,S),(_!==n-1||l<Math.PI)&&y.push(C,O,S)}this.setIndex(y),this.setAttribute("position",new qt(m,3)),this.setAttribute("normal",new qt(T,3)),this.setAttribute("uv",new qt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Vn=class i extends bn{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],h=[],f=[],u=[],p=new J,y=new J,m=new J;for(let T=0;T<=n;T++){let v=o+T/n*a;for(let _=0;_<=s;_++){let E=_/s*r;y.x=(e+t*Math.cos(v))*Math.cos(E),y.y=(e+t*Math.cos(v))*Math.sin(E),y.z=t*Math.sin(v),h.push(y.x,y.y,y.z),p.x=e*Math.cos(E),p.y=e*Math.sin(E),m.subVectors(y,p).normalize(),f.push(m.x,m.y,m.z),u.push(_/s),u.push(T/n)}}for(let T=1;T<=n;T++)for(let v=1;v<=s;v++){let _=(s+1)*T+v-1,E=(s+1)*(T-1)+v-1,R=(s+1)*(T-1)+v,C=(s+1)*T+v;l.push(_,E,C),l.push(E,R,C)}this.setIndex(l),this.setAttribute("position",new qt(h,3)),this.setAttribute("normal",new qt(f,3)),this.setAttribute("uv",new qt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Hr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(a0(s))s.isRenderTargetTexture?(bt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(a0(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function $n(i){let e={};for(let t=0;t<i.length;t++){let n=Hr(i[t]);for(let s in n)e[s]=n[s]}return e}function a0(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function yx(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function gf(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Xt.workingColorSpace}var rp={clone:Hr,merge:$n},_x=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Mi=class extends $s{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_x,this.fragmentShader=vx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Hr(e.uniforms),this.uniformsGroups=yx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new st().setHex(s.value);break;case"v2":this.uniforms[n].value=new be().fromArray(s.value);break;case"v3":this.uniforms[n].value=new J().fromArray(s.value);break;case"v4":this.uniforms[n].value=new tn().fromArray(s.value);break;case"m3":this.uniforms[n].value=new It().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Zt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Rc=class extends Mi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Tn=class extends $s{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new st(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new st(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Rh,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rs,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Cc=class extends $s{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=z0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ic=class extends $s{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function po(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function nc(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var er=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Pc=class extends er{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ru,endingEnd:Ru}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Cu:r=e,a=2*t-n;break;case Iu:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Cu:o=e,l=2*n-t;break;case Iu:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let h=(n-t)*.5,f=this.valueSize;this._weightPrev=h/(t-a),this._weightNext=h/(l-n),this._offsetPrev=r*f,this._offsetNext=o*f}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,h=l-a,f=this._offsetPrev,u=this._offsetNext,p=this._weightPrev,y=this._weightNext,m=(n-t)/(s-t),T=m*m,v=T*m,_=-p*v+2*p*T-p*m,E=(1+p)*v+(-1.5-2*p)*T+(-.5+p)*m+1,R=(-1-y)*v+(1.5+y)*T+.5*m,C=y*v-y*T;for(let O=0;O!==a;++O)r[O]=_*o[f+O]+E*o[h+O]+R*o[l+O]+C*o[u+O];return r}},Lc=class extends er{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,h=l-a,f=(n-t)/(s-t),u=1-f;for(let p=0;p!==a;++p)r[p]=o[h+p]*u+o[l+p]*f;return r}},Dc=class extends er{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Nc=class extends er{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,h=l-a,f=this.inTangents,u=this.outTangents;if(!f||!u){let m=(n-t)/(s-t),T=1-m;for(let v=0;v!==a;++v)r[v]=o[h+v]*T+o[l+v]*m;return r}let p=a*2,y=e-1;for(let m=0;m!==a;++m){let T=o[h+m],v=o[l+m],_=y*p+m*2,E=u[_],R=u[_+1],C=e*p+m*2,O=f[C],S=f[C+1],d=Sx(n,t,E,O,s);r[m]=op(d,T,R,S,v)}return r}};function op(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Mx(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Sx(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=op(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Mx(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Si=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=po(t,this.TimeBufferType),this.values=po(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:po(e.times,Array),values:po(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),nc(e.settings)&&(n.settings={inTangents:po(e.settings.inTangents,Array),outTangents:po(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Dc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Lc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Pc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Nc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ma:t=this.InterpolantFactoryMethodDiscrete;break;case gc:t=this.InterpolantFactoryMethodLinear;break;case oc:t=this.InterpolantFactoryMethodSmooth;break;case Au:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return bt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ma;case this.InterpolantFactoryMethodLinear:return gc;case this.InterpolantFactoryMethodSmooth:return oc;case this.InterpolantFactoryMethodBezier:return Au}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;nc(this.settings)&&(l0(this.settings.inTangents,e),l0(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;nc(this.settings)&&(c0(this.settings.inTangents,e),c0(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(_t("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(_t("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){_t("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){_t("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&hg(s))for(let a=0,l=s.length;a!==l;++a){let h=s[a];if(isNaN(h)){_t("KeyframeTrack: Value is not a valid number.",this,a,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===oc,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,h=e[a],f=e[a+1];if(h!==f&&(a!==1||h!==e[0]))if(s)l=!0;else{let u=a*n,p=u-n,y=u+n;for(let m=0;m!==n;++m){let T=t[u+m];if(T!==t[p+m]||T!==t[y+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,p=o*n;for(let y=0;y!==n;++y)t[p+y]=t[u+y]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,h=0;h!==n;++h)t[l+h]=t[a+h];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,nc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function l0(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function c0(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Si.prototype.ValueTypeName="";Si.prototype.TimeBufferType=Float32Array;Si.prototype.ValueBufferType=Float32Array;Si.prototype.DefaultInterpolation=gc;var tr=class extends Si{constructor(e,t,n){super(e,t,n)}};tr.prototype.ValueTypeName="bool";tr.prototype.ValueBufferType=Array;tr.prototype.DefaultInterpolation=Ma;tr.prototype.InterpolantFactoryMethodLinear=void 0;tr.prototype.InterpolantFactoryMethodSmooth=void 0;var Uc=class extends Si{constructor(e,t,n,s){super(e,t,n,s)}};Uc.prototype.ValueTypeName="color";var Fc=class extends Si{constructor(e,t,n,s){super(e,t,n,s)}};Fc.prototype.ValueTypeName="number";var Oc=class extends er{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),h=e*a;for(let f=h+a;h!==f;h+=4)Li.slerpFlat(r,0,o,h-a,o,h,l);return r}},Ha=class extends Si{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Oc(this.times,this.values,this.getValueSize(),e)}};Ha.prototype.ValueTypeName="quaternion";Ha.prototype.InterpolantFactoryMethodSmooth=void 0;var nr=class extends Si{constructor(e,t,n){super(e,t,n)}};nr.prototype.ValueTypeName="string";nr.prototype.ValueBufferType=Array;nr.prototype.DefaultInterpolation=Ma;nr.prototype.InterpolantFactoryMethodLinear=void 0;nr.prototype.InterpolantFactoryMethodSmooth=void 0;var kc=class extends Si{constructor(e,t,n,s){super(e,t,n,s)}};kc.prototype.ValueTypeName="vector";var zc=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(f){a++,r===!1&&s.onStart!==void 0&&s.onStart(f,o,a),r=!0},this.itemEnd=function(f){o++,s.onProgress!==void 0&&s.onProgress(f,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,u){return h.push(f,u),this},this.removeHandler=function(f){let u=h.indexOf(f);return u!==-1&&h.splice(u,2),this},this.getHandler=function(f){for(let u=0,p=h.length;u<p;u+=2){let y=h[u],m=h[u+1];if(y.global&&(y.lastIndex=0),y.test(f))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ap=new zc,Bc=class{constructor(e){this.manager=e!==void 0?e:ap,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Bc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Do=class extends Gn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new st(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ga=class extends Do{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Gn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new st(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Tu=new Zt,h0=new J,u0=new J,Va=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new be(512,512),this.mapType=li,this.map=null,this.mapPass=null,this.matrix=new Zt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new js,this._frameExtents=new be(1,1),this._viewportCount=1,this._viewports=[new tn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;h0.setFromMatrixPosition(e.matrixWorld),t.position.copy(h0),u0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(u0),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Tu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Tu,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,h=s?s.y/r.y:0;e.coordinateSystem===vo||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+h,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+h,0,0,.5,.5,0,0,0,1),t.multiply(Tu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ic=new J,sc=new Li,ns=new J,Lr=class extends Gn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Zt,this.projectionMatrix=new Zt,this.projectionMatrixInverse=new Zt,this.coordinateSystem=Pi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ic,sc,ns),ns.x===1&&ns.y===1&&ns.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ic,sc,ns.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(ic,sc,ns),ns.x===1&&ns.y===1&&ns.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ic,sc,ns.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ys=new J,f0=new be,d0=new be,Xn=class extends Lr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=So*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(xa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return So*2*Math.atan(Math.tan(xa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ys.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ys.x,Ys.y).multiplyScalar(-e/Ys.z),Ys.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ys.x,Ys.y).multiplyScalar(-e/Ys.z)}getViewSize(e,t){return this.getViewBounds(e,f0,d0),t.subVectors(d0,f0)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(xa*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,h=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/h,s*=o.width/l,n*=o.height/h}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Uu=class extends Va{constructor(){super(new Xn(90,1,.5,500)),this.isPointLightShadow=!0}},ir=class extends Do{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Uu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Dr=class extends Lr{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,a-=f*this.view.offsetY,l=a-f*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Fu=class extends Va{constructor(){super(new Dr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},No=class extends Do{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Gn.DEFAULT_UP),this.updateMatrix(),this.target=new Gn,this.shadow=new Fu}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var mo=-90,go=1,Uo=class extends Gn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Xn(mo,go,e,t);s.layers=this.layers,this.add(s);let r=new Xn(mo,go,e,t);r.layers=this.layers,this.add(r);let o=new Xn(mo,go,e,t);o.layers=this.layers,this.add(o);let a=new Xn(mo,go,e,t);a.layers=this.layers,this.add(a);let l=new Xn(mo,go,e,t);l.layers=this.layers,this.add(l);let h=new Xn(mo,go,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let h of t)this.remove(h);if(e===Pi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===vo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,h,f]=this.children,u=e.getRenderTarget(),p=e.getActiveCubeFace(),y=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let T=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let v=!1;e.isWebGLRenderer===!0?v=e.state.buffers.depth.getReversed():v=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),n.texture.mipmapsAutoUpdate=T,e.setRenderTarget(n,5,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(u,p,y),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Hc=class extends Xn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var xf="\\[\\]\\.:\\/",bx=new RegExp("["+xf+"]","g"),yf="[^"+xf+"]",wx="[^"+xf.replace("\\.","")+"]",Ex=/((?:WC+[\/:])*)/.source.replace("WC",yf),Tx=/(WCOD+)?/.source.replace("WCOD",wx),Ax=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",yf),Rx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",yf),Cx=new RegExp("^"+Ex+Tx+Ax+Rx+"$"),Ix=["material","materials","bones","map"],rc=["__proto__","constructor","prototype"],Ou=class{constructor(e,t,n){let s=n||un.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},un=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(bx,"")}static parseTrackName(e){let t=Cx.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Ix.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){bt("PropertyBinding: No target node found for track: "+this.path+".");return}if(rc.includes(n)||rc.includes(t.objectIndex)||rc.includes(s)||rc.includes(r)){_t("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let h=t.objectIndex;switch(n){case"materials":if(!e.material){_t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){_t("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){_t("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===h){h=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){_t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){_t("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){_t("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(h!==void 0){if(e[h]===void 0){_t("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let o=e[s];if(o===void 0){let h=t.nodeName;_t("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){_t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){_t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){_t("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};un.Composite=Ou;un.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};un.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};un.prototype.GetterByBindingType=[un.prototype._getValue_direct,un.prototype._getValue_array,un.prototype._getValue_arrayElement,un.prototype._getValue_toArray];un.prototype.SetterByBindingTypeAndVersioning=[[un.prototype._setValue_direct,un.prototype._setValue_direct_setNeedsUpdate,un.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[un.prototype._setValue_array,un.prototype._setValue_array_setNeedsUpdate,un.prototype._setValue_array_setMatrixWorldNeedsUpdate],[un.prototype._setValue_arrayElement,un.prototype._setValue_arrayElement_setNeedsUpdate,un.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[un.prototype._setValue_fromArray,un.prototype._setValue_fromArray_setNeedsUpdate,un.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Y2=new Float32Array(1);var p0=new Zt,Nr=class{constructor(e,t,n=0,s=1/0){this.ray=new Ra(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new wo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):_t("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return p0.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(p0),this}intersectObject(e,t=!0,n=[]){return ku(e,this,n,t),n.sort(m0),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)ku(e[s],this,n,t);return n.sort(m0),n}};function m0(i,e){return i.distance-e.distance}function ku(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)ku(r[o],e,t,!0)}}var wf=class wf{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};wf.prototype.isMatrix2=!0;var zu=wf;function _f(i,e,t,n){let s=Px(n);switch(t){case of:return i*e;case Zc:return i*e/s.components*s.byteLength;case $c:return i*e/s.components*s.byteLength;case rr:return i*e*2/s.components*s.byteLength;case Jc:return i*e*2/s.components*s.byteLength;case af:return i*e*3/s.components*s.byteLength;case Zi:return i*e*4/s.components*s.byteLength;case jc:return i*e*4/s.components*s.byteLength;case Ya:case Za:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case $a:case Ja:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Qc:case th:return Math.max(i,16)*Math.max(e,8)/4;case Kc:case eh:return Math.max(i,8)*Math.max(e,8)/2;case nh:case ih:case rh:case oh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case sh:case ja:case ah:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case lh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ch:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case hh:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case uh:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case fh:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case dh:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ph:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case mh:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case gh:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case xh:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case yh:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case _h:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case vh:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Mh:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Sh:case bh:case wh:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Eh:case Th:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ka:case Ah:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Px(i){switch(i){case li:case tf:return{byteLength:1,components:1};case ko:case nf:case bi:return{byteLength:2,components:1};case qc:case Yc:return{byteLength:2,components:4};case Yi:case Xc:case ii:return{byteLength:4,components:1};case sf:case rf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?bt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Cp(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function kx(i){let e=new WeakMap;function t(l,h){let f=l.array,u=l.usage,p=f.byteLength,y=i.createBuffer();i.bindBuffer(h,y),i.bufferData(h,f,u),l.onUploadCallback();let m;if(f instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)m=i.HALF_FLOAT;else if(f instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(f instanceof Int16Array)m=i.SHORT;else if(f instanceof Uint32Array)m=i.UNSIGNED_INT;else if(f instanceof Int32Array)m=i.INT;else if(f instanceof Int8Array)m=i.BYTE;else if(f instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:y,type:m,bytesPerElement:f.BYTES_PER_ELEMENT,version:l.version,size:p}}function n(l,h,f){let u=h.array,p=h.updateRanges;if(i.bindBuffer(f,l),p.length===0)i.bufferSubData(f,0,u);else{p.sort(s);let y=0;for(let m=1;m<p.length;m++){let T=p[y],v=p[m];v.start<=T.start+T.count+1?T.count=Math.max(T.count,v.start+v.count-T.start):(++y,p[y]=v)}p.length=y+1;for(let m=0,T=p.length;m<T;m++){let v=p[m];i.bufferSubData(f,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(l,h){return l.start-h.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=e.get(l);h&&(i.deleteBuffer(h.buffer),e.delete(l))}function a(l,h){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let f=e.get(l);if(f===void 0)e.set(l,t(l,h));else if(f.version<l.version){if(f.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(f.buffer,l,h),f.version=l.version}}return{get:r,remove:o,update:a}}var zx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Bx=`#ifdef USE_ALPHAHASH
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
#endif`,Hx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Gx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Vx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Wx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Xx=`#ifdef USE_AOMAP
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
#endif`,qx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Yx=`#ifdef USE_BATCHING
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
#endif`,Zx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$x=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Jx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Kx=`#ifdef USE_IRIDESCENCE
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
#endif`,Qx=`#ifdef USE_BUMPMAP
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
#endif`,e1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,t1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,n1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,i1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,s1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,r1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,o1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,a1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,l1=`#define PI 3.141592653589793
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
} // validated`,c1=`vec3 transformedNormal = objectNormal;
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
#endif`,h1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,u1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,f1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,d1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,p1="gl_FragColor = linearToOutputTexel( gl_FragColor );",m1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,g1=`#ifdef USE_ENVMAP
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
#endif`,x1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,y1=`#ifdef USE_ENVMAP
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
#endif`,_1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,v1=`#ifdef USE_ENVMAP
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
#endif`,M1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,S1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,b1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,w1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,E1=`#ifdef USE_GRADIENTMAP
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
}`,T1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,A1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,R1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,C1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,I1=`#ifdef USE_ANISOTROPY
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
#endif`,P1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,L1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,D1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,N1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,U1=`PhysicalMaterial material;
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
#endif`,F1=`uniform sampler2D dfgLUT;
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
}`,O1=`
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
#endif`,k1=`#if defined( RE_IndirectDiffuse )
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
#endif`,z1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,B1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,H1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,G1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,V1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,W1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,X1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,q1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Y1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Z1=`#if defined( USE_POINTS_UV )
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
#endif`,$1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,J1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,j1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,K1=`#if defined( USE_MORPHCOLORS )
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
#endif`,Q1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ey=`#ifdef USE_MORPHTARGETS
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
#endif`,ty=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ny=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,iy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,sy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ry=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,oy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ay=`#ifdef USE_NORMALMAP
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
#endif`,ly=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,cy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,hy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,uy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,fy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,dy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,py=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,my=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,gy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,xy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,yy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_y=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,vy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,My=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,by=`float getShadowMask() {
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
}`,wy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ey=`#ifdef USE_SKINNING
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
#endif`,Ty=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ay=`#ifdef USE_SKINNING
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
#endif`,Ry=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Cy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Iy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Py=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ly=`#ifdef USE_TRANSMISSION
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
#endif`,Dy=`#ifdef USE_TRANSMISSION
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
#endif`,Ny=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Uy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Oy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ky=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,zy=`uniform sampler2D t2D;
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
}`,By=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hy=`uniform float backgroundBlurriness;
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
}`,Gy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wy=`#include <common>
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
}`,Xy=`#if DEPTH_PACKING == 3200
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
}`,qy=`#define DISTANCE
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
}`,Yy=`#define DISTANCE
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
}`,Zy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$y=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jy=`uniform float scale;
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
}`,jy=`uniform vec3 diffuse;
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
}`,Ky=`#include <common>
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
}`,Qy=`uniform vec3 diffuse;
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
}`,e_=`#define LAMBERT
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
}`,t_=`#define LAMBERT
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
}`,n_=`#define MATCAP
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
}`,i_=`#define MATCAP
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
}`,s_=`#define NORMAL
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
}`,r_=`#define NORMAL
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
}`,o_=`#define PHONG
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
}`,a_=`#define PHONG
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
}`,l_=`#define STANDARD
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
}`,c_=`#define STANDARD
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
}`,h_=`#define TOON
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
}`,u_=`#define TOON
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
}`,f_=`uniform float size;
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
}`,d_=`uniform vec3 diffuse;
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
}`,p_=`#include <common>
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
}`,m_=`uniform vec3 color;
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
}`,g_=`uniform float rotation;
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
}`,x_=`uniform vec3 diffuse;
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
}`,Bt={alphahash_fragment:zx,alphahash_pars_fragment:Bx,alphamap_fragment:Hx,alphamap_pars_fragment:Gx,alphatest_fragment:Vx,alphatest_pars_fragment:Wx,aomap_fragment:Xx,aomap_pars_fragment:qx,batching_pars_vertex:Yx,batching_vertex:Zx,begin_vertex:$x,beginnormal_vertex:Jx,bsdfs:jx,iridescence_fragment:Kx,bumpmap_pars_fragment:Qx,clipping_planes_fragment:e1,clipping_planes_pars_fragment:t1,clipping_planes_pars_vertex:n1,clipping_planes_vertex:i1,color_fragment:s1,color_pars_fragment:r1,color_pars_vertex:o1,color_vertex:a1,common:l1,defaultnormal_vertex:c1,displacementmap_pars_vertex:h1,displacementmap_vertex:u1,emissivemap_fragment:f1,emissivemap_pars_fragment:d1,colorspace_fragment:p1,colorspace_pars_fragment:m1,envmap_fragment:g1,envmap_common_pars_fragment:x1,envmap_pars_fragment:y1,envmap_pars_vertex:_1,envmap_physical_pars_fragment:I1,envmap_vertex:v1,fog_vertex:M1,fog_pars_vertex:S1,fog_fragment:b1,fog_pars_fragment:w1,gradientmap_pars_fragment:E1,lightmap_pars_fragment:T1,lights_lambert_fragment:A1,lights_lambert_pars_fragment:R1,lights_pars_begin:C1,lights_toon_fragment:P1,lights_toon_pars_fragment:L1,lights_phong_fragment:D1,lights_phong_pars_fragment:N1,lights_physical_fragment:U1,lights_physical_pars_fragment:F1,lights_fragment_begin:O1,lights_fragment_maps:k1,lights_fragment_end:z1,lightprobes_pars_fragment:B1,logdepthbuf_fragment:H1,logdepthbuf_pars_fragment:G1,logdepthbuf_pars_vertex:V1,logdepthbuf_vertex:W1,map_fragment:X1,map_pars_fragment:q1,map_particle_fragment:Y1,map_particle_pars_fragment:Z1,metalnessmap_fragment:$1,metalnessmap_pars_fragment:J1,morphinstance_vertex:j1,morphcolor_vertex:K1,morphnormal_vertex:Q1,morphtarget_pars_vertex:ey,morphtarget_vertex:ty,normal_fragment_begin:ny,normal_fragment_maps:iy,normal_pars_fragment:sy,normal_pars_vertex:ry,normal_vertex:oy,normalmap_pars_fragment:ay,clearcoat_normal_fragment_begin:ly,clearcoat_normal_fragment_maps:cy,clearcoat_pars_fragment:hy,iridescence_pars_fragment:uy,opaque_fragment:fy,packing:dy,premultiplied_alpha_fragment:py,project_vertex:my,dithering_fragment:gy,dithering_pars_fragment:xy,roughnessmap_fragment:yy,roughnessmap_pars_fragment:_y,shadowmap_pars_fragment:vy,shadowmap_pars_vertex:My,shadowmap_vertex:Sy,shadowmask_pars_fragment:by,skinbase_vertex:wy,skinning_pars_vertex:Ey,skinning_vertex:Ty,skinnormal_vertex:Ay,specularmap_fragment:Ry,specularmap_pars_fragment:Cy,tonemapping_fragment:Iy,tonemapping_pars_fragment:Py,transmission_fragment:Ly,transmission_pars_fragment:Dy,uv_pars_fragment:Ny,uv_pars_vertex:Uy,uv_vertex:Fy,worldpos_vertex:Oy,background_vert:ky,background_frag:zy,backgroundCube_vert:By,backgroundCube_frag:Hy,cube_vert:Gy,cube_frag:Vy,depth_vert:Wy,depth_frag:Xy,distance_vert:qy,distance_frag:Yy,equirect_vert:Zy,equirect_frag:$y,linedashed_vert:Jy,linedashed_frag:jy,meshbasic_vert:Ky,meshbasic_frag:Qy,meshlambert_vert:e_,meshlambert_frag:t_,meshmatcap_vert:n_,meshmatcap_frag:i_,meshnormal_vert:s_,meshnormal_frag:r_,meshphong_vert:o_,meshphong_frag:a_,meshphysical_vert:l_,meshphysical_frag:c_,meshtoon_vert:h_,meshtoon_frag:u_,points_vert:f_,points_frag:d_,shadow_vert:p_,shadow_frag:m_,sprite_vert:g_,sprite_frag:x_},nl=class extends ti{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ia(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ai(5,5,5),r=new Mi({name:"CubemapFromEquirect",uniforms:Hr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Fn,blending:Fr});r.uniforms.tEquirect.value=t;let o=new Pt(s,r),a=t.minFilter;return t.minFilter===kr&&(t.minFilter=Qn),new Uo(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Lh=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Uo(1,10,null),this._boxMesh=new Pt(new ai(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Is||e.mapping===sr?(this._cubemapMaterial===null&&(this._cubemapMaterial=cp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=lp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=lp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Dh(i,e,t){return new nl(i,{minFilter:kr,generateMipmaps:e,type:bi,colorSpace:Sa,depthBuffer:t})}function Bo(i,e,t){return new Mi({name:i,uniforms:e,vertexShader:Bt.cube_vert,fragmentShader:t,side:Fn,blending:Fr,depthTest:!1,depthWrite:!1})}function lp(i){return Bo(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function cp(i){return Bo(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var y_=256,hp=256,__=512,Af=class{constructor(e){this._cubeMapGenerator=new Lh(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Qa(6/r),16),y_),a=Math.min(2*o,hp),l=2/a,h=2/o,f=Math.max(Math.sqrt(Math.max(r*r-h*h/3-l*l/6,0)),.25*h);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Dh(o,!1,!1),n.texture.minFilter=Qn);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=v_());let p=this._blurMaterial.uniforms;return p.envMap.value=u.texture,p.falloff.value=-.5/(f*f),p.level.value=Math.log2(u.width/a),p.sourceSize.value=a,p.radius.value=o>16?Math.ceil(4*f/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Is||e.mapping===sr?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Qa(s),hp),__);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Dh(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function v_(){return Bo("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ze={common:{diffuse:{value:new st(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new It},alphaMap:{value:null},alphaMapTransform:{value:new It},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new It}},envmap:{envMap:{value:null},envMapRotation:{value:new It},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new It}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new It}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new It},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new It},normalScale:{value:new be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new It},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new It}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new It}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new It}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new st(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new st(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new It},alphaTest:{value:0},uvTransform:{value:new It}},sprite:{diffuse:{value:new st(16777215)},opacity:{value:1},center:{value:new be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new It},alphaMap:{value:null},alphaMapTransform:{value:new It},alphaTest:{value:0}}},hs={basic:{uniforms:$n([Ze.common,Ze.specularmap,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.fog]),vertexShader:Bt.meshbasic_vert,fragmentShader:Bt.meshbasic_frag},lambert:{uniforms:$n([Ze.common,Ze.specularmap,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.fog,Ze.lights,{emissive:{value:new st(0)},envMapIntensity:{value:1}}]),vertexShader:Bt.meshlambert_vert,fragmentShader:Bt.meshlambert_frag},phong:{uniforms:$n([Ze.common,Ze.specularmap,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.fog,Ze.lights,{emissive:{value:new st(0)},specular:{value:new st(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Bt.meshphong_vert,fragmentShader:Bt.meshphong_frag},standard:{uniforms:$n([Ze.common,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.roughnessmap,Ze.metalnessmap,Ze.fog,Ze.lights,{emissive:{value:new st(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Bt.meshphysical_vert,fragmentShader:Bt.meshphysical_frag},toon:{uniforms:$n([Ze.common,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.gradientmap,Ze.fog,Ze.lights,{emissive:{value:new st(0)}}]),vertexShader:Bt.meshtoon_vert,fragmentShader:Bt.meshtoon_frag},matcap:{uniforms:$n([Ze.common,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.fog,{matcap:{value:null}}]),vertexShader:Bt.meshmatcap_vert,fragmentShader:Bt.meshmatcap_frag},points:{uniforms:$n([Ze.points,Ze.fog]),vertexShader:Bt.points_vert,fragmentShader:Bt.points_frag},dashed:{uniforms:$n([Ze.common,Ze.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Bt.linedashed_vert,fragmentShader:Bt.linedashed_frag},depth:{uniforms:$n([Ze.common,Ze.displacementmap]),vertexShader:Bt.depth_vert,fragmentShader:Bt.depth_frag},normal:{uniforms:$n([Ze.common,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,{opacity:{value:1}}]),vertexShader:Bt.meshnormal_vert,fragmentShader:Bt.meshnormal_frag},sprite:{uniforms:$n([Ze.sprite,Ze.fog]),vertexShader:Bt.sprite_vert,fragmentShader:Bt.sprite_frag},background:{uniforms:{uvTransform:{value:new It},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Bt.background_vert,fragmentShader:Bt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new It}},vertexShader:Bt.backgroundCube_vert,fragmentShader:Bt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Bt.cube_vert,fragmentShader:Bt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Bt.equirect_vert,fragmentShader:Bt.equirect_frag},distance:{uniforms:$n([Ze.common,Ze.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Bt.distance_vert,fragmentShader:Bt.distance_frag},shadow:{uniforms:$n([Ze.lights,Ze.fog,{color:{value:new st(0)},opacity:{value:1}}]),vertexShader:Bt.shadow_vert,fragmentShader:Bt.shadow_frag}};hs.physical={uniforms:$n([hs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new It},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new It},clearcoatNormalScale:{value:new be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new It},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new It},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new It},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new It},sheen:{value:0},sheenColor:{value:new st(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new It},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new It},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new It},transmissionSamplerSize:{value:new be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new It},attenuationDistance:{value:0},attenuationColor:{value:new st(0)},specularColor:{value:new st(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new It},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new It},anisotropyVector:{value:new be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new It}}]),vertexShader:Bt.meshphysical_vert,fragmentShader:Bt.meshphysical_frag};var Ih={r:0,b:0,g:0},M_=new Zt,Ip=new It;Ip.set(-1,0,0,0,1,0,0,0,1);function S_(i,e,t,n,s,r){let o=new st(0),a=s===!0?0:1,l,h,f=null,u=0,p=null,y=new WeakMap,m=null;function T(O){let S=O.isScene===!0?O.background:null;if(S&&S.isTexture){let d=S.mapping;(d===Is||d===sr||d===Xa||d===qa)&&O.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=v(O):S=e.get(S)}return S}function v(O){let S=O.background,d=y.get(O);d===void 0&&(d={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){d.texture.removeEventListener("dispose",d.onTextureDispose),d.texture=null,d.renderTarget.dispose(),d.renderTarget=null}},y.set(O,d));let b=O.backgroundBlurriness;if(d.texture!==S||d.version!==S.pmremVersion||d.blurriness!==b){let G=S.image;if(!(G&&(S.isCubeTexture===!0?G.length===6&&G.includes(void 0)===!1:G.height>0)))return null;m===null&&(m=new Af(i)),d.renderTarget=m.fromTexture(S,b,d.renderTarget),d.texture!==S&&(d.texture!==null&&d.texture.removeEventListener("dispose",d.onTextureDispose),S.addEventListener("dispose",d.onTextureDispose),d.texture=S),d.version=S.pmremVersion,d.blurriness=b}return d.renderTarget.texture}function _(O){let S=!1,d=T(O);d===null?R(o,a):d&&d.isColor&&(R(d,1),S=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function E(O,S){let d=T(S);d&&d.isCubeTexture?(h===void 0&&(h=new Pt(new ai(1,1,1),new Mi({name:"BackgroundCubeMaterial",uniforms:Hr(hs.backgroundCube.uniforms),vertexShader:hs.backgroundCube.vertexShader,fragmentShader:hs.backgroundCube.fragmentShader,side:Fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,G,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=d,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(M_.makeRotationFromEuler(S.backgroundRotation)).transpose(),d.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(Ip),h.material.toneMapped=Xt.getTransfer(d.colorSpace)!==jt,(f!==d||u!==d.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,f=d,u=d.version,p=i.toneMapping),h.layers.enableAll(),O.unshift(h,h.geometry,h.material,0,0,null)):d&&d.isTexture&&(l===void 0&&(l=new Pt(new Ni(2,2),new Mi({name:"BackgroundMaterial",uniforms:Hr(hs.background.uniforms),vertexShader:hs.background.vertexShader,fragmentShader:hs.background.fragmentShader,side:ni,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=d,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=Xt.getTransfer(d.colorSpace)!==jt,d.matrixAutoUpdate===!0&&d.updateMatrix(),l.material.uniforms.uvTransform.value.copy(d.matrix),(f!==d||u!==d.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,f=d,u=d.version,p=i.toneMapping),l.layers.enableAll(),O.unshift(l,l.geometry,l.material,0,0,null))}function R(O,S){O.getRGB(Ih,gf(i)),t.buffers.color.setClear(Ih.r,Ih.g,Ih.b,S,r)}function C(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),y=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return o},setClearColor:function(O,S=1){o.set(O),a=S,R(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(O){a=O,R(o,a)},render:_,addToRenderList:E,dispose:C}}function b_(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,o=!1;function a(V,U,F,H,W){let Z=!1,X=u(V,H,F,U);r!==X&&(r=X,h(r.object)),Z=y(V,H,F,W),Z&&m(V,H,F,W),W!==null&&e.update(W,i.ELEMENT_ARRAY_BUFFER),(Z||o)&&(o=!1,C(V,U,F,H),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function l(){return i.createVertexArray()}function h(V){return i.bindVertexArray(V)}function f(V){return i.deleteVertexArray(V)}function u(V,U,F,H){let W=H.wireframe===!0,Z=n[U.id];Z===void 0&&(Z={},n[U.id]=Z);let X=V.isInstancedMesh===!0?V.id:0,te=Z[X];te===void 0&&(te={},Z[X]=te);let Q=te[F.id];Q===void 0&&(Q={},te[F.id]=Q);let ne=Q[W];return ne===void 0&&(ne=p(l()),Q[W]=ne),ne}function p(V){let U=[],F=[],H=[];for(let W=0;W<t;W++)U[W]=0,F[W]=0,H[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:F,attributeDivisors:H,object:V,attributes:{},index:null}}function y(V,U,F,H){let W=r.attributes,Z=U.attributes,X=0,te=F.getAttributes();for(let Q in te)if(te[Q].location>=0){let we=W[Q],Fe=Z[Q];if(Fe===void 0&&(Q==="instanceMatrix"&&V.instanceMatrix&&(Fe=V.instanceMatrix),Q==="instanceColor"&&V.instanceColor&&(Fe=V.instanceColor)),we===void 0||we.attribute!==Fe||Fe&&we.data!==Fe.data)return!0;X++}return r.attributesNum!==X||r.index!==H}function m(V,U,F,H){let W={},Z=U.attributes,X=0,te=F.getAttributes();for(let Q in te)if(te[Q].location>=0){let we=Z[Q];we===void 0&&(Q==="instanceMatrix"&&V.instanceMatrix&&(we=V.instanceMatrix),Q==="instanceColor"&&V.instanceColor&&(we=V.instanceColor));let Fe={};Fe.attribute=we,we&&we.data&&(Fe.data=we.data),W[Q]=Fe,X++}r.attributes=W,r.attributesNum=X,r.index=H}function T(){let V=r.newAttributes;for(let U=0,F=V.length;U<F;U++)V[U]=0}function v(V){_(V,0)}function _(V,U){let F=r.newAttributes,H=r.enabledAttributes,W=r.attributeDivisors;F[V]=1,H[V]===0&&(i.enableVertexAttribArray(V),H[V]=1),W[V]!==U&&(i.vertexAttribDivisor(V,U),W[V]=U)}function E(){let V=r.newAttributes,U=r.enabledAttributes;for(let F=0,H=U.length;F<H;F++)U[F]!==V[F]&&(i.disableVertexAttribArray(F),U[F]=0)}function R(V,U,F,H,W,Z,X){X===!0?i.vertexAttribIPointer(V,U,F,W,Z):i.vertexAttribPointer(V,U,F,H,W,Z)}function C(V,U,F,H){T();let W=H.attributes,Z=F.getAttributes(),X=U.defaultAttributeValues;for(let te in Z){let Q=Z[te];if(Q.location>=0){let ne=W[te];if(ne===void 0&&(te==="instanceMatrix"&&V.instanceMatrix&&(ne=V.instanceMatrix),te==="instanceColor"&&V.instanceColor&&(ne=V.instanceColor)),ne!==void 0){let we=ne.normalized,Fe=ne.itemSize,ce=e.get(ne);if(ce===void 0)continue;let A=ce.buffer,g=ce.type,ae=ce.bytesPerElement,rt=g===i.INT||g===i.UNSIGNED_INT||ne.gpuType===Xc;if(ne.isInterleavedBufferAttribute){let Ie=ne.data,tt=Ie.isInterleavedBuffer===!0?Ie.stride:Ie.itemSize,Ht=ne.offset;if(Ie.isInstancedInterleavedBuffer||Ie.isInstancedBufferAttribute){for(let ut=0;ut<Q.locationSize;ut++)_(Q.location+ut,Ie.meshPerAttribute);V.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=Ie.meshPerAttribute*Ie.count)}else for(let ut=0;ut<Q.locationSize;ut++)v(Q.location+ut);i.bindBuffer(i.ARRAY_BUFFER,A);for(let ut=0;ut<Q.locationSize;ut++)R(Q.location+ut,Fe/Q.locationSize,g,we,tt*ae,(Ht+Fe/Q.locationSize*ut)*ae,rt)}else{if(ne.isInstancedBufferAttribute){for(let Ie=0;Ie<Q.locationSize;Ie++)_(Q.location+Ie,ne.meshPerAttribute);V.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let Ie=0;Ie<Q.locationSize;Ie++)v(Q.location+Ie);i.bindBuffer(i.ARRAY_BUFFER,A);for(let Ie=0;Ie<Q.locationSize;Ie++)R(Q.location+Ie,Fe/Q.locationSize,g,we,Fe*ae,Fe/Q.locationSize*Ie*ae,rt)}}else if(X!==void 0){let we=X[te];if(we!==void 0)switch(we.length){case 2:i.vertexAttrib2fv(Q.location,we);break;case 3:i.vertexAttrib3fv(Q.location,we);break;case 4:i.vertexAttrib4fv(Q.location,we);break;default:i.vertexAttrib1fv(Q.location,we)}}}}E()}function O(){G();for(let V in n){let U=n[V];for(let F in U){let H=U[F];for(let W in H){let Z=H[W];for(let X in Z)f(Z[X].object),delete Z[X];delete H[W]}}delete n[V]}}function S(V){if(n[V.id]===void 0)return;let U=n[V.id];for(let F in U){let H=U[F];for(let W in H){let Z=H[W];for(let X in Z)f(Z[X].object),delete Z[X];delete H[W]}}delete n[V.id]}function d(V){for(let U in n){let F=n[U];for(let H in F){let W=F[H];if(W[V.id]===void 0)continue;let Z=W[V.id];for(let X in Z)f(Z[X].object),delete Z[X];delete W[V.id]}}}function b(V){for(let U in n){let F=n[U],H=V.isInstancedMesh===!0?V.id:0,W=F[H];if(W!==void 0){for(let Z in W){let X=W[Z];for(let te in X)f(X[te].object),delete X[te];delete W[Z]}delete F[H],Object.keys(F).length===0&&delete n[U]}}}function G(){N(),o=!0,r!==s&&(r=s,h(r.object))}function N(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:G,resetDefaultState:N,dispose:O,releaseStatesOfGeometry:S,releaseStatesOfObject:b,releaseStatesOfProgram:d,initAttributes:T,enableAttribute:v,disableUnusedAttributes:E}}function w_(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,f){f!==0&&(i.drawArraysInstanced(n,l,h,f),t.update(h,n,f))}function a(l,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,f);let p=0;for(let y=0;y<f;y++)p+=h[y];t.update(p,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function E_(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let d=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(d){return!(d!==Zi&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(d){let b=d===bi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(d!==li&&d!==ii&&!b&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(d){if(d==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp",f=l(h);f!==h&&(bt("WebGLRenderer:",h,"not supported, using",f,"instead."),h=f);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&bt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&bt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let y=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=i.getParameter(i.MAX_TEXTURE_SIZE),v=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),_=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),R=i.getParameter(i.MAX_VARYING_VECTORS),C=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),O=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:h,logarithmicDepthBuffer:p,reversedDepthBuffer:u,maxTextures:y,maxVertexTextures:m,maxTextureSize:T,maxCubemapSize:v,maxAttributes:_,maxVertexUniforms:E,maxVaryings:R,maxFragmentUniforms:C,maxSamples:O,samples:S}}function T_(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Wi,a=new It,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){let y=u.length!==0||p||n!==0||s;return s=p,n=u.length,y},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,p){t=f(u,p,0)},this.setState=function(u,p,y){let m=u.clippingPlanes,T=u.clipIntersection,v=u.clipShadows,_=i.get(u);if(!s||m===null||m.length===0||r&&!v)r?f(null):h();else{let E=r?0:n,R=E*4,C=_.clippingState||null;l.value=C,C=f(m,p,R,y);for(let O=0;O!==R;++O)C[O]=t[O];_.clippingState=C,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=E}};function h(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function f(u,p,y,m){let T=u!==null?u.length:0,v=null;if(T!==0){if(v=l.value,m!==!0||v===null){let _=y+T*4,E=p.matrixWorldInverse;a.getNormalMatrix(E),(v===null||v.length<_)&&(v=new Float32Array(_));for(let R=0,C=y;R!==T;++R,C+=4)o.copy(u[R]).applyMatrix4(E,a),o.normal.toArray(v,C),v[C+3]=o.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=T,e.numIntersection=0,v}}var up=256,A_=3,R_=20,Pp=256,Lp=16,C_=3,I_=new J,P_=new st,Nh=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Lh(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=I_}=r,l=this._renderer;this._setSize(o);let h=this._allocateTarget(),f=this._getSourceTarget(!0);t>0&&(f.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,p=l.autoClearColor,y=l.autoClearDepth,m=l.autoClearStencil,T=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,T===null&&(e.background=l.getClearColor(P_));let v=new Uo(n,s,f);return v.position.copy(a),v.update(l,e),l.autoClear=u,l.autoClearColor=p,l.autoClearDepth=y,l.autoClearStencil=m,e.background=T,t>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(h,t)),this._applyPMREM(h),h}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(up,Qa(e))}_fromTexture(e,t){e.mapping===Is||e.mapping===sr?this._setSize(e.image.length===0?up:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Dh(e,!1,!1),n=Math.log2(e)-A_;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Dh(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=L_(),this._integrationMaterial=D_());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Lp);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-C_)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Pp*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=N_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function L_(){return Bo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Pp}u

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
	`)}function D_(){return Bo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Lp}},`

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
	`)}function N_(){return Bo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${R_}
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
	`)}function U_(i){let e=new WeakMap,t=new WeakMap,n=null;function s(p,y=!1){return p==null?null:y?o(p):r(p)}function r(p){if(p&&p.isTexture){let y=p.mapping;if(y===Xa||y===qa)if(e.has(p)){let m=e.get(p).texture;return a(m,p.mapping)}else{let m=p.image;if(m&&m.height>0){let T=new nl(m.height);return T.fromEquirectangularTexture(i,p),e.set(p,T),p.addEventListener("dispose",h),a(T.texture,p.mapping)}else return null}}return p}function o(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let y=p.mapping,m=y===Xa||y===qa,T=y===Is||y===sr;if(m||T){let v=t.get(p),_=v!==void 0?v.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==_)return n===null&&(n=new Nh(i)),v=m?n.fromEquirectangular(p,v):n.fromCubemap(p,v),v.texture.pmremVersion=p.pmremVersion,t.set(p,v),v.texture;if(v!==void 0)return v.texture;{let E=p.image;return m&&E&&E.height>0||T&&E&&l(E)?(n===null&&(n=new Nh(i)),v=m?n.fromEquirectangular(p):n.fromCubemap(p),v.texture.pmremVersion=p.pmremVersion,t.set(p,v),p.addEventListener("dispose",f),v.texture):null}}}return p}function a(p,y){return y===Xa?p.mapping=Is:y===qa&&(p.mapping=sr),p}function l(p){let y=0,m=6;for(let T=0;T<m;T++)p[T]!==void 0&&y++;return y===m}function h(p){let y=p.target;y.removeEventListener("dispose",h);let m=e.get(y);m!==void 0&&(e.delete(y),m.dispose())}function f(p){let y=p.target;y.removeEventListener("dispose",f);let m=t.get(y);m!==void 0&&(t.delete(y),m.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function F_(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ss("WebGLRenderer: "+n+" extension not supported."),s}}}function O_(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let v in m.attributes)e.remove(m.attributes[v]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let T=r.get(m);T&&(e.remove(T),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function h(m,T){return s[T.id]!==void 0||(T.addEventListener("dispose",a),s[T.id]=new WeakRef(T),o.register(T,T.id,T),t.memory.geometries++),T}function f(m){let T=m.attributes;for(let v in T)e.update(T[v],i.ARRAY_BUFFER)}function u(m){let T=m.index,v=m.attributes.position,_=0;if(v===void 0)return;let E=T!==null?T.count:v.count-1,R=v.count>=65535?Ro:Ao,C=new R(Math.ceil(E/3)*6,1),O=C.array;if(T!==null){let d=T.array;_=T.version;for(let b=0,G=0;b<E;b+=3){let N=d[b+0],V=d[b+1],U=d[b+2];O[G++]=N,O[G++]=V,O[G++]=V,O[G++]=U,O[G++]=U,O[G++]=N}}else{_=v.version;for(let d=0,b=0;d<E;d+=3){let G=d+0,N=d+1,V=d+2;O[b++]=G,O[b++]=N,O[b++]=N,O[b++]=V,O[b++]=V,O[b++]=G}}C.version=_;let S=r.get(m);S&&e.remove(S),r.set(m,C)}function p(m){let T=r.get(m);if(T){let v=m.index;v!==null&&T.version<v.version&&u(m)}else u(m);return r.get(m)}function y(){for(let m in s){let T=s[m].deref();T!==void 0&&l(T)}}return{get:h,update:f,getWireframeAttribute:p,dispose:y}}function k_(i,e,t){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,p){i.drawElements(n,p,r,u*o),t.update(p,n,1)}function h(u,p,y){y!==0&&(i.drawElementsInstanced(n,p,r,u*o,y),t.update(p,n,y))}function f(u,p,y){if(y===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,u,0,y);let T=0;for(let v=0;v<y;v++)T+=p[v];t.update(T,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=h,this.renderMultiDraw=f}function z_(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:_t("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function B_(i,e,t){let n=new WeakMap,s=new tn;function r(o,a,l){let h=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=f!==void 0?f.length:0,p=n.get(a);if(p===void 0||p.count!==u){let G=function(){d.dispose(),n.delete(a),a.removeEventListener("dispose",G)};p!==void 0&&p.texture.dispose();let y=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,T=a.morphAttributes.color!==void 0,v=a.morphAttributes.position||[],_=a.morphAttributes.normal||[],E=a.morphAttributes.color||[],R=0;y===!0&&(R=1),m===!0&&(R=2),T===!0&&(R=3);let C=a.attributes.position.count*R,O=1;C>e.maxTextureSize&&(O=Math.ceil(C/e.maxTextureSize),C=e.maxTextureSize);let S=new Float32Array(C*O*4*u),d=new Ea(S,C,O,u);d.type=ii,d.needsUpdate=!0;let b=R*4;for(let N=0;N<u;N++){let V=v[N],U=_[N],F=E[N],H=C*O*4*N;for(let W=0;W<V.count;W++){let Z=W*b;y===!0&&(s.fromBufferAttribute(V,W),S[H+Z+0]=s.x,S[H+Z+1]=s.y,S[H+Z+2]=s.z,S[H+Z+3]=0),m===!0&&(s.fromBufferAttribute(U,W),S[H+Z+4]=s.x,S[H+Z+5]=s.y,S[H+Z+6]=s.z,S[H+Z+7]=0),T===!0&&(s.fromBufferAttribute(F,W),S[H+Z+8]=s.x,S[H+Z+9]=s.y,S[H+Z+10]=s.z,S[H+Z+11]=F.itemSize===4?s.w:1)}}p={count:u,texture:d,size:new be(C,O)},n.set(a,p),a.addEventListener("dispose",G)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let y=0;for(let T=0;T<h.length;T++)y+=h[T];let m=a.morphTargetsRelative?1:1-y;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",h)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function H_(i,e,t,n,s){let r=new WeakMap;function o(h){let f=s.render.frame,u=h.geometry,p=e.get(h,u);if(r.get(p)!==f&&(e.update(p),r.set(p,f)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),r.get(h)!==f&&(t.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,i.ARRAY_BUFFER),r.set(h,f))),h.isSkinnedMesh){let y=h.skeleton;r.get(y)!==f&&(y.update(),r.set(y,f))}return p}function a(){r=new WeakMap}function l(h){let f=h.target;f.removeEventListener("dispose",l),n.releaseStatesOfObject(f),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:o,dispose:a}}var G_={[Yu]:"LINEAR_TONE_MAPPING",[Zu]:"REINHARD_TONE_MAPPING",[$u]:"CINEON_TONE_MAPPING",[Ju]:"ACES_FILMIC_TONE_MAPPING",[Ku]:"AGX_TONE_MAPPING",[Wa]:"NEUTRAL_TONE_MAPPING",[ju]:"CUSTOM_TONE_MAPPING"};function V_(i,e,t,n,s,r){let o=new ti(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,h=null,f=new bn;f.setAttribute("position",new qt([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new qt([0,2,0,0,2,0],2));let u=new Rc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new Pt(f,u),y=new Dr(-1,1,1,-1,0,1),m=null,T=null,v=!1,_,E=null,R=[],C=!1,O=performance.now();this.setSize=function(S,d){o.setSize(S,d),a!==null&&a.setSize(S,d),l!==null&&l.setSize(S,d);for(let b=0;b<R.length;b++){let G=R[b];G.setSize&&G.setSize(S,d)}},this.setEffects=function(S){R=S,C=R.length>0&&R[0].isRenderPass===!0;let d=o.width,b=o.height;R.length>0&&a===null&&(a=new ti(d,b,{type:bi,depthBuffer:!1,stencilBuffer:!1}),l=new ti(d,b,{type:bi,depthBuffer:!1,stencilBuffer:!1}));let G=s===!0&&R.some(N=>N.needsDepthTexture===!0);G!==(o.depthTexture!==null)&&(G===!0&&h===null&&(h=new Xi(d,b),r===!0&&(h.format=ls,h.type=zr)),o.dispose(),o.depthTexture=G?h:null,o.resolveDepthBuffer=G,o.storeMultisampledDepthBuffer=G);for(let N=0;N<R.length;N++){let V=R[N];V.setSize&&V.setSize(d,b),G&&V.needsDepthTexture===!0&&V.setDepthTexture&&V.setDepthTexture(h)}},this.begin=function(S,d){if(v||S.toneMapping===as&&R.length===0)return!1;if(E=d,d!==null){let b=d.width,G=d.height;(o.width!==b||o.height!==G)&&this.setSize(b,G)}return C===!1&&S.setRenderTarget(o),_=S.toneMapping,S.toneMapping=as,!0},this.hasRenderPass=function(){return C},this.end=function(S){S.toneMapping=_,v=!0;let d=performance.now(),b=(d-O)/1e3;O=d;let G=o,N=a;for(let V=0;V<R.length;V++){let U=R[V];U.enabled!==!1&&(U.render(S,N,G,b),U.needsSwap!==!1&&(G=N,N=N===a?l:a))}if(m!==S.outputColorSpace||T!==S.toneMapping){m=S.outputColorSpace,T=S.toneMapping,u.defines={},Xt.getTransfer(m)===jt&&(u.defines.SRGB_TRANSFER="");let V=G_[T];V&&(u.defines[V]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=G.texture,S.setRenderTarget(E),S.render(p,y),E=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h!==null&&h.dispose(),f.dispose(),u.dispose()}}var Dp=new ei,Np=new Xi(1,1),Up=new Pa(1),Fp=new Ea,Op=new _c,kp=new Ia,fp=[],dp=[],pp=new Float32Array(16),mp=new Float32Array(9),gp=new Float32Array(4);function Ho(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=fp[s];if(r===void 0&&(r=new Float32Array(s),fp[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function On(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function kn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Fh(i,e){let t=dp[e];t===void 0&&(t=new Int32Array(e),dp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function W_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function X_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(On(t,e))return;i.uniform2fv(this.addr,e),kn(t,e)}}function q_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(On(t,e))return;i.uniform3fv(this.addr,e),kn(t,e)}}function Y_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(On(t,e))return;i.uniform4fv(this.addr,e),kn(t,e)}}function Z_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(On(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),kn(t,e)}else{if(On(t,n))return;gp.set(n),i.uniformMatrix2fv(this.addr,!1,gp),kn(t,n)}}function $_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(On(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),kn(t,e)}else{if(On(t,n))return;mp.set(n),i.uniformMatrix3fv(this.addr,!1,mp),kn(t,n)}}function J_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(On(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),kn(t,e)}else{if(On(t,n))return;pp.set(n),i.uniformMatrix4fv(this.addr,!1,pp),kn(t,n)}}function j_(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function K_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(On(t,e))return;i.uniform2iv(this.addr,e),kn(t,e)}}function Q_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(On(t,e))return;i.uniform3iv(this.addr,e),kn(t,e)}}function ev(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(On(t,e))return;i.uniform4iv(this.addr,e),kn(t,e)}}function tv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function nv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(On(t,e))return;i.uniform2uiv(this.addr,e),kn(t,e)}}function iv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(On(t,e))return;i.uniform3uiv(this.addr,e),kn(t,e)}}function sv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(On(t,e))return;i.uniform4uiv(this.addr,e),kn(t,e)}}function Oh(i){return i.version===0&&(i.compareFunction=hf,i.needsUpdate=!0),i}function rv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Oh(Np):r=Dp,t.setTexture2D(e||r,s)}function ov(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Op,s)}function av(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Oh(Up):r=kp,t.setTextureCube(e||r,s)}function lv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Fp,s)}function cv(i){switch(i){case 5126:return W_;case 35664:return X_;case 35665:return q_;case 35666:return Y_;case 35674:return Z_;case 35675:return $_;case 35676:return J_;case 5124:case 35670:return j_;case 35667:case 35671:return K_;case 35668:case 35672:return Q_;case 35669:case 35673:return ev;case 5125:return tv;case 36294:return nv;case 36295:return iv;case 36296:return sv;case 35678:case 36198:case 36298:case 36306:case 35682:return rv;case 35679:case 36299:case 36307:return ov;case 35680:case 36300:case 36308:case 36293:return av;case 36289:case 36303:case 36311:case 36292:return lv}}function hv(i,e){i.uniform1fv(this.addr,e)}function uv(i,e){let t=Ho(e,this.size,2);i.uniform2fv(this.addr,t)}function fv(i,e){let t=Ho(e,this.size,3);i.uniform3fv(this.addr,t)}function dv(i,e){let t=Ho(e,this.size,4);i.uniform4fv(this.addr,t)}function pv(i,e){let t=Ho(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function mv(i,e){let t=Ho(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function gv(i,e){let t=Ho(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function xv(i,e){i.uniform1iv(this.addr,e)}function yv(i,e){i.uniform2iv(this.addr,e)}function _v(i,e){i.uniform3iv(this.addr,e)}function vv(i,e){i.uniform4iv(this.addr,e)}function Mv(i,e){i.uniform1uiv(this.addr,e)}function Sv(i,e){i.uniform2uiv(this.addr,e)}function bv(i,e){i.uniform3uiv(this.addr,e)}function wv(i,e){i.uniform4uiv(this.addr,e)}function Ev(i,e,t){let n=this.cache,s=e.length,r=Fh(t,s);On(n,r)||(i.uniform1iv(this.addr,r),kn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Oh(Np):o=Dp;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function Tv(i,e,t){let n=this.cache,s=e.length,r=Fh(t,s);On(n,r)||(i.uniform1iv(this.addr,r),kn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Op,r[o])}function Av(i,e,t){let n=this.cache,s=e.length,r=Fh(t,s);On(n,r)||(i.uniform1iv(this.addr,r),kn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Oh(Up):o=kp;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function Rv(i,e,t){let n=this.cache,s=e.length,r=Fh(t,s);On(n,r)||(i.uniform1iv(this.addr,r),kn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Fp,r[o])}function Cv(i){switch(i){case 5126:return hv;case 35664:return uv;case 35665:return fv;case 35666:return dv;case 35674:return pv;case 35675:return mv;case 35676:return gv;case 5124:case 35670:return xv;case 35667:case 35671:return yv;case 35668:case 35672:return _v;case 35669:case 35673:return vv;case 5125:return Mv;case 36294:return Sv;case 36295:return bv;case 36296:return wv;case 35678:case 36198:case 36298:case 36306:case 35682:return Ev;case 35679:case 36299:case 36307:return Tv;case 35680:case 36300:case 36308:case 36293:return Av;case 36289:case 36303:case 36311:case 36292:return Rv}}var Rf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=cv(t.type)}},Cf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Cv(t.type)}},If=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Ef=/(\w+)(\])?(\[|\.)?/g;function xp(i,e){i.seq.push(e),i.map[e.id]=e}function Iv(i,e,t){let n=i.name,s=n.length;for(Ef.lastIndex=0;;){let r=Ef.exec(n),o=Ef.lastIndex,a=r[1],l=r[2]==="]",h=r[3];if(l&&(a=a|0),h===void 0||h==="["&&o+2===s){xp(t,h===void 0?new Rf(a,i,e):new Cf(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new If(a),xp(t,u)),t=u}}}var zo=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);Iv(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function yp(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Pv=37297,Lv=0;function Dv(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var _p=new It;function Nv(i){Xt._getMatrix(_p,Xt.workingColorSpace,i);let e=`mat3( ${_p.elements.map(t=>t.toFixed(4))} )`;switch(Xt.getTransfer(i)){case ba:return[e,"LinearTransferOETF"];case jt:return[e,"sRGBTransferOETF"];default:return bt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function vp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Dv(i.getShaderSource(e),a)}else return r}function Uv(i,e){let t=Nv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Fv={[Yu]:"Linear",[Zu]:"Reinhard",[$u]:"Cineon",[Ju]:"ACESFilmic",[Ku]:"AgX",[Wa]:"Neutral",[ju]:"Custom"};function Ov(i,e){let t=Fv[e];return t===void 0?(bt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ph=new J;function kv(){Xt.getLuminanceCoefficients(Ph);let i=Ph.x.toFixed(4),e=Ph.y.toFixed(4),t=Ph.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function zv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(tl).join(`
`)}function Bv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Hv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function tl(i){return i!==""}function Mp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Sp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Gv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Pf(i){return i.replace(Gv,Vv)}function Vv(i,e){let t=Bt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Pf(t)}var Wv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bp(i){return i.replace(Wv,Xv)}function Xv(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function wp(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var qv={[Ur]:"SHADOWMAP_TYPE_PCF",[Fo]:"SHADOWMAP_TYPE_VSM"};function Yv(i){return qv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Zv={[sr]:"ENVMAP_MODE_REFRACTION"};function $v(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Zv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Jv={[qu]:"ENVMAP_BLENDING_MULTIPLY",[F0]:"ENVMAP_BLENDING_MIX",[O0]:"ENVMAP_BLENDING_ADD"};function jv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Jv[i.combine]||"ENVMAP_BLENDING_NONE"}function Kv(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Yv(t),h=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=$v(t),u=jv(t),p=zv(t),y=Bv(r),m=s.createProgram(),T,v,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(T=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(tl).join(`
`),T.length>0&&(T+=`
`),v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(tl).join(`
`),v.length>0&&(v+=`
`)):(T=[wp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(tl).join(`
`),v=[wp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==as?"#define TONE_MAPPING":"",t.toneMapping!==as?Bt.tonemapping_pars_fragment:"",t.toneMapping!==as?Ov("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Bt.colorspace_pars_fragment,Uv("linearToOutputTexel",t.outputColorSpace),kv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(tl).join(`
`)),o=Pf(o),o=Mp(o,t),o=Sp(o,t),a=Pf(a),a=Mp(a,t),a=Sp(a,t),o=bp(o),a=bp(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,T=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+T,v=["#define varying in",t.glslVersion===uf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===uf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let E=_+T+o,R=_+v+a,C=yp(s,s.VERTEX_SHADER,E),O=yp(s,s.FRAGMENT_SHADER,R);s.attachShader(m,C),s.attachShader(m,O),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function S(N){if(i.debug.checkShaderErrors){let V=s.getProgramInfoLog(m)||"",U=s.getShaderInfoLog(C)||"",F=s.getShaderInfoLog(O)||"",H=V.trim(),W=U.trim(),Z=F.trim(),X=!0,te=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,C,O);else{let Q=vp(s,C,"vertex"),ne=vp(s,O,"fragment");_t("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+H+`
`+Q+`
`+ne)}else H!==""?bt("WebGLProgram: Program Info Log:",H):(W===""||Z==="")&&(te=!1);te&&(N.diagnostics={runnable:X,programLog:H,vertexShader:{log:W,prefix:T},fragmentShader:{log:Z,prefix:v}})}s.deleteShader(C),s.deleteShader(O),d=new zo(s,m),b=Hv(s,m)}let d;this.getUniforms=function(){return d===void 0&&S(this),d};let b;this.getAttributes=function(){return b===void 0&&S(this),b};let G=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return G===!1&&(G=s.getProgramParameter(m,Pv)),G},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Lv++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=C,this.fragmentShader=O,this}var Qv=0,Lf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Df(e),t.set(e,n)),n}},Df=class{constructor(e){this.id=Qv++,this.code=e,this.usedTimes=0}};function e2(i){return i===rr||i===ja||i===Ka}function t2(i,e,t,n,s,r){let o=new wo,a=new Lf,l=new Set,h=[],f=new Map,u=n.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(d){return l.add(d),d===0?"uv":`uv${d}`}function m(d,b,G,N,V,U){let F=N.fog,H=V.geometry,W=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?N.environment:null,Z=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,X=e.get(d.envMap||W,Z),te=p[d.type],Q=n.precision;d.precision!==null&&(Q=n.getMaxPrecision(d.precision),Q!==d.precision&&bt("WebGLProgram.getParameters:",d.precision,"not supported, using",Q,"instead."));let ne=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,we=ne!==void 0?ne.length:0,Fe=0;H.morphAttributes.position!==void 0&&(Fe=1),H.morphAttributes.normal!==void 0&&(Fe=2),H.morphAttributes.color!==void 0&&(Fe=3);let ce,A,g,ae;if(te){let Ne=hs[te];ce=Ne.vertexShader,A=Ne.fragmentShader}else{ce=d.vertexShader,A=d.fragmentShader;let Ne=a.getVertexShaderStage(d),Pe=a.getFragmentShaderStage(d);a.update(d,Ne,Pe),g=Ne.id,ae=Pe.id}let rt=i.getRenderTarget(),Ie=i.state.buffers.depth.getReversed(),tt=V.isInstancedMesh===!0,Ht=V.isBatchedMesh===!0,ut=!!d.map,Et=!!d.matcap,Rt=!!X,xe=Rt&&X.isPMREMTexture===!0,De=!!d.aoMap,Ee=!!d.lightMap,qe=!!d.bumpMap&&d.wireframe===!1,Oe=!!d.normalMap,Ge=!!d.displacementMap,je=!!d.emissiveMap,nt=!!d.metalnessMap,gt=!!d.roughnessMap,Lt=d.anisotropy>0,j=d.clearcoat>0,Mn=d.diffuseRoughness>0,Ut=d.dispersion>0,Tt=d.retroreflectivity>0,Re=d.iridescence>0,Gt=d.sheen>0,xt=d.transmission>0,vt=Lt&&!!d.anisotropyMap,z=j&&!!d.clearcoatMap,M=j&&!!d.clearcoatNormalMap,K=j&&!!d.clearcoatRoughnessMap,ge=Mn&&!!d.diffuseRoughnessMap,pe=Re&&!!d.iridescenceMap,ke=Re&&!!d.iridescenceThicknessMap,Be=Gt&&!!d.sheenColorMap,fe=Gt&&!!d.sheenRoughnessMap,de=!!d.specularMap,ze=!!d.specularColorMap,et=!!d.specularIntensityMap,q=xt&&!!d.transmissionMap,ue=xt&&!!d.thicknessMap,Se=!!d.gradientMap,Te=!!d.alphaMap,He=d.alphaTest>0,Ve=!!d.alphaHash,yt=!!d.extensions,ye=as;d.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(ye=i.toneMapping);let Dt=xe?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,ot={shaderID:te,shaderType:d.type,shaderName:d.name,vertexShader:ce,fragmentShader:A,defines:d.defines,customVertexShaderID:g,customFragmentShaderID:ae,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:Q,batching:Ht,batchingColor:Ht&&V._colorsTexture!==null,instancing:tt,instancingColor:tt&&V.instanceColor!==null,instancingMorph:tt&&V.morphTexture!==null,outputColorSpace:rt===null?i.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:Xt.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:ut,matcap:Et,envMap:Rt,envMapMode:Rt&&X.mapping,envMapPMREM:xe,envMapMaxLod:xe?Dt.length-1:null,envMapSize:xe?Dt[0].width:null,aoMap:De,lightMap:Ee,bumpMap:qe,normalMap:Oe,displacementMap:Ge,emissiveMap:je,normalMapObjectSpace:Oe&&d.normalMapType===B0,normalMapTangentSpace:Oe&&d.normalMapType===Rh,packedNormalMap:Oe&&d.normalMapType===Rh&&e2(d.normalMap.format),metalnessMap:nt,roughnessMap:gt,anisotropy:Lt,anisotropyMap:vt,clearcoat:j,clearcoatMap:z,clearcoatNormalMap:M,clearcoatRoughnessMap:K,diffuseRoughness:Mn,diffuseRoughnessMap:ge,dispersion:Ut,retroreflection:Tt,iridescence:Re,iridescenceMap:pe,iridescenceThicknessMap:ke,sheen:Gt,sheenColorMap:Be,sheenRoughnessMap:fe,specularMap:de,specularColorMap:ze,specularIntensityMap:et,transmission:xt,transmissionMap:q,thicknessMap:ue,gradientMap:Se,opaque:d.transparent===!1&&d.blending===Oo&&d.alphaToCoverage===!1,alphaMap:Te,alphaTest:He,alphaHash:Ve,combine:d.combine,mapUv:ut&&y(d.map.channel),aoMapUv:De&&y(d.aoMap.channel),lightMapUv:Ee&&y(d.lightMap.channel),bumpMapUv:qe&&y(d.bumpMap.channel),normalMapUv:Oe&&y(d.normalMap.channel),displacementMapUv:Ge&&y(d.displacementMap.channel),emissiveMapUv:je&&y(d.emissiveMap.channel),metalnessMapUv:nt&&y(d.metalnessMap.channel),roughnessMapUv:gt&&y(d.roughnessMap.channel),anisotropyMapUv:vt&&y(d.anisotropyMap.channel),clearcoatMapUv:z&&y(d.clearcoatMap.channel),clearcoatNormalMapUv:M&&y(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&y(d.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ge&&y(d.diffuseRoughnessMap.channel),iridescenceMapUv:pe&&y(d.iridescenceMap.channel),iridescenceThicknessMapUv:ke&&y(d.iridescenceThicknessMap.channel),sheenColorMapUv:Be&&y(d.sheenColorMap.channel),sheenRoughnessMapUv:fe&&y(d.sheenRoughnessMap.channel),specularMapUv:de&&y(d.specularMap.channel),specularColorMapUv:ze&&y(d.specularColorMap.channel),specularIntensityMapUv:et&&y(d.specularIntensityMap.channel),transmissionMapUv:q&&y(d.transmissionMap.channel),thicknessMapUv:ue&&y(d.thicknessMap.channel),alphaMapUv:Te&&y(d.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(Oe||Lt),vertexNormals:!!H.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!H.attributes.uv&&(ut||Te),fog:!!F,useFog:d.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||H.attributes.normal===void 0&&Oe===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Ie,skinning:V.isSkinnedMesh===!0,hasPositionAttribute:H.attributes.position!==void 0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:we,morphTextureStride:Fe,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(Ne=>Ne.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:d.dithering,shadowMapEnabled:i.shadowMap.enabled&&G.length>0,shadowMapType:i.shadowMap.type,toneMapping:ye,decodeVideoTexture:ut&&d.map.isVideoTexture===!0&&Xt.getTransfer(d.map.colorSpace)===jt,decodeVideoTextureEmissive:je&&d.emissiveMap.isVideoTexture===!0&&Xt.getTransfer(d.emissiveMap.colorSpace)===jt,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===Kt,flipSided:d.side===Fn,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:yt&&d.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(yt&&d.extensions.multiDraw===!0||Ht)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return ot.vertexUv1s=l.has(1),ot.vertexUv2s=l.has(2),ot.vertexUv3s=l.has(3),l.clear(),ot}function T(d){let b=[];if(d.shaderID?b.push(d.shaderID):(b.push(d.customVertexShaderID),b.push(d.customFragmentShaderID)),d.defines!==void 0)for(let G in d.defines)b.push(G),b.push(d.defines[G]);return d.isRawShaderMaterial===!1&&(v(b,d),_(b,d)),b.push(d.customProgramCacheKey),b.join()}function v(d,b){d.push(b.precision),d.push(b.outputColorSpace),d.push(b.envMapMode),d.push(b.envMapPMREM),d.push(b.envMapMaxLod),d.push(b.envMapSize),d.push(b.mapUv),d.push(b.alphaMapUv),d.push(b.lightMapUv),d.push(b.aoMapUv),d.push(b.bumpMapUv),d.push(b.normalMapUv),d.push(b.displacementMapUv),d.push(b.emissiveMapUv),d.push(b.metalnessMapUv),d.push(b.roughnessMapUv),d.push(b.anisotropyMapUv),d.push(b.clearcoatMapUv),d.push(b.clearcoatNormalMapUv),d.push(b.clearcoatRoughnessMapUv),d.push(b.diffuseRoughnessMapUv),d.push(b.iridescenceMapUv),d.push(b.iridescenceThicknessMapUv),d.push(b.sheenColorMapUv),d.push(b.sheenRoughnessMapUv),d.push(b.specularMapUv),d.push(b.specularColorMapUv),d.push(b.specularIntensityMapUv),d.push(b.transmissionMapUv),d.push(b.thicknessMapUv),d.push(b.combine),d.push(b.fogExp2),d.push(b.sizeAttenuation),d.push(b.morphTargetsCount),d.push(b.numSunLights),d.push(b.numDirLights),d.push(b.numPointLights),d.push(b.numSpotLights),d.push(b.numSpotLightMaps),d.push(b.numHemiLights),d.push(b.numRectAreaLights),d.push(b.numSunLightShadows),d.push(b.numDirLightShadows),d.push(b.numPointLightShadows),d.push(b.numSpotLightShadows),d.push(b.numSpotLightShadowsWithMaps),d.push(b.numLightProbeGrids),d.push(b.shadowMapType),d.push(b.toneMapping),d.push(b.numClippingPlanes),d.push(b.numClipIntersection),d.push(b.depthPacking)}function _(d,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),d.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),d.push(o.mask)}function E(d){let b=p[d.type],G;if(b){let N=hs[b];G=rp.clone(N.uniforms)}else G=d.uniforms;return G}function R(d,b){let G=f.get(b);return G!==void 0?++G.usedTimes:(G=new Kv(i,b,d,s),h.push(G),f.set(b,G)),G}function C(d){if(--d.usedTimes===0){let b=h.indexOf(d);h[b]=h[h.length-1],h.pop(),f.delete(d.cacheKey),d.destroy()}}function O(d){a.remove(d)}function S(){a.dispose()}return{getParameters:m,getProgramCacheKey:T,getUniforms:E,acquireProgram:R,releaseProgram:C,releaseShaderCache:O,programs:h,dispose:S}}function n2(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function i2(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Ep(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Tp(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(p){let y=0;return p.isInstancedMesh&&(y+=2),p.isSkinnedMesh&&(y+=1),y}function a(p,y,m,T,v,_){let E=i[e];return E===void 0?(E={id:p.id,object:p,geometry:y,material:m,materialVariant:o(p),groupOrder:T,renderOrder:p.renderOrder,z:v,group:_},i[e]=E):(E.id=p.id,E.object=p,E.geometry=y,E.material=m,E.materialVariant=o(p),E.groupOrder=T,E.renderOrder=p.renderOrder,E.z=v,E.group=_),e++,E}function l(p,y,m,T,v,_,E){E.reversedDepth===!0&&(v=-v);let R=a(p,y,m,T,v,_);m.transmission>0?n.push(R):m.transparent===!0?s.push(R):t.push(R)}function h(p,y,m,T,v,_){let E=a(p,y,m,T,v,_);m.transmission>0?n.unshift(E):m.transparent===!0?s.unshift(E):t.unshift(E)}function f(p,y){t.length>1&&t.sort(p||i2),n.length>1&&n.sort(y||Ep),s.length>1&&s.sort(y||Ep)}function u(){for(let p=e,y=i.length;p<y;p++){let m=i[p];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:h,finish:u,sort:f}}function s2(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Tp,i.set(n,[o])):s>=r.length?(o=new Tp,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function r2(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new J,color:new st};break;case"SpotLight":t={position:new J,direction:new J,color:new st,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new J,color:new st,distance:0,decay:0};break;case"HemisphereLight":t={direction:new J,skyColor:new st,groundColor:new st};break;case"RectAreaLight":t={color:new st,position:new J,halfWidth:new J,halfHeight:new J};break}return i[e.id]=t,t}}}function o2(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var a2=0;function l2(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function c2(i){let e=new r2,t=o2(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new J,r=new Zt,o=new Zt;function a(h){let f=0,u=0,p=0,y=0,m=0,T=0,v=0,_=0,E=0,R=0,C=0,O=0,S=0,d=0,b=0,G=0;h.sort(l2);for(let V=0,U=h.length;V<U;V++){let F=h[V],H=F.color,W=F.intensity,Z=F.distance,X=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===rr?X=F.shadow.map.texture:X=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)f+=H.r*W,u+=H.g*W,p+=H.b*W;else if(F.isSunLight){let te=e.get(F);if(te.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let Q=F.shadow,ne=t.get(F);ne.shadowIntensity=Q.intensity,ne.shadowBias=Q.bias,ne.shadowNormalBias=Q.normalBias,ne.shadowRadius=Q.radius,ne.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()),n.sunShadow[m]=ne,n.sunShadowMap[m]=X;let we=Q.getViewportCount();for(let Fe=0;Fe<we;Fe++)n.sunShadowMatrix[T+Fe]=Q.getMatrix(Fe),n.sunShadowCascade[T+Fe]=Q._cascadeData[Fe];T+=we,m++}n.sun[y]=te,y++}else if(F.isDirectionalLight){let te=e.get(F);if(te.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let Q=F.shadow,ne=t.get(F);ne.shadowIntensity=Q.intensity,ne.shadowBias=Q.bias,ne.shadowNormalBias=Q.normalBias,ne.shadowRadius=Q.radius,ne.shadowMapSize=Q.mapSize,n.directionalShadow[v]=ne,n.directionalShadowMap[v]=X,n.directionalShadowMatrix[v]=F.shadow.matrix,O++}n.directional[v]=te,v++}else if(F.isSpotLight){let te=e.get(F);te.position.setFromMatrixPosition(F.matrixWorld),te.color.copy(H).multiplyScalar(W),te.distance=Z,te.coneCos=Math.cos(F.angle),te.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),te.decay=F.decay,n.spot[E]=te;let Q=F.shadow;if(F.map&&(n.spotLightMap[b]=F.map,b++,Q.updateMatrices(F),F.castShadow&&G++),n.spotLightMatrix[E]=Q.matrix,F.castShadow){let ne=t.get(F);ne.shadowIntensity=Q.intensity,ne.shadowBias=Q.bias,ne.shadowNormalBias=Q.normalBias,ne.shadowRadius=Q.radius,ne.shadowMapSize=Q.mapSize,n.spotShadow[E]=ne,n.spotShadowMap[E]=X,d++}E++}else if(F.isRectAreaLight){let te=e.get(F);te.color.copy(H).multiplyScalar(W),te.halfWidth.set(F.width*.5,0,0),te.halfHeight.set(0,F.height*.5,0),n.rectArea[R]=te,R++}else if(F.isPointLight){let te=e.get(F);if(te.color.copy(F.color).multiplyScalar(F.intensity),te.distance=F.distance,te.decay=F.decay,F.castShadow){let Q=F.shadow,ne=t.get(F);ne.shadowIntensity=Q.intensity,ne.shadowBias=Q.bias,ne.shadowNormalBias=Q.normalBias,ne.shadowRadius=Q.radius,ne.shadowMapSize=Q.mapSize,ne.shadowCameraNear=Q.camera.near,ne.shadowCameraFar=Q.camera.far,n.pointShadow[_]=ne,n.pointShadowMap[_]=X,n.pointShadowMatrix[_]=F.shadow.matrix,S++}n.point[_]=te,_++}else if(F.isHemisphereLight){let te=e.get(F);te.skyColor.copy(F.color).multiplyScalar(W),te.groundColor.copy(F.groundColor).multiplyScalar(W),n.hemi[C]=te,C++}}R>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ze.LTC_FLOAT_1,n.rectAreaLTC2=Ze.LTC_FLOAT_2):(n.rectAreaLTC1=Ze.LTC_HALF_1,n.rectAreaLTC2=Ze.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=u,n.ambient[2]=p;let N=n.hash;(N.sunLength!==y||N.directionalLength!==v||N.pointLength!==_||N.spotLength!==E||N.rectAreaLength!==R||N.hemiLength!==C||N.numSunShadows!==m||N.numDirectionalShadows!==O||N.numPointShadows!==S||N.numSpotShadows!==d||N.numSpotMaps!==b)&&(n.sun.length=y,n.directional.length=v,n.spot.length=E,n.rectArea.length=R,n.point.length=_,n.hemi.length=C,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=T,n.sunShadowCascade.length=T,n.directionalShadow.length=O,n.directionalShadowMap.length=O,n.directionalShadowMatrix.length=O,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=d,n.spotShadowMap.length=d,n.spotLightMatrix.length=d+b-G,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=G,N.sunLength=y,N.directionalLength=v,N.pointLength=_,N.spotLength=E,N.rectAreaLength=R,N.hemiLength=C,N.numSunShadows=m,N.numDirectionalShadows=O,N.numPointShadows=S,N.numSpotShadows=d,N.numSpotMaps=b,n.version=a2++)}function l(h,f){let u=0,p=0,y=0,m=0,T=0,v=0,_=f.matrixWorldInverse;for(let E=0,R=h.length;E<R;E++){let C=h[E];if(C.isSunLight){let O=n.sun[u];O.direction.setFromMatrixPosition(C.matrixWorld),O.direction.transformDirection(_),u++}else if(C.isDirectionalLight){let O=n.directional[p];O.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),O.direction.sub(s),O.direction.transformDirection(_),p++}else if(C.isSpotLight){let O=n.spot[m];O.position.setFromMatrixPosition(C.matrixWorld),O.position.applyMatrix4(_),O.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),O.direction.sub(s),O.direction.transformDirection(_),m++}else if(C.isRectAreaLight){let O=n.rectArea[T];O.position.setFromMatrixPosition(C.matrixWorld),O.position.applyMatrix4(_),o.identity(),r.copy(C.matrixWorld),r.premultiply(_),o.extractRotation(r),O.halfWidth.set(C.width*.5,0,0),O.halfHeight.set(0,C.height*.5,0),O.halfWidth.applyMatrix4(o),O.halfHeight.applyMatrix4(o),T++}else if(C.isPointLight){let O=n.point[y];O.position.setFromMatrixPosition(C.matrixWorld),O.position.applyMatrix4(_),y++}else if(C.isHemisphereLight){let O=n.hemi[v];O.direction.setFromMatrixPosition(C.matrixWorld),O.direction.transformDirection(_),v++}}}return{setup:a,setupView:l,state:n}}function Ap(i){let e=new c2(i),t=[],n=[],s=[];function r(u){f.camera=u,t.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):t.push(u)}function a(u){n.push(u)}function l(){e.setup(t),s.sort((u,p)=>u.priority-p.priority||u.id-p.id)}function h(u){e.setupView(t,u)}let f={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:l,setupLightsView:h,pushLight:o,pushShadow:a}}function h2(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Ap(i),e.set(s,[a])):r>=o.length?(a=new Ap(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var u2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,f2=`uniform sampler2D shadow_pass;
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
}`,d2=[new J(1,0,0),new J(-1,0,0),new J(0,1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1)],p2=[new J(0,-1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1),new J(0,-1,0),new J(0,-1,0)],Rp=new Zt,el=new J,Tf=new J;function m2(i,e,t){let n=new js,s=new be,r=new be,o=new tn,a=new Cc,l=new Ic,h={},f=t.maxTextureSize,u={[ni]:Fn,[Fn]:ni,[Kt]:Kt},p=new Mi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new be},radius:{value:4}},vertexShader:u2,fragmentShader:f2}),y=p.clone();y.defines.HORIZONTAL_PASS=1;let m=new bn;m.setAttribute("position",new Pn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let T=new Pt(m,p),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ur;let _=this.type;this.render=function(S,d,b){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||S.length===0)return;this.type===y0&&(bt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ur);let G=i.getRenderTarget(),N=i.getActiveCubeFace(),V=i.getActiveMipmapLevel(),U=i.state;U.setBlending(Fr),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let F=_!==this.type;F&&d.traverse(function(H){H.material&&(Array.isArray(H.material)?H.material.forEach(W=>W.needsUpdate=!0):H.material.needsUpdate=!0)});for(let H=0,W=S.length;H<W;H++){let Z=S[H],X=Z.shadow;if(X===void 0){bt("WebGLShadowMap:",Z,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let te=X.getFrameExtents();s.multiply(te),r.copy(X.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/te.x),s.x=r.x*te.x,X.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/te.y),s.y=r.y*te.y,X.mapSize.y=r.y));let Q=i.state.buffers.depth.getReversed();if(X.camera._reversedDepth=Q,X.map===null||F===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===Fo){if(Z.isPointLight){bt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new ti(s.x,s.y,{format:rr,type:bi,minFilter:Qn,magFilter:Qn,generateMipmaps:!1}),X.map.texture.name=Z.name+".shadowMap",X.map.depthTexture=new Xi(s.x,s.y,ii),X.map.depthTexture.name=Z.name+".shadowMapDepth",X.map.depthTexture.format=rs,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=_n,X.map.depthTexture.magFilter=_n}else Z.isPointLight?(X.map=new nl(s.x),X.map.depthTexture=new Pa(s.x,Yi)):(X.map=new ti(s.x,s.y),X.map.depthTexture=new Xi(s.x,s.y,Yi)),X.map.depthTexture.name=Z.name+".shadowMap",X.map.depthTexture.format=rs,this.type===Ur?(X.map.depthTexture.compareFunction=Q?cf:lf,X.map.depthTexture.minFilter=Qn,X.map.depthTexture.magFilter=Qn):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=_n,X.map.depthTexture.magFilter=_n);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==s.x||X.map.height!==s.y)&&X.map.setSize(s.x,s.y);let ne=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();Z.isPointLight!==!0&&X.updateMatrices(Z,b);let we=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:b.layers;for(let Fe=0;Fe<ne;Fe++){let ce=X.getCamera(Fe);if(Z.isPointLight){let A=X.camera,g=X.matrix,ae=Z.distance||A.far;ae!==A.far&&(A.far=ae,A.updateProjectionMatrix()),el.setFromMatrixPosition(Z.matrixWorld),A.position.copy(el),Tf.copy(A.position),Tf.add(d2[Fe]),A.up.copy(p2[Fe]),A.lookAt(Tf),A.updateMatrixWorld(),g.makeTranslation(-el.x,-el.y,-el.z),Rp.multiplyMatrices(A.projectionMatrix,A.matrixWorldInverse),X._frustum.setFromProjectionMatrix(Rp,A.coordinateSystem,A.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)i.setRenderTarget(X.map,Fe),i.clear();else{Fe===0&&(i.setRenderTarget(X.map),i.clear());let A=X.getViewport(Fe);o.set(r.x*A.x,r.y*A.y,r.x*A.z,r.y*A.w),U.viewport(o)}n=X.getFrustum(Fe),C(d,b,ce,Z,we,this.type)}X.isPointLightShadow!==!0&&this.type===Fo&&E(X,b),X.needsUpdate=!1}_=this.type,v.needsUpdate=!1,i.setRenderTarget(G,N,V)};function E(S,d){let b=e.update(T);p.defines.VSM_SAMPLES!==S.blurSamples&&(p.defines.VSM_SAMPLES=S.blurSamples,y.defines.VSM_SAMPLES=S.blurSamples,p.needsUpdate=!0,y.needsUpdate=!0),S.mapPass===null?S.mapPass=new ti(s.x,s.y,{format:rr,type:bi}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),p.uniforms.shadow_pass.value=S.map.depthTexture,p.uniforms.resolution.value.set(S.map.width,S.map.height),p.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(d,null,b,p,T,null),y.uniforms.shadow_pass.value=S.mapPass.texture,y.uniforms.resolution.value.set(S.map.width,S.map.height),y.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(d,null,b,y,T,null)}function R(S,d,b,G){let N=null,V=b.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(V!==void 0)N=V;else if(N=b.isPointLight===!0?l:a,i.localClippingEnabled&&d.clipShadows===!0&&Array.isArray(d.clippingPlanes)&&d.clippingPlanes.length!==0||d.displacementMap&&d.displacementScale!==0||d.alphaMap&&d.alphaTest>0||d.map&&d.alphaTest>0||d.alphaToCoverage===!0){let U=N.uuid,F=d.uuid,H=h[U];H===void 0&&(H={},h[U]=H);let W=H[F];W===void 0&&(W=N.clone(),H[F]=W,d.addEventListener("dispose",O)),N=W}if(N.visible=d.visible,N.wireframe=d.wireframe,G===Fo?N.side=d.shadowSide!==null?d.shadowSide:d.side:N.side=d.shadowSide!==null?d.shadowSide:u[d.side],N.alphaMap=d.alphaMap,N.alphaTest=d.alphaToCoverage===!0?.5:d.alphaTest,N.map=d.map,N.clipShadows=d.clipShadows,N.clippingPlanes=d.clippingPlanes,N.clipIntersection=d.clipIntersection,N.displacementMap=d.displacementMap,N.displacementScale=d.displacementScale,N.displacementBias=d.displacementBias,N.wireframeLinewidth=d.wireframeLinewidth,N.linewidth=d.linewidth,b.isPointLight===!0&&N.isMeshDistanceMaterial===!0){let U=i.properties.get(N);U.light=b}return N}function C(S,d,b,G,N,V){if(S.visible===!1)return;if(S.layers.test(N)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&V===Fo)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,S.matrixWorld);let H=e.update(S),W=S.material;if(Array.isArray(W)){let Z=H.groups;for(let X=0,te=Z.length;X<te;X++){let Q=Z[X],ne=W[Q.materialIndex];if(ne&&ne.visible){let we=R(S,ne,G,V);S.onBeforeShadow(i,S,d,b,H,we,Q),i.renderBufferDirect(b,null,H,we,S,Q),S.onAfterShadow(i,S,d,b,H,we,Q)}}}else if(W.visible){let Z=R(S,W,G,V);S.onBeforeShadow(i,S,d,b,H,Z,null),i.renderBufferDirect(b,null,H,Z,S,null),S.onAfterShadow(i,S,d,b,H,Z,null)}}let F=S.children;for(let H=0,W=F.length;H<W;H++)C(F[H],d,b,G,N,V)}function O(S){S.target.removeEventListener("dispose",O);for(let b in h){let G=h[b],N=S.target.uuid;N in G&&(G[N].dispose(),delete G[N])}}}function g2(i,e){function t(){let q=!1,ue=new tn,Se=null,Te=new tn(0,0,0,0);return{setMask:function(He){Se!==He&&!q&&(i.colorMask(He,He,He,He),Se=He)},setLocked:function(He){q=He},setClear:function(He,Ve,yt,ye,Dt){Dt===!0&&(He*=ye,Ve*=ye,yt*=ye),ue.set(He,Ve,yt,ye),Te.equals(ue)===!1&&(i.clearColor(He,Ve,yt,ye),Te.copy(ue))},reset:function(){q=!1,Se=null,Te.set(-1,0,0,0)}}}function n(){let q=!1,ue=!1,Se=null,Te=null,He=null;return{setReversed:function(Ve){if(ue!==Ve){let yt=e.get("EXT_clip_control");Ve?yt.clipControlEXT(yt.LOWER_LEFT_EXT,yt.ZERO_TO_ONE_EXT):yt.clipControlEXT(yt.LOWER_LEFT_EXT,yt.NEGATIVE_ONE_TO_ONE_EXT),ue=Ve;let ye=He;He=null,this.setClear(ye)}},getReversed:function(){return ue},setTest:function(Ve){Ve?Ie(i.DEPTH_TEST):tt(i.DEPTH_TEST)},setMask:function(Ve){Se!==Ve&&!q&&(i.depthMask(Ve),Se=Ve)},setFunc:function(Ve){if(ue&&(Ve=j0[Ve]),Te!==Ve){switch(Ve){case lc:i.depthFunc(i.NEVER);break;case cc:i.depthFunc(i.ALWAYS);break;case hc:i.depthFunc(i.LESS);break;case yo:i.depthFunc(i.LEQUAL);break;case uc:i.depthFunc(i.EQUAL);break;case fc:i.depthFunc(i.GEQUAL);break;case dc:i.depthFunc(i.GREATER);break;case pc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Te=Ve}},setLocked:function(Ve){q=Ve},setClear:function(Ve){He!==Ve&&(He=Ve,ue&&(Ve=1-Ve),i.clearDepth(Ve))},reset:function(){q=!1,Se=null,Te=null,He=null,ue=!1}}}function s(){let q=!1,ue=null,Se=null,Te=null,He=null,Ve=null,yt=null,ye=null,Dt=null;return{setTest:function(ot){q||(ot?Ie(i.STENCIL_TEST):tt(i.STENCIL_TEST))},setMask:function(ot){ue!==ot&&!q&&(i.stencilMask(ot),ue=ot)},setFunc:function(ot,Ne,Pe){(Se!==ot||Te!==Ne||He!==Pe)&&(i.stencilFunc(ot,Ne,Pe),Se=ot,Te=Ne,He=Pe)},setOp:function(ot,Ne,Pe){(Ve!==ot||yt!==Ne||ye!==Pe)&&(i.stencilOp(ot,Ne,Pe),Ve=ot,yt=Ne,ye=Pe)},setLocked:function(ot){q=ot},setClear:function(ot){Dt!==ot&&(i.clearStencil(ot),Dt=ot)},reset:function(){q=!1,ue=null,Se=null,Te=null,He=null,Ve=null,yt=null,ye=null,Dt=null}}}let r=new t,o=new n,a=new s,l={},h=new WeakMap,f={},u={},p={},y=new WeakMap,m=[],T=null,v=!1,_=null,E=null,R=null,C=null,O=null,S=null,d=null,b=new st(0,0,0),G=0,N=!1,V=null,U=null,F=null,H=null,W=null,Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,te=0,Q=i.getParameter(i.VERSION);Q.indexOf("WebGL")!==-1?(te=parseFloat(/^WebGL (\d)/.exec(Q)[1]),X=te>=1):Q.indexOf("OpenGL ES")!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),X=te>=2);let ne=null,we={},Fe=i.getParameter(i.SCISSOR_BOX),ce=i.getParameter(i.VIEWPORT),A=new tn().fromArray(Fe),g=new tn().fromArray(ce);function ae(q,ue,Se,Te){let He=new Uint8Array(4),Ve=i.createTexture();i.bindTexture(q,Ve),i.texParameteri(q,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(q,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let yt=0;yt<Se;yt++)q===i.TEXTURE_3D||q===i.TEXTURE_2D_ARRAY?i.texImage3D(ue,0,i.RGBA,1,1,Te,0,i.RGBA,i.UNSIGNED_BYTE,He):i.texImage2D(ue+yt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,He);return Ve}let rt={};rt[i.TEXTURE_2D]=ae(i.TEXTURE_2D,i.TEXTURE_2D,1),rt[i.TEXTURE_CUBE_MAP]=ae(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),rt[i.TEXTURE_2D_ARRAY]=ae(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),rt[i.TEXTURE_3D]=ae(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Ie(i.DEPTH_TEST),o.setFunc(yo),Oe(!1),Ge(Bu),Ie(i.CULL_FACE),Ee(Fr);function Ie(q){f[q]!==!0&&(i.enable(q),f[q]=!0)}function tt(q){f[q]!==!1&&(i.disable(q),f[q]=!1)}function Ht(q,ue){return q===i.FRAMEBUFFER?p[i.DRAW_FRAMEBUFFER]===ue&&p[i.READ_FRAMEBUFFER]===ue?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ue),p[i.DRAW_FRAMEBUFFER]=ue,p[i.READ_FRAMEBUFFER]=ue,!0):p[q]===ue?!1:(i.bindFramebuffer(q,ue),p[q]=ue,!0)}function ut(q){return q===i.FRAMEBUFFER&&(q=i.DRAW_FRAMEBUFFER),p[q]||null}function Et(q,ue){let Se=m,Te=!1;if(q){Se=y.get(ue),Se===void 0&&(Se=[],y.set(ue,Se));let He=q.textures;if(Se.length!==He.length||Se[0]!==i.COLOR_ATTACHMENT0){for(let Ve=0,yt=He.length;Ve<yt;Ve++)Se[Ve]=i.COLOR_ATTACHMENT0+Ve;Se.length=He.length,Te=!0}}else Se[0]!==i.BACK&&(Se[0]=i.BACK,Te=!0);Te&&i.drawBuffers(Se)}function Rt(q){return T!==q?(i.useProgram(q),T=q,!0):!1}let xe={[Or]:i.FUNC_ADD,[v0]:i.FUNC_SUBTRACT,[M0]:i.FUNC_REVERSE_SUBTRACT};xe[S0]=i.MIN,xe[b0]=i.MAX;let De={[w0]:i.ZERO,[Vc]:i.ONE,[E0]:i.SRC_COLOR,[Wu]:i.SRC_ALPHA,[P0]:i.SRC_ALPHA_SATURATE,[C0]:i.DST_COLOR,[A0]:i.DST_ALPHA,[T0]:i.ONE_MINUS_SRC_COLOR,[Xu]:i.ONE_MINUS_SRC_ALPHA,[I0]:i.ONE_MINUS_DST_COLOR,[R0]:i.ONE_MINUS_DST_ALPHA,[L0]:i.CONSTANT_COLOR,[D0]:i.ONE_MINUS_CONSTANT_COLOR,[N0]:i.CONSTANT_ALPHA,[U0]:i.ONE_MINUS_CONSTANT_ALPHA};function Ee(q,ue,Se,Te,He,Ve,yt,ye,Dt,ot){if(q===Fr){v===!0&&(tt(i.BLEND),v=!1);return}if(v===!1&&(Ie(i.BLEND),v=!0),q!==_0){if(q!==_||ot!==N){if((E!==Or||O!==Or)&&(i.blendEquation(i.FUNC_ADD),E=Or,O=Or),ot)switch(q){case Oo:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Hu:i.blendFunc(i.ONE,i.ONE);break;case Gu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Vu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:_t("WebGLState: Invalid blending: ",q);break}else switch(q){case Oo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Hu:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Gu:_t("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Vu:_t("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:_t("WebGLState: Invalid blending: ",q);break}R=null,C=null,S=null,d=null,b.set(0,0,0),G=0,_=q,N=ot}return}He=He||ue,Ve=Ve||Se,yt=yt||Te,(ue!==E||He!==O)&&(i.blendEquationSeparate(xe[ue],xe[He]),E=ue,O=He),(Se!==R||Te!==C||Ve!==S||yt!==d)&&(i.blendFuncSeparate(De[Se],De[Te],De[Ve],De[yt]),R=Se,C=Te,S=Ve,d=yt),(ye.equals(b)===!1||Dt!==G)&&(i.blendColor(ye.r,ye.g,ye.b,Dt),b.copy(ye),G=Dt),_=q,N=!1}function qe(q,ue){q.side===Kt?tt(i.CULL_FACE):Ie(i.CULL_FACE);let Se=q.side===Fn;ue&&(Se=!Se),Oe(Se),q.blending===Oo&&q.transparent===!1?Ee(Fr):Ee(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),o.setFunc(q.depthFunc),o.setTest(q.depthTest),o.setMask(q.depthWrite),r.setMask(q.colorWrite);let Te=q.stencilWrite;a.setTest(Te),Te&&(a.setMask(q.stencilWriteMask),a.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),a.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),nt(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?Ie(i.SAMPLE_ALPHA_TO_COVERAGE):tt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Oe(q){V!==q&&(q?i.frontFace(i.CW):i.frontFace(i.CCW),V=q)}function Ge(q){q!==g0?(Ie(i.CULL_FACE),q!==U&&(q===Bu?i.cullFace(i.BACK):q===x0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):tt(i.CULL_FACE),U=q}function je(q){q!==F&&(X&&i.lineWidth(q),F=q)}function nt(q,ue,Se){q?(Ie(i.POLYGON_OFFSET_FILL),(H!==ue||W!==Se)&&(H=ue,W=Se,o.getReversed()&&(ue=-ue,Se=-Se),i.polygonOffset(ue,Se))):tt(i.POLYGON_OFFSET_FILL)}function gt(q){q?Ie(i.SCISSOR_TEST):tt(i.SCISSOR_TEST)}function Lt(q){q===void 0&&(q=i.TEXTURE0+Z-1),ne!==q&&(i.activeTexture(q),ne=q)}function j(q,ue,Se){Se===void 0&&(ne===null?Se=i.TEXTURE0+Z-1:Se=ne);let Te=we[Se];Te===void 0&&(Te={type:void 0,texture:void 0},we[Se]=Te),(Te.type!==q||Te.texture!==ue)&&(ne!==Se&&(i.activeTexture(Se),ne=Se),i.bindTexture(q,ue||rt[q]),Te.type=q,Te.texture=ue)}function Mn(){let q=we[ne];q!==void 0&&q.type!==void 0&&(i.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function Ut(){try{i.compressedTexImage2D(...arguments)}catch(q){_t("WebGLState:",q)}}function Tt(){try{i.compressedTexImage3D(...arguments)}catch(q){_t("WebGLState:",q)}}function Re(){try{i.texSubImage2D(...arguments)}catch(q){_t("WebGLState:",q)}}function Gt(){try{i.texSubImage3D(...arguments)}catch(q){_t("WebGLState:",q)}}function xt(){try{i.compressedTexSubImage2D(...arguments)}catch(q){_t("WebGLState:",q)}}function vt(){try{i.compressedTexSubImage3D(...arguments)}catch(q){_t("WebGLState:",q)}}function z(){try{i.texStorage2D(...arguments)}catch(q){_t("WebGLState:",q)}}function M(){try{i.texStorage3D(...arguments)}catch(q){_t("WebGLState:",q)}}function K(){try{i.texImage2D(...arguments)}catch(q){_t("WebGLState:",q)}}function ge(){try{i.texImage3D(...arguments)}catch(q){_t("WebGLState:",q)}}function pe(q){return u[q]!==void 0?u[q]:i.getParameter(q)}function ke(q,ue){u[q]!==ue&&(i.pixelStorei(q,ue),u[q]=ue)}function Be(q){A.equals(q)===!1&&(i.scissor(q.x,q.y,q.z,q.w),A.copy(q))}function fe(q){g.equals(q)===!1&&(i.viewport(q.x,q.y,q.z,q.w),g.copy(q))}function de(q,ue){let Se=h.get(ue);Se===void 0&&(Se=new WeakMap,h.set(ue,Se));let Te=Se.get(q);Te===void 0&&(Te=i.getUniformBlockIndex(ue,q.name),i.uniformBlockBinding(ue,Te,Te),Se.set(q,Te))}function ze(q,ue,Se){let He=h.get(ue).get(q);l[He]!==Se&&(i.bindBufferBase(i.UNIFORM_BUFFER,He,Se),l[He]=Se)}function et(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},u={},ne=null,we={},p={},l={},y=new WeakMap,m=[],T=null,v=!1,_=null,E=null,R=null,C=null,O=null,S=null,d=null,b=new st(0,0,0),G=0,N=!1,V=null,U=null,F=null,H=null,W=null,A.set(0,0,i.canvas.width,i.canvas.height),g.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Ie,disable:tt,bindFramebuffer:Ht,getBoundFramebuffer:ut,drawBuffers:Et,useProgram:Rt,setBlending:Ee,setMaterial:qe,setFlipSided:Oe,setCullFace:Ge,setLineWidth:je,setPolygonOffset:nt,setScissorTest:gt,activeTexture:Lt,bindTexture:j,unbindTexture:Mn,compressedTexImage2D:Ut,compressedTexImage3D:Tt,texImage2D:K,texImage3D:ge,pixelStorei:ke,getParameter:pe,updateUBOMapping:de,uniformBlockBinding:ze,texStorage2D:z,texStorage3D:M,texSubImage2D:Re,texSubImage3D:Gt,compressedTexSubImage2D:xt,compressedTexSubImage3D:vt,scissor:Be,viewport:fe,reset:et}}function x2(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new be,f=new WeakMap,u=new Set,p,y=new WeakMap,m=new Set,T=new FinalizationRegistry(z=>m.delete(z)),v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(z,M){return v?new OffscreenCanvas(z,M):wa("canvas")}function E(z,M,K){let ge=1,pe=vt(z);if((pe.width>K||pe.height>K)&&(ge=K/Math.max(pe.width,pe.height)),ge<1)if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&z instanceof ImageBitmap||typeof VideoFrame<"u"&&z instanceof VideoFrame){let ke=Math.floor(ge*pe.width),Be=Math.floor(ge*pe.height);p===void 0&&(p=_(ke,Be));let fe=M?_(ke,Be):p;return fe.width=ke,fe.height=Be,fe.getContext("2d").drawImage(z,0,0,ke,Be),bt("WebGLRenderer: Texture has been resized from ("+pe.width+"x"+pe.height+") to ("+ke+"x"+Be+")."),fe}else return"data"in z&&bt("WebGLRenderer: Image in DataTexture is too big ("+pe.width+"x"+pe.height+")."),z;return z}function R(z){return z.type===ii&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:z.generateMipmaps}function C(z){i.generateMipmap(z)}function O(z){return z.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:z.isWebGL3DRenderTarget?i.TEXTURE_3D:z.isWebGLArrayRenderTarget||z.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(z,M,K,ge,pe,ke=!1){if(z!==null){if(i[z]!==void 0)return i[z];bt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let Be;ge&&(Be=e.get("EXT_texture_norm16"),Be||bt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let fe=M;if(M===i.RED&&(K===i.FLOAT&&(fe=i.R32F),K===i.HALF_FLOAT&&(fe=i.R16F),K===i.UNSIGNED_BYTE&&(fe=i.R8),K===i.UNSIGNED_SHORT&&Be&&(fe=Be.R16_EXT),K===i.SHORT&&Be&&(fe=Be.R16_SNORM_EXT)),M===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(fe=i.R8UI),K===i.UNSIGNED_SHORT&&(fe=i.R16UI),K===i.UNSIGNED_INT&&(fe=i.R32UI),K===i.BYTE&&(fe=i.R8I),K===i.SHORT&&(fe=i.R16I),K===i.INT&&(fe=i.R32I)),M===i.RG&&(K===i.FLOAT&&(fe=i.RG32F),K===i.HALF_FLOAT&&(fe=i.RG16F),K===i.UNSIGNED_BYTE&&(fe=i.RG8),K===i.UNSIGNED_SHORT&&Be&&(fe=Be.RG16_EXT),K===i.SHORT&&Be&&(fe=Be.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(K===i.UNSIGNED_BYTE&&(fe=i.RG8UI),K===i.UNSIGNED_SHORT&&(fe=i.RG16UI),K===i.UNSIGNED_INT&&(fe=i.RG32UI),K===i.BYTE&&(fe=i.RG8I),K===i.SHORT&&(fe=i.RG16I),K===i.INT&&(fe=i.RG32I)),M===i.RGB_INTEGER&&(K===i.UNSIGNED_BYTE&&(fe=i.RGB8UI),K===i.UNSIGNED_SHORT&&(fe=i.RGB16UI),K===i.UNSIGNED_INT&&(fe=i.RGB32UI),K===i.BYTE&&(fe=i.RGB8I),K===i.SHORT&&(fe=i.RGB16I),K===i.INT&&(fe=i.RGB32I)),M===i.RGBA_INTEGER&&(K===i.UNSIGNED_BYTE&&(fe=i.RGBA8UI),K===i.UNSIGNED_SHORT&&(fe=i.RGBA16UI),K===i.UNSIGNED_INT&&(fe=i.RGBA32UI),K===i.BYTE&&(fe=i.RGBA8I),K===i.SHORT&&(fe=i.RGBA16I),K===i.INT&&(fe=i.RGBA32I)),M===i.RGB&&(K===i.UNSIGNED_SHORT&&Be&&(fe=Be.RGB16_EXT),K===i.SHORT&&Be&&(fe=Be.RGB16_SNORM_EXT),K===i.UNSIGNED_INT_5_9_9_9_REV&&(fe=i.RGB9_E5),K===i.UNSIGNED_INT_10F_11F_11F_REV&&(fe=i.R11F_G11F_B10F)),M===i.RGBA){let de=ke?ba:Xt.getTransfer(pe);K===i.FLOAT&&(fe=i.RGBA32F),K===i.HALF_FLOAT&&(fe=i.RGBA16F),K===i.UNSIGNED_BYTE&&(fe=de===jt?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT&&Be&&(fe=Be.RGBA16_EXT),K===i.SHORT&&Be&&(fe=Be.RGBA16_SNORM_EXT),K===i.UNSIGNED_SHORT_4_4_4_4&&(fe=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(fe=i.RGB5_A1)}return(fe===i.R16F||fe===i.R32F||fe===i.RG16F||fe===i.RG32F||fe===i.RGBA16F||fe===i.RGBA32F)&&e.get("EXT_color_buffer_float"),fe}function d(z,M){let K;return z?M===null||M===Yi||M===zr?K=i.DEPTH24_STENCIL8:M===ii?K=i.DEPTH32F_STENCIL8:M===ko&&(K=i.DEPTH24_STENCIL8,bt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Yi||M===zr?K=i.DEPTH_COMPONENT24:M===ii?K=i.DEPTH_COMPONENT32F:M===ko&&(K=i.DEPTH_COMPONENT16),K}function b(z,M){return R(z)===!0||z.isFramebufferTexture&&z.minFilter!==_n&&z.minFilter!==Qn?Math.log2(Math.max(M.width,M.height))+1:z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?M.mipmaps.length:1}function G(z){let M=new WeakRef(z);n.get(z).__ref=M,m.add(M),T.register(z,M,M)}function N(z){let M=n.get(z).__ref;M!==void 0&&(m.delete(M),T.unregister(M))}function V(z){F(z.target)}function U(z){H(z.target)}function F(z){z.removeEventListener("dispose",V),N(z),Z(z),z.isVideoTexture&&f.delete(z),z.isHTMLTexture&&u.delete(z)}function H(z){z.removeEventListener("dispose",U),N(z),te(z)}function W(){for(let z of m){let M=z.deref();M!==void 0&&(M.isRenderTarget===!0?H(M):F(M))}m.clear(),u.clear()}function Z(z){let M=n.get(z);if(M.__webglInit===void 0)return;let K=z.source,ge=y.get(K);if(ge){let pe=ge[M.__cacheKey];pe.usedTimes--,pe.usedTimes===0&&X(z),Object.keys(ge).length===0&&y.delete(K)}n.remove(z)}function X(z){let M=n.get(z);i.deleteTexture(M.__webglTexture);let K=z.source,ge=y.get(K);delete ge[M.__cacheKey],o.memory.textures--}function te(z){let M=n.get(z);M.__depthDisposeCallback&&M.__depthDisposeCallback();let K=z.depthTexture;if(K&&K.renderTarget===z&&F(K),z.isWebGLCubeRenderTarget)for(let pe=0;pe<6;pe++){if(Array.isArray(M.__webglFramebuffer[pe]))for(let ke=0;ke<M.__webglFramebuffer[pe].length;ke++)i.deleteFramebuffer(M.__webglFramebuffer[pe][ke]);else i.deleteFramebuffer(M.__webglFramebuffer[pe]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[pe])}else{if(Array.isArray(M.__webglFramebuffer))for(let pe=0;pe<M.__webglFramebuffer.length;pe++)i.deleteFramebuffer(M.__webglFramebuffer[pe]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let pe=0;pe<M.__webglColorRenderbuffer.length;pe++)M.__webglColorRenderbuffer[pe]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[pe]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let ge=z.textures;for(let pe=0,ke=ge.length;pe<ke;pe++){let Be=n.get(ge[pe]);Be.__webglTexture&&(i.deleteTexture(Be.__webglTexture),o.memory.textures--),n.remove(ge[pe])}n.remove(z)}let Q=0;function ne(){Q=0}function we(){return Q}function Fe(z){Q=z}function ce(){let z=Q;return z>=s.maxTextures&&bt("WebGLTextures: Trying to use "+(z+1)+" texture units while this GPU supports only "+s.maxTextures),Q+=1,z}function A(z){let M=[];return M.push(z.wrapS),M.push(z.wrapT),M.push(z.wrapR||0),M.push(z.magFilter),M.push(z.minFilter),M.push(z.anisotropy),M.push(z.internalFormat),M.push(z.format),M.push(z.type),M.push(z.generateMipmaps),M.push(z.mipmapsAutoUpdate),M.push(z.premultiplyAlpha),M.push(z.flipY),M.push(z.unpackAlignment),M.push(z.colorSpace),M.join()}function g(z,M){let K=n.get(z);if(z.isVideoTexture&&Gt(z),z.isRenderTargetTexture===!1&&z.isExternalTexture!==!0&&z.version>0&&K.__version!==z.version){let ge=z.image;if(ge===null)bt("WebGLRenderer: Texture marked for update but no image data found.");else if(ge.complete===!1)bt("WebGLRenderer: Texture marked for update but image is incomplete");else{Ee(K,z,M);return}}else z.isExternalTexture&&(K.__webglTexture=z.sourceTexture?z.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+M)}function ae(z,M){let K=n.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&K.__version!==z.version){Ee(K,z,M);return}else z.isExternalTexture&&(K.__webglTexture=z.sourceTexture?z.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+M)}function rt(z,M){let K=n.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&K.__version!==z.version){Ee(K,z,M);return}t.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+M)}function Ie(z,M){let K=n.get(z);if(z.version>0&&K.__version!==z.version){qe(K,z,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+M)}let tt={[_o]:i.REPEAT,[is]:i.CLAMP_TO_EDGE,[mc]:i.MIRRORED_REPEAT},Ht={[_n]:i.NEAREST,[Wc]:i.NEAREST_MIPMAP_NEAREST,[ef]:i.NEAREST_MIPMAP_LINEAR,[Qn]:i.LINEAR,[k0]:i.LINEAR_MIPMAP_NEAREST,[kr]:i.LINEAR_MIPMAP_LINEAR},ut={[G0]:i.NEVER,[hf]:i.ALWAYS,[V0]:i.LESS,[lf]:i.LEQUAL,[W0]:i.EQUAL,[cf]:i.GEQUAL,[X0]:i.GREATER,[q0]:i.NOTEQUAL};function Et(z,M){let K=M.magFilter,ge=M.minFilter;if(M.type===ii&&M.format!==rs&&M.format!==ls&&e.has("OES_texture_float_linear")===!1&&((K!==_n||ge!==_n&&ge!==Wc)&&ss("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),K=_n,ge=ge!==_n&&ge!==Qn&&M.mipmaps.length>0?Wc:_n),i.texParameteri(z,i.TEXTURE_WRAP_S,tt[M.wrapS]),i.texParameteri(z,i.TEXTURE_WRAP_T,tt[M.wrapT]),(z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY)&&i.texParameteri(z,i.TEXTURE_WRAP_R,tt[M.wrapR]),i.texParameteri(z,i.TEXTURE_MAG_FILTER,Ht[K]),i.texParameteri(z,i.TEXTURE_MIN_FILTER,Ht[ge]),M.compareFunction&&(i.texParameteri(z,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(z,i.TEXTURE_COMPARE_FUNC,ut[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===_n||M.minFilter!==ef&&M.minFilter!==kr||M.type===ii&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let pe=e.get("EXT_texture_filter_anisotropic");i.texParameterf(z,pe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Rt(z,M){let K=!1;z.__webglInit===void 0&&(z.__webglInit=!0,M.addEventListener("dispose",V),G(M));let ge=M.source,pe=y.get(ge);pe===void 0&&(pe={},y.set(ge,pe));let ke=A(M);if(ke!==z.__cacheKey){pe[ke]===void 0&&(pe[ke]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,K=!0),pe[ke].usedTimes++;let Be=pe[z.__cacheKey];Be!==void 0&&(pe[z.__cacheKey].usedTimes--,Be.usedTimes===0&&X(M)),z.__cacheKey=ke,z.__webglTexture=pe[ke].texture}return K}function xe(z,M,K){return Math.floor(Math.floor(z/K)/M)}function De(z,M,K,ge){let ke=z.updateRanges;if(ke.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,K,ge,M.data);else{ke.sort((et,q)=>et.start-q.start);let Be=0;for(let et=1;et<ke.length;et++){let q=ke[Be],ue=ke[et],Se=q.start+q.count,Te=xe(ue.start,M.width,4),He=xe(q.start,M.width,4);ue.start<=Se+1&&Te===He&&xe(ue.start+ue.count-1,M.width,4)===Te?q.count=Math.max(q.count,ue.start+ue.count-q.start):(++Be,ke[Be]=ue)}ke.length=Be+1;let fe=t.getParameter(i.UNPACK_ROW_LENGTH),de=t.getParameter(i.UNPACK_SKIP_PIXELS),ze=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let et=0,q=ke.length;et<q;et++){let ue=ke[et],Se=Math.floor(ue.start/4),Te=Math.ceil(ue.count/4),He=Se%M.width,Ve=Math.floor(Se/M.width),yt=Te,ye=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,He),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ve),t.texSubImage2D(i.TEXTURE_2D,0,He,Ve,yt,ye,K,ge,M.data)}z.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,fe),t.pixelStorei(i.UNPACK_SKIP_PIXELS,de),t.pixelStorei(i.UNPACK_SKIP_ROWS,ze)}}function Ee(z,M,K){let ge=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(ge=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(ge=i.TEXTURE_3D);let pe=Rt(z,M),ke=M.source;t.bindTexture(ge,z.__webglTexture,i.TEXTURE0+K);let Be=n.get(ke);if(ke.version!==Be.__version||pe===!0){if(t.activeTexture(i.TEXTURE0+K),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let ye=Xt.getPrimaries(Xt.workingColorSpace),Dt=M.colorSpace===Ps?null:Xt.getPrimaries(M.colorSpace),ot=M.colorSpace===Ps||ye===Dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ot)}t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let de=E(M.image,!1,s.maxTextureSize);de=xt(M,de);let ze=r.convert(M.format,M.colorSpace),et=r.convert(M.type),q=S(M.internalFormat,ze,et,M.normalized,M.colorSpace,M.isVideoTexture);Et(ge,M);let ue,Se=M.mipmaps,Te=M.isVideoTexture!==!0,He=Be.__version===void 0||pe===!0,Ve=ke.dataReady,yt=b(M,de);if(M.isDepthTexture)q=d(M.format===ls,M.type),He&&(Te?t.texStorage2D(i.TEXTURE_2D,1,q,de.width,de.height):t.texImage2D(i.TEXTURE_2D,0,q,de.width,de.height,0,ze,et,null));else if(M.isDataTexture)if(Se.length>0){Te&&He&&t.texStorage2D(i.TEXTURE_2D,yt,q,Se[0].width,Se[0].height);for(let ye=0,Dt=Se.length;ye<Dt;ye++)ue=Se[ye],Te?Ve&&t.texSubImage2D(i.TEXTURE_2D,ye,0,0,ue.width,ue.height,ze,et,ue.data):t.texImage2D(i.TEXTURE_2D,ye,q,ue.width,ue.height,0,ze,et,ue.data);M.generateMipmaps=!1}else Te?(He&&t.texStorage2D(i.TEXTURE_2D,yt,q,de.width,de.height),Ve&&De(M,de,ze,et)):t.texImage2D(i.TEXTURE_2D,0,q,de.width,de.height,0,ze,et,de.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Te&&He&&t.texStorage3D(i.TEXTURE_2D_ARRAY,yt,q,Se[0].width,Se[0].height,de.depth);for(let ye=0,Dt=Se.length;ye<Dt;ye++)if(ue=Se[ye],M.format!==Zi)if(ze!==null)if(Te){if(Ve)if(M.layerUpdates.size>0){let ot=_f(ue.width,ue.height,M.format,M.type);for(let Ne of M.layerUpdates){let Pe=ue.data.subarray(Ne*ot/ue.data.BYTES_PER_ELEMENT,(Ne+1)*ot/ue.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ye,0,0,Ne,ue.width,ue.height,1,ze,Pe)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ye,0,0,0,ue.width,ue.height,de.depth,ze,ue.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ye,q,ue.width,ue.height,de.depth,0,ue.data,0,0);else bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Te?Ve&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ye,0,0,0,ue.width,ue.height,de.depth,ze,et,ue.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ye,q,ue.width,ue.height,de.depth,0,ze,et,ue.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{Te&&He&&t.texStorage2D(i.TEXTURE_2D,yt,q,Se[0].width,Se[0].height);for(let ye=0,Dt=Se.length;ye<Dt;ye++)ue=Se[ye],M.format!==Zi?ze!==null?Te?Ve&&t.compressedTexSubImage2D(i.TEXTURE_2D,ye,0,0,ue.width,ue.height,ze,ue.data):t.compressedTexImage2D(i.TEXTURE_2D,ye,q,ue.width,ue.height,0,ue.data):bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Te?Ve&&t.texSubImage2D(i.TEXTURE_2D,ye,0,0,ue.width,ue.height,ze,et,ue.data):t.texImage2D(i.TEXTURE_2D,ye,q,ue.width,ue.height,0,ze,et,ue.data)}else if(M.isDataArrayTexture)if(Te){if(He&&t.texStorage3D(i.TEXTURE_2D_ARRAY,yt,q,de.width,de.height,de.depth),Ve)if(M.layerUpdates.size>0){let ye=_f(de.width,de.height,M.format,M.type);for(let Dt of M.layerUpdates){let ot=de.data.subarray(Dt*ye/de.data.BYTES_PER_ELEMENT,(Dt+1)*ye/de.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Dt,de.width,de.height,1,ze,et,ot)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,de.width,de.height,de.depth,ze,et,de.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,q,de.width,de.height,de.depth,0,ze,et,de.data);else if(M.isData3DTexture)Te?(He&&t.texStorage3D(i.TEXTURE_3D,yt,q,de.width,de.height,de.depth),Ve&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,de.width,de.height,de.depth,ze,et,de.data)):t.texImage3D(i.TEXTURE_3D,0,q,de.width,de.height,de.depth,0,ze,et,de.data);else if(M.isFramebufferTexture){if(He)if(Te)t.texStorage2D(i.TEXTURE_2D,yt,q,de.width,de.height);else{let ye=de.width,Dt=de.height;for(let ot=0;ot<yt;ot++)t.texImage2D(i.TEXTURE_2D,ot,q,ye,Dt,0,ze,et,null),ye>>=1,Dt>>=1}}else if(M.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ye=i.canvas;if(ye.getAttribute("content")!=="drawable"&&ye.setAttribute("content","drawable"),de.hasAttribute("drawable")||de.setAttribute("drawable",""),de.parentNode!==ye){ye.appendChild(de),u.add(M),ye.onpaint=Pe=>{let Sn=Pe.changedElements;for(let ui of u)Sn.includes(ui.image)&&(ui.needsUpdate=!0)},ye.requestPaint();return}let Dt;try{Dt=ye.getElementImageDefaultSize(de)}catch(Pe){if(Pe.name!=="InvalidStateError")throw Pe;ye.requestPaint();return}let ot=Math.ceil(Dt.width),Ne=Math.ceil(Dt.height);if(ot===0||Ne===0)return;(He||z.__width!==ot||z.__height!==Ne)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,ot,Ne,0,i.RGBA,i.UNSIGNED_BYTE,null),z.__width=ot,z.__height=Ne),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,de,{width:ot,height:Ne}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Se.length>0){if(Te&&He){let ye=vt(Se[0]);t.texStorage2D(i.TEXTURE_2D,yt,q,ye.width,ye.height)}for(let ye=0,Dt=Se.length;ye<Dt;ye++)ue=Se[ye],Te?Ve&&t.texSubImage2D(i.TEXTURE_2D,ye,0,0,ze,et,ue):t.texImage2D(i.TEXTURE_2D,ye,q,ze,et,ue);M.generateMipmaps=!1}else if(Te){if(He){let ye=vt(de);t.texStorage2D(i.TEXTURE_2D,yt,q,ye.width,ye.height)}Ve&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ze,et,de)}else t.texImage2D(i.TEXTURE_2D,0,q,ze,et,de);R(M)&&M.mipmapsAutoUpdate===!0&&C(ge),Be.__version=ke.version,M.onUpdate&&M.onUpdate(M)}z.__version=M.version}function qe(z,M,K){if(M.image.length!==6)return;let ge=Rt(z,M),pe=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+K);let ke=n.get(pe);if(pe.version!==ke.__version||ge===!0){t.activeTexture(i.TEXTURE0+K);let Be=Xt.getPrimaries(Xt.workingColorSpace),fe=M.colorSpace===Ps?null:Xt.getPrimaries(M.colorSpace),de=M.colorSpace===Ps||Be===fe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,de);let ze=M.isCompressedTexture||M.image[0].isCompressedTexture,et=M.image[0]&&M.image[0].isDataTexture,q=[];for(let Ne=0;Ne<6;Ne++)!ze&&!et?q[Ne]=E(M.image[Ne],!0,s.maxCubemapSize):q[Ne]=et?M.image[Ne].image:M.image[Ne],q[Ne]=xt(M,q[Ne]);let ue=q[0],Se=r.convert(M.format,M.colorSpace),Te=r.convert(M.type),He=S(M.internalFormat,Se,Te,M.normalized,M.colorSpace),Ve=M.isVideoTexture!==!0,yt=ke.__version===void 0||ge===!0,ye=pe.dataReady,Dt=b(M,ue);Et(i.TEXTURE_CUBE_MAP,M);let ot;if(M.isDepthTexture){if(He=d(M.format===ls,M.type),yt)if(Ve)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,He,ue.width,ue.height);else for(let Ne=0;Ne<6;Ne++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,He,ue.width,ue.height,0,Se,Te,null)}else if(ze){Ve&&yt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Dt,He,ue.width,ue.height);for(let Ne=0;Ne<6;Ne++){ot=q[Ne].mipmaps;for(let Pe=0;Pe<ot.length;Pe++){let Sn=ot[Pe];M.format!==Zi?Se!==null?Ve?ye&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Pe,0,0,Sn.width,Sn.height,Se,Sn.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Pe,He,Sn.width,Sn.height,0,Sn.data):bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ve?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Pe,0,0,Sn.width,Sn.height,Se,Te,Sn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Pe,He,Sn.width,Sn.height,0,Se,Te,Sn.data)}}}else{if(ot=M.mipmaps,Ve&&yt){ot.length>0&&Dt++;let Ne=vt(q[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Dt,He,Ne.width,Ne.height)}for(let Ne=0;Ne<6;Ne++)if(et){Ve?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,0,0,q[Ne].width,q[Ne].height,Se,Te,q[Ne].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,He,q[Ne].width,q[Ne].height,0,Se,Te,q[Ne].data);for(let Pe=0;Pe<ot.length;Pe++){let ui=ot[Pe].image[Ne].image;Ve?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Pe+1,0,0,ui.width,ui.height,Se,Te,ui.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Pe+1,He,ui.width,ui.height,0,Se,Te,ui.data)}}else{Ve?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,0,0,Se,Te,q[Ne]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,He,Se,Te,q[Ne]);for(let Pe=0;Pe<ot.length;Pe++){let Sn=ot[Pe];Ve?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Pe+1,0,0,Se,Te,Sn.image[Ne]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Pe+1,He,Se,Te,Sn.image[Ne])}}}R(M)&&M.mipmapsAutoUpdate===!0&&C(i.TEXTURE_CUBE_MAP),ke.__version=pe.version,M.onUpdate&&M.onUpdate(M)}z.__version=M.version}function Oe(z,M,K,ge,pe,ke){let Be=r.convert(K.format,K.colorSpace),fe=r.convert(K.type),de=S(K.internalFormat,Be,fe,K.normalized,K.colorSpace),ze=n.get(M),et=n.get(K);if(et.__renderTarget=M,!ze.__hasExternalTextures){let q=Math.max(1,M.width>>ke),ue=Math.max(1,M.height>>ke);pe===i.TEXTURE_3D||pe===i.TEXTURE_2D_ARRAY?t.texImage3D(pe,ke,de,q,ue,M.depth,0,Be,fe,null):t.texImage2D(pe,ke,de,q,ue,0,Be,fe,null)}t.bindFramebuffer(i.FRAMEBUFFER,z),Re(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ge,pe,et.__webglTexture,0,Tt(M)):(pe===i.TEXTURE_2D||pe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&pe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ge,pe,et.__webglTexture,ke),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ge(z,M,K){if(i.bindRenderbuffer(i.RENDERBUFFER,z),M.depthBuffer){let ge=M.depthTexture,pe=ge&&ge.isDepthTexture?ge.type:null,ke=d(M.stencilBuffer,pe),Be=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Re(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Tt(M),ke,M.width,M.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,Tt(M),ke,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,ke,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Be,i.RENDERBUFFER,z)}else{let ge=M.textures;for(let pe=0;pe<ge.length;pe++){let ke=ge[pe],Be=r.convert(ke.format,ke.colorSpace),fe=r.convert(ke.type),de=S(ke.internalFormat,Be,fe,ke.normalized,ke.colorSpace);Re(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Tt(M),de,M.width,M.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,Tt(M),de,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,de,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function je(z,M,K){let ge=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,z),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let pe=n.get(M.depthTexture);pe.__renderTarget=M;let ke=ge?M.depthTexture.image[0]:M.depthTexture.image;(!pe.__webglTexture||ke.width!==M.width||ke.height!==M.height)&&(ke.width=M.width,ke.height=M.height,M.depthTexture.needsUpdate=!0),ge?Ie(M.depthTexture,0):g(M.depthTexture,0);let Be=pe.__webglTexture,fe=Tt(M),de=ge?i.TEXTURE_CUBE_MAP_POSITIVE_X+K:i.TEXTURE_2D,ze=M.depthTexture.format===ls?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===rs)Re(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ze,de,Be,0,fe):i.framebufferTexture2D(i.FRAMEBUFFER,ze,de,Be,0);else if(M.depthTexture.format===ls)Re(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ze,de,Be,0,fe):i.framebufferTexture2D(i.FRAMEBUFFER,ze,de,Be,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function nt(z){let M=n.get(z),K=z.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==z.depthTexture){let ge=z.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),ge){let pe=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,ge.removeEventListener("dispose",pe)};ge.addEventListener("dispose",pe),M.__depthDisposeCallback=pe}M.__boundDepthTexture=ge}if(z.depthTexture&&!M.__autoAllocateDepthBuffer)if(K)for(let ge=0;ge<6;ge++)je(M.__webglFramebuffer[ge],z,ge);else z.texture.mipmaps.length>0?je(M.__webglFramebuffer[0],z,0):je(M.__webglFramebuffer,z,0);else if(K){M.__webglDepthbuffer=[];for(let ge=0;ge<6;ge++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[ge]),M.__webglDepthbuffer[ge]===void 0)M.__webglDepthbuffer[ge]=i.createRenderbuffer(),Ge(M.__webglDepthbuffer[ge],z,!1);else{let pe=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ke=M.__webglDepthbuffer[ge];i.bindRenderbuffer(i.RENDERBUFFER,ke),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,ke)}}else if(z.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),Ge(M.__webglDepthbuffer,z,!1);else{let pe=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ke=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ke),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,ke)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function gt(z,M,K){let ge=n.get(z);M!==void 0&&Oe(ge.__webglFramebuffer,z,z.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&nt(z)}function Lt(z){let M=z.texture,K=n.get(z),ge=n.get(M);z.addEventListener("dispose",U),G(z);let pe=z.textures,ke=z.isWebGLCubeRenderTarget===!0,Be=pe.length>1;if(Be||(ge.__webglTexture===void 0&&(ge.__webglTexture=i.createTexture()),ge.__version=M.version,o.memory.textures++),ke){K.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(M.mipmaps.length>0){K.__webglFramebuffer[fe]=[];for(let de=0;de<M.mipmaps.length;de++)K.__webglFramebuffer[fe][de]=i.createFramebuffer()}else K.__webglFramebuffer[fe]=i.createFramebuffer()}else{if(M.mipmaps.length>0){K.__webglFramebuffer=[];for(let fe=0;fe<M.mipmaps.length;fe++)K.__webglFramebuffer[fe]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(Be)for(let fe=0,de=pe.length;fe<de;fe++){let ze=n.get(pe[fe]);ze.__webglTexture===void 0&&(ze.__webglTexture=i.createTexture(),o.memory.textures++)}if(z.samples>0&&Re(z)===!1){K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let fe=0;fe<pe.length;fe++){let de=pe[fe];K.__webglColorRenderbuffer[fe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[fe]);let ze=r.convert(de.format,de.colorSpace),et=r.convert(de.type),q=S(de.internalFormat,ze,et,de.normalized,de.colorSpace,z.isXRRenderTarget===!0),ue=Tt(z);i.renderbufferStorageMultisample(i.RENDERBUFFER,ue,q,z.width,z.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,K.__webglColorRenderbuffer[fe])}i.bindRenderbuffer(i.RENDERBUFFER,null),z.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),Ge(K.__webglDepthRenderbuffer,z,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ke){t.bindTexture(i.TEXTURE_CUBE_MAP,ge.__webglTexture),Et(i.TEXTURE_CUBE_MAP,M);for(let fe=0;fe<6;fe++)if(M.mipmaps.length>0)for(let de=0;de<M.mipmaps.length;de++)Oe(K.__webglFramebuffer[fe][de],z,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,de);else Oe(K.__webglFramebuffer[fe],z,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);R(M)?C(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(Be){for(let fe=0,de=pe.length;fe<de;fe++){let ze=pe[fe],et=n.get(ze),q=i.TEXTURE_2D;(z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(q=z.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(q,et.__webglTexture),Et(q,ze),Oe(K.__webglFramebuffer,z,ze,i.COLOR_ATTACHMENT0+fe,q,0),R(ze)&&C(q)}t.unbindTexture()}else{let fe=i.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(fe=z.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(fe,ge.__webglTexture),Et(fe,M),M.mipmaps.length>0)for(let de=0;de<M.mipmaps.length;de++)Oe(K.__webglFramebuffer[de],z,M,i.COLOR_ATTACHMENT0,fe,de);else Oe(K.__webglFramebuffer,z,M,i.COLOR_ATTACHMENT0,fe,0);R(M)?C(fe):M.mipmaps.length>0&&i.texParameteri(fe,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}z.depthBuffer&&nt(z)}function j(z){let M=z.textures;for(let K=0,ge=M.length;K<ge;K++){let pe=M[K];if(R(pe)&&pe.mipmapsAutoUpdate===!0){let ke=O(z),Be=n.get(pe).__webglTexture;t.bindTexture(ke,Be),C(ke),t.unbindTexture()}}}let Mn=[];function Ut(z){if(z.samples>0){if(Re(z)===!1){let M=z.textures,K=z.width,ge=z.height,pe=i.COLOR_BUFFER_BIT,ke=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Be=n.get(z),fe=M.length>1;if(fe)for(let ze=0;ze<M.length;ze++)t.bindFramebuffer(i.FRAMEBUFFER,Be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ze,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ze,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Be.__webglMultisampledFramebuffer),z.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Be.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Be.__webglFramebuffer);for(let ze=0;ze<M.length;ze++){if(z.resolveDepthBuffer&&(z.depthBuffer&&(pe|=i.DEPTH_BUFFER_BIT),z.stencilBuffer&&z.resolveStencilBuffer&&(pe|=i.STENCIL_BUFFER_BIT)),fe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Be.__webglColorRenderbuffer[ze]);let et=n.get(M[ze]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,et,0)}i.blitFramebuffer(0,0,K,ge,0,0,K,ge,pe,i.NEAREST),l===!0&&(Mn.length=0,Mn.push(i.COLOR_ATTACHMENT0+ze),z.depthBuffer&&z.storeMultisampledDepthBuffer===!1&&Mn.push(ke),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Mn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),fe)for(let ze=0;ze<M.length;ze++){t.bindFramebuffer(i.FRAMEBUFFER,Be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ze,i.RENDERBUFFER,Be.__webglColorRenderbuffer[ze]);let et=n.get(M[ze]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ze,i.TEXTURE_2D,et,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Be.__webglMultisampledFramebuffer)}else if(z.depthBuffer&&z.storeMultisampledDepthBuffer===!1&&l){let M=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function Tt(z){return Math.min(s.maxSamples,z.samples)}function Re(z){let M=n.get(z);return z.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Gt(z){let M=o.render.frame;f.get(z)!==M&&(f.set(z,M),z.update())}function xt(z,M){let K=z.colorSpace,ge=z.format,pe=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||K!==Sa&&K!==Ps&&(Xt.getTransfer(K)===jt?(ge!==Zi||pe!==li)&&bt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):_t("WebGLTextures: Unsupported texture color space:",K)),M}function vt(z){return typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement?(h.width=z.naturalWidth||z.width,h.height=z.naturalHeight||z.height):typeof VideoFrame<"u"&&z instanceof VideoFrame?(h.width=z.displayWidth,h.height=z.displayHeight):(h.width=z.width,h.height=z.height),h}this.allocateTextureUnit=ce,this.resetTextureUnits=ne,this.getTextureUnits=we,this.setTextureUnits=Fe,this.setTexture2D=g,this.setTexture2DArray=ae,this.setTexture3D=rt,this.setTextureCube=Ie,this.rebindTextures=gt,this.setupRenderTarget=Lt,this.updateRenderTargetMipmap=j,this.updateMultisampleRenderTarget=Ut,this.setupDepthRenderbuffer=nt,this.setupFrameBufferTexture=Oe,this.useMultisampledRTT=Re,this.dispose=W}function y2(i,e){function t(n,s=Ps){let r,o=Xt.getTransfer(s);if(n===li)return i.UNSIGNED_BYTE;if(n===qc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Yc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===sf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===rf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===tf)return i.BYTE;if(n===nf)return i.SHORT;if(n===ko)return i.UNSIGNED_SHORT;if(n===Xc)return i.INT;if(n===Yi)return i.UNSIGNED_INT;if(n===ii)return i.FLOAT;if(n===bi)return i.HALF_FLOAT;if(n===of)return i.ALPHA;if(n===af)return i.RGB;if(n===Zi)return i.RGBA;if(n===rs)return i.DEPTH_COMPONENT;if(n===ls)return i.DEPTH_STENCIL;if(n===Zc)return i.RED;if(n===$c)return i.RED_INTEGER;if(n===rr)return i.RG;if(n===Jc)return i.RG_INTEGER;if(n===jc)return i.RGBA_INTEGER;if(n===Ya||n===Za||n===$a||n===Ja)if(o===jt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ya)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===$a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ya)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Za)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===$a)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ja)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Kc||n===Qc||n===eh||n===th)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Kc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Qc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===eh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===th)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===nh||n===ih||n===sh||n===rh||n===oh||n===ja||n===ah)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===nh||n===ih)return o===jt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===sh)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===rh)return r.COMPRESSED_R11_EAC;if(n===oh)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ja)return r.COMPRESSED_RG11_EAC;if(n===ah)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===lh||n===ch||n===hh||n===uh||n===fh||n===dh||n===ph||n===mh||n===gh||n===xh||n===yh||n===_h||n===vh||n===Mh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===lh)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ch)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===hh)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===uh)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===fh)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===dh)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ph)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===mh)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===gh)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===xh)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===yh)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===_h)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===vh)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Mh)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Sh||n===bh||n===wh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Sh)return o===jt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===bh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===wh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Eh||n===Th||n===Ka||n===Ah)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Eh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Th)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ka)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ah)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===zr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var _2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,v2=`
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

}`,Nf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new La(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Mi({vertexShader:_2,fragmentShader:v2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Pt(new Ni(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Uf=class extends os{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,h=null,f=null,u=null,p=null,y=null,m=null,T=typeof XRWebGLBinding<"u",v=new Nf,_={},E=t.getContextAttributes(),R=null,C=null,O=[],S=[],d=new be,b=null,G=null,N=new Xn;N.viewport=new tn;let V=new Xn;V.viewport=new tn;let U=[N,V],F=new Hc,H=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(A){let g=O[A];return g===void 0&&(g=new Eo,O[A]=g),g.getTargetRaySpace()},this.getControllerGrip=function(A){let g=O[A];return g===void 0&&(g=new Eo,O[A]=g),g.getGripSpace()},this.getHand=function(A){let g=O[A];return g===void 0&&(g=new Eo,O[A]=g),g.getHandSpace()};function Z(A){let g=S.indexOf(A.inputSource);if(g===-1)return;let ae=O[g];ae!==void 0&&(ae.update(A.inputSource,A.frame,h||o),ae.dispatchEvent({type:A.type,data:A.inputSource}))}function X(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",te);for(let A=0;A<O.length;A++){let g=S[A];g!==null&&(S[A]=null,O[A].disconnect(g))}H=null,W=null,v.reset();for(let A in _)delete _[A];if(e.setRenderTarget(R),y=null,p=null,u=null,s=null,C=null,ce.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(d.width,d.height,!1),G!==null){let A=G.camera;A.fov=G.fov,A.zoom=G.zoom,A.updateProjectionMatrix(),G=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(A){r=A,n.isPresenting===!0&&bt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(A){a=A,n.isPresenting===!0&&bt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(A){h=A},this.getBaseLayer=function(){return p!==null?p:y},this.getBinding=function(){return u===null&&T&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(A){if(s=A,s!==null){if(R=e.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",X),s.addEventListener("inputsourceschange",te),E.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(d),T&&"createProjectionLayer"in XRWebGLBinding.prototype){let ae=null,rt=null,Ie=null;E.depth&&(Ie=E.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ae=E.stencil?ls:rs,rt=E.stencil?zr:Yi);let tt={colorFormat:t.RGBA8,depthFormat:Ie,scaleFactor:r};u=this.getBinding(),p=u.createProjectionLayer(tt),s.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),C=new ti(p.textureWidth,p.textureHeight,{format:Zi,type:li,depthTexture:new Xi(p.textureWidth,p.textureHeight,rt,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:E.stencil,colorSpace:e.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let ae={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:r};y=new XRWebGLLayer(s,t,ae),s.updateRenderState({baseLayer:y}),e.setPixelRatio(1),e.setSize(y.framebufferWidth,y.framebufferHeight,!1),C=new ti(y.framebufferWidth,y.framebufferHeight,{format:Zi,type:li,colorSpace:e.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:y.ignoreDepthValues===!1,resolveStencilBuffer:y.ignoreDepthValues===!1,storeMultisampledDepthBuffer:y.ignoreDepthValues===!1,storeMultisampledStencilBuffer:y.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(l),h=null,o=await s.requestReferenceSpace(a),ce.setContext(s),ce.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function te(A){for(let g=0;g<A.removed.length;g++){let ae=A.removed[g],rt=S.indexOf(ae);rt>=0&&(S[rt]=null,O[rt].disconnect(ae))}for(let g=0;g<A.added.length;g++){let ae=A.added[g],rt=S.indexOf(ae);if(rt===-1){for(let tt=0;tt<O.length;tt++)if(tt>=S.length){S.push(ae),rt=tt;break}else if(S[tt]===null){S[tt]=ae,rt=tt;break}if(rt===-1)break}let Ie=O[rt];Ie&&Ie.connect(ae)}}function Q(A,g){g===null?A.matrixWorld.copy(A.matrix):A.matrixWorld.multiplyMatrices(g.matrixWorld,A.matrix),A.matrixWorldInverse.copy(A.matrixWorld).invert()}this.updateCamera=function(A){if(s===null)return;let g=A.near,ae=A.far;v.texture!==null&&(v.depthNear>0&&(g=v.depthNear),v.depthFar>0&&(ae=v.depthFar)),F.near=V.near=N.near=g,F.far=V.far=N.far=ae,(H!==F.near||W!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),H=F.near,W=F.far),F.layers.mask=A.layers.mask|6,N.layers.mask=F.layers.mask&-5,V.layers.mask=F.layers.mask&-3;let rt=A.parent,Ie=F.cameras;Q(F,rt);for(let tt=0;tt<Ie.length;tt++)Q(Ie[tt],rt);F.projectionMatrix.copy(N.projectionMatrix),F.projectionMatrixInverse.copy(N.projectionMatrixInverse),G===null&&A.isPerspectiveCamera&&(G={camera:A,fov:A.fov,zoom:A.zoom}),ne(A,F,rt)};function ne(A,g,ae){ae===null?A.matrix.copy(g.matrixWorld):(A.matrix.copy(ae.matrixWorld),A.matrix.invert(),A.matrix.multiply(g.matrixWorld)),A.matrix.decompose(A.position,A.quaternion,A.scale),A.updateMatrixWorld(!0),A.projectionMatrix.copy(g.projectionMatrix),A.projectionMatrixInverse.copy(g.projectionMatrixInverse),A.isPerspectiveCamera&&(A.fov=So*2*Math.atan(1/A.projectionMatrix.elements[5]),A.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(p===null&&y===null))return l},this.setFoveation=function(A){l=A,p!==null&&(p.fixedFoveation=A),y!==null&&y.fixedFoveation!==void 0&&(y.fixedFoveation=A)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(F)},this.getCameraTexture=function(A){return _[A]};let we=null;function Fe(A,g){if(f=g.getViewerPose(h||o),m=g,f!==null){let ae=f.views;y!==null&&(e.setRenderTargetFramebuffer(C,y.framebuffer),e.setRenderTarget(C));let rt=!1;ae.length!==F.cameras.length&&(F.cameras.length=0,rt=!0);for(let ut=0;ut<ae.length;ut++){let Et=ae[ut],Rt=null;if(y!==null)Rt=y.getViewport(Et);else{let De=u.getViewSubImage(p,Et);Rt=De.viewport,ut===0&&(e.setRenderTargetTextures(C,De.colorTexture,De.depthStencilTexture),e.setRenderTarget(C))}let xe=U[ut];xe===void 0&&(xe=new Xn,xe.layers.enable(ut),xe.viewport=new tn,U[ut]=xe),xe.matrix.fromArray(Et.transform.matrix),xe.matrix.decompose(xe.position,xe.quaternion,xe.scale),xe.projectionMatrix.fromArray(Et.projectionMatrix),xe.projectionMatrixInverse.copy(xe.projectionMatrix).invert(),xe.viewport.set(Rt.x,Rt.y,Rt.width,Rt.height),ut===0&&(F.matrix.copy(xe.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),rt===!0&&F.cameras.push(xe)}let Ie=s.enabledFeatures;if(Ie&&Ie.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&T){u=n.getBinding();let ut=u.getDepthInformation(ae[0]);ut&&ut.isValid&&ut.texture&&v.init(ut,s.renderState)}if(Ie&&Ie.includes("camera-access")&&T){e.state.unbindTexture(),u=n.getBinding();for(let ut=0;ut<ae.length;ut++){let Et=ae[ut].camera;if(Et){let Rt=_[Et];Rt||(Rt=new La,_[Et]=Rt);let xe=u.getCameraImage(Et);Rt.sourceTexture=xe}}}}for(let ae=0;ae<O.length;ae++){let rt=S[ae],Ie=O[ae];rt!==null&&Ie!==void 0&&Ie.update(rt,g,h||o)}we&&we(A,g),g.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:g}),m=null}let ce=new Cp;ce.setAnimationLoop(Fe),this.setAnimationLoop=function(A){we=A},this.dispose=function(){}}},M2=new Zt,zp=new It;zp.set(-1,0,0,0,1,0,0,0,1);function S2(i,e){function t(v,_){v.matrixAutoUpdate===!0&&v.updateMatrix(),_.value.copy(v.matrix)}function n(v,_){_.color.getRGB(v.fogColor.value,gf(i)),_.isFog?(v.fogNear.value=_.near,v.fogFar.value=_.far):_.isFogExp2&&(v.fogDensity.value=_.density)}function s(v,_,E,R,C){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?r(v,_):_.isMeshLambertMaterial?(r(v,_),_.envMap&&(v.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(r(v,_),u(v,_)):_.isMeshPhongMaterial?(r(v,_),f(v,_),_.envMap&&(v.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(r(v,_),p(v,_),_.isMeshPhysicalMaterial&&y(v,_,C)):_.isMeshMatcapMaterial?(r(v,_),m(v,_)):_.isMeshDepthMaterial?r(v,_):_.isMeshDistanceMaterial?(r(v,_),T(v,_)):_.isMeshNormalMaterial?r(v,_):_.isLineBasicMaterial?(o(v,_),_.isLineDashedMaterial&&a(v,_)):_.isPointsMaterial?l(v,_,E,R):_.isSpriteMaterial?h(v,_):_.isShadowMaterial?(v.color.value.copy(_.color),v.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function r(v,_){v.opacity.value=_.opacity,_.color&&v.diffuse.value.copy(_.color),_.emissive&&v.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(v.map.value=_.map,t(_.map,v.mapTransform)),_.alphaMap&&(v.alphaMap.value=_.alphaMap,t(_.alphaMap,v.alphaMapTransform)),_.bumpMap&&(v.bumpMap.value=_.bumpMap,t(_.bumpMap,v.bumpMapTransform),v.bumpScale.value=_.bumpScale,_.side===Fn&&(v.bumpScale.value*=-1)),_.normalMap&&(v.normalMap.value=_.normalMap,t(_.normalMap,v.normalMapTransform),v.normalScale.value.copy(_.normalScale),_.side===Fn&&v.normalScale.value.negate()),_.displacementMap&&(v.displacementMap.value=_.displacementMap,t(_.displacementMap,v.displacementMapTransform),v.displacementScale.value=_.displacementScale,v.displacementBias.value=_.displacementBias),_.emissiveMap&&(v.emissiveMap.value=_.emissiveMap,t(_.emissiveMap,v.emissiveMapTransform)),_.specularMap&&(v.specularMap.value=_.specularMap,t(_.specularMap,v.specularMapTransform)),_.alphaTest>0&&(v.alphaTest.value=_.alphaTest);let E=e.get(_),R=E.envMap,C=E.envMapRotation;R&&(v.envMap.value=R,v.envMapRotation.value.setFromMatrix4(M2.makeRotationFromEuler(C)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(zp),v.reflectivity.value=_.reflectivity,v.ior.value=_.ior,v.refractionRatio.value=_.refractionRatio),_.lightMap&&(v.lightMap.value=_.lightMap,v.lightMapIntensity.value=_.lightMapIntensity,t(_.lightMap,v.lightMapTransform)),_.aoMap&&(v.aoMap.value=_.aoMap,v.aoMapIntensity.value=_.aoMapIntensity,t(_.aoMap,v.aoMapTransform))}function o(v,_){v.diffuse.value.copy(_.color),v.opacity.value=_.opacity,_.map&&(v.map.value=_.map,t(_.map,v.mapTransform))}function a(v,_){v.dashSize.value=_.dashSize,v.totalSize.value=_.dashSize+_.gapSize,v.scale.value=_.scale}function l(v,_,E,R){v.diffuse.value.copy(_.color),v.opacity.value=_.opacity,v.size.value=_.size*E,v.scale.value=R*.5,_.map&&(v.map.value=_.map,t(_.map,v.uvTransform)),_.alphaMap&&(v.alphaMap.value=_.alphaMap,t(_.alphaMap,v.alphaMapTransform)),_.alphaTest>0&&(v.alphaTest.value=_.alphaTest)}function h(v,_){v.diffuse.value.copy(_.color),v.opacity.value=_.opacity,v.rotation.value=_.rotation,_.map&&(v.map.value=_.map,t(_.map,v.mapTransform)),_.alphaMap&&(v.alphaMap.value=_.alphaMap,t(_.alphaMap,v.alphaMapTransform)),_.alphaTest>0&&(v.alphaTest.value=_.alphaTest)}function f(v,_){v.specular.value.copy(_.specular),v.shininess.value=Math.max(_.shininess,1e-4)}function u(v,_){_.gradientMap&&(v.gradientMap.value=_.gradientMap)}function p(v,_){v.metalness.value=_.metalness,_.metalnessMap&&(v.metalnessMap.value=_.metalnessMap,t(_.metalnessMap,v.metalnessMapTransform)),v.roughness.value=_.roughness,_.roughnessMap&&(v.roughnessMap.value=_.roughnessMap,t(_.roughnessMap,v.roughnessMapTransform)),_.envMap&&(v.envMapIntensity.value=_.envMapIntensity)}function y(v,_,E){v.ior.value=_.ior,_.diffuseRoughness>0&&(v.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(v.diffuseRoughnessMap.value=_.diffuseRoughnessMap,t(_.diffuseRoughnessMap,v.diffuseRoughnessMapTransform))),_.sheen>0&&(v.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),v.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(v.sheenColorMap.value=_.sheenColorMap,t(_.sheenColorMap,v.sheenColorMapTransform)),_.sheenRoughnessMap&&(v.sheenRoughnessMap.value=_.sheenRoughnessMap,t(_.sheenRoughnessMap,v.sheenRoughnessMapTransform))),_.clearcoat>0&&(v.clearcoat.value=_.clearcoat,v.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(v.clearcoatMap.value=_.clearcoatMap,t(_.clearcoatMap,v.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,t(_.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(v.clearcoatNormalMap.value=_.clearcoatNormalMap,t(_.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===Fn&&v.clearcoatNormalScale.value.negate())),_.dispersion>0&&(v.dispersion.value=_.dispersion),_.retroreflectivity>0&&(v.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(v.iridescence.value=_.iridescence,v.iridescenceIOR.value=_.iridescenceIOR,v.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,v.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(v.iridescenceMap.value=_.iridescenceMap,t(_.iridescenceMap,v.iridescenceMapTransform)),_.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=_.iridescenceThicknessMap,t(_.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),_.transmission>0&&(v.transmission.value=_.transmission,v.transmissionSamplerMap.value=E.texture,v.transmissionSamplerSize.value.set(E.width,E.height),_.transmissionMap&&(v.transmissionMap.value=_.transmissionMap,t(_.transmissionMap,v.transmissionMapTransform)),v.thickness.value=_.thickness,_.thicknessMap&&(v.thicknessMap.value=_.thicknessMap,t(_.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=_.attenuationDistance,v.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(v.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(v.anisotropyMap.value=_.anisotropyMap,t(_.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=_.specularIntensity,v.specularColor.value.copy(_.specularColor),_.specularColorMap&&(v.specularColorMap.value=_.specularColorMap,t(_.specularColorMap,v.specularColorMapTransform)),_.specularIntensityMap&&(v.specularIntensityMap.value=_.specularIntensityMap,t(_.specularIntensityMap,v.specularIntensityMapTransform))}function m(v,_){_.matcap&&(v.matcap.value=_.matcap)}function T(v,_){let E=e.get(_).light;v.referencePosition.value.setFromMatrixPosition(E.matrixWorld),v.nearDistance.value=E.shadow.camera.near,v.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function b2(i,e,t,n){let s={},r={};function o(E,R){let C=R.program;n.uniformBlockBinding(E,C,s[E.id])}function a(E,R){let C=s[E.id];C===void 0&&(m(E),C=l(E),s[E.id]=C,E.addEventListener("dispose",v));let O=R.program;n.updateUBOMapping(E,O);let S=e.render.frame;r[E.id]!==S&&(h(E),r[E.id]=S)}function l(E){let R=i.createBuffer(),C=E.__size,O=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,R),i.bufferData(i.UNIFORM_BUFFER,C,O),i.bindBuffer(i.UNIFORM_BUFFER,null),R}function h(E){let R=s[E.id],C=E.uniforms,O=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,R);for(let S=0,d=C.length;S<d;S++){let b=C[S];if(Array.isArray(b))for(let G=0,N=b.length;G<N;G++)f(b[G],S,G,O);else f(b,S,0,O)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(E,R,C,O){if(p(E,R,C,O)===!0){let S=E.__offset,d=E.value;if(Array.isArray(d)){let b=0;for(let G=0;G<d.length;G++){let N=d[G],V=T(N,!0);u(N,E.__data,b),b+=V.storage/Float32Array.BYTES_PER_ELEMENT}}else u(d,E.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,E.__data)}}function u(E,R,C){typeof E=="number"||typeof E=="boolean"?R[C]=E:E.isMatrix3?(R[C]=E.elements[0],R[C+1]=E.elements[1],R[C+2]=E.elements[2],R[C+3]=0,R[C+4]=E.elements[3],R[C+5]=E.elements[4],R[C+6]=E.elements[5],R[C+7]=0,R[C+8]=E.elements[6],R[C+9]=E.elements[7],R[C+10]=E.elements[8],R[C+11]=0):ArrayBuffer.isView(E)?R.set(E.subarray(0,R.length-C),C):E.toArray(R,C)}function p(E,R,C,O){let S=E.value,d=R+"_"+C;if(Array.isArray(S)){O[d]===void 0&&(O[d]=[]);let b=O[d],G=!1;for(let N=0;N<S.length;N++)y(S[N],b,N)===!0&&(G=!0);return G}return y(S,O,d)}function y(E,R,C){if(R[C]===void 0)return typeof E=="number"||typeof E=="boolean"?R[C]=E:ArrayBuffer.isView(E)?R[C]=E.slice():R[C]=E.clone(),!0;{let O=R[C];if(typeof E=="number"||typeof E=="boolean"){if(O!==E)return R[C]=E,!0}else{if(ArrayBuffer.isView(E))return!0;if(O.equals(E)===!1)return O.copy(E),!0}}return!1}function m(E){let R=E.uniforms,C=0,O=16;for(let d=0,b=R.length;d<b;d++){let G=Array.isArray(R[d])?R[d]:[R[d]];for(let N=0,V=G.length;N<V;N++){let U=G[N],F=Array.isArray(U.value)?U.value:[U.value],H=Array.isArray(R[d])||Array.isArray(U.value),W=C;for(let X=0,te=F.length;X<te;X++){let Q=F[X],ne=T(Q,H),we=C%O,Fe=we%ne.boundary,ce=we+Fe;C+=Fe,ce!==0&&O-ce<ne.storage&&(C+=O-ce),X===0&&(W=C),C+=ne.storage}let Z=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new Z((C-W)/Float32Array.BYTES_PER_ELEMENT),U.__offset=W}}let S=C%O;return S>0&&(C+=O-S),E.__size=C,E.__cache={},this}function T(E,R){let C={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(C.boundary=4,C.storage=4):E.isVector2?(C.boundary=8,C.storage=8):E.isVector3||E.isColor?(C.boundary=16,C.storage=12):E.isVector4?(C.boundary=16,C.storage=16):E.isMatrix3?(C.boundary=16,C.storage=48):E.isMatrix4?(C.boundary=16,C.storage=64):E.isTexture?bt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(E)?(C.boundary=16,C.storage=E.byteLength):bt("WebGLRenderer: Unsupported uniform value type.",E),R===!0&&(C.boundary=16,C.storage=Math.ceil(C.storage/16)*16),C}function v(E){let R=E.target;R.removeEventListener("dispose",v),i.deleteBuffer(s[R.id]),delete s[R.id],delete r[R.id]}function _(){for(let E in s)i.deleteBuffer(s[E]);s={},r={}}return{bind:o,update:a,dispose:_}}var w2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),cs=null;function E2(){return cs===null&&(cs=new Ca(w2,16,16,rr,bi),cs.name="DFG_LUT",cs.minFilter=Qn,cs.magFilter=Qn,cs.wrapS=is,cs.wrapT=is,cs.generateMipmaps=!1,cs.needsUpdate=!0),cs}var Uh=class{constructor(e={}){let{canvas:t=Z0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:p=!1,outputBufferType:y=li}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let T=y,v=new Set([jc,Jc,$c]),_=new Set([li,Yi,ko,zr,qc,Yc]),E=new Uint32Array(4),R=new Int32Array(4),C={textures:[],min:[],max:[],resolution:[],intensity:[]},O=null,S=null,d=[],b=[],G=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=as,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,V=!1,U=null,F=null,H=null,W=null;this._outputColorSpace=Hn;let Z=0,X=0,te=null,Q=-1,ne=null,we=new tn,Fe=new tn,ce=null,A=new st(0),g=0,ae=t.width,rt=t.height,Ie=1,tt=null,Ht=null,ut=new tn(0,0,ae,rt),Et=new tn(0,0,ae,rt),Rt=!1,xe=new js,De=new vc,Ee=!1,qe=!1,Oe=new Zt,Ge=new J,je=new tn,nt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},gt=!1;function Lt(){return te===null?Ie:1}let j=n;function Mn(P,$){return t.getContext(P,$)}let Ut,Tt,Re,Gt,xt,vt,z,M,K,ge,pe,ke,Be,fe,de,ze,et,q,ue,Se,Te,He,Ve;try{let P={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:f,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Dt,!1),t.addEventListener("webglcontextrestored",ot,!1),t.addEventListener("webglcontextcreationerror",Ne,!1),j===null){let $="webgl2";if(j=Mn($,P),j===null)throw Mn($)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}yt()}catch(P){throw t.removeEventListener("webglcontextlost",Dt,!1),t.removeEventListener("webglcontextrestored",ot,!1),t.removeEventListener("webglcontextcreationerror",Ne,!1),_t("WebGLRenderer: "+P.message),P}function yt(){Ut=new F_(j),Ut.init(),Te=new y2(j,Ut),Tt=new E_(j,Ut,e,Te),Re=new g2(j,Ut),Tt.reversedDepthBuffer&&p&&Re.buffers.depth.setReversed(!0),F=j.createFramebuffer(),H=j.createFramebuffer(),W=j.createFramebuffer(),Gt=new z_(j),xt=new n2,vt=new x2(j,Ut,Re,xt,Tt,Te,Gt),z=new U_(N),M=new kx(j),He=new b_(j,M),K=new O_(j,M,Gt,He),ge=new H_(j,K,M,He,Gt),q=new B_(j,Tt,vt),de=new T_(xt),pe=new t2(N,z,Ut,Tt,He,de),ke=new S2(N,xt),Be=new s2,fe=new h2(Ut),et=new S_(N,z,Re,ge,m,l),ze=new m2(N,ge,Tt),Ve=new b2(j,Gt,Tt,Re),ue=new w_(j,Ut,Gt),Se=new k_(j,Ut,Gt),Gt.programs=pe.programs,N.capabilities=Tt,N.extensions=Ut,N.properties=xt,N.renderLists=Be,N.shadowMap=ze,N.state=Re,N.info=Gt}T!==li&&(G=new V_(T,t.width,t.height,a,s,r));let ye=new Uf(N,j);this.xr=ye,this.getContext=function(){return j},this.getContextAttributes=function(){return j.getContextAttributes()},this.forceContextLoss=function(){let P=Ut.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=Ut.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return Ie},this.setPixelRatio=function(P){P===void 0||P===Ie||(Ie=P,this.setSize(ae,rt,!1))},this.getSize=function(P){return P.set(ae,rt)},this.setSize=function(P,$,oe=!0){if(ye.isPresenting){bt("WebGLRenderer: Can't change size while VR device is presenting.");return}ae=P,rt=$,t.width=Math.floor(P*Ie),t.height=Math.floor($*Ie),oe===!0&&(t.style.width=P+"px",t.style.height=$+"px"),G!==null&&G.setSize(t.width,t.height),this.setViewport(0,0,P,$)},this.getDrawingBufferSize=function(P){return P.set(ae*Ie,rt*Ie).floor()},this.setDrawingBufferSize=function(P,$,oe){ae=P,rt=$,Ie=oe,t.width=Math.floor(P*oe),t.height=Math.floor($*oe),G!==null&&G.setSize(t.width,t.height),this.setViewport(0,0,P,$)},this.setEffects=function(P){if(T===li){_t("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let $=0;$<P.length;$++)if(P[$].isOutputPass===!0){bt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}G.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy(we)},this.getViewport=function(P){return P.copy(ut)},this.setViewport=function(P,$,oe,se){P.isVector4?ut.set(P.x,P.y,P.z,P.w):ut.set(P,$,oe,se),Re.viewport(we.copy(ut).multiplyScalar(Lt()).round())},this.getScissor=function(P){return P.copy(Et)},this.setScissor=function(P,$,oe,se){P.isVector4?Et.set(P.x,P.y,P.z,P.w):Et.set(P,$,oe,se),Re.scissor(Fe.copy(Et).multiplyScalar(Lt()).round())},this.getScissorTest=function(){return Rt},this.setScissorTest=function(P){Re.setScissorTest(Rt=P)},this.setOpaqueSort=function(P){tt=P},this.setTransparentSort=function(P){Ht=P},this.getClearColor=function(P){return P.copy(et.getClearColor())},this.setClearColor=function(){et.setClearColor(...arguments)},this.getClearAlpha=function(){return et.getClearAlpha()},this.setClearAlpha=function(){et.setClearAlpha(...arguments)},this.clear=function(P=!0,$=!0,oe=!0){let se=0;if(P){let re=!1;if(te!==null){let w=te.texture.format;re=v.has(w)}if(re){let w=te.texture.type,$e=_.has(w),Ue=et.getClearColor(),We=et.getClearAlpha(),ct=Ue.r,Mt=Ue.g,St=Ue.b;$e?(E[0]=ct,E[1]=Mt,E[2]=St,E[3]=We,j.clearBufferuiv(j.COLOR,0,E)):(R[0]=ct,R[1]=Mt,R[2]=St,R[3]=We,j.clearBufferiv(j.COLOR,0,R))}else se|=j.COLOR_BUFFER_BIT}$&&(se|=j.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),oe&&(se|=j.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),se!==0&&j.clear(se)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(P){P.setRenderer(this),U=P},this.dispose=function(){t.removeEventListener("webglcontextlost",Dt,!1),t.removeEventListener("webglcontextrestored",ot,!1),t.removeEventListener("webglcontextcreationerror",Ne,!1),G!==null&&G.dispose(),et.dispose(),Be.dispose(),fe.dispose(),vt.dispose(),xt.dispose(),z.dispose(),ge.dispose(),K.dispose(),He.dispose(),Ve.dispose(),pe.dispose(),ye.dispose(),ye.removeEventListener("sessionstart",dl),ye.removeEventListener("sessionend",pl),$t.stop()};function Dt(P){P.preventDefault(),ff("WebGLRenderer: Context Lost."),V=!0}function ot(){ff("WebGLRenderer: Context Restored."),V=!1;let P=Gt.autoReset,$=ze.enabled,oe=ze.autoUpdate,se=ze.needsUpdate,re=ze.type;yt(),Gt.autoReset=P,ze.enabled=$,ze.autoUpdate=oe,ze.needsUpdate=se,ze.type=re}function Ne(P){_t("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function Pe(P){let $=P.target;$.removeEventListener("dispose",Pe),Sn($)}function Sn(P){ui(P),xt.remove(P)}function ui(P){let $=xt.get(P).programs;$!==void 0&&($.forEach(function(oe){pe.releaseProgram(oe)}),(P.isShaderMaterial||P.isNodeMaterial)&&pe.releaseShaderCache(P))}this.renderBufferDirect=function(P,$,oe,se,re,w){$===null&&($=nt);let $e=re.isMesh&&re.matrixWorld.determinantAffine()<0,Ue=Jo(P,$,oe,se,re);Re.setMaterial(se,$e);let We=oe.index,ct=1;if(se.wireframe===!0){if(We=K.getWireframeAttribute(oe),We===void 0)return;ct=2}let Mt=oe.drawRange,St=oe.attributes.position,it=Mt.start*ct,Ft=(Mt.start+Mt.count)*ct;w!==null&&(it=Math.max(it,w.start*ct),Ft=Math.min(Ft,(w.start+w.count)*ct)),We!==null?(it=Math.max(it,0),Ft=Math.min(Ft,We.count)):St!=null&&(it=Math.max(it,0),Ft=Math.min(Ft,St.count));let Qt=Ft-it;if(Qt<0||Qt===1/0)return;He.setup(re,se,Ue,oe,We);let en,Jt=ue;if(We!==null&&(en=M.get(We),Jt=Se,Jt.setIndex(en)),re.isMesh)se.wireframe===!0?(Re.setLineWidth(se.wireframeLinewidth*Lt()),Jt.setMode(j.LINES)):Jt.setMode(j.TRIANGLES);else if(re.isLine){let gn=se.linewidth;gn===void 0&&(gn=1),Re.setLineWidth(gn*Lt()),re.isLineSegments?Jt.setMode(j.LINES):re.isLineLoop?Jt.setMode(j.LINE_LOOP):Jt.setMode(j.LINE_STRIP)}else re.isPoints?Jt.setMode(j.POINTS):re.isSprite&&Jt.setMode(j.TRIANGLES);if(re.isBatchedMesh)if(Ut.get("WEBGL_multi_draw"))Jt.renderMultiDraw(re._multiDrawStarts,re._multiDrawCounts,re._multiDrawCount);else{let gn=re._multiDrawStarts,Ke=re._multiDrawCounts,xn=re._multiDrawCount,Yt=We?M.get(We).bytesPerElement:1,Fi=xt.get(se).currentProgram.getUniforms();for(let Nn=0;Nn<xn;Nn++)Fi.setValue(j,"_gl_DrawID",Nn),Jt.render(gn[Nn]/Yt,Ke[Nn])}else if(re.isInstancedMesh)Jt.renderInstances(it,Qt,re.count);else if(oe.isInstancedBufferGeometry){let gn=oe._maxInstanceCount!==void 0?oe._maxInstanceCount:1/0,Ke=Math.min(oe.instanceCount,gn);Jt.renderInstances(it,Qt,Ke)}else Jt.render(it,Qt)};function fl(P,$,oe,se){U!==null&&P.isNodeMaterial&&U.setObject(se,P),Ee===!0&&de.setState(P,oe,!1),P.transparent===!0&&P.side===Kt&&P.forceSinglePass===!1?(P.side=Fn,P.needsUpdate=!0,cn(P,$,se),P.side=ni,P.needsUpdate=!0,cn(P,$,se),P.side=Kt):cn(P,$,se)}this.compile=function(P,$,oe=null){oe===null&&(oe=P),U!==null&&U.renderStart(P,$,oe),S=fe.get(oe),S.init($),b.push(S),oe.traverseVisible(function(re){re.isLight&&re.layers.test($.layers)&&(S.pushLight(re),re.castShadow&&S.pushShadow(re))}),P!==oe&&P.traverseVisible(function(re){re.isLight&&re.layers.test($.layers)&&(S.pushLight(re),re.castShadow&&S.pushShadow(re))}),S.setupLights(),U!==null&&U.updateLights(S.state.lightsArray),qe=this.localClippingEnabled,Ee=de.init(this.clippingPlanes,qe),Ee===!0&&de.setGlobalState(this.clippingPlanes,$),U!==null&&ze.render(S.state.shadowsArray,oe,$);let se=new Set;return P.traverse(function(re){if(!(re.isMesh||re.isPoints||re.isLine||re.isSprite))return;let w=re.material;if(w)if(Array.isArray(w))for(let $e=0;$e<w.length;$e++){let Ue=w[$e];fl(Ue,oe,$,re),se.add(Ue)}else fl(w,oe,$,re),se.add(w)}),S=b.pop(),U!==null&&U.renderEnd(),se},this.compileAsync=function(P,$,oe=null){let se=this.compile(P,$,oe);return new Promise(re=>{function w(){if(se.forEach(function($e){let We=xt.get($e).currentProgram;(We===void 0||We.isReady())&&se.delete($e)}),se.size===0){re(P);return}setTimeout(w,10)}Ut.get("KHR_parallel_shader_compile")!==null?w():setTimeout(w,10)})};let Zo=null;function Bn(P){Zo&&Zo(P)}function dl(){$t.stop()}function pl(){$t.start()}let $t=new Cp;$t.setAnimationLoop(Bn),typeof self<"u"&&$t.setContext(self),this.setAnimationLoop=function(P){Zo=P,ye.setAnimationLoop(P),P===null?$t.stop():$t.start()},ye.addEventListener("sessionstart",dl),ye.addEventListener("sessionend",pl),this.render=function(P,$){if($!==void 0&&$.isCamera!==!0){_t("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(V===!0)return;U!==null&&U.renderStart(P,$);let oe=ye.enabled===!0&&ye.isPresenting===!0,se=G!==null&&(te===null||oe)&&G.begin(N,te);if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),ye.enabled===!0&&ye.isPresenting===!0&&(G===null||G.isCompositing()===!1)&&(ye.cameraAutoUpdate===!0&&ye.updateCamera($),$=ye.getCamera()),P.isScene===!0&&P.onBeforeRender(N,P,$,te),S=fe.get(P,b.length),S.init($),S.state.textureUnits=vt.getTextureUnits(),b.push(S),Oe.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),$.isArrayCamera?De.setFromArrayCamera($):xe.setFromProjectionMatrix(Oe,Pi,$.reversedDepth),qe=this.localClippingEnabled,Ee=de.init(this.clippingPlanes,qe),O=Be.get(P,d.length),O.init(),d.push(O),this.info.render.frame++,ye.enabled===!0&&ye.isPresenting===!0){let $e=N.xr.getDepthSensingMesh();$e!==null&&$i($e,$,-1/0,N.sortObjects)}$i(P,$,0,N.sortObjects),O.finish(),U!==null&&U.updateLights(S.state.lightsArray),N.sortObjects===!0&&O.sort(tt,Ht),gt=ye.enabled===!1||ye.isPresenting===!1||ye.hasDepthSensing()===!1,gt&&et.addToRenderList(O,P),this.info.autoReset===!0&&this.info.reset(),Ee===!0&&de.beginShadows();let re=S.state.shadowsArray;if(ze.render(re,P,$),Ee===!0&&de.endShadows(),(se&&G.hasRenderPass())===!1){let $e=O.opaque,Ue=O.transmissive;if(S.setupLights(),$.isArrayCamera){let We=$.cameras;if(Ue.length>0)for(let ct=0,Mt=We.length;ct<Mt;ct++){let St=We[ct];Ji($e,Ue,P,St)}gt&&et.render(P);for(let ct=0,Mt=We.length;ct<Mt;ct++){let St=We[ct];Ti(O,P,St,St.viewport)}}else Ue.length>0&&Ji($e,Ue,P,$),gt&&et.render(P),Ti(O,P,$)}te!==null&&X===0&&(vt.updateMultisampleRenderTarget(te),vt.updateRenderTargetMipmap(te)),se&&G.end(N),P.isScene===!0&&P.onAfterRender(N,P,$),He.resetDefaultState(),Q=-1,ne=null,b.pop(),b.length>0?(S=b[b.length-1],vt.setTextureUnits(S.state.textureUnits),Ee===!0&&de.setGlobalState(N.clippingPlanes,S.state.camera)):S=null,d.pop(),d.length>0?O=d[d.length-1]:O=null,U!==null&&U.renderEnd()};function $i(P,$,oe,se){if(P.visible===!1)return;if(P.layers.test($.layers)){if(P.isGroup)oe=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update($);else if(P.isLight)S.pushLight(P),P.castShadow&&S.pushShadow(P);else if(P.isSprite){let $e=$.isArrayCamera?De:xe;if(!P.frustumCulled||P.intersectsFrustum($e)){se&&je.setFromMatrixPosition(P.matrixWorld).applyMatrix4(Oe);let Ue=ge.update(P),We=P.material;We.visible&&O.push(P,Ue,We,oe,je.z,null,$)}}else if(P.isMesh||P.isLine||P.isPoints){let $e=$.isArrayCamera?De:xe;if(!P.frustumCulled||P.intersectsFrustum($e)){let Ue=ge.update(P),We=P.material;if(se&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),je.copy(P.boundingSphere.center)):(Ue.boundingSphere===null&&Ue.computeBoundingSphere(),je.copy(Ue.boundingSphere.center)),je.applyMatrix4(P.matrixWorld).applyMatrix4(Oe)),Array.isArray(We)){let ct=Ue.groups;for(let Mt=0,St=ct.length;Mt<St;Mt++){let it=ct[Mt],Ft=We[it.materialIndex];Ft&&Ft.visible&&O.push(P,Ue,Ft,oe,je.z,it,$)}}else We.visible&&O.push(P,Ue,We,oe,je.z,null,$)}}}let w=P.children;for(let $e=0,Ue=w.length;$e<Ue;$e++)$i(w[$e],$,oe,se)}function Ti(P,$,oe,se){let{opaque:re,transmissive:w,transparent:$e}=P;S.setupLightsView(oe),Ee===!0&&de.setGlobalState(N.clippingPlanes,oe),se&&Re.viewport(we.copy(se)),re.length>0&&ms(re,$,oe),w.length>0&&ms(w,$,oe),$e.length>0&&ms($e,$,oe),Re.buffers.depth.setTest(!0),Re.buffers.depth.setMask(!0),Re.buffers.color.setMask(!0),Re.setPolygonOffset(!1)}function Ji(P,$,oe,se){if((oe.isScene===!0?oe.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[se.id]===void 0){let it=Ut.has("EXT_color_buffer_half_float")||Ut.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[se.id]=new ti(1,1,{generateMipmaps:!0,type:it?bi:li,minFilter:kr,samples:Math.max(4,Tt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Xt.workingColorSpace})}let w=S.state.transmissionRenderTarget[se.id],$e=se.viewport||we;w.setSize($e.z*N.transmissionResolutionScale,$e.w*N.transmissionResolutionScale);let Ue=N.getRenderTarget(),We=N.getActiveCubeFace(),ct=N.getActiveMipmapLevel();N.setRenderTarget(w),N.getClearColor(A),g=N.getClearAlpha(),g<1&&N.setClearColor(16777215,.5),N.clear(),gt&&et.render(oe);let Mt=N.toneMapping;N.toneMapping=as;let St=se.viewport;if(se.viewport!==void 0&&(se.viewport=void 0),S.setupLightsView(se),Ee===!0&&de.setGlobalState(N.clippingPlanes,se),ms(P,oe,se),vt.updateMultisampleRenderTarget(w),vt.updateRenderTargetMipmap(w),Ut.has("WEBGL_multisampled_render_to_texture")===!1){let it=!1;for(let Ft=0,Qt=$.length;Ft<Qt;Ft++){let en=$[Ft],{object:Jt,geometry:gn,material:Ke,group:xn}=en;if(Ke.side===Kt&&Jt.layers.test(se.layers)){let Yt=Ke.side;Ke.side=Fn,Ke.needsUpdate=!0,gs(Jt,oe,se,gn,Ke,xn),Ke.side=Yt,Ke.needsUpdate=!0,it=!0}}it===!0&&(vt.updateMultisampleRenderTarget(w),vt.updateRenderTargetMipmap(w))}N.setRenderTarget(Ue,We,ct),N.setClearColor(A,g),St!==void 0&&(se.viewport=St),N.toneMapping=Mt}function ms(P,$,oe){let se=$.isScene===!0?$.overrideMaterial:null;for(let re=0,w=P.length;re<w;re++){let $e=P[re],{object:Ue,geometry:We,group:ct}=$e,Mt=$e.material;Mt.allowOverride===!0&&se!==null&&(Mt=se),Ue.layers.test(oe.layers)&&gs(Ue,$,oe,We,Mt,ct)}}function gs(P,$,oe,se,re,w){U!==null&&re.isNodeMaterial&&U.setObject(P,re),P.onBeforeRender(N,$,oe,se,re,w),P.modelViewMatrix.multiplyMatrices(oe.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),re.onBeforeRender(N,$,oe,se,P,w),re.transparent===!0&&re.side===Kt&&re.forceSinglePass===!1?(re.side=Fn,re.needsUpdate=!0,N.renderBufferDirect(oe,$,se,re,P,w),re.side=ni,re.needsUpdate=!0,N.renderBufferDirect(oe,$,se,re,P,w),re.side=Kt):N.renderBufferDirect(oe,$,se,re,P,w),P.onAfterRender(N,$,oe,se,re,w)}function Ai(P){let $=0;for(let oe of P)oe.texture!==null&&$++;return $}function cn(P,$,oe){$.isScene!==!0&&($=nt);let se=xt.get(P),re=S.state.lights,w=S.state.shadowsArray,$e=re.state.version,Ue=pe.getParameters(P,re.state,w,$,oe,S.state.lightProbeGridArray),We=pe.getProgramCacheKey(Ue),ct=se.programs;se.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?$.environment:null,se.fog=$.fog;let Mt=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;se.envMap=z.get(P.envMap||se.environment,Mt),se.envMapRotation=se.environment!==null&&P.envMap===null?$.environmentRotation:P.envMapRotation,ct===void 0&&(P.addEventListener("dispose",Pe),ct=new Map,se.programs=ct,se.programVariants=new Map);let St=ct.get(We);if(St!==void 0){if(se.currentProgram===St&&se.lightsStateVersion===$e)return Yr(P,Ue),St}else Ue.uniforms=pe.getUniforms(P),U!==null&&P.isNodeMaterial&&U.build(P,oe,Ue),P.onBeforeCompile(Ue,N),St=pe.acquireProgram(Ue,We),ct.set(We,St),se.uniforms=Ue.uniforms;let it=se.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(it.clippingPlanes=de.uniform),Yr(P,Ue),se.needsLights=Ko(P),se.lightsStateVersion=$e,se.needsLights&&(it.ambientLightColor.value=re.state.ambient,it.sunLights.value=re.state.sun,it.sunLightShadows.value=re.state.sunShadow,it.directionalLights.value=re.state.directional,it.directionalLightShadows.value=re.state.directionalShadow,it.spotLights.value=re.state.spot,it.spotLightShadows.value=re.state.spotShadow,it.rectAreaLights.value=re.state.rectArea,it.ltc_1.value=re.state.rectAreaLTC1,it.ltc_2.value=re.state.rectAreaLTC2,it.pointLights.value=re.state.point,it.pointLightShadows.value=re.state.pointShadow,it.hemisphereLights.value=re.state.hemi,it.sunShadowMatrix.value=re.state.sunShadowMatrix,it.sunShadowCascade.value=re.state.sunShadowCascade,it.directionalShadowMatrix.value=re.state.directionalShadowMatrix,it.spotLightMatrix.value=re.state.spotLightMatrix,it.spotLightMap.value=re.state.spotLightMap,it.pointShadowMatrix.value=re.state.pointShadowMatrix),se.numLightProbeGrids=Ai(S.state.lightProbeGridArray),se.currentProgram=St,se.uniformsList=null,St}function $o(P,$,oe,se,re){let w=xt.get(P),$e=w.currentProgram.id+","+se+","+re,Ue=w.programVariants.get($e);return Ue===void 0?(Ue=cn(P,$,oe),w.programVariants.set($e,Ue)):(w.currentProgram=Ue,w.uniformsList=null,w.outputColorSpace=se,w.toneMapping=re),Ue}function ji(P){if(P.uniformsList===null){let $=P.currentProgram.getUniforms();P.uniformsList=zo.seqWithValue($.seq,P.uniforms)}return P.uniformsList}function Yr(P,$){let oe=xt.get(P);oe.outputColorSpace=$.outputColorSpace,oe.batching=$.batching,oe.batchingColor=$.batchingColor,oe.instancing=$.instancing,oe.instancingColor=$.instancingColor,oe.instancingMorph=$.instancingMorph,oe.skinning=$.skinning,oe.morphTargets=$.morphTargets,oe.morphNormals=$.morphNormals,oe.morphColors=$.morphColors,oe.morphTargetsCount=$.morphTargetsCount,oe.numClippingPlanes=$.numClippingPlanes,oe.numIntersection=$.numClipIntersection,oe.vertexAlphas=$.vertexAlphas,oe.vertexTangents=$.vertexTangents,oe.toneMapping=$.toneMapping}function Jo(P,$,oe,se,re){$.isScene!==!0&&($=nt),vt.resetTextureUnits();let w=$.fog,$e=se.isMeshStandardMaterial||se.isMeshLambertMaterial||se.isMeshPhongMaterial?$.environment:null,Ue=te===null?N.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:Xt.workingColorSpace,We=se.isMeshStandardMaterial||se.isMeshLambertMaterial&&!se.envMap||se.isMeshPhongMaterial&&!se.envMap,ct=z.get(se.envMap||$e,We),Mt=se.vertexColors===!0&&!!oe.attributes.color&&oe.attributes.color.itemSize===4,St=!!oe.attributes.tangent&&(!!se.normalMap||se.anisotropy>0),it=!!oe.morphAttributes.position,Ft=!!oe.morphAttributes.normal,Qt=!!oe.morphAttributes.color,en=as;se.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(en=N.toneMapping);let Jt=oe.morphAttributes.position||oe.morphAttributes.normal||oe.morphAttributes.color,gn=Jt!==void 0?Jt.length:0,Ke=xt.get(se),xn=S.state.lights;if(Ee===!0&&(qe===!0||P!==ne)){let on=P===ne&&se.id===Q;de.setState(se,P,on)}let Yt=!1,Fi=!1;se.version===Ke.__version?Ke.needsLights&&Ke.lightsStateVersion!==xn.state.version||re.isBatchedMesh&&Ke.batching===!1||!re.isBatchedMesh&&Ke.batching===!0||re.isBatchedMesh&&Ke.batchingColor===!0&&re._colorsTexture===null||re.isBatchedMesh&&Ke.batchingColor===!1&&re._colorsTexture!==null||re.isInstancedMesh&&Ke.instancing===!1||!re.isInstancedMesh&&Ke.instancing===!0||re.isSkinnedMesh&&Ke.skinning===!1||!re.isSkinnedMesh&&Ke.skinning===!0||re.isInstancedMesh&&Ke.instancingColor===!0&&re.instanceColor===null||re.isInstancedMesh&&Ke.instancingColor===!1&&re.instanceColor!==null||re.isInstancedMesh&&Ke.instancingMorph===!0&&re.morphTexture===null||re.isInstancedMesh&&Ke.instancingMorph===!1&&re.morphTexture!==null||Ke.envMap!==ct||se.fog===!0&&Ke.fog!==w||Ke.numClippingPlanes!==void 0&&(Ke.numClippingPlanes!==de.numPlanes||Ke.numIntersection!==de.numIntersection)||Ke.vertexAlphas!==Mt||Ke.vertexTangents!==St||Ke.morphTargets!==it||Ke.morphNormals!==Ft||Ke.morphColors!==Qt||Ke.morphTargetsCount!==gn||Ke.numLightProbeGrids!==Ai(S.state.lightProbeGridArray)?Yt=!0:(Ke.outputColorSpace!==Ue||Ke.toneMapping!==en)&&(Fi=!0):(Yt=!0,Ke.__version=se.version);let Nn=Ke.currentProgram;(Yt===!0||Fi===!0)&&(Nn=Fi===!0?$o(se,$,re,Ue,en):cn(se,$,re),U&&se.isNodeMaterial&&U.onUpdateProgram(se,Nn,Ke));let Os=!1,Ki=!1,xs=!1,Wt=Nn.getUniforms(),wn=Ke.uniforms;if(Re.useProgram(Nn.program)&&(Os=!0,Ki=!0,xs=!0),se.id!==Q&&(Q=se.id,Ki=!0),Os||ne!==P){Re.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),Wt.setValue(j,"projectionMatrix",P.projectionMatrix),Wt.setValue(j,"viewMatrix",P.matrixWorldInverse);let En=Wt.map.cameraPosition;En!==void 0&&En.setValue(j,Ge.setFromMatrixPosition(P.matrixWorld)),Tt.logarithmicDepthBuffer&&Wt.setValue(j,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(se.isMeshPhongMaterial||se.isMeshToonMaterial||se.isMeshLambertMaterial||se.isMeshBasicMaterial||se.isMeshStandardMaterial||se.isShaderMaterial)&&Wt.setValue(j,"isOrthographic",P.isOrthographicCamera===!0),ne!==P&&(ne=P,Ki=!0,xs=!0)}if(Ke.needsLights&&(xn.state.sunShadowMap.length>0&&Wt.setValue(j,"sunShadowMap",xn.state.sunShadowMap,vt),xn.state.directionalShadowMap.length>0&&Wt.setValue(j,"directionalShadowMap",xn.state.directionalShadowMap,vt),xn.state.spotShadowMap.length>0&&Wt.setValue(j,"spotShadowMap",xn.state.spotShadowMap,vt),xn.state.pointShadowMap.length>0&&Wt.setValue(j,"pointShadowMap",xn.state.pointShadowMap,vt)),re.isSkinnedMesh){Wt.setOptional(j,re,"bindMatrix"),Wt.setOptional(j,re,"bindMatrixInverse");let on=re.skeleton;on&&(on.boneTexture===null&&on.computeBoneTexture(),Wt.setValue(j,"boneTexture",on.boneTexture,vt))}re.isBatchedMesh&&(Wt.setOptional(j,re,"batchingTexture"),Wt.setValue(j,"batchingTexture",re._matricesTexture,vt),Wt.setOptional(j,re,"batchingIdTexture"),Wt.setValue(j,"batchingIdTexture",re._indirectTexture,vt),Wt.setOptional(j,re,"batchingColorTexture"),re._colorsTexture!==null&&Wt.setValue(j,"batchingColorTexture",re._colorsTexture,vt));let fi=oe.morphAttributes;if((fi.position!==void 0||fi.normal!==void 0||fi.color!==void 0)&&q.update(re,oe,Nn),(Ki||Ke.receiveShadow!==re.receiveShadow)&&(Ke.receiveShadow=re.receiveShadow,Wt.setValue(j,"receiveShadow",re.receiveShadow)),(se.isMeshStandardMaterial||se.isMeshLambertMaterial||se.isMeshPhongMaterial)&&se.envMap===null&&$.environment!==null&&(wn.envMapIntensity.value=$.environmentIntensity),wn.dfgLUT!==void 0&&(wn.dfgLUT.value=E2()),Ki){if(Wt.setValue(j,"toneMappingExposure",N.toneMappingExposure),Ke.needsLights&&jo(wn,xs),w&&se.fog===!0&&ke.refreshFogUniforms(wn,w),ke.refreshMaterialUniforms(wn,se,Ie,rt,S.state.transmissionRenderTarget[P.id]),Ke.needsLights&&Ke.numLightProbeGrids>0){let on=C,En=0;for(let di of S.state.lightProbeGridArray)di.texture!==null&&(on.textures[En]=di.texture,on.min[En]=di.boundingBox.min,on.max[En]=di.boundingBox.max,on.resolution[En]=di.resolution,on.intensity[En]=di.intensity,En++);for(let di in on)on[di].length=En;wn.probesSH.value=on.textures,wn.probesMin.value=on.min,wn.probesMax.value=on.max,wn.probesResolution.value=on.resolution,wn.probesIntensity.value=on.intensity}zo.upload(j,ji(Ke),wn,vt)}if(se.isShaderMaterial&&se.uniformsNeedUpdate===!0&&(zo.upload(j,ji(Ke),wn,vt),se.uniformsNeedUpdate=!1),se.isSpriteMaterial&&Wt.setValue(j,"center",re.center),Wt.setValue(j,"modelViewMatrix",re.modelViewMatrix),Wt.setValue(j,"normalMatrix",re.normalMatrix),Wt.setValue(j,"modelMatrix",re.matrixWorld),se.uniformsGroups!==void 0){let on=se.uniformsGroups;for(let En=0,di=on.length;En<di;En++){let ml=on[En];Ve.update(ml,Nn),Ve.bind(ml,Nn)}}return Nn}function jo(P,$){P.ambientLightColor.needsUpdate=$,P.sunLights.needsUpdate=$,P.sunLightShadows.needsUpdate=$,P.directionalLights.needsUpdate=$,P.directionalLightShadows.needsUpdate=$,P.pointLights.needsUpdate=$,P.pointLightShadows.needsUpdate=$,P.spotLights.needsUpdate=$,P.spotLightShadows.needsUpdate=$,P.rectAreaLights.needsUpdate=$,P.hemisphereLights.needsUpdate=$}function Ko(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return te},this.setRenderTargetTextures=function(P,$,oe){let se=xt.get(P);se.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,se.__autoAllocateDepthBuffer===!1&&(se.__useRenderToTexture=!1),xt.get(P.texture).__webglTexture=$,xt.get(P.depthTexture).__webglTexture=se.__autoAllocateDepthBuffer?void 0:oe,se.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,$){let oe=xt.get(P);oe.__webglFramebuffer=$,oe.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(P,$=0,oe=0){te=P,Z=$,X=oe;let se=null,re=!1,w=!1;if(P){let Ue=xt.get(P);if(Ue.__useDefaultFramebuffer!==void 0){Re.bindFramebuffer(j.FRAMEBUFFER,Ue.__webglFramebuffer),we.copy(P.viewport),Fe.copy(P.scissor),ce=P.scissorTest,Re.viewport(we),Re.scissor(Fe),Re.setScissorTest(ce),Q=-1;return}else if(Ue.__webglFramebuffer===void 0)vt.setupRenderTarget(P);else if(Ue.__hasExternalTextures)vt.rebindTextures(P,xt.get(P.texture).__webglTexture,xt.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let Mt=P.depthTexture;if(Ue.__boundDepthTexture!==Mt){if(Mt!==null&&xt.has(Mt)&&(P.width!==Mt.image.width||P.height!==Mt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");vt.setupDepthRenderbuffer(P)}}let We=P.texture;(We.isData3DTexture||We.isDataArrayTexture||We.isCompressedArrayTexture)&&(w=!0);let ct=xt.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(ct[$])?se=ct[$][oe]:se=ct[$],re=!0):P.samples>0&&vt.useMultisampledRTT(P)===!1?se=xt.get(P).__webglMultisampledFramebuffer:Array.isArray(ct)?se=ct[oe]:se=ct,we.copy(P.viewport),Fe.copy(P.scissor),ce=P.scissorTest}else we.copy(ut).multiplyScalar(Ie).round(),Fe.copy(Et).multiplyScalar(Ie).round(),ce=Rt;if(oe!==0&&(se=F),Re.bindFramebuffer(j.FRAMEBUFFER,se)&&Re.drawBuffers(P,se),Re.viewport(we),Re.scissor(Fe),Re.setScissorTest(ce),re){let Ue=xt.get(P.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ue.__webglTexture,oe)}else if(w){let Ue=$;for(let We=0;We<P.textures.length;We++){let ct=xt.get(P.textures[We]);j.framebufferTextureLayer(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0+We,ct.__webglTexture,oe,Ue)}}else if(P!==null&&oe!==0){let Ue=xt.get(P.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,Ue.__webglTexture,oe)}Q=-1};function Ri(P){let $=xt.get(P);return($.__readFormat!==P.format||$.__readType!==P.type)&&($.__readFormat=P.format,$.__readType=P.type,$.__formatReadable=Tt.textureFormatReadable(P.format),$.__typeReadable=Tt.textureTypeReadable(P.type)),$}this.readRenderTargetPixels=function(P,$,oe,se,re,w,$e,Ue=0){if(!(P&&P.isWebGLRenderTarget)){_t("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let We=xt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&$e!==void 0&&(We=We[$e]),Array.isArray(We)&&(We=We[0]),We){let ct=Re.getBoundFramebuffer(j.READ_FRAMEBUFFER);Re.bindFramebuffer(j.READ_FRAMEBUFFER,We);try{let Mt=P.textures[Ue],St=Mt.format,it=Mt.type;P.textures.length>1&&j.readBuffer(j.COLOR_ATTACHMENT0+Ue);let Ft=Ri(Mt);if(Ft.__formatReadable===!1){_t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ft.__typeReadable===!1){_t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=P.width-se&&oe>=0&&oe<=P.height-re&&j.readPixels($,oe,se,re,Te.convert(St),Te.convert(it),w)}finally{Re.bindFramebuffer(j.READ_FRAMEBUFFER,ct)}}},this.readRenderTargetPixelsAsync=async function(P,$,oe,se,re,w,$e,Ue=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let We=xt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&$e!==void 0&&(We=We[$e]),Array.isArray(We)&&(We=We[0]),We)if($>=0&&$<=P.width-se&&oe>=0&&oe<=P.height-re){let ct=Re.getBoundFramebuffer(j.READ_FRAMEBUFFER);Re.bindFramebuffer(j.READ_FRAMEBUFFER,We);let Mt=P.textures[Ue],St=Mt.format,it=Mt.type;P.textures.length>1&&j.readBuffer(j.COLOR_ATTACHMENT0+Ue);let Ft=Ri(Mt);if(Ft.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ft.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Qt=j.createBuffer();j.bindBuffer(j.PIXEL_PACK_BUFFER,Qt),j.bufferData(j.PIXEL_PACK_BUFFER,w.byteLength,j.STREAM_READ),j.readPixels($,oe,se,re,Te.convert(St),Te.convert(it),0),j.bindBuffer(j.PIXEL_PACK_BUFFER,null),Re.bindFramebuffer(j.READ_FRAMEBUFFER,ct);let en=j.fenceSync(j.SYNC_GPU_COMMANDS_COMPLETE,0);return j.flush(),await J0(j,en,4),j.bindBuffer(j.PIXEL_PACK_BUFFER,Qt),j.getBufferSubData(j.PIXEL_PACK_BUFFER,0,w),j.bindBuffer(j.PIXEL_PACK_BUFFER,null),j.deleteBuffer(Qt),j.deleteSync(en),w}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,$=null,oe=0){let se=Math.pow(2,-oe),re=Math.floor(P.image.width*se),w=Math.floor(P.image.height*se),$e=$!==null?$.x:0,Ue=$!==null?$.y:0;vt.setTexture2D(P,0),Re.activeTexture(j.TEXTURE0),j.copyTexSubImage2D(j.TEXTURE_2D,oe,0,0,$e,Ue,re,w),Re.unbindTexture()},this.copyTextureToTexture=function(P,$,oe=null,se=null,re=0,w=0){let $e,Ue,We,ct,Mt,St,it,Ft,Qt,en=P.isCompressedTexture?P.mipmaps[w]:P.image;if(oe!==null)$e=oe.max.x-oe.min.x,Ue=oe.max.y-oe.min.y,We=oe.isBox3?oe.max.z-oe.min.z:1,ct=oe.min.x,Mt=oe.min.y,St=oe.isBox3?oe.min.z:0;else{let Wt=Math.pow(2,-re);$e=Math.floor(P.width*Wt),Ue=Math.floor(P.height*Wt),P.isDataArrayTexture?We=en.depth:P.isData3DTexture?We=Math.floor(en.depth*Wt):We=1,ct=0,Mt=0,St=0}se!==null?(it=se.x,Ft=se.y,Qt=se.z):(it=0,Ft=0,Qt=0);let Jt=Te.convert($.format),gn=Te.convert($.type),Ke;$.isData3DTexture?(vt.setTexture3D($,0),Ke=j.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(vt.setTexture2DArray($,0),Ke=j.TEXTURE_2D_ARRAY):(vt.setTexture2D($,0),Ke=j.TEXTURE_2D),Re.activeTexture(j.TEXTURE0),Re.pixelStorei(j.UNPACK_FLIP_Y_WEBGL,$.flipY),Re.pixelStorei(j.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),Re.pixelStorei(j.UNPACK_ALIGNMENT,$.unpackAlignment);let xn=Re.getParameter(j.UNPACK_ROW_LENGTH),Yt=Re.getParameter(j.UNPACK_IMAGE_HEIGHT),Fi=Re.getParameter(j.UNPACK_SKIP_PIXELS),Nn=Re.getParameter(j.UNPACK_SKIP_ROWS),Os=Re.getParameter(j.UNPACK_SKIP_IMAGES);Re.pixelStorei(j.UNPACK_ROW_LENGTH,en.width),Re.pixelStorei(j.UNPACK_IMAGE_HEIGHT,en.height),Re.pixelStorei(j.UNPACK_SKIP_PIXELS,ct),Re.pixelStorei(j.UNPACK_SKIP_ROWS,Mt),Re.pixelStorei(j.UNPACK_SKIP_IMAGES,St);let Ki=P.isDataArrayTexture||P.isData3DTexture,xs=$.isDataArrayTexture||$.isData3DTexture;if(P.isDepthTexture){let Wt=xt.get(P),wn=xt.get($),fi=xt.get(Wt.__renderTarget),on=xt.get(wn.__renderTarget);Re.bindFramebuffer(j.READ_FRAMEBUFFER,fi.__webglFramebuffer),Re.bindFramebuffer(j.DRAW_FRAMEBUFFER,on.__webglFramebuffer);for(let En=0;En<We;En++)Ki&&(j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,xt.get(P).__webglTexture,re,St+En),j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,xt.get($).__webglTexture,w,Qt+En)),j.blitFramebuffer(ct,Mt,ct+$e,Mt+Ue,it,Ft,it+$e,Ft+Ue,j.DEPTH_BUFFER_BIT,j.NEAREST);Re.bindFramebuffer(j.READ_FRAMEBUFFER,null),Re.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else if(re!==0||P.isRenderTargetTexture||xt.has(P)){let Wt=xt.get(P),wn=xt.get($);Re.bindFramebuffer(j.READ_FRAMEBUFFER,H),Re.bindFramebuffer(j.DRAW_FRAMEBUFFER,W);for(let fi=0;fi<We;fi++)Ki?j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,Wt.__webglTexture,re,St+fi):j.framebufferTexture2D(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,Wt.__webglTexture,re),xs?j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,wn.__webglTexture,w,Qt+fi):j.framebufferTexture2D(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,wn.__webglTexture,w),re!==0?j.blitFramebuffer(ct,Mt,ct+$e,Mt+Ue,it,Ft,it+$e,Ft+Ue,j.COLOR_BUFFER_BIT,j.NEAREST):xs?j.copyTexSubImage3D(Ke,w,it,Ft,Qt+fi,ct,Mt,$e,Ue):j.copyTexSubImage2D(Ke,w,it,Ft,ct,Mt,$e,Ue);Re.bindFramebuffer(j.READ_FRAMEBUFFER,null),Re.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else xs?P.isDataTexture||P.isData3DTexture?j.texSubImage3D(Ke,w,it,Ft,Qt,$e,Ue,We,Jt,gn,en.data):$.isCompressedArrayTexture?j.compressedTexSubImage3D(Ke,w,it,Ft,Qt,en.width,en.height,We,Jt,en.data):j.texSubImage3D(Ke,w,it,Ft,Qt,$e,Ue,We,Jt,gn,en):P.isDataTexture?j.texSubImage2D(j.TEXTURE_2D,w,it,Ft,$e,Ue,Jt,gn,en.data):P.isCompressedTexture?j.compressedTexSubImage2D(j.TEXTURE_2D,w,it,Ft,en.width,en.height,Jt,en.data):j.texSubImage2D(j.TEXTURE_2D,w,it,Ft,$e,Ue,Jt,gn,en);Re.pixelStorei(j.UNPACK_ROW_LENGTH,xn),Re.pixelStorei(j.UNPACK_IMAGE_HEIGHT,Yt),Re.pixelStorei(j.UNPACK_SKIP_PIXELS,Fi),Re.pixelStorei(j.UNPACK_SKIP_ROWS,Nn),Re.pixelStorei(j.UNPACK_SKIP_IMAGES,Os),w===0&&$.generateMipmaps===!0&&$.mipmapsAutoUpdate===!0&&j.generateMipmap(Ke),Re.unbindTexture()},this.initRenderTarget=function(P){xt.get(P).__webglFramebuffer===void 0&&vt.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?vt.setTextureCube(P,0):P.isData3DTexture?vt.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?vt.setTexture2DArray(P,0):vt.setTexture2D(P,0),Re.unbindTexture()},this.resetState=function(){Z=0,X=0,te=null,Re.reset(),He.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Xt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Xt._getUnpackColorSpace()}};function il(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new bn;l.morphTargetsRelative=a;let h=0;for(let f=0;f<i.length;++f){let u=i[f],p=0,y=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in u.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(u.attributes[m]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in u.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[m].length!==i[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;o[m]===void 0&&(o[m]=[]),o[m].push(u.morphAttributes[m]),y++}if(y!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=u.index.count;else if(u.attributes.position!==void 0)m=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;l.addGroup(h,m,f),h+=m}}if(t){let f=0,u=[];for(let p=0;p<i.length;++p){let y=i[p].index;for(let m=0;m<y.count;++m)u.push(y.getX(m)+f);f+=i[p].attributes.position.count}l.setIndex(u)}for(let f in r){let u=Bp(r[f]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;l.setAttribute(f,u)}for(let f in o){let u=o[f][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[f]=[];for(let p=0;p<u;++p){let y=[];for(let T=0;T<o[f].length;++T)y.push(o[f][T][p]);let m=Bp(y);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;l.morphAttributes[f].push(m)}}}return l}function Bp(i){let e,t,n,s=-1,r=0;for(let h=0;h<i.length;++h){let f=i[h];if(e===void 0&&(e=f.array.constructor),e!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=f.itemSize),t!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=f.normalized),n!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=f.isInterleavedBufferAttribute?ii:f.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=f.count*t}let o=new e(r),a=new Pn(o,t,n),l=0;for(let h=0;h<i.length;++h){let f=i[h];if(f.isInterleavedBufferAttribute){let u=l/t;for(let p=0,y=f.count;p<y;p++)for(let m=0;m<t;m++){let T=f.getComponent(p,m);a.setComponent(p+u,m,T)}}else o.set(f.array,l);l+=f.count*t}return s!==void 0&&(a.gpuType=s),a}var T2=new Float64Array(1),Jb=new Int32Array(T2.buffer);var me={white:16775920,belly:16773078,yellow:16766556,red:15747390,beak:16754726,leg:16091692,ink:2827312,black:4537170,shell:16773596,wood:12154431,gold:16762170,coat:16767078,feather:15974468,hair:4928812,blue:5223656,green:8177242},wt=(i,e,t,n=0)=>{let s=Math.sin(i*127.1+e*311.7+t*74.7+n*19.3)*43758.5453;return s-Math.floor(s)};function A2(i,e={}){return new Tn({color:i,roughness:.72,metalness:0,flatShading:!0,vertexColors:!0,...e})}function Xe(i,e,{jitter:t=.03,tint:n=.05,extra:s}={}){let r=i.index?i.toNonIndexed():i,o=r.attributes.position,a=new Float32Array(o.count*3);for(let h=0;h<o.count;h++){let[f,u,p]=[o.getX(h),o.getY(h),o.getZ(h)].map(y=>Math.round(y*1e3)/1e3);o.setXYZ(h,f+(wt(f,u,p,1)-.5)*t,u+(wt(f,u,p,2)-.5)*t,p+(wt(f,u,p,3)-.5)*t)}for(let h=0;h<o.count;h+=3){let f=1-wt(o.getX(h),o.getY(h+1),o.getZ(h+2),4)*n;for(let u=0;u<9;u++)a[h*3+u]=f}r.setAttribute("color",new Pn(a,3)),r.computeVertexNormals();let l=new Pt(r,A2(e,s));return l.castShadow=l.receiveShadow=!0,l}var I=(i,e,t,n,s=0,r=0,o=0)=>(i.position.set(e,t,n),i.rotation.set(s,r,o),i),ve=(i,e,t,n,s={})=>Xe(new pn(1,s.detail??2).scale(i,e,t),n,s),Vr=(i,e,t=11,n={})=>Xe(new _i(i.map(([s,r])=>new be(s,r)),t),e,n),mn=(i,e,t,n,s)=>Xe(new Qs(i,e,t),n,s),Le=(i,e,t,n,s)=>Xe(new ai(i,e,t),n,{jitter:.01,...s}),Ct=(i,e,t,n,s=6)=>{let[r,o]=[new J(...i),new J(...e)],a=Xe(new lt(t,t,r.distanceTo(o),s),n,{jitter:0});return a.position.copy(r).lerp(o,.5),a.quaternion.setFromUnitVectors(new J(0,1,0),o.sub(r).normalize()),a};function an(i,e,t=.18){return new Pt(new vi(i,24,16),new Tn({color:e,roughness:t}))}function ci(i,e,t){i.updateMatrixWorld(!0);let n=new Nr(new J(e,t,9),new J(0,0,-1)).intersectObject(i,!0)[0];return n?n.point.z:0}var Ls=null,Of=(i=0)=>Ls?.act==="walk"?Math.sin((Ls.t+i)*Math.PI*2):0;function kh(i=1){let e=new zt;return e.add(I(ve(.13,.17,.09,me.red,{detail:1}),0,.03,.15),I(ve(.15,.22,.1,me.red,{detail:1}),0,.09,0),I(ve(.12,.16,.09,me.red,{detail:1}),0,.02,-.16)),e.scale.setScalar(i),e}function Gr(i,e,t,{gap:n=.24,eye:s=.075,s:r=1,lens:o=0,wattle:a=!0}={}){for(let u of[-n,n]){let p=ci(e,u,t),y=I(new zt,u,t,p);if(y.userData={part:"eye"},o){let m=an(o,16777215,.35);m.scale.z=.5,y.add(m,I(an(o*.62,me.ink),u*-.06,0,o*.24),I(an(o*.2,16777215),u*-.06-o*.2,o*.24,o*.8))}else{let m=an(s,me.ink);m.scale.set(.9,1.15,.6),y.add(m,I(an(s*.3,16777215),-s*.25,s*.45,s*.5))}i.add(y),i.add(I(ve(.09*r,.05*r,.03,16757665,{detail:1}),u*1.45,t-.17*r,ci(e,u*1.45,t-.17*r)))}let l=t-.13*r,h=ci(e,0,l),f=mn(.13*r,.3*r,4,me.beak,{jitter:0});f.scale.y=1,f.scale.x=1.15,i.add(I(f,0,l,h+.09*r,Math.PI/2,0,0)),a&&i.add(I(ve(.065*r,.12*r,.05*r,me.red,{detail:1}),0,l-.17*r,h+.05*r))}function An(i,e,t=0){let n=new zt,s=-e;n.add(Ct([0,0,0],[0,s+.06,0],.045,me.leg));for(let o of[-.6,0,.6])n.add(Ct([0,s+.05,0],[Math.sin(o)*.24,s+.035,Math.cos(o)*.24],.04,me.leg,5));n.add(Ct([0,s+.05,0],[0,s+.035,-.13],.035,me.leg,5));let r=i<0?0:.5;return n.userData={part:"leg",side:i<0?-1:1,top:e},I(n,i,e+Math.max(0,Of(r+.25))*.13,t,-Of(r)*.75)}function Ui(i,e,t,n,{s=1,lift:r=0,color:o=me.feather}={}){let a=new zt;return[[0,0,.34],[-.13,-.1,.27],[-.24,-.17,.2]].forEach(([l,h,f],u)=>{a.add(I(ve(.09,f,.16,o,{detail:1}),.02*u,h-.12,l,.35+u*.12,0,0))}),a.scale.setScalar(s),a.userData={part:"wing",side:i},I(a,i*e,t,n,0,0,i*(.28+r*2.1+Math.abs(Of())*.35+(Ls?.act==="happy"?.5+Ls.t*.7:0)))}function or(i,e,t,n=me.black,s=1){let r=new zt;return[-.75,-.38,0,.38,.75].forEach((o,a)=>{let l=ve(.1,.42-Math.abs(o)*.12,.055,n,{detail:1});l.position.set(Math.sin(o)*.3,Math.cos(o)*.3,-.02*Math.abs(a-2)),l.rotation.z=-o,r.add(l)}),r.scale.setScalar(s),r.userData={part:"tail"},I(r,i,e,t,-.75,0,0)}var ar="",Go=i=>{ar=Wp[i]?i:""},Wp={none:()=>new zt,party(){let i=new zt;for(let e=0;e<5;e++){let t=n=>.42*(1-n);i.add(I(Xe(new lt(t((e+1)/5)+.001,t(e/5),.19,9),e%2?me.gold:me.blue,{jitter:0}),0,.19*(e+.5),0))}return i.add(I(ve(.12,.12,.12,me.red,{detail:1}),0,.98,0)),i},santa(){let i=new zt;return i.add(I(Xe(new Vn(.43,.12,6,12),16777215,{jitter:.03}),0,0,0,Math.PI/2),lr([[.43,0],[.4,.22],[.3,.45],[.2,.58],[0,.62]],me.red,.02,10)),i.add(qn([.08,.52,0],[.5,.48,.05],.2,.13,me.red),qn([.48,.5,.05],[.72,.16,.1],.14,.07,me.red),I(ve(.15,.15,.15,16777215,{detail:1}),.74,.06,.1)),i},wealth(){let i=new zt,e={jitter:0,extra:{metalness:.3,roughness:.35}};i.add(lr([[.44,-.04],[.46,.24],[.4,.3]],me.red,0,12),lr([[.36,.24],[.37,.5],[.28,.62],[0,.66]],13185068,0,12));for(let[t,n]of[[.455,0],[.45,.26]])i.add(I(Xe(new Vn(t,.045,6,14),me.gold,e),0,n,0,Math.PI/2));i.add(I(ve(.2,.09,.08,me.gold,e),0,.12,.46),I(ve(.09,.1,.08,16767336,e),0,.19,.46),I(ve(.075,.075,.06,me.red,{detail:1}),0,.42,.37));for(let t of[-1,1])i.add(Ct([t*.4,.2,-.08],[t*.68,.24,-.08],.035,me.gold),I(ve(.3,.13,.04,me.gold,e),t*.86,.27,-.08,0,0,t*.12),I(ve(.23,.085,.05,me.red,{jitter:0}),t*.86,.27,-.07,0,0,t*.12));return i}};function us(i,e,t,n,s,r,o=0){if(!ar)return I(kh(i),e,t,n,o);let a=Wp[ar]();return a.scale.setScalar(r),I(a,e,s,n,o-.06)}function Xp(){let i=new zt;for(let e=0;e<14;e++){let t=e/14*Math.PI*2,n=Math.PI/7,s=Xe(new lt(.84,.6,1.08,1,1,!0,t,n),e%2?me.red:16777215,{jitter:0,extra:{side:Kt}});i.add(I(s,0,.56,0))}return i.add(I(Xe(new Vn(.85,.065,6,14),me.red,{jitter:0}),0,1.1,0,Math.PI/2,0,Math.PI/14)),i.add(I(Xe(new lt(.33,.33,.05,12),me.gold,{jitter:0}),0,.57,.77,Math.PI/2-.2),I(cr(.21,me.red),0,.575,.8,-.2)),i}function Hp(i,e,t,n=1){let s=ci(e,.2*n,t)+.06*n;for(let r of[-.22*n,.22*n]){let o=Xe(new lt(.2*n,.17*n,.07*n,7),me.ink,{jitter:0,extra:{roughness:.15}});i.add(I(o,r,t,s,Math.PI/2,0,0)),i.add(I(Le(.1*n,.025*n,.01,10475775),r-.03*n,t+.07*n,s+.04*n,0,0,.6)),i.add(Ct([Math.sign(r)*.4*n,t+.05*n,s-.02],[Math.sign(r)*.53*n,t+.06*n,e.position.z],.025*n,me.ink))}i.add(I(Le(.16*n,.05*n,.05*n,me.ink),0,t+.05*n,s))}function Gp(i,e,t,n,s){let r=new zt;return e.position.set(-t,-n,-s),r.add(e),r.userData={part:i},I(r,t,n,s)}var Vo={egg(){let i=new zt,e=new zt,t=I(ve(.56,.68,.54,me.yellow),0,.86,0);if(e.add(t),ar)e.add(us(.72,0,1.53,0,1.31,.98));else{let o=new _i([[.6,1.24],[.61,1.36],[.5,1.6],[.3,1.78],[0,1.86]].map(([l,h])=>new be(l,h)),14),a=o.attributes.position;for(let l=0;l<a.count;l++)a.getY(l)<1.3&&a.setY(l,1.27+(Math.floor(l/5)%2?.1:-.1));e.add(I(Xe(o,me.shell,{jitter:.015,extra:{side:Kt}}),.03,.05,-.05,-.12,0,-.07))}let n=[[0,.02],[.36,.06],[.6,.26],[.71,.52],[.7,.78]],s=new _i(n.map(([o,a])=>new be(o,a)),14),r=s.attributes.position;for(let o=0;o<r.count;o++)r.getY(o)>.7&&r.setY(o,.74+(Math.floor(o/n.length)%2?.17:-.09));return i.add(Xe(s,me.shell,{jitter:.015,extra:{side:Kt}})),Gr(e,t,1.08,{gap:.21,lens:.155,s:.82,wattle:!1}),[[.24,.74],[.3,.6],[.2,.48],[.27,.34]].reduce((o,a)=>{let l=([h,f])=>[h,f,ci(i,h,f)+.004];return i.add(Ct(l(o),l(a),.013,12163704,4)),a}),i.add(Gp("sit",e,0,.5,0)),i.userData.seated=!0,i},chick(){let i=new zt,e=new zt,t=I(ve(.45,.42,.42,16768870),0,1.36,.08);if(e.add(t),ar)e.add(us(.62,0,1.76,.08,1.6,.88));else for(let n of[-.55,-.05,.45])e.add(Ct([n*.08,1.74,.06],[n*.2,1.93,.04],.02,me.hair,4),Ct([n*.2,1.93,.04],[n*.48,2.05,.08],.015,me.hair,4));return Hp(e,t,1.42,.84),e.add(I(mn(.1,.22,4,me.beak,{jitter:0}),0,1.25,ci(t,0,1.25)+.07,Math.PI/2)),i.add(I(ve(.5,.46,.5,me.yellow),0,.78,0),Gp("neck",e,0,1.05,.05)),i.add(Ui(-1,.47,.92,0,{s:.62,color:16172087,lift:.12}),Ui(1,.47,.92,0,{s:.62,color:16172087,lift:.12})),i.add(or(0,.92,-.4,16172087,.34),An(-.17,.42),An(.17,.42)),i.userData.waddle=.17,i},noodle(){let i=new zt,e=I(ve(.46,.42,.42,me.yellow),0,1.75,0);return i.add(e,lr([[.15,0],[.11,.25],[.11,.5],[.16,.72]],me.yellow,.86,8)),i.add(I(ve(.48,.34,.44,me.yellow),0,.72,0),us(.72,0,2.17,0,1.97,.93)),i.add(Ui(-1,.46,.86,0,{s:.68,color:me.yellow,lift:.18}),Ui(1,.46,.86,0,{s:.68,color:me.yellow,lift:.18}),An(-.18,.5),An(.18,.5)),Gr(i,e,1.8,{gap:.17,eye:.065,s:.85}),i.add(or(0,.84,-.36,me.yellow,.42)),i},cool(){let i=new zt,e=lr([[0,0],[.36,.02],[.6,.2],[.64,.45],[.55,.72],[.49,.95],[.5,1.18],[.43,1.42],[.24,1.58],[0,1.62]],me.coat,.48,12);if(i.add(e,or(0,.95,-.5,me.feather,.45),An(-.22,.52),An(.22,.52)),ar)i.add(us(1,0,2.1,0,1.92,1));else for(let[t,n,s,r]of[[0,.3,.5,.35],[0,.12,.72,.12],[.02,-.08,.78,-.12],[0,-.28,.6,-.45],[-.17,.2,.42,.2],[.17,.2,.46,.2],[-.2,0,.5,0],[.2,0,.56,0],[-.17,-.2,.46,-.3],[.18,-.2,.46,-.3],[-.32,.06,.28,.1],[.32,.06,.3,.1]])i.add(I(mn(.17,s,4,me.hair,{jitter:.03,tint:.16}),t*1.12+.03,2-Math.abs(t)*.45-Math.abs(n)*.3+s*.36,n,r,.5,-t*1.5-.12));Hp(i,e,1.66,.98),i.add(I(mn(.12,.26,4,me.beak,{jitter:0}),0,1.44,ci(e,0,1.44)+.08,Math.PI/2));for(let t of[-1,1]){let n=new zt,s=(r,o,a,l)=>{let h=qn(r,o,a,a*.75,l);return h.scale.z=.6,h};n.add(s([0,.04,0],[t*.3,-.26,.02],.13,me.feather),I(ve(.13,.13,.1,me.feather,{detail:1}),t*.31,-.27,.02),s([t*.31,-.27,.02],[t*.06,-.46,.2],.12,me.feather));for(let r of[-.05,.03,.1])n.add(Ct([t*.08,-.45,.2],[t*-.03,-.49-r,.27],.035,me.feather,5));n.userData={part:"wing",side:t},i.add(I(n,t*.47,1.3,0))}return i},puff(){let i=new zt,e=I(ve(.98,.76,.8,me.coat),0,1.13,0);return i.add(e,us(.95,0,1.92,0,1.76,1.15),Ui(-1,.93,1.2,0,{s:.95,lift:.12}),Ui(1,.93,1.2,0,{s:.95,lift:.12})),i.add(or(.2,1.5,-.62,me.coat,.8),An(-.3,.5),An(.3,.5)),Gr(i,e,1.28,{gap:.36,lens:.23,s:1.15}),i},tall(){let i=new zt,e=lr([[0,0],[.42,.03],[.66,.24],[.68,.5],[.52,.78],[.38,1.05],[.34,1.4],[.34,1.7],[.28,1.95],[.14,2.09],[0,2.12]],me.coat,.44,12);return i.add(e,us(.95,0,2.58,0,2.31,.76),Ui(-1,.62,1.12,0),Ui(1,.62,1.12,0),or(.12,1.16,-.52,me.black,1.05),An(-.24,.55),An(.24,.55)),Gr(i,e,2.12,{gap:.17,s:.95}),i},runner(){let i=new zt,e=new zt,t=I(ve(.56,.52,.86,me.coat),0,1.1,-.1),n=Vr([[.42,0],[.33,.35],[.27,.7],[.29,.95],[.25,1.15],[.12,1.28],[0,1.3]],me.coat,10);I(n,0,1.18,.38,.38),e.add(t,n,us(.95,0,2.42,.86,2.3,.68,.3),Ui(-1,.52,1.36,.05,{s:1.1,lift:.3}),Ui(1,.52,1.36,.05,{s:1.1,lift:.3}),or(0,1.35,-.84,me.black,1.1));for(let s of[-.24,.24]){let r=an(.15,16777215,.35);e.add(I(r,s,2.12,.92)),e.add(I(an(.09,me.ink),s*1.32,2.13,.99),I(an(.028,16777215),s*1.55,2.17,1.04))}if(e.add(I(mn(.14,.38,4,me.beak,{jitter:0}),0,2.1,1.24,Math.PI/2-.22),I(mn(.11,.27,4,me.beak,{jitter:0}),0,1.89,1.14,Math.PI/2+.38),I(ve(.08,.17,.07,me.red,{detail:1}),0,1.68,1.02)),Ls)e.add(An(-.22,.78,0),An(.22,.78,0));else{e.add(Ct([-.2,.72,.05],[-.2,.42,.32],.05,me.leg),Ct([-.2,.42,.32],[-.2,.07,.2],.045,me.leg));for(let s of[-.5,0,.5])e.add(Ct([-.2,.06,.2],[-.2+Math.sin(s)*.26,.04,.2+Math.cos(s)*.26],.04,me.leg,5));e.add(Ct([.2,.75,-.2],[.2,.5,-.62],.05,me.leg),Ct([.2,.5,-.62],[.2,.62,-1.05],.045,me.leg));for(let s of[-.5,0,.5])e.add(Ct([.2,.62,-1.05],[.2+Math.sin(s)*.3,.62-Math.cos(s)*.3+.08,-1.2],.04,me.leg,5))}return e.rotation.y=Math.PI/2-.12,e.position.x=-.1,i.add(e),i.userData.turn=0,i},flyer(){let i=new zt,e=new zt,t=lr([[0,0],[.34,.03],[.57,.22],[.6,.5],[.48,.82],[.4,1.1],[.42,1.36],[.35,1.6],[.18,1.74],[0,1.77]],me.coat,.44,12);e.add(t,us(1,0,2.27,0,2.04,.84),or(0,1,-.5,me.feather,.9),An(-.22,.52),An(.22,.52)),Gr(e,t,1.86,{gap:.24,lens:.17,s:.01});let n=ci(t,0,1.66);e.add(I(mn(.14,.32,4,me.beak,{jitter:0}),0,1.71,n+.1,Math.PI/2-.25),I(mn(.11,.24,4,me.beak,{jitter:0}),0,1.53,n+.06,Math.PI/2+.45),I(ve(.09,.06,.06,9381410,{detail:1}),0,1.62,n+.03));for(let s of[-.06,.06])e.add(I(ve(.06,.14,.06,me.red,{detail:1}),s,1.36,n+.04));for(let s of[-1,1]){let r=new zt;r.add(I(ve(.12,.42,.1,me.coat,{detail:1}),0,-.34,0));for(let o=0;o<7;o++){let a=o*.24,l=.46-o*.035;r.add(I(ve(.1,l,.045,o%2?me.feather:me.coat,{detail:1}),s*-Math.sin(a)*l*.75,-.72+o*.1-Math.cos(a)*l*.65,-.02*o,0,0,s*-a))}r.userData={part:"wing",side:s},e.add(I(r,s*.42,1.36,0,0,0,s*(Ls?.2:1.72)))}return Ls||(e.scale.setScalar(.86),e.position.y=.5),i.add(e),Ls&&i.add(...[...e.children].filter(s=>s.userData.part==="leg")),i.userData.turn=-.2,i},big(){let i=Vp(1);return Gr(i,i.userData.body,1.62,{gap:.21}),i.add(us(1,0,2.1,0,1.93,.96),or(-.1,1.05,-.72,me.coat,.95)),i},king(){let i=Vp(1.12);if(Gr(i,i.userData.body,1.8,{gap:.23,eye:.085,s:1.1}),ar!=="none"){let e=new _i([[.5,1.5],[.8,1.15],[1.04,.65],[1.22,.1]].map(([t,n])=>new be(t,n)),14,Math.PI*.3,Math.PI*1.4);i.add(Xe(e,me.red,{jitter:.03,extra:{side:Kt}}));for(let t=0;t<=14;t++){let n=Math.PI*.3+t/14*Math.PI*1.4;i.add(I(ve(.15,.11,.13,t%3===1?15326667:16777215,{detail:1}),Math.sin(n)*1.22,.12,Math.cos(n)*1.22))}i.add(I(Xe(new Vn(.52,.1,6,12),16777215,{jitter:.03}),0,1.45,0,Math.PI/2))}if(i.userData.turn=-.3,ar)return i.add(us(1,0,2.3,0,2.16,1.06)),i;i.add(I(Xe(new lt(.47,.45,.17,12,1,!0),me.gold,{jitter:0,extra:{side:Kt,metalness:.25,roughness:.4}}),0,2.2,0));for(let e=0;e<9;e++){let t=e/9*Math.PI*2;i.add(I(mn(.17,.62,4,me.black,{jitter:.02}),Math.sin(t)*.4,2.55,Math.cos(t)*.4,Math.cos(t)*.24,0,-Math.sin(t)*.24))}return[me.red,me.blue,me.green,me.blue,me.red].forEach((e,t)=>{let n=(t-2)*.52;i.add(I(ve(.06,.06,.04,e,{detail:1,extra:{roughness:.2}}),Math.sin(n)*.47,2.2,Math.cos(n)*.47))}),i}};function lr(i,e,t,n){return I(Vr(i,e,n),0,t,0)}function qn(i,e,t,n,s){let[r,o]=[new J(...i),new J(...e)],a=Xe(new lt(n,t,r.distanceTo(o),8),s,{jitter:.01});return a.position.copy(r).lerp(o,.5),a.quaternion.setFromUnitVectors(new J(0,1,0),o.sub(r).normalize()),a}function cr(i,e){let t=new Di;for(let n=0;n<10;n++){let s=n/10*Math.PI*2,r=n%2?i*.45:i;t[n?"lineTo":"moveTo"](Math.sin(s)*r,Math.cos(s)*r)}return Xe(new qi(t,{depth:.04,bevelEnabled:!1}),e,{jitter:0})}function Vp(i){let e=new zt,t=lr([[0,0],[.5,.03],[.82,.26],[.86,.55],[.68,.88],[.5,1.12],[.46,1.4],[.38,1.62],[.2,1.76],[0,1.79]].map(([n,s])=>[n*i,s*i]),me.coat,.3,13);return e.add(t,Ui(-1,.8*i,.98*i,.12,{s:i}),Ui(1,.8*i,.98*i,.12,{s:i}),An(-.3*i,.42),An(.3*i,.42)),e.userData.body=t,e}function qp(){let i=new zt,e=11039039,t=8344112;for(let n=0;n<7;n++)i.add(I(Le(.1,2.5,.1,n%2?e:12157001),-1.2+n*.4,1.36,.6));for(let n of[.12,2.6])i.add(I(Le(2.75,.2,.2,t),0,n,.62));for(let n of[-1.3,1.3])i.add(I(Le(.18,2.6,.18,t),n,1.36,.62),I(Le(.14,.14,1.2,t),n,2.6,0));return i.add(I(Le(2.7,.1,1.2,e),0,2.72,.05)),i.add(I(Le(.3,.3,.12,me.gold,{extra:{metalness:.4,roughness:.35}}),0,1.3,.72),I(Le(.07,.12,.02,me.ink),0,1.28,.79)),i.userData.turn=0,i}function Yp(){let i=new zt,e=(t,n)=>ve(.5*t,.68*t,.5*t,n,{jitter:.01,extra:n===me.gold?{metalness:.3,roughness:.35}:{}});i.add(I(e(1,me.gold),0,.86,0),I(cr(.2,16774863),0,.92,.5,-.1));for(let t=0;t<90;t++){let n=wt(t,1,2)*Math.PI*2,s=.12+wt(t,5,2)*.42,r=.62+s*.42+(wt(t,2,8)-.5)*.12,o=n+.55+wt(t,3,3)*.35;i.add(Ct([Math.sin(n)*r,s,Math.cos(n)*r],[Math.sin(o)*r,s+(wt(t,7,7)-.5)*.22,Math.cos(o)*r],.045,[14129742,12154431,15251304][t%3],4))}return i.add(I(Vr([[0,.02],[.5,.04],[.72,.25],[.8,.5],[.66,.42],[0,.3]],11101999,12),0,0,0)),i}var kf=i=>{Ls=i};var vn=()=>new zt,sn=Math.PI,dt=(i=.38,e=.25)=>({jitter:0,tint:.06,extra:{roughness:i,metalness:e}}),zh={side:Kt},Yo=i=>(i.userData.keep=!0,i.castShadow=!1,i),Wr=i=>({jitter:0,tint:0,extra:{emissive:i,emissiveIntensity:.55,roughness:.25}}),qo=(i,e,t,n=dt(),s=14)=>Xe(new _i(i.map(([r,o])=>new be(r,o)),s,e,sn*2-e*2),t,{...n,extra:{...n.extra,...zh}}),Wo=(i,e,t=dt(),n=14)=>qo(i,0,e,t,n),R2=(i,e,t,n=dt())=>{let s=Xe(new Vn(i,e,6,16),t,n);return s.rotation.x=sn/2,s},Bf=(i,e,t,n=dt())=>{let s=new Di(i.map(([r,o])=>new be(r,o)));return Xe(new qi(s,{depth:e,bevelEnabled:!1}),t,n)},hr={robot(){let i=vn(),e=16184570;i.add(qo([[.6,1.2],[.62,1.5],[.6,1.74]],.92,e),Wo([[.61,1.74],[.6,1.9],[.5,2.12],[.3,2.26],[0,2.3]],e)),i.add(I(Le(.2,.42,.62,e,dt()),0,2.2,.05),I(Le(.12,.15,.1,3654832,Wr(2067068)),0,2.24,.38));for(let t of[-1,1])i.add(I(Bf([[0,0],[.09,.14],[.78,.66],[.2,.02]].map(([n,s])=>[n*t,s]),.05,me.gold,dt(.3,.35)),0,1.93,.56,-.1)),i.add(I(Le(.16,.42,.34,14277608,dt()),t*.62,1.56,.02),I(Le(.06,.24,.2,4026326,dt()),t*.71,1.56,.02)),i.add(I(Le(.18,.13,.12,e,dt()),t*.4,1.27,.48,0,t*.62));return i.add(I(Le(.2,.16,.12,14697786,dt()),0,1.93,.6),I(Le(.3,.15,.14,14697786,dt()),0,1.2,.6)),i},titan(){let i=vn(),e=3888504,t=2767960;i.add(qo([[.66,1.16],[.68,1.46]],.6,e,dt(),10),Wo([[.67,1.44],[.67,1.86],[.52,2.1],[.26,2.2],[0,2.2]],e,dt(),10));let n=Yo(Xe(new lt(.69,.69,.2,14,1,!0,-.85,1.7),16756782,{...Wr(16747008),extra:{emissive:16747008,emissiveIntensity:.7,...zh}}));i.add(I(n,0,1.68,.02)),i.add(I(Le(.24,.5,.5,t,dt()),0,2.12,-.04),I(Le(.9,.09,.16,t,dt()),0,1.86,.6),I(Le(.62,.09,.14,t,dt()),0,1.51,.63));for(let s of[-1,1])i.add(I(Xe(new lt(.2,.2,.2,8),14066234,dt()),s*.72,1.62,0,0,0,sn/2),I(Le(.12,.62,.3,t,dt()),s*.62,2.06,-.16,-.2,0,-s*.18),Ct([s*.62,2.3,-.2],[s*.7,2.62,-.28],.03,14066234));return i},diamond(){let i=vn(),e=5234902,t=3127732,n=10286574,s=.6,r=.3;for(let o=-2;o<2;o++)for(let a=-2;a<2;a++)i.add(I(Le(r,.22,r,[e,n,e,t][(o*3+a*5+40)%4],dt(.2,.1)),(o+.5)*r,2.08,(a+.5)*r));for(let o=0;o<3;o++)for(let a=-2;a<2;a++){let l=(a+.5)*r,h=1.83-o*r,f=u=>[e,t,e,n][(a+o*3+u+40)%4];i.add(I(Le(.12,r,r,f(0),dt(.2,.1)),-s,h,l),I(Le(.12,r,r,f(1),dt(.2,.1)),s,h,l),I(Le(r,r,.12,f(2),dt(.2,.1)),l,h,-s)),(o===0||a===-2||a===1)&&i.add(I(Le(o&&Math.abs(l)>.3?.18:r,r,.12,f(3),dt(.2,.1)),o?Math.sign(l)*.51:l,h,s))}return i},hunter(){let i=vn(),e=15695658;i.add(qo([[.62,1.18],[.66,1.5],[.64,1.72]],.8,e),Wo([[.65,1.7],[.62,1.92],[.46,2.16],[.22,2.27],[0,2.28]],e));let t=Yo(new Pt(new vi(.665,16,8,sn/2-.82,1.64,sn/2-.36,.42),new Tn({color:6090890,emissive:2076245,emissiveIntensity:.4,transparent:!0,opacity:.5,roughness:.1,depthWrite:!1,side:Kt})));i.add(I(t,0,1.6,.03));for(let n of[-1,1])i.add(I(Xe(new lt(.19,.23,.18,8),13122094,dt()),n*.68,1.6,0,0,0,sn/2),I(mn(.09,.46,4,16765272,dt()),n*.72,1.98,-.06,-.2,0,-n*.2));return i.add(I(Le(.13,.1,.5,13122094,dt()),0,2.28,0)),i},kaiju(){let i=vn(),e=5008222,t={jitter:.035,tint:.12};i.add(qo([[.5,1.12],[.6,1.3],[.62,1.62],[.58,1.86]],.85,e,t),Wo([[.6,1.84],[.56,2],[.4,2.2],[0,2.32]],e,t)),i.add(I(ve(.36,.13,.26,6127472,t),0,2,.5,.12));for(let n of[-.27,-.09,.09,.27])i.add(I(mn(.05,.14,4,16777215,{jitter:0}),n,1.86,.66-Math.abs(n)*.35,sn));for(let n of[-1,1])i.add(I(an(.1,16769658),n*.27,2.16,.42),I(an(.05,me.ink),n*.28,2.17,.5));return[[2.42,-.16,.24],[2.22,-.48,.3],[1.9,-.66,.34]].forEach(([n,s,r])=>i.add(I(Bf([[-r,0],[-r*.5,r*.9],[0,r*.55],[r*.15,r*1.5],[r*.5,r*.6],[r,r*.5],[r*.9,0]],.06,5951999,Wr(1806304)),.03,n-.1,s,0,sn/2,0))),i},afro(){let i=vn();for(let[e,t,n,s]of[[0,2.24,-.08,.5],[-.4,2.12,-.06,.38],[.4,2.12,-.06,.38],[-.5,1.8,-.18,.3],[.5,1.8,-.18,.3],[0,2,-.42,.44],[-.22,2.42,.02,.32],[.24,2.42,0,.32],[0,2.14,.26,.3]])i.add(I(ve(s,s*.92,s,5913390,{detail:1,jitter:.09,tint:.2}),e,t,n));return i.add(I(Xe(new Vn(.5,.055,6,16),14697786,{jitter:0}),0,1.92,.03,sn/2+.12)),i},quiff(){let i=vn(),e=3352636,t={jitter:.03,tint:.2,detail:1};i.add(Wo([[.51,1.74],[.53,1.9],[.42,2.1],[0,2.18]],e,{jitter:.02,tint:.18,extra:{}}),I(ve(.42,.24,.5,e,t),0,2.2,.22,-.35),I(ve(.34,.26,.3,4535889,t),0,2.38,.5,-.2),I(ve(.2,.16,.18,5917290,t),.04,2.36,.7));for(let n of[-1,1])i.add(I(Le(.07,.34,.16,e),n*.49,1.6,.12));return i},star(){let i=vn();return i.add(Wo([[.52,1.82],[.56,2],[.48,2.2],[.26,2.32],[0,2.35]],14826292,{jitter:.015,tint:.08,extra:{}}),I(ve(.4,.045,.3,12922666,{jitter:.01}),0,1.87,.6,.14),I(Xe(new lt(.2,.2,.05,12),16777215,{jitter:0}),0,2.08,.51,sn/2-.25),I(cr(.16,me.gold),0,2.075,.53,-.25)),i}},C2=i=>{let e=vn(),t=.5,n=i==="gold"?7024522:me.ink,s=i==="gold"?me.gold:me.ink;for(let r of[-1,1])i==="gold"&&e.add(I(Xe(new lt(.21,.21,.06,10),s,dt(.3,.35)),r*.22,1.63,t,sn/2)),e.add(I(i==="gold"?Xe(new lt(.165,.165,.08,10),n,{jitter:0,extra:{roughness:.1}}):Bf([[-.21,.12],[.21,.12],[.18,-.08],[.08,-.14],[-.1,-.14],[-.2,-.05]].map(([o,a])=>[o*r,a]),.07,n,{jitter:0,extra:{roughness:.12}}),r*.22,1.63,t-(i==="gold"?0:.03),i==="gold"?sn/2:0)),e.add(I(Le(.1,.028,.012,12576511),r*.22-.05,1.69,t+.055,0,0,.6),Ct([r*.41,1.67,t-.03],[r*.5,1.68,0],.025,s));return e.add(I(Le(.12,.045,.05,s),0,1.68,t)),e},fs=(i,e)=>ci(i.body,0,i.y(e)),Zp=(i,e,t,n)=>{let s=fs(i,e);return I(Xe(new lt(s+.03,s+.035,t*i.k,18,1,!0),n,{...dt(.5,.1),extra:{roughness:.5,metalness:.1,...zh}}),0,i.y(e),0)},Ds={chain(i,e){let t=fs(e,1.28);for(let r=2;r<17;r++){let o=(r/18-.5)*3.4,a=Math.sin(o)*t*.98,l=e.y(1.28-Math.cos(o)*.17),h=Math.max(-.1,ci(e.body,a,l))+.035;i.add(I(ve(.05,.05,.05,me.gold,{detail:1,...dt(.3,.4)}),a,l,h))}let n=fs(e,.98)+.05,s=vn();s.add(I(Xe(new lt(.17,.17,.06,12),me.gold,dt(.3,.4)),0,0,0,sn/2),I(Xe(new Vn(.08,.026,6,10,sn*1.45),9657344,{jitter:0}),0,0,.045,0,0,sn*.28)),s.scale.setScalar(Math.min(1,e.k*1.2)),i.add(I(s,0,e.y(.98),n,-.35))},belt(i,e,t=4861726){i.add(Zp(e,.74,.17,t));let n=vn();n.add(Le(.32,.25,.07,me.gold,dt(.3,.4)),I(cr(.09,14697786),0,0,.03)),n.scale.setScalar(Math.min(1,e.k*1.2)),i.add(I(n,0,e.y(.74),fs(e,.74)+.05))},cape(i,e,t,n){let s=fs(e,1.36),r=Math.max(fs(e,.78),s),o=.22,a=e.y(1.4),l=new _i([[s+.03,0],[(s+r)/2+.1,(o-a)*.24],[r+.12,(o-a)*.6],[r+.26,o-a]].map(([f,u])=>new be(f,u)),14,sn*.36,sn*1.28),h=vn();h.add(Xe(l,t,{jitter:.035,tint:.14,extra:zh})),h.userData={part:"tail"},i.add(I(h,0,a,0));for(let f of[-1,1])i.add(I(ve(.09,.09,.07,n,dt(.3,.4)),f*s*.72,e.y(1.32),ci(e.body,f*s*.72,e.y(1.32))+.03))},chest(i,e,t,n,s,r){i.add(qo([.8,1.02,1.24].map(l=>[fs(e,l)+.05,e.y(l)]),0,t,dt(),14),Zp(e,.66,.16,n));let o=-.35,a=vn();if(r)a.add(I(Xe(new lt(.15,.17,.08,8),n,dt()),0,0,0,sn/2),I(Yo(Xe(new lt(.1,.1,.1,8),s,Wr(s))),0,0,.02,sn/2));else for(let l of[-1,1])a.add(I(Le(.26,.13,.08,s,dt()),l*.24,.05,-.03,0,l*.25));a.scale.setScalar(Math.min(1,e.k*1.15)),i.add(I(a,0,e.y(.98),fs(e,.98)+.08,o));for(let l of[-1,1]){let h=vn();h.add(ve(.27,.2,.27,t,dt()),I(Le(.2,.05,.3,s,dt()),l*.04,.18,0,0,0,-l*.4)),h.scale.setScalar(e.k*.95),i.add(I(h,l*(fs(e,1.24)+.2*e.k),e.y(1.24),0))}},blocks(i,e){let t=[5234902,3127732,5234902,10286574],n=.27*e.k;for(let s=0;s<3;s++){let r=e.y(1.08)-s*n,o=Math.max(ci(e.body,0,r-n/2),ci(e.body,0,r+n/2))+.02,a=Math.round(o*sn*2/n);for(let l=0;l<a;l++){let h=l/a*sn*2;s===0&&Math.abs(Math.sin(h))>.86||i.add(I(Le(n*1.08,n,.12,t[(l*3+s)%4],dt(.2,.1)),Math.sin(h)*o,r,Math.cos(h)*o,0,h))}}for(let s of[-1,1])i.add(I(Le(.36*e.k,.2*e.k,.42*e.k,5234902,dt(.2,.1)),s*(fs(e,1.24)+.18*e.k),e.y(1.26),0,0,0,-s*.2))}},zf=(i,e=16777215,t=16777215,n=.2)=>{let s=vn();return s.add(I(Le(.3,.07,.48,e),0,.04,.06),I(ve(.16,.12,.25,i,{detail:1,jitter:.01}),0,.13,.1),I(Xe(new lt(.12,.14,n,8),i,{jitter:0}),0,.14+n/2,-.06),I(Le(.31,.04,.1,t),0,.17,.08)),s},sl=(i,e)=>{let t=vn();return t.add(I(Le(.34,.3,.38,i,dt()),0,.17,0),I(Le(.42,.12,.6,e,dt()),0,.06,.07)),t},Xo={robot(){let i=vn();i.add(I(Xe(new lt(.06,.07,.42,8),15329780,dt()),0,0,0),I(Xe(new lt(.095,.075,.1,8),4026326,dt()),0,.23,0)),i.add(I(Yo(Xe(new Co(.055,1.35,3,8),16777215,Wr(16757724))),0,1,0));for(let[e,t]of[[.1,.5],[.16,.2]])i.add(I(Yo(new Pt(new Co(e,1.35,4,12),new dn({color:16736180,transparent:!0,opacity:t,depthWrite:!1}))),0,1,0));return i},titan(){let i=vn(),e=12174550;i.add(I(Xe(new lt(.07,.07,.4,8),1911621,dt()),0,0,0),I(Le(.46,.12,.2,14066234,dt()),0,.23,0));for(let t=0;t<6;t++){let n=.42+t*.235,s=.3-t*.022;i.add(I(Le(s,.2,.09,t%2?e:14673649,dt(.25,.4)),0,n,0),I(Le(.07,.07,.11,16751150,Wr(16747008)),0,n+.115,0));for(let r of[-1,1])i.add(I(mn(.06,.12,4,e,dt()),r*(s/2+.03),n,0,0,0,-r*sn/2))}return i.add(I(mn(.13,.26,4,14673649,dt(.25,.4)),0,1.9,0,0,sn/4)),i},diamond(){let i=vn(),e=.125,t=(n,s,r)=>i.add(I(Le(e,e,e,r,dt(.2,.1)),(n-s)*e*.7071,(n+s)*e*.7071,0,0,0,sn/4));[[-1,-1],[0,0],[1,1]].forEach(([n,s])=>t(n,s,8015142)),[[2,2],[3,1],[1,3],[4,1],[1,4],[3,2],[2,3]].forEach(([n,s])=>t(n,s,1937298));for(let n=3;n<11;n++)t(n,n,11860980),t(n+1,n,5234902),t(n,n+1,5234902);return t(11,11,14221307),i},hunter(){let i=vn();i.add(I(Yo(Xe(new lt(.2,.17,.5,10),5937758,dt()),0,0,0),I(Xe(new lt(.235,.235,.12,10),3960644,dt()),0,.05,0),I(Xe(new lt(.15,.2,.2,10),8635526,dt()),0,.35,0),I(Xe(new lt(.1,.1,.05,10),16769658,Wr(16762170))),0,.45,0));for(let t of[0,sn/2,sn,-sn/2])i.add(I(Le(.06,.3,.06,16765272,dt()),Math.sin(t)*.2,.15,Math.cos(t)*.2,0,t));return i},street(){return $p(me.gold,16771496)},rock(){let i=$p(2827312,14277608);return i.add(I(Xe(new lt(.03,.03,1.12,8),12896472,dt(.25,.5)),0,-.72,0),I(Xe(new lt(.24,.27,.06,12),3352636,dt()),0,-1.27,0)),i}};function $p(i,e){let t=vn();return t.add(I(Xe(new lt(.085,.055,.46,8),i,dt(.3,.3)),0,.04,0),I(R2(.115,.03,16777215),0,.3,0,sn/2),I(ve(.145,.16,.145,e,{detail:1,...dt(.35,.4),tint:.25}),0,.4,0)),t}var I2={robot:{head:hr.robot,chest:(i,e)=>Ds.chest(i,e,16184570,4026326,16762170),feet:()=>sl(16184570,14697786),hold:Xo.robot,lean:[.25,0,-.12]},titan:{head:hr.titan,chest:(i,e)=>Ds.chest(i,e,3888504,2767960,16751150,!0),feet:()=>sl(3888504,2767960),hold:Xo.titan,lean:[.2,0,-.1]},diamond:{head:hr.diamond,chest:(i,e)=>Ds.blocks(i,e),feet:()=>sl(5234902,3127732),hold:Xo.diamond,lean:[.15,.42,-.12]},hunter:{head:hr.hunter,chest:(i,e)=>Ds.chest(i,e,15695658,13122094,6090890,!0),feet:()=>sl(15695658,13122094),hold:Xo.hunter,lean:[1.25,0,-.75]},kaiju:{head:hr.kaiju,feet:()=>sl(5008222,6127472)},street:{head:hr.afro,eyes:"gold",chest:(i,e)=>Ds.chain(i,e),feet:()=>zf(14697786),hold:Xo.street,lean:[-.35,0,.5],high:!0},rock:{head:hr.quiff,eyes:"dark",chest:(i,e)=>{Ds.cape(i,e,4535889,14211302),Ds.belt(i,e,3352636)},feet:()=>zf(3352636,5917290,me.gold,.3),hold:Xo.rock,lean:[0,0,0],high:!0},star:{head:hr.star,chest:(i,e)=>{Ds.cape(i,e,4026326,me.gold),Ds.belt(i,e,14826292)},feet:()=>zf(14826292,16777215,me.gold)}},P2={egg:{head:[0,1.1,0,1.12]},chick:{head:[0,1.4,.08,.93],body:[.8,.6],feet:.75},noodle:{head:[0,1.78,0,.93],body:[.75,.5],feet:.75},cool:{head:[0,1.66,0,1.06],body:[1.05,.85]},puff:{head:[0,1.32,0,1.45,1.9],body:[.72,.42]},tall:{head:[0,2.1,0,.78],body:[1.02,.95]},runner:{head:[0,2.1,.84,.68,.68,.12]},flyer:{head:[0,1.84,0,.88],body:[1,.85]},big:{head:[0,1.62,0,1],body:[1.02,1]},king:{head:[0,1.8,0,1.1],body:[1.14,1.12]}};function Jp(i,e){let t=I2[e],n=P2[i];if(!t||!n)return Vo[i]();Go("none");let s=Vo[i]();Go("");let r=(T,v)=>{let _=null;return s.traverse(E=>{E.userData.part===T&&(v===void 0||E.userData.side===v)&&(_??(_=E))}),_},[o,a,l,h,f=h,u=0]=n.head,p=vn(),y=t.head();if(y.position.y=-1.62,t.eyes){let T=C2(t.eyes);T.position.y=-1.62,p.add(T)}if(p.add(y),e==="diamond"&&(p.children.at(-1).position.y+=.1),p.scale.set(f,h,i==="puff"?1.55:h),I(p,o,a,l,u),(i==="runner"?s.children[0]:r("neck")?.children[0]||r("sit")?.children[0]||s).add(p),n.body&&t.chest){let T=i==="flyer"?s.children[0]:s,v=T.children.filter(C=>C.isMesh),_=s.userData.body||v[i==="noodle"?2:0],[E,R]=n.body;t.chest(T,{body:_,k:R,y:C=>E+(C-1.02)*R})}if(!s.userData.seated&&t.feet)for(let T of[-1,1]){let v=r("leg",T);if(!v)continue;let _=t.feet();_.scale.setScalar(n.feet||1),v.add(I(_,0,-(v.userData.top??v.position.y),0,0,T*.12))}let m=t.hold&&!s.userData.seated&&r("wing",1);if(m){let T=i==="big"||i==="king"||i==="puff"?1:i==="chick"||i==="noodle"?.66:.85,v=vn(),_=(t.high?new J(-.1,.05,.86):new J(.24,-.38,.48)).multiplyScalar(T);t.high&&i==="puff"&&(_.z=1.05);let E=qn([0,0,0],_.toArray(),.19*T,.13*T,me.feather),R=t.hold();R.scale.setScalar(T),e==="rock"&&(R.scale.y=(m.position.y+_.y)/1.3),v.add(E,I(ve(.16*T,.14*T,.16*T,me.feather,{detail:1}),..._.toArray()),I(R,..._.toArray(),...t.lean)),v.userData={part:"wing",side:1},m.parent.add(I(v,m.position.x-.06,m.position.y,m.position.z)),m.removeFromParent()}return s}var{sin:tw,cos:nw,PI:iw,abs:sw,max:rw,min:ow,round:aw,floor:lw,hypot:cw,exp:hw,sqrt:uw}=Math;var L2=i=>[0,2,4].map(e=>parseInt(i.slice(e,e+2),16));var hi=(i,e,t,n,s)=>({alt:i,v:[...e,...t,...n,...s]}),jp=[[.2,.29,.55],[.23,.33,.6],[.17,.25,.5],[.42,.48,.8]],Kp=hi(38,[1,1,1],[1,1,1],[.62,.69,.85],[1,1,1]),fw={pm:[hi(-17,...jp),hi(-13,[.28,.38,.74],[.32,.42,.78],[.26,.34,.68],[.48,.54,.9]),hi(-10,[.36,.42,.88],[.41,.47,.92],[.34,.38,.8],[.54,.57,.98]),hi(-7,[.52,.44,.84],[.58,.5,.88],[.48,.4,.78],[.64,.56,.94]),hi(-4,[.7,.5,.74],[.78,.58,.8],[.64,.46,.72],[.78,.62,.86]),hi(-1,[.98,.66,.66],[1.04,.78,.68],[.64,.5,.8],[.9,.7,.84]),hi(4,[1.12,.8,.62],[1.32,1.02,.54],[.52,.56,.92],[.98,.83,.9]),hi(14,[1.05,.94,.82],[1.14,1.01,.78],[.58,.64,.9],[1.02,.96,.92]),Kp],am:[hi(-15,...jp),hi(-9,[.4,.5,.72],[.45,.55,.74],[.38,.47,.68],[.58,.64,.86]),hi(-3.5,[.8,.7,.86],[.84,.76,.88],[.72,.65,.82],[.86,.79,.92]),hi(2,[1.04,.9,.9],[1.08,.95,.86],[.7,.68,.86],[1,.92,.92]),hi(12,[1.02,1.01,.97],[1.03,1.02,.94],[.64,.7,.86],[1.01,1,.98]),Kp]};var Hf={skin:"E09468 FCC898 FCE4C8",red:"A81C34 EC4038 FC8C70",blue:"2C4498 4878E0 80ACFC",shirt:"A89060 DCCCA4 F8F0D8",navy:"242A40 444C64 6C7690",leg:"D06C14 F88C20 FCB850"};for(let i in Hf){let e=Hf[i].split(" ").map(L2);Hf[i]=[...e,e[0].map((t,n)=>t*.36+[6,0,14][n])]}var _e=(i=0,e=0,t=0)=>new J(i,e,t),{sin:ee,cos:mt,PI:ht,abs:fn,max:ft,min:ln,random:pt,hypot:rn,atan2:Wn,sqrt:qr}=Math,Je=(i,e=0,t=1)=>ft(e,ln(t,i)),Ce=(i,e,t)=>i+(e-i)*t,ri=i=>{let e=Je(i);return e*e*(3-2*e)},Nt=(i,e,t,n)=>Ce(e,i,Math.exp(-t*n)),Fs=(i,e,t,n)=>i+Wn(ee(e-i),mt(e-i))*(1-Math.exp(-t*n)),Ln=i=>i[Math.floor(pt()*i.length)],Y=(i,e)=>i+pt()*(e-i),Yf=Math.floor,Ns=(i,e=.25)=>ri(i/e)*(1-ri((i-1+e)/e)),ps=class{constructor(e=200,t=9){Object.assign(this,{k:e,c:t,x:0,v:0})}kick(e){this.v+=e}step(e,t=0){return this.v+=((t-this.x)*this.k-this.v*this.c)*e,this.x+=this.v*e,this.x}};function ul(i){let e=new Tn({vertexColors:!0,roughness:.78,side:i});return e.onBeforeCompile=t=>{t.fragmentShader=t.fragmentShader.replace("#include <opaque_fragment>",`float rimK = pow(1.0 - saturate(dot(normalize(normal), normalize(vViewPosition))), 3.0);
outgoingLight += diffuseColor.rgb * rimK * 0.55;
#include <opaque_fragment>`)},e}var Gh={front:ul(ni),double:ul(Kt)},rm={value:0};function Zf(i){let e=ul(i),t=e.onBeforeCompile;return e.onBeforeCompile=n=>{t(n),n.uniforms.cover=rm,n.vertexShader=`varying float upK; varying vec3 onGround;
${n.vertexShader}`.replace("#include <begin_vertex>",`#include <begin_vertex>
upK = normalize(mat3(modelMatrix) * objectNormal).y; onGround = (modelMatrix * vec4(position, 1.0)).xyz;`),n.fragmentShader=`uniform float cover; varying float upK; varying vec3 onGround;
${n.fragmentShader}`.replace("#include <color_fragment>",`#include <color_fragment>
float yd = pow(onGround.x / 4.6, 2.0) + pow((onGround.z - 0.35) / 1.95, 2.0);
diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.9, 0.95, 1.0), cover * smoothstep(0.3, 0.6, upK) * (onGround.y < 0.05 ? smoothstep(0.7, 1.7, yd) : 1.0));`)},e}var Gf={front:Zf(ni),double:Zf(Kt)},wi=0,Vf=(i,e)=>i.traverse(t=>{t.isMesh&&(t.onBeforeRender=()=>{rm.value=wi*(e?e.snow:1),t.material.uniformsNeedUpdate=!0})}),ds=i=>Object.assign(i,{transparent:!0,depthWrite:!1}),rl=1.5,om=new dn({color:4861738,side:Fn});om.onBeforeCompile=i=>{i.vertexShader=`attribute vec3 grow;
${i.vertexShader}`.replace("#include <begin_vertex>","vec3 transformed = position + grow;")};function am(i,e){let t=i.map(n=>{let s=(n.geometry.index?n.geometry.toNonIndexed():n.geometry.clone()).applyMatrix4(new Zt().multiplyMatrices(e,n.matrixWorld)),r=s.attributes.position.count,o=s.attributes.color,a=new Float32Array(r*3),l=n.material.color;for(let f=0;f<r;f++)a[f*3]=l.r*(o?o.getX(f):1),a[f*3+1]=l.g*(o?o.getY(f):1),a[f*3+2]=l.b*(o?o.getZ(f):1);let h=new bn;return h.setAttribute("position",s.attributes.position),h.setAttribute("normal",s.attributes.normal),h.setAttribute("color",new Pn(a,3)),h});return il(t)}function D2(i,e){let t=i.attributes.position,n=i.attributes.normal,s=new Map,r=l=>`${Math.round(t.getX(l)*400)},${Math.round(t.getY(l)*400)},${Math.round(t.getZ(l)*400)}`;for(let l=0;l<t.count;l++){let h=r(l),f=s.get(h)||_e();f.x+=n.getX(l),f.y+=n.getY(l),f.z+=n.getZ(l),s.set(h,f)}let o=new Float32Array(t.count*3);s.forEach(l=>l.normalize().multiplyScalar(e));for(let l=0;l<t.count;l++)s.get(r(l)).toArray(o,l*3);let a=new bn;return a.setAttribute("position",t),a.setAttribute("grow",new Pn(o,3)),new Pt(a,om)}function hn(i,{ink:e=0,cast:t=!0,mat:n=Gh}={}){let s=[],r={front:[],double:[]},o=[];i.updateMatrixWorld(!0),(function h(f){for(let u of f.children){if(u.userData.part){s.push(u);continue}u.isMesh&&!u.userData.keep&&((u.material.side===Kt?r.double:r.front).push(u),o.push(u)),h(u)}})(i);let a=i.matrixWorld.clone().invert(),l=[];for(let h of["front","double"])if(r[h].length){let f=new Pt(am(r[h],a),n[h]);f.castShadow=t,f.receiveShadow=!0,l.push(f),e&&h==="front"&&l.push(D2(f.geometry,e))}return s.forEach(h=>i.attach(h)),o.forEach(h=>h.removeFromParent()),l.length&&i.add(...l),s.forEach(h=>{h.userData.base=h.rotation.clone(),hn(h,{ink:e/(h.scale.x||1),cast:t,mat:n})}),i}var Qe=(...i)=>{let e=new zt;return i.length&&e.add(...i),e},Ei=(i,e,t,n,...s)=>{let r=I(Qe(...s),e,t,n);return r.userData.part=i,r},Xr=(i,e)=>e>-3.2?0:(-e-3.2)*.035+ft(0,ee(i*.24+1.4)+.55)*ln(1,(-e-3.2)/9)*.95,Dn={x:-2.35,y:0,z:.95},si={x:-2.72,z:.16},hl=(i,e)=>(i/4.6)**2+((e-.35)/1.95)**2;function N2(){let i=Qe(),e=[],t=[],n=(U,F,H,W,Z=90,X=3.2)=>{let te={kind:U,g:F,h:H,r:W,busy:0,snow:1,turn:F.rotation.z,size:F.scale.x,swing:new ps(Z,X),puff:new ps(180,8)};return e.push(te),te},s;{let U=new Ni(80,46,100,62).rotateX(-ht/2).translate(0,0,-12).toNonIndexed(),F=U.attributes.position;for(let X=0;X<F.count;X++){let te=Math.round(F.getX(X)*100)/100,Q=Math.round(F.getZ(X)*100)/100,ne=te+(wt(te,Q,1)-.5)*.5,we=Q+(wt(te,Q,2)-.5)*.5;F.setXYZ(X,ne,Xr(ne,we)+(we<-3?(wt(te,Q,3)-.5)*.12:0),we)}let H=new Float32Array(F.count*3),W=new st,Z=new st;for(let X=0;X<F.count;X+=3){let te=(F.getX(X)+F.getX(X+1)+F.getX(X+2))/3,Q=(F.getZ(X)+F.getZ(X+1)+F.getZ(X+2))/3,ne=wt(te,Q,5),we=ee(te*.55+Q*.8)*.5+.5;W.set(8373585).lerp(Z.set(10737761),we*.55+ne*.25).lerp(Z.set(5941324),ne>.82?.45:0);let Fe=hl(te,Q)+(ne-.5)*.3,ce=fn(te+3.6+(Q+1)*.35)<.75&&Q<-.6&&Q>-4?.8:9;ln(Fe,ce)<1?W.set(15320971).lerp(Z.set(14200172),ne*.8):Fe<1.22&&W.lerp(Z.set(13482860),.55);for(let A=0;A<3;A++)W.toArray(H,(X+A)*3)}U.setAttribute("color",new Pn(H,3)),U.computeVertexNormals(),s=new Pt(U,Zf(ni)),s.receiveShadow=!0}let r=Qe(),o=14174266,a=12139056,l=16773592,h=7029592;r.add(I(Le(3,2,2.6,o),0,1,0));for(let U=0;U<9;U++)r.add(I(Le(.03,2,.02,a),-1.32+U*.33,1,1.31));let f=new Di([[-1.5,2],[-1.32,2.7],[0,3.4],[1.32,2.7],[1.5,2]].map(([U,F])=>new be(U,F)));r.add(I(Xe(new qi(f,{depth:2.6,bevelEnabled:!1}),o,{jitter:0}),0,0,-1.3));for(let U of[-1,1]){r.add(I(Le(.92,.13,3.05,h),U*1.5,2.32,0,0,0,U*-1.32),I(Le(1.64,.13,3.05,h),U*.68,3.1,0,0,0,U*-.49));for(let F=0;F<7;F++)r.add(I(Le(1.62,.05,.05,8541805),U*.69,3.19,-1.35+F*.45,0,0,U*-.49));r.add(I(Le(.1,2.05,.1,l),U*1.5,1,1.3))}r.add(I(Le(1.34,1.5,.08,l),0,.75,1.32),I(Le(1.1,1.28,.06,3809320,{jitter:0}),0,.67,1.345),I(Le(.62,.62,.08,l),0,2.45,1.32),I(Le(.42,.42,.08,16767354),0,2.45,1.36));let u=Ei("cap",0,0,0,...[-1,1].map(U=>I(Le(1.72,.2,3.16,16777215),U*.7,3.2,0,0,0,U*-.47)),I(ve(.32,.16,1.58,16777215,{detail:1}),0,3.52,0));u.visible=!1,r.add(u);let p=Ei("door",-.56,.68,1.39,I(Le(1.12,1.3,.05,11023405),.56,0,0));for(let U of[-1,1])p.add(I(Le(.11,1.6,.04,l),.56,0,.035,0,0,U*.7));r.add(p),r.add(I(Le(.04,.42,.03,l),0,2.45,1.41),I(Le(.42,.04,.03,l),0,2.45,1.41)),I(r,-4.7,0,-4.3,0,.5);let y=n("barn",r,1.6,1.75,160,7),m=Qe();for(let[U,F]of[[-.5,-.5],[.5,-.5],[-.5,.5],[.5,.5]])m.add(Ct([U,0,F],[U*.25,3.5,F*.25],.045,12169894,4));for(let U of[.9,1.8,2.7]){let F=.5*(1-U/4.7);for(let H of[-1,1])m.add(Ct([-F,U,H*F],[F,U,H*F],.03,12169894,4),Ct([H*F,U,-F],[H*F,U,F],.03,12169894,4))}I(m,4.1,Xr(4.1,-7)-.1,-7),i.add(m);let T=I(Qe(),4.1,Xr(4.1,-7)+3.5,-6.7);for(let U=0;U<10;U++){let F=I(Le(.2,.78,.03,U%2?16183266:14703176),0,.62,0,0,.35),H=Qe(F);H.rotation.z=U/10*ht*2,T.add(H)}T.add(I(ve(.13,.13,.1,8022624,{detail:1}),0,0,.03)),hn(T,{mat:Gf});let v=(U,F,H,W,Z=!0)=>{let X=Qe();X.add(qn([0,0,0],[.03,1.3,0],.21,.13,9067068),qn([0,.9,0],[.5,1.6,.1],.1,.06,9067068)),[[0,1.9,0,.95],[.62,2,.1,.62],[-.6,1.95,.12,.6],[.12,2.6,0,.72],[-.2,2.1,.55,.55]].forEach(([Q,ne,we,Fe],ce)=>X.add(I(ve(Fe,Fe*.88,Fe,new st(W).offsetHSL(0,0,(ce-2)*.018).getHex(),{detail:1,jitter:.16,tint:.16}),Q,ne,we))),X.scale.setScalar(H),I(X,U,Xr(U,F),F,0,wt(U,F,1)*.6-.3);let te=n("tree",X,1.75*H,1.25*H,60,2.6);if(Z)for(let Q=0;Q<8;Q++){let ne=-1.4+wt(Q,U,1)*2.8,we=1.6+wt(Q,U,2)*1.2;t.push({tr:te,on:_e(ee(ne)*.98,we,.25+mt(ne)*.75),pos:_e(),v:_e(),state:"on",t:0,size:H})}};v(4.7,-2.9,1.05,5614927),v(6.9,-4.6,1.15,6797654),v(-8.4,-4.2,1.2,6074451),v(2.5,-8.8,.8,7979106,!1),v(9.8,-3.2,1.1,5614927),v(-11.4,-3.4,1.15,6797654);let _=(U,F,H)=>{let W=Qe(qn([0,0,0],[0,.8,0],.15,.12,9067068));[[.95,1],[.78,1.55],[.58,2.05],[.36,2.5]].forEach(([Z,X],te)=>W.add(I(mn(Z,.95,8,new st(3115612).offsetHSL(0,0,te*.025).getHex(),{jitter:.09,tint:.12}),0,X,0,0,te))),W.scale.setScalar(H),I(W,U,Xr(U,F),F),F>-11.2&&fn(U)<8?n("pine",W,1.6*H,.95*H,70,3):i.add(W)};[[-3.4,-9.5,.8],[-2.5,-11,1],[3.6,-10.4,.75],[7.6,-10,1.1],[9,-11.5,1.3],[-7.6,-10,1],[-9.4,-11,1.25],[12.5,-9,1.2],[-13.5,-8.5,1.2],[5,-13,.9],[-4.6,-13,1.1],[5.6,-12.4,.9]].forEach(U=>_(...U));{let U=(W,Z)=>i.add(I(Le(.17,.95,.17,9396546,{jitter:.04}),W,.45,Z,0,wt(W,Z,1)*.4,(wt(W,Z,2)-.5)*.08)),F=(W,Z,X,te)=>{for(let Q of[.36,.7])i.add(Ct([W,Q+(wt(W,Q,1)-.5)*.06,Z+.1],[X,Q+(wt(X,Q,2)-.5)*.06,te+.1],.055,Q>.5?11040081:10185288,5))},H=[[-2.1,-2.55],[-.85,-2.7],[.4,-2.75],[1.65,-2.7],[2.9,-2.55],[3.95,-2.15],[6.2,-2],[7.5,-2.1],[8.8,-2.2],[10.1,-2.2]];H.forEach(([W,Z],X)=>{U(W,Z),X&&X!==6&&F(...H[X-1],W,Z)}),[[-6.8,-2.3],[-8,-2.2],[-9.3,-2.2],[-10.6,-2.1]].forEach(([W,Z],X,te)=>{U(W,Z),X&&F(...te[X-1],W,Z)})}let E=Qe();for(let U=0;U<9;U++){let F=U/9*ht*2;E.add(I(ve(.075+wt(U,5,1)*.025,.06,.07,U%2?10130332:8354438,{detail:1}),ee(F)*.29,.04,mt(F)*.29,0,F))}for(let U=0;U<5;U++){let F=U*1.257+.3;E.add(Ct([ee(F)*.24,.05,mt(F)*.24],[ee(F)*-.03,.27,mt(F)*-.03],.034,U%2?7030320:8213046))}I(E,Dn.x,0,Dn.z),n("fire",E,.25,.42,200,9),i.add(Ct([si.x-.5,.15,si.z-.12],[si.x+.42,.15,si.z-.04],.14,9068349),...[[-.505,-.12],[.425,-.04]].map(([U,F])=>I(ve(.012,.118,.118,14728068,{detail:1}),si.x+U,.15,si.z+F)));let R=Qe(I(Le(1.15,.08,.42,10185288),0,.12,0),I(Le(1.15,.26,.06,11040081),0,.24,.22,.15),I(Le(1.15,.26,.06,9396546),0,.24,-.22,-.15),I(Le(.06,.3,.5,9396546),-.58,.22,0),I(Le(.06,.3,.5,9396546),.58,.22,0),I(Le(1.08,.02,.4,8376562),0,.29,0));I(R,1.45,0,-1.35,0,-.08),n("trough",R,.25,.5,260,10),n("can",I(Qe(Vr([[0,0],[.2,0],[.22,.38],[.13,.5],[.15,.6],[0,.6]],12175055,10)),-2.9,0,-1.35),.3,.3,120,3.5);let C=(U,F,H)=>{let W=Qe();for(let Z=0;Z<7;Z++){let X=Z/7*ht*2;W.add(I(ve(.15,.19,.15,Z%2?16091948:15235615,{detail:1}),ee(X)*.12,.18,mt(X)*.12))}W.add(Ct([0,.32,0],[.04,.46,0],.03,6064700,5)),W.scale.setScalar(H),n("pumpkin",I(W,U,0,F),.2*H,.32*H,110,3)};C(-3.45,-1.15,1),C(-3.85,-.8,.75),C(4.95,.2,.9);for(let U=0;U<26;U++){let F=(wt(U,9,1)-.5)*24,H=-2+wt(U,9,2)*5;hl(F,H)<1.35||i.add(I(ve(.09+wt(U,1,9)*.1,.07,.1,12170152,{detail:0}),F,.03,H))}for(let U=0;U<44;U++){let F=(wt(U,4,1)-.5)*24,H=-2.3+wt(U,4,2)*5.4;if(hl(F,H)<1.25)continue;let W=[16777215,16767053,16748448,12164336][U%4],Z=.2+wt(U,4,3)*.1;i.add(Ct([F,0,H],[F,Z,H],.012,5020222,3));for(let X=0;X<5;X++)i.add(I(ve(.05,.028,.05,W,{detail:0,jitter:0}),F+ee(X*1.257)*.065,Z,H+mt(X*1.257)*.065));i.add(I(ve(.04,.035,.04,16098851,{detail:0,jitter:0}),F,Z+.02,H))}hn(i,{mat:Gf}),s&&i.add(s),Vf(i);let O={};e.forEach(U=>{hn(U.g,{mat:Gf}),Vf(U.g,U),U.home=U.g.position.clone(),U.id=`${U.kind}${O[U.kind]=(O[U.kind]??-1)+1}`}),Vf(T);let S=new Cs(am([ve(.095,.1,.095,15877947,{detail:1})],new Zt),Gh.front,t.length);S.castShadow=!0,S.frustumCulled=!1,t.forEach((U,F)=>{U.tr.g.updateWorldMatrix(!0,!1);let H=U.tr.g.localToWorld(U.pos.copy(U.on));S.setMatrixAt(F,new Zt().makeTranslation(H.x,H.y,H.z))});let d={value:0},b={value:new tn(0,0,0,0)},G=new Tn({roughness:.9}),N=Qe();{let U=il([-1,0,1].map(te=>new Qs(.035,.3+(te?0:.08),3).translate(0,.15,0).rotateZ(-te*.38).translate(te*.05,0,0)));G.onBeforeCompile=te=>{te.uniforms.wind=d,te.uniforms.poke=b,te.vertexShader=`uniform float wind; uniform vec4 poke;
${te.vertexShader}`.replace("#include <begin_vertex>",`#include <begin_vertex>
float ph = instanceMatrix[3][0] * 0.9 + instanceMatrix[3][2];
transformed.x += (sin(wind * 1.7 + ph) * 0.09 + sin(wind * 3.9 + ph * 2.0) * 0.025) * position.y * 3.0;
vec2 away = vec2(instanceMatrix[3][0], instanceMatrix[3][2]) - poke.xy; transformed.x += poke.z * exp(-dot(away, away) * 1.6) * sin(poke.w * 11.0 + ph) * position.y * 1.5;`)};let F=new st,H=new st,W=[];for(let te=0;te<520;te++){let Q=(wt(te,7,1)-.5)*26,ne=-6.5+wt(te,7,2)*9.8;hl(Q,ne)>1.2&&W.push([Q,ne,te])}N=new Cs(U,G,W.length);let Z=new Zt,X=new Li;W.forEach(([te,Q,ne],we)=>{let Fe=.7+wt(ne,7,3)*.8;Z.compose(_e(te,Xr(te,Q),Q),X.setFromAxisAngle(_e(0,1,0),wt(ne,7,4)*6),_e(Fe,Fe,Fe)),N.setMatrixAt(we,Z),N.setColorAt(we,F.set(6270527).lerp(H.set(10935388),wt(ne,7,5)))}),N.receiveShadow=!0}let V=[[2.9,6.3,-20,.8],[8,5.6,-20,.95],[-9,6,-21,.9],[16,6.6,-23,1],[-17,6.4,-22,1],[4,7,-25,1.3],[-5,6.9,-25,1.25],[12,5.2,-26,1.1],[-13,5.1,-26,1.15],[0,5,-27,1.1]].map(([U,F,H,W])=>{let Z=Qe();return[[-1.4,0,.8],[-.4,.42,1.15],[.75,.3,.95],[1.6,-.05,.7],[.2,-.2,1]].forEach(([X,te,Q])=>Z.add(I(ve(Q,Q*.72,Q*.7,16777215,{detail:2,jitter:.08,tint:.02}),X,te,0))),hn(Z,{cast:!1}),Z.scale.setScalar(W),Z.userData.s=W,Z.children.forEach(X=>{X.receiveShadow=!1,X.material=$f}),I(Z,U,F,H)});return{root:Qe(i,N,T,S,...e.map(U=>U.g),...V),wind:d,sails:T,clouds:V,pieces:e,apples:t,red:S,poke:b,grassMat:G,house:y,door:p,cap:u}}var $f=new Tn({color:16777215,emissive:10470616,emissiveIntensity:.55,roughness:1});function Jf(i,e,t){let n=Qe();n.add(I(ve(.36,.34,.47,i,{detail:2}),0,.66,-.02,-.12),I(ve(.27,.3,.27,i),0,.72,.27));let s=Ei("neck",0,.78,.26);s.add(qn([0,-.04,0],[0,.36,.14],.2,.115,i),I(ve(.15,.155,.16,i),0,.42,.16));let r=I(kh(.55),0,.57,.17);s.add(r,I(mn(.055,.15,4,me.beak,{jitter:0}),0,.4,.35,ht/2+.1),I(ve(.035,.075,.035,me.red,{detail:1}),0,.3,.29));for(let a of[-1,1]){let l=I(Qe(),a*.105,.46,.255);l.userData.part="eye",l.add(an(.042,16777215),I(an(.028,me.ink),a*.012,0,.02)),s.add(l)}n.add(s);for(let a of[-1,1]){let l=Ei("wing",a*.33,.8,.06);l.userData.side=a,[[0,.3],[-.13,.25],[-.25,.19]].forEach(([h,f],u)=>l.add(I(ve(.055,f,.13,u?e:i,{detail:1}),0,-.14-u*.015,h,.75))),n.add(l)}let o=Ei("tail",0,.86,-.42);return[-.6,-.2,.2,.6].forEach((a,l)=>{let h=I(ve(.07,.3-fn(a)*.1,.04,l%2?e:i,{detail:1}),ee(a)*.16,.16,-.05);h.rotation.z=-a*.7,o.add(h)}),o.rotation.x=-.5,n.add(o),n.add(An(-.15,.4),An(.15,.4)),n.scale.setScalar(t),n}function U2(){let i=Jf(12866348,8204066,.52),e=i.children.find(n=>n.userData.part==="neck"),t=i.children.find(n=>n.userData.part==="tail");return e.add(I(kh(.85),0,.6,.17),I(ve(.19,.2,.17,15903034),0,.12,.06),I(ve(.05,.12,.04,me.red,{detail:1}),0,.26,.3)),t.clear(),[[-.5,2059095],[-.22,2853484],[0,1527621],[.22,2853484],[.5,2059095]].forEach(([n,s],r)=>{let o=.62-fn(n)*.35;t.add(qn([n*.2,0,0],[n*.5,o,-.16],.085,.07,s),qn([n*.5,o,-.16],[n*.75,o+.02-r%2*.05,-.5],.07,.015,s))}),i}function Qp(){let i=Qe();i.add(I(ve(.3,.29,.31,16767055),0,.38,0));let e=Ei("neck",0,.55,.06);e.add(I(ve(.23,.22,.22,16769130),0,.14,.05),I(mn(.055,.12,4,me.beak,{jitter:0}),0,.12,.29,ht/2));for(let t of[-.11,.11]){let n=Ei("eye",t,.18,.235,an(.034,me.ink));e.add(n)}i.add(e);for(let t of[-1,1]){let n=Ei("wing",t*.27,.46,0,I(ve(.05,.14,.11,16172087,{detail:1}),0,-.1,-.02,.4));n.userData.side=t,i.add(n)}return i.add(An(-.1,.2),An(.1,.2)),i.scale.setScalar(.42),i}var Us=Object.keys(Vo),F2=["robot","titan","diamond","hunter","kaiju","street","rock","star"],O2={egg:.4,chick:.385,noodle:.335,cool:.38,puff:.42,tall:.375,runner:.415,flyer:.425,big:.45,king:.45};function k2(i,e,t){kf({act:"idle",t:0}),Go(e);let n=Us[i]||Us[0],s=t?Jp(n,t):Vo[n]();return kf(null),Go(""),n==="runner"&&(s.children[0].rotation.y=0,s.children[0].position.x=0),s.scale.setScalar(O2[n]),s}var ur=class{constructor(e,{ink:t=.02,hop:n=!1,size:s=1,flat:r=null}={}){this.flat=r,this.root=Qe(),this.body=Qe(),this.tilt=Qe(this.body),this.root.add(this.tilt);let o=e.scale.x;e.scale.setScalar(1),hn(e,{ink:t}),this.p={leg:[],wing:[],tail:[],eye:[],neck:[],sit:[]},this.seated=!!e.userData.seated,this.waddle=e.userData.waddle||.07;let a=this.seated?0:.5;this.hip=a;let l=I(Qe(),0,-a,0);for(let h of[...e.children])h.userData.part==="leg"?this.root.add(h):l.add(h);this.body.add(l),this.tilt.position.y=a,this.root.traverse(h=>{h.userData.part&&this.p[h.userData.part].push(h)}),this.scale=o*s,this.root.scale.setScalar(this.scale),this.height=r?r.height:new xi().setFromObject(this.root).max.y,Object.assign(this,{hop:n||!this.p.leg.length,pos:_e(),h:0,v:0,phase:pt(),peck:0,flap:0,joy:0,blink:Y(1,4),goal:null,held:!1,y:0,vy:0,want:0,shake:0,think:Y(0,3),startled:0,gaze:0,wob:0,duck:0,sail:0,glide:0,tub:!1,perch:0,doze:0,asleep:!1,sl:0,crouch:0,leap:0,act:null,actAt:Y(1,4)}),this.sq=new ps(210,9.5),this.roll=new ps(70,3.6),this.t={beat:Y(0,6),rock:Y(0,6),tail:0,flap:0,sleep:Y(0,6)},this.s={joy:0,wob:0,scare:0,run:0}}go(e,t,n){!this.seated&&!this.tub&&!this.asleep&&(this.goal={x:e,z:t,speed:n})}get busy(){return!!this.goal}jump(e=2.2,t=!1){this.asleep||(this.seated?(this.wob=1,this.sq.kick(-1.6)):this.y<=0&&!this.crouch&&(this.leap=e,this.crouch=t?.001:.13))}nudge(e=1){this.roll.kick((pt()<.5?-1:1)*1.5*e),this.sq.kick(-.6*e)}idle(e){if(!(!this.goal&&!this.held&&!this.asleep&&!this.doze&&!this.startled&&!this.want&&!this.sail&&this.y<=0&&!this.gaze&&this.joy<.5))return this.act=null,this.actAt=Y(1.2,3),{yaw:0,roll:0,up:0,wing:0,hop:0,nod:0};if(!this.act&&(this.actAt-=e)<0){let a=["look","look","tilt","bop","fluff","stretch"].filter(l=>l!==this.lastAct);this.act={n:this.lastAct=Ln(a),t:0,side:pt()<.5?-1:1}}let n={yaw:0,roll:0,up:0,wing:0,hop:0,nod:0},s=this.act;if(!s)return n;let r={look:2.6,tilt:1.9,bop:1.15,fluff:1.3,stretch:1.8}[s.n],o=(s.t+=e)/r;if(o>=1)return this.act=null,this.actAt=this.chad?Y(1,3.2):Y(3,8),n;if(s.n==="look")n.yaw=s.side*.6*(o<.5?Ns(o*2,.3):-Ns(o*2-1,.3));else if(s.n==="tilt")n.roll=s.side*.2*Ns(o,.22),n.up=.03*Ns(o,.22);else if(s.n==="bop"){let a=fn(ee(o*ht*2));n.hop=a*.16,n.up=(a-.45)*.1*Ns(o,.15),n.wing=a*.5}else if(s.n==="fluff"){let a=ee(o*ht);n.roll=ee(o*ht*6)*.085*a,n.wing=a*.35,n.up=-.04*a}else{let a=Ns(o,.3);n.up=.085*a,n.wing=a*.9,n.nod=-.16*a}return n}update(e,t){if(this.goal&&!this.held){let R=this.goal.x-this.pos.x,C=this.goal.z-this.pos.z,O=rn(R,C);O<.07?this.goal=null:(this.h=Fs(this.h,Wn(R,C),7,e),this.v=Nt(this.v,ln(this.goal.speed,O*5+.15),6,e))}this.goal||(this.v=Nt(this.v,0,9,e)),this.held||(this.pos.x+=ee(this.h)*this.v*e,this.pos.z+=mt(this.h)*this.v*e),this.asleep&&!this.seated&&!this.held&&(this.h=Fs(this.h,this.bedH,1.6,e));let n=this.s,s=this.t,r=this.small??(this.small={yaw:0,roll:0,up:0,wing:0,hop:0,nod:0}),o=this.idle(e);for(let R in r)r[R]=Nt(r[R],o[R],R==="roll"?9:18,e);n.joy=Nt(n.joy,this.joy,5,e),n.scare=Nt(n.scare,this.startled?1:0,8,e),this.sl=Nt(this.sl,this.asleep?1:0,2.2,e),this.glide=Nt(this.glide,this.sail?1:0,6,e),this.crouch&&(this.crouch-=e)<=0&&(this.crouch=0,this.vy=this.leap,this.sq.kick(2.1)),this.sail&&!this.held?(this.y=Nt(this.y,this.sail+ee(t*2.6)*.07,1.9,e),this.vy=0):(this.y>0||this.vy>0)&&(this.vy-=9*e,this.y+=this.vy*e,this.y<=0&&(this.sq.kick(ft(-3,this.vy*1.05)),this.y=0,this.vy=0));let a=n.run=Je(this.v/.6)*(1-this.glide),l=Je((this.v-1)/1.5),h=ft(this.y>.02?.9:0,this.flap,l*.8);this.phase+=this.v*e/(this.hop?.55:.62*ft(.6,this.scale/.4)),s.beat+=e*(2.6+n.joy*4.4),s.tail+=e*(2.6+a*7+n.joy*5),s.flap+=e*(h>.3?23:10),s.sleep+=e*1.35;let f=this.phase*ht*2,u=this.sl;this.p.leg.forEach(R=>{var O;let C=f+(R.userData.side>0?ht:0);R.visible=u<.7,R.rotation.x=R.userData.base.x+(this.held?.5+ee(t*2.4+R.userData.side)*.12:-ee(C)*(.65+l*.35)*a),R.position.y=((O=R.userData).y??(O.y=R.position.y))+ft(0,mt(C))*.1*a}),this.peck=Nt(this.peck,this.want,this.chad?9:12,e),this.flapS=Nt(this.flapS||0,ft(h,n.joy*.5,r.wing),12,e),this.p.wing.forEach(R=>{let C=R.userData.side;R.rotation.z=R.userData.base.z+C*Ce(this.flapS*(.75+(r.wing&&!h?.12:.6)*ee(s.flap))+.05*ee(s.beat*.9),1.45+.28*ee(t*6),this.glide)}),this.p.tail.forEach(R=>{R.rotation.z=R.userData.base.z+ee(s.tail)*(.06+n.joy*.2)*(1-u)}),this.p.neck.forEach(R=>{R.rotation.x=R.userData.base.x+this.peck*1.45+l*.35+ee(f*2)*.12*a+ee(s.beat-.9)*.03+r.nod-this.sq.x*.5+u*(this.chad?.35:.5),R.rotation.y=r.yaw+u*(this.chad?0:1.1),R.rotation.z=r.roll*.7+u*.12}),this.blink-=e,this.blink<0&&(this.blink=pt()<.2?.32:Y(1.8,5));let p=this.asleep||this.doze?.08:this.joy>.6?.25:this.blink<.13?.1:this.startled?1.2:1;this.p.eye.forEach(R=>{R.scale.y=Nt(R.scale.y,p,24,e)});let y=1-a,m=(this.hop?fn(ee(f/2))*.32*a:fn(ee(f))*.05*a)+(fn(ee(s.beat))*.13*n.joy+r.hop)*y*(1-u),T=this.p.neck.length?.35:1,v=this.p.neck.length?.45:this.hop?.4:.72,_=this.roll.step(e);if(this.up=Nt(this.up||0,this.gaze,5,e),this.tilt.rotation.set(this.peck*v-this.up*.42+l*.22-n.joy*.08+r.nod*.5+u*.06,r.yaw*.5*T,(this.hop?0:ee(f)*this.waddle*a)+ee(t*5)*this.shake*.05+ee(s.beat)*n.joy*.09*y+r.roll*T+_-this.glide*.16*ee(t*1.7)),this.tilt.position.y=this.hip+m-this.peck*(this.p.neck.length?.03:.06)-u*(this.p.leg.length?.27:0),this.seated){this.wob=Nt(this.wob,this.joy*.45,1.3,e),n.wob=Nt(n.wob,this.wob,7,e),s.rock+=e*(1.8+n.wob*2.4);let R=this.startled&&!this.held?1-.5*Ns(t*.28%1,.3):u*.32;this.duck=Nt(this.duck,R,6,e);let C=(.04+n.wob*.2)*(1-u*.7);this.tilt.rotation.set(ee(s.rock*.8+1)*C*.45+this.peck*.2-this.up*.12,0,ee(s.rock)*C+_),this.p.sit.forEach(O=>{var S;O.position.y=((S=O.userData).y??(S.y=O.position.y))-this.duck*.42+ee(s.beat)*.018+ft(0,r.up)*1.2+r.hop*.8,O.rotation.set(this.peck*.95-this.up*.2+r.nod+u*.12,(ee(t*.7)*.12+r.yaw*1.2)*(1-this.peck)*(1-u),ee(s.rock-.8)*C*.8+r.roll+_*.6+u*.13)})}let E=this.sq.step(e,this.crouch?-.17:0)+ee(s.beat)*(.016+n.joy*.03)*(1-u)+ee(s.sleep)*.045*u+r.up-n.scare*.05;this.body.scale.set(1-E*.55,1+E,1-E*.55),this.perch=Nt(this.perch,this.tub==="in"?.26:0,14,e),this.held||(this.root.position.set(this.pos.x,this.y+this.perch,this.pos.z),this.root.rotation.set(0,this.h,0))}},z2=[16237469,15973783,15902601],ol=4862246,Bh={smile:[.02,-.12,.05,.9,0,1],laugh:[.04,-.15,.2,1,.75,1],love:[.045,-.3,.82,1,0,1],care:[.03,-.3,.3,.7,.1,1.05],wow:[.07,-.1,-.1,.4,.6,1.1],bored:[-.015,.12,.42,-.55,0,.95],sly:[-.01,.42,.45,.55,0,.95],hungry:[.03,-.4,.3,-.7,.15,1],drool:[.05,-.05,0,.25,.45,1.25],sip:[.03,0,.75,0,.12,1],sad:[.05,-.5,.3,-.85,0,1.1],yawn:[.05,-.25,.97,0,.95,1],sleepy:[.01,-.1,.62,.2,0,.95],rage:[-.035,.8,-.1,-.35,1,.55],sneak:[-.03,.75,.25,.85,.12,.6],evilgrin:[-.03,.75,.05,1,.8,.6],dizzy:[.05,-.4,.55,-.3,.35,.5]};function B2(){let i=Object.assign(document.createElement("canvas"),{width:64,height:64}),e=i.getContext("2d");e.fillStyle="#c04a36",e.fillRect(0,0,64,64),e.globalAlpha=.55,e.fillStyle="#66261f";for(let n of[4,36])e.fillRect(n,0,14,64),e.fillRect(0,n,64,14);e.globalAlpha=.8,e.fillStyle="#e8a37a";for(let n of[26,58])e.fillRect(n,0,3,64),e.fillRect(0,n,64,3);let t=new Ks(i);return t.colorSpace=Hn,t.wrapS=t.wrapT=_o,(n,s)=>{let r=t.clone();return r.repeat.set(n,s),new Tn({map:r,roughness:.9})}}var al=.27,em=.26,tm=.33,Wf=.33,ll=.72,H2=_e(0,1.7,9),nm=_e(0,-1,0),nn=_e(),zn=_e(),Xf=_e(),Hh=_e();function qf(i,e,t,n){let{a:s,b:r,up:o,lo:a,end:l}=i;nn.copy(t).sub(e);let h=Je(nn.length(),.06,s+r-.002);nn.normalize();let f=Je((s*s+h*h-r*r)/(2*s*h),-1,1);zn.copy(n).addScaledVector(nn,-n.dot(nn)).normalize(),Hh.copy(e).addScaledVector(nn,s*f).addScaledVector(zn,s*qr(1-f*f)),Xf.copy(e).addScaledVector(nn,h),o.position.copy(e),o.quaternion.setFromUnitVectors(nm,zn.copy(Hh).sub(e).normalize()),a.position.copy(Hh),a.quaternion.setFromUnitVectors(nm,zn.copy(Xf).sub(Hh).normalize()),l.position.copy(Xf)}var jf=class{constructor(e,t=!1){this.stage=e,this.aunt=t,this.hi=0,this.shoulder=_e(t?.222:.25,.5,0);let n=e===1,s=e===3,r=.011,o=z2[e-1];this.root=Qe(),this.fall=Qe(),this.root.add(this.fall),this.torso=Qe(),this.head=Qe(),this.fall.add(this.torso);let a=B2(),l=14207398,h=4682655,f=n?h:4541274,u=(H,W)=>n?a(H,W):null,p=(H,W,Z)=>{let X=Xe(H,l,{jitter:.008});if(n){let te=new Pt(H.index?H.toNonIndexed():H,u(W,Z));return te.geometry.computeVertexNormals(),te.castShadow=te.receiveShadow=!0,te.userData.keep=!0,te}return X},y=(H,W,Z,X)=>I(Xe(new lt(H,W,Z,9),X,{jitter:.008}),0,-Z/2,0),m=Qe();m.add(p(new _i([[0,-.03],[.215,-.03],[.235,.1],[.225,.28],[.265,.45],[.23,.56],[.1,.62],[0,.62]].map(([H,W])=>new be(H,W)),14).scale(1,1,.86),6,3)),m.add(I(Xe(new lt(.09,.1,.14,9),o,{jitter:0}),0,.64,0));let T=(H,W,Z,X,te,Q,ne)=>{for(let we=0;we<Q;we++){let Fe=te*2/Q,ce=Xe(new lt(H,W,Z,1,1,!0,-te+we*Fe,Fe).scale(1,1,.9),ne(we),{jitter:0,extra:{side:Kt}});m.add(I(ce,0,X,0))}};if(n){T(.25,.25,.2,.09,ht,14,()=>h),T(.268,.25,.26,.31,.78,5,()=>h),m.add(I(Le(.17,.12,.025,3827354),0,.33,.24,.05),I(Le(.17,.02,.03,15978374),0,.385,.245,.05));for(let H of[-.14,.14])m.add(Ct([H,.42,.215],[H*1.05,.6,.06],.028,3827354),Ct([H*1.05,.6,.06],[H*.7,.2,-.215],.028,3827354),I(an(.026,16764757),H,.42,.24))}else{T(.226,.23,.12,.02,ht,12,()=>f);let H=16644851,W=15656922;T(.268,.258,.32,.32,.72,5,()=>H);for(let Z of[-1,1])m.add(Ct([Z*.16,.47,.2],[Z*.09,.64,.02],.016,W),Ct([Z*.2,.17,.155],[Z*.05,.17,-.215],.016,W),I(ve(.09,.04,.025,H,{detail:1}),Z*.08,.17,-.235,0,0,Z*.5));s&&m.add(I(cr(.085,15221039),0,.34,.235,.04)),this.skirt=Ei("skirt",0,.17,0);for(let Z=0;Z<6;Z++){let X=.31666666666666665;this.skirt.add(I(Xe(new lt(.262,s?.36:.33,.44,1,2,!0,-.95+Z*X,X).scale(1,1,.92),Z%2?W:H,{jitter:0,extra:{side:Kt}}),0,-.22,0))}this.skirt.add(I(Le(.2,.11,.02,W),0,-.13,.275,-.12)),m.add(this.skirt)}if(this.chest=hn(m,{ink:r}),this.torso.add(m),t){let H=W=>1+.1*Math.exp(-(((W-.02)/.1)**2))-.17*Math.exp(-(((W-.27)/.12)**2))-.12*Math.exp(-(((W-.52)/.12)**2));m.children.forEach(W=>{if(!W.isMesh)return;let Z=W.geometry.attributes.position;for(let X=0;X<Z.count;X++){let te=H(Z.getY(X));Z.setXYZ(X,Z.getX(X)*te,Z.getY(X),Z.getZ(X)*te)}Z.needsUpdate=!0}),this.skirt&&this.skirt.scale.set(.96,1,.96)}let v=(H,W,Z,X,te,Q)=>([X,te,Q].forEach(ne=>{hn(ne,{ink:r}),H.add(ne)}),{a:W,b:Z,up:X,lo:te,end:Q}),_=H=>{let W=Qe(),Z=Qe(),X=Qe(),te=n?al:al*.62;W.add(I(p(new lt(.088,n?.08:.092,te,9),3,1.4),0,-te/2,0),I(p(new pn(.094,1),2,1),0,0,0)),n?W.add(I(Xe(new lt(.088,.088,.06,9),14854264,{jitter:0}),0,-al+.02,0)):W.add(y(.062,.056,al,o)),Z.add(an(.058,o,.8),y(.056,.045,em,o)),X.add(I(ve(.062,.068,.056,o,{detail:2,jitter:.004}),0,-.02,0));for(let Q=0;Q<4;Q++)X.add(I(ve(.018,.038,.02,o,{detail:1,jitter:0}),-.036+Q*.024,-.075,.018));return X.add(I(ve(.02,.036,.022,o,{detail:1,jitter:0}),H*-.058,-.03,.03,0,0,H*-.6)),v(this.torso,al,em,W,Z,X)},E=()=>{let H=Qe(y(.115,.098,tm,f)),W=Qe(an(.098,f,.9),y(.098,.088,Wf-.05,f),I(Xe(new lt(.102,.105,.06,9),n?11127782:9143688,{jitter:.01}),0,-Wf+.08,0)),Z=Qe();return n&&H.add(I(Le(.1,.1,.02,13998690),.01,-.24,.105,0,0,.2)),Z.add(I(ve(.088,.07,.15,8013099,{detail:2}),0,-.035,.05),I(Le(.15,.03,.27,5122844),0,-.095,.05),I(Xe(new lt(.078,.085,.1,9),8013099),0,.02,0)),v(this.fall,tm,Wf,H,W,Z)};this.arms=[_(-1),_(1)],this.legs=[E(),E()],t&&(this.arms.forEach(({up:H,lo:W,end:Z})=>{for(let X of[H,W])X.scale.set(.84,1,.84);Z.scale.setScalar(.9)}),this.legs.forEach(({up:H,lo:W})=>{H.scale.set(.95,1,.95),W.scale.set(.9,1,.9)})),this.eyes=[],this.brows=[],this.makeHead(n,s,o,r),this.head.traverse(H=>{H.receiveShadow=!1}),this.torso.add(this.head),this.head.position.set(0,.67,.015),this.head.scale.setScalar(1.24),this.items={};let R=(H,W,Z)=>{hn(Z,{ink:.008}),Z.visible=!1,this.arms[W].end.add(Z),this.items[H]=Z},C=Qe(Vr([[0,0],[.1,.01],[.17,.08],[.195,.16],[.17,.16],[.14,.09]],9264184,10,{extra:{side:Kt}}),I(ve(.165,.07,.165,16238145,{detail:2}),0,.125,0));for(let H=0;H<12;H++)C.add(I(ve(.02,.02,.02,16768890,{detail:0}),(wt(H,1,8)-.5)*.22,.185,(wt(H,2,8)-.5)*.22));R("bowl",0,I(C,.05,-.07,.07));let O=Qe(Xe(new lt(.12,.14,.24,10),5223656),qn([0,-.06,.12],[0,.15,.36],.036,.026,5223656),I(Xe(new lt(.065,.03,.05,8),3839176),0,.17,.38,.85));O.add(I(Xe(new Vn(.1,.016,5,10,ht),3839176,{jitter:0}),0,.11,0,0,ht/2)),R("can",1,I(O,0,-.2,.02));let S=Qe();for(let H=0;H<6;H++)S.add(I(ve(.032,.032,.032,H%2?15963027:15235192,{detail:1}),ee(H*1.1)*.03,-.05-H*.042,.02));R("worm",1,S),R("spoon",1,I(Qe(Ct([0,-.12,0],[0,.3,0],.018,11039039),I(ve(.062,.088,.03,12421200,{detail:1}),0,.36,0)),0,0,.03,0,0,-2.6)),R("cup",1,I(Qe(Xe(new lt(.065,.055,.14,10),15227466,{jitter:.004}),I(Xe(new lt(.055,.055,.01,10),12577019,{jitter:0}),0,.068,0)),0,.02,.075));let d=Qe(I(Le(.2,.28,.03,13124666),-.1,0,0,0,.3),I(Le(.2,.28,.03,13124666),.1,0,0,0,-.3),I(Le(.18,.25,.03,16775400),-.095,0,.018,0,.3),I(Le(.18,.25,.03,16775400),.095,0,.018,0,-.3));d.add(I(ve(.045,.04,.012,16777215,{detail:1}),.1,0,-.022,0,-.3),I(ve(.025,.025,.012,16777215,{detail:1}),.128,.05,-.028),I(ve(.012,.016,.01,16767053,{detail:0}),.15,.048,-.034)),R("book",0,I(d,.12,.03,.05,-.35,ht));let b=Qe(Ct([0,-.08,0],[0,.2,0],.022,3486268),I(Xe(new lt(.19,.155,.065,14),4933973,{jitter:0}),0,.38,0,ht/2),I(Xe(new lt(.155,.155,.012,14),7697023,{jitter:0}),0,.38,.032,ht/2));R("pan",0,I(b,0,0,.02));let G=new Di([[-.035,0],[.045,0],[.045,.22],[-.028,.34]].map(([H,W])=>new be(H,W)));R("knife",1,I(Qe(Ct([0,-.07,0],[0,.09,0],.022,3877434),I(Xe(new qi(G,{depth:.016,bevelEnabled:!1}),15134452,{jitter:0}),0,.09,-.008)),0,0,.02)),R("key",1,I(Qe(I(Xe(new Vn(.05,.015,5,12),me.gold,{jitter:0}),0,-.13,0),Ct([0,-.18,0],[0,-.32,0],.014,me.gold),I(Le(.05,.03,.014,me.gold),.025,-.3,0)),0,0,.03));let N=Qe(Ct([0,0,-.62],[0,0,.66],.078,7309898),Ct([0,0,.6],[0,0,.72],.098,5136950),qn([0,0,-.58],[0,0,-.74],.08,.12,5136950),Ct([0,0,.12],[0,0,.18],.084,15978374),I(Le(.05,.17,.07,3817810),0,-.13,.1),I(Le(.07,.11,.15,3817810),-.1,.08,.2),I(Le(.075,.07,.02,6746367),-.1,.09,.29));hn(N,{ink:.008}),N.visible=!1,N.scale.setScalar(1.1),I(N,.16,.58,.12),this.torso.add(N),this.items.tube=N,this.aimUp=.6,this.kick=0;let V=12088122,U=Qe(I(Xe(new lt(.175,.175,.085,14),V,{jitter:0}),-.12,0,0,ht/2),I(Xe(new lt(.13,.13,.085,12),V,{jitter:0}),.09,0,0,ht/2),I(Xe(new lt(.16,.16,.01,14),15117154,{jitter:0}),-.12,0,.042,ht/2),I(Xe(new lt(.115,.115,.01,12),15117154,{jitter:0}),.09,0,.042,ht/2),I(Xe(new lt(.05,.05,.012,10),4860958,{jitter:0}),0,0,.044,ht/2),I(Le(.42,.042,.03,6043686),.38,0,.04),I(Le(.12,.07,.03,V),.63,0,.03),I(Le(.03,.09,.02,4860958),-.18,0,.05));hn(U,{ink:.008}),I(U,0,.24,.32,0,-.12,.33),U.visible=!1,this.torso.add(U),this.items.guitar=U;let F=Qe(qn([0,0,-.08],[0,0,.72],.014,.009,8213046));hn(F,{ink:.005}),this.marsh=new Pt(new lt(.055,.055,.09,10).rotateX(ht/2),new Tn({color:16777215})),this.marsh.position.z=.71,F.add(this.marsh),I(F,.15,.2,.38,-.12),F.visible=!1,this.torso.add(F),this.items.stick=F,this.root.traverse(H=>{H.isMesh&&(H.frustumCulled=!1)}),Object.assign(this,{pos:_e(),h:0,v:0,phase:0,goal:null,act:"idle",at:0,face:"smile",f:[...Bh.smile],look:null,talk:0,blink:2,down:0,wild:0}),this.cur={hip:ll,lean:0,twist:0,roll:0,hx:0,hy:0,hz:0,L:_e(-.34,0,.06),R:_e(.34,0,.06),gx:0,gz:0,kneel:0,sit:0}}makeHead(e,t,n,s){let r=this.head,o=Qe(),a=Qe(),l=new pn(1,5),h=l.attributes.position;for(let d=0;d<h.count;d++){let b=h.getX(d),G=h.getY(d),N=h.getZ(d),V=G<0?1+G*.2:1;h.setXYZ(d,b*.272*V,.29+G*(G<0?.285:.3),N*.262*V)}let f=new Pt(l,new Tn({color:n}));l.computeVertexNormals();let u=new pn(1,5).attributes.position;for(let d=0;d<h.count;d++){let b=_e(u.getX(d)/.272,u.getY(d)/.29,u.getZ(d)/.262).normalize();l.attributes.normal.setXYZ(d,b.x,b.y,b.z)}o.add(f),this.surface=(d,b)=>p(d,b);let p=(d,b)=>{let G=(b-.29)/(b<.29?.285:.3),N=G<0?1+G*.2:1;return qr(ft(.02,1-G*G-(d/(.272*N))**2))*.262*N};for(let d of[-1,1])o.add(I(ve(.04,.072,.052,n,{detail:2,jitter:.003}),d*.278,.28,0,0,0,d*-.15),I(ve(.02,.042,.02,14916216,{detail:1,jitter:0}),d*.292,.28,.025));o.add(I(ve(.285,.21,.275,ol,{detail:2,jitter:.015}),0,.42,-.035),I(ve(.268,.25,.17,ol,{detail:2,jitter:.015}),0,.31,-.13));let y=(d,b,G,N)=>{let V=mn(N,G,4,new st(ol).offsetHSL(0,0,(wt(G,N,b.x)-.4)*.06).getHex(),{jitter:.006});V.position.copy(b).addScaledVector(d,G*.3),V.quaternion.setFromUnitVectors(_e(0,1,0),d),o.add(V)},m=e?[]:t?[[.5,.2,9,.3,1.5],[.56,.11,6,.36,2.2],[.42,.255,11,.24,.8]]:[[.51,.19,9,.17,-.15],[.58,.1,6,.2,.12],[.42,.255,11,.14,-.7]],T=t?.25:.75,v=t?.085:.08;m.forEach(([d,b,G,N,V],U)=>{for(let F=0;F<G;F++){let H=F/G*ht*2+U*.4;U===2&&mt(H)>.45||y(_e(ee(H)+T+(wt(F,U,1)-.5)*.7,V+(wt(F,U,2)-.5)*.4,mt(H)+(wt(F,U,3)-.5)*.5).normalize(),_e(ee(H)*b,d,mt(H)*b-.03),N*(.8+wt(F,U,4)*.5),v)}});for(let d=0;d<7;d++){let b=-.2+d*.066,G=d<3?-.5:.35;y(_e(G+(wt(d,6,1)-.5)*.5,t?-.35:-1,t?.75:.3).normalize(),_e(b,.5,qr(ft(.01,.07-b*b))-.02),.15+wt(d,6,2)*.05,e?.05:.062)}a.add(I(ve(.036,.042,.05,new st(n).offsetHSL(0,.03,-.045).getHex(),{detail:2,jitter:0}),0,.215,p(0,.215)+.02));for(let d of[-.165,.165])a.add(I(ve(.042,.027,.012,t?14243135:16095878,{detail:2,jitter:0}),d,.17,p(d,.17)-.002,0,d*3));let _=.108,E=.29,R=p(_,E),C=2958119;for(let d of[-1,1]){let b=new Pt(new Vn(.098,.0115,8,26),new Tn({color:C}));a.add(I(b,d*_,E,R+.052,0,d*.12),Ct([d*(_+.095),E+.02,R+.03],[d*.283,E+.03,.02],.0095,C,5))}if(a.add(Ct([-.018,E+.02,R+.062],[.018,E+.02,R+.062],.0105,C,5)),e){let b=Qe(),G=Xe(new lt(.47,.49,.03,20,1),15779685,{jitter:.03,tint:.14});b.add(G,I(Xe(new lt(.2,.268,.21,12),15779685,{tint:.12}),0,.11,0),I(ve(.2,.045,.2,15779685,{detail:1}),0,.21,0),I(Xe(new lt(.262,.274,.055,14),11551535,{jitter:0}),0,.045,0));for(let N=0;N<22;N++){let V=N/22*ht*2;b.add(I(mn(.012,.09,3,16768916,{jitter:0}),ee(V)*.485,0,mt(V)*.485,ht/2,0,-V+(wt(N,1,1)-.5)))}o.add(I(b,0,.475,-.03,-.13,0,.05));for(let N=0;N<9;N++){let V=ht*.62+N/8*ht*.76;y(_e(ee(V)*.5,-.8,mt(V)*.4).normalize(),_e(ee(V)*.25,.32,mt(V)*.24-.03),.13,.05)}}this.aunt&&this.longHair(e,t,o),hn(o,{ink:s*.7}),hn(a),r.add(o,a),this.eyes=[-1,1].map(d=>{let b=I(Qe(),d*_,E,R-.012);b.rotation.y=d*.2,b.scale.z=.62;let G=an(.079,t?16773356:16777215,.3);if(b.add(G),t)for(let H=0;H<7;H++){let W=H*.9+d,Z=(X,te)=>{let Q=mt(te)*X,ne=ee(te)*X;return[Q,ne,qr(ft(0,.0063-Q*Q-ne*ne))]};b.add(Ct(Z(.074,W),Z(.056,W+.12),.0028,14169644,4),Ct(Z(.056,W+.12),Z(.042,W-.05),.002,14169644,4))}let N=Qe(I(an(.04,7028518,.3),0,0,0),I(an(.029,1905174,.2),0,0,.022),I(new Pt(new vi(.0125,10,8),new dn({color:16777215})),.016,.02,.043));b.add(N);let V=new Tn({color:new st(n).offsetHSL(0,0,-.03),side:Kt,roughness:.8}),U=new Pt(new vi(.0865,18,10,0,ht*2,0,ht/2),V),F=new Pt(U.geometry,V);return b.add(U,F),r.add(b),{e:b,pupil:N,lid:U,low:F}}),this.brows=[-1,1].map(d=>{let b=I(Qe(ve(.075,t?.024:.018,.02,ol,{detail:2,jitter:.003})),d*.112,.42,p(.112,.4)+.045);return hn(b),r.add(b),b});let O=14,S=d=>{let b=new bn;b.setAttribute("position",new Pn(new Float32Array((O+1)*2*3),3));let G=[];for(let V=0;V<O;V++)G.push(V*2,V*2+1,V*2+2,V*2+1,V*2+3,V*2+2);b.setIndex(G);let N=new Pt(b,new dn({color:d,side:Kt}));return r.add(N),N};this.mouth={N:O,inside:S(5903894),tongue:S(14704730),teeth:S(16777215),lipT:S(8138792),lipB:S(8138792)}}longHair(e,t,n){let s=a=>new st(ol).offsetHSL(0,0,(wt(a,9,2)-.4)*.05).getHex(),r=e?0:t?1:.55,o=(a,l,h,f,u,p,y=0)=>{let m=y+(wt(p,7,1)-.5)*.5*r,T=f*(1+(wt(p,7,2)-.5)*.35*r),v=Qe(I(ve(u,T*.5,u*.8,s(p),{detail:2,jitter:.006}),0,-T*.45,0),I(mn(u*.72,T*.36,5,s(p),{jitter:.004}),0,-T*.95,0,ht));a.add(I(v,l,0,h,0,0,m))};this.mane=Ei("mane",0,.36,-.13),this.strands=Ei("strands",0,.36,.02);for(let a=0;a<7;a++){let l=(a-3)/3;o(this.mane,l*.225,-.1+l*l*.1,.74-fn(l)*.06,.088,a,l*(.08+r*.22))}for(let a=0;a<4;a++){let l=(a-1.5)/1.5;o(this.mane,l*.14,-.15,.6,.075,a+10,l*.1*(1+r*2))}for(let a of[-1,1])o(this.strands,a*.262,.07,.6,.05,a+20,a*(.03+r*.12)),o(this.strands,a*.278,-.02,.64,.06,a+30,a*(.06+r*.2));n.add(this.mane,this.strands)}setMouth(e,t,n=1){let{N:s,inside:r,tongue:o,teeth:a,lipT:l,lipB:h}=this.mouth,f=.118,u=(.108+ft(0,e)*.02-t*.012)*n,p=(y,m,T,v,_,E)=>{let R=y.geometry.attributes.position;R.setXYZ(m*2,T,v,this.surface(T,v)+E),R.setXYZ(m*2+1,T,_,this.surface(T,_)+E),R.needsUpdate=!0};for(let y=0;y<=s;y++){let m=y/s*2-1,T=m*u,v=1-m*m,_=e*.042*(m*m-.5),E=f+_+t*.018*v,R=f+_-t*.12*qr(ft(0,v)),C=.0085*(1-m*m*.5);p(r,y,T,E,R,.007),p(o,y,T,Ce(E,R,.62+m*m*.3),R,t>.3?.009:-.05),p(a,y,T,E,Ce(E,R,Je(t*1.2)*.3),t>.18?.0105:-.05),p(l,y,T,E+C,E-C,.012),p(h,y,T,R+C,R-C,t>.05?.012:.0115)}}go(e,t,n){this.goal={x:e,z:t,speed:n}}get busy(){return!!this.goal}do(e,t){this.act=e,this.at=0,t&&(this.face=t)}hold(...e){Object.entries(this.items).forEach(([t,n])=>{n.visible=e.includes(t)})}greet(e){return this.hi>0?!1:(this.hi=1.5,this.feel=e,!0)}world(e,t,n){return this.torso.localToWorld(_e(e,t,n))}update(e,t){if(this.at+=e,this.goal){let S=this.goal.x-this.pos.x,d=this.goal.z-this.pos.z,b=rn(S,d);b<.07?this.goal=null:(this.h=Fs(this.h,Wn(S,d),7,e),this.v=Nt(this.v,ln(this.goal.speed,b*4+.15),7,e))}this.goal||(this.v=Nt(this.v,0,11,e)),this.pos.x+=ee(this.h)*this.v*e,this.pos.z+=mt(this.h)*this.v*e,this.root.position.set(this.pos.x,0,this.pos.z),this.root.rotation.y=this.h;let n=this.at,s=Je(this.v/.5),r=Je((this.v-1.1)/1),o=.17+this.v*.085,a=this.act==="sneak";this.phase+=this.v*e/(o*4);let l=this.phase*ht*2,h=ee(l),f=ee(t*2)*.006,u={hip:ll-.015+f,lean:.03+s*.04+r*.24,twist:h*.12*s,roll:0,hx:0,hy:0,hz:0,sit:0,L:_e(-.33-s*.01,0+s*.06+r*.16,.07-h*(.17+r*.15)*s),R:_e(.33+s*.01,0+s*.06+r*.16,.07+h*(.17+r*.15)*s),kneel:0,rate:11},p=()=>u.L.set(-.2,.2,.33),y=ee(t*3);switch(this.act){case"bowl":p();break;case"scatter":{p();let S=n%1.25/1.25;if(u.lean=.12,u.hx=-.05,S<.35)u.R.set(-.04,.36,.36);else{let d=ri((S-.35)/.35);u.R.set(Ce(-.04,.5,d),Ce(.42,.14,d),Ce(.42,.42,d)),u.twist=Ce(.25,-.35,d)}u.rate=14;break}case"pour":u.R.set(.22,.26,.46),u.L.set(-.3,.1,.2),u.lean=.2,u.roll=-.06,u.hx=.15;break;case"offer":u.hip=.52,u.kneel=.7,u.lean=.28,u.R.set(.1,.24,.5+y*.015),u.L.set(-.24,.02,.26);break;case"lift":{let S=1-ri(n/.9-.45);u.hip=Ce(ll,.6,S),u.lean=.72*S,u.hx=-.25*S,u.L.set(-.2,.12,.36),u.R.set(.2,.1,.38);break}case"cuddle":{let S=n*.62%1,d=Je(S/.7),b=S>.7?ee((S-.7)/.3*ht):0;u.L.set(.06,.03,.4),u.R.set(.22+b*.05,Ce(.62,.3,S>.7?1-(S-.7)/.3:d),.5+b*.05),u.roll=ee(n*1.3)*.05,u.hz=-.14+ee(n*1.3)*.05,u.hx=.2,u.lean=-.07;break}case"strum":{let S=n*7;u.sit=1,u.lean=.05,u.L.set(-.12+ee(S)*.02,.2+ee(S)*.075,.43),u.R.set(.4-Yf(n/1.7)%3*.05,.42-Yf(n/1.7)%3*.02,.35),u.roll=ee(n*1.75)*.05,u.hz=ee(n*1.75)*.13,u.hx=.08;break}case"roast":u.sit=1,u.lean=.12,u.R.set(.15,.2,.36),u.L.set(-.22,.08,.3),u.roll=y*.012,u.hx=.1;break;case"munch":{let S=Je(n/.6);u.sit=1,u.R.set(Ce(.2,.05,S),Ce(.3,.7,S)+ft(0,ee(n*5))*.015,.33),u.L.set(-.24,.06,.28),u.hz=y*.04,u.lean=0;break}case"toss":{let S=ri((n-.45)/.25);u.sit=1,u.R.set(Ce(.42,.3,S),Ce(.6,.5,S),Ce(-.05,.48,S)),u.L.set(-.24,.06,.28),u.lean=.12*S,u.rate=16;break}case"yawn":{let S=Ns(n/2.4,.3);u.L.set(-.34-S*.12,Ce(.05,.98,S),.06),u.R.set(Ce(.33,.1,S),Ce(.05,.62,S),Ce(.08,.34,S)),u.lean=-.1*S,u.hx=-.22*S,u.hz=.08*S,u.rate=7;break}case"wave":u.R.set(.44+ee(n*9)*.08,.92,.12),u.hz=.1;break;case"rub":u.L.set(-.06+mt(n*4)*.07,.14+ee(n*4)*.05,.29),u.R.set(.35,.06,.15),u.lean=.13,u.hx=.25,u.roll=y*.02;break;case"drink":{let S=ri(n/.7)*(n>2.6?1-ri((n-2.6)/.6):1);u.R.set(Ce(.3,.05,S),Ce(.18,.72,S),Ce(.3,.33,S)),u.hx=-.28*S,u.lean=-.05*S;break}case"read":{u.L.set(-.12,.36,.36),u.R.set(.16,.34,.34);let S=ee(n*1.3)>.1;u.hx=S?.02:.32,this.face=S?"sly":"drool";break}case"hide":u.L.set(-.16,.14,-.26),u.R.set(.18,.16,-.24),u.lean=-.06,u.hy=.5,u.hx=-.15,u.roll=ee(n*3)*.04;break;case"stir":u.R.set(.3,.36+ee(n*3)*.02,.3),u.L.set(-.02+mt(n*4)*.05,.14+ee(n*4)*.04,.28),u.hz=y*.05;break;case"chase":u.L.set(-.46,.8+h*.05,-.08),u.R.set(.46,.3-h*.06,.36),u.lean=.3,u.hx=-.22;break;case"sneak":u.hip=.6+fn(h)*.03,u.L.set(-.42,.66,-.02),u.R.set(.3,.26,.42),u.lean=.4,u.hx=-.3,u.roll=h*.08;break;case"shout":u.L.set(-.44,.88+ee(n*16)*.05,.1),u.R.set(.46,.66+ee(n*16+1)*.05,.24),u.lean=.12,u.hx=-.1+ee(n*20)*.02;break;case"aim":{let S=this.aimUp,d=this.kick*.09;u.lean=-.04-this.kick*.12,u.twist=0,u.R.set(.14,.42,.24-d),u.L.set(.08,.47+ee(S)*.27,.22+mt(S)*.27-d),u.hz=.16,u.rate=16;break}case"stoop":u.hip=.46,u.kneel=.8,u.lean=.55,u.R.set(.24,-.12,.36),u.L.set(-.24,.05,.28),u.rate=14;break;case"cheer":{let S=n*9;u.hip=ll-.04-fn(ee(S))*.05,u.lean=-.08,u.R.set(.16,.66+ee(S)*.04,.24),u.L.set(-.42,.95+ee(S)*.07,.06),u.hx=-.12,u.roll=ee(S/2)*.05,u.rate=13;break}case"gaze":u.L.set(-.3,.02,.08),u.R.set(.13,.86,.3),u.lean=-.1,u.hx=-.12;break;case"down":u.L.set(-.46,.7,.16),u.R.set(.46,.66,.18),u.hx=-.5+ee(n*3)*.06;break;case"dance":{let S=n*5.2;u.hip=ll-.05-fn(ee(S))*.05,u.roll=ee(S)*.14,u.twist=ee(S/2)*.35,u.L.set(-.4,.62+ee(S)*.25,.16),u.R.set(.4,.62-ee(S)*.25,.16),u.hz=-ee(S)*.16;break}case"key":u.R.set(.32+ee(n*6)*.03,.62,.32),u.L.set(-.3,.12,.14),u.hz=.12,u.roll=y*.03;break;default:u.hz=ee(t*.7)*.03,this.items.spoon.visible&&(u.R.set(.35,.06,.15),u.L.set(-.05,.13,.29)),this.items.pan.visible&&(u.L.set(-.36,.3,.26),u.R.set(.36,.24,.3))}if(this.hi>0){this.hi-=e;let S=1.5-this.hi;this.feel==="sad"?(u.hx+=.32,u.hz+=.1,u.lean+=.06):this.feel==="angry"?(u.twist+=ee(S*26)*.09*ft(0,1-S),u.lean+=.1):(u.hip-=.07*ft(0,ee(S*11))*(S<.6?1:0),u.hz+=ee(S*6)*.1),["calm","fond"].includes(this.feel)&&["idle","bowl","gaze","rub"].includes(this.act)&&!this.items.knife.visible&&!this.items.tube.visible&&(u.R.set(.44+ee(S*11)*.08,.92,.12),u.rate=14)}let m=this.cur,T=u.rate;u.sit&&(u.hip=.37+f);for(let S of["sit","hip","lean","twist","roll","hx","hy","hz","kneel"])m[S]=Nt(m[S],u[S],T,e);m.L.lerp(u.L,1-Math.exp(-T*e)),m.R.lerp(u.R,1-Math.exp(-T*e));let v=this.hi>0?H2:this.look;if(v){nn.copy(v);let S=nn.x-this.pos.x,d=nn.z-this.pos.z,b=Wn(ee(Wn(S,d)-this.h),mt(Wn(S,d)-this.h)),G=Wn(1.4-nn.y,ft(.35,rn(S,d)));m.gx=Nt(m.gx,Je(b,-1.2,1.2),6,e),m.gz=Nt(m.gz,Je(G,this.act==="gaze"||this.act==="aim"?-.95:-.4,.45),6,e)}else m.gx=Nt(m.gx,ee(t*.43)*.35,2,e),m.gz=Nt(m.gz,.05,2,e);let _=fn(mt(l))*(.02+r*.05)*s;if(this.torso.position.set(0,m.hip-.02+_-s*.015,0),this.torso.rotation.set(m.lean,m.twist,m.roll),this.head.rotation.set(m.hx-m.lean*.7+m.gz*.4,m.hy+m.gx*.5-m.twist-Je(Wn(ee(this.h),mt(this.h)),-1,1)*.32,m.hz-m.roll*.5),qf(this.arms[0],nn.clone().copy(this.shoulder).setX(-this.shoulder.x),m.L,_e(-.75,-.6,-.5)),qf(this.arms[1],this.shoulder,m.R,_e(.75,-.6,-.5)),this.arms.forEach((S,d)=>{let b=this.act==="pour"?.75:0;S.end.rotation.set(-m.lean+(d?b:0)+(this.act==="drink"&&d?-m.hx*-3.2:0),d?-.1:.1,this.act==="chase"||this.act==="shout"||this.act==="sneak"?d?-.25:.35:0)}),this.kick=Nt(this.kick,0,7,e),this.items.tube.rotation.x=this.act==="cheer"?-1.15+ee(this.at*9)*.12:-this.aimUp-this.kick*.2,this.items.tube.position.z=.12-this.kick*.1,this.legs.forEach((S,d)=>{let b=d?1:-1,G=((this.phase+(d?.5:0))%1+1)%1,N=Ce(.6,.38,r),V,U=0,F=0;if(G<N)V=Ce(o,-o,G/N);else{let W=(G-N)/(1-N);V=Ce(-o,o,ri(W)),U=ee(W*ht)*(.09+r*.2+(a?.12:0)),F=ee(W*ht)*(.5+r*.7)*(W<.6?1:.2)}V*=s,U*=s,m.kneel>.02&&(V=Ce(V,d?.2:-.3,m.kneel),U=Ce(U,d?0:.03,m.kneel),F=d?F:Ce(F,1.2,m.kneel)),this.act==="dance"&&(U=ft(0,ee(n*5.2+(d?ht:0)))*.12),m.sit>.02&&(V=Ce(V,.4,m.sit),U=Ce(U,0,m.sit));let H=_e(b*.115,m.hip-.02+_,0);qf(S,H,_e(b*(.13+(this.act==="dance"?.05:0)),.12+U,V),_e(b*(.12+m.sit*.2),m.sit*1.2,1)),S.end.rotation.x=F}),this.mane){let S=this.head.rotation,d=ft(0,-m.lean)+this.v*.12,b=ee(t*1.7)*.025+ee(l*2)*.05*s;this.mane.rotation.x=Nt(this.mane.rotation.x,Je(-S.x+d,-.5,.7),7,e),this.mane.rotation.z=Nt(this.mane.rotation.z,-S.z*.8+b,7,e),this.strands.rotation.x=-S.x*.8,this.strands.rotation.z=-S.z*.6}this.skirt&&(this.skirt.rotation.x=Nt(this.skirt.rotation.x,-m.lean*.7-s*.12-r*.2+ee(l*2)*.06*s,9,e)),this.fall.rotation.x=this.down*1.42,this.fall.position.set(0,this.down*.12,this.down*-.55);let E=this.hi>0?Bh[{fond:"love",angry:"rage",sad:"sad"}[this.feel]||(this.stage===1?"smile":"bored")]:Bh[this.face]||Bh.smile;this.talk=ft(0,this.talk-e),this.f=this.f.map((S,d)=>Nt(S,E[d],9,e)),this.blink-=e,this.blink<0&&(this.blink=Y(2,5));let R=this.blink<.14&&this.face!=="rage"?1:Je(this.f[2]+ee(t*.9)*.02,-.15,1);this.eyes.forEach(({pupil:S,lid:d,low:b},G)=>{let N=this.face==="rage"?ee(t*31+G)*.003:0,V=this.face==="dizzy";S.position.set(Je(m.gx*.045+(G?-.006:.006),-.034,.034)+N+(V?mt(t*9+G*2)*.025:0),Je(-m.gz*.035,-.028,.028)+(V?ee(t*9+G*2)*.025:0),.081-.037*this.f[5]),S.scale.setScalar(this.f[5]),d.rotation.x=Ce(-.75,1.15,R),b.rotation.x=ht+Ce(.9,.35,ft(0,R))+(this.f[3]>.5?-.22:0),d.visible=R>-.1}),this.brows.forEach((S,d)=>{let b=d?1:-1;S.position.y=.412+this.f[0],S.position.x=b*(.112-ft(0,this.f[1])*.014),S.rotation.z=b*this.f[1]*.75,S.rotation.y=b*.3}),this.lid=R;let C=this.talk?fn(ee(t*13))*.45:0,O=this.face==="rage"?ee(t*17)*.08:0;this.open=Je(ft(this.f[4]+O,C),0,1.1),this.setMouth(this.f[3],this.open,this.act==="drink"?.55:1)}},Kf=class{constructor(e,t){this.k={};let n=new Di;n.moveTo(0,-.5),n.bezierCurveTo(-.9,.05,-.5,.65,0,.25),n.bezierCurveTo(.5,.65,.9,.05,0,-.5);let s={chip:new ai(.11,.11,.11),grain:new pn(.028,0),drop:new pn(.024,0).scale(1,1.7,1),dust:new pn(.1,1),feather:new pn(.06,0).scale(.45,1.3,.14),heart:new qi(n,{depth:.18,bevelEnabled:!1}).scale(.13,.13,.13),star:cr(.075,16777215).geometry,fly:new pn(.022,0),snow:new pn(.07,0),leaf:new pn(.06,0).scale(1,.25,.6),spark:new pn(.018,0),marsh:new pn(.05,1),note:il([new vi(.05,8,6).scale(1.2,.85,.6).toNonIndexed(),new ai(.018,.2,.018).translate(.05,.1,0).toNonIndexed(),new ai(.08,.04,.018).rotateZ(-.5).translate(.085,.18,0).toNonIndexed()]),zed:il([[0,.5,.9,0],[0,0,1.15,.86],[0,-.5,.9,0]].map(([r,o,a,l])=>new ai(a,.2,.12).rotateZ(l).translate(r,o,0))).scale(.13,.13,.13)};for(let[r,o,a,l]of t){let h=new Cs(s[r],new(l?dn:Tn)({color:a,transparent:r==="dust",opacity:r==="dust"?.55:1,depthWrite:r!=="dust"}),o);r==="dust"&&ds(h.material),h.frustumCulled=!1,h.count=0,h.castShadow=r==="grain",e.add(h),this.k[r]={m:h,n:o,list:[]}}this.o=new Gn}add(e,t,n,s,r,o,a,l,h={}){let f=this.k[e];f.list.length>=f.n&&f.list.shift(),f.list.push({x:t,y:n,z:s,vx:r,vy:o,vz:a,life:l,age:0,g:9,size:1,spin:Y(-5,5),r:Y(0,6),...h})}update(e){for(let{m:t,list:n}of Object.values(this.k)){for(let s=n.length-1;s>=0;s--){let r=n[s];if(r.age+=e,r.age>r.life||r.gone){n.splice(s,1);continue}if(r.vy-=r.g*e,r.drag){let o=Math.exp(-r.drag*e);r.vx*=o,r.vy*=o,r.vz*=o}r.x+=r.vx*e+(r.sway?ee(r.age*5+r.r)*r.sway*e:0),r.y+=r.vy*e,r.z+=r.vz*e,r.r+=r.spin*e,r.y<.03&&r.g>0&&(r.y=.03,r.vx*=.3,r.vz*=.3,r.vy=r.vy<-1?-r.vy*.25:0,r.spin=0,r.landed=!0,r.splash&&(r.gone=!0))}t.count=n.length,n.forEach((s,r)=>{let o=ln(1,s.age*7)*ln(1,(s.life-s.age)*4),a=s.size*(s.grow?1+s.age*s.grow:1)*ft(.01,o);this.o.position.set(s.x,s.y,s.z),this.o.rotation.set(s.flat?0:s.r,s.flat?ee(s.r)*.4:s.r*.7,s.flat?ee(s.r*.7)*.25:0),this.o.scale.setScalar(a),this.o.updateMatrix(),t.setMatrixAt(r,this.o.matrix)}),t.instanceMatrix.needsUpdate=!0}}},im={alt:-14,top:330274,mid:923712,low:1978984,sun:10336501,power:1.05,sky:5599416,earth:2634586,fill:.95,fog:1582671,front:.85},sm=[{alt:38,top:4169702,mid:10214648,low:15661294,sun:16773846,power:3.3,sky:13626111,earth:15912858,fill:1.6,fog:13626101,front:.95},{alt:62,top:2064344,mid:7128310,low:14086911,sun:16777215,power:3.6,sky:12904191,earth:15388832,fill:1.6,fog:12904698,front:.9}],Qf={am:[im,{alt:-9,top:1189978,mid:3107482,low:8368312,sun:10141928,power:.6,sky:8037580,earth:4479084,fill:1.15,fog:4484240,front:.95},{alt:-3.5,top:3824796,mid:15769780,low:7375036,sun:16762048,power:.7,sky:12891356,earth:9206936,fill:1.4,fog:11052232,front:1},{alt:2,top:6065872,mid:16762032,low:12101844,sun:16757896,power:2.5,sky:15256792,earth:14198920,fill:1.4,fog:14467276,front:.85},{alt:12,top:5943526,mid:12577006,low:16774364,sun:16771520,power:3,sky:14217460,earth:14996640,fill:1.55,fog:14479596,front:.85},...sm],pm:[{...im,alt:-17},{alt:-13,top:594752,mid:1321584,low:2770576,sun:9480436,power:.9,sky:4481224,earth:2108514,fill:1,fog:1847412,front:.88},{alt:-10,top:1056874,mid:2312364,low:5273812,sun:9348344,power:.75,sky:4219108,earth:2635400,fill:1.12,fog:2771104,front:.9},{alt:-7,top:2434684,mid:5588660,low:10513092,sun:11049720,power:.65,sky:7100644,earth:4469914,fill:1.22,fog:5589156,front:.95},{alt:-4.5,top:3484030,mid:9191580,low:15492228,sun:15243968,power:.6,sky:11032792,earth:7616652,fill:1.32,fog:8670872,front:1.02},{alt:-2,top:4145296,mid:12082312,low:16745030,sun:16751226,power:.8,sky:14190768,earth:10769512,fill:1.4,fog:12087434,front:1.1},{alt:0,top:3955364,mid:14715516,low:16749112,sun:16744512,power:2.2,sky:13674680,earth:12615772,fill:1.45,fog:14719604,front:1.15},{alt:7,top:4885196,mid:15255452,low:16761962,sun:16758882,power:3,sky:14865612,earth:15247464,fill:1.45,fog:15517846,front:1.15},{alt:18,top:4889310,mid:11853036,low:16770736,sun:16768934,power:3.3,sky:14215410,earth:15779976,fill:1.55,fog:14542556,front:1.1},...sm]};for(let i of new Set([...Qf.am,...Qf.pm]))for(let e of["top","mid","low","sun","sky","earth","fog"])i[e]=new st(i[e]);var G2={hungry:[new st(16761994),.14],evil:[new st(13123676),.26]},cl={alt:45,track:.35,south:!0,moon:.4,cloud:.2,rain:0,snow:0,fog:0,storm:!1,wind:.2};function V2(i){let e=new ti(4,4,{type:bi,samples:4,depthTexture:new Xi(4,4)}),t={map:{value:e.texture},depth:{value:e.depthTexture},res:{value:new be},sunP:{value:new be(.7,.6)},k:{value:0},wide:{value:1.8},haze:{value:0},gold:{value:new st(16756810)}},n=new Pt(new Ni(2,2),new Mi({uniforms:t,depthTest:!1,depthWrite:!1,vertexShader:"void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`uniform sampler2D map, depth; uniform vec2 res, sunP; uniform float k, wide, haze; uniform vec3 gold;
float dist(vec2 p){ float z = texture2D(depth, p / res).r * 2.0 - 1.0; return 90.0 / (90.5 - z * 89.5); }
void main(){ vec2 p = gl_FragCoord.xy; vec4 c = texture2D(map, p / res); float d = dist(p); vec2 to = sunP * res - p; float far = length(to / res.y); vec2 dir = normalize(to);
  dir = normalize(dir + vec2(-0.25, 0.75)); float rim = 0.0; // light comes from behind and above, a little from the sun's side
  if (d < 60.0) for (int i = 1; i <= 6; i++) { float s = float(i) / 6.0; for (int j = -1; j <= 1; j++) { float a = float(j) * 0.7; vec2 q = mat2(cos(a), sin(a), -sin(a), cos(a)) * dir * wide * s; float gap = dist(p + q) - d; rim += step(0.42 + d * 0.012, gap) * (1.0 - s * 0.75) * (j == 0 ? 1.0 : 0.6); } }
  rim = clamp(rim / 3.2, 0.0, 1.0) * mix(1.0, 0.45, smoothstep(0.25, 1.3, far)) * smoothstep(60.0, 20.0, d);
  c.rgb = mix(c.rgb, gold * (1.5 + 0.8 * rim), rim * k); c.rgb += gold * haze * exp(-far * far * 9.0) * (d < 60.0 ? 0.55 : 0.12);
  gl_FragColor = vec4(c.rgb, 1.0);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));n.frustumCulled=!1;let s=new To,r=new Lr;return s.add(n),{u:t,dispose(){e.depthTexture.dispose(),e.dispose(),n.geometry.dispose(),n.material.dispose()},size(o,a){e.setSize(o,a),t.res.value.set(o,a)},render(o,a){i.setRenderTarget(e),i.render(o,a),i.setRenderTarget(null),i.render(s,r)}}}async function _w(i,e){let t=document.createElement("canvas"),n=null,s=new Uh({canvas:t,antialias:!0,alpha:!!e.debug,powerPreference:"default",preserveDrawingBuffer:!!e.debug});s.outputColorSpace=Hn,s.toneMapping=Wa,s.toneMappingExposure=.98,s.shadowMap.enabled=!0,s.shadowMap.type=Ur;let r=new To,o=new Xn(27,1.6,.5,90);r.fog=new Ta(13626101,13,46);let a=()=>({value:new st}),l={top:a(),mid:a(),low:a(),sunC:a(),sunAt:{value:_e(.1,.05,-1)},moonAt:{value:_e(0,.05,-1)},day:{value:1},night:{value:0},clear:{value:1},phase:{value:.5},south:{value:1},time:{value:0},flash:{value:0},moonlight:{value:0},dusk:{value:0},pulse:{value:1}},h=new Pt(new vi(70,32,20),new Mi({side:Fn,depthWrite:!1,fog:!1,uniforms:l,vertexShader:"varying vec3 d; void main(){ d = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`varying vec3 d; uniform vec3 top, mid, low, sunC, sunAt, moonAt; uniform float day, night, clear, phase, south, time, flash, moonlight, pulse, dusk;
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
}`}));r.add(h);let f=new Ga,u=new No,p=new ir(16756832,0,7,1.6);u.castShadow=!0,u.shadow.mapSize.set(2048,2048),u.shadow.radius=3,u.shadow.bias=-4e-4,u.shadow.normalBias=.022,Object.assign(u.shadow.camera,{left:-9,right:9,top:7,bottom:-6,near:1,far:34});let y=new No(16770764,.95);y.position.set(.6,2.4,9),r.add(y);let m=new ir(16757854,0,6.5,1.5);I(m,-2.1,1.35,-2.2);let T=new Pt(new pn(.1,1),new dn({color:16767370})),v=hn(I(Qe(I(mn(.16,.13,6,4866120),0,.17,0),I(Le(.15,.04,.15,4866120),0,-.12,0)),-2.1,1.1,-2.55));I(T,-2.1,1.1,-2.55);let _=new Pt(new Ni(.4,.4),ds(new dn({color:16765040,opacity:0})));{let c=_e(0,2.45,1.405).applyAxisAngle(_e(0,1,0),.5);I(_,-4.7+c.x,c.y,-4.3+c.z,0,.5)}let E=(()=>{let c=Object.assign(document.createElement("canvas"),{width:64,height:64}),x=c.getContext("2d"),L=x.createRadialGradient(32,32,1,32,32,32);return L.addColorStop(0,"rgba(255,255,255,0.75)"),L.addColorStop(.35,"rgba(255,255,255,0.28)"),L.addColorStop(1,"rgba(255,255,255,0)"),x.fillStyle=L,x.fillRect(0,0,64,64),new Ks(c)})(),R=(c,x,L,D,B,k=16755018)=>{let ie=I(new Pt(new Ni(D,D),ds(new dn({map:E,color:k,opacity:0,fog:!1,toneMapped:!1}))),c,x,L);return ie.userData.k=B,ie.renderOrder=3,r.add(ie),ie},C=[R(_.position.x+.05,_.position.y,_.position.z+.1,1.7,.8),R(-2.1,1.12,-2.45,1.2,.8)],O=R(Dn.x,.4,Dn.z+.05,2.4,.6,16747061),S=new ir(16766632,0,3.4,1.1);r.add(m,T,v,_,S),I(p,-3.9,1.6,-2.2),r.add(f,u,p);let d=N2();r.add(d.root);let b=new Kf(r,[["grain",150,16764741],["drop",60,9427448],["dust",40,15982520],["feather",60,16777215],["heart",24,16731501,!0],["star",30,16767053,!0],["fly",40,15269770,!0],["snow",60,16777215],["leaf",40,8176218],["zed",14,16777215,!0],["spark",50,16752700,!0],["marsh",8,16773596],["chip",60,13226726,!0],["note",12,16769162,!0]]),G=Ei("egg",0,0,0),N=Yp();N.children.slice(0,2).forEach(c=>G.add(c)),N.add(G),hn(N,{ink:.02}),N.scale.setScalar(.52),I(N,2.75,0,1.2),r.add(N);let V=Qe();for(let c=0;c<4;c++){let x=qp();x.children.slice(-3).forEach((D,B)=>{(B===0||c)&&D.removeFromParent()}),x.position.set(0,0,0);let L=Qe(I(x,0,0,.62));x.scale.x=.94,L.rotation.y=c*ht/2,V.add(L)}V.add(I(Le(2.7,.12,2.7,11039039),0,2.74,0),I(Xe(new Vn(.2,.05,6,12),me.gold,{jitter:0}),0,2.95,0)),hn(V,{ink:.02}),V.scale.set(.52,.5,.52),V.visible=!1,r.add(V);let U=(c,x,L,D)=>{let B=new Cs(c,ds(new dn({color:x,opacity:D})),L);return B.frustumCulled=!1,B.count=0,r.add(B),{m:B,n:L,p:Array.from({length:L},()=>({x:Y(-8,8),y:Y(0,7),z:Y(-6,4.5),k:Y(.75,1.25)}))}},F=U(new ai(.013,.42,.013),13624567,460,.7),H=U(new pn(.035,0),16777215,300,.95),W=[[-1.7,1.35,.55],[1.5,1.55,.42],[.1,-.75,.5],[-3.2,.3,.36]].map(([c,x,L],D)=>{let B=new Io(1,9).rotateX(-ht/2),k=B.attributes.position;for(let le=1;le<k.count;le++){let Ae=le===k.count-1?1:.75+wt(le,D,1)*.4;k.setX(le,k.getX(le)*Ae),k.setZ(le,k.getZ(le)*Ae*.55)}k.setXYZ(k.count-1,k.getX(1),0,k.getZ(1));let ie=new Pt(B,ds(new Tn({color:8828120,roughness:.15,opacity:.6})));return ie.receiveShadow=!0,ie.userData.s=L,ie.visible=!1,r.add(I(ie,c,.012,x)),ie}),Z=0,X=0,te=4,Q=new Gn,ne={...cl};function we({m:c,n:x,p:L},D,B,k,ie,le){if(c.count=Math.round(x*D),!!c.count){for(let Ae=0;Ae<c.count;Ae++){let Me=L[Ae];Me.y-=B*Me.k*ie,Me.x+=k*ie*Me.k+(le?0:ee(ae*1.3+Ae)*.3*ie),Me.y<0&&(le&&Ae%9===0&&Me.z>-2&&b.add("drop",Me.x,.04,Me.z,Y(-.4,.4),Y(.5,1),Y(-.2,.2),.3,{size:.6}),Me.y+=7,Me.x=Y(-8,8),Me.z=Y(-6,4.5)),Q.position.set(Me.x,Me.y,Me.z),Q.rotation.z=le?k/B:0,Q.updateMatrix(),c.setMatrixAt(Ae,Q.matrix)}c.instanceMatrix.needsUpdate=!0}}function Fe(c){let x=ce.sky||cl,L=Ms?1-Math.exp(-.9*c):1;for(let D of["cloud","rain","snow","fog","wind"])ne[D]=Ce(ne[D],x[D],L);we(F,ne.rain<.03?0:.2+ne.rain*.8,9,-1-ne.wind*4,c,!0),we(H,ne.snow<.03?0:.3+ne.snow*.7,.9,-.2-ne.wind,c,!1),Z=Ce(Z,ne.rain>.1?1:0,Ms?1-Math.exp(-.25*c):1),W.forEach(D=>{D.visible=Z>.05,D.scale.setScalar(D.userData.s*(.5+Z*.5)),D.material.opacity=.6*Z}),X=ft(0,X-c*3.2),x.storm&&(te-=c)<0&&(te=X>0||pt()<.7?Y(5,14):.22,X<.05&&M("thunder",.8),X=1)}let ce={hour:12,awake:[],sky:null,hat:"",outfit:"",form:-1,stage:0,caught:!1,chase:0,loot:!1,still:!1},A=null,g=null,ae=0,rt=null,Ie=0,tt=0,Ht=0,ut=0,Et=0,Rt=0,xe=0,De=0,Ee=0,qe=0,Oe=(c,x)=>({}),Ge=[new ur(Jf(16775920,15852752,.47),Oe("hen",.95)),new ur(U2(),Oe("roo",1.05)),new ur(Jf(16775920,15852752,.44),Oe("hen",.95)),new ur(Qp(),Oe("chk",.5)),new ur(Qp(),Oe("chk",.5))];Ge.forEach((c,x)=>{c.pos.set([-2.6,1.7,.5,2.2,2][x],0,[1.1,-.6,-.9,-.2,.1][x]),c.h=Y(-1,1),c.home=c.pos.clone(),r.add(c.root)});let je=()=>[A,...Ge],nt=_e(.45,0,.45),gt=_e(1.6,0,.05),Lt=hn(Xp(),{ink:.02});Lt.scale.setScalar(.57),Lt.position.copy(gt),Lt.visible=!1,r.add(Lt);let j=()=>Lt.visible&&!ce.caught;function Mn(c){let x=A,L=F2.includes(ce.outfit)&&(ce.outfit!=="diamond"||c>=Us.indexOf("big"))?ce.outfit:"",D=Us[c]==="big"&&ce.hat&&!L?ce.hat:Us[c]||Us[0];A=new ur(k2(c,ce.hat,L),{hop:!1,...Oe(D,0)}),A.chad=!0,Lt.visible=Us[c]==="puff",A.flies=c>=Us.indexOf("flyer"),x?(A.pos.copy(x.pos),A.h=x.h,x.root.removeFromParent(),Tt(x.pos,12,"star")):(A.pos.set(.75,0,.55),A.h=-.1),x&&x.asleep&&(A.asleep=!0,A.sl=1,A.bedH=x.bedH??x.h),A.seated&&(A.pos.copy(nt),A.h=.25),r.add(A.root)}function Ut(c){let x=g;g=new jf(c,ce.aunt),g.home=!!(x&&x.home),w&&x&&(w.hit=w.alert),x?(g.pos.copy(x.pos),g.h=x.h,x.root.removeFromParent(),g.home||Tt(_e(x.pos.x,.8,x.pos.z),22,"dust",1.8)):g.pos.set(-4.4,0,.1),r.add(g.root)}let Tt=(c,x,L="dust",D=1)=>{for(let B=0;B<x;B++){let k=Y(0,6.3),ie=Y(.4,1.3);b.add(L,c.x+ee(k)*.15,(c.y||0)+Y(.1,.4),c.z+mt(k)*.15,ee(k)*ie,Y(.4,1.5),mt(k)*ie,Y(.5,.9),{g:L==="dust"?-.2:4,drag:2.5,size:D,grow:L==="dust"?1.6:0})}},Re=(c,x)=>b.add("heart",c.x+Y(-.3,.3),x,c.z+.25,Y(-.12,.12),Y(.45,.7),0,1.7,{g:0,flat:!0,size:Y(.7,1.15),sway:.25}),Gt=(c,x)=>{for(let L=0;L<x;L++)b.add("feather",c.pos.x+Y(-.15,.15),Y(.3,.7),c.pos.z,Y(-.8,.8),Y(.8,1.9),Y(-.5,.5),Y(1.4,2.4),{g:2.2,drag:2.2,sway:.6})},xt=["cluck","squawk","coo","peep","moo"],vt=Y(20,60),z=-99,M=(c,x)=>{if(xt.includes(c)&&!w&&ae-z>12){if(ae<vt)return;vt=ae+Y(90,180)}e.sound&&e.sound(c,x)},K=(...c)=>{let x=ae+9;return()=>ae>x||c.every(L=>!L.busy)},ge=(c,x,L)=>{c.faceH=Wn(x-c.pos.x,L-c.pos.z)},pe=(c,x=0)=>{c.faceH=x};function*ke(){g.hold(),g.do("idle",g.stage===1?"smile":g.stage===2?"bored":"sneak"),yield Y(.6,1.4)}function*Be(c,x){let L=A.pos.clone();A.goal=null,A.tub="hop",A.jump(3.5,!0);for(let D=0;D<1;D+=Pe/.72)A.pos.lerpVectors(L,c,ri(D)),x&&D>.55&&(A.tub="in"),yield 0;A.pos.copy(c),A.tub=x?"in":!1}function*fe(){g.go(-.7,.4,.7),A.go(gt.x-.68,gt.z+.4,.7),yield K(A),ge(A,gt.x,gt.z),yield .5,yield*Be(gt,!0),pe(A,-.15),Tt(_e(gt.x,.6,gt.z),5,"star"),A.wob=1,yield 1,ge(g,gt.x,gt.z),g.look=_e(gt.x,.7,gt.z),g.stage===1&&g.do("wave","smile"),A.doze=1,yield 4.5,yield 1.5,A.doze=0,A.startled=1,A.jump(1.7),yield .9,A.startled=0,A.joy=1,yield 1.1,A.joy=0,g.look=null,yield*Be(_e(gt.x-.8,0,.75),!1)}let de=function*(c){g.hold(),g.do("idle","smile"),g.go(si.x+.05,si.z+.36,.8),yield K(g),g.goal=null,g.faceH=c,g.look=null,g.do("roast");let x=g.pos.clone();for(let L=0;L<1;L+=Pe/.45)g.pos.x=Ce(x.x,si.x,L),g.pos.z=Ce(x.z,si.z,L),g.seat=!0,yield 0},ze=function*(){g.hold(),g.do("idle","smile");let c=g.pos.clone();for(let x=0;x<1;x+=Pe/.4)g.pos.z=Ce(c.z,si.z+.36,x),yield 0;g.seat=!1},et=()=>{A.seated||A.go(-1.25,1.05,.7),Ge.forEach((c,x)=>{c.eat=null,c.think=ae+14,!c.busy&&x!==1&&c.go([-1.55,0,-.95,-1.65,-1.05][x],[.35,0,.6,1.35,1.45][x],.6)})};function*q(){yield*de(.3),g.hold("guitar"),g.do("strum","smile"),et(),yield .8;for(let c=0;c<3;c++){M("strum",.8),c===1&&(g.face="love",A.joy=1,A.seated||pe(A,0));for(let x=0;x<8;x++){let L=g.world(.1,.5,.4);if(b.add("note",L.x+Y(-.1,.4),L.y,L.z,Y(.05,.3),Y(.3,.5),0,2.2,{g:0,sway:.4,flat:!0,size:Y(.8,1.2)}),c){let D=Ln(Ge);pt()<.4&&!D.busy&&!D.away&&D.jump(1.3)}yield .6}}A.joy=0,g.face="laugh",yield .8,yield*ze()}function*ue(c=!0){let x=new st(16777215),L=new st(14259786);yield*de(Wn(Dn.x-si.x,Dn.z-si.z)-.05),g.marsh.visible=!0,g.marsh.material.color.copy(x),g.hold("stick"),g.do("roast",c?"care":"drool"),et(),g.look=_e(Dn.x,.6,Dn.z);for(let B=0;B<1;B+=Pe/6)g.marsh.material.color.lerpColors(x,L,B),g.items.stick.rotation.z+=Pe*1.2,pt()<Pe*3&&jh(1),yield 0;if(g.hold(),g.look=null,g.faceH=.35,g.do("munch","laugh"),g.talk=1.8,yield 2.2,!c){g.do("munch","drool"),g.talk=2,yield 2.4,yield*ze();return}for(let B=0;B<2;B++){let k=B?Ge.find(at=>!at.away&&!at.asleep):A;if(!k)break;let ie=k.pos.x+(k.seated?-.3:-.28),le=k.pos.z+.3;ge(g,k.pos.x,k.pos.z),g.look=_e(k.pos.x,.4,k.pos.z),g.do("toss","smile"),yield .6;let Ae=g.world(.3,.5,.48),Me=.75,he={landed:!1};b.add("marsh",Ae.x,Ae.y,Ae.z,(ie-Ae.x)/Me,(4.5*Me*Me-Ae.y)/Me,(le-Ae.z)/Me,5,he);let Ye=b.k.marsh.list.at(-1);yield Me,M("plop",.2),B?Ge.forEach(at=>{at.eat={x:ie+Y(-.2,.2),z:le+Y(-.1,.2),until:ae+2.6}}):k.eat={x:ie,z:le,until:ae+1.9},g.do("roast","laugh"),yield 1.7,Ye.gone=!0,Tt(_e(ie,.05,le),4,"star",.7),B||(A.joy=1,A.jump(1.9),dr(A),Re(A.pos,A.height+.2)),yield 1.3,A.joy=0}g.look=null,g.faceH=.35,g.do("munch","love"),g.talk=1.2,yield 1.8,yield*ze()}let Se={nap:fe,guitar:q,roast:ue,*feed(){let c=Je(A.pos.x-1.25,-1.7,.6);g.hold("bowl"),g.do("bowl","smile"),g.go(c,.35,.85),A.go(c+1.25,.85,.5),yield K(g,A),g.faceH=.6,g.look=_e(c+1.1,0,.9),yield .35,g.do("scatter","laugh"),M("cluck",.7);for(let x=0;x<4;x++){yield .62;let L=g.world(.45,.2,.42);for(let D=0;D<16;D++)b.add("grain",L.x,L.y,L.z,Y(.25,1.25),Y(.2,1.1),Y(-.1,.75),Y(9,14),{size:Y(.8,1.4),feed:!0});x===0&&[A,...Ge].forEach((D,B)=>{D.eat={x:c+Y(.75,1.6),z:Y(.55,1.35),until:ae+8.5-B*.3},A.seated&&B&&(D.eat={x:B%2?Y(-.45,-.15):Y(1.1,1.5),z:Y(.6,1.4),until:D.eat.until})}),yield .63}g.do("bowl","care"),yield 3,Ht=.25,yield 2.2,Ht=0},*water(){if(d.pieces.some(c=>(c.kind==="can"||c.kind==="trough")&&(c.gone||c.held))){yield*this.amble();return}g.hold(),g.do("idle","smile"),g.go(-2.35,-1.05,.95),yield K(g),ge(g,-2.9,-1.35),g.do("stoop","smile"),M("plop",.4),yield .8,g.hold("can"),g.do("idle","smile"),g.go(.45,-1,.85),yield K(g),g.faceH=1.75,g.look=_e(1.45,.2,-1.35),g.do("pour","care"),Ge.slice(0,3).forEach((c,x)=>{c.eat={x:1.05+x*.4,z:-.85,until:ae+7}});for(let c=0;c<34;c++){let x=g.world(.22,.3,.86);b.add("drop",x.x+Y(-.03,.03),x.y,x.z,ee(g.h)*.3,0,mt(g.h)*.3,1.2,{splash:!0}),yield .07}g.do("idle","smile"),yield 1.2},*worm(){g.hold("worm"),g.do("idle","smile"),A.go(.7,.8,.6),g.go(-.2,.38,.85),yield K(g,A),ge(g,A.pos.x,A.pos.z),ge(A,g.pos.x,g.pos.z),g.look=_e(A.pos.x,.5,A.pos.z),g.do("offer","wow"),yield 1.3,A.jump(2.4),yield .28,g.hold(),g.face="laugh",A.joy=1,Tt(_e(A.pos.x,.5,A.pos.z),6,"star"),yield 1.7,A.joy=0},*cuddle(c=A){g.hold(),g.do("idle","wow"),g.look=null,c.eat=null,c.want=0,c.seated||c.go(Je(c.pos.x,-1.2,1),Je(c.pos.z,.3,.9),.6),yield .15,g.go((c.goal?c.goal.x:c.pos.x)-.6,(c.goal?c.goal.z:c.pos.z)-.02,1),yield K(g,c),ge(g,c.pos.x,c.pos.z),g.do("lift","care"),c.jump(1.4),yield .35,$t=c,c.held=!0,c.lift=0,yield .6,g.faceH=.12,g.do("cuddle","love"),Ht=1,c.joy=1,M(c.chad?"coo":Ge.indexOf(c)>2?"peep":"coo",.8),yield .7;for(let x=0;x<12;x++)Re(g.pos,1.75),x===4&&(g.face="laugh"),x===6&&(g.face="love"),yield .6;if(c.seated){ge(g,nt.x,nt.z),g.do("lift","smile"),Ht=0,yield .3,c.lower=!0,yield .6,ms(),c.joy=0,c.wob=1,g.do("wave","laugh"),yield 1.6;return}g.do("lift","smile"),g.at=0,Ht=0,yield .5,ms(),c.pos.set(g.pos.x+.3,0,g.pos.z+.42),c.y=.45,c.h=.6,c.joy=0,g.do("wave","laugh"),c.go(c.pos.x+.9,.7,.9),c.think=ae+3,yield 1.6},*stand(){g.hold(),g.do("idle","smile"),$i=!0;for(let c=0,x=2+Yf(pt()*3);c<x;c++)g.faceH=Y(-.5,.7),g.look=Ln([null,null,A.root.position,(Ge.find(L=>!L.away)||A).root.position,_e(Y(-3,4),3.4,-4)]),pt()<.12&&(g.do("yawn","yawn"),yield 2.4,g.do("idle","smile")),yield Y(3.5,6.5);$i=!1},*amble(){g.hold(),g.do("idle","smile"),$i=!0,g.go(Y(-1.7,.4),Y(-.7,.5),.55),yield K(g),g.faceH=Y(-.3,.6),yield Y(2,4),$i=!1},*lap(){if(A.seated){g.hold(),g.go(-.55,.6,.8),yield K(g),ge(g,nt.x,nt.z),g.look=_e(nt.x,.4,nt.z);for(let c=0;c<4;c++)g.do("wave",c%2?"smile":"laugh"),A.wob=1,A.joy=1,yield .9;A.joy=0;return}g.hold(),g.do("wave","laugh"),g.look=A.root.position,yield*He(1.9),g.do("idle","smile")},*parade(){if(A.seated){yield*this.lap();return}g.hold(),g.go(.05,-.1,.8),g.do("idle","smile"),yield K(g),g.faceH=.1,g.look=A.root.position,g.do("wave","laugh"),yield*Ve(.85),g.do("idle","smile")},*fly(){if(!A.flies){yield*this.parade();return}g.hold(),g.go(.05,.1,.8),yield K(g),g.faceH=.1,g.look=A.root.position,g.do("wave","wow"),yield*yt(1.7),g.do("wave","laugh"),A.joy=1,yield 1.2,A.joy=0},*stroll(){g.hold(),g.do("idle","smile"),g.go(Y(-2.4,-.6),Y(-.6,.6),.7),A.go(Y(-.6,1.9),Y(.2,1.1),.55),yield K(g,A),g.faceH=.3,g.do("wave","smile"),A.want=1,yield .4,A.want=0,yield .3,A.want=1,yield .4,A.want=0,yield 1}},Te=(c,x=1)=>[.05+ee(c)*2.25*x,.15+mt(c)*.95*x];function*He(c){let x=Wn((A.pos.x-.05)/2.25,(A.pos.z-.15)/.95),L=x+ht*2;for(;x<L;)x+=.45,A.go(...Te(x),c),yield()=>!A.goal||rn(A.goal.x-A.pos.x,A.goal.z-A.pos.z)<.4}function*Ve(c){let x=Wn((A.pos.x-.05)/2.25,(A.pos.z-.15)/.95),L=x+ht*2+.3,D=B=>Te(x-.36-B*.3);for(ye=Ge.filter(B=>!B.away),ye.forEach(B=>{B.eat=null,B.want=0});x<L;){let B=rn(A.pos.x-Te(x)[0],A.pos.z-Te(x)[1]);B<.5&&(x+=c*Pe/rn(mt(x)*2.25,ee(x)*.95)),A.go(...Te(x+.12),c*(B>.3?1.35:1)),ye.forEach((k,ie)=>{let[le,Ae]=D(ie),Me=rn(le-k.pos.x,Ae-k.pos.z);Me>.12&&k.go(le,Ae,Je(Me*2.2,.5,1.5))}),yield 0}ye=null,A.goal=null}function*yt(c){pe(A,1.2),A.want=1,yield .3,A.want=0,A.jump(2.6),Gt(A,5),M("squawk",.4),yield .2,A.sail=.85,yield*He(c),A.sail=.12,yield .7,A.sail=0,Tt(A.pos,6)}let ye=null,Dt={*roast(){yield*ue(!1)},nap:fe,*rumble(){g.hold("spoon"),g.do("rub","hungry"),g.look=null,g.faceH=.35,yield .8;for(let c=0;c<6;c++)g.shiver=.25,yield .35;yield 1.2},*book(){g.hold("book"),g.do("idle","bored"),g.go(A.pos.x>.4?-.75:-1.5,.35,.6),yield K(g),g.faceH=.55,g.look=A.root.position,g.do("read","sly"),yield 4.5,ge(A,g.pos.x,g.pos.z),A.startled=1,yield .4,g.do("hide","smile"),g.look=_e(2,3,2),yield 1.8,A.startled=0,A.go(Je(A.pos.x+.9,-1,2),A.pos.z,.8),g.do("read","sly"),yield 1.8},*drink(){g.hold("cup"),g.faceH=.4,g.look=null,g.do("drink","sip"),yield 3.4,g.do("idle","bored"),yield 1.6},*stare(){g.hold("spoon"),g.do("stir","bored");let c=A.pos.x;g.go(Je(c-.95,-2.4,1),.45,.5),yield K(g),ge(g,A.pos.x,A.pos.z),g.look=A.root.position,g.do("stir","drool"),Ht=.6,yield .8,yield 1.6,ge(A,g.pos.x,g.pos.z),A.startled=1,yield .6,g.face="sly",A.go(Je(c+1,0,2.1),.7,1.4),yield 1.6,A.startled=0,Ht=0,g.look=null},*stroll(){g.hold("spoon"),g.do("idle","bored"),g.go(Y(-2.4,0),Y(-.6,.6),.5),A.go(Y(-.4,1.9),Y(.2,1.1),.55),yield K(g,A),g.faceH=.2,yield 1},*lap(){if(A.seated){yield*this.stare();return}g.look=A.root.position,g.hold("spoon"),g.do("stir","sly"),yield*A.flies&&pt()<.5?yt(1.6):He(1.7)},*parade(){if(A.seated){yield*this.stare();return}g.hold("spoon"),g.go(.05,-.1,.6),g.do("idle","bored"),yield K(g),g.faceH=.1,g.look=A.root.position,g.do("rub","drool"),yield*Ve(.85)}},ot={*chase(){if(A.seated){yield*this.siege();return}g.hold("pan","knife"),g.do("sneak","sneak"),g.look=A.root.position;let c=A.pos.x>0?-1:1;g.go(Je(A.pos.x+c*1.35,-2.6,2.4),A.pos.z-.1,.42+ce.chase*.25),yield K(g),ge(g,A.pos.x,A.pos.z),A.startled=1,ge(A,g.pos.x,g.pos.z),A.jump(2),yield .3,g.do("shout","rage"),Rt=.4,Gt(A,6),M("squawk",.7),Ge.forEach(Ae=>Ae.jump(1.8)),yield .75;let x=c<0?1:-1,L=2.15,D=Ce(1.15,.42,ce.chase),B=2.2+ce.chase,k=Wn((A.pos.x-.05)/2.25,(A.pos.z-.15)/.95),ie=k,le=pt()<.5?ie+x*ht*2*B*Y(.55,.9):null;for(g.do("chase","rage"),Ne=!0;fn(k-ie)<ht*2*B;){yield 0;let Ae=rn(A.pos.x-g.pos.x,A.pos.z-g.pos.z),Me=L*Je(1.5-(Ae-D)*.3,.8,1.35);k+=x*Me*Pe/rn(mt(k)*2.25,ee(k)*.95);let he=k+x*.35;A.go(...Te(he),Me*1.15);let Ye=k-x*(D/1.55);if(g.go(...Te(Ye,.98),Je(L*(.85+(Ae-D)*.6),1.2,3)),pt()<Pe*5&&Gt(A,1),pt()<Pe*9&&Tt(_e(g.pos.x,0,g.pos.z),1),pt()<Pe*6&&Tt(_e(A.pos.x,0,A.pos.z),1,"dust",.7),A.flies&&(A.sail=ee((k-ie)*1.1)*x>.25?.62:0),le&&x*(k-le)>0){yield*Sn(x);break}}Ne=!1,A.startled=0,A.sail=0,g.goal=null,A.go(A.pos.x>0?1.7:-1.2,.8,1.6),g.do("idle","rage"),yield 1.2,g.do("shout","rage"),yield 1,g.do("idle","sneak"),yield 1.6},*siege(){g.hold("pan","knife"),g.do("sneak","sneak"),g.look=_e(nt.x,.4,nt.z),g.go(-.75,.5,.45+ce.chase*.25),yield K(g),ge(g,nt.x,nt.z),g.do("shout","rage"),Rt=.3,A.startled=1,A.wob=1,Gt(A,4),M("squawk",.6),Ge.forEach(L=>L.jump(1.8)),yield 1,Ne=!0,g.do("sneak","sneak");let c=Wn(g.pos.x-nt.x,g.pos.z-nt.z),x=Ce(1.25,.9,ce.chase);for(let L=0;L<14;L++)c-=.5,g.go(nt.x+ee(c)*x,nt.z+mt(c)*x*.9,.95),L%5===2&&(A.wob=.7,Gt(A,1)),yield()=>!g.goal||rn(g.goal.x-g.pos.x,g.goal.z-g.pos.z)<.25;yield K(g),Ne=!1,ge(g,nt.x,nt.z),g.do("idle","bored"),yield 1.6,g.do("shout","rage"),yield 1,g.go(-1.6,.2,.8),g.do("idle","sneak"),yield K(g),A.startled=0,A.wob=.6,yield 1.8},*sulk(){g.hold("pan","knife"),g.do("sneak","evilgrin"),g.go(2.2,-.8,.6),yield K(g),g.faceH=.1,g.look=A.root.position,yield 2.2,yield 1.2}},Ne=!1,Pe=0;function*Sn(c){g.goal=null,g.do("down","wow");for(let x=0;x<1;x+=Pe/.32)g.down=ri(x),g.pos.x+=ee(g.h)*Pe*1.6,yield 0;g.down=1,Tt(_e(g.pos.x+ee(g.h)*.8,0,g.pos.z+mt(g.h)*.8),16,"dust",1.6),Rt=.35,g.face="dizzy",Ne=!1,A.sail=0,A.go(...Te(Wn(A.pos.x/2.25,A.pos.z/.95)+c*1.2),1.8);for(let x=0;x<12;x++){let L=x*1.1;b.add("star",g.pos.x+ee(g.h)*1.25+ee(L)*.3,.75,g.pos.z+mt(g.h)*1.25+mt(L)*.3,0,.12,0,.8,{g:0,spin:4,flat:!0}),x===5&&(A.startled=0,ge(A,g.pos.x,g.pos.z),A.joy=1),yield .2}A.joy=0;for(let x=1;x>0;x-=Pe/.6)g.down=ri(x),yield 0;g.down=0}let ui={*dance(){g.hold("key"),g.go(-.95,.75,1),g.do("idle","evilgrin"),yield K(g),g.faceH=.25,g.do("dance","evilgrin"),yield 3.6},*key(){g.hold("key"),g.go(-.7,.8,.8),g.do("idle","evilgrin"),yield K(g),g.faceH=.35,g.look=_e(.45,.6,.5),g.do("key","evilgrin"),yield 3},*prowl(){g.hold("key"),g.look=_e(.45,.6,.45),g.do("sneak","evilgrin"),g.go(-.6,-.5,.7),yield K(g),g.go(1.5,-.5,.7),yield K(g),g.go(1.65,.7,.7),yield K(g),g.faceH=-.4,yield 1.4,g.go(-.8,1.45,.8),yield K(g)}};function*fl(){A.held=!1,g.hold("pan","knife"),g.do("chase","rage"),A.go(.45,.45,2),g.go(-.85,.6,2),yield A.seated?.9:K(A),pe(A,.2),V.visible=!0,V.position.set(.45,0,.45);let c=0;for(Et=5;Et>0;)c+=14*Pe,Et=ft(0,Et-c*Pe),yield 0;Tt(_e(.45,0,.45),26,"dust",1.8),Rt=.45,M("clang",.8),Gt(A,10),A.squash=1,Bn=!0,yield .8}function*Zo(){let c=0;for(Bn=!1,Tt(_e(.45,.5,.45),18,"star"),A.joy=1;Et<7;)c+=9*Pe,Et+=c*Pe,yield 0;V.visible=!1,A.jump(2.6),Re(A.pos,1),yield .8,A.joy=0}let Bn=!1,dl={1:[Se,["stand","amble","stand","parade","amble","fly"]],2:[Dt,["rumble","book","stare","drink","stroll","parade","book","lap"]],3:[ot,["chase","chase","sulk"]],4:[ui,["dance","key","prowl"]]};function*pl(){let c="";ce.caught&&!Bn&&(yield*fl()),!ce.caught&&Bn&&(yield*Zo()),!Ji&&!ce.caught&&g.stage!==3&&(g.do("idle",g.stage===1?"smile":"bored"),g.go(-1.2,.35,1),yield K(g));let x=!0;for(;;){if(Ji){let k=Ji;Ji=null,Ti=k.name,yield*Se[k.name](k.b),Ti="",g.look=null,g.faceH=void 0,x=!1,yield*ke();continue}let[L,D]=dl[ce.caught?4:ce.stage],B=x&&!ce.caught?D[0]:c!=="nap"&&L.nap&&j()&&pt()<.3?"nap":Ln(D.filter(k=>k!==c));Md()&&ce.stage<3&&!ce.caught&&pt()<.6&&(B=c==="roast"&&L.guitar?"guitar":c==="guitar"||!L.guitar||pt()<.5?"roast":"guitar"),L[e.debug?.act]&&(B=e.debug.act),x=!1,c=Ti=B,yield*L[B](),g.look=null,g.faceH=void 0,yield*ke()}}let $t=null,$i=!1,Ti="",Ji=null;function ms(){$t&&($t.held=$t.lower=!1,$t.root.scale.setScalar($t.scale)),$t=null}function gs(c,x){return ce.stage===3||ce.caught||w||g.home||Gs||A.asleep||ce.still||Ti===c?!1:(Ji={name:c,b:x},(["stand","amble","stroll","rumble","stare","drink","book"].includes(Ti)||c==="cuddle"&&["feed","water"].includes(Ti))&&Ai(),!0)}function Ai(){ms(),$i=Ti="",g.seat=!1,Ne=!1,ye=null,Ht=0,A&&(A.sail=0,A.held=A.lower=A.tub=!1,A.doze=0,A.joy=0,A.want=0,A.startled=0,A.goal=null,A.faceH=void 0),g.down=0,g.goal=null,g.look=null,rt=Gs?Um():g.home||A.asleep?Om():pl(),Ie=0}let cn=Qe(),$o=Qe(Vr([[0,-.16],[.3,-.15],[.52,-.07],[.86,0],[.88,.035],[.52,.11],[.36,.17],[0,.17]],12174552,18),I(Xe(new Vn(.87,.035,6,20),8220624,{jitter:0}),0,.015,0,ht/2),I(Xe(new lt(.2,.26,.07,12),6971320,{jitter:0}),0,-.18,0)),ji=Qe(I(ve(.13,.15,.12,8379490,{detail:2,jitter:.003}),0,.36,0),I(ve(.08,.1,.07,8379490,{detail:1}),0,.2,0));for(let c of[-1,1])ji.add(I(ve(.042,.06,.03,1511966,{detail:1,jitter:0}),c*.055,.37,.1,0,0,c*-.35),Ct([c*.05,.47,0],[c*.09,.57,0],.01,8379490),I(an(.022,16767053),c*.09,.585,0));hn($o,{ink:.018}),hn(ji,{ink:.01});let Yr=ul(ni);Yr.emissive.set(4160048);let Jo=ul(ni);Jo.emissive.set(1843256),Yr.fog=Jo.fog=!1,$o.traverse(c=>{c.isMesh&&c.material===Gh.front&&(c.material=Jo)}),ji.traverse(c=>{c.isMesh&&c.material===Gh.front&&(c.material=Yr)});let jo=new Pt(new vi(.38,18,10,0,ht*2,0,ht/2),ds(new Tn({color:10874111,opacity:.34,roughness:.1})));I(jo,0,.14,0),jo.scale.y=1.25;let Ko=Array.from({length:9},(c,x)=>{let L=x/9*ht*2,D=new Pt(new pn(.055,1),new dn({color:16777215}));return I(D,ee(L)*.68,-.055,mt(L)*.68)}),Ri=2.7,P=R(0,0,0,1,1,10479871),$=R(0,0,0,1,1,16773280),oe=Qe(...[[.13,ni,9303039],[.34,Fn,6080767]].map(([c,x,L],D)=>new Pt(new pn(D?1.06:1,2),new dn({color:L,side:x,transparent:!0,opacity:c,depthWrite:!1,fog:!1,toneMapped:!1}))));oe.visible=!1,r.add(oe),[P,$].forEach(c=>{c.visible=!1}),Ko.forEach(c=>{c.scale.setScalar(1.5),c.material.fog=!1,c.material.toneMapped=!1});let se=new Pt(new lt(.2,.62,1,18,1,!0).translate(0,-.5,0),ds(new dn({color:11075535,opacity:.4,side:Kt,fog:!1}))),re=new Pt(new Io(.64,20).rotateX(-ht/2),ds(new dn({color:13959140,opacity:.5,fog:!1})));cn.add($o,ji,jo,...Ko),cn.scale.setScalar(Ri),[cn,se,re].forEach(c=>{c.visible=!1,r.add(c)}),cn.traverse(c=>{c.frustumCulled=!1});let w=null,$e={s:null,w:0},Ue={s:null,w:0},We=e.debug?.visit??Y(12,30);function ct(c,x){let L=0;for(typeof c.w=="number"&&(c.w-=x);c.s&&L++<4&&(typeof c.w=="function"?c.w():c.w<=0);){let D=c.s.next();if(D.done){c.s=null;break}if(c.w=D.value??0,c.w===0)break}}let Mt=()=>{[cn,se,re,P,$,oe].forEach(c=>{c.visible=!1})};function*St(c,x,L,D,B,k=1.5){w.to.set(c,x,L),w.pull=k;for(let ie=0;ie<D;ie+=Pe*(B?1:w.fast)){if(!B&&(w.alert||w.age>w.until))return;yield 0}}function*it(c,x){for(let L=0;L<c&&!w.alert;L++)w.side*=-1,yield*St(w.side*Y(3,11),Y(4.6,11),Y(-46,-26),Y(2.2,3.6),!1,x)}let Ft=["tree","pine","pumpkin","can","trough"],Qt=[],en=null,Jt=2.5,gn=[...Ge.map((c,x)=>({id:`hen${x}`,b:c})),...d.pieces.filter(c=>Ft.includes(c.kind)).map(c=>({id:c.id,o:c}))],Ke=c=>c.b?c.b.stolen:c.o.gone,xn=c=>c.o?c.o.home:_e(c.b.home.x,0,c.b.home.z);function Yt(c,x,L,D,B,k){if(c.b){let le=c.b;le.held=!0,le.root.position.set(x,L,D),le.root.rotation.set(ee(k*1.7)*.2,le.h+k,ee(k*2)*.2),le.root.scale.setScalar(le.scale*B);return}let ie=c.o;ie.held=!0,ie.small=B,ie.g.position.set(x,L,D),ie.g.rotation.z=ie.turn+ee(k*2)*.16,ie.g.scale.setScalar(ie.size*B)}function Fi(c,x,L){if(c.b){let B=c.b;B.held=B.stolen=!1,B.away=0,B.flap=0,B.y=0,B.root.visible=!0,B.root.scale.setScalar(B.scale),B.root.rotation.set(0,B.h,0),B.pos.set(x,0,L),B.think=ae+3;return}let D=c.o;D.held=D.gone=!1,D.small=1,D.g.visible=!0,D.g.position.copy(D.home),D.g.rotation.z=D.turn,D.g.scale.setScalar(D.size)}function Nn(c){if(c.b){let L=c.b;L.held=!1,L.stolen=!0,L.away=1e9,L.flap=0,L.y=0,L.asleep=!1,L.eat=L.goal=null,L.root.visible=!1,L.root.scale.setScalar(L.scale),L.pos.set(-6,0,.4);return}let x=c.o;x.held=!1,x.gone=!0,x.small=1,x.g.visible=!1,x.g.position.copy(x.home),x.g.scale.setScalar(x.size)}function Os(c,x,L){let D=w&&w.thing===c&&c.b?w.spot:xn(c);Qt.push({t:c,from:x.clone(),to:_e(D.x,c.o?c.o.home.y:0,D.z),small:c.small||1,k:0,secs:L}),c.b?(c.b.stolen=!1,c.b.away=0,c.b.held=!0,c.b.flap=1,c.b.root.visible=!0):(c.o.gone=!1,c.o.held=!0,c.o.g.visible=!0)}function Ki(c){for(let x=Qt.length-1;x>=0;x--){let L=Qt[x];L.k=ln(1,L.k+c/L.secs);let D=L.k,B=D*D*(3-2*D),k=ee(D*14)*.35*(1-D);pt()<c*14&&ys({x:Ce(L.from.x,L.to.x,B)+Y(-.4,.4),y:Ce(L.from.y,L.to.y,D)+Y(0,.8),z:Ce(L.from.z,L.to.z,B)+.3,vx:Y(-.2,.2),vy:Y(0,.4),vz:0,life:Y(.5,.9),size:.8,c:Ln([16769126,16774864,10479871]),g:.2,near:!0}),Yt(L.t,Ce(L.from.x,L.to.x,B)+k,Ce(L.from.y,L.to.y,D),Ce(L.from.z,L.to.z,B),Ce(L.small,1,B),ee(D*9)*(1-D)*.8),D===1&&(Qt.splice(x,1),Fi(L.t,L.to.x,L.to.z),Tt(_e(L.to.x,L.to.y+.15,L.to.z+.2),9,"dust",.9),M("plop",.5),L.t.b?(dr(L.t.b),L.t.b.jump(1.6),Gt(L.t.b,3)):(L.t.o.busy=1.2,L.t.o.puff.kick(-1.6),L.t.o.swing.kick(.5)))}}function xs(c,x){if(!c)return;let L=en===null;en=c;for(let D of gn){let B=c.includes(D.id);if(!(Qt.some(k=>k.t===D)||w&&(w.thing===D||w.aboard===D))){if(B&&!Ke(D))Nn(D);else if(!B&&Ke(D))if(L||x){let k=xn(D);Fi(D,k.x,k.z)}else D.small=.5,Os(D,xn(D).setY?_e(xn(D).x+Y(-1,1),6.5,xn(D).z):xn(D),4),M("sparkle",.6)}}}let Wt=c=>({hen1:"roo",hen3:"chick",hen4:"chick"})[c]||c.replace(/\d+$/,"");function wn(c,x){return w={pos:_e(c*17,9,-36),vel:_e(),to:_e(c*5,7,-24),pull:.9,side:c,alert:!1,seen:!1,hit:!1,hits:0,safe:0,won:!1,wob:0,beam:0,lift:0,thing:null,aboard:null,fast:2.3,shield:!1,zig:_e(),turn:0,jink:0,next:1,trail:[],until:1e9,spot:null,gone:!1,age:0,...x},cn.visible=P.visible=$.visible=!0,M("ufo",.8),w}let fi=e.debug?.roam??45,on=15,En=20,di=15,ml=3,lm=3,cm=c=>{o.updateMatrixWorld();let x=c.b?c.b.root.position:c.o.home,[L]=zi(x);return L>Rn*.06&&L<Rn*.94&&x.z>-6};function*hm(){let c=pt()<.65?1:-1,x=wn(c);for(yield*St(c*5,7,-24,3.2,!1,.9),w.seen=!0,ce.ufo=!1,e.visit?.(),rt=nd(),Ie=0,w.until=w.age+fi;!w.alert&&w.age<w.until;)yield*it(1);w.until=1e9;let L=gn.filter(k=>!Ke(k)&&!Qt.some(ie=>ie.t===k)&&!(k.b&&(k.b.asleep||k.b.held))),D=L.filter(cm),B=L.find(k=>k.id===e.debug?.loot)||(D.length?Ln(D):L.length?Ln(L):null);if(!w.alert&&B){let k=w.age,ie=B.b;w.thing=B,ie&&(ie.goal=null,ie.eat=null,ie.want=0,ie.pos.x=Je(ie.pos.x,-2.6,2));let le=w.spot=(ie?ie.pos:B.o.home).clone();if(ie&&(le.y=0),M("ufo",.9),yield*St(le.x*.5+c*.4,4.7,-7.5,3.4,!1,1.7),mr=ft(mr,4),!w.alert){M("beam",.8);for(let Me=0;Me<1&&!w.alert;Me+=Pe/.5)w.beam=Me,yield 0;w.beam=1,w.alert||(w.lifting=!0,ie?(ie.held=!0,ie.startled=1,ie.flap=1,Gt(ie,4),M("squawk",.5)):(M("rustle",.5),d.apples.forEach(Me=>{Me.tr===B.o&&Me.state==="on"&&(Me.state="wait",Me.t=Y(0,2))})));let Ae=on-(w.age-k);for(let Me=0,he=0;Me<1&&!w.alert;Me+=Pe/Ae)w.lift=ri(Me),ie&&pt()<Pe*3&&Gt(ie,1),(he+=Pe)>3&&(he=0,M("beam",.5)),yield 0}if(!w.alert){for(w.thing=null,w.lifting=!1,w.lift=0,Nn(B),w.aboard=B,Tt(_e(w.pos.x,w.pos.y-1,w.pos.z),8,"star"),M("sparkle",.4);w.beam>0;)w.beam=ft(0,w.beam-Pe*3),yield 0;w.spot=null}}if(!w.alert)for(w.until=w.age+En,w.aboard&&(w.happy=1);!w.alert&&w.age<w.until;)yield*it(1,1.25);if(w.alert){if(w.beam=0,w.wob=.6,w.happy=0,w.aboard)B.small=.45,w.aboard=null,Os(B,w.pos,4.5);else if(w.lifting){let le=B.b?B.b.root.position:B.o.g.position;B.small=Ce(1,.45,w.lift),Os(B,le,ft(.7,3.4*w.lift)),B.b&&Gt(B.b,6)}w.lifting=!1,w.thing=null,M("zip",.6),w.side=w.pos.x>g.pos.x?1:-1,yield*St(w.side*4.6,7.2,-25,1.6,!0,2.4);for(let le=0;!w.hit&&le<16;le+=Pe){let Ae=w.age;w.to.set(w.side*(Oi?3+ee(Ae*3.4)*2.6:3.6+ee(Ae*.9)*1.2),Oi?6+ee(Ae*5)*1.7:6.8,-24),w.pull=Oi?3:1.7,yield 0}w.hit||sd(),w.gone=!0,w.smoke=1,M("panic",.8);let k=w.pos.x,ie=k>0?1:-1;yield*St(k-ie*1.6,w.pos.y-1.2,-25,.6,!0,3.4),yield*St(k+ie*1.2,w.pos.y+.5,-27,.7,!0,3.4),yield*St(ie*26,7.5,-38,2.6,!0,1.3)}else{w.gone=!0;let k=w.aboard?.id;w.aboard=null,k&&e.took?.(k),yield .6,M("zip",.8),yield*St(c*-26,13,-34,2.2,!0,1.8)}w===x&&td()}let ed=()=>gn.find(c=>ce.back.includes(c.id)&&Ke(c));function*um(){let c=pt()<.65?1:-1,x=wn(c,{friend:!0,fast:1});yield*St(c*5,7,-24,3.2,!0,.9),w.seen=!0,rt=nd(),Ie=0,yield*St(c*-3,7,-22,1.8,!0,1.1);for(let L;L=ed();){let D=L.b,B=w.spot=xn(L).clone();B.y=0,D&&(B.x=Je(B.x,-2.6,2)),yield*St(B.x*.5+c*.4,4.7,-7.5,3.2,!0,1.7),M("beam",.8);for(let k=0;k<1;k+=Pe/.5)w.beam=k,yield 0;w.beam=1,w.lift=1,w.thing=L,w.lifting=!0,D?(D.stolen=!1,D.held=!0,D.away=0,D.flap=1,D.root.visible=!0):(L.o.gone=!1,L.o.held=!0,L.o.g.visible=!0);for(let k=0,ie=0;k<1;k+=Pe/5)w.lift=1-ri(k),D&&pt()<Pe*3&&Gt(D,1),(ie+=Pe)>2.5&&(ie=0,M("beam",.5)),yield 0;for(w.lifting=!1,w.thing=null,w.lift=0,Fi(L,B.x,B.z),Tt(_e(B.x,.15,B.z+.2),9,"dust",.9),Tt(_e(B.x,.8,B.z+.3),10,"star"),M("plop",.5),M("sparkle",.7),D?(dr(D),D.jump(2),Gt(D,3),Re(D.pos,D.height+.15)):(L.o.busy=1.2,L.o.puff.kick(-1.6),L.o.swing.kick(.5)),!Bn&&!A.asleep&&A.jump(2.2),e.returned?.(L.id);w.beam>0;)w.beam=ft(0,w.beam-Pe*3),yield 0;w.spot=null,yield .4}w.happy=1,yield*St(c*3,6.6,-18,1.6,!0,1.5),w.gone=!0,M("zip",.8),yield*St(c*-26,13,-34,2.2,!0,1.8),w===x&&td()}function td(){let c=w&&w.alert;Mt(),w=null,We=e.debug?.visit??Y(12,30),je().forEach(x=>{x.gaze=0,x.startled=0}),c||Ai()}function*nd(){id(),g.hold(),g.do("gaze","wow"),g.look=w.pos;let c=!1,x=ae+6;for(;w&&!w.gone;){if(w.spot&&!c&&fn(g.pos.x-w.spot.x)<1.2)c=!0,g.do("idle","wow"),g.go(w.spot.x+(w.spot.x>-.9?-1.6:1.6),.35,1.2),yield K(g),g.do("gaze","wow");else if(ae>x&&!w.spot){x=ae+Y(5,9);let L=pt();if(L<.45)g.do("idle","wow"),g.go(Y(-1.6,.8),Y(-.4,.5),1),yield K(g);else if(L<.75){g.do("wave",w.friend?"laugh":"rage");for(let D=0;D<1.6&&w&&!w.spot;D+=Pe)ge(g,w.pos.x,w.pos.z),yield 0}if(!w)break;g.do("gaze","wow")}w&&ge(g,w.pos.x,w.pos.z),yield 0}g.do("idle","wow"),g.look=null,yield 6}function id(){ms(),Ne=!1,Ht=0,A.held=A.lower=!1,A.doze=0,A.joy=0,A.want=0,A.goal=null,g.down=0,g.goal=null,g.shiver=0}let Oi=null,gl=null,ks=hn(Qe(Ct([0,0,-.3],[0,0,.26],.075,15921910),qn([0,0,.26],[0,0,.5],.075,.005,15747132),I(Le(.34,.02,.14,15747132),0,0,-.26),I(Le(.02,.34,.14,15747132),0,0,-.26)),{ink:.014}),zs=R(0,0,0,1,1,16752704);ks.visible=zs.visible=!1,r.add(ks);function fm(c){Oi={pos:c.clone(),vel:_e(w.side*4,4.4,-1.5),t:0}}function sd(){if(!w||w.hit)return;w.hit=!0,w.wob=1.6,Oi=null,ks.visible=zs.visible=!1,Rt=.3,Qo=1,ad(3),De=.35,M("blast",1);let{x:c,y:x,z:L}=w.pos;for(let D=0;D<150;D++){let B=1-2*(D+.5)/150,k=qr(1-B*B),ie=D*2.39996,le=Y(3,11);ys({x:c,y:x,z:L+1.5,vx:k*mt(ie)*le,vy:B*le,vz:k*ee(ie)*le*.4,life:Y(.8,1.8),size:Y(1.3,2.8),c:Ln([16769126,16751164,16774864,16738890]),g:.8,twinkle:D%3===0,near:!0})}for(let D=0;D<12;D++)b.add("dust",c+Y(-1.4,1.4),x+Y(-.7,.7),L+1.6,Y(-1.4,1.4),Y(-.5,1),0,Y(1,1.8),{g:-.2,size:3.4,grow:1.4});gl={from:_e(c,x-.6,L+1),k:0}}function dm(){(!w||!w.won)&&(w&&(w.won=!0),e.won?.())}function pm(c){if(Oi&&w&&!w.hit){let x=Oi;x.t+=c,nn.copy(w.pos).sub(x.pos);let L=nn.length(),D=Ce(6,17,ln(1,x.t/.9));nn.multiplyScalar(D/ft(L,.01)),nn.x+=ee(x.t*5)*3.4*Je((L-5)/10),nn.y+=mt(x.t*4)*2.4*Je((L-5)/10),x.vel.lerp(nn,1-Math.exp(-c*Ce(.8,7,Je((x.t-.35)/1.3)))),x.pos.addScaledVector(x.vel,c),ks.visible=zs.visible=!0;let B=1+Je(-x.pos.z/16)*1.6;ks.position.copy(x.pos),ks.scale.setScalar(B),ks.lookAt(zn.copy(x.pos).add(x.vel)),zn.copy(x.vel).normalize().multiplyScalar(-.45*B).add(x.pos),zs.position.copy(zn),zs.quaternion.copy(o.quaternion),zs.scale.setScalar(B*Y(1.3,1.8)),zs.material.opacity=.95,b.add("dust",zn.x,zn.y,zn.z,Y(-.2,.2),Y(-.1,.2),0,Y(1.2,2),{g:-.05,size:.8*B,grow:1});for(let k=0;k<2;k++)ys({x:zn.x,y:zn.y,z:zn.z,vx:Y(-.5,.5),vy:Y(-.5,.5),vz:Y(0,1),life:.3,size:.7,c:16760928,near:!0});(L<D*c+1.4||x.t>4.5)&&sd()}else Oi&&(Oi=null,ks.visible=zs.visible=!1);if(gl){let x=gl;x.k=ln(1,x.k+c/1.9);let L=x.k*x.k*(1.6-.6*x.k),D=Ce(x.from.x,2.75,L),B=Ce(x.from.y,1.15,L)+ee(x.k*ht)*1.3,k=Ce(x.from.z,1.3,L);for(let ie=0;ie<3;ie++)ys({x:D+Y(-.06,.06),y:B+Y(-.06,.06),z:k,vx:Y(-.4,.4),vy:Y(-.1,.6),vz:0,life:Y(.4,.8),size:Ce(2,1,L),c:Ln([3718645,15138303,9303039]),g:.4,near:!0});x.k===1&&(gl=null,Tt(_e(2.75,1.15,1.4),14,"star"),M("sparkle",.8),dm())}}let mm=()=>{g.faceH=w.side*1.85,g.look=w.pos,g.aimUp=Nt(g.aimUp,.72+ee(ae*2.3)*.05,9,Pe)},gm=_e(0,-1,0);function*Vh(c,x){for(let L=0;L<c&&w&&!(x&&x());L+=Pe)mm(),yield 0}function*xm(){id(),je().forEach(c=>{c.goal=null}),g.hold(),g.do("idle","rage"),g.look=w.pos,ge(g,w.pos.x,w.pos.z),yield .9,Ci.n=0,M("pump",.7),g.go(Je(g.pos.x,-1.5,.7),.2,2.8),yield K(g),g.hold("tube"),g.do("aim","rage"),M("thock",.5),yield*Vh(6,()=>w.hit||w.pos.z<-19);for(let c=0;c<4&&w&&!w.hit;c++)M("lock",c===3?.9:.6),w.lock=c+1,yield*Vh(c===3?.55:.32);if(w&&!w.hit){g.items.tube.updateWorldMatrix(!0,!1);let c=g.items.tube.localToWorld(_e(0,0,.72)),x=g.items.tube.localToWorld(_e(0,0,-.7));g.kick=1,Rt=.25,M("missile"),fm(c),b.add("star",c.x,c.y,c.z,0,0,0,.22,{g:0,size:3,flat:!0});for(let L=0;L<14;L++)b.add("dust",x.x,x.y,x.z,Y(-.7,.7)+(x.x-c.x)*1.5,Y(-.6,.5),Y(.2,1.4),Y(.8,1.5),{g:-.2,size:1.3,grow:1.6});yield*Vh(6,()=>w.hit)}for(g.hold("tube"),g.faceH=.2,g.look=null,g.do("cheer",g.stage===3?"evilgrin":"laugh"),Bn||A.jump(2.4),Ge.forEach(c=>{!c.away&&!c.y&&(c.jump(Y(1.6,2.4)),c.joy=1)}),A.joy=1,M("cluck"),yield 2.1,g.hold(),g.do(g.stage===3?"rub":"dance",g.stage===3?"evilgrin":"laugh"),yield 2.2;w;)yield 0;je().forEach(c=>{c.joy=0}),Ai()}let rd=[];cn.traverse(c=>{c.isMesh&&rd.push([c,c.material])});let[ym,_m]=[16777215,16730168].map(c=>new dn({color:c,fog:!1,toneMapped:!1})),od=new ps(260,9),Bs={t:0,c:""};function ad(c){xe=[.09,.11,.17][c-1],Ee=[.6,.72,1][c-1],Bs.t=xe+.18,od.kick(5+c*2),c===3&&(De=.5)}function vm(c){Bs.t=ft(0,Bs.t-c);let x=Bs.t?Bs.t>.13?"white":"red":"";x!==Bs.c&&rd.forEach(([D,B])=>{D.material=x?x==="white"?ym:_m:B}),Bs.c=x;let L=Je(od.step(c),-.3,.3);cn.scale.set(Ri*(1+L),Ri*(1-L),Ri*(1+L))}function ld(c){let[x,L]=zi(c),D=br(c)*Ri;return[x,L-D*.12,ft(28,D*.88+5),ft(22,D*.45+5)]}let cd=(c,x)=>[w.pos,...w.trail.map(L=>L.p)].some(L=>{let[D,B,k,ie]=ld(L);return rn((c-D)/k,(x-B)/ie)<1});function Mm(c,x){let[L,D]=zi(w.pos),B=br(w.pos),k=L-c,ie=D-x;if(rn(k,ie)>ft(150,Rn*.3))return;let le=L<Rn*.25?1:L>Rn*.75?-1:pt()<.7?Math.sign(k)||1:-Math.sign(k)||1;Wh(le*Y(.35,.8)*Rn/B,(ie>0?-1:1)*Y(1.2,4))}function Wh(c,x,L=Y(.28,.5)){w.zig.set(w.pos.x+c,Je(w.pos.y+x,3.8,12),w.spot?w.to.z:Je(w.pos.z+Y(-8,8),-46,-25)),w.turn=L,w.jink=L}function Sm(c,x){if(!w||w.friend||!w.seen||w.alert||w.gone)return 0;if(c!==void 0&&o.updateMatrixWorld(),c!==void 0&&!cd(c,x))return Mm(c,x),0;if(w.age<w.safe)return qe-(w.ping??-9)>.15&&(w.ping=qe,M("tink",.3)),-1;w.hits++,w.fast*=1.3,w.safe=w.age+lm,w.turn=.35,w.wob=1.5;let L=w.hits,[D]=zi(w.pos),B=c===void 0||fn(c-D)<4?pt()<.5?-1:1:Math.sign(D-c);ad(L),M(`hit/${L}`,1),w.vel.x+=B*Y(4,5.5),w.vel.y+=Y(1.5,3),w.thing||(w.to.x=(w.pos.x>0?-1:1)*Y(2.5,5));let k=_e(w.pos.x-B*.5,w.pos.y,w.pos.z+1.5);for(let ie=0;ie<26+L*10;ie++){let le=Y(0,ht*2),Ae=Y(2,6+L);ys({x:k.x,y:k.y,z:k.z,vx:mt(le)*Ae,vy:ee(le)*Ae,vz:0,life:Y(.3,.8),size:Y(.8,1.7),c:Ln([16769126,16751164,16774864]),g:1.6,near:!0})}for(let ie=0;ie<6+L*4;ie++)b.add("chip",k.x,k.y,k.z,B*Y(-3,1)+Y(-1.5,1.5),Y(1,5),Y(0,1.5),Y(.8,1.4),{g:8,size:Y(1.2,2.8)});return Ci.n=L,Ci.pop.kick(9),L>=ml&&(w.alert=!0,rt=xm(),Ie=0),L}let Ci={n:0,pop:new ps(170,9),at:_e()},bm=[0,1,2].map(()=>{let c=Qe(qn([0,.1,0],[0,.34,0],.03,.062,16730682),I(ve(.042,.042,.042,16730682,{detail:1}),0,0,0));return hn(c,{ink:.02}),c.traverse(x=>{x.material&&x.material.emissive&&(x.material=x.material.clone(),x.material.emissive.set(16724e3),x.material.emissiveIntensity=.7)}),c.visible=!1,r.add(c),c});function wm(c){(!w||w.gone)&&(Ci.n=0);let x=Ci.pop.step(c);Ci.at.set(g.root.position.x,g.root.position.y+2.4+ft(0,x)*.5,g.root.position.z+.1),bm.forEach((L,D)=>{L.visible=D<Ci.n&&!0,L.visible&&(L.position.copy(Ci.at),L.position.x+=(D-(Ci.n-1)/2)*.27,L.rotation.z=-(D-(Ci.n-1)/2)*.16,L.scale.setScalar(1.5*(1+x)))})}function Em(c){if(w){w.age+=c;let x=w.age,L=w.wob,D=w.vel,B=ln(c,.05),k=w.pull*(w.alert||w.gone?1:w.fast);if(w.wob=Nt(w.wob,w.gone&&w.smoke?1:0,2.2,c),w.shield=x<w.safe&&!w.alert&&!w.gone,w.shield){if((w.turn-=c)<0){w.turn=Y(.25,.5);let he=w.spot?.5:1;w.zig.set((pt()<.8?w.pos.x>0?-1:1:Math.sign(w.pos.x))*Y(5,14)*he,w.spot?Y(3.6,6.4):Y(3.8,12),w.spot?w.to.z:Y(-46,-25))}}else w.seen&&!w.alert&&!w.gone&&!w.friend&&(w.jink-=c,(w.next-=c)<0&&(w.next=Y(.18,.42),pt()<.12?(D.multiplyScalar(.15),Wh(0,0,.18)):Wh((pt()<.6?-Math.sign(D.x)||1:Math.sign(D.x)||1)*Y(.3,.75)*Rn/br(w.pos),Y(-4,4))));let ie=w.shield||w.jink>0?w.zig:w.to;if((w.shield||w.jink>0)&&(k=18),w.seen&&!w.alert&&!w.gone){let he=br(w.pos),Ye=w.pos.x+(Rn/2-zi(w.pos)[0])/he,at=ft(1,Rn/2/he-Ri*1.1);ie.x=Je(ie.x,Ye-at,Ye+at)}for(let he=0;he<4;he++){let Ye=B/4;D.x+=((ie.x-w.pos.x)*k*k-2*k*D.x)*Ye,D.y+=((ie.y-w.pos.y)*k*k-2*k*D.y)*Ye,D.z+=((ie.z-w.pos.z)*k*k-2*k*D.z)*Ye,w.pos.addScaledVector(D,Ye)}if(w.trail=[{p:w.pos.clone(),t:qe},...w.trail.filter(he=>qe-he.t<.1)],w.seen&&!w.gone){w.pos.z>-7&&(w.pos.z=-7,D.z=ln(0,D.z));let[he,Ye]=zi(w.pos),at=br(w.pos),Ot=Ri*.7*at+5-Ye,Vt=ft(24,Ri*.8*at),Cn=ln(1,c*18);Ot>0&&(w.pos.y-=ft(Ot*Cn,Ot-6)/at,D.y=ln(D.y,0));let pi=ft(0,Vt-he)-ft(0,he+Vt-Rn);pi&&(w.pos.x+=Math.sign(pi)*ft(fn(pi)*Cn,fn(pi)-6)/at,D.x*pi<0&&(D.x=0))}let le=Ri;if(oe.visible=w.shield&&!0,cn.position.set(w.pos.x+ee(x*27)*.14*L,w.pos.y+ee(x*1.3)*.16+(w.happy?fn(ee(x*11))*.4:0),w.pos.z),cn.rotation.set(.2+ee(x*.9)*.05+Je(D.z*.03,-.25,.25)+ee(x*17)*.16*L,ee(x*.5)*.3,Je(-D.x*.075,-.6,.6)+ee(x*1.1)*.04+ee(x*13)*.24*L),ji.rotation.y=ee(x*1.7)*.7,ji.position.y=w.alert?fn(ee(x*14))*.05:0,oe.visible){oe.position.copy(cn.position),oe.rotation.set(0,x*2,cn.rotation.z);let he=le*(1.32+ee(x*16)*.05);oe.scale.set(he,he*.72,he)}let Ae=w.alert?[16730698,16747098]:[16769126,6746367,16743120];Ko.forEach((he,Ye)=>he.material.color.set(w.alert?ea(x*7+Ye)%2?Ae[0]:5904930:Ye<w.hits*3?pt()<.12?16756832:2759202:Ae[(Ye+ea(x*5))%3]));let Me=.55+.45*ee(x*(w.alert?15:5));P.material.color.set(w.alert?16743014:10479871),$.material.color.set(Ae[w.alert?0:ea(x*1.6)%3]);for(let[he,Ye,at,Ot]of[[P,w.shield?4.4+ee(x*16)*.4:3.5,w.shield?.95:.34,.05],[$,1.7,.5+.45*Me,-.2]])he.position.set(cn.position.x,cn.position.y+Ot*le,cn.position.z+(Ot<0?le*.5:-le)),he.quaternion.copy(o.quaternion),he.scale.setScalar(Ye*le),he.material.opacity=at;if(pt()<c*(w.smoke?40:w.hits*5)&&b.add("dust",cn.position.x+Y(-.6,.6),cn.position.y,cn.position.z+1,Y(-.3,.3),Y(0,.7),0,1.7,{g:-.3,size:2.6,grow:1.4}),se.visible=re.visible=w.beam>.02&&!!w.spot,se.visible){nn.copy(cn.position),nn.y-=.16*le,zn.copy(w.spot).sub(nn);let he=zn.length();se.position.copy(nn),se.quaternion.setFromUnitVectors(gm,zn.multiplyScalar(1/he)),se.scale.set(w.beam*1.5,he*w.beam,w.beam*1.5),se.material.opacity=(.36+ee(x*19)*.06)*w.beam,re.position.set(w.spot.x,.03,w.spot.z),re.scale.setScalar(w.beam*1.5*(1+ee(x*9)*.05)),re.material.opacity=.5*w.beam}if(w.lifting&&w.thing){let he=w.lift,Ye=he*he,at=w.thing.o?w.thing.o.home.y:0;Yt(w.thing,Ce(w.spot.x,w.pos.x,Ye)+ee(x*3)*.05,at+he*(w.pos.y-.4-at),Ce(w.spot.z,w.pos.z,Ye),Ce(1,.45,he),he*9)}}else ed()&&!ce.still&&!g.home&&!A.asleep&&!Gs&&!$e.s?(Jt-=c)<0&&(Jt=2,$e.s=um(),$e.w=0):(ce.ufo||e.debug?.visit!=null)&&!ce.still&&!g.home&&!A.asleep&&!Gs&&!$e.s&&!(ce.stage===3&&Ne&&pt()<.98)&&(We-=c)<0&&($e.s=hm(),$e.w=0);$e.s&&ct($e,c),pm(c),Ki(c),wm(c)}let Xh=1800,Qi=new Cs(new pn(.085,0),Object.assign(ds(new dn({color:16777215,fog:!1,toneMapped:!1})),{blendDst:Vc}),Xh),Hs=[],Qo=0,hd=e.debug?.show??Y(3,6),xl=new Gn,Tm=new st;Qi.instanceColor=new Js(new Float32Array(Xh*3),3),Qi.frustumCulled=!1,Qi.count=0,Qi.renderOrder=-1,r.add(Qi);let ud=[16734810,16763196,6283402,6080767,13208575,16747216,16773572],ys=c=>{Hs.length>=Xh&&Hs.shift(),Hs.push({age:0,size:1,g:.9,drag:1.5,...c})};function Am(c,x,L){let D=Ln(["ball","ball","ring","willow","heart","double"]),B=Ln(ud),k=Ln(ud),ie=D==="heart"||D==="ring"?44:84,le=Y(3.6,5),Ae=Y(-.5,.5);Qo=1,M("boom",.45);for(let Me=0;Me<ie;Me++){let he=Me/ie*ht*2,Ye;if(D==="heart")Ye=_e(16*ee(he)**3,13*mt(he)-5*mt(2*he)-2*mt(3*he)-mt(4*he),0).multiplyScalar(le/15);else if(D==="ring")Ye=_e(mt(he),ee(he)*.45,ee(he)).multiplyScalar(le).applyAxisAngle(_e(0,0,1),Ae);else{let Vt=1-2*(Me+.5)/ie,Cn=qr(1-Vt*Vt),pi=Me*2.39996;Ye=_e(Cn*mt(pi),Vt,Cn*ee(pi)).multiplyScalar(le*Y(.86,1.04)*(D==="double"&&Me%2?.5:1))}let at=pt(),Ot=pt()<.4;for(let[Vt,Cn]of[[1,1],[.93,.62],[.86,.4]])ys({x:c,y:x,z:L,vx:Ye.x*Vt,vy:Ye.y*Vt,vz:Ye.z*Vt,size:Cn,life:D==="willow"?2.2+at*.8:1.3+at*.6,c:D==="willow"?16765562:D==="double"&&Me%2?k:B,g:D==="willow"?1.5:.8,twinkle:Ot})}}function*fd(){let c=Y(-3.5,8),x=Y(-24,-18),L=Y(4,6)-ne.cloud*.8,D={x:c,y:.5,z:x};pt()<.5&&M("rocket",.4);for(let B=0;B<1;B+=Pe/1.05)D.y=Ce(.5,L,1-(1-B)**2),D.x=c+ee(B*9)*.1,ys({x:D.x,y:D.y,z:x,vx:Y(-.15,.15),vy:-.6,vz:0,life:.45,c:16767392,size:.7}),yield 0;Am(D.x,D.y,x)}function*Rm(c){let x=c?18+ea(pt()*6):10+ea(pt()*4);for(let L=0;L<x;L++)Zr.push({s:fd(),w:0}),pt()<(c?.5:.3)&&Zr.push({s:fd(),w:.25}),yield Y(.9,2.2);hd=Y(3,6)}let Zr=[],ea=Math.floor;function Cm(c){let x=ce.sky||cl,L=At.alt<-5&&ne.rain<.25&&ne.snow<.35&&ne.fog<.4&&!x.storm&&!ce.still,D=ce.show||(e.debug?.show!=null?2:0);L&&D&&!Ue.s&&(hd-=c)<=0&&(Ue.s=Rm(D===2),Ue.w=0,ce.show=0,e.shown?.()),L||(Ue.s=null),Ue.s&&ct(Ue,c);for(let ie=Zr.length-1;ie>=0;ie--)ct(Zr[ie],c),Zr[ie].s||Zr.splice(ie,1);Qo=ft(0,Qo-c*1.6);let B=1-Je((ne.cloud-.6)/.4)*.45,k=0;for(let ie=Hs.length-1;ie>=0;ie--){let le=Hs[ie];if(le.age+=c,le.age>le.life){Hs.splice(ie,1);continue}let Ae=Math.exp(-le.drag*c);le.vx*=Ae,le.vy=le.vy*Ae-le.g*c,le.vz*=Ae,le.x+=le.vx*c,le.y+=le.vy*c,le.z+=le.vz*c;let Me=le.age/le.life,he=le.size*(1-Me*Me)*(le.twinkle&&Me>.5?.45+.55*fn(ee(le.age*31)):1);xl.position.set(le.x,le.y,le.z),xl.scale.setScalar(ft(.01,he)),xl.updateMatrix(),Qi.setMatrixAt(k,xl.matrix),Qi.setColorAt(k,Tm.set(Me<.06?16777215:le.c).multiplyScalar(B)),k++}Qi.count=k,k&&(Qi.instanceMatrix.needsUpdate=!0,Qi.instanceColor.needsUpdate=!0)}function Im(c,x,L){if(!c.asleep){if(c.away){ae>c.away&&(c.away=0,c.root.visible=!0,c.pos.set(-4.6,0,.5),c.go(-2.2,.7,1.1),c.think=ae+4,Tt(c.pos,6));return}if(w&&w.seen&&!w.gone){if(c!==w.thing?.b){c.want=0,c.eat=null;let D=c.pos.x-w.pos.x,B=w.beam>.02&&rn(D,c.pos.z-w.pos.z)<.95&&!(c.chad&&Bn);B&&!c.busy?c.go(c.pos.x+(D<0?-.5:.5),Je(c.pos.z,-.6,1.5),1.3):B||(c.goal=null),c.gaze=1,c.startled=1,ge(c,w.pos.x+.01,w.pos.z+.4)}return}if(c.gaze=0,Ne||ce.stage===3&&!ce.caught&&g&&rn(c.pos.x-g.pos.x,c.pos.z-g.pos.z)<.95){let D=c.pos.x-g.pos.x,B=c.pos.z-g.pos.z,k=rn(D,B)||1;k<1.25&&c.think<ae&&(c.think=ae+.5,c.go(Je(c.pos.x+D/k*1.4+Y(-.4,.4),-3.4,2.4),Je(c.pos.z+B/k*1.1+Y(-.4,.4),-1.3,1.5),1.9),Gt(c,2),c.startled=1,pt()<.4&&c.jump(1.8));return}if(ye&&ye.includes(c)){c.startled=0;return}if(c.chad||(c.startled=0),c.seated&&!c.held&&!Bn){if(c.eat&&ae>c.eat.until&&(c.eat=null),c.eat?ge(c,c.eat.x,nt.z+.8):ae>c.think&&(c.think=ae+Y(2.5,5),!c.joy&&!c.startled&&(c.pecks=ae+Y(1.2,2.4))),c.want=!c.startled&&!c.joy&&(c.eat||c.pecks>ae)&&ee(ae*3.4)>-.1?1:0,c.peck>.8&&pt()<L*5){let D=c.pos.x+ee(c.h)*.36,B=c.pos.z+mt(c.h)*.36,k=b.k.grain.list.find(ie=>ie.landed&&rn(ie.x-D,ie.z-B)<.4);k&&(k.gone=!0),b.add("grain",D,.08,B,Y(-.4,.4),Y(.5,1),Y(0,.4),1.6,{size:.8})}return}if(c.eat){let D=rn(c.eat.x-c.pos.x,c.eat.z-c.pos.z);if(ae>c.eat.until)c.eat=null,c.want=0;else if(D>.22)c.busy||c.go(c.eat.x,c.eat.z,c.chad?.9:1.15),c.want=0;else{if(c.goal=null,c.want=ee(ae*(c.chad?4.2:6)+x*1.7)>-.1?1:.1,c.want===1&&pt()<L*5){let B=b.k.grain.list.find(k=>k.landed&&rn(k.x-c.pos.x,k.z-c.pos.z)<.55);B&&(B.gone=!0)}pt()<L*.5&&(c.eat.x+=Y(-.25,.25))}return}if(!(c.held||c.chad&&(!g.home&&!$i||Bn))){if(ae>c.think)if(c.think=ae+Y(1.4,4.5),pt()<.5){let B=c.chad?nt:x>3&&!Ge[0].stolen?Ge[0].pos:c.home;c.go(Je(B.x+Y(-1.1,1.1),-3.5,2.5),Je(B.z+Y(-.6,.6),-1.4,1.5),Y(.35,.7))}else c.pecks=ae+Y(.6,1.6);c.want=!c.busy&&c.pecks>ae&&ee(ae*8+x)>0?1:0}}}function Pm(){let c=je().filter(x=>!x.held&&!x.away);for(let x=0;x<c.length;x++){for(let L=x+1;L<c.length;L++)Dm(c[x],c[L],c[x].seated?.62:.42);if(c[0].seated&&x>0){let L=c[x].pos,D=L.x-nt.x;L.z>nt.z&&fn(D)<.5&&(L.x+=(D<0?-1:1)*.012)}if(Lt.visible&&c[x].tub!=="in"&&c[x].tub!=="hop"&&ta(c[x].pos,gt,.56),!Bn||!c[x].chad){let L=g.pos,D=c[x].pos.x-L.x,B=c[x].pos.z-L.z,k=rn(D,B)||1,ie=c[x].chad?.45:.42;k<ie&&g.act!=="lift"&&(c[x].pos.x+=D/k*(ie-k)*.3,c[x].pos.z+=B/k*(ie-k)*.3);let le=c[x].pos.x-2.75,Ae=c[x].pos.z-1.2,Me=rn(le,Ae)||1;if(Me<.62&&(c[x].pos.x+=le/Me*(.62-Me)*.4,c[x].pos.z+=Ae/Me*(.62-Me)*.4),Bn){let he=c[x].pos.x-.45,Ye=c[x].pos.z-.45,at=rn(he,Ye)||1;at<1.05&&(c[x].pos.x+=he/at*(1.05-at)*.4,c[x].pos.z+=Ye/at*(1.05-at)*.4)}}}}function ta(c,x,L){let D=c.x-x.x,B=c.z-x.z,k=rn(D,B)||1;k<L&&(c.x+=D/k*(L-k)*.35,c.z+=B/k*(L-k)*.35+.002)}function Lm(){if(A.pos.copy(nt),A.held||Bn||g.act==="lift")return;let c=g.pos.x-nt.x,x=g.pos.z-nt.z,L=rn(c,x)||1;L<.52&&(g.pos.x+=c/L*(.52-L)*.4,g.pos.z+=x/L*(.52-L)*.4)}function Dm(c,x,L){let D=c.pos.x-x.pos.x,B=c.pos.z-x.pos.z,k=rn(D,B)||1;if(k<L){let ie=(L-k)/k*.25;c.chad||(c.pos.x+=D*ie,c.pos.z+=B*ie),x.chad||(x.pos.x-=D*ie,x.pos.z-=B*ie)}}let $r=new Set,yl=_e(-3.86,0,-2.75),qh=[[-.6,.8],[1.85,.75],[-.4,-.3],[1.2,1.35],[-.15,1.3]],fr=c=>c.chad?"chad":`hen${Ge.indexOf(c)}`,Yh=()=>ce.hour>=22||ce.hour<8,na=()=>ce.hour>=6&&ce.hour<8,_s=c=>Yh()&&!(na()&&$r.has(c)),Gs=!1,ia=0,dd=0,sa=(c,x,L=1)=>{for(let D=0;D<L;D++)b.add("zed",c.x+.15+D*.12,x+D*.16,c.z+.2,.1,.24,0,2.6,{g:0,sway:.18,spin:.4,r:0,flat:!0,size:.75+D*.25,grow:.25})},dr=c=>M(c.chad?Us.indexOf("tall")<=ce.form?Ln(["cluck","crow"]):ce.form<2?"peep":"cluck":c===Ge[1]?"crow":Ge.indexOf(c)>2?"peep":"cluck",c===Ge[1]||c.chad?.5:.6);function pd(c){c.asleep=!0,c.bedAt=c.upAt=0,Object.assign(c,{goal:null,eat:null,want:0,joy:0,startled:0,gaze:0,sail:0,pecks:0,faceH:void 0,bedH:Y(-.6,.6)})}function Zh(c){c.asleep=!1,c.bedAt=c.upAt=0,c.think=ae+Y(1,2.5),c.actAt=.7,c.sq.kick(1.4),na()&&($r.add(fr(c)),e.woke?.(fr(c))),c.chad&&Ai()}function Nm(){Yh()&&(_s("keeper")&&!ce.still&&(g.home=!0,g.pos.copy(yl)),je().forEach((c,x)=>{_s(fr(c))&&(x?(c.pos.set(qh[x-1][0],0,qh[x-1][1]),c.h=Y(-.7,.7)):c.seated||(c.pos.set(.45,0,.45),c.h=.2),pd(c),c.sl=1)}))}function*Um(){g.hold(),g.do("yawn","yawn"),g.look=null,yield 2.4,g.do("idle","sleepy"),g.go(-3.1,-.9,.9),yield K(g),g.go(yl.x,yl.z,.75),ia=1,yield K(g),g.home=!0,Gs=!1,g.goal=null,yield .25,ia=0,M("knock",.25),Ai()}function*Fm(){ia=1,M("knock",.3),yield .5,g.home=!1,g.pos.copy(yl),g.h=.6,g.hold(),g.do("idle","sleepy"),g.look=null,g.go(-3.1,-.9,.8),yield K(g),ia=0,g.go(-1.9,.3,.8),yield K(g),g.faceH=.25,g.do("yawn","yawn"),yield 2.5,g.do("wave",g.stage===3?"evilgrin":"smile"),yield 1.8,Ai()}function*Om(){for(;;){if(g.home){yield 1;continue}g.hold(),g.do("idle",g.stage===3?"sneak":"smile"),g.go(Y(-2.4,-.7),Y(-.5,.7),.6),yield K(g),g.faceH=.3,g.do(Ln(["wave","yawn"]),Ln(["smile","yawn"])),yield 2.4,g.do("idle","smile"),yield Y(1,3)}}let Jn=(()=>{let c=D=>{let B=Object.assign(document.createElement("canvas"),{width:128,height:112}),k=B.getContext("2d");k.fillStyle="#ffffff";for(let[le,Ae,Me]of[[40,40,27],[70,32,30],[94,48,25],[66,56,30],[38,86,8],[27,101,5]])k.beginPath(),k.arc(le,Ae,Me,0,7),k.fill();k.font="44px sans-serif",k.textAlign="center",k.textBaseline="middle",k.fillStyle="#000",k.fillText(D,67,47);let ie=new Ks(B);return ie.colorSpace=Hn,ie},x=new Pt(new Ni(1.05,.92),ds(new dn({fog:!1,toneMapped:!1,opacity:0}))),L={};return x.visible=!1,x.renderOrder=5,r.add(x),{m:x,who:null,t:0,next:2,start(D){let B=Ln(D.chad?["\u{1F33D}","\u2B50","\u{1F6F8}","\u{1F308}","\u{1F34E}"]:["\u{1F33D}","\u{1F41B}","\u{1F34E}","\u{1F33B}"]);this.icon=B,x.material.map=L[B]??(L[B]=c(B)),x.material.needsUpdate=!0,this.who=D,this.t=0}}})();function km(c){!w&&!$e.s&&!ce.still&&(je().forEach((D,B)=>{let k=fr(D),ie=_s(k);if(ie&&!D.asleep){if(D.chad?!g.home||D.held||D.tub:D.away||D.held)return;D.bedAt||(D.bedAt=ae+(D.chad?1.5:Y(1,9))),ae>D.bedAt&&(B&&!D.bedGo&&(D.bedGo=ae+6,D.eat=null,D.go(...qh[B-1],.5)),(!B||!D.busy||ae>D.bedGo)&&(D.bedGo=0,pd(D),D.chad&&Ai()))}!ie&&D.asleep&&(D.upAt||(D.upAt=ae+(D===Ge[1]?.6:Y(1.5,7))),ae>D.upAt&&(Zh(D),D===Ge[1]&&M("crow",.45)))}),_s("keeper")&&!g.home&&!Gs&&!A.held&&!w&&(Gs=!0,Ai()),!_s("keeper")&&g.home&&!g.up&&(g.up=!0,rt=Fm(),Ie=A.asleep?.2:Y(1,3)),g.home||(g.up=!1)),d.door.rotation.y=Nt(d.door.rotation.y,-1.9*ia,6,c);let L=je().filter(D=>D.asleep);if((dd-=c)<0){if(dd=Y(1,2.2),L.length){let D=Ln(L);D!==Jn.who&&sa(D.pos,D.height+.05)}g.home&&pt()<.6&&sa(_e(-3.6,0,-2.6),2.6,2)}if(Jn.who){let D=Jn.who,B=(Jn.t+=c)/4.6;if(B>=1||!D.asleep)Jn.who=null,Jn.m.visible=!1,Jn.next=Y(1.5,4);else{let k=Ns(B,.2);Jn.m.visible=!0,Jn.m.material.opacity=k*.92,Jn.m.scale.setScalar(.55+k*.35),Jn.m.position.set(D.pos.x+.42,D.height+.42+ee(ae*1.4)*.03,D.pos.z+.1),Jn.m.quaternion.copy(o.quaternion)}}else L.length&&(Jn.next-=c)<0&&Jn.start(pt()<.5&&A.asleep?A:Ln(L))}let _l=new ps(120,5),Vs={on:null,s:null,w:0},pr={s:null,w:0},vl={s:null,w:0},mr=0,gr=0,md=(c,x)=>{let L=Qe(I(ve(.15,.14,.21,c,{detail:1}),0,.16,-.02),I(ve(.115,.11,.12,c,{detail:1}),0,.29,.17),I(ve(.022,.018,.016,15043210,{detail:0,jitter:0}),0,.285,.29));for(let D of[-1,1])L.add(I(an(.02,me.ink),D*.062,.32,.262),I(ve(.05,.035,.09,x,{detail:0}),D*.09,.04,.06));return L},zm={rabbit(){let c=md(15786703,14732466);for(let x of[-1,1])c.add(I(ve(.034,.14,.024,15786703,{detail:1}),x*.05,.48,.13,-.16,0,x*-.16),I(ve(.018,.1,.014,15771808,{detail:1}),x*.052,.48,.152,-.16,0,x*-.16));return c.add(I(ve(.06,.06,.06,16777215,{detail:1}),0,.2,-.23)),c},mouse(){let c=md(11117480,14264736);for(let x of[-1,1])c.add(I(ve(.07,.07,.02,13219e3,{detail:1}),x*.09,.4,.14));return c.add(Ct([0,.1,-.2],[.05,.2,-.45],.014,14264736,4)),c.scale.setScalar(.72),c},frog(){let x=Qe(I(ve(.16,.11,.17,6273098,{detail:1}),0,.12,0),I(ve(.13,.07,.1,13232026,{detail:1}),0,.09,.09));for(let L of[-1,1])x.add(I(ve(.05,.05,.05,6273098,{detail:1}),L*.08,.23,.07),I(an(.026,me.ink),L*.082,.24,.108),I(ve(.05,.05,.12,4889658,{detail:0}),L*.16,.06,-.04,0,L*.5));return x},hedgehog(){let c=Qe(I(ve(.12,.11,.18,15255968,{detail:1}),0,.13,.06),I(an(.024,me.ink),0,.13,.25));for(let x of[-1,1])c.add(I(an(.016,me.ink),x*.05,.18,.2));for(let x=0;x<34;x++){let L=(wt(x,1,1)-.5)*2.9,D=wt(x,1,2)*2-.55,B=_e(ee(L),mt(L),0).multiplyScalar(mt(D*.8)).add(_e(0,0,-ee(D))).normalize(),k=mn(.035,.15,4,x%3?8017216:6044974,{jitter:0});k.position.set(B.x*.13,.13+B.y*.12,-.04+B.z*.17),k.quaternion.setFromUnitVectors(_e(0,1,0),B),c.add(k)}return c}},Jr={},Bm=c=>(Jr[c]||(Jr[c]=Qe(hn(zm[c](),{ink:.012})),Jr[c].visible=!1,r.add(Jr[c])),Jr[c]),ki=(()=>{let c=Qe(I(ve(.13,.12,.19,5214160,{detail:1}),0,0,0),I(ve(.1,.08,.13,16769720,{detail:1}),0,-.045,.04),I(ve(.1,.1,.1,5214160,{detail:1}),0,.09,.17),I(mn(.03,.09,4,me.beak,{jitter:0}),0,.08,.3,ht/2),I(Le(.1,.02,.2,3500190),0,.02,-.25,.2));for(let x of[-1,1]){c.add(I(an(.018,me.ink),x*.06,.115,.245));let L=Ei("wing",x*.1,.05,0,I(ve(.17,.02,.09,3500190,{detail:1}),x*.15,0,0));L.userData.side=x,c.add(L)}return hn(c,{ink:.012}),c.visible=!1,r.add(c),c})();function*gd(c){let x=c.x>0?-1:1,L=c.clone(),D=_e(c.x+x*2.4,c.y+.5,ln(c.z+2.6,-1)),B=_e(c.x+x*9,c.y+3.4,c.z-3);ki.visible=!0,M("chirp",.6);for(let k=0;k<1;k+=Pe/3.4){let ie=L.clone().lerp(D,ln(1,k*1.6)).lerp(D.clone().lerp(B,k),k);ie.y+=ee(k*15)*.09,nn.copy(ie).sub(ki.position),ki.position.copy(ie),k>.01&&(ki.rotation.y=Fs(ki.rotation.y,Wn(nn.x,nn.z),8,Pe)),ki.children.forEach(le=>{le.userData.side&&(le.rotation.z=le.userData.side*ee(ae*24)*.8)}),yield 0}ki.visible=!1}function*Hm(c,x,L){let D=Bm(c),B=x>0?1:-1;Vs.on=c,D.visible=!0;let k=x,ie=L,le=-B*.3,Ae=c==="hedgehog"?.95:1,Me=function*(he,Ye,at,Ot){let Vt=k,Cn=ie,pi=Wn(he-Vt,Ye-Cn);M("boing",.25);for(let Kn=0;Kn<1;Kn+=Pe/Ot){le=Fs(le,pi,14,Pe),k=Ce(Vt,he,Kn),ie=Ce(Cn,Ye,Kn);let Qr=ee(Kn*ht)*at,eo=1+(Qr/(at||1)-.4)*.22;D.position.set(k,Qr,ie),D.rotation.set((Kn-.5)*.5,le,0),D.scale.set(Ae*(1.1-eo*.1),Ae*eo,Ae),yield 0}};gr=1,yield*Me(x+B*.1,L+.35,.5,.42),D.scale.setScalar(Ae);for(let he=0;he<1;he+=Pe/1.5)le=Fs(le,ee(he*6)*.5,5,Pe),D.rotation.set(0,le,ee(he*12)*.05),D.scale.y=Ae*(1+ee(he*19)*.03),yield 0;if(c==="frog"&&M("ribbit",.4),c==="hedgehog"){let he=k,Ye=ie;for(let at=0;at<1;at+=Pe/2.6)k=he+B*at*1.9,ie=Ye-at*.5,le=Fs(le,B*1.8,6,Pe),D.position.set(k,0,ie),D.rotation.set(0,le,ee(at*40)*.07),yield 0}else for(let he=0;he<4;he++)yield*Me(k+B*.62,ie-.16,.32,.36),yield .05;d.poke.value.x=k,d.poke.value.y=ie,gr=.8,M("rustle",.3);for(let he=0;he<1;he+=Pe/.25)D.scale.setScalar(Ae*ft(.01,1-he)),yield 0;D.visible=!1,Vs.on=null}function*Gm(c,x){let L=Ad(c,x),D=c>Rn/2?-1:1;for(let B=0;B<1;B+=Pe/1.1){L.x+=D*Pe*7,L.y-=Pe*2.1;for(let k=0;k<2;k++)ys({x:L.x+Y(-.05,.05),y:L.y+Y(-.05,.05),z:L.z,vx:D*.6,vy:-.1,vz:0,g:.1,life:.7,size:.8,c:k?13623551:16774080});yield 0}}let Ml=(c,x,L,D,B)=>{for(let k=0;k<L;k++)b.add(c,x.x+Y(-D,D),x.y+Y(-D,D)*.6,x.z+Y(0,D),Y(-.4,.4),Y(-.2,.8),Y(0,.5),Y(1.2,2.4),{g:3,drag:1.5,sway:.4,...B})},Vm={tree(c,x){if(c.busy=1.6,c.swing.kick(.62),M("rustle",.5),wi*c.snow>.3){xd(c,x,1);return}Ml("leaf",x,7,.8*c.size,{g:1.6});let L=d.apples.filter(D=>D.tr===c&&D.state==="on");for(let D=0;D<2&&L.length;D++){let B=L.splice(Math.floor(pt()*L.length),1)[0];B.state="wait",B.t=.2+D*.3}!pr.s&&!_s("hen0")&&pt()<.6&&(ki.position.copy(x),pr.s=gd(x),pr.w=.15)},pine(c,x){c.busy=1.4,c.swing.kick(.5),M("rustle",.35),wi*c.snow>.3?xd(c,x,.8):Ml("leaf",x,5,.6,{g:1.6})},pumpkin(c){c.busy=1.1,c.swing.kick(3.4),c.puff.kick(-1.6),M("thock",.5)},can(c){c.busy=1.3,c.swing.kick(2.6),M("tink",.35),gs("water")},fire(c){c.busy=.8,Md()&&gs(pt()<.5?"guitar":"roast"),es>.1?(_r=1,M("crackle",.5),jh(16)):(c.puff.kick(-1),M("thock",.3),Tt(Dn,5,"dust",.7))},trough(c,x){c.busy=.8,gs("water"),c.puff.kick(-1.2),M("plop",.45);for(let L=0;L<14;L++)b.add("drop",x.x+Y(-.4,.4),.35,x.z,Y(-.7,.7),Y(1.2,2.4),Y(0,.7),1,{splash:!0,size:1.1})},barn(c){c.busy=1.6;let x=wi*c.snow>.3;if(x){c.snow=0;let L=_e(-3.7,2.7,-2.6);for(let D=0;D<34;D++)b.add("snow",L.x+Y(-1.6,1.4),L.y+Y(-.5,.5),L.z+Y(-.6,.4),Y(-.3,.5),Y(-.4,.3),Y(.2,1),Y(1,1.8),{size:Y(.8,2.2),g:6});M("whoosh",.4)}if(g.home&&!g.up){na()?($r.add("keeper"),e.woke?.("keeper"),M("knock",.5),c.puff.kick(1)):(c.puff.kick(-.5),c.swing.kick(.12),sa(_e(-3.6,0,-2.6),2.6,3),M("snore",.6));return}c.puff.kick(.9),M("knock",.5),!x&&pt()<.6&&M("moo",.45)}};function xd(c,x,L){c.snow=0,Ml("snow",x,16,.8*L,{size:1.3,g:5,sway:0})}function yd(c){z=ae,!(c.asleep||c.held)&&(c.pokes=(c.pokes||[]).filter(x=>ae-x<2.6),c.pokes.push(ae),c.pokes.length>=3?(c.pokes=[],gs("cuddle",c)):c.pokes.length===1&&Ti!=="cuddle"&&!(Ji&&Ji.name==="cuddle")&&gs("feed"))}function Wm(c){if(c!==w?.thing?.b&&yd(c),!(c.lock>ae||c.held)){if(c.lock=ae+1.1,c.asleep){na()?(Zh(c),dr(c),c===Ge[1]&&Ge.forEach(x=>{x.asleep&&(x.upAt=ae+Y(.8,2.5),$r.add(fr(x)),e.woke?.(fr(x)))})):(c.nudge(),sa(c.pos,c.height+.05),M("snore",.3));return}dr(c),c!==w?.thing?.b&&(c.busy||pe(c,0),c===Ge[1]?(c.gaze=1,c.lock=ae+1.8,c.crowTo=ae+1.1,c.sq.kick(1.6)):(c.jump(1.9),Gt(c,2)))}}function Xm(c,x){if(!Rn||!g)return"";z=ae,o.updateMatrixWorld();let L=(he,Ye,at=20)=>{let[Ot,Vt]=zi(he);return rn(Ot-c,Vt-x)/ft(at,Ye*br(he))},D=null,B=1;for(let he of Ge){if(he.away||he.held)continue;let Ye=L(_e(he.root.position.x,he.root.position.y+he.height*.5,he.root.position.z),he.height*.7,22);Ye<B&&(B=Ye,D=he)}let k=null;for(let he of d.pieces){if(he.gone||he.held)continue;let Ye=_e(he.g.position.x,he.g.position.y+he.h,he.g.position.z),at=L(Ye,he.r,14),Ot=he.r<.6;at<1&&(!k||Ot&&k.o.r>=.6||Ot===k.o.r<.6&&at<k.d)&&(k={o:he,c:Ye,d:at})}if(D&&!(k&&k.o.r<.6&&k.d<B))return Wm(D),fr(D)==="hen1"?"rooster":Ge.indexOf(D)>2?"chick":"hen";if(k)return k.o.busy<=0&&Vm[k.o.kind](k.o,k.c),k.o.kind;if(Lt.visible&&L(_e(gt.x,.3,gt.z),.42,18)<1)return A.tub||(M("thock",.35),j()&&gs("nap")),"bucket";if(L(d.sails.position,.95)<1)return mr<1&&(mr=9,M("whoosh",.35)),"mill";if(L(_e(-2.1,1.1,-2.55),.2,18)<1)return jr<.2&&(jr=1,M("tink",.25)),"lantern";let ie=ng(c,x);if(ie&&ie[1]>-7){let[he,Ye]=ie;if(hl(he,Ye)<1.1){Tt(_e(he,0,Ye),4,"dust",.8);{let at=Ge.filter(Ot=>!Ot.asleep&&!Ot.away&&!Ot.held&&!Ot.eat&&!w&&!Ne).sort((Ot,Vt)=>rn(Ot.pos.x-he,Ot.pos.z-Ye)-rn(Vt.pos.x-he,Vt.pos.z-Ye))[0];at&&(at.go(Je(he,-3.4,2.4),Je(Ye,-1.3,1.6),1.1),at.think=ae+3,at.pecks=ae+3)}return"yard"}if(gr<.15){if(d.poke.value.set(he,Ye,0,0),gr=1,M("rustle",.35),_s("hen0")||At.alt<-7)for(let at=0;at<6;at++)b.add("fly",he+Y(-.4,.4),.2,Ye+Y(-.3,.3),Y(-.3,.3),Y(.2,.6),Y(-.2,.2),Y(2,4),{g:0,sway:.4,flat:!0});!_s("hen0")&&!Vs.s&&wi<.3?(Vs.s=Hm(Ln(ne.rain>.1?["frog"]:["rabbit","rabbit","frog","hedgehog"]),Je(he,-4.4,4.4),Je(Ye,-2,2.3)),Vs.w=.12):wi>=.3&&Ml("snow",_e(he,.2,Ye),8,.3,{size:.8,sway:0})}return"grass"}if(w&&w.seen&&!w.alert&&!w.gone)return M("whoosh",.4),"miss";let le=null,Ae=1;for(let he of d.clouds)if(he.visible){let Ye=L(he.position,1.9*he.scale.x,16);Ye<Ae&&(Ae=Ye,le=he)}if(le){let he=le.userData;if(!(he.rush>.3)&&(he.rush=2.6,(he.sq??(he.sq=new ps(90,5))).kick(-1.6),M("whoosh",.2),ne.rain>.1))for(let Ye=0;Ye<12;Ye++)b.add("drop",le.position.x+Y(-1.5,1.5),le.position.y-.8,le.position.z,0,-1,0,1.5,{size:4});return"cloud"}let Me=ig();if(Me&&rn(Me[0]-c,Me[1]-x)<ft(20,Me[2])){if(fn(_l.v)<.2){_l.kick(2.2),M("sparkle",.35);let he=Ad(Me[0],Me[1]);for(let Ye=0;Ye<10;Ye++)ys({x:he.x,y:he.y,z:he.z,vx:ee(Ye*.63)*2.2,vy:mt(Ye*.63)*2.2,vz:0,g:0,life:.9,size:.7,c:16773296})}return At.alt<-2?"moon":"sun"}return At.alt<-5&&!vl.s?(vl.s=Gm(c,x),vl.w=0,M("sparkle",.35)):At.alt>=-5&&!pr.s&&(ki.position.set(c>Rn/2?5:-5,4.4,-7),pr.s=gd(ki.position.clone()),pr.w=0),"sky"}let jr=0;function qm(c){mr=Nt(mr,0,.9,c),jr=Nt(jr,0,1.4,c),gr=Nt(gr,0,1.7,c),d.poke.value.z=gr*1.4,d.poke.value.w+=c,_l.step(c);for(let x of d.pieces){if(x.gone||x.held||(x.busy-=c,x.snow=ln(1,x.snow+c/45),!x.busy&&!x.swing.v))continue;x.g.rotation.z=x.turn+x.swing.step(c)*(x.kind==="tree"||x.kind==="pine"?1:.8);let L=x.puff.step(c)+(x.kind==="barn"&&g.home?ee(ae*1.3)*.008:0);x.g.scale.set(x.size*(1-L*.4),x.size*(1+L),x.size*(1-L*.4))}{let x=wi*d.house.snow;d.cap.visible=x>.12,d.cap.scale.set(1,Ce(.95,1,Je(x)),1)}for(let x of d.clouds)x.userData.rush&&(x.userData.rush=Nt(x.userData.rush,0,.7,c),x.userData.sq.step(c));for(let x of[Vs,pr,vl])x.s&&ct(x,c);Ge.forEach(x=>{x.crowTo&&ae>x.crowTo?(x.crowTo=0,x.gaze=0):x.crowTo&&(x.gaze=1)}),d.apples.forEach((x,L)=>{x.t-=c;let D=x.size,B=1;if(x.state==="on"||x.state==="wait"||x.state==="grow")x.tr.g.updateWorldMatrix(!1,!1),x.pos.copy(x.on),x.tr.g.localToWorld(x.pos),x.state==="wait"&&x.t<0&&(x.state="fall",x.t=Y(12,18),x.v.set(Y(-.5,.5),.3,Y(.5,1.1))),x.state==="grow"&&(B=Je(1+x.t/4),(x.t<-4||B>=1&&x.t>0)&&(x.state="on"),B=Je(-x.t/4),B>=1&&(x.state="on"));else{x.v.y-=9*c,x.pos.addScaledVector(x.v,c);let k=Xr(x.pos.x,x.pos.z)+.09*D;x.pos.y<k&&(x.pos.y=k,x.v.y<-1.2&&M("thock",.12),x.v.y=x.v.y<-.8?x.v.y*-.38:0,x.v.x*=1-ln(1,c*1.4),x.v.z*=1-ln(1,c*1.4)),B=Je(x.t),x.t<0&&(x.state="grow",x.t=0)}x.show=B*(x.tr.gone&&x.state!=="fall"?0:1)*(wi>.4&&x.state!=="fall"?0:1),Q.position.copy(x.pos),Q.rotation.set(x.pos.z*8,0,-x.pos.x*8),Q.scale.setScalar(ft(.001,D*x.show)),Q.updateMatrix(),d.red.setMatrixAt(L,Q.matrix),Q.scale.setScalar(1),Q.rotation.set(0,0,0)}),d.red.instanceMatrix.needsUpdate=!0}let xr=_e(-2.75,.3,-6.4),yr={on:"",up:0},Sl=hn(Qe(Ct([0,0,0],[0,5.1,0],.04,15262940),I(ve(.08,.08,.08,me.gold,{detail:1}),0,5.14,0)),{ink:.012});I(Sl,xr.x,xr.y,xr.z),Sl.visible=!1,r.add(Sl);function _d(c){let x=c==="cn"?480:640,L=320,D=Object.assign(document.createElement("canvas"),{width:x,height:L}),B=D.getContext("2d"),k=(le,Ae,Me,he,Ye,at)=>{B.beginPath();for(let Ot=0;Ot<he*2;Ot++){let Vt=at+Ot*ht/he,Cn=Ot%2?Me*Ye:Me;B.lineTo(le+ee(Vt)*Cn,Ae-mt(Vt)*Cn)}B.closePath(),B.fill()};if(c==="cn"){B.fillStyle="#ee1c25",B.fillRect(0,0,x,L),B.fillStyle="#ffff00",k(80,80,48,5,.382,0);for(let[Ae,Me]of[[10,2],[12,4],[12,7],[10,9]])k(Ae*16,Me*16,16,5,.382,Wn(5-Ae,Me-5));return D}B.fillStyle="#00008b",B.fillRect(0,0,x,L),B.save(),B.beginPath(),B.rect(0,0,320,160),B.clip();let ie=(le,Ae)=>{B.strokeStyle=le,B.lineWidth=Ae,B.beginPath(),B.moveTo(0,0),B.lineTo(320,160),B.moveTo(320,0),B.lineTo(0,160),B.stroke()};ie("#fff",32),B.save(),B.beginPath();for(let[le,Ae]of[[[160,80],[0,80],[0,160],[160,160]].slice(0,0)].filter(Me=>Me.length))B.moveTo(le,Ae);for(let le of[[0,80,0,160],[320,80,320,0],[160,0,0,0],[160,160,320,160]])B.moveTo(160,80),B.lineTo(le[0],le[1]),B.lineTo(le[2],le[3]),B.closePath();B.clip(),ie("#e4002b",21.4),B.restore(),B.fillStyle="#fff",B.fillRect(0,53.3,320,53.4),B.fillRect(133.3,0,53.4,160),B.fillStyle="#e4002b",B.fillRect(0,64,320,32),B.fillRect(144,0,32,160),B.restore(),B.fillStyle="#fff",k(160,240,48,7,4/9,0);for(let[le,Ae,Me,he]of[[480,320*5/6,320/14,7],[400,140,320/14,7],[480,320/6,320/14,7],[480+640/9,320*89/240,320/14,7],[512,320*13/24,320/24,5]])k(le,Ae,Me,he,he===5?.382:4/9,0);return D}let jn=null;function Ym(c){let x=ce.sky&&ce.sky.flag||"";if(x!==yr.on&&(yr.on=x,yr.up=Ms?0:.35,jn&&(jn.removeFromParent(),jn.geometry.dispose(),jn.material.map.dispose(),jn.material.dispose(),jn=null),Sl.visible=!!x,x)){let B=new Ks(_d(x));B.colorSpace=Hn,B.anisotropy=4;let k=x==="cn"?1.65:2;jn=new Pt(new Ni(k,x==="cn"?1.1:1,16,4).translate(k/2,0,0),new Tn({map:B,side:Kt,roughness:.9,emissive:16777215,emissiveMap:B,emissiveIntensity:.22})),jn.userData.len=k,jn.frustumCulled=!1,r.add(jn)}if(x&&(yr.up=ln(1,yr.up+c/14)),!jn)return;jn.position.set(xr.x+.04,xr.y+Ce(1.6,4.5,ri(yr.up)),xr.z);let L=jn.geometry.attributes.position,D=jn.userData.len;for(let B=0;B<L.count;B++){let k=L.getX(B)/D,ie=ln(1,k*1.6);L.setZ(B,ee(k*7-ae*3.2)*.13*ie)}L.needsUpdate=!0,jn.rotation.z=-.1+ee(ae*.9)*.03}let Zm=[16742946,16758062,16773280].map(c=>new dn({color:c,fog:!1,toneMapped:!1})),ra=Qe(...[[0,0,.17,.52,0],[.09,.03,.1,.32,0],[-.09,.02,.1,.36,0],[.01,.07,.11,.36,1],[0,.11,.06,.2,2]].map(([c,x,L,D,B])=>{let k=I(new Pt(new Qs(L,D,6).translate(0,D/2,0),Zm[B]),c,.08,x);return k.userData.r=Y(0,6),k}));I(ra,Dn.x,0,Dn.z);let $h=I(new Pt(new pn(.13,1).scale(1.2,.4,1.2),new dn({color:16734750,fog:!1})),Dn.x,.05,Dn.z),vd=I(new ir(16747068,0,6.5,1.35),Dn.x+.05,.75,Dn.z+.15);r.add(ra,$h,vd);let es=0,_r=0,Jh=()=>At.alt<.5&&ne.rain<.15&&ne.snow<.5&&!ce.still?g.home||A.asleep&&Yh()?.3:1:0,Md=()=>Jh()===1,jh=c=>{for(let x=0;x<c;x++)b.add("spark",Dn.x+Y(-.1,.1),Y(.3,.5),Dn.z+Y(-.08,.1),Y(-.2,.2),Y(.6,1.5),Y(-.1,.1),Y(.8,1.8),{g:-.1,sway:.5,drag:.6})};function $m(c){es=Ms?Nt(es,Jh(),1.2,c):Jh(),_r=Nt(_r,0,2,c);let x=es>.03;ra.visible=es>.36,$h.visible=x,O.visible=x;let L=.88+ee(ae*11)*.06+ee(ae*17.3)*.05;ra.children.forEach((D,B)=>{let k=ae*(5+B*.7)+D.userData.r,ie=Je((es-.3)/.7)*(1+_r*.5);D.scale.set(ie*(1+ee(k*1.3)*.12),ie*(.9+ee(k*1.9)*.2),ie),D.rotation.set(0,k*.2,ee(k)*.13-ne.wind*.2)}),$h.scale.setScalar(.85+L*.15),vd.intensity=es*L*(7+_r*5),O.material.opacity=es*L*(.5+_r*.2),ra.visible&&(pt()<c*4&&jh(1),pt()<c*.35&&M("crackle",.15))}let Sd=new st(8359167),Jm=new st(5924040),jm=new st(16753958),Km=_e(-.3,.37,-.88),Qm=y.color.clone(),vr={sky:f.color.clone(),earth:f.groundColor.clone(),sun:u.color.clone()},Mr=0,vs=new st,bd=new st,At={power:3,fill:1.5,front:.95,dir:_e(-4,8,6),evil:0,dark:0,alt:45},Ms=!1;function Kh(c){let x=ce.sky||cl,L=Ms?1-Math.exp(-1.6*c):1,D=ce.caught||ce.stage===3?"evil":ce.stage===2?"hungry":"";At.alt=Ce(At.alt,Je(x.alt,-18,62),L);let B=(x.az??(x.south?90-180*x.track:90+180*x.track))*ht/180,k=ee(B)>.001,ie=Qf[k?"am":"pm"],le=0;for(;le<ie.length-2&&At.alt>ie[le+1].alt;)le++;let Ae=ie[le],Me=ie[le+1],he=Je((At.alt-Ae.alt)/(Me.alt-Ae.alt)),[Ye,at]=G2[D]||[bd,0],Ot=Je((ne.cloud-.35)/.65),Vt=Je((At.alt+4)/5),Cn=Je((-At.alt-2)/7),pi=.5-.5*mt(x.moon*ht*2),Kn=(Un,Cl,Il,Pl=1)=>{vs.copy(Ae[Cl]).lerp(Me[Cl],he);let wr=vs.r*.3+vs.g*.55+vs.b*.15;vs.lerp(bd.setRGB(wr*.62,wr*.68,wr*.77),Ot*Il),at&&vs.lerp(Ye,at*Pl*(.45+.55*ft(Vt,.25))),Un.lerp(vs,L)};Kn(l.top.value,"top",.75,.8),Kn(l.mid.value,"mid",.75),Kn(l.low.value,"low",.8),Kn(l.sunC.value,"sun",0,0),Kn(vr.sky,"sky",.5,.5),Kn(vr.earth,"earth",.5,.4),Kn(vr.sun,"sun",.7,.5),Kn(r.fog.color,"fog",.7,.7),At.power=Ce(At.power,Ce(Ae.power,Me.power,he)*(1-Ot*.6-ne.rain*.15)*Ce(1,.72+.5*pi,Cn),L),At.fill=Ce(At.fill,Ce(Ae.fill,Me.fill,he)*(1-ne.rain*.08),L),At.front=Ce(At.front,Ce(Ae.front,Me.front,he),L);let Qr=At.alt*ht/180,eo=Math.exp(-((At.alt/7)**2));At.alt>-4.5?nn.set(mt(Qr)*mt(B),ft(.28,ee(Qr)),mt(Qr)*ee(B)):nn.set(.1,.74,-.66);let Al=!k;Al&&At.alt>-4.5&&nn.lerp(Km,Ch.smoothstep(40-At.alt,0,25)),At.rising=k,At.dir.lerp(nn.normalize().multiplyScalar(11),L),u.intensity=At.power+X*2,f.intensity=At.fill+X*1.6+Qo*.5,y.intensity=At.front;let Id=Al?1-Ot*Ot:0,ca=Id*.95*Math.exp(-((At.alt/9)**2))*Je((At.alt+5)/5),Pd=Je((At.alt+.6)/2.4);Mr=Id*eo*Je((At.alt+6.5)/5);let ag=k?0:Je(-At.alt/3),Ld=Al?Je((At.alt+7)/3):0;f.color.copy(vr.sky).lerp(Sd,.75*ca),f.groundColor.copy(vr.earth).lerp(Jm,.7*ca),y.color.copy(Qm).lerp(Sd,.3*ca).lerp(vr.sky,.8*ag),u.color.copy(vr.sun).lerp(jm,.6*ca),y.intensity*=1+.55*Mr,f.intensity*=Ce(1,Ce(1.25,1,Pd),Ld)*(1+.14*Mr),u.intensity*=Ce(1,Ce(.12,(1+1.3*Mr)*(1+.55*ca),Pd),Ld),u.position.copy(At.dir).multiplyScalar(1.7),l.sunAt.value.set(Al?At.alt*.004-.2:Je(mt(B)*.08,-.035,.035)-.005,(At.alt+1)*.0155-.068,k?1:-1),l.moonAt.value.set(0,.092,-1),l.dusk.value=k?0:eo,l.day.value=Vt,l.night.value=k?Cn:Je((-At.alt-4.5)/8),l.clear.value=(1-Ot*.94)*(1-ne.fog*.95);for(let Un of["low","mid","top"])ne.fog>.02&&l[Un].value.lerp(r.fog.color,ne.fog*(Un==="top"?.6:.95));l.phase.value=x.moon,l.pulse.value=1+ft(-.3,_l.x),l.south.value=x.south?-1:1,l.time.value=ae,l.flash.value=X,l.moonlight.value=pi;let to=ft(Cn,Ot*.35),Rl=.94+ee(ae*9)*.03+ee(ae*23)*.02;m.intensity=(11*to+jr*14)*Rl,S.intensity=4.2*Cn+Ot*.8;{let Un=g.home?A.pos:g.pos;S.position.set(Un.x+.25,1.55,Un.z+1.5)}T.material.color.setRGB(Ce(.45,1,to),Ce(.4,.8,to),Ce(.35,.42,to)),_.material.opacity=Nt(_.material.opacity,to*(g.home?.6:1),3,c),C.forEach(Un=>{Un.material.opacity=_.material.opacity*Un.userData.k*Rl}),wi=Ms?Nt(wi,x.cover||0,.8,c):x.cover||0,d.grassMat.emissive.setRGB(.5,.56,.64).multiplyScalar(wi*Ce(.3,1,Vt)),At.evil=Ce(At.evil,D==="evil"?1:0,L),p.color.set(16753736).lerp(vs.set(16738890),At.evil),p.intensity=(At.evil*4.5+(1-At.evil)*to*(g.home?3:6.5))*Rl,I(p,-3.75,1.7,-2.1),w&&w.beam>.02&&(p.color.set(10354632),p.intensity=w.beam*9*Rl,p.position.set(w.pos.x,1.2,w.pos.z));{let Un=11.4*((e.debug?.far??rl)-1);r.fog.near=Ce(13,7,ne.fog)+Un,r.fog.far=Ce(Ce(46,34,ne.rain),17,ne.fog)+Un}$f.color.set(16777215).lerp(l.sunC.value,eo*.55).lerp(vs.set(7766170),Ot*.8).multiplyScalar(Ce(.3,1,Vt)),$f.emissive.copy(l.mid.value).multiplyScalar(Ce(.5,.75,Vt)),d.clouds.forEach((Un,Cl)=>{let Il=Je((ne.cloud*11+(ne.cloud>.08?1:0)-Cl)*1.5);Un.visible=Il>.02;{let Pl=Un.userData.sq?Un.userData.sq.x:0,wr=Un.userData.s*ft(.01,Il)*(1+Ot*.35);Un.scale.set(wr*(1-Pl*.6),wr*(1+Pl),wr)}})}let Rn=0,oa=0,Sr=ln(2,devicePixelRatio||1),oi=null,Qh=!1,W2=1;function wd(){let c=i.clientWidth,x=i.clientHeight;!c||!x||c===Rn&&x===oa||(Rn=c,oa=x,s.setPixelRatio(Sr),s.setSize(c,x,!1),oi&&Ed(c,x),o.aspect=c/x,o.updateProjectionMatrix())}let Ed=(c,x)=>{oi.size(c*Sr,x*Sr),oi.u.wide.value=1.8*Sr},eg=()=>{if(Mr<.03||Qh)return oi?.dispose(),oi=null,s.render(r,o);if(!oi){if(!s.extensions.has("EXT_color_buffer_float")&&!s.extensions.has("EXT_color_buffer_half_float"))return Qh=!0,s.render(r,o);oi=V2(s);let c=s.getSize(new be);Ed(c.x,c.y)}zn.copy(l.sunAt.value).normalize().multiplyScalar(40).add(o.position).project(o),oi.u.sunP.value.set((zn.x+1)/2,(zn.y+1)/2),oi.u.k.value=.75*Mr,oi.u.haze.value=.16*Mr,oi.render(r,o)},X2=()=>({man:g,chad:A,hens:Ge,farm:d,now:At,air:ne,sky:l,time:ae,st:ce,u:w,bits:b,snowOn:wi,flash:X,wet:Z,puddles:W,glowing:Hs,rocket:Oi,alarm:Ci,flag:yr,flagPicture:_d,POLE:xr,CAMP:Dn,SEAT:si,tub:Lt,cage:V,critter:Vs,animals:Jr,sparrow:ki,saucer:cn,pilot:ji,rain:F,snow:H,dream:Jn,blaze:_r,rising:At.rising,fire:es,hungry:ce.stage===2,nest:N,egg:G,pet:$t,lamp:ln(1,T.material.color.r-.45+jr),pane:_.material.opacity,shake:(Rt?ee(ae*70)*Rt*8:0)+mt(qe*53)*Ee*Ee*5,sway:ee(qe*61)*Ee*Ee*6,hurt:Bs.c,empty:tg}),eu=_e(),bl=new Nr,Td=(c,x)=>bl.setFromCamera(new be(c/Rn*2-1,1-x/oa*2),o),tg=!1,zi=c=>(eu.copy(c).project(o),[(eu.x+1)*.5*Rn,(1-eu.y)*.5*oa]),br=c=>oa*.5/(Math.tan(o.fov*ht/360)*o.position.distanceTo(c)),ng=(c,x)=>{Td(c,x);let L=bl.ray.origin,D=bl.ray.direction,B=D.y<-.001?-L.y/D.y:99;return B<40?[L.x+D.x*B,L.z+D.z*B]:null},Ad=(c,x)=>(Td(c,x),bl.ray.at(24,_e())),ig=()=>{if(At.alt>=-2&&l.sunAt.value.z>=0)return null;let c=_e().copy(At.alt<-2?l.moonAt.value:l.sunAt.value).normalize().multiplyScalar(60).add(o.position);return[...zi(c),3*br(c)]},tu=(c,x,L,D)=>{let[B,k]=zi(_e(c,x,L));return{x:B,y:k,h:k-zi(_e(c,D,L))[1]}};function wl(c){if(wd(),qe+=c,Ee=ft(0,Ee-c*2.4),vm(c),xe>0){xe-=c;return}if(De>0&&(De-=c,c*=.35),Pe=c,ae+=c,rt&&!ce.still){let k=0;for(typeof Ie=="number"&&(Ie-=c);k++<4&&(typeof Ie=="function"?Ie():Ie<=0)&&(Ie=rt.next().value??0,Ie!==0););}[A,...Ge].forEach((k,ie)=>{Im(k,ie,c),k.faceH!==void 0&&!k.busy&&(k.h=Fs(k.h,k.faceH,7,c)),k.busy&&(k.faceH=void 0)}),Bn?(A.pos.set(.45,0,.45),A.goal=null,A.shake=A.asleep?0:.6,pt()<c*.5&&A.jump(1.5)):A.shake=0,g.faceH!==void 0&&!g.busy&&(g.h=Fs(g.h,g.faceH,7,c)),g.busy&&(g.faceH=void 0),km(c),qm(c),Pm(),je().forEach(k=>{!k.held&&!k.seated&&ta(k.pos,Dn,.55)}),g.seat||(ta(g.pos,Dn,.52),ta(g.pos,si,.34)),$m(c),Lt.visible&&ta(g.pos,gt,.66),A.seated&&Lm(),g.update(c,ae);{let k=Ce(1,.66,Je((-1.2-g.pos.z)/1.7));g.root.scale.setScalar(k),g.root.visible=!g.home}if(g.shiver>0?(g.shiver-=c,g.chest.scale.set(1+ee(ae*17)*.015,1,1+ee(ae*17)*.035)):g.chest.scale.setScalar(1),je().forEach(k=>k.update(c,ae)),$t&&$t.held){$t.lift=ln(1,ft(0,($t.lift||0)+c*($t.lower?-1.8:1.8)));let k=ri($t.lift),ie=ln(1,.72/$t.height),le=g.world(.03,.02,.4);g.root.updateMatrixWorld(!0),$t.root.position.lerpVectors($t.pos,le,k),$t.root.scale.setScalar($t.scale*Ce(1,ie,k)),$t.root.rotation.set(-.12*k,g.h+.35*k,g.torso.rotation.z*1.2*k)}$t!==A&&A.root.scale.setScalar(Nt(A.root.scale.x,A.scale,6,c)),V.position.y=Et,b.update(c),d.wind.value+=c*(.7+ne.wind*2.4),d.sails.rotation.z=d.sails.rotation.z-c*(.35+ne.wind*3.2+mr),d.clouds.forEach((k,ie)=>{k.position.x+=c*(.05+ne.wind*.35+ie*.01+(k.userData.rush||0)),k.position.x>24&&(k.position.x=-24)});let x=G;x.rotation.z=ce.loot?ee(ae*13)*.13*ft(0,ee(ae*2.2)):0,x.position.y=ce.loot?fn(ee(ae*3))*.1:0,pt()<c*(ce.loot?5:.7)&&b.add("star",2.75+Y(-.35,.35),Y(.35,.85),1.4,0,Y(.1,.35),0,.8,{g:0,size:Y(.35,.8),flat:!0}),Ym(c),Em(c),Fe(c),Cm(c),Kh(c),pt()<c*.07&&!Ne&&!_s("hen0")&&M("cluck",.22),At.alt<-7&&ne.rain<.05&&ne.snow<.05&&pt()<c*3&&b.add("fly",Y(-5,5),Y(.15,.9),Y(-2.5,2.4),Y(-.15,.15),Y(-.03,.12),Y(-.1,.1),Y(2.5,5),{g:0,sway:.35,flat:!0,spin:1}),sg(),tt=Nt(tt,Ht,1.8,c),ut=Nt(ut,Je(((g.home?0:g.pos.x)+A.pos.x)/2,-1.2,1.2),1.2,c),Rt=ft(0,Rt-c);let L=Rt?ee(ae*70)*Rt*.12:0,D=Je((o.aspect-1.5)/1.6),B=e.debug?.far??rl;o.fov=Ce(26,20.5,tt),o.position.set(ee(ae*.12)*.35+ut*Ce(.25,.7,tt),Ce(2.4+(B-1)*1.6,2.2,tt)+L,Ce(11.4*B,11.4,tt)-D*.6),o.lookAt(ut*Ce(.35,.95,tt)+L,Ce(1.74+(B-1)*1.9,1.3,tt),0),o.updateProjectionMatrix(),h.position.copy(o.position)}function sg(){[g,...je()].forEach(c=>{Number.isFinite(c.h)||(c.h=0),Number.isFinite(c.pos.x+c.pos.y+c.pos.z)||(c.goal=null,c.pos.set(c===g?-1.6:.6,0,.5))}),Number.isFinite(ut)||(ut=0),Number.isFinite(tt)||(tt=Ht=0)}let rg=0,aa=0,El=0,la=0,Kr=0,Rd=!1;function Tl(){if(Ee){let c=Ee*Ee;o.rotateZ(ee(qe*47)*c*.02),o.translateX(ee(qe*61)*c*.16),o.translateY(mt(qe*53)*c*.13)}eg(),rg++%2===0&&e.layout({hero:tu(A.root.position.x,A.root.position.y,A.root.position.z,A.root.position.y+A.height),man:g.home?null:tu(g.pos.x,0,g.pos.z,g.down>.5?.7:2.05*g.root.scale.x),ufo:w&&w.seen&&!w.friend&&!w.alert&&!w.gone?(c=>({x:c[0],y:c[1]+c[3],w:c[2]*2,h:c[3]*2}))(ld(w.pos)):null,chest:tu(2.75,0,1.2,.85)})}function Cd(c){if(Rd)return;if(El=requestAnimationFrame(Cd),e.paused()){aa=0;return}let x=aa?(c-aa)/1e3:.016;if(!ce.still&&!(aa&&x<.0145)){aa=c;for(let L=ln(.1,x);L>.001;L-=.05)wl(ln(.05,L));Tl(),x<.2&&(la=la*.96+x*.04,++Kr>90&&la>.026&&Sr>1?(Sr=ft(1,Sr-.35),Rn=0,Kr=0):Kr>200&&la>.03&&oi?(Qh=!0,Kr=0):Kr>200&&la>.036&&u.shadow.mapSize.x>1024&&(u.shadow.mapSize.set(1024,1024),u.shadow.map?.dispose(),u.shadow.map=null,Kr=0))}}let og=new Promise(c=>t.addEventListener("webglcontextlost",x=>{x.preventDefault(),c()}));return{canvas:t,lost:og,set(c){let x=ce.stage,L=ce.caught,D=!!c.aunt!=!!ce.aunt,B=c.form,k=c.sky?.hat||"",ie=c.outfit||"";c.ufo&&!ce.ufo&&e.debug?.visit==null&&(We=di+Y(4,12)),Object.assign(ce,{aunt:!!c.aunt,chase:c.chase,loot:c.loot,still:c.still,ufo:!!c.ufo,show:c.show||0,sky:c.sky?{...cl,...c.sky}:null}),(B!==ce.form||k!==ce.hat||ie!==ce.outfit)&&(ce.form=B,ce.hat=k,ce.outfit=ie,Mn(B),Bn&&pe(A,.2)),typeof c.hour=="number"&&(ce.hour=c.hour),c.awake&&c.awake.forEach(Ae=>$r.add(Ae));let le=c.caught?3:c.stage;if(ce.caught=c.caught,le!==x||c.caught!==L||D){ce.stage=le;let Ae=!g;(!g||D||g.stage!==le)&&Ut(le),Ae&&g.pos.set(-1.6,0,.4),c.caught&&(Ae||c.still)?(Bn=!0,V.visible=!0,V.position.set(.45,0,.45),Et=0,A.h=.2):c.still&&(Bn=!1,V.visible=!1),Ae&&Nm(),Ai()}if(xs(c.gone,c.still),ce.back=c.back||[],ce.back.filter(Ae=>!gn.some(Me=>Me.id===Ae)).forEach(Ae=>setTimeout(()=>e.returned?.(Ae))),ce.still&&(g.h=.45,g.hold(...ce.caught?["key"]:[["bowl"],["spoon"],["pan","knife"]][le-1]),g.do(["bowl","rub","idle"][le-1],["laugh","hungry","evilgrin"][le-1]),El)){for(let Ae=0;Ae<30;Ae++)wl(.05);Tl()}},get visitor(){return!w&&ce.ufo&&We<=di&&!ce.still&&!g?.home&&!A?.asleep&&!Gs?"soon":w&&!(w.gone&&w.age>(w.left??(w.left=w.age))+1.2)?w.friend?"friend":"here":""},ufoTap:Sm,tap:Xm,poke:()=>yd(A),asleep:()=>!!(A&&A.asleep),manTap(){if(!g||g.home||ce.still)return"";let c=g.stage===3||w&&w.seen&&!w.gone&&!w.friend?"angry":$t?"fond":Ge.some(x=>x.stolen)?"sad":g.stage===1&&ae-(g.hummed??-9)<5?"fond":"calm";return g.greet(c)?(g.hummed=ae,M(`hum-${g.aunt?"aunt":"uncle"}-${c}`),c==="fond"&&Re(g.pos,2),c):""},heroTap(){if(z=ae,A.asleep){na()?(Zh(A),dr(A)):(A.nudge(),sa(A.pos,A.height+.1,2),M("snore",.5));return}dr(A),A.seated&&A.sq.kick(1.2),A.held||(A.jump(2.5),Tt(A.pos,5,"star")),A.joy=1,Re(A.pos,A.height+.15),setTimeout(()=>{A.held||(A.joy=0)},900)},start(){wd();for(let c=0;c<(ce.still?30:1);c++)wl(.03);Tl(),El=requestAnimationFrame(Cd),i.appendChild(t)},destroy(){Rd=!0,cancelAnimationFrame(El),t.remove(),oi?.dispose(),r.traverse(c=>{c.geometry?.dispose()}),s?.dispose(),s?.forceContextLoss()},kinds:()=>[...new Set(gn.map(c=>Wt(c.id)))],thingPicture(c,x,L){let D=gn.find(Vt=>Wt(Vt.id)===c);this.set({form:4,stage:1,caught:!1,chase:0,loot:!1,still:!0}),ce.stage=1,Ms=!1,Fe(1),Kh(1);let B=r.children.map(Vt=>[Vt,Vt.visible]),k=D.b?D.b.root:D.o.g,ie=k.parent,le=k.position.clone(),Ae=k.rotation.clone();B.forEach(([Vt])=>{Vt.isLight||(Vt.visible=!1)}),r.add(k),k.visible=!0,k.position.set(0,0,0),D.b&&k.rotation.set(0,.75,0),k.updateMatrixWorld(!0);let Me=new xi().setFromObject(k),he=Me.getCenter(_e()),Ye=Me.getSize(_e()).length()/2,at=new Dr(-Ye,Ye,Ye,-Ye,.1,60);at.position.set(he.x,he.y+3,he.z+14),at.lookAt(he),at.zoom=1.2,at.updateProjectionMatrix(),r.fog.near=80,r.fog.far=90,s.setPixelRatio(1),s.setSize(x,x,!1),s.setClearColor(0,0),s.render(r,at);let Ot=t.toDataURL(L,.85);return ie.add(k),k.position.copy(le),k.rotation.copy(Ae),B.forEach(([Vt,Cn])=>{Vt.visible=Cn}),Rn=0,Ot},picture(c,x,L,D,B=!1){let k=r.children.map(Me=>[Me,Me.visible]),ie=new Xn(21.5,x/L,.5,90),le=c!=="farm";if(this.set({form:4,stage:le?c:1,aunt:B,caught:!1,chase:0,loot:!1,still:!0}),le){g.pos.set(0,0,0),g.h=[.35,.3,.45][c-1],c===3&&g.do("chase","rage"),Ms=!1;for(let Me=0;Me<60;Me++)g.look=null,g.pos.set(0,0,0),g.goal=null,ae=3,g.blink=2,Pe=.03,g.update(.03,ae)}Ms=!1,ce.stage=1,Fe(1),Kh(1),r.children.forEach(Me=>{Me.isLight||(Me.visible=le?Me===g.root:Me===h||Me===d.root)}),le?(ie.position.set(0,1.35,7),ie.lookAt(0,1.14,0)):(ie.fov=26,ie.position.set(0,2.4+(rl-1)*1.6,11.4*rl),ie.lookAt(0,1.74+(rl-1)*1.9,0)),ie.updateProjectionMatrix(),s.setPixelRatio(1),s.setSize(x,L,!1),le&&(r.fog.near=80,r.fog.far=90),s.setClearColor(0,0),s.render(r,ie);let Ae=t.toDataURL(D,.9);return k.forEach(([Me,he])=>{Me.visible=he}),Rn=0,Ae},advance:wl,draw:Tl,get state(){return{alarm:Ci,doing:Ti,pet:$t,fire:es,sun:u.position,sunAt:l.sunAt.value,farm:d,critter:Vs,awake:$r,touches:(c,x)=>(o.updateMatrixWorld(),cd(c,x)),snowOn:wi,apples:d.apples,line:ye,where:c=>(o.updateMatrixWorld(),zi(c)),man:g,chad:A,hens:Ge,st:ce,u:w,get rocket(){return Oi},glowing:Hs,golden:!!oi,warm:u.color,shade:f.color,mid:l.mid.value,info:s?s.info.render:null}}}}export{_w as mount};
