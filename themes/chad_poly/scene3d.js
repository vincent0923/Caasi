/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var c0=0,Nu=1,h0=2;var Lr=1,u0=2,zo=3,ai=0,Hn=1,jt=2,Dr=0,ko=1,Uu=2,Fu=3,Ou=4,f0=5;var Nr=100,d0=101,p0=102,m0=103,g0=104,x0=200,kc=201,y0=202,_0=203,zu=204,ku=205,v0=206,M0=207,S0=208,b0=209,w0=210,E0=211,T0=212,A0=213,R0=214,sc=0,rc=1,oc=2,vo=3,ac=4,lc=5,cc=6,hc=7,Bu=0,C0=1,I0=2,is=0,Hu=1,Gu=2,Vu=3,Wu=4,Xu=5,qu=6,Wa=7;var Yu=300,Rs=301,tr=302,Xa=303,qa=304,Mo=1e3,Qi=1001,uc=1002,mn=1003,Bc=1004;var Zu=1005;var ei=1006,P0=1007;var Ur=1008;var li=1009,Ju=1010,$u=1011,Bo=1012,Hc=1013,Vi=1014,ii=1015,vi=1016,Gc=1017,Vc=1018,Fr=1020,ju=35902,Ku=35899,Qu=1021,ef=1022,Wi=1023,ts=1026,ss=1027,Wc=1028,Xc=1029,nr=1030,qc=1031;var Yc=1033,Ya=33776,Za=33777,Ja=33778,$a=33779,Zc=35840,Jc=35841,$c=35842,jc=35843,Kc=36196,Qc=37492,eh=37496,th=37488,nh=37489,ja=37490,ih=37491,sh=37808,rh=37809,oh=37810,ah=37811,lh=37812,ch=37813,hh=37814,uh=37815,fh=37816,dh=37817,ph=37818,mh=37819,gh=37820,xh=37821,yh=36492,_h=36494,vh=36495,Mh=36283,Sh=36284,Ka=36285,bh=36286;var va=2300,fc=2301,nc=2302,Mu=2303,Su=2400,bu=2401,wu=2402;var L0=3200;var wh=0,D0=1,Cs="",zn="srgb",Ma="srgb-linear",Sa="linear",$t="srgb";var ic=7680;var N0=519,U0=512,F0=513,O0=514,tf=515,z0=516,k0=517,nf=518,sf=519,B0=35044;var rf="300 es",Ai=2e3,So=2001;function Jm(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var $m={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&($m.Float16Array=Float16Array);function jm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ba(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function H0(){let i=ba("canvas");return i.style.display="block",i}var Td={},bo=null;function of(...i){let e="THREE."+i.shift();bo?bo("log",e,...i):console.log(e,...i)}function G0(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function _t(...i){i=G0(i);let e="THREE."+i.shift();if(bo)bo("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function yt(...i){i=G0(i);let e="THREE."+i.shift();if(bo)bo("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function es(...i){let e=i.join(" ");e in Td||(Td[e]=!0,_t(...i))}function V0(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var W0={[sc]:sc,[oc]:cc,[ac]:ac,[vo]:lc,[rc]:rc,[cc]:oc,[hc]:hc,[lc]:vo},ns=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},qn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ad=1234567,ga=Math.PI/180,wo=180/Math.PI;function Or(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(qn[i&255]+qn[i>>8&255]+qn[i>>16&255]+qn[i>>24&255]+"-"+qn[e&255]+qn[e>>8&255]+"-"+qn[e>>16&15|64]+qn[e>>24&255]+"-"+qn[t&63|128]+qn[t>>8&255]+"-"+qn[t>>16&255]+qn[t>>24&255]+qn[n&255]+qn[n>>8&255]+qn[n>>16&255]+qn[n>>24&255]).toLowerCase()}function Ut(i,e,t){return Math.max(e,Math.min(t,i))}function af(i,e){return(i%e+e)%e}function Km(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Qm(i,e,t){return i!==e?(t-i)/(e-i):0}function xa(i,e,t){return(1-t)*i+t*e}function eg(i,e,t,n){return xa(i,e,1-Math.exp(-t*n))}function tg(i,e=1){return e-Math.abs(af(i,e*2)-e)}function ng(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function ig(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function sg(i,e){return i+Math.floor(Math.random()*(e-i+1))}function rg(i,e){return i+Math.random()*(e-i)}function og(i){return i*(.5-Math.random())}function ag(i){i!==void 0&&(Ad=i);let e=Ad+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function lg(i){return i*ga}function cg(i){return i*wo}function hg(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function ug(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Qa(i){return Math.pow(2,Math.floor(Math.log2(i)))}function fg(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),h=r((e+n)/2),f=o((e+n)/2),u=r((e-n)/2),p=o((e-n)/2),m=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*f,l*u,l*p,a*h);break;case"YZY":i.set(l*p,a*f,l*u,a*h);break;case"ZXZ":i.set(l*u,l*p,a*f,a*h);break;case"XZX":i.set(a*f,l*g,l*m,a*h);break;case"YXY":i.set(l*m,a*f,l*g,a*h);break;case"ZYZ":i.set(l*g,l*m,a*f,a*h);break;default:_t("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function lf(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function X0(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=lf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function q0(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=lf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Eh={DEG2RAD:ga,RAD2DEG:wo,generateUUID:Or,clamp:Ut,euclideanModulo:af,mapLinear:Km,inverseLerp:Qm,lerp:xa,damp:eg,pingpong:tg,smoothstep:ng,smootherstep:ig,randInt:sg,randFloat:rg,randFloatSpread:og,seededRandom:ag,degToRad:lg,radToDeg:cg,isPowerOfTwo:hg,ceilPowerOfTwo:ug,floorPowerOfTwo:Qa,setQuaternionFromProperEuler:fg,normalize:q0,denormalize:X0},pf=class pf{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ut(this.x,e.x,t.x),this.y=Ut(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ut(this.x,e,t),this.y=Ut(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};pf.prototype.isVector2=!0;var Se=pf,Ri=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],h=n[s+1],f=n[s+2],u=n[s+3],p=r[o+0],m=r[o+1],g=r[o+2],w=r[o+3];if(u!==w||l!==p||h!==m||f!==g){let v=l*p+h*m+f*g+u*w;v<0&&(p=-p,m=-m,g=-g,w=-w,v=-v);let _=1-a;if(v<.9995){let b=Math.acos(v),P=Math.sin(b);_=Math.sin(_*b)/P,a=Math.sin(a*b)/P,l=l*_+p*a,h=h*_+m*a,f=f*_+g*a,u=u*_+w*a}else{l=l*_+p*a,h=h*_+m*a,f=f*_+g*a,u=u*_+w*a;let b=1/Math.sqrt(l*l+h*h+f*f+u*u);l*=b,h*=b,f*=b,u*=b}}e[t]=l,e[t+1]=h,e[t+2]=f,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],h=n[s+2],f=n[s+3],u=r[o],p=r[o+1],m=r[o+2],g=r[o+3];return e[t]=a*g+f*u+l*m-h*p,e[t+1]=l*g+f*p+h*u-a*m,e[t+2]=h*g+f*m+a*p-l*u,e[t+3]=f*g-a*u-l*p-h*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,h=a(n/2),f=a(s/2),u=a(r/2),p=l(n/2),m=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=p*f*u+h*m*g,this._y=h*m*u-p*f*g,this._z=h*f*g+p*m*u,this._w=h*f*u-p*m*g;break;case"YXZ":this._x=p*f*u+h*m*g,this._y=h*m*u-p*f*g,this._z=h*f*g-p*m*u,this._w=h*f*u+p*m*g;break;case"ZXY":this._x=p*f*u-h*m*g,this._y=h*m*u+p*f*g,this._z=h*f*g+p*m*u,this._w=h*f*u-p*m*g;break;case"ZYX":this._x=p*f*u-h*m*g,this._y=h*m*u+p*f*g,this._z=h*f*g-p*m*u,this._w=h*f*u+p*m*g;break;case"YZX":this._x=p*f*u+h*m*g,this._y=h*m*u+p*f*g,this._z=h*f*g-p*m*u,this._w=h*f*u-p*m*g;break;case"XZY":this._x=p*f*u-h*m*g,this._y=h*m*u-p*f*g,this._z=h*f*g+p*m*u,this._w=h*f*u+p*m*g;break;default:_t("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],h=t[2],f=t[6],u=t[10],p=n+a+u;if(p>0){let m=.5/Math.sqrt(p+1);this._w=.25/m,this._x=(f-l)*m,this._y=(r-h)*m,this._z=(o-s)*m}else if(n>a&&n>u){let m=2*Math.sqrt(1+n-a-u);this._w=(f-l)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+h)/m}else if(a>u){let m=2*Math.sqrt(1+a-n-u);this._w=(r-h)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(l+f)/m}else{let m=2*Math.sqrt(1+u-n-a);this._w=(o-s)/m,this._x=(r+h)/m,this._y=(l+f)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ut(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,h=t._z,f=t._w;return this._x=n*f+o*a+s*h-r*l,this._y=s*f+o*l+r*a-n*h,this._z=r*f+o*h+n*l-s*a,this._w=o*f-n*a-s*l-r*h,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let h=Math.acos(a),f=Math.sin(h);l=Math.sin(l*h)/f,t=Math.sin(t*h)/f,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},mf=class mf{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Rd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Rd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,h=2*(o*s-a*n),f=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*h+o*u-a*f,this.y=n+l*f+a*h-r*u,this.z=s+l*u+r*f-o*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ut(this.x,e.x,t.x),this.y=Ut(this.y,e.y,t.y),this.z=Ut(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ut(this.x,e,t),this.y=Ut(this.y,e,t),this.z=Ut(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return $h.copy(this).projectOnVector(e),this.sub($h)}reflect(e){return this.sub($h.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};mf.prototype.isVector3=!0;var Z=mf,$h=new Z,Rd=new Ri,gf=class gf{constructor(e,t,n,s,r,o,a,l,h){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,h)}set(e,t,n,s,r,o,a,l,h){let f=this.elements;return f[0]=e,f[1]=s,f[2]=a,f[3]=t,f[4]=r,f[5]=l,f[6]=n,f[7]=o,f[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],h=n[1],f=n[4],u=n[7],p=n[2],m=n[5],g=n[8],w=s[0],v=s[3],_=s[6],b=s[1],P=s[4],C=s[7],R=s[2],T=s[5],d=s[8];return r[0]=o*w+a*b+l*R,r[3]=o*v+a*P+l*T,r[6]=o*_+a*C+l*d,r[1]=h*w+f*b+u*R,r[4]=h*v+f*P+u*T,r[7]=h*_+f*C+u*d,r[2]=p*w+m*b+g*R,r[5]=p*v+m*P+g*T,r[8]=p*_+m*C+g*d,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],h=e[7],f=e[8];return t*o*f-t*a*h-n*r*f+n*a*l+s*r*h-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],h=e[7],f=e[8],u=f*o-a*h,p=a*l-f*r,m=h*r-o*l,g=t*u+n*p+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let w=1/g;return e[0]=u*w,e[1]=(s*h-f*n)*w,e[2]=(a*n-s*o)*w,e[3]=p*w,e[4]=(f*t-s*l)*w,e[5]=(s*r-a*t)*w,e[6]=m*w,e[7]=(n*l-h*t)*w,e[8]=(o*t-n*r)*w,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),h=Math.sin(r);return this.set(n*l,n*h,-n*(l*o+h*a)+o+e,-s*h,s*l,-s*(-h*o+l*a)+a+t,0,0,1),this}scale(e,t){return es("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(jh.makeScale(e,t)),this}rotate(e){return es("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(jh.makeRotation(-e)),this}translate(e,t){return es("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(jh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};gf.prototype.isMatrix3=!0;var Rt=gf,jh=new Rt,Cd=new Rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Id=new Rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function dg(){let i={enabled:!0,workingColorSpace:Ma,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===$t&&(s.r=Es(s.r),s.g=Es(s.g),s.b=Es(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===$t&&(s.r=_o(s.r),s.g=_o(s.g),s.b=_o(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Cs?Sa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ma]:{primaries:e,whitePoint:n,transfer:Sa,toXYZ:Cd,fromXYZ:Id,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:zn},outputColorSpaceConfig:{drawingBufferColorSpace:zn}},[zn]:{primaries:e,whitePoint:n,transfer:$t,toXYZ:Cd,fromXYZ:Id,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:zn}}}),i}var Ht=dg();function Es(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function _o(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var so,dc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{so===void 0&&(so=ba("canvas")),so.width=e.width,so.height=e.height;let s=so.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=so}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ba("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Es(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Es(t[n]/255)*255):t[n]=Es(t[n]);return{data:t,width:e.width,height:e.height}}else return _t("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},pg=0,Eo=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:pg++}),this.uuid=Or(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Kh(s[o].image)):r.push(Kh(s[o]))}else r=Kh(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Kh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?dc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(_t("Texture: Unable to serialize Texture."),{})}var mg=0,Qh=new Z,ti=class i extends ns{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Qi,s=Qi,r=ei,o=Ur,a=Wi,l=li,h=i.DEFAULT_ANISOTROPY,f=Cs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:mg++}),this.uuid=Or(),this.name="",this.source=new Eo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Se(0,0),this.repeat=new Se(1,1),this.center=new Se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Rt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Qh).x}get height(){return this.source.getSize(Qh).y}get depth(){return this.source.getSize(Qh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){_t(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){_t(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Yu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Mo:e.x=e.x-Math.floor(e.x);break;case Qi:e.x=e.x<0?0:1;break;case uc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Mo:e.y=e.y-Math.floor(e.y);break;case Qi:e.y=e.y<0?0:1;break;case uc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ti.DEFAULT_IMAGE=null;ti.DEFAULT_MAPPING=Yu;ti.DEFAULT_ANISOTROPY=1;var xf=class xf{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Ut(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,h=l[0],f=l[4],u=l[8],p=l[1],m=l[5],g=l[9],w=l[2],v=l[6],_=l[10];if(Math.abs(f-p)<.01&&Math.abs(u-w)<.01&&Math.abs(g-v)<.01){if(Math.abs(f+p)<.1&&Math.abs(u+w)<.1&&Math.abs(g+v)<.1&&Math.abs(h+m+_-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let P=(h+1)/2,C=(m+1)/2,R=(_+1)/2,T=(f+p)/4,d=(u+w)/4,S=(g+v)/4;return P>C&&P>R?P<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(P),s=T/n,r=d/n):C>R?C<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(C),n=T/s,r=S/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=d/r,s=S/r),this.set(n,s,r,t),this}let b=Math.sqrt((v-g)*(v-g)+(u-w)*(u-w)+(p-f)*(p-f));return Math.abs(b)<.001&&(b=1),this.x=(v-g)/b,this.y=(u-w)/b,this.z=(p-f)/b,this.w=Math.acos((h+m+_-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ut(this.x,e.x,t.x),this.y=Ut(this.y,e.y,t.y),this.z=Ut(this.z,e.z,t.z),this.w=Ut(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ut(this.x,e,t),this.y=Ut(this.y,e,t),this.z=Ut(this.z,e,t),this.w=Ut(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};xf.prototype.isVector4=!0;var en=xf,pc=class extends ns{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ei,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new en(0,0,e,t),this.scissorTest=!1,this.viewport=new en(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new ti({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:ei,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Eo(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ni=class extends pc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},wa=class extends ti{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=mn,this.minFilter=mn,this.wrapR=Qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var mc=class extends ti{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=mn,this.minFilter=mn,this.wrapR=Qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var zc=class zc{constructor(e,t,n,s,r,o,a,l,h,f,u,p,m,g,w,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,h,f,u,p,m,g,w,v)}set(e,t,n,s,r,o,a,l,h,f,u,p,m,g,w,v){let _=this.elements;return _[0]=e,_[4]=t,_[8]=n,_[12]=s,_[1]=r,_[5]=o,_[9]=a,_[13]=l,_[2]=h,_[6]=f,_[10]=u,_[14]=p,_[3]=m,_[7]=g,_[11]=w,_[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new zc().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/ro.setFromMatrixColumn(e,0).length(),r=1/ro.setFromMatrixColumn(e,1).length(),o=1/ro.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),h=Math.sin(s),f=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let p=o*f,m=o*u,g=a*f,w=a*u;t[0]=l*f,t[4]=-l*u,t[8]=h,t[1]=m+g*h,t[5]=p-w*h,t[9]=-a*l,t[2]=w-p*h,t[6]=g+m*h,t[10]=o*l}else if(e.order==="YXZ"){let p=l*f,m=l*u,g=h*f,w=h*u;t[0]=p+w*a,t[4]=g*a-m,t[8]=o*h,t[1]=o*u,t[5]=o*f,t[9]=-a,t[2]=m*a-g,t[6]=w+p*a,t[10]=o*l}else if(e.order==="ZXY"){let p=l*f,m=l*u,g=h*f,w=h*u;t[0]=p-w*a,t[4]=-o*u,t[8]=g+m*a,t[1]=m+g*a,t[5]=o*f,t[9]=w-p*a,t[2]=-o*h,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let p=o*f,m=o*u,g=a*f,w=a*u;t[0]=l*f,t[4]=g*h-m,t[8]=p*h+w,t[1]=l*u,t[5]=w*h+p,t[9]=m*h-g,t[2]=-h,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let p=o*l,m=o*h,g=a*l,w=a*h;t[0]=l*f,t[4]=w-p*u,t[8]=g*u+m,t[1]=u,t[5]=o*f,t[9]=-a*f,t[2]=-h*f,t[6]=m*u+g,t[10]=p-w*u}else if(e.order==="XZY"){let p=o*l,m=o*h,g=a*l,w=a*h;t[0]=l*f,t[4]=-u,t[8]=h*f,t[1]=p*u+w,t[5]=o*f,t[9]=m*u-g,t[2]=g*u-m,t[6]=a*f,t[10]=w*u+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(gg,e,xg)}lookAt(e,t,n){let s=this.elements;return di.subVectors(e,t),di.lengthSq()===0&&(di.z=1),di.normalize(),Hs.crossVectors(n,di),Hs.lengthSq()===0&&(Math.abs(n.z)===1?di.x+=1e-4:di.z+=1e-4,di.normalize(),Hs.crossVectors(n,di)),Hs.normalize(),Rl.crossVectors(di,Hs),s[0]=Hs.x,s[4]=Rl.x,s[8]=di.x,s[1]=Hs.y,s[5]=Rl.y,s[9]=di.y,s[2]=Hs.z,s[6]=Rl.z,s[10]=di.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],h=n[12],f=n[1],u=n[5],p=n[9],m=n[13],g=n[2],w=n[6],v=n[10],_=n[14],b=n[3],P=n[7],C=n[11],R=n[15],T=s[0],d=s[4],S=s[8],H=s[12],U=s[1],G=s[5],z=s[9],N=s[13],V=s[2],q=s[6],$=s[10],X=s[14],ee=s[3],j=s[7],Q=s[11],we=s[15];return r[0]=o*T+a*U+l*V+h*ee,r[4]=o*d+a*G+l*q+h*j,r[8]=o*S+a*z+l*$+h*Q,r[12]=o*H+a*N+l*X+h*we,r[1]=f*T+u*U+p*V+m*ee,r[5]=f*d+u*G+p*q+m*j,r[9]=f*S+u*z+p*$+m*Q,r[13]=f*H+u*N+p*X+m*we,r[2]=g*T+w*U+v*V+_*ee,r[6]=g*d+w*G+v*q+_*j,r[10]=g*S+w*z+v*$+_*Q,r[14]=g*H+w*N+v*X+_*we,r[3]=b*T+P*U+C*V+R*ee,r[7]=b*d+P*G+C*q+R*j,r[11]=b*S+P*z+C*$+R*Q,r[15]=b*H+P*N+C*X+R*we,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],h=e[13],f=e[2],u=e[6],p=e[10],m=e[14],g=e[3],w=e[7],v=e[11],_=e[15],b=l*m-h*p,P=a*m-h*u,C=a*p-l*u,R=o*m-h*f,T=o*p-l*f,d=o*u-a*f;return t*(w*b-v*P+_*C)-n*(g*b-v*R+_*T)+s*(g*P-w*R+_*d)-r*(g*C-w*T+v*d)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],h=e[6],f=e[10];return t*(o*f-a*h)-n*(r*f-a*l)+s*(r*h-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],h=e[7],f=e[8],u=e[9],p=e[10],m=e[11],g=e[12],w=e[13],v=e[14],_=e[15],b=t*a-n*o,P=t*l-s*o,C=t*h-r*o,R=n*l-s*a,T=n*h-r*a,d=s*h-r*l,S=f*w-u*g,H=f*v-p*g,U=f*_-m*g,G=u*v-p*w,z=u*_-m*w,N=p*_-m*v,V=b*N-P*z+C*G+R*U-T*H+d*S;if(V===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let q=1/V;return e[0]=(a*N-l*z+h*G)*q,e[1]=(s*z-n*N-r*G)*q,e[2]=(w*d-v*T+_*R)*q,e[3]=(p*T-u*d-m*R)*q,e[4]=(l*U-o*N-h*H)*q,e[5]=(t*N-s*U+r*H)*q,e[6]=(v*C-g*d-_*P)*q,e[7]=(f*d-p*C+m*P)*q,e[8]=(o*z-a*U+h*S)*q,e[9]=(n*U-t*z-r*S)*q,e[10]=(g*T-w*C+_*b)*q,e[11]=(u*C-f*T-m*b)*q,e[12]=(a*H-o*G-l*S)*q,e[13]=(t*G-n*H+s*S)*q,e[14]=(w*P-g*R-v*b)*q,e[15]=(f*R-u*P+p*b)*q,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,h=r*o,f=r*a;return this.set(h*o+n,h*a-s*l,h*l+s*a,0,h*a+s*l,f*a+n,f*l-s*o,0,h*l-s*a,f*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,h=r+r,f=o+o,u=a+a,p=r*h,m=r*f,g=r*u,w=o*f,v=o*u,_=a*u,b=l*h,P=l*f,C=l*u,R=n.x,T=n.y,d=n.z;return s[0]=(1-(w+_))*R,s[1]=(m+C)*R,s[2]=(g-P)*R,s[3]=0,s[4]=(m-C)*T,s[5]=(1-(p+_))*T,s[6]=(v+b)*T,s[7]=0,s[8]=(g+P)*d,s[9]=(v-b)*d,s[10]=(1-(p+w))*d,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=ro.set(s[0],s[1],s[2]).length(),a=ro.set(s[4],s[5],s[6]).length(),l=ro.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Fi.copy(this);let h=1/o,f=1/a,u=1/l;return Fi.elements[0]*=h,Fi.elements[1]*=h,Fi.elements[2]*=h,Fi.elements[4]*=f,Fi.elements[5]*=f,Fi.elements[6]*=f,Fi.elements[8]*=u,Fi.elements[9]*=u,Fi.elements[10]*=u,t.setFromRotationMatrix(Fi),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=Ai,l=!1){let h=this.elements,f=2*r/(t-e),u=2*r/(n-s),p=(t+e)/(t-e),m=(n+s)/(n-s),g,w;if(l)g=r/(o-r),w=o*r/(o-r);else if(a===Ai)g=-(o+r)/(o-r),w=-2*o*r/(o-r);else if(a===So)g=-o/(o-r),w=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return h[0]=f,h[4]=0,h[8]=p,h[12]=0,h[1]=0,h[5]=u,h[9]=m,h[13]=0,h[2]=0,h[6]=0,h[10]=g,h[14]=w,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Ai,l=!1){let h=this.elements,f=2/(t-e),u=2/(n-s),p=-(t+e)/(t-e),m=-(n+s)/(n-s),g,w;if(l)g=1/(o-r),w=o/(o-r);else if(a===Ai)g=-2/(o-r),w=-(o+r)/(o-r);else if(a===So)g=-1/(o-r),w=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return h[0]=f,h[4]=0,h[8]=0,h[12]=p,h[1]=0,h[5]=u,h[9]=0,h[13]=m,h[2]=0,h[6]=0,h[10]=g,h[14]=w,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};zc.prototype.isMatrix4=!0;var qt=zc,ro=new Z,Fi=new qt,gg=new Z(0,0,0),xg=new Z(1,1,1),Hs=new Z,Rl=new Z,di=new Z,Pd=new qt,Ld=new Ri,Ts=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],h=s[5],f=s[9],u=s[2],p=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(Ut(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Ut(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ut(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ut(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(Ut(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,h),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-Ut(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,h),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-f,m),this._y=0);break;default:_t("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Pd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Pd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ld.setFromEuler(this),this.setFromQuaternion(Ld,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ts.DEFAULT_ORDER="XYZ";var To=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},yg=0,Dd=new Z,oo=new Ri,vs=new qt,Cl=new Z,ca=new Z,_g=new Z,vg=new Ri,Nd=new Z(1,0,0),Ud=new Z(0,1,0),Fd=new Z(0,0,1),Od={type:"added"},Mg={type:"removed"},ao={type:"childadded",child:null},eu={type:"childremoved",child:null},tu=!0,nu=!0,kn=class i extends ns{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yg++}),this.uuid=Or(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new Z,t=new Ts,n=new Ri,s=new Z(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new qt},normalMatrix:{value:new Rt}}),this.matrix=new qt,this.matrixWorld=new qt,this.matrixAutoUpdate=tu,this.matrixWorldAutoUpdate=nu,this.matrixWorldNeedsUpdate=!1,this.layers=new To,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return oo.setFromAxisAngle(e,t),this.quaternion.multiply(oo),this}rotateOnWorldAxis(e,t){return oo.setFromAxisAngle(e,t),this.quaternion.premultiply(oo),this}rotateX(e){return this.rotateOnAxis(Nd,e)}rotateY(e){return this.rotateOnAxis(Ud,e)}rotateZ(e){return this.rotateOnAxis(Fd,e)}translateOnAxis(e,t){return Dd.copy(e).applyQuaternion(this.quaternion),this.position.add(Dd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Nd,e)}translateY(e){return this.translateOnAxis(Ud,e)}translateZ(e){return this.translateOnAxis(Fd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(vs.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Cl.copy(e):Cl.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ca.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vs.lookAt(ca,Cl,this.up):vs.lookAt(Cl,ca,this.up),this.quaternion.setFromRotationMatrix(vs),s&&(vs.extractRotation(s.matrixWorld),oo.setFromRotationMatrix(vs),this.quaternion.premultiply(oo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(yt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Od),ao.child=e,this.dispatchEvent(ao),ao.child=null):yt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Mg),eu.child=e,this.dispatchEvent(eu),eu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),vs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),vs.multiply(e.parent.matrixWorld)),e.applyMatrix4(vs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Od),ao.child=e,this.dispatchEvent(ao),ao.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ca,e,_g),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ca,vg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let h=0,f=l.length;h<f;h++){let u=l[h];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,h=this.material.length;l<h;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),h=o(e.textures),f=o(e.images),u=o(e.shapes),p=o(e.skeletons),m=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),f.length>0&&(n.images=f),u.length>0&&(n.shapes=u),p.length>0&&(n.skeletons=p),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let h in a){let f=a[h];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return es('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),tu}static set DEFAULT_MATRIX_AUTO_UPDATE(e){es('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),tu=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return es('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),nu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){es('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),nu=e}};kn.DEFAULT_UP=new Z(0,1,0);var Ft=class extends kn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Sg={type:"move"},Ao=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ft,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ft,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ft,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){o=!0;for(let w of e.hand.values()){let v=t.getJointPose(w,n),_=this._getHandJoint(h,w);v!==null&&(_.matrix.fromArray(v.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=v.radius),_.visible=v!==null}let f=h.joints["index-finger-tip"],u=h.joints["thumb-tip"],p=f.position.distanceTo(u.position),m=.02,g=.005;h.inputState.pinching&&p>m+g?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&p<=m-g&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Sg)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ft;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Y0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Oi={h:0,s:0,l:0},br={h:0,s:0,l:0};function iu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var at=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=zn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ht.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Ht.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ht.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Ht.workingColorSpace){if(e=af(e,1),t=Ut(t,0,1),n=Ut(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=iu(o,r,e+1/3),this.g=iu(o,r,e),this.b=iu(o,r,e-1/3)}return Ht.colorSpaceToWorking(this,s),this}setStyle(e,t=zn){function n(r){r!==void 0&&parseFloat(r)<1&&_t("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:_t("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);_t("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=zn){let n=Y0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):_t("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Es(e.r),this.g=Es(e.g),this.b=Es(e.b),this}copyLinearToSRGB(e){return this.r=_o(e.r),this.g=_o(e.g),this.b=_o(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=zn){return Ht.workingToColorSpace(Yn.copy(this),e),Math.round(Ut(Yn.r*255,0,255))*65536+Math.round(Ut(Yn.g*255,0,255))*256+Math.round(Ut(Yn.b*255,0,255))}getHexString(e=zn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ht.workingColorSpace){Ht.workingToColorSpace(Yn.copy(this),t);let n=Yn.r,s=Yn.g,r=Yn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,h,f=(a+o)/2;if(a===o)l=0,h=0;else{let u=o-a;switch(h=f<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=h,e.l=f,e}getRGB(e,t=Ht.workingColorSpace){return Ht.workingToColorSpace(Yn.copy(this),t),e.r=Yn.r,e.g=Yn.g,e.b=Yn.b,e}getStyle(e=zn){Ht.workingToColorSpace(Yn.copy(this),e);let t=Yn.r,n=Yn.g,s=Yn.b;return e!==zn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Oi),this.setHSL(Oi.h+e,Oi.s+t,Oi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Oi),e.getHSL(br),Oi.s===0&&(Oi.h=br.h),br.s===0&&(br.h=Oi.h);let n=xa(Oi.h,br.h,t),s=xa(Oi.s,br.s,t),r=xa(Oi.l,br.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Yn=new at;at.NAMES=Y0;var Ea=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new at(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ro=class extends kn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ts,this.environmentIntensity=1,this.environmentRotation=new Ts,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},zi=new Z,Ms=new Z,su=new Z,Ss=new Z,lo=new Z,co=new Z,zd=new Z,ru=new Z,ou=new Z,au=new Z,lu=new en,cu=new en,hu=new en,Ta=class i{constructor(e=new Z,t=new Z,n=new Z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),zi.subVectors(e,t),s.cross(zi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){zi.subVectors(s,t),Ms.subVectors(n,t),su.subVectors(e,t);let o=zi.dot(zi),a=zi.dot(Ms),l=zi.dot(su),h=Ms.dot(Ms),f=Ms.dot(su),u=o*h-a*a;if(u===0)return r.set(0,0,0),null;let p=1/u,m=(h*l-a*f)*p,g=(o*f-a*l)*p;return r.set(1-m-g,g,m)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ss)===null?!1:Ss.x>=0&&Ss.y>=0&&Ss.x+Ss.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Ss)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ss.x),l.addScaledVector(o,Ss.y),l.addScaledVector(a,Ss.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return lu.setScalar(0),cu.setScalar(0),hu.setScalar(0),lu.fromBufferAttribute(e,t),cu.fromBufferAttribute(e,n),hu.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(lu,r.x),o.addScaledVector(cu,r.y),o.addScaledVector(hu,r.z),o}static isFrontFacing(e,t,n,s){return zi.subVectors(n,t),Ms.subVectors(e,t),zi.cross(Ms).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return zi.subVectors(this.c,this.b),Ms.subVectors(this.a,this.b),zi.cross(Ms).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;lo.subVectors(s,n),co.subVectors(r,n),ru.subVectors(e,n);let l=lo.dot(ru),h=co.dot(ru);if(l<=0&&h<=0)return t.copy(n);ou.subVectors(e,s);let f=lo.dot(ou),u=co.dot(ou);if(f>=0&&u<=f)return t.copy(s);let p=l*u-f*h;if(p<=0&&l>=0&&f<=0&&l-f>0)return o=l/(l-f),t.copy(n).addScaledVector(lo,o);au.subVectors(e,r);let m=lo.dot(au),g=co.dot(au);if(g>=0&&m<=g)return t.copy(r);let w=m*h-l*g;if(w<=0&&h>=0&&g<=0)return a=h/(h-g),t.copy(n).addScaledVector(co,a);let v=f*g-m*u;if(v<=0&&u-f>=0&&m-g>=0)return zd.subVectors(r,s),a=(u-f)/(u-f+(m-g)),t.copy(s).addScaledVector(zd,a);let _=1/(v+w+p);return o=w*_,a=p*_,t.copy(n).addScaledVector(lo,o).addScaledVector(co,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ci=class{constructor(e=new Z(1/0,1/0,1/0),t=new Z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ki.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ki.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ki.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ki):ki.fromBufferAttribute(r,o),ki.applyMatrix4(e.matrixWorld),this.expandByPoint(ki);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Il.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Il.copy(n.boundingBox)),Il.applyMatrix4(e.matrixWorld),this.union(Il)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,ki),ki.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ha),Pl.subVectors(this.max,ha),ho.subVectors(e.a,ha),uo.subVectors(e.b,ha),fo.subVectors(e.c,ha),!uu(bg,ho,uo,fo,Pl)))return!1;Gs.subVectors(uo,ho),Vs.subVectors(fo,uo),wr.subVectors(ho,fo);let t=[0,-Gs.z,Gs.y,0,-Vs.z,Vs.y,0,-wr.z,wr.y,Gs.z,0,-Gs.x,Vs.z,0,-Vs.x,wr.z,0,-wr.x,-Gs.y,Gs.x,0,-Vs.y,Vs.x,0,-wr.y,wr.x,0];return uu(t,ho,uo,fo,Pl)?(Ll.crossVectors(Gs,Vs),t=[Ll.x,Ll.y,Ll.z],uu(t,ho,uo,fo,Pl)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ki).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ki).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(bs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),bs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),bs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),bs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),bs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),bs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),bs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),bs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(bs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},bs=[new Z,new Z,new Z,new Z,new Z,new Z,new Z,new Z],ki=new Z,Il=new Ci,ho=new Z,uo=new Z,fo=new Z,Gs=new Z,Vs=new Z,wr=new Z,ha=new Z,Pl=new Z,Ll=new Z,Er=new Z,bg=[1,0,0,0,1,0,0,0,1];function uu(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Er.fromArray(i,r);let a=s.x*Math.abs(Er.x)+s.y*Math.abs(Er.y)+s.z*Math.abs(Er.z),l=e.dot(Er),h=t.dot(Er),f=n.dot(Er);if(Math.max(-Math.max(l,h,f),Math.min(l,h,f))>a)return!1}return!0}var An=new Z,Dl=new Se,wg=0,Rn=class extends ns{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:wg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=B0,this.updateRanges=[],this.gpuType=ii,this.version=0,this._normalizationScale=e!==void 0?lf(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Dl.fromBufferAttribute(this,t),Dl.applyMatrix3(e),this.setXY(t,Dl.x,Dl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)An.fromBufferAttribute(this,t),An.applyMatrix3(e),this.setXYZ(t,An.x,An.y,An.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)An.fromBufferAttribute(this,t),An.applyMatrix4(e),this.setXYZ(t,An.x,An.y,An.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)An.fromBufferAttribute(this,t),An.applyNormalMatrix(e),this.setXYZ(t,An.x,An.y,An.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)An.fromBufferAttribute(this,t),An.transformDirection(e),this.setXYZ(t,An.x,An.y,An.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):X0(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):q0(e,this.array)}};var Co=class extends Rn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Io=class extends Rn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Gt=class extends Rn{constructor(e,t,n){super(new Float32Array(e),t,n)}},Eg=new Ci,ua=new Z,fu=new Z,Xs=class{constructor(e=new Z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Eg.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ua.subVectors(e,this.center);let t=ua.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ua,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(fu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ua.copy(e.center).add(fu)),this.expandByPoint(ua.copy(e.center).sub(fu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Tg=0,Ti=new qt,du=new kn,po=new Z,pi=new Ci,fa=new Ci,ji=new Z,Nl=new Z,Ul=new Z,Sn=class i extends ns{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Tg++}),this.uuid=Or(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Jm(e)?Io:Co)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Rt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ti.makeRotationFromQuaternion(e),this.applyMatrix4(Ti),this}rotateX(e){return Ti.makeRotationX(e),this.applyMatrix4(Ti),this}rotateY(e){return Ti.makeRotationY(e),this.applyMatrix4(Ti),this}rotateZ(e){return Ti.makeRotationZ(e),this.applyMatrix4(Ti),this}translate(e,t,n){return Ti.makeTranslation(e,t,n),this.applyMatrix4(Ti),this}scale(e,t,n){return Ti.makeScale(e,t,n),this.applyMatrix4(Ti),this}lookAt(e){return du.lookAt(e),du.updateMatrix(),this.applyMatrix4(du.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(po).negate(),this.translate(po.x,po.y,po.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Gt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&_t("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ci);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){yt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Z(-1/0,-1/0,-1/0),new Z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];pi.setFromBufferAttribute(r),this.morphTargetsRelative?(Nl.addVectors(this.boundingBox.min,pi.min),Ul.addVectors(this.boundingBox.max,pi.max),this.boundingBox.expandByPoint(Nl),this.boundingBox.expandByPoint(Ul)):(this.boundingBox.expandByPoint(pi.min),this.boundingBox.expandByPoint(pi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&yt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){yt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Z,1/0);return}if(e){let n=this.boundingSphere.center;if(pi.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];fa.setFromBufferAttribute(a),this.morphTargetsRelative?(Nl.addVectors(pi.min,fa.min),Ul.addVectors(pi.max,fa.max),pi.expandByPoint(Nl),pi.expandByPoint(Ul)):(pi.expandByPoint(fa.min),pi.expandByPoint(fa.max))}pi.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)ji.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(ji));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let h=0,f=a.count;h<f;h++)ji.fromBufferAttribute(a,h),l&&(po.fromBufferAttribute(e,h),ji.add(po)),s=Math.max(s,n.distanceToSquared(ji))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&yt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){yt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Rn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],h=new Uint8Array(n.count);for(let H=0;H<n.count;H++)a[H]=new Z,l[H]=new Z;let f=new Z,u=new Z,p=new Z,m=new Se,g=new Se,w=new Se,v=new Z,_=new Z;function b(H,U,G){h[H]=h[U]=h[G]=1,f.fromBufferAttribute(n,H),u.fromBufferAttribute(n,U),p.fromBufferAttribute(n,G),m.fromBufferAttribute(r,H),g.fromBufferAttribute(r,U),w.fromBufferAttribute(r,G),u.sub(f),p.sub(f),g.sub(m),w.sub(m);let z=1/(g.x*w.y-w.x*g.y);isFinite(z)&&(v.copy(u).multiplyScalar(w.y).addScaledVector(p,-g.y).multiplyScalar(z),_.copy(p).multiplyScalar(g.x).addScaledVector(u,-w.x).multiplyScalar(z),a[H].add(v),a[U].add(v),a[G].add(v),l[H].add(_),l[U].add(_),l[G].add(_))}let P=this.groups;P.length===0&&(P=[{start:0,count:e.count}]);for(let H=0,U=P.length;H<U;++H){let G=P[H],z=G.start,N=G.count;for(let V=z,q=Math.min(e.count,z+N);V<q;V+=3)b(e.getX(V+0),e.getX(V+1),e.getX(V+2))}let C=new Z,R=new Z,T=new Z,d=new Z;function S(H){T.fromBufferAttribute(s,H),d.copy(T);let U=a[H];C.copy(U),C.sub(T.multiplyScalar(T.dot(U))).normalize(),C.lengthSq()===0&&(Math.abs(d.x)<.9?C.set(1,0,0):C.set(0,1,0),C.crossVectors(d,C).normalize()),R.crossVectors(d,U);let z=R.dot(l[H])<0?-1:1;o.setXYZW(H,C.x,C.y,C.z,z)}for(let H=0,U=n.count;H<U;++H)h[H]&&S(H);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Rn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let p=0,m=n.count;p<m;p++)n.setXYZ(p,0,0,0);let s=new Z,r=new Z,o=new Z,a=new Z,l=new Z,h=new Z,f=new Z,u=new Z;if(e)for(let p=0,m=e.count;p<m;p+=3){let g=e.getX(p+0),w=e.getX(p+1),v=e.getX(p+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,w),o.fromBufferAttribute(t,v),f.subVectors(o,r),u.subVectors(s,r),f.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,w),h.fromBufferAttribute(n,v),a.add(f),l.add(f),h.add(f),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(w,l.x,l.y,l.z),n.setXYZ(v,h.x,h.y,h.z)}else for(let p=0,m=t.count;p<m;p+=3)s.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),o.fromBufferAttribute(t,p+2),f.subVectors(o,r),u.subVectors(s,r),f.cross(u),n.setXYZ(p+0,f.x,f.y,f.z),n.setXYZ(p+1,f.x,f.y,f.z),n.setXYZ(p+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ji.fromBufferAttribute(e,t),ji.normalize(),e.setXYZ(t,ji.x,ji.y,ji.z)}toNonIndexed(){function e(a,l){let h=a.array,f=a.itemSize,u=a.normalized,p=new h.constructor(l.length*f),m=0,g=0;for(let w=0,v=l.length;w<v;w++){a.isInterleavedBufferAttribute?m=l[w]*a.data.stride+a.offset:m=l[w]*f;for(let _=0;_<f;_++)p[g++]=h[m++]}return new Rn(p,f,u)}if(this.index===null)return _t("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],h=e(l,n);t.setAttribute(a,h)}let r=this.morphAttributes;for(let a in r){let l=[],h=r[a];for(let f=0,u=h.length;f<u;f++){let p=h[f],m=e(p,n);l.push(m)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let h=o[a];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(e[h]=l[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let h=n[l];e.data.attributes[l]=h.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],f=[];for(let u=0,p=h.length;u<p;u++){let m=h[u];f.push(m.toJSON(e.data))}f.length>0&&(s[l]=f,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let h in s){let f=s[h];this.setAttribute(h,f.clone(t))}let r=e.morphAttributes;for(let h in r){let f=[],u=r[h];for(let p=0,m=u.length;p<m;p++)f.push(u[p].clone(t));this.morphAttributes[h]=f}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let h=0,f=o.length;h<f;h++){let u=o[h];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var pu=new Z,Ag=new Z,Rg=new Rt,Bi=class{constructor(e=new Z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=pu.subVectors(n,t).cross(Ag.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(pu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Rg.getNormalMatrix(e),s=this.coplanarPoint(pu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Cg=0,qs=class extends ns{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Cg++}),this.uuid=Or(),this.name="",this.type="Material",this.blending=ko,this.side=ai,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zu,this.blendDst=ku,this.blendEquation=Nr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new at(0,0,0),this.blendAlpha=0,this.depthFunc=vo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=N0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ic,this.stencilZFail=ic,this.stencilZPass=ic,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){_t(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){_t(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new at().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Bi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Se().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Se().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ws=new Z,mu=new Z,Fl=new Z,Ol=new Z,Aa=class{constructor(e=new Z,t=new Z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ws)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ws.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ws.copy(this.origin).addScaledVector(this.direction,t),ws.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){mu.copy(e).add(t).multiplyScalar(.5),Fl.copy(t).sub(e).normalize(),Ol.copy(this.origin).sub(mu);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Fl),a=Ol.dot(this.direction),l=-Ol.dot(Fl),h=Ol.lengthSq(),f=Math.abs(1-o*o),u,p,m,g;if(f>0)if(u=o*l-a,p=o*a-l,g=r*f,u>=0)if(p>=-g)if(p<=g){let w=1/f;u*=w,p*=w,m=u*(u+o*p+2*a)+p*(o*u+p+2*l)+h}else p=r,u=Math.max(0,-(o*p+a)),m=-u*u+p*(p+2*l)+h;else p=-r,u=Math.max(0,-(o*p+a)),m=-u*u+p*(p+2*l)+h;else p<=-g?(u=Math.max(0,-(-o*r+a)),p=u>0?-r:Math.min(Math.max(-r,-l),r),m=-u*u+p*(p+2*l)+h):p<=g?(u=0,p=Math.min(Math.max(-r,-l),r),m=p*(p+2*l)+h):(u=Math.max(0,-(o*r+a)),p=u>0?r:Math.min(Math.max(-r,-l),r),m=-u*u+p*(p+2*l)+h);else p=o>0?-r:r,u=Math.max(0,-(o*p+a)),m=-u*u+p*(p+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(mu).addScaledVector(Fl,p),m}intersectSphere(e,t){if(e.radius<0)return null;ws.subVectors(e.center,this.origin);let n=ws.dot(this.direction),s=ws.dot(ws)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,h=1/this.direction.x,f=1/this.direction.y,u=1/this.direction.z,p=this.origin;return h>=0?(n=(e.min.x-p.x)*h,s=(e.max.x-p.x)*h):(n=(e.max.x-p.x)*h,s=(e.min.x-p.x)*h),f>=0?(r=(e.min.y-p.y)*f,o=(e.max.y-p.y)*f):(r=(e.max.y-p.y)*f,o=(e.min.y-p.y)*f),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-p.z)*u,l=(e.max.z-p.z)*u):(a=(e.max.z-p.z)*u,l=(e.min.z-p.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ws)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,h=a.y,f=a.z,u=e.x-o.x,p=e.y-o.y,m=e.z-o.z,g=t.x-o.x,w=t.y-o.y,v=t.z-o.z,_=n.x-o.x,b=n.y-o.y,P=n.z-o.z,C=Math.abs(l),R=Math.abs(h),T=Math.abs(f),d,S,H,U,G,z,N,V,q,$,X,ee;if(C>=R&&C>=T?(H=l,z=u,q=g,ee=_,l>=0?(d=h,S=f,U=p,G=m,N=w,V=v,$=b,X=P):(d=f,S=h,U=m,G=p,N=v,V=w,$=P,X=b)):R>=T?(H=h,z=p,q=w,ee=b,h>=0?(d=f,S=l,U=m,G=u,N=v,V=g,$=P,X=_):(d=l,S=f,U=u,G=m,N=g,V=v,$=_,X=P)):(H=f,z=m,q=v,ee=P,f>=0?(d=l,S=h,U=u,G=p,N=g,V=w,$=_,X=b):(d=h,S=l,U=p,G=u,N=w,V=g,$=b,X=_)),H===0)return null;let j=d/H,Q=S/H,we=1/H,ke=U-j*z,ue=G-Q*z,E=N-j*q,x=V-Q*q,oe=$-j*ee,lt=X-Q*ee,Ce=oe*x-lt*E,st=ke*lt-ue*oe,Bt=E*ue-x*ke;if(s){if(Ce<0||st<0||Bt<0)return null}else if((Ce<0||st<0||Bt<0)&&(Ce>0||st>0||Bt>0))return null;let ft=Ce+st+Bt;if(ft===0)return null;let St=we*(Ce*z+st*q+Bt*ee);return(ft>0?St<0:St>0)?null:this.at(St/ft,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},gn=class extends qs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new at(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ts,this.combine=Bu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},kd=new qt,Tr=new Aa,zl=new Xs,Bd=new Z,kl=new Z,Bl=new Z,Hl=new Z,Hd=new Z,Gd=new Z,Vd=new Z,Gl=new Se,Vl=new Se,Wl=new Se,gu=new en,Xl=new en,Wd=new Z,ql=new Z,It=class extends kn{constructor(e=new Sn,t=new gn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){Xl.setScalar(0);for(let h=0,f=o.length;h<f;h++){let u=l[h];u!==0&&(gu.fromBufferAttribute(o[h],t),a?Xl.addScaledVector(gu,u):Xl.addScaledVector(gu.sub(n),u))}n.add(Xl)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),zl.copy(n.boundingSphere),zl.applyMatrix4(r),Tr.copy(e.ray).recast(e.near),!(zl.containsPoint(Tr.origin)===!1&&(Tr.intersectSphere(zl,Bd)===null||Tr.origin.distanceToSquared(Bd)>(e.far-e.near)**2))&&(kd.copy(r).invert(),Tr.copy(e.ray).applyMatrix4(kd),!(n.boundingBox!==null&&Tr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Tr)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,h=r.attributes.uv,f=r.attributes.uv1,u=r.attributes.normal,p=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,w=p.length;g<w;g++){let v=p[g],_=o[v.materialIndex],b=Math.max(v.start,m.start),P=Math.min(a.count,Math.min(v.start+v.count,m.start+m.count));for(let C=b,R=P;C<R;C+=3){let T=a.getX(C),d=a.getX(C+1),S=a.getX(C+2);s=Yl(this,_,e,n,h,f,u,T,d,S),s&&(s.faceIndex=Math.floor(C/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{let g=Math.max(0,m.start),w=Math.min(a.count,m.start+m.count);for(let v=g,_=w;v<_;v+=3){let b=a.getX(v),P=a.getX(v+1),C=a.getX(v+2);s=Yl(this,o,e,n,h,f,u,b,P,C),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,w=p.length;g<w;g++){let v=p[g],_=o[v.materialIndex],b=Math.max(v.start,m.start),P=Math.min(l.count,Math.min(v.start+v.count,m.start+m.count));for(let C=b,R=P;C<R;C+=3){let T=C,d=C+1,S=C+2;s=Yl(this,_,e,n,h,f,u,T,d,S),s&&(s.faceIndex=Math.floor(C/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{let g=Math.max(0,m.start),w=Math.min(l.count,m.start+m.count);for(let v=g,_=w;v<_;v+=3){let b=v,P=v+1,C=v+2;s=Yl(this,o,e,n,h,f,u,b,P,C),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}}};function Ig(i,e,t,n,s,r,o,a){let l;if(e.side===Hn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===ai,a),l===null)return null;ql.copy(a),ql.applyMatrix4(i.matrixWorld);let h=t.ray.origin.distanceTo(ql);return h<t.near||h>t.far?null:{distance:h,point:ql.clone(),object:i}}function Yl(i,e,t,n,s,r,o,a,l,h){i.getVertexAttribute("position",a,kl),i.getVertexAttribute("position",l,Bl),i.getVertexAttribute("position",h,Hl);let f=Ig(i,e,t,n,kl,Bl,Hl,Wd);if(f){let u=new Z;Ta.getBarycoord(Wd,kl,Bl,Hl,u),s&&(i.getVertexAttribute("uv",a,Gl),i.getVertexAttribute("uv",l,Vl),i.getVertexAttribute("uv",h,Wl),f.uv=new Se().addScaledVector(Gl,u.x).addScaledVector(Vl,u.y).addScaledVector(Wl,u.z)),r&&(i.getVertexAttribute("uv1",a,Gl),i.getVertexAttribute("uv1",l,Vl),i.getVertexAttribute("uv1",h,Wl),f.uv1=new Se().addScaledVector(Gl,u.x).addScaledVector(Vl,u.y).addScaledVector(Wl,u.z)),o&&(i.getVertexAttribute("normal",a,Hd),i.getVertexAttribute("normal",l,Gd),i.getVertexAttribute("normal",h,Vd),f.normal=new Z().addScaledVector(Hd,u.x).addScaledVector(Gd,u.y).addScaledVector(Vd,u.z),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let p={a,b:l,c:h,normal:new Z,materialIndex:0};Ta.getNormal(kl,Bl,Hl,p.normal),f.face=p,f.barycoord=u}return f}var Ra=class extends ti{constructor(e=null,t=1,n=1,s,r,o,a,l,h=mn,f=mn,u,p){super(null,o,a,l,h,f,s,r,u,p),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ys=class extends Rn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},mo=new qt,Xd=new qt,Zl=[],qd=new Ci,Pg=new qt,da=new It,pa=new Xs,As=class extends It{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ys(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Pg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ci),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,mo),qd.copy(e.boundingBox).applyMatrix4(mo),this.boundingBox.union(qd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Xs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,mo),pa.copy(e.boundingSphere).applyMatrix4(mo),this.boundingSphere.union(pa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(da.geometry=this.geometry,da.material=this.material,da.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),pa.copy(this.boundingSphere),pa.applyMatrix4(n),e.ray.intersectsSphere(pa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,mo),Xd.multiplyMatrices(n,mo),da.matrixWorld=Xd,da.raycast(e,Zl);for(let o=0,a=Zl.length;o<a;o++){let l=Zl[o];l.instanceId=r,l.object=this,t.push(l)}Zl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ys(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ra(new Float32Array(s*this.count),s,this.count,Wc,ii));let r=this.morphTexture.source.data.data,o=0;for(let h=0;h<n.length;h++)o+=n[h];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ar=new Xs,Lg=new Se(.5,.5),Jl=new Z,Zs=class{constructor(e=new Bi,t=new Bi,n=new Bi,s=new Bi,r=new Bi,o=new Bi){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ai,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],h=r[3],f=r[4],u=r[5],p=r[6],m=r[7],g=r[8],w=r[9],v=r[10],_=r[11],b=r[12],P=r[13],C=r[14],R=r[15];if(s[0].setComponents(h-o,m-f,_-g,R-b).normalize(),s[1].setComponents(h+o,m+f,_+g,R+b).normalize(),s[2].setComponents(h+a,m+u,_+w,R+P).normalize(),s[3].setComponents(h-a,m-u,_-w,R-P).normalize(),n)s[4].setComponents(l,p,v,C).normalize(),s[5].setComponents(h-l,m-p,_-v,R-C).normalize();else if(s[4].setComponents(h-l,m-p,_-v,R-C).normalize(),t===Ai)s[5].setComponents(h+l,m+p,_+v,R+C).normalize();else if(t===So)s[5].setComponents(l,p,v,C).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ar.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ar.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ar)}intersectsSprite(e){Ar.center.set(0,0,0);let t=Lg.distanceTo(e.center);return Ar.radius=.7071067811865476+t,Ar.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ar)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Jl.x=s.normal.x>0?e.max.x:e.min.x,Jl.y=s.normal.y>0?e.max.y:e.min.y,Jl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Jl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Yd=new qt,gc=class i{constructor(){this.coordinateSystem=Ai,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Yd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Zs),n[s].setFromProjectionMatrix(Yd,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Zs),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Ca=class extends ti{constructor(e=[],t=Rs,n,s,r,o,a,l,h,f){super(e,t,n,s,r,o,a,l,h,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Js=class extends ti{constructor(e,t,n,s,r,o,a,l,h){super(e,t,n,s,r,o,a,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Hi=class extends ti{constructor(e,t,n=Vi,s,r,o,a=mn,l=mn,h,f=ts,u=1){if(f!==ts&&f!==ss)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:e,height:t,depth:u};super(p,s,r,o,a,l,f,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Eo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ia=class extends Hi{constructor(e,t=Vi,n=Rs,s,r,o=mn,a=mn,l,h=ts){let f={width:e,height:e,depth:1},u=[f,f,f,f,f,f];super(e,e,t,n,s,r,o,a,l,h),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Pa=class extends ti{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},oi=class i extends Sn{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],h=[],f=[],u=[],p=0,m=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Gt(h,3)),this.setAttribute("normal",new Gt(f,3)),this.setAttribute("uv",new Gt(u,2));function g(w,v,_,b,P,C,R,T,d,S,H){let U=C/d,G=R/S,z=C/2,N=R/2,V=T/2,q=d+1,$=S+1,X=0,ee=0,j=new Z;for(let Q=0;Q<$;Q++){let we=Q*G-N;for(let ke=0;ke<q;ke++){let ue=ke*U-z;j[w]=ue*b,j[v]=we*P,j[_]=V,h.push(j.x,j.y,j.z),j[w]=0,j[v]=0,j[_]=T>0?1:-1,f.push(j.x,j.y,j.z),u.push(ke/d),u.push(1-Q/S),X+=1}}for(let Q=0;Q<S;Q++)for(let we=0;we<d;we++){let ke=p+we+q*Q,ue=p+we+q*(Q+1),E=p+(we+1)+q*(Q+1),x=p+(we+1)+q*Q;l.push(ke,ue,x),l.push(ue,E,x),ee+=6}a.addGroup(m,ee,H),m+=ee,p+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Po=class i extends Sn{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],h=[],f=t/2,u=Math.PI/2*e,p=t,m=2*u+p,g=n*2+r,w=s+1,v=new Z,_=new Z;for(let b=0;b<=g;b++){let P=0,C=0,R=0,T=0;if(b<=n){let H=b/n,U=H*Math.PI/2;C=-f-e*Math.cos(U),R=e*Math.sin(U),T=-e*Math.cos(U),P=H*u}else if(b<=n+r){let H=(b-n)/r;C=-f+H*t,R=e,T=0,P=u+H*p}else{let H=(b-n-r)/n,U=H*Math.PI/2;C=f+e*Math.sin(U),R=e*Math.cos(U),T=e*Math.sin(U),P=u+p+H*u}let d=Math.max(0,Math.min(1,P/m)),S=0;b===0?S=-.5/s:b===g&&(S=.5/s);for(let H=0;H<=s;H++){let U=H/s,G=U*Math.PI*2,z=Math.sin(G),N=Math.cos(G);_.x=-R*N,_.y=C,_.z=R*z,a.push(_.x,_.y,_.z),v.set(-R*N,T,R*z),v.normalize(),l.push(v.x,v.y,v.z),h.push(U+S,d)}if(b>0){let H=(b-1)*w;for(let U=0;U<s;U++){let G=H+U,z=H+U+1,N=b*w+U,V=b*w+U+1;o.push(G,z,N),o.push(z,V,N)}}}this.setIndex(o),this.setAttribute("position",new Gt(a,3)),this.setAttribute("normal",new Gt(l,3)),this.setAttribute("uv",new Gt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Lo=class i extends Sn{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],h=new Z,f=new Se;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,p=3;u<=t;u++,p+=3){let m=n+u/t*s;h.x=e*Math.cos(m),h.y=e*Math.sin(m),o.push(h.x,h.y,h.z),a.push(0,0,1),f.x=(o[p]/e+1)/2,f.y=(o[p+1]/e+1)/2,l.push(f.x,f.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Gt(o,3)),this.setAttribute("normal",new Gt(a,3)),this.setAttribute("uv",new Gt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ct=class i extends Sn{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let h=this;s=Math.floor(s),r=Math.floor(r);let f=[],u=[],p=[],m=[],g=0,w=[],v=n/2,_=0;b(),o===!1&&(e>0&&P(!0),t>0&&P(!1)),this.setIndex(f),this.setAttribute("position",new Gt(u,3)),this.setAttribute("normal",new Gt(p,3)),this.setAttribute("uv",new Gt(m,2));function b(){let C=new Z,R=new Z,T=0,d=(t-e)/n;for(let S=0;S<=r;S++){let H=[],U=S/r,G=U*(t-e)+e;for(let z=0;z<=s;z++){let N=z/s,V=N*l+a,q=Math.sin(V),$=Math.cos(V);R.x=G*q,R.y=-U*n+v,R.z=G*$,u.push(R.x,R.y,R.z),C.set(q,d,$).normalize(),p.push(C.x,C.y,C.z),m.push(N,1-U),H.push(g++)}w.push(H)}for(let S=0;S<s;S++)for(let H=0;H<r;H++){let U=w[H][S],G=w[H+1][S],z=w[H+1][S+1],N=w[H][S+1];(e>0||H!==0)&&(f.push(U,G,N),T+=3),(t>0||H!==r-1)&&(f.push(G,z,N),T+=3)}h.addGroup(_,T,0),_+=T}function P(C){let R=g,T=new Se,d=new Z,S=0,H=C===!0?e:t,U=C===!0?1:-1;for(let z=1;z<=s;z++)u.push(0,v*U,0),p.push(0,U,0),m.push(.5,.5),g++;let G=g;for(let z=0;z<=s;z++){let V=z/s*l+a,q=Math.cos(V),$=Math.sin(V);d.x=H*$,d.y=v*U,d.z=H*q,u.push(d.x,d.y,d.z),p.push(0,U,0),T.x=q*.5+.5,T.y=$*.5*U+.5,m.push(T.x,T.y),g++}for(let z=0;z<s;z++){let N=R+z,V=G+z;C===!0?f.push(V,V+1,N):f.push(V+1,V,N),S+=3}h.addGroup(_,S,C===!0?1:2),_+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},$s=class i extends ct{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},xc=class i extends Sn{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),h(n),f(),this.setAttribute("position",new Gt(r,3)),this.setAttribute("normal",new Gt(r.slice(),3)),this.setAttribute("uv",new Gt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(b){let P=new Z,C=new Z,R=new Z;for(let T=0;T<t.length;T+=3)m(t[T+0],P),m(t[T+1],C),m(t[T+2],R),l(P,C,R,b)}function l(b,P,C,R){let T=R+1,d=[];for(let S=0;S<=T;S++){d[S]=[];let H=b.clone().lerp(C,S/T),U=P.clone().lerp(C,S/T),G=T-S;for(let z=0;z<=G;z++)z===0&&S===T?d[S][z]=H:d[S][z]=H.clone().lerp(U,z/G)}for(let S=0;S<T;S++)for(let H=0;H<2*(T-S)-1;H++){let U=Math.floor(H/2);H%2===0?(p(d[S][U+1]),p(d[S+1][U]),p(d[S][U])):(p(d[S][U+1]),p(d[S+1][U+1]),p(d[S+1][U]))}}function h(b){let P=new Z;for(let C=0;C<r.length;C+=3)P.x=r[C+0],P.y=r[C+1],P.z=r[C+2],P.normalize().multiplyScalar(b),r[C+0]=P.x,r[C+1]=P.y,r[C+2]=P.z}function f(){let b=new Z;for(let P=0;P<r.length;P+=3){b.x=r[P+0],b.y=r[P+1],b.z=r[P+2];let C=v(b)/2/Math.PI+.5,R=_(b)/Math.PI+.5;o.push(C,1-R)}g(),u()}function u(){for(let b=0;b<o.length;b+=6){let P=o[b+0],C=o[b+2],R=o[b+4],T=Math.max(P,C,R),d=Math.min(P,C,R);T>.9&&d<.1&&(P<.2&&(o[b+0]+=1),C<.2&&(o[b+2]+=1),R<.2&&(o[b+4]+=1))}}function p(b){r.push(b.x,b.y,b.z)}function m(b,P){let C=b*3;P.x=e[C+0],P.y=e[C+1],P.z=e[C+2]}function g(){let b=new Z,P=new Z,C=new Z,R=new Z,T=new Se,d=new Se,S=new Se;for(let H=0,U=0;H<r.length;H+=9,U+=6){b.set(r[H+0],r[H+1],r[H+2]),P.set(r[H+3],r[H+4],r[H+5]),C.set(r[H+6],r[H+7],r[H+8]),T.set(o[U+0],o[U+1]),d.set(o[U+2],o[U+3]),S.set(o[U+4],o[U+5]),R.copy(b).add(P).add(C).divideScalar(3);let G=v(R);w(T,U+0,b,G),w(d,U+2,P,G),w(S,U+4,C,G)}}function w(b,P,C,R){R<0&&b.x===1&&(o[P]=b.x-1),C.x===0&&C.z===0&&(o[P]=R/2/Math.PI+.5)}function v(b){return Math.atan2(b.z,-b.x)}function _(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var mi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){_t("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,h;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),h=n[s]-o,h<0)a=s+1;else if(h>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let f=n[s],p=n[s+1]-f,m=(o-f)/p;return(s+m)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new Se:new Z);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new Z,s=[],r=[],o=[],a=new Z,l=new qt;for(let m=0;m<=e;m++){let g=m/e;s[m]=this.getTangentAt(g,new Z)}r[0]=new Z,o[0]=new Z;let h=Number.MAX_VALUE,f=Math.abs(s[0].x),u=Math.abs(s[0].y),p=Math.abs(s[0].z);f<=h&&(h=f,n.set(1,0,0)),u<=h&&(h=u,n.set(0,1,0)),p<=h&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let m=1;m<=e;m++){if(r[m]=r[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(s[m-1],s[m]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Ut(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(l.makeRotationAxis(a,g))}o[m].crossVectors(s[m],r[m])}if(t===!0){let m=Math.acos(Ut(r[0].dot(r[e]),-1,1));m/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(m=-m);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],m*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Do=class extends mi{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Se){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),h=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let f=Math.cos(this.aRotation),u=Math.sin(this.aRotation),p=l-this.aX,m=h-this.aY;l=p*f-m*u+this.aX,h=p*u+m*f+this.aY}return n.set(l,h)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},yc=class extends Do{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function cf(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,h){s(o,a,h*(a-r),h*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,h,f,u){let p=(o-r)/h-(a-r)/(h+f)+(a-o)/f,m=(a-o)/f-(l-o)/(f+u)+(l-a)/u;p*=f,m*=f,s(o,a,p,m)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Zd=new Z,Jd=new Z,xu=new cf,yu=new cf,_u=new cf,_c=class extends mi{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new Z){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let h,f;this.closed||a>0?h=s[(a-1)%r]:(Jd.subVectors(s[0],s[1]).add(s[0]),h=Jd);let u=s[a%r],p=s[(a+1)%r];if(this.closed||a+2<r?f=s[(a+2)%r]:(Zd.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=Zd),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,g=Math.pow(h.distanceToSquared(u),m),w=Math.pow(u.distanceToSquared(p),m),v=Math.pow(p.distanceToSquared(f),m);w<1e-4&&(w=1),g<1e-4&&(g=w),v<1e-4&&(v=w),xu.initNonuniformCatmullRom(h.x,u.x,p.x,f.x,g,w,v),yu.initNonuniformCatmullRom(h.y,u.y,p.y,f.y,g,w,v),_u.initNonuniformCatmullRom(h.z,u.z,p.z,f.z,g,w,v)}else this.curveType==="catmullrom"&&(xu.initCatmullRom(h.x,u.x,p.x,f.x,this.tension),yu.initCatmullRom(h.y,u.y,p.y,f.y,this.tension),_u.initCatmullRom(h.z,u.z,p.z,f.z,this.tension));return n.set(xu.calc(l),yu.calc(l),_u.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Z().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function $d(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function Dg(i,e){let t=1-i;return t*t*e}function Ng(i,e){return 2*(1-i)*i*e}function Ug(i,e){return i*i*e}function ya(i,e,t,n){return Dg(i,e)+Ng(i,t)+Ug(i,n)}function Fg(i,e){let t=1-i;return t*t*t*e}function Og(i,e){let t=1-i;return 3*t*t*i*e}function zg(i,e){return 3*(1-i)*i*i*e}function kg(i,e){return i*i*i*e}function _a(i,e,t,n,s){return Fg(i,e)+Og(i,t)+zg(i,n)+kg(i,s)}var La=class extends mi{constructor(e=new Se,t=new Se,n=new Se,s=new Se){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Se){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(_a(e,s.x,r.x,o.x,a.x),_a(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},vc=class extends mi{constructor(e=new Z,t=new Z,n=new Z,s=new Z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Z){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(_a(e,s.x,r.x,o.x,a.x),_a(e,s.y,r.y,o.y,a.y),_a(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Da=class extends mi{constructor(e=new Se,t=new Se){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Se){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Mc=class extends mi{constructor(e=new Z,t=new Z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new Z){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Na=class extends mi{constructor(e=new Se,t=new Se,n=new Se){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Se){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(ya(e,s.x,r.x,o.x),ya(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sc=class extends mi{constructor(e=new Z,t=new Z,n=new Z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Z){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(ya(e,s.x,r.x,o.x),ya(e,s.y,r.y,o.y),ya(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ua=class extends mi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Se){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],h=s[o],f=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set($d(a,l.x,h.x,f.x,u.x),$d(a,l.y,h.y,f.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Se().fromArray(s))}return this}},Eu=Object.freeze({__proto__:null,ArcCurve:yc,CatmullRomCurve3:_c,CubicBezierCurve:La,CubicBezierCurve3:vc,EllipseCurve:Do,LineCurve:Da,LineCurve3:Mc,QuadraticBezierCurve:Na,QuadraticBezierCurve3:Sc,SplineCurve:Ua}),bc=class extends mi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Eu[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),h=l===0?0:1-o/l;return a.getPointAt(h,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let h=0;h<l.length;h++){let f=l[h];n&&n.equals(f)||(t.push(f),n=f)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Eu[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Fa=class extends bc{constructor(e){super(),this.type="Path",this.currentPoint=new Se,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Da(this.currentPoint.clone(),new Se(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Na(this.currentPoint.clone(),new Se(e,t),new Se(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new La(this.currentPoint.clone(),new Se(e,t),new Se(n,s),new Se(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ua(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let h=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(e+h,t+f,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let h=new Do(e,t,n,s,r,o,a,l);if(this.curves.length>0){let u=h.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(h);let f=h.getPoint(1);return this.currentPoint.copy(f),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ii=class extends Fa{constructor(e){super(e),this.uuid=Or(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Fa().fromJSON(s))}return this}};function Bg(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Z0(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,h;if(n&&(r=Xg(i,e,r,t)),i.length>80*t){a=i[0],l=i[1];let f=a,u=l;for(let p=t;p<s;p+=t){let m=i[p],g=i[p+1];m<a&&(a=m),g<l&&(l=g),m>f&&(f=m),g>u&&(u=g)}h=Math.max(f-a,u-l),h=h!==0?32767/h:0}return Oa(r,o,t,a,l,h,0),o}function Z0(i,e,t,n,s){let r;if(s===nx(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=jd(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=jd(o/n|0,i[o],i[o+1],r);return r&&No(r,r.next)&&(ka(r),r=r.next),r}function Cr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(No(t,t.next)||pn(t.prev,t,t.next)===0)){if(ka(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Oa(i,e,t,n,s,r,o){if(!i)return;!o&&r&&$g(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,h=i.next;if(r?Gg(i,n,s,r):Hg(i)){e.push(l.i,i.i,h.i),ka(i),i=h.next,a=h.next;continue}if(i=h,i===a){o?o===1?(i=Vg(Cr(i),e),Oa(i,e,t,n,s,r,2)):o===2&&Wg(i,e,t,n,s,r):Oa(Cr(i),e,t,n,s,r,1);break}}}function Hg(i){let e=i.prev,t=i,n=i.next;if(pn(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,h=n.y,f=Math.min(s,r,o),u=Math.min(a,l,h),p=Math.max(s,r,o),m=Math.max(a,l,h),g=n.next;for(;g!==e;){if(g.x>=f&&g.x<=p&&g.y>=u&&g.y<=m&&ma(s,a,r,l,o,h,g.x,g.y)&&pn(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Gg(i,e,t,n){let s=i.prev,r=i,o=i.next;if(pn(s,r,o)>=0)return!1;let a=s.x,l=r.x,h=o.x,f=s.y,u=r.y,p=o.y,m=Math.min(a,l,h),g=Math.min(f,u,p),w=Math.max(a,l,h),v=Math.max(f,u,p),_=Tu(m,g,e,t,n),b=Tu(w,v,e,t,n),P=i.prevZ,C=i.nextZ;for(;P&&P.z>=_&&C&&C.z<=b;){if(P.x>=m&&P.x<=w&&P.y>=g&&P.y<=v&&P!==s&&P!==o&&ma(a,f,l,u,h,p,P.x,P.y)&&pn(P.prev,P,P.next)>=0||(P=P.prevZ,C.x>=m&&C.x<=w&&C.y>=g&&C.y<=v&&C!==s&&C!==o&&ma(a,f,l,u,h,p,C.x,C.y)&&pn(C.prev,C,C.next)>=0))return!1;C=C.nextZ}for(;P&&P.z>=_;){if(P.x>=m&&P.x<=w&&P.y>=g&&P.y<=v&&P!==s&&P!==o&&ma(a,f,l,u,h,p,P.x,P.y)&&pn(P.prev,P,P.next)>=0)return!1;P=P.prevZ}for(;C&&C.z<=b;){if(C.x>=m&&C.x<=w&&C.y>=g&&C.y<=v&&C!==s&&C!==o&&ma(a,f,l,u,h,p,C.x,C.y)&&pn(C.prev,C,C.next)>=0)return!1;C=C.nextZ}return!0}function Vg(i,e){let t=i;do{let n=t.prev,s=t.next.next;!No(n,s)&&$0(n,t,t.next,s)&&za(n,s)&&za(s,n)&&(e.push(n.i,t.i,s.i),ka(t),ka(t.next),t=i=s),t=t.next}while(t!==i);return Cr(t)}function Wg(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Qg(o,a)){let l=j0(o,a);o=Cr(o,o.next),l=Cr(l,l.next),Oa(o,e,t,n,s,r,0),Oa(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Xg(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,h=Z0(i,a,l,n,!1);h===h.next&&(h.steiner=!0),s.push(Kg(h))}s.sort(qg);for(let r=0;r<s.length;r++)t=Yg(s[r],t);return t}function qg(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Yg(i,e){let t=Zg(i,e);if(!t)return e;let n=j0(t,i);return Cr(n,n.next),Cr(t,t.next)}function Zg(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(No(i,t))return t;do{if(No(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,h=o.y,f=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&J0(s<h?n:r,s,l,h,s<h?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);za(t,i)&&(u<f||u===f&&(t.x>o.x||t.x===o.x&&Jg(o,t)))&&(o=t,f=u)}t=t.next}while(t!==a);return o}function Jg(i,e){return pn(i.prev,i,e.prev)<0&&pn(e.next,i,i.next)<0}function $g(i,e,t,n){let s=i;do s.z===0&&(s.z=Tu(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,jg(s)}function jg(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let h=0;h<t&&(a++,o=o.nextZ,!!o);h++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Tu(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Kg(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function J0(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function ma(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&J0(i,e,t,n,s,r,o,a)}function Qg(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!ex(i,e)&&(za(i,e)&&za(e,i)&&tx(i,e)&&(pn(i.prev,i,e.prev)||pn(i,e.prev,e))||No(i,e)&&pn(i.prev,i,i.next)>0&&pn(e.prev,e,e.next)>0)}function pn(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function No(i,e){return i.x===e.x&&i.y===e.y}function $0(i,e,t,n){let s=jl(pn(i,e,t)),r=jl(pn(i,e,n)),o=jl(pn(t,n,i)),a=jl(pn(t,n,e));return!!(s!==r&&o!==a||s===0&&$l(i,t,e)||r===0&&$l(i,n,e)||o===0&&$l(t,i,n)||a===0&&$l(t,e,n))}function $l(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function jl(i){return i>0?1:i<0?-1:0}function ex(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&$0(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function za(i,e){return pn(i.prev,i,i.next)<0?pn(i,e,i.next)>=0&&pn(i,i.prev,e)>=0:pn(i,e,i.prev)<0||pn(i,i.next,e)<0}function tx(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function j0(i,e){let t=Au(i.i,i.x,i.y),n=Au(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function jd(i,e,t,n){let s=Au(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ka(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Au(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function nx(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Ru=class{static triangulate(e,t,n=2){return Bg(e,t,n)}},Rr=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Kd(e),Qd(n,e);let o=e.length;t.forEach(Kd);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Qd(n,t[l]);let a=Ru.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Kd(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Qd(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Gi=class i extends Sn{constructor(e=new Ii([new Se(.5,.5),new Se(-.5,.5),new Se(-.5,-.5),new Se(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let h=e[a];o(h)}this.setAttribute("position",new Gt(s,3)),this.setAttribute("uv",new Gt(r,2)),this.computeVertexNormals();function o(a){let l=[],h=t.curveSegments!==void 0?t.curveSegments:12,f=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,p=t.bevelEnabled!==void 0?t.bevelEnabled:!0,m=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:m-.1,w=t.bevelOffset!==void 0?t.bevelOffset:0,v=t.bevelSegments!==void 0?t.bevelSegments:3,_=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:ix,P,C=!1,R,T,d,S;if(_){P=_.getSpacedPoints(f),C=!0,p=!1;let pe=_.isCatmullRomCurve3?_.closed:!1;R=_.computeFrenetFrames(f,pe),T=new Z,d=new Z,S=new Z}p||(v=0,m=0,g=0,w=0);let H=a.extractPoints(h),U=H.shape,G=H.holes;!Rr.isClockWise(U)&&(U=U.reverse());for(let pe=0,Le=G.length;pe<Le;pe++){let Ee=G[pe];Rr.isClockWise(Ee)&&(G[pe]=Ee.reverse())}function N(pe){let Ee=10000000000000001e-36,Ze=pe[0];for(let Ue=1;Ue<=pe.length;Ue++){let Ve=Ue%pe.length,$e=pe[Ve],nt=$e.x-Ze.x,gt=$e.y-Ze.y,Pt=nt*nt+gt*gt,J=Math.max(Math.abs($e.x),Math.abs($e.y),Math.abs(Ze.x),Math.abs(Ze.y)),vn=Ee*J*J;if(Pt<=vn){pe.splice(Ve,1),Ue--;continue}Ze=$e}}N(U),G.forEach(N);let V=G.length,q=U;for(let pe=0;pe<V;pe++){let Le=G[pe];U=U.concat(Le)}function $(pe,Le,Ee){return Le||yt("ExtrudeGeometry: vec does not exist"),pe.clone().addScaledVector(Le,Ee)}let X=U.length;function ee(pe,Le,Ee){let Ze,Ue,Ve,$e=pe.x-Le.x,nt=pe.y-Le.y,gt=Ee.x-pe.x,Pt=Ee.y-pe.y,J=$e*$e+nt*nt,vn=$e*Pt-nt*gt;if(Math.abs(vn)>Number.EPSILON){let Nt=Math.sqrt(J),At=Math.sqrt(gt*gt+Pt*Pt),Ie=Le.x-nt/Nt,Vt=Le.y+$e/Nt,me=Ee.x-Pt/At,Be=Ee.y+gt/At,O=((me-Ie)*Pt-(Be-Vt)*gt)/($e*Pt-nt*gt);Ze=Ie+$e*O-pe.x,Ue=Vt+nt*O-pe.y;let A=Ze*Ze+Ue*Ue;if(A<=2)return new Se(Ze,Ue);Ve=Math.sqrt(A/2)}else{let Nt=!1;$e>Number.EPSILON?gt>Number.EPSILON&&(Nt=!0):$e<-Number.EPSILON?gt<-Number.EPSILON&&(Nt=!0):Math.sign(nt)===Math.sign(Pt)&&(Nt=!0),Nt?(Ze=-nt,Ue=$e,Ve=Math.sqrt(J)):(Ze=$e,Ue=nt,Ve=Math.sqrt(J/2))}return new Se(Ze/Ve,Ue/Ve)}let j=[];for(let pe=0,Le=q.length,Ee=Le-1,Ze=pe+1;pe<Le;pe++,Ee++,Ze++)Ee===Le&&(Ee=0),Ze===Le&&(Ze=0),j[pe]=ee(q[pe],q[Ee],q[Ze]);let Q=[],we,ke=j.concat();for(let pe=0,Le=V;pe<Le;pe++){let Ee=G[pe];we=[];for(let Ze=0,Ue=Ee.length,Ve=Ue-1,$e=Ze+1;Ze<Ue;Ze++,Ve++,$e++)Ve===Ue&&(Ve=0),$e===Ue&&($e=0),we[Ze]=ee(Ee[Ze],Ee[Ve],Ee[$e]);Q.push(we),ke=ke.concat(we)}let ue;if(v===0)ue=Rr.triangulateShape(q,G);else{let pe=[],Le=[];for(let Ee=0;Ee<v;Ee++){let Ze=Ee/v,Ue=m*Math.cos(Ze*Math.PI/2),Ve=g*Math.sin(Ze*Math.PI/2)+w;for(let $e=0,nt=q.length;$e<nt;$e++){let gt=$(q[$e],j[$e],Ve);st(gt.x,gt.y,-Ue),Ze===0&&pe.push(gt)}for(let $e=0,nt=V;$e<nt;$e++){let gt=G[$e];we=Q[$e];let Pt=[];for(let J=0,vn=gt.length;J<vn;J++){let Nt=$(gt[J],we[J],Ve);st(Nt.x,Nt.y,-Ue),Ze===0&&Pt.push(Nt)}Ze===0&&Le.push(Pt)}}ue=Rr.triangulateShape(pe,Le)}let E=ue.length,x=g+w;for(let pe=0;pe<X;pe++){let Le=p?$(U[pe],ke[pe],x):U[pe];C?(d.copy(R.normals[0]).multiplyScalar(Le.x),T.copy(R.binormals[0]).multiplyScalar(Le.y),S.copy(P[0]).add(d).add(T),st(S.x,S.y,S.z)):st(Le.x,Le.y,0)}for(let pe=1;pe<=f;pe++)for(let Le=0;Le<X;Le++){let Ee=p?$(U[Le],ke[Le],x):U[Le];C?(d.copy(R.normals[pe]).multiplyScalar(Ee.x),T.copy(R.binormals[pe]).multiplyScalar(Ee.y),S.copy(P[pe]).add(d).add(T),st(S.x,S.y,S.z)):st(Ee.x,Ee.y,u/f*pe)}for(let pe=v-1;pe>=0;pe--){let Le=pe/v,Ee=m*Math.cos(Le*Math.PI/2),Ze=g*Math.sin(Le*Math.PI/2)+w;for(let Ue=0,Ve=q.length;Ue<Ve;Ue++){let $e=$(q[Ue],j[Ue],Ze);st($e.x,$e.y,u+Ee)}for(let Ue=0,Ve=G.length;Ue<Ve;Ue++){let $e=G[Ue];we=Q[Ue];for(let nt=0,gt=$e.length;nt<gt;nt++){let Pt=$($e[nt],we[nt],Ze);C?st(Pt.x,Pt.y+P[f-1].y,P[f-1].x+Ee):st(Pt.x,Pt.y,u+Ee)}}}oe(),lt();function oe(){let pe=s.length/3;if(p){let Le=0,Ee=X*Le;for(let Ze=0;Ze<E;Ze++){let Ue=ue[Ze];Bt(Ue[2]+Ee,Ue[1]+Ee,Ue[0]+Ee)}Le=f+v*2,Ee=X*Le;for(let Ze=0;Ze<E;Ze++){let Ue=ue[Ze];Bt(Ue[0]+Ee,Ue[1]+Ee,Ue[2]+Ee)}}else{for(let Le=0;Le<E;Le++){let Ee=ue[Le];Bt(Ee[2],Ee[1],Ee[0])}for(let Le=0;Le<E;Le++){let Ee=ue[Le];Bt(Ee[0]+X*f,Ee[1]+X*f,Ee[2]+X*f)}}n.addGroup(pe,s.length/3-pe,0)}function lt(){let pe=s.length/3,Le=0;Ce(q,Le),Le+=q.length;for(let Ee=0,Ze=G.length;Ee<Ze;Ee++){let Ue=G[Ee];Ce(Ue,Le),Le+=Ue.length}n.addGroup(pe,s.length/3-pe,1)}function Ce(pe,Le){let Ee=pe.length;for(;--Ee>=0;){let Ze=Ee,Ue=Ee-1;Ue<0&&(Ue=pe.length-1);for(let Ve=0,$e=f+v*2;Ve<$e;Ve++){let nt=X*Ve,gt=X*(Ve+1),Pt=Le+Ze+nt,J=Le+Ue+nt,vn=Le+Ue+gt,Nt=Le+Ze+gt;ft(Pt,J,vn,Nt)}}}function st(pe,Le,Ee){l.push(pe),l.push(Le),l.push(Ee)}function Bt(pe,Le,Ee){St(pe),St(Le),St(Ee);let Ze=s.length/3,Ue=b.generateTopUV(n,s,Ze-3,Ze-2,Ze-1);bt(Ue[0]),bt(Ue[1]),bt(Ue[2])}function ft(pe,Le,Ee,Ze){St(pe),St(Le),St(Ze),St(Le),St(Ee),St(Ze);let Ue=s.length/3,Ve=b.generateSideWallUV(n,s,Ue-6,Ue-3,Ue-2,Ue-1);bt(Ve[0]),bt(Ve[1]),bt(Ve[3]),bt(Ve[1]),bt(Ve[2]),bt(Ve[3])}function St(pe){s.push(l[pe*3+0]),s.push(l[pe*3+1]),s.push(l[pe*3+2])}function bt(pe){r.push(pe.x),r.push(pe.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return sx(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Eu[s.type]().fromJSON(s)),new i(n,e.options)}},ix={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],h=e[s*3],f=e[s*3+1];return[new Se(r,o),new Se(a,l),new Se(h,f)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],h=e[n*3],f=e[n*3+1],u=e[n*3+2],p=e[s*3],m=e[s*3+1],g=e[s*3+2],w=e[r*3],v=e[r*3+1],_=e[r*3+2];return Math.abs(a-f)<Math.abs(o-h)?[new Se(o,1-l),new Se(h,1-u),new Se(p,1-g),new Se(w,1-_)]:[new Se(a,1-l),new Se(f,1-u),new Se(m,1-g),new Se(v,1-_)]}};function sx(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var xn=class i extends xc{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},gi=class i extends Sn{constructor(e=[new Se(0,-.5),new Se(.5,0),new Se(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Ut(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],h=[],f=1/t,u=new Z,p=new Se,m=new Z,g=new Z,w=new Z,v=0,_=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:v=e[b+1].x-e[b].x,_=e[b+1].y-e[b].y,m.x=_*1,m.y=-v,m.z=_*0,w.copy(m),m.normalize(),l.push(m.x,m.y,m.z);break;case e.length-1:w.normalize(),l.push(w.x,w.y,w.z);break;default:v=e[b+1].x-e[b].x,_=e[b+1].y-e[b].y,m.x=_*1,m.y=-v,m.z=_*0,g.copy(m),m.x+=w.x,m.y+=w.y,m.z+=w.z,m.normalize(),l.push(m.x,m.y,m.z),w.copy(g)}for(let b=0;b<=t;b++){let P=n+b*f*s,C=Math.sin(P),R=Math.cos(P);for(let T=0;T<=e.length-1;T++){u.x=e[T].x*C,u.y=e[T].y,u.z=e[T].x*R,o.push(u.x,u.y,u.z),p.x=b/t,p.y=T/(e.length-1),a.push(p.x,p.y);let d=l[3*T+0]*C,S=l[3*T+1],H=l[3*T+0]*R;h.push(d,S,H)}}for(let b=0;b<t;b++)for(let P=0;P<e.length-1;P++){let C=P+b*e.length,R=C,T=C+e.length,d=C+e.length+1,S=C+1;r.push(R,T,S),r.push(d,S,T)}this.setIndex(r),this.setAttribute("position",new Gt(o,3)),this.setAttribute("uv",new Gt(a,2)),this.setAttribute("normal",new Gt(h,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Pi=class i extends Sn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),h=a+1,f=l+1,u=e/a,p=t/l,m=[],g=[],w=[],v=[];for(let _=0;_<f;_++){let b=_*p-o;for(let P=0;P<h;P++){let C=P*u-r;g.push(C,-b,0),w.push(0,0,1),v.push(P/a),v.push(1-_/l)}}for(let _=0;_<l;_++)for(let b=0;b<a;b++){let P=b+h*_,C=b+h*(_+1),R=b+1+h*(_+1),T=b+1+h*_;m.push(P,C,T),m.push(C,R,T)}this.setIndex(m),this.setAttribute("position",new Gt(g,3)),this.setAttribute("normal",new Gt(w,3)),this.setAttribute("uv",new Gt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var xi=class i extends Sn{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),h=0,f=[],u=new Z,p=new Z,m=[],g=[],w=[],v=[];for(let _=0;_<=n;_++){let b=[],P=_/n,C=o+P*a,R=e*Math.cos(C),T=Math.sqrt(e*e-R*R),d=0;_===0&&o===0?d=.5/t:_===n&&l===Math.PI&&(d=-.5/t);for(let S=0;S<=t;S++){let H=S/t,U=s+H*r;u.x=-T*Math.cos(U),u.y=R,u.z=T*Math.sin(U),g.push(u.x,u.y,u.z),p.copy(u).normalize(),w.push(p.x,p.y,p.z),v.push(H+d,1-P),b.push(h++)}f.push(b)}for(let _=0;_<n;_++)for(let b=0;b<t;b++){let P=f[_][b+1],C=f[_][b],R=f[_+1][b],T=f[_+1][b+1];(_!==0||o>0)&&m.push(P,C,T),(_!==n-1||l<Math.PI)&&m.push(C,R,T)}this.setIndex(m),this.setAttribute("position",new Gt(g,3)),this.setAttribute("normal",new Gt(w,3)),this.setAttribute("uv",new Gt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Bn=class i extends Sn{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],h=[],f=[],u=[],p=new Z,m=new Z,g=new Z;for(let w=0;w<=n;w++){let v=o+w/n*a;for(let _=0;_<=s;_++){let b=_/s*r;m.x=(e+t*Math.cos(v))*Math.cos(b),m.y=(e+t*Math.cos(v))*Math.sin(b),m.z=t*Math.sin(v),h.push(m.x,m.y,m.z),p.x=e*Math.cos(b),p.y=e*Math.sin(b),g.subVectors(m,p).normalize(),f.push(g.x,g.y,g.z),u.push(_/s),u.push(w/n)}}for(let w=1;w<=n;w++)for(let v=1;v<=s;v++){let _=(s+1)*w+v-1,b=(s+1)*(w-1)+v-1,P=(s+1)*(w-1)+v,C=(s+1)*w+v;l.push(_,b,C),l.push(b,P,C)}this.setIndex(l),this.setAttribute("position",new Gt(h,3)),this.setAttribute("normal",new Gt(f,3)),this.setAttribute("uv",new Gt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function zr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(e0(s))s.isRenderTargetTexture?(_t("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(e0(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Zn(i){let e={};for(let t=0;t<i.length;t++){let n=zr(i[t]);for(let s in n)e[s]=n[s]}return e}function e0(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function rx(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function hf(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ht.workingColorSpace}var K0={clone:zr,merge:Zn},ox=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ax=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,yi=class extends qs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ox,this.fragmentShader=ax,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=zr(e.uniforms),this.uniformsGroups=rx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new at().setHex(s.value);break;case"v2":this.uniforms[n].value=new Se().fromArray(s.value);break;case"v3":this.uniforms[n].value=new Z().fromArray(s.value);break;case"v4":this.uniforms[n].value=new en().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Rt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new qt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},wc=class extends yi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},wn=class extends qs{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new at(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new at(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wh,this.normalScale=new Se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ts,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Ec=class extends qs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=L0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Tc=class extends qs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function go(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Kl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var js=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ac=class extends js{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Su,endingEnd:Su}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case bu:r=e,a=2*t-n;break;case wu:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case bu:o=e,l=2*n-t;break;case wu:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let h=(n-t)*.5,f=this.valueSize;this._weightPrev=h/(t-a),this._weightNext=h/(l-n),this._offsetPrev=r*f,this._offsetNext=o*f}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,h=l-a,f=this._offsetPrev,u=this._offsetNext,p=this._weightPrev,m=this._weightNext,g=(n-t)/(s-t),w=g*g,v=w*g,_=-p*v+2*p*w-p*g,b=(1+p)*v+(-1.5-2*p)*w+(-.5+p)*g+1,P=(-1-m)*v+(1.5+m)*w+.5*g,C=m*v-m*w;for(let R=0;R!==a;++R)r[R]=_*o[f+R]+b*o[h+R]+P*o[l+R]+C*o[u+R];return r}},Rc=class extends js{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,h=l-a,f=(n-t)/(s-t),u=1-f;for(let p=0;p!==a;++p)r[p]=o[h+p]*u+o[l+p]*f;return r}},Cc=class extends js{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ic=class extends js{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,h=l-a,f=this.inTangents,u=this.outTangents;if(!f||!u){let g=(n-t)/(s-t),w=1-g;for(let v=0;v!==a;++v)r[v]=o[h+v]*w+o[l+v]*g;return r}let p=a*2,m=e-1;for(let g=0;g!==a;++g){let w=o[h+g],v=o[l+g],_=m*p+g*2,b=u[_],P=u[_+1],C=e*p+g*2,R=f[C],T=f[C+1],d=cx(n,t,b,R,s);r[g]=Q0(d,w,P,T,v)}return r}};function Q0(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function lx(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function cx(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=Q0(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=lx(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var _i=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=go(t,this.TimeBufferType),this.values=go(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:go(e.times,Array),values:go(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Kl(e.settings)&&(n.settings={inTangents:go(e.settings.inTangents,Array),outTangents:go(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Cc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Rc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ac(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ic(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case va:t=this.InterpolantFactoryMethodDiscrete;break;case fc:t=this.InterpolantFactoryMethodLinear;break;case nc:t=this.InterpolantFactoryMethodSmooth;break;case Mu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return _t("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return va;case this.InterpolantFactoryMethodLinear:return fc;case this.InterpolantFactoryMethodSmooth:return nc;case this.InterpolantFactoryMethodBezier:return Mu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Kl(this.settings)&&(t0(this.settings.inTangents,e),t0(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Kl(this.settings)&&(n0(this.settings.inTangents,e),n0(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(yt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(yt("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){yt("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){yt("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&jm(s))for(let a=0,l=s.length;a!==l;++a){let h=s[a];if(isNaN(h)){yt("KeyframeTrack: Value is not a valid number.",this,a,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===nc,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,h=e[a],f=e[a+1];if(h!==f&&(a!==1||h!==e[0]))if(s)l=!0;else{let u=a*n,p=u-n,m=u+n;for(let g=0;g!==n;++g){let w=t[u+g];if(w!==t[p+g]||w!==t[m+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,p=o*n;for(let m=0;m!==n;++m)t[p+m]=t[u+m]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,h=0;h!==n;++h)t[l+h]=t[a+h];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Kl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function t0(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function n0(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}_i.prototype.ValueTypeName="";_i.prototype.TimeBufferType=Float32Array;_i.prototype.ValueBufferType=Float32Array;_i.prototype.DefaultInterpolation=fc;var Ks=class extends _i{constructor(e,t,n){super(e,t,n)}};Ks.prototype.ValueTypeName="bool";Ks.prototype.ValueBufferType=Array;Ks.prototype.DefaultInterpolation=va;Ks.prototype.InterpolantFactoryMethodLinear=void 0;Ks.prototype.InterpolantFactoryMethodSmooth=void 0;var Pc=class extends _i{constructor(e,t,n,s){super(e,t,n,s)}};Pc.prototype.ValueTypeName="color";var Lc=class extends _i{constructor(e,t,n,s){super(e,t,n,s)}};Lc.prototype.ValueTypeName="number";var Dc=class extends js{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),h=e*a;for(let f=h+a;h!==f;h+=4)Ri.slerpFlat(r,0,o,h-a,o,h,l);return r}},Ba=class extends _i{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Dc(this.times,this.values,this.getValueSize(),e)}};Ba.prototype.ValueTypeName="quaternion";Ba.prototype.InterpolantFactoryMethodSmooth=void 0;var Qs=class extends _i{constructor(e,t,n){super(e,t,n)}};Qs.prototype.ValueTypeName="string";Qs.prototype.ValueBufferType=Array;Qs.prototype.DefaultInterpolation=va;Qs.prototype.InterpolantFactoryMethodLinear=void 0;Qs.prototype.InterpolantFactoryMethodSmooth=void 0;var Nc=class extends _i{constructor(e,t,n,s){super(e,t,n,s)}};Nc.prototype.ValueTypeName="vector";var Uc=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(f){a++,r===!1&&s.onStart!==void 0&&s.onStart(f,o,a),r=!0},this.itemEnd=function(f){o++,s.onProgress!==void 0&&s.onProgress(f,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,u){return h.push(f,u),this},this.removeHandler=function(f){let u=h.indexOf(f);return u!==-1&&h.splice(u,2),this},this.getHandler=function(f){for(let u=0,p=h.length;u<p;u+=2){let m=h[u],g=h[u+1];if(m.global&&(m.lastIndex=0),m.test(f))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ep=new Uc,Fc=class{constructor(e){this.manager=e!==void 0?e:ep,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Fc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Uo=class extends kn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new at(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ha=class extends Uo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(kn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new at(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},vu=new qt,i0=new Z,s0=new Z,Ga=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Se(512,512),this.mapType=li,this.map=null,this.mapPass=null,this.matrix=new qt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Zs,this._frameExtents=new Se(1,1),this._viewportCount=1,this._viewports=[new en(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;i0.setFromMatrixPosition(e.matrixWorld),t.position.copy(i0),s0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(s0),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){vu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(vu,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,h=s?s.y/r.y:0;e.coordinateSystem===So||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+h,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+h,0,0,.5,.5,0,0,0,1),t.multiply(vu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ql=new Z,ec=new Ri,Ki=new Z,Ir=class extends kn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qt,this.projectionMatrix=new qt,this.projectionMatrixInverse=new qt,this.coordinateSystem=Ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ql,ec,Ki),Ki.x===1&&Ki.y===1&&Ki.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ql,ec,Ki.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Ql,ec,Ki),Ki.x===1&&Ki.y===1&&Ki.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ql,ec,Ki.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ws=new Z,r0=new Se,o0=new Se,Wn=class extends Ir{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=wo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ga*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return wo*2*Math.atan(Math.tan(ga*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ws.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ws.x,Ws.y).multiplyScalar(-e/Ws.z),Ws.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ws.x,Ws.y).multiplyScalar(-e/Ws.z)}getViewSize(e,t){return this.getViewBounds(e,r0,o0),t.subVectors(o0,r0)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ga*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,h=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/h,s*=o.width/l,n*=o.height/h}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Cu=class extends Ga{constructor(){super(new Wn(90,1,.5,500)),this.isPointLightShadow=!0}},er=class extends Uo{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Cu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Va=class extends Ir{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,a-=f*this.view.offsetY,l=a-f*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Iu=class extends Ga{constructor(){super(new Va(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Fo=class extends Uo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(kn.DEFAULT_UP),this.updateMatrix(),this.target=new kn,this.shadow=new Iu}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var xo=-90,yo=1,Oo=class extends kn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Wn(xo,yo,e,t);s.layers=this.layers,this.add(s);let r=new Wn(xo,yo,e,t);r.layers=this.layers,this.add(r);let o=new Wn(xo,yo,e,t);o.layers=this.layers,this.add(o);let a=new Wn(xo,yo,e,t);a.layers=this.layers,this.add(a);let l=new Wn(xo,yo,e,t);l.layers=this.layers,this.add(l);let h=new Wn(xo,yo,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let h of t)this.remove(h);if(e===Ai)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===So)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,h,f]=this.children,u=e.getRenderTarget(),p=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let w=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let v=!1;e.isWebGLRenderer===!0?v=e.state.buffers.depth.getReversed():v=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),n.texture.mipmapsAutoUpdate=w,e.setRenderTarget(n,5,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(u,p,m),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Oc=class extends Wn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var uf="\\[\\]\\.:\\/",hx=new RegExp("["+uf+"]","g"),ff="[^"+uf+"]",ux="[^"+uf.replace("\\.","")+"]",fx=/((?:WC+[\/:])*)/.source.replace("WC",ff),dx=/(WCOD+)?/.source.replace("WCOD",ux),px=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ff),mx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ff),gx=new RegExp("^"+fx+dx+px+mx+"$"),xx=["material","materials","bones","map"],tc=["__proto__","constructor","prototype"],Pu=class{constructor(e,t,n){let s=n||un.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},un=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(hx,"")}static parseTrackName(e){let t=gx.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);xx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){_t("PropertyBinding: No target node found for track: "+this.path+".");return}if(tc.includes(n)||tc.includes(t.objectIndex)||tc.includes(s)||tc.includes(r)){yt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let h=t.objectIndex;switch(n){case"materials":if(!e.material){yt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){yt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){yt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===h){h=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){yt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){yt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){yt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(h!==void 0){if(e[h]===void 0){yt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let o=e[s];if(o===void 0){let h=t.nodeName;yt("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){yt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){yt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){yt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};un.Composite=Pu;un.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};un.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};un.prototype.GetterByBindingType=[un.prototype._getValue_direct,un.prototype._getValue_array,un.prototype._getValue_arrayElement,un.prototype._getValue_toArray];un.prototype.SetterByBindingTypeAndVersioning=[[un.prototype._setValue_direct,un.prototype._setValue_direct_setNeedsUpdate,un.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[un.prototype._setValue_array,un.prototype._setValue_array_setNeedsUpdate,un.prototype._setValue_array_setMatrixWorldNeedsUpdate],[un.prototype._setValue_arrayElement,un.prototype._setValue_arrayElement_setNeedsUpdate,un.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[un.prototype._setValue_fromArray,un.prototype._setValue_fromArray_setNeedsUpdate,un.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var D2=new Float32Array(1);var a0=new qt,Pr=class{constructor(e,t,n=0,s=1/0){this.ray=new Aa(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new To,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):yt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return a0.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(a0),this}intersectObject(e,t=!0,n=[]){return Lu(e,this,n,t),n.sort(l0),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Lu(e[s],this,n,t);return n.sort(l0),n}};function l0(i,e){return i.distance-e.distance}function Lu(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Lu(r[o],e,t,!0)}}var yf=class yf{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};yf.prototype.isMatrix2=!0;var Du=yf;function df(i,e,t,n){let s=yx(n);switch(t){case Qu:return i*e;case Wc:return i*e/s.components*s.byteLength;case Xc:return i*e/s.components*s.byteLength;case nr:return i*e*2/s.components*s.byteLength;case qc:return i*e*2/s.components*s.byteLength;case ef:return i*e*3/s.components*s.byteLength;case Wi:return i*e*4/s.components*s.byteLength;case Yc:return i*e*4/s.components*s.byteLength;case Ya:case Za:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ja:case $a:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Jc:case jc:return Math.max(i,16)*Math.max(e,8)/4;case Zc:case $c:return Math.max(i,8)*Math.max(e,8)/2;case Kc:case Qc:case th:case nh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case eh:case ja:case ih:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case sh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case rh:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case oh:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ah:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case lh:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ch:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case hh:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case uh:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case fh:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case dh:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ph:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case mh:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case gh:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case xh:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case yh:case _h:case vh:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Mh:case Sh:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ka:case bh:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function yx(i){switch(i){case li:case Ju:return{byteLength:1,components:1};case Bo:case $u:case vi:return{byteLength:2,components:1};case Gc:case Vc:return{byteLength:2,components:4};case Vi:case Hc:case ii:return{byteLength:4,components:1};case ju:case Ku:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?_t("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Sp(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Ex(i){let e=new WeakMap;function t(l,h){let f=l.array,u=l.usage,p=f.byteLength,m=i.createBuffer();i.bindBuffer(h,m),i.bufferData(h,f,u),l.onUploadCallback();let g;if(f instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)g=i.HALF_FLOAT;else if(f instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(f instanceof Int16Array)g=i.SHORT;else if(f instanceof Uint32Array)g=i.UNSIGNED_INT;else if(f instanceof Int32Array)g=i.INT;else if(f instanceof Int8Array)g=i.BYTE;else if(f instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:m,type:g,bytesPerElement:f.BYTES_PER_ELEMENT,version:l.version,size:p}}function n(l,h,f){let u=h.array,p=h.updateRanges;if(i.bindBuffer(f,l),p.length===0)i.bufferSubData(f,0,u);else{p.sort(s);let m=0;for(let g=1;g<p.length;g++){let w=p[m],v=p[g];v.start<=w.start+w.count+1?w.count=Math.max(w.count,v.start+v.count-w.start):(++m,p[m]=v)}p.length=m+1;for(let g=0,w=p.length;g<w;g++){let v=p[g];i.bufferSubData(f,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(l,h){return l.start-h.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=e.get(l);h&&(i.deleteBuffer(h.buffer),e.delete(l))}function a(l,h){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let f=e.get(l);if(f===void 0)e.set(l,t(l,h));else if(f.version<l.version){if(f.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(f.buffer,l,h),f.version=l.version}}return{get:r,remove:o,update:a}}var Tx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ax=`#ifdef USE_ALPHAHASH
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
#endif`,Rx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Cx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ix=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Px=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Lx=`#ifdef USE_AOMAP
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
#endif`,Dx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Nx=`#ifdef USE_BATCHING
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
#endif`,Ux=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Fx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ox=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,zx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,kx=`#ifdef USE_IRIDESCENCE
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
#endif`,Bx=`#ifdef USE_BUMPMAP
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
#endif`,Hx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Gx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Vx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Wx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Xx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,qx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Yx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Zx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Jx=`#define PI 3.141592653589793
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
} // validated`,$x=`vec3 transformedNormal = objectNormal;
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
#endif`,jx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Kx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Qx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,e1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,t1="gl_FragColor = linearToOutputTexel( gl_FragColor );",n1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,i1=`#ifdef USE_ENVMAP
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
#endif`,s1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,r1=`#ifdef USE_ENVMAP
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
#endif`,o1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,a1=`#ifdef USE_ENVMAP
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
#endif`,l1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,c1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,h1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,u1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,f1=`#ifdef USE_GRADIENTMAP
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
}`,d1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,p1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,m1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,g1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,x1=`#ifdef USE_ANISOTROPY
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
#endif`,y1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,v1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,M1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,S1=`PhysicalMaterial material;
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
#endif`,b1=`uniform sampler2D dfgLUT;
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
}`,w1=`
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
#endif`,E1=`#if defined( RE_IndirectDiffuse )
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
#endif`,T1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,A1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,R1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,C1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,I1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,P1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,L1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,D1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,N1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,U1=`#if defined( USE_POINTS_UV )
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
#endif`,F1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,O1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,z1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,k1=`#if defined( USE_MORPHCOLORS )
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
#endif`,B1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,H1=`#ifdef USE_MORPHTARGETS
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
#endif`,G1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,V1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,W1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,X1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,q1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Y1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Z1=`#ifdef USE_NORMALMAP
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
#endif`,J1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,j1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,K1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Q1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ey=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ty=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ny=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,iy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,sy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ry=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,oy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ay=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ly=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,hy=`float getShadowMask() {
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
}`,uy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,fy=`#ifdef USE_SKINNING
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
#endif`,dy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,py=`#ifdef USE_SKINNING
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
#endif`,my=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,gy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,xy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,yy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,_y=`#ifdef USE_TRANSMISSION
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
#endif`,vy=`#ifdef USE_TRANSMISSION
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
#endif`,My=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,by=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ey=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ty=`uniform sampler2D t2D;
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
}`,Ay=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ry=`uniform float backgroundBlurriness;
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
}`,Cy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Iy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Py=`#include <common>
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
}`,Ly=`#if DEPTH_PACKING == 3200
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
}`,Dy=`#define DISTANCE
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
}`,Ny=`#define DISTANCE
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
}`,Uy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Fy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Oy=`uniform float scale;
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
}`,zy=`uniform vec3 diffuse;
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
}`,ky=`#include <common>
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
}`,By=`uniform vec3 diffuse;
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
}`,Hy=`#define LAMBERT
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
}`,Gy=`#define LAMBERT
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
}`,Vy=`#define MATCAP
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
}`,Wy=`#define MATCAP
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
}`,Xy=`#define NORMAL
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
}`,qy=`#define NORMAL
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
}`,Yy=`#define PHONG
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
}`,Zy=`#define PHONG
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
}`,Jy=`#define STANDARD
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
}`,$y=`#define STANDARD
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
}`,jy=`#define TOON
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
}`,Ky=`#define TOON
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
}`,Qy=`uniform float size;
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
}`,e_=`uniform vec3 diffuse;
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
}`,t_=`#include <common>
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
}`,n_=`uniform vec3 color;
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
}`,i_=`uniform float rotation;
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
}`,s_=`uniform vec3 diffuse;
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
}`,Ot={alphahash_fragment:Tx,alphahash_pars_fragment:Ax,alphamap_fragment:Rx,alphamap_pars_fragment:Cx,alphatest_fragment:Ix,alphatest_pars_fragment:Px,aomap_fragment:Lx,aomap_pars_fragment:Dx,batching_pars_vertex:Nx,batching_vertex:Ux,begin_vertex:Fx,beginnormal_vertex:Ox,bsdfs:zx,iridescence_fragment:kx,bumpmap_pars_fragment:Bx,clipping_planes_fragment:Hx,clipping_planes_pars_fragment:Gx,clipping_planes_pars_vertex:Vx,clipping_planes_vertex:Wx,color_fragment:Xx,color_pars_fragment:qx,color_pars_vertex:Yx,color_vertex:Zx,common:Jx,defaultnormal_vertex:$x,displacementmap_pars_vertex:jx,displacementmap_vertex:Kx,emissivemap_fragment:Qx,emissivemap_pars_fragment:e1,colorspace_fragment:t1,colorspace_pars_fragment:n1,envmap_fragment:i1,envmap_common_pars_fragment:s1,envmap_pars_fragment:r1,envmap_pars_vertex:o1,envmap_physical_pars_fragment:x1,envmap_vertex:a1,fog_vertex:l1,fog_pars_vertex:c1,fog_fragment:h1,fog_pars_fragment:u1,gradientmap_pars_fragment:f1,lightmap_pars_fragment:d1,lights_lambert_fragment:p1,lights_lambert_pars_fragment:m1,lights_pars_begin:g1,lights_toon_fragment:y1,lights_toon_pars_fragment:_1,lights_phong_fragment:v1,lights_phong_pars_fragment:M1,lights_physical_fragment:S1,lights_physical_pars_fragment:b1,lights_fragment_begin:w1,lights_fragment_maps:E1,lights_fragment_end:T1,lightprobes_pars_fragment:A1,logdepthbuf_fragment:R1,logdepthbuf_pars_fragment:C1,logdepthbuf_pars_vertex:I1,logdepthbuf_vertex:P1,map_fragment:L1,map_pars_fragment:D1,map_particle_fragment:N1,map_particle_pars_fragment:U1,metalnessmap_fragment:F1,metalnessmap_pars_fragment:O1,morphinstance_vertex:z1,morphcolor_vertex:k1,morphnormal_vertex:B1,morphtarget_pars_vertex:H1,morphtarget_vertex:G1,normal_fragment_begin:V1,normal_fragment_maps:W1,normal_pars_fragment:X1,normal_pars_vertex:q1,normal_vertex:Y1,normalmap_pars_fragment:Z1,clearcoat_normal_fragment_begin:J1,clearcoat_normal_fragment_maps:$1,clearcoat_pars_fragment:j1,iridescence_pars_fragment:K1,opaque_fragment:Q1,packing:ey,premultiplied_alpha_fragment:ty,project_vertex:ny,dithering_fragment:iy,dithering_pars_fragment:sy,roughnessmap_fragment:ry,roughnessmap_pars_fragment:oy,shadowmap_pars_fragment:ay,shadowmap_pars_vertex:ly,shadowmap_vertex:cy,shadowmask_pars_fragment:hy,skinbase_vertex:uy,skinning_pars_vertex:fy,skinning_vertex:dy,skinnormal_vertex:py,specularmap_fragment:my,specularmap_pars_fragment:gy,tonemapping_fragment:xy,tonemapping_pars_fragment:yy,transmission_fragment:_y,transmission_pars_fragment:vy,uv_pars_fragment:My,uv_pars_vertex:Sy,uv_vertex:by,worldpos_vertex:wy,background_vert:Ey,background_frag:Ty,backgroundCube_vert:Ay,backgroundCube_frag:Ry,cube_vert:Cy,cube_frag:Iy,depth_vert:Py,depth_frag:Ly,distance_vert:Dy,distance_frag:Ny,equirect_vert:Uy,equirect_frag:Fy,linedashed_vert:Oy,linedashed_frag:zy,meshbasic_vert:ky,meshbasic_frag:By,meshlambert_vert:Hy,meshlambert_frag:Gy,meshmatcap_vert:Vy,meshmatcap_frag:Wy,meshnormal_vert:Xy,meshnormal_frag:qy,meshphong_vert:Yy,meshphong_frag:Zy,meshphysical_vert:Jy,meshphysical_frag:$y,meshtoon_vert:jy,meshtoon_frag:Ky,points_vert:Qy,points_frag:e_,shadow_vert:t_,shadow_frag:n_,sprite_vert:i_,sprite_frag:s_},nl=class extends ni{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ca(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new oi(5,5,5),r=new yi({name:"CubemapFromEquirect",uniforms:zr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Hn,blending:Dr});r.uniforms.tEquirect.value=t;let o=new It(s,r),a=t.minFilter;return t.minFilter===Ur&&(t.minFilter=ei),new Oo(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Rh=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Oo(1,10,null),this._boxMesh=new It(new oi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Rs||e.mapping===tr?(this._cubemapMaterial===null&&(this._cubemapMaterial=np(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=tp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=np(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=tp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ch(i,e,t){return new nl(i,{minFilter:Ur,generateMipmaps:e,type:vi,colorSpace:Ma,depthBuffer:t})}function Go(i,e,t){return new yi({name:i,uniforms:e,vertexShader:Ot.cube_vert,fragmentShader:t,side:Hn,blending:Dr,depthTest:!1,depthWrite:!1})}function tp(i){return Go(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function np(i){return Go(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var r_=256,ip=256,o_=512,Mf=class{constructor(e){this._cubeMapGenerator=new Rh(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Qa(6/r),16),r_),a=Math.min(2*o,ip),l=2/a,h=2/o,f=Math.max(Math.sqrt(Math.max(r*r-h*h/3-l*l/6,0)),.25*h);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Ch(o,!1,!1),n.texture.minFilter=ei);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=a_());let p=this._blurMaterial.uniforms;return p.envMap.value=u.texture,p.falloff.value=-.5/(f*f),p.level.value=Math.log2(u.width/a),p.sourceSize.value=a,p.radius.value=o>16?Math.ceil(4*f/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Rs||e.mapping===tr?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Qa(s),ip),o_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ch(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function a_(){return Go("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Je={common:{diffuse:{value:new at(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Rt},alphaMap:{value:null},alphaMapTransform:{value:new Rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Rt}},envmap:{envMap:{value:null},envMapRotation:{value:new Rt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Rt},normalScale:{value:new Se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new at(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new at(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Rt},alphaTest:{value:0},uvTransform:{value:new Rt}},sprite:{diffuse:{value:new at(16777215)},opacity:{value:1},center:{value:new Se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Rt},alphaMap:{value:null},alphaMapTransform:{value:new Rt},alphaTest:{value:0}}},os={basic:{uniforms:Zn([Je.common,Je.specularmap,Je.envmap,Je.aomap,Je.lightmap,Je.fog]),vertexShader:Ot.meshbasic_vert,fragmentShader:Ot.meshbasic_frag},lambert:{uniforms:Zn([Je.common,Je.specularmap,Je.envmap,Je.aomap,Je.lightmap,Je.emissivemap,Je.bumpmap,Je.normalmap,Je.displacementmap,Je.fog,Je.lights,{emissive:{value:new at(0)},envMapIntensity:{value:1}}]),vertexShader:Ot.meshlambert_vert,fragmentShader:Ot.meshlambert_frag},phong:{uniforms:Zn([Je.common,Je.specularmap,Je.envmap,Je.aomap,Je.lightmap,Je.emissivemap,Je.bumpmap,Je.normalmap,Je.displacementmap,Je.fog,Je.lights,{emissive:{value:new at(0)},specular:{value:new at(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ot.meshphong_vert,fragmentShader:Ot.meshphong_frag},standard:{uniforms:Zn([Je.common,Je.envmap,Je.aomap,Je.lightmap,Je.emissivemap,Je.bumpmap,Je.normalmap,Je.displacementmap,Je.roughnessmap,Je.metalnessmap,Je.fog,Je.lights,{emissive:{value:new at(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ot.meshphysical_vert,fragmentShader:Ot.meshphysical_frag},toon:{uniforms:Zn([Je.common,Je.aomap,Je.lightmap,Je.emissivemap,Je.bumpmap,Je.normalmap,Je.displacementmap,Je.gradientmap,Je.fog,Je.lights,{emissive:{value:new at(0)}}]),vertexShader:Ot.meshtoon_vert,fragmentShader:Ot.meshtoon_frag},matcap:{uniforms:Zn([Je.common,Je.bumpmap,Je.normalmap,Je.displacementmap,Je.fog,{matcap:{value:null}}]),vertexShader:Ot.meshmatcap_vert,fragmentShader:Ot.meshmatcap_frag},points:{uniforms:Zn([Je.points,Je.fog]),vertexShader:Ot.points_vert,fragmentShader:Ot.points_frag},dashed:{uniforms:Zn([Je.common,Je.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ot.linedashed_vert,fragmentShader:Ot.linedashed_frag},depth:{uniforms:Zn([Je.common,Je.displacementmap]),vertexShader:Ot.depth_vert,fragmentShader:Ot.depth_frag},normal:{uniforms:Zn([Je.common,Je.bumpmap,Je.normalmap,Je.displacementmap,{opacity:{value:1}}]),vertexShader:Ot.meshnormal_vert,fragmentShader:Ot.meshnormal_frag},sprite:{uniforms:Zn([Je.sprite,Je.fog]),vertexShader:Ot.sprite_vert,fragmentShader:Ot.sprite_frag},background:{uniforms:{uvTransform:{value:new Rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ot.background_vert,fragmentShader:Ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Rt}},vertexShader:Ot.backgroundCube_vert,fragmentShader:Ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ot.cube_vert,fragmentShader:Ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ot.equirect_vert,fragmentShader:Ot.equirect_frag},distance:{uniforms:Zn([Je.common,Je.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ot.distance_vert,fragmentShader:Ot.distance_frag},shadow:{uniforms:Zn([Je.lights,Je.fog,{color:{value:new at(0)},opacity:{value:1}}]),vertexShader:Ot.shadow_vert,fragmentShader:Ot.shadow_frag}};os.physical={uniforms:Zn([os.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Rt},clearcoatNormalScale:{value:new Se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Rt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Rt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Rt},sheen:{value:0},sheenColor:{value:new at(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Rt},transmissionSamplerSize:{value:new Se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Rt},attenuationDistance:{value:0},attenuationColor:{value:new at(0)},specularColor:{value:new at(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Rt},anisotropyVector:{value:new Se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Rt}}]),vertexShader:Ot.meshphysical_vert,fragmentShader:Ot.meshphysical_frag};var Th={r:0,b:0,g:0},l_=new qt,bp=new Rt;bp.set(-1,0,0,0,1,0,0,0,1);function c_(i,e,t,n,s,r){let o=new at(0),a=s===!0?0:1,l,h,f=null,u=0,p=null,m=new WeakMap,g=null;function w(R){let T=R.isScene===!0?R.background:null;if(T&&T.isTexture){let d=T.mapping;(d===Rs||d===tr||d===Xa||d===qa)&&R.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=v(R):T=e.get(T)}return T}function v(R){let T=R.background,d=m.get(R);d===void 0&&(d={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){d.texture.removeEventListener("dispose",d.onTextureDispose),d.texture=null,d.renderTarget.dispose(),d.renderTarget=null}},m.set(R,d));let S=R.backgroundBlurriness;if(d.texture!==T||d.version!==T.pmremVersion||d.blurriness!==S){let H=T.image;if(!(H&&(T.isCubeTexture===!0?H.length===6&&H.includes(void 0)===!1:H.height>0)))return null;g===null&&(g=new Mf(i)),d.renderTarget=g.fromTexture(T,S,d.renderTarget),d.texture!==T&&(d.texture!==null&&d.texture.removeEventListener("dispose",d.onTextureDispose),T.addEventListener("dispose",d.onTextureDispose),d.texture=T),d.version=T.pmremVersion,d.blurriness=S}return d.renderTarget.texture}function _(R){let T=!1,d=w(R);d===null?P(o,a):d&&d.isColor&&(P(d,1),T=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function b(R,T){let d=w(T);d&&d.isCubeTexture?(h===void 0&&(h=new It(new oi(1,1,1),new yi({name:"BackgroundCubeMaterial",uniforms:zr(os.backgroundCube.uniforms),vertexShader:os.backgroundCube.vertexShader,fragmentShader:os.backgroundCube.fragmentShader,side:Hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,H,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=d,h.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(l_.makeRotationFromEuler(T.backgroundRotation)).transpose(),d.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(bp),h.material.toneMapped=Ht.getTransfer(d.colorSpace)!==$t,(f!==d||u!==d.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,f=d,u=d.version,p=i.toneMapping),h.layers.enableAll(),R.unshift(h,h.geometry,h.material,0,0,null)):d&&d.isTexture&&(l===void 0&&(l=new It(new Pi(2,2),new yi({name:"BackgroundMaterial",uniforms:zr(os.background.uniforms),vertexShader:os.background.vertexShader,fragmentShader:os.background.fragmentShader,side:ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=d,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=Ht.getTransfer(d.colorSpace)!==$t,d.matrixAutoUpdate===!0&&d.updateMatrix(),l.material.uniforms.uvTransform.value.copy(d.matrix),(f!==d||u!==d.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,f=d,u=d.version,p=i.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null))}function P(R,T){R.getRGB(Th,hf(i)),t.buffers.color.setClear(Th.r,Th.g,Th.b,T,r)}function C(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),m=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return o},setClearColor:function(R,T=1){o.set(R),a=T,P(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(R){a=R,P(o,a)},render:_,addToRenderList:b,dispose:C}}function h_(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,o=!1;function a(G,z,N,V,q){let $=!1,X=u(G,V,N,z);r!==X&&(r=X,h(r.object)),$=m(G,V,N,q),$&&g(G,V,N,q),q!==null&&e.update(q,i.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,C(G,z,N,V),q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function l(){return i.createVertexArray()}function h(G){return i.bindVertexArray(G)}function f(G){return i.deleteVertexArray(G)}function u(G,z,N,V){let q=V.wireframe===!0,$=n[z.id];$===void 0&&($={},n[z.id]=$);let X=G.isInstancedMesh===!0?G.id:0,ee=$[X];ee===void 0&&(ee={},$[X]=ee);let j=ee[N.id];j===void 0&&(j={},ee[N.id]=j);let Q=j[q];return Q===void 0&&(Q=p(l()),j[q]=Q),Q}function p(G){let z=[],N=[],V=[];for(let q=0;q<t;q++)z[q]=0,N[q]=0,V[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:N,attributeDivisors:V,object:G,attributes:{},index:null}}function m(G,z,N,V){let q=r.attributes,$=z.attributes,X=0,ee=N.getAttributes();for(let j in ee)if(ee[j].location>=0){let we=q[j],ke=$[j];if(ke===void 0&&(j==="instanceMatrix"&&G.instanceMatrix&&(ke=G.instanceMatrix),j==="instanceColor"&&G.instanceColor&&(ke=G.instanceColor)),we===void 0||we.attribute!==ke||ke&&we.data!==ke.data)return!0;X++}return r.attributesNum!==X||r.index!==V}function g(G,z,N,V){let q={},$=z.attributes,X=0,ee=N.getAttributes();for(let j in ee)if(ee[j].location>=0){let we=$[j];we===void 0&&(j==="instanceMatrix"&&G.instanceMatrix&&(we=G.instanceMatrix),j==="instanceColor"&&G.instanceColor&&(we=G.instanceColor));let ke={};ke.attribute=we,we&&we.data&&(ke.data=we.data),q[j]=ke,X++}r.attributes=q,r.attributesNum=X,r.index=V}function w(){let G=r.newAttributes;for(let z=0,N=G.length;z<N;z++)G[z]=0}function v(G){_(G,0)}function _(G,z){let N=r.newAttributes,V=r.enabledAttributes,q=r.attributeDivisors;N[G]=1,V[G]===0&&(i.enableVertexAttribArray(G),V[G]=1),q[G]!==z&&(i.vertexAttribDivisor(G,z),q[G]=z)}function b(){let G=r.newAttributes,z=r.enabledAttributes;for(let N=0,V=z.length;N<V;N++)z[N]!==G[N]&&(i.disableVertexAttribArray(N),z[N]=0)}function P(G,z,N,V,q,$,X){X===!0?i.vertexAttribIPointer(G,z,N,q,$):i.vertexAttribPointer(G,z,N,V,q,$)}function C(G,z,N,V){w();let q=V.attributes,$=N.getAttributes(),X=z.defaultAttributeValues;for(let ee in $){let j=$[ee];if(j.location>=0){let Q=q[ee];if(Q===void 0&&(ee==="instanceMatrix"&&G.instanceMatrix&&(Q=G.instanceMatrix),ee==="instanceColor"&&G.instanceColor&&(Q=G.instanceColor)),Q!==void 0){let we=Q.normalized,ke=Q.itemSize,ue=e.get(Q);if(ue===void 0)continue;let E=ue.buffer,x=ue.type,oe=ue.bytesPerElement,lt=x===i.INT||x===i.UNSIGNED_INT||Q.gpuType===Hc;if(Q.isInterleavedBufferAttribute){let Ce=Q.data,st=Ce.isInterleavedBuffer===!0?Ce.stride:Ce.itemSize,Bt=Q.offset;if(Ce.isInstancedInterleavedBuffer||Ce.isInstancedBufferAttribute){for(let ft=0;ft<j.locationSize;ft++)_(j.location+ft,Ce.meshPerAttribute);G.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=Ce.meshPerAttribute*Ce.count)}else for(let ft=0;ft<j.locationSize;ft++)v(j.location+ft);i.bindBuffer(i.ARRAY_BUFFER,E);for(let ft=0;ft<j.locationSize;ft++)P(j.location+ft,ke/j.locationSize,x,we,st*oe,(Bt+ke/j.locationSize*ft)*oe,lt)}else{if(Q.isInstancedBufferAttribute){for(let Ce=0;Ce<j.locationSize;Ce++)_(j.location+Ce,Q.meshPerAttribute);G.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let Ce=0;Ce<j.locationSize;Ce++)v(j.location+Ce);i.bindBuffer(i.ARRAY_BUFFER,E);for(let Ce=0;Ce<j.locationSize;Ce++)P(j.location+Ce,ke/j.locationSize,x,we,ke*oe,ke/j.locationSize*Ce*oe,lt)}}else if(X!==void 0){let we=X[ee];if(we!==void 0)switch(we.length){case 2:i.vertexAttrib2fv(j.location,we);break;case 3:i.vertexAttrib3fv(j.location,we);break;case 4:i.vertexAttrib4fv(j.location,we);break;default:i.vertexAttrib1fv(j.location,we)}}}}b()}function R(){H();for(let G in n){let z=n[G];for(let N in z){let V=z[N];for(let q in V){let $=V[q];for(let X in $)f($[X].object),delete $[X];delete V[q]}}delete n[G]}}function T(G){if(n[G.id]===void 0)return;let z=n[G.id];for(let N in z){let V=z[N];for(let q in V){let $=V[q];for(let X in $)f($[X].object),delete $[X];delete V[q]}}delete n[G.id]}function d(G){for(let z in n){let N=n[z];for(let V in N){let q=N[V];if(q[G.id]===void 0)continue;let $=q[G.id];for(let X in $)f($[X].object),delete $[X];delete q[G.id]}}}function S(G){for(let z in n){let N=n[z],V=G.isInstancedMesh===!0?G.id:0,q=N[V];if(q!==void 0){for(let $ in q){let X=q[$];for(let ee in X)f(X[ee].object),delete X[ee];delete q[$]}delete N[V],Object.keys(N).length===0&&delete n[z]}}}function H(){U(),o=!0,r!==s&&(r=s,h(r.object))}function U(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:H,resetDefaultState:U,dispose:R,releaseStatesOfGeometry:T,releaseStatesOfObject:S,releaseStatesOfProgram:d,initAttributes:w,enableAttribute:v,disableUnusedAttributes:b}}function u_(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,f){f!==0&&(i.drawArraysInstanced(n,l,h,f),t.update(h,n,f))}function a(l,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,f);let p=0;for(let m=0;m<f;m++)p+=h[m];t.update(p,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function f_(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let d=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(d){return!(d!==Wi&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(d){let S=d===vi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(d!==li&&d!==ii&&!S&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(d){if(d==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp",f=l(h);f!==h&&(_t("WebGLRenderer:",h,"not supported, using",f,"instead."),h=f);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&_t("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&_t("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=i.getParameter(i.MAX_TEXTURE_SIZE),v=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),_=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),P=i.getParameter(i.MAX_VARYING_VECTORS),C=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:h,logarithmicDepthBuffer:p,reversedDepthBuffer:u,maxTextures:m,maxVertexTextures:g,maxTextureSize:w,maxCubemapSize:v,maxAttributes:_,maxVertexUniforms:b,maxVaryings:P,maxFragmentUniforms:C,maxSamples:R,samples:T}}function d_(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Bi,a=new Rt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){let m=u.length!==0||p||n!==0||s;return s=p,n=u.length,m},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,p){t=f(u,p,0)},this.setState=function(u,p,m){let g=u.clippingPlanes,w=u.clipIntersection,v=u.clipShadows,_=i.get(u);if(!s||g===null||g.length===0||r&&!v)r?f(null):h();else{let b=r?0:n,P=b*4,C=_.clippingState||null;l.value=C,C=f(g,p,P,m);for(let R=0;R!==P;++R)C[R]=t[R];_.clippingState=C,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=b}};function h(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function f(u,p,m,g){let w=u!==null?u.length:0,v=null;if(w!==0){if(v=l.value,g!==!0||v===null){let _=m+w*4,b=p.matrixWorldInverse;a.getNormalMatrix(b),(v===null||v.length<_)&&(v=new Float32Array(_));for(let P=0,C=m;P!==w;++P,C+=4)o.copy(u[P]).applyMatrix4(b,a),o.normal.toArray(v,C),v[C+3]=o.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=w,e.numIntersection=0,v}}var sp=256,p_=3,m_=20,wp=256,Ep=16,g_=3,x_=new Z,y_=new at,Ih=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Rh(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=x_}=r,l=this._renderer;this._setSize(o);let h=this._allocateTarget(),f=this._getSourceTarget(!0);t>0&&(f.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,p=l.autoClearColor,m=l.autoClearDepth,g=l.autoClearStencil,w=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,w===null&&(e.background=l.getClearColor(y_));let v=new Oo(n,s,f);return v.position.copy(a),v.update(l,e),l.autoClear=u,l.autoClearColor=p,l.autoClearDepth=m,l.autoClearStencil=g,e.background=w,t>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(h,t)),this._applyPMREM(h),h}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(sp,Qa(e))}_fromTexture(e,t){e.mapping===Rs||e.mapping===tr?this._setSize(e.image.length===0?sp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Ch(e,!1,!1),n=Math.log2(e)-p_;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ch(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=__(),this._integrationMaterial=v_());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Ep);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-g_)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(wp*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=M_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function __(){return Go("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${wp}u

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
	`)}function v_(){return Go("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ep}},`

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
	`)}function M_(){return Go("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${m_}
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
	`)}function S_(i){let e=new WeakMap,t=new WeakMap,n=null;function s(p,m=!1){return p==null?null:m?o(p):r(p)}function r(p){if(p&&p.isTexture){let m=p.mapping;if(m===Xa||m===qa)if(e.has(p)){let g=e.get(p).texture;return a(g,p.mapping)}else{let g=p.image;if(g&&g.height>0){let w=new nl(g.height);return w.fromEquirectangularTexture(i,p),e.set(p,w),p.addEventListener("dispose",h),a(w.texture,p.mapping)}else return null}}return p}function o(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let m=p.mapping,g=m===Xa||m===qa,w=m===Rs||m===tr;if(g||w){let v=t.get(p),_=v!==void 0?v.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==_)return n===null&&(n=new Ih(i)),v=g?n.fromEquirectangular(p,v):n.fromCubemap(p,v),v.texture.pmremVersion=p.pmremVersion,t.set(p,v),v.texture;if(v!==void 0)return v.texture;{let b=p.image;return g&&b&&b.height>0||w&&b&&l(b)?(n===null&&(n=new Ih(i)),v=g?n.fromEquirectangular(p):n.fromCubemap(p),v.texture.pmremVersion=p.pmremVersion,t.set(p,v),p.addEventListener("dispose",f),v.texture):null}}}return p}function a(p,m){return m===Xa?p.mapping=Rs:m===qa&&(p.mapping=tr),p}function l(p){let m=0,g=6;for(let w=0;w<g;w++)p[w]!==void 0&&m++;return m===g}function h(p){let m=p.target;m.removeEventListener("dispose",h);let g=e.get(m);g!==void 0&&(e.delete(m),g.dispose())}function f(p){let m=p.target;m.removeEventListener("dispose",f);let g=t.get(m);g!==void 0&&(t.delete(m),g.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function b_(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&es("WebGLRenderer: "+n+" extension not supported."),s}}}function w_(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let v in g.attributes)e.remove(g.attributes[v]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let w=r.get(g);w&&(e.remove(w),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function h(g,w){return s[w.id]!==void 0||(w.addEventListener("dispose",a),s[w.id]=new WeakRef(w),o.register(w,w.id,w),t.memory.geometries++),w}function f(g){let w=g.attributes;for(let v in w)e.update(w[v],i.ARRAY_BUFFER)}function u(g){let w=g.index,v=g.attributes.position,_=0;if(v===void 0)return;let b=w!==null?w.count:v.count-1,P=v.count>=65535?Io:Co,C=new P(Math.ceil(b/3)*6,1),R=C.array;if(w!==null){let d=w.array;_=w.version;for(let S=0,H=0;S<b;S+=3){let U=d[S+0],G=d[S+1],z=d[S+2];R[H++]=U,R[H++]=G,R[H++]=G,R[H++]=z,R[H++]=z,R[H++]=U}}else{_=v.version;for(let d=0,S=0;d<b;d+=3){let H=d+0,U=d+1,G=d+2;R[S++]=H,R[S++]=U,R[S++]=U,R[S++]=G,R[S++]=G,R[S++]=H}}C.version=_;let T=r.get(g);T&&e.remove(T),r.set(g,C)}function p(g){let w=r.get(g);if(w){let v=g.index;v!==null&&w.version<v.version&&u(g)}else u(g);return r.get(g)}function m(){for(let g in s){let w=s[g].deref();w!==void 0&&l(w)}}return{get:h,update:f,getWireframeAttribute:p,dispose:m}}function E_(i,e,t){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,p){i.drawElements(n,p,r,u*o),t.update(p,n,1)}function h(u,p,m){m!==0&&(i.drawElementsInstanced(n,p,r,u*o,m),t.update(p,n,m))}function f(u,p,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,u,0,m);let w=0;for(let v=0;v<m;v++)w+=p[v];t.update(w,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=h,this.renderMultiDraw=f}function T_(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:yt("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function A_(i,e,t){let n=new WeakMap,s=new en;function r(o,a,l){let h=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=f!==void 0?f.length:0,p=n.get(a);if(p===void 0||p.count!==u){let H=function(){d.dispose(),n.delete(a),a.removeEventListener("dispose",H)};p!==void 0&&p.texture.dispose();let m=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,w=a.morphAttributes.color!==void 0,v=a.morphAttributes.position||[],_=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],P=0;m===!0&&(P=1),g===!0&&(P=2),w===!0&&(P=3);let C=a.attributes.position.count*P,R=1;C>e.maxTextureSize&&(R=Math.ceil(C/e.maxTextureSize),C=e.maxTextureSize);let T=new Float32Array(C*R*4*u),d=new wa(T,C,R,u);d.type=ii,d.needsUpdate=!0;let S=P*4;for(let U=0;U<u;U++){let G=v[U],z=_[U],N=b[U],V=C*R*4*U;for(let q=0;q<G.count;q++){let $=q*S;m===!0&&(s.fromBufferAttribute(G,q),T[V+$+0]=s.x,T[V+$+1]=s.y,T[V+$+2]=s.z,T[V+$+3]=0),g===!0&&(s.fromBufferAttribute(z,q),T[V+$+4]=s.x,T[V+$+5]=s.y,T[V+$+6]=s.z,T[V+$+7]=0),w===!0&&(s.fromBufferAttribute(N,q),T[V+$+8]=s.x,T[V+$+9]=s.y,T[V+$+10]=s.z,T[V+$+11]=N.itemSize===4?s.w:1)}}p={count:u,texture:d,size:new Se(C,R)},n.set(a,p),a.addEventListener("dispose",H)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let m=0;for(let w=0;w<h.length;w++)m+=h[w];let g=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",h)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function R_(i,e,t,n,s){let r=new WeakMap;function o(h){let f=s.render.frame,u=h.geometry,p=e.get(h,u);if(r.get(p)!==f&&(e.update(p),r.set(p,f)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),r.get(h)!==f&&(t.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,i.ARRAY_BUFFER),r.set(h,f))),h.isSkinnedMesh){let m=h.skeleton;r.get(m)!==f&&(m.update(),r.set(m,f))}return p}function a(){r=new WeakMap}function l(h){let f=h.target;f.removeEventListener("dispose",l),n.releaseStatesOfObject(f),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:o,dispose:a}}var C_={[Hu]:"LINEAR_TONE_MAPPING",[Gu]:"REINHARD_TONE_MAPPING",[Vu]:"CINEON_TONE_MAPPING",[Wu]:"ACES_FILMIC_TONE_MAPPING",[qu]:"AGX_TONE_MAPPING",[Wa]:"NEUTRAL_TONE_MAPPING",[Xu]:"CUSTOM_TONE_MAPPING"};function I_(i,e,t,n,s,r){let o=new ni(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,h=null,f=new Sn;f.setAttribute("position",new Gt([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new Gt([0,2,0,0,2,0],2));let u=new wc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new It(f,u),m=new Va(-1,1,1,-1,0,1),g=null,w=null,v=!1,_,b=null,P=[],C=!1,R=performance.now();this.setSize=function(T,d){o.setSize(T,d),a!==null&&a.setSize(T,d),l!==null&&l.setSize(T,d);for(let S=0;S<P.length;S++){let H=P[S];H.setSize&&H.setSize(T,d)}},this.setEffects=function(T){P=T,C=P.length>0&&P[0].isRenderPass===!0;let d=o.width,S=o.height;P.length>0&&a===null&&(a=new ni(d,S,{type:vi,depthBuffer:!1,stencilBuffer:!1}),l=new ni(d,S,{type:vi,depthBuffer:!1,stencilBuffer:!1}));let H=s===!0&&P.some(U=>U.needsDepthTexture===!0);H!==(o.depthTexture!==null)&&(H===!0&&h===null&&(h=new Hi(d,S),r===!0&&(h.format=ss,h.type=Fr)),o.dispose(),o.depthTexture=H?h:null,o.resolveDepthBuffer=H,o.storeMultisampledDepthBuffer=H);for(let U=0;U<P.length;U++){let G=P[U];G.setSize&&G.setSize(d,S),H&&G.needsDepthTexture===!0&&G.setDepthTexture&&G.setDepthTexture(h)}},this.begin=function(T,d){if(v||T.toneMapping===is&&P.length===0)return!1;if(b=d,d!==null){let S=d.width,H=d.height;(o.width!==S||o.height!==H)&&this.setSize(S,H)}return C===!1&&T.setRenderTarget(o),_=T.toneMapping,T.toneMapping=is,!0},this.hasRenderPass=function(){return C},this.end=function(T){T.toneMapping=_,v=!0;let d=performance.now(),S=(d-R)/1e3;R=d;let H=o,U=a;for(let G=0;G<P.length;G++){let z=P[G];z.enabled!==!1&&(z.render(T,U,H,S),z.needsSwap!==!1&&(H=U,U=U===a?l:a))}if(g!==T.outputColorSpace||w!==T.toneMapping){g=T.outputColorSpace,w=T.toneMapping,u.defines={},Ht.getTransfer(g)===$t&&(u.defines.SRGB_TRANSFER="");let G=C_[w];G&&(u.defines[G]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=H.texture,T.setRenderTarget(b),T.render(p,m),b=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h!==null&&h.dispose(),f.dispose(),u.dispose()}}var Tp=new ti,Ap=new Hi(1,1),Rp=new Ia(1),Cp=new wa,Ip=new mc,Pp=new Ca,rp=[],op=[],ap=new Float32Array(16),lp=new Float32Array(9),cp=new Float32Array(4);function Vo(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=rp[s];if(r===void 0&&(r=new Float32Array(s),rp[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Nn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Un(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Lh(i,e){let t=op[e];t===void 0&&(t=new Int32Array(e),op[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function P_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function L_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nn(t,e))return;i.uniform2fv(this.addr,e),Un(t,e)}}function D_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Nn(t,e))return;i.uniform3fv(this.addr,e),Un(t,e)}}function N_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nn(t,e))return;i.uniform4fv(this.addr,e),Un(t,e)}}function U_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Nn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Un(t,e)}else{if(Nn(t,n))return;cp.set(n),i.uniformMatrix2fv(this.addr,!1,cp),Un(t,n)}}function F_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Nn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Un(t,e)}else{if(Nn(t,n))return;lp.set(n),i.uniformMatrix3fv(this.addr,!1,lp),Un(t,n)}}function O_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Nn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Un(t,e)}else{if(Nn(t,n))return;ap.set(n),i.uniformMatrix4fv(this.addr,!1,ap),Un(t,n)}}function z_(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function k_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nn(t,e))return;i.uniform2iv(this.addr,e),Un(t,e)}}function B_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nn(t,e))return;i.uniform3iv(this.addr,e),Un(t,e)}}function H_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nn(t,e))return;i.uniform4iv(this.addr,e),Un(t,e)}}function G_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function V_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nn(t,e))return;i.uniform2uiv(this.addr,e),Un(t,e)}}function W_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nn(t,e))return;i.uniform3uiv(this.addr,e),Un(t,e)}}function X_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nn(t,e))return;i.uniform4uiv(this.addr,e),Un(t,e)}}function Dh(i){return i.version===0&&(i.compareFunction=sf,i.needsUpdate=!0),i}function q_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Dh(Ap):r=Tp,t.setTexture2D(e||r,s)}function Y_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Ip,s)}function Z_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Dh(Rp):r=Pp,t.setTextureCube(e||r,s)}function J_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Cp,s)}function $_(i){switch(i){case 5126:return P_;case 35664:return L_;case 35665:return D_;case 35666:return N_;case 35674:return U_;case 35675:return F_;case 35676:return O_;case 5124:case 35670:return z_;case 35667:case 35671:return k_;case 35668:case 35672:return B_;case 35669:case 35673:return H_;case 5125:return G_;case 36294:return V_;case 36295:return W_;case 36296:return X_;case 35678:case 36198:case 36298:case 36306:case 35682:return q_;case 35679:case 36299:case 36307:return Y_;case 35680:case 36300:case 36308:case 36293:return Z_;case 36289:case 36303:case 36311:case 36292:return J_}}function j_(i,e){i.uniform1fv(this.addr,e)}function K_(i,e){let t=Vo(e,this.size,2);i.uniform2fv(this.addr,t)}function Q_(i,e){let t=Vo(e,this.size,3);i.uniform3fv(this.addr,t)}function ev(i,e){let t=Vo(e,this.size,4);i.uniform4fv(this.addr,t)}function tv(i,e){let t=Vo(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function nv(i,e){let t=Vo(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function iv(i,e){let t=Vo(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function sv(i,e){i.uniform1iv(this.addr,e)}function rv(i,e){i.uniform2iv(this.addr,e)}function ov(i,e){i.uniform3iv(this.addr,e)}function av(i,e){i.uniform4iv(this.addr,e)}function lv(i,e){i.uniform1uiv(this.addr,e)}function cv(i,e){i.uniform2uiv(this.addr,e)}function hv(i,e){i.uniform3uiv(this.addr,e)}function uv(i,e){i.uniform4uiv(this.addr,e)}function fv(i,e,t){let n=this.cache,s=e.length,r=Lh(t,s);Nn(n,r)||(i.uniform1iv(this.addr,r),Un(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Dh(Ap):o=Tp;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function dv(i,e,t){let n=this.cache,s=e.length,r=Lh(t,s);Nn(n,r)||(i.uniform1iv(this.addr,r),Un(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Ip,r[o])}function pv(i,e,t){let n=this.cache,s=e.length,r=Lh(t,s);Nn(n,r)||(i.uniform1iv(this.addr,r),Un(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Dh(Rp):o=Pp;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function mv(i,e,t){let n=this.cache,s=e.length,r=Lh(t,s);Nn(n,r)||(i.uniform1iv(this.addr,r),Un(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Cp,r[o])}function gv(i){switch(i){case 5126:return j_;case 35664:return K_;case 35665:return Q_;case 35666:return ev;case 35674:return tv;case 35675:return nv;case 35676:return iv;case 5124:case 35670:return sv;case 35667:case 35671:return rv;case 35668:case 35672:return ov;case 35669:case 35673:return av;case 5125:return lv;case 36294:return cv;case 36295:return hv;case 36296:return uv;case 35678:case 36198:case 36298:case 36306:case 35682:return fv;case 35679:case 36299:case 36307:return dv;case 35680:case 36300:case 36308:case 36293:return pv;case 36289:case 36303:case 36311:case 36292:return mv}}var Sf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=$_(t.type)}},bf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=gv(t.type)}},wf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},_f=/(\w+)(\])?(\[|\.)?/g;function hp(i,e){i.seq.push(e),i.map[e.id]=e}function xv(i,e,t){let n=i.name,s=n.length;for(_f.lastIndex=0;;){let r=_f.exec(n),o=_f.lastIndex,a=r[1],l=r[2]==="]",h=r[3];if(l&&(a=a|0),h===void 0||h==="["&&o+2===s){hp(t,h===void 0?new Sf(a,i,e):new bf(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new wf(a),hp(t,u)),t=u}}}var Ho=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);xv(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function up(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var yv=37297,_v=0;function vv(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var fp=new Rt;function Mv(i){Ht._getMatrix(fp,Ht.workingColorSpace,i);let e=`mat3( ${fp.elements.map(t=>t.toFixed(4))} )`;switch(Ht.getTransfer(i)){case Sa:return[e,"LinearTransferOETF"];case $t:return[e,"sRGBTransferOETF"];default:return _t("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function dp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+vv(i.getShaderSource(e),a)}else return r}function Sv(i,e){let t=Mv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var bv={[Hu]:"Linear",[Gu]:"Reinhard",[Vu]:"Cineon",[Wu]:"ACESFilmic",[qu]:"AgX",[Wa]:"Neutral",[Xu]:"Custom"};function wv(i,e){let t=bv[e];return t===void 0?(_t("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ah=new Z;function Ev(){Ht.getLuminanceCoefficients(Ah);let i=Ah.x.toFixed(4),e=Ah.y.toFixed(4),t=Ah.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Tv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(tl).join(`
`)}function Av(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Rv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function tl(i){return i!==""}function pp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function mp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Cv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ef(i){return i.replace(Cv,Iv)}function Iv(i,e){let t=Ot[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Ef(t)}var Pv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gp(i){return i.replace(Pv,Lv)}function Lv(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function xp(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Dv={[Lr]:"SHADOWMAP_TYPE_PCF",[zo]:"SHADOWMAP_TYPE_VSM"};function Nv(i){return Dv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Uv={[tr]:"ENVMAP_MODE_REFRACTION"};function Fv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Uv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ov={[Bu]:"ENVMAP_BLENDING_MULTIPLY",[C0]:"ENVMAP_BLENDING_MIX",[I0]:"ENVMAP_BLENDING_ADD"};function zv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Ov[i.combine]||"ENVMAP_BLENDING_NONE"}function kv(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Nv(t),h=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=Fv(t),u=zv(t),p=Tv(t),m=Av(r),g=s.createProgram(),w,v,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(w=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(tl).join(`
`),w.length>0&&(w+=`
`),v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(tl).join(`
`),v.length>0&&(v+=`
`)):(w=[xp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(tl).join(`
`),v=[xp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==is?"#define TONE_MAPPING":"",t.toneMapping!==is?Ot.tonemapping_pars_fragment:"",t.toneMapping!==is?wv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ot.colorspace_pars_fragment,Sv("linearToOutputTexel",t.outputColorSpace),Ev(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(tl).join(`
`)),o=Ef(o),o=pp(o,t),o=mp(o,t),a=Ef(a),a=pp(a,t),a=mp(a,t),o=gp(o),a=gp(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,w=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+w,v=["#define varying in",t.glslVersion===rf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===rf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let b=_+w+o,P=_+v+a,C=up(s,s.VERTEX_SHADER,b),R=up(s,s.FRAGMENT_SHADER,P);s.attachShader(g,C),s.attachShader(g,R),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function T(U){if(i.debug.checkShaderErrors){let G=s.getProgramInfoLog(g)||"",z=s.getShaderInfoLog(C)||"",N=s.getShaderInfoLog(R)||"",V=G.trim(),q=z.trim(),$=N.trim(),X=!0,ee=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,C,R);else{let j=dp(s,C,"vertex"),Q=dp(s,R,"fragment");yt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+V+`
`+j+`
`+Q)}else V!==""?_t("WebGLProgram: Program Info Log:",V):(q===""||$==="")&&(ee=!1);ee&&(U.diagnostics={runnable:X,programLog:V,vertexShader:{log:q,prefix:w},fragmentShader:{log:$,prefix:v}})}s.deleteShader(C),s.deleteShader(R),d=new Ho(s,g),S=Rv(s,g)}let d;this.getUniforms=function(){return d===void 0&&T(this),d};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let H=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return H===!1&&(H=s.getProgramParameter(g,yv)),H},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=_v++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=C,this.fragmentShader=R,this}var Bv=0,Tf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Af(e),t.set(e,n)),n}},Af=class{constructor(e){this.id=Bv++,this.code=e,this.usedTimes=0}};function Hv(i){return i===nr||i===ja||i===Ka}function Gv(i,e,t,n,s,r){let o=new To,a=new Tf,l=new Set,h=[],f=new Map,u=n.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(d){return l.add(d),d===0?"uv":`uv${d}`}function g(d,S,H,U,G,z){let N=U.fog,V=G.geometry,q=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?U.environment:null,$=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,X=e.get(d.envMap||q,$),ee=p[d.type],j=n.precision;d.precision!==null&&(j=n.getMaxPrecision(d.precision),j!==d.precision&&_t("WebGLProgram.getParameters:",d.precision,"not supported, using",j,"instead."));let Q=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,we=Q!==void 0?Q.length:0,ke=0;V.morphAttributes.position!==void 0&&(ke=1),V.morphAttributes.normal!==void 0&&(ke=2),V.morphAttributes.color!==void 0&&(ke=3);let ue,E,x,oe;if(ee){let Xe=os[ee];ue=Xe.vertexShader,E=Xe.fragmentShader}else{ue=d.vertexShader,E=d.fragmentShader;let Xe=a.getVertexShaderStage(d),Lt=a.getFragmentShaderStage(d);a.update(d,Xe,Lt),x=Xe.id,oe=Lt.id}let lt=i.getRenderTarget(),Ce=i.state.buffers.depth.getReversed(),st=G.isInstancedMesh===!0,Bt=G.isBatchedMesh===!0,ft=!!d.map,St=!!d.matcap,bt=!!X,pe=bt&&X.isPMREMTexture===!0,Le=!!d.aoMap,Ee=!!d.lightMap,Ze=!!d.bumpMap&&d.wireframe===!1,Ue=!!d.normalMap,Ve=!!d.displacementMap,$e=!!d.emissiveMap,nt=!!d.metalnessMap,gt=!!d.roughnessMap,Pt=d.anisotropy>0,J=d.clearcoat>0,vn=d.diffuseRoughness>0,Nt=d.dispersion>0,At=d.retroreflectivity>0,Ie=d.iridescence>0,Vt=d.sheen>0,me=d.transmission>0,Be=Pt&&!!d.anisotropyMap,O=J&&!!d.clearcoatMap,A=J&&!!d.clearcoatNormalMap,ie=J&&!!d.clearcoatRoughnessMap,ve=vn&&!!d.diffuseRoughnessMap,de=Ie&&!!d.iridescenceMap,Fe=Ie&&!!d.iridescenceThicknessMap,He=Vt&&!!d.sheenColorMap,ce=Vt&&!!d.sheenRoughnessMap,he=!!d.specularMap,Oe=!!d.specularColorMap,je=!!d.specularIntensityMap,W=me&&!!d.transmissionMap,le=me&&!!d.thicknessMap,Me=!!d.gradientMap,Te=!!d.alphaMap,De=d.alphaTest>0,We=!!d.alphaHash,xt=!!d.extensions,ge=is;d.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(ge=i.toneMapping);let Ge=pe?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,rt={shaderID:ee,shaderType:d.type,shaderName:d.name,vertexShader:ue,fragmentShader:E,defines:d.defines,customVertexShaderID:x,customFragmentShaderID:oe,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:j,batching:Bt,batchingColor:Bt&&G._colorsTexture!==null,instancing:st,instancingColor:st&&G.instanceColor!==null,instancingMorph:st&&G.morphTexture!==null,outputColorSpace:lt===null?i.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:Ht.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:ft,matcap:St,envMap:bt,envMapMode:bt&&X.mapping,envMapPMREM:pe,envMapMaxLod:pe?Ge.length-1:null,envMapSize:pe?Ge[0].width:null,aoMap:Le,lightMap:Ee,bumpMap:Ze,normalMap:Ue,displacementMap:Ve,emissiveMap:$e,normalMapObjectSpace:Ue&&d.normalMapType===D0,normalMapTangentSpace:Ue&&d.normalMapType===wh,packedNormalMap:Ue&&d.normalMapType===wh&&Hv(d.normalMap.format),metalnessMap:nt,roughnessMap:gt,anisotropy:Pt,anisotropyMap:Be,clearcoat:J,clearcoatMap:O,clearcoatNormalMap:A,clearcoatRoughnessMap:ie,diffuseRoughness:vn,diffuseRoughnessMap:ve,dispersion:Nt,retroreflection:At,iridescence:Ie,iridescenceMap:de,iridescenceThicknessMap:Fe,sheen:Vt,sheenColorMap:He,sheenRoughnessMap:ce,specularMap:he,specularColorMap:Oe,specularIntensityMap:je,transmission:me,transmissionMap:W,thicknessMap:le,gradientMap:Me,opaque:d.transparent===!1&&d.blending===ko&&d.alphaToCoverage===!1,alphaMap:Te,alphaTest:De,alphaHash:We,combine:d.combine,mapUv:ft&&m(d.map.channel),aoMapUv:Le&&m(d.aoMap.channel),lightMapUv:Ee&&m(d.lightMap.channel),bumpMapUv:Ze&&m(d.bumpMap.channel),normalMapUv:Ue&&m(d.normalMap.channel),displacementMapUv:Ve&&m(d.displacementMap.channel),emissiveMapUv:$e&&m(d.emissiveMap.channel),metalnessMapUv:nt&&m(d.metalnessMap.channel),roughnessMapUv:gt&&m(d.roughnessMap.channel),anisotropyMapUv:Be&&m(d.anisotropyMap.channel),clearcoatMapUv:O&&m(d.clearcoatMap.channel),clearcoatNormalMapUv:A&&m(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ie&&m(d.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ve&&m(d.diffuseRoughnessMap.channel),iridescenceMapUv:de&&m(d.iridescenceMap.channel),iridescenceThicknessMapUv:Fe&&m(d.iridescenceThicknessMap.channel),sheenColorMapUv:He&&m(d.sheenColorMap.channel),sheenRoughnessMapUv:ce&&m(d.sheenRoughnessMap.channel),specularMapUv:he&&m(d.specularMap.channel),specularColorMapUv:Oe&&m(d.specularColorMap.channel),specularIntensityMapUv:je&&m(d.specularIntensityMap.channel),transmissionMapUv:W&&m(d.transmissionMap.channel),thicknessMapUv:le&&m(d.thicknessMap.channel),alphaMapUv:Te&&m(d.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(Ue||Pt),vertexNormals:!!V.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!V.attributes.uv&&(ft||Te),fog:!!N,useFog:d.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||V.attributes.normal===void 0&&Ue===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Ce,skinning:G.isSkinnedMesh===!0,hasPositionAttribute:V.attributes.position!==void 0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:we,morphTextureStride:ke,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:z.filter(Xe=>Xe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:d.dithering,shadowMapEnabled:i.shadowMap.enabled&&H.length>0,shadowMapType:i.shadowMap.type,toneMapping:ge,decodeVideoTexture:ft&&d.map.isVideoTexture===!0&&Ht.getTransfer(d.map.colorSpace)===$t,decodeVideoTextureEmissive:$e&&d.emissiveMap.isVideoTexture===!0&&Ht.getTransfer(d.emissiveMap.colorSpace)===$t,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===jt,flipSided:d.side===Hn,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:xt&&d.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(xt&&d.extensions.multiDraw===!0||Bt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return rt.vertexUv1s=l.has(1),rt.vertexUv2s=l.has(2),rt.vertexUv3s=l.has(3),l.clear(),rt}function w(d){let S=[];if(d.shaderID?S.push(d.shaderID):(S.push(d.customVertexShaderID),S.push(d.customFragmentShaderID)),d.defines!==void 0)for(let H in d.defines)S.push(H),S.push(d.defines[H]);return d.isRawShaderMaterial===!1&&(v(S,d),_(S,d)),S.push(d.customProgramCacheKey),S.join()}function v(d,S){d.push(S.precision),d.push(S.outputColorSpace),d.push(S.envMapMode),d.push(S.envMapPMREM),d.push(S.envMapMaxLod),d.push(S.envMapSize),d.push(S.mapUv),d.push(S.alphaMapUv),d.push(S.lightMapUv),d.push(S.aoMapUv),d.push(S.bumpMapUv),d.push(S.normalMapUv),d.push(S.displacementMapUv),d.push(S.emissiveMapUv),d.push(S.metalnessMapUv),d.push(S.roughnessMapUv),d.push(S.anisotropyMapUv),d.push(S.clearcoatMapUv),d.push(S.clearcoatNormalMapUv),d.push(S.clearcoatRoughnessMapUv),d.push(S.diffuseRoughnessMapUv),d.push(S.iridescenceMapUv),d.push(S.iridescenceThicknessMapUv),d.push(S.sheenColorMapUv),d.push(S.sheenRoughnessMapUv),d.push(S.specularMapUv),d.push(S.specularColorMapUv),d.push(S.specularIntensityMapUv),d.push(S.transmissionMapUv),d.push(S.thicknessMapUv),d.push(S.combine),d.push(S.fogExp2),d.push(S.sizeAttenuation),d.push(S.morphTargetsCount),d.push(S.numSunLights),d.push(S.numDirLights),d.push(S.numPointLights),d.push(S.numSpotLights),d.push(S.numSpotLightMaps),d.push(S.numHemiLights),d.push(S.numRectAreaLights),d.push(S.numSunLightShadows),d.push(S.numDirLightShadows),d.push(S.numPointLightShadows),d.push(S.numSpotLightShadows),d.push(S.numSpotLightShadowsWithMaps),d.push(S.numLightProbeGrids),d.push(S.shadowMapType),d.push(S.toneMapping),d.push(S.numClippingPlanes),d.push(S.numClipIntersection),d.push(S.depthPacking)}function _(d,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),d.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),d.push(o.mask)}function b(d){let S=p[d.type],H;if(S){let U=os[S];H=K0.clone(U.uniforms)}else H=d.uniforms;return H}function P(d,S){let H=f.get(S);return H!==void 0?++H.usedTimes:(H=new kv(i,S,d,s),h.push(H),f.set(S,H)),H}function C(d){if(--d.usedTimes===0){let S=h.indexOf(d);h[S]=h[h.length-1],h.pop(),f.delete(d.cacheKey),d.destroy()}}function R(d){a.remove(d)}function T(){a.dispose()}return{getParameters:g,getProgramCacheKey:w,getUniforms:b,acquireProgram:P,releaseProgram:C,releaseShaderCache:R,programs:h,dispose:T}}function Vv(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Wv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function yp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function _p(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(p){let m=0;return p.isInstancedMesh&&(m+=2),p.isSkinnedMesh&&(m+=1),m}function a(p,m,g,w,v,_){let b=i[e];return b===void 0?(b={id:p.id,object:p,geometry:m,material:g,materialVariant:o(p),groupOrder:w,renderOrder:p.renderOrder,z:v,group:_},i[e]=b):(b.id=p.id,b.object=p,b.geometry=m,b.material=g,b.materialVariant=o(p),b.groupOrder=w,b.renderOrder=p.renderOrder,b.z=v,b.group=_),e++,b}function l(p,m,g,w,v,_,b){b.reversedDepth===!0&&(v=-v);let P=a(p,m,g,w,v,_);g.transmission>0?n.push(P):g.transparent===!0?s.push(P):t.push(P)}function h(p,m,g,w,v,_){let b=a(p,m,g,w,v,_);g.transmission>0?n.unshift(b):g.transparent===!0?s.unshift(b):t.unshift(b)}function f(p,m){t.length>1&&t.sort(p||Wv),n.length>1&&n.sort(m||yp),s.length>1&&s.sort(m||yp)}function u(){for(let p=e,m=i.length;p<m;p++){let g=i[p];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:h,finish:u,sort:f}}function Xv(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new _p,i.set(n,[o])):s>=r.length?(o=new _p,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function qv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new Z,color:new at};break;case"SpotLight":t={position:new Z,direction:new Z,color:new at,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Z,color:new at,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Z,skyColor:new at,groundColor:new at};break;case"RectAreaLight":t={color:new at,position:new Z,halfWidth:new Z,halfHeight:new Z};break}return i[e.id]=t,t}}}function Yv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Zv=0;function Jv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function $v(i){let e=new qv,t=Yv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new Z,r=new qt,o=new qt;function a(h){let f=0,u=0,p=0,m=0,g=0,w=0,v=0,_=0,b=0,P=0,C=0,R=0,T=0,d=0,S=0,H=0;h.sort(Jv);for(let G=0,z=h.length;G<z;G++){let N=h[G],V=N.color,q=N.intensity,$=N.distance,X=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===nr?X=N.shadow.map.texture:X=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)f+=V.r*q,u+=V.g*q,p+=V.b*q;else if(N.isSunLight){let ee=e.get(N);if(ee.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let j=N.shadow,Q=t.get(N);Q.shadowIntensity=j.intensity,Q.shadowBias=j.bias,Q.shadowNormalBias=j.normalBias,Q.shadowRadius=j.radius,Q.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),n.sunShadow[g]=Q,n.sunShadowMap[g]=X;let we=j.getViewportCount();for(let ke=0;ke<we;ke++)n.sunShadowMatrix[w+ke]=j.getMatrix(ke),n.sunShadowCascade[w+ke]=j._cascadeData[ke];w+=we,g++}n.sun[m]=ee,m++}else if(N.isDirectionalLight){let ee=e.get(N);if(ee.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let j=N.shadow,Q=t.get(N);Q.shadowIntensity=j.intensity,Q.shadowBias=j.bias,Q.shadowNormalBias=j.normalBias,Q.shadowRadius=j.radius,Q.shadowMapSize=j.mapSize,n.directionalShadow[v]=Q,n.directionalShadowMap[v]=X,n.directionalShadowMatrix[v]=N.shadow.matrix,R++}n.directional[v]=ee,v++}else if(N.isSpotLight){let ee=e.get(N);ee.position.setFromMatrixPosition(N.matrixWorld),ee.color.copy(V).multiplyScalar(q),ee.distance=$,ee.coneCos=Math.cos(N.angle),ee.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),ee.decay=N.decay,n.spot[b]=ee;let j=N.shadow;if(N.map&&(n.spotLightMap[S]=N.map,S++,j.updateMatrices(N),N.castShadow&&H++),n.spotLightMatrix[b]=j.matrix,N.castShadow){let Q=t.get(N);Q.shadowIntensity=j.intensity,Q.shadowBias=j.bias,Q.shadowNormalBias=j.normalBias,Q.shadowRadius=j.radius,Q.shadowMapSize=j.mapSize,n.spotShadow[b]=Q,n.spotShadowMap[b]=X,d++}b++}else if(N.isRectAreaLight){let ee=e.get(N);ee.color.copy(V).multiplyScalar(q),ee.halfWidth.set(N.width*.5,0,0),ee.halfHeight.set(0,N.height*.5,0),n.rectArea[P]=ee,P++}else if(N.isPointLight){let ee=e.get(N);if(ee.color.copy(N.color).multiplyScalar(N.intensity),ee.distance=N.distance,ee.decay=N.decay,N.castShadow){let j=N.shadow,Q=t.get(N);Q.shadowIntensity=j.intensity,Q.shadowBias=j.bias,Q.shadowNormalBias=j.normalBias,Q.shadowRadius=j.radius,Q.shadowMapSize=j.mapSize,Q.shadowCameraNear=j.camera.near,Q.shadowCameraFar=j.camera.far,n.pointShadow[_]=Q,n.pointShadowMap[_]=X,n.pointShadowMatrix[_]=N.shadow.matrix,T++}n.point[_]=ee,_++}else if(N.isHemisphereLight){let ee=e.get(N);ee.skyColor.copy(N.color).multiplyScalar(q),ee.groundColor.copy(N.groundColor).multiplyScalar(q),n.hemi[C]=ee,C++}}P>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Je.LTC_FLOAT_1,n.rectAreaLTC2=Je.LTC_FLOAT_2):(n.rectAreaLTC1=Je.LTC_HALF_1,n.rectAreaLTC2=Je.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=u,n.ambient[2]=p;let U=n.hash;(U.sunLength!==m||U.directionalLength!==v||U.pointLength!==_||U.spotLength!==b||U.rectAreaLength!==P||U.hemiLength!==C||U.numSunShadows!==g||U.numDirectionalShadows!==R||U.numPointShadows!==T||U.numSpotShadows!==d||U.numSpotMaps!==S)&&(n.sun.length=m,n.directional.length=v,n.spot.length=b,n.rectArea.length=P,n.point.length=_,n.hemi.length=C,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=w,n.sunShadowCascade.length=w,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=d,n.spotShadowMap.length=d,n.spotLightMatrix.length=d+S-H,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=H,U.sunLength=m,U.directionalLength=v,U.pointLength=_,U.spotLength=b,U.rectAreaLength=P,U.hemiLength=C,U.numSunShadows=g,U.numDirectionalShadows=R,U.numPointShadows=T,U.numSpotShadows=d,U.numSpotMaps=S,n.version=Zv++)}function l(h,f){let u=0,p=0,m=0,g=0,w=0,v=0,_=f.matrixWorldInverse;for(let b=0,P=h.length;b<P;b++){let C=h[b];if(C.isSunLight){let R=n.sun[u];R.direction.setFromMatrixPosition(C.matrixWorld),R.direction.transformDirection(_),u++}else if(C.isDirectionalLight){let R=n.directional[p];R.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(_),p++}else if(C.isSpotLight){let R=n.spot[g];R.position.setFromMatrixPosition(C.matrixWorld),R.position.applyMatrix4(_),R.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(_),g++}else if(C.isRectAreaLight){let R=n.rectArea[w];R.position.setFromMatrixPosition(C.matrixWorld),R.position.applyMatrix4(_),o.identity(),r.copy(C.matrixWorld),r.premultiply(_),o.extractRotation(r),R.halfWidth.set(C.width*.5,0,0),R.halfHeight.set(0,C.height*.5,0),R.halfWidth.applyMatrix4(o),R.halfHeight.applyMatrix4(o),w++}else if(C.isPointLight){let R=n.point[m];R.position.setFromMatrixPosition(C.matrixWorld),R.position.applyMatrix4(_),m++}else if(C.isHemisphereLight){let R=n.hemi[v];R.direction.setFromMatrixPosition(C.matrixWorld),R.direction.transformDirection(_),v++}}}return{setup:a,setupView:l,state:n}}function vp(i){let e=new $v(i),t=[],n=[],s=[];function r(u){f.camera=u,t.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):t.push(u)}function a(u){n.push(u)}function l(){e.setup(t),s.sort((u,p)=>u.priority-p.priority||u.id-p.id)}function h(u){e.setupView(t,u)}let f={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:l,setupLightsView:h,pushLight:o,pushShadow:a}}function jv(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new vp(i),e.set(s,[a])):r>=o.length?(a=new vp(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Kv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Qv=`uniform sampler2D shadow_pass;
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
}`,e2=[new Z(1,0,0),new Z(-1,0,0),new Z(0,1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1)],t2=[new Z(0,-1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1),new Z(0,-1,0),new Z(0,-1,0)],Mp=new qt,el=new Z,vf=new Z;function n2(i,e,t){let n=new Zs,s=new Se,r=new Se,o=new en,a=new Ec,l=new Tc,h={},f=t.maxTextureSize,u={[ai]:Hn,[Hn]:ai,[jt]:jt},p=new yi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Se},radius:{value:4}},vertexShader:Kv,fragmentShader:Qv}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let g=new Sn;g.setAttribute("position",new Rn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let w=new It(g,p),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Lr;let _=this.type;this.render=function(T,d,S){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||T.length===0)return;this.type===u0&&(_t("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Lr);let H=i.getRenderTarget(),U=i.getActiveCubeFace(),G=i.getActiveMipmapLevel(),z=i.state;z.setBlending(Dr),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let N=_!==this.type;N&&d.traverse(function(V){V.material&&(Array.isArray(V.material)?V.material.forEach(q=>q.needsUpdate=!0):V.material.needsUpdate=!0)});for(let V=0,q=T.length;V<q;V++){let $=T[V],X=$.shadow;if(X===void 0){_t("WebGLShadowMap:",$,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let ee=X.getFrameExtents();s.multiply(ee),r.copy(X.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/ee.x),s.x=r.x*ee.x,X.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/ee.y),s.y=r.y*ee.y,X.mapSize.y=r.y));let j=i.state.buffers.depth.getReversed();if(X.camera._reversedDepth=j,X.map===null||N===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===zo){if($.isPointLight){_t("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new ni(s.x,s.y,{format:nr,type:vi,minFilter:ei,magFilter:ei,generateMipmaps:!1}),X.map.texture.name=$.name+".shadowMap",X.map.depthTexture=new Hi(s.x,s.y,ii),X.map.depthTexture.name=$.name+".shadowMapDepth",X.map.depthTexture.format=ts,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=mn,X.map.depthTexture.magFilter=mn}else $.isPointLight?(X.map=new nl(s.x),X.map.depthTexture=new Ia(s.x,Vi)):(X.map=new ni(s.x,s.y),X.map.depthTexture=new Hi(s.x,s.y,Vi)),X.map.depthTexture.name=$.name+".shadowMap",X.map.depthTexture.format=ts,this.type===Lr?(X.map.depthTexture.compareFunction=j?nf:tf,X.map.depthTexture.minFilter=ei,X.map.depthTexture.magFilter=ei):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=mn,X.map.depthTexture.magFilter=mn);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==s.x||X.map.height!==s.y)&&X.map.setSize(s.x,s.y);let Q=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();$.isPointLight!==!0&&X.updateMatrices($,S);let we=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:S.layers;for(let ke=0;ke<Q;ke++){let ue=X.getCamera(ke);if($.isPointLight){let E=X.camera,x=X.matrix,oe=$.distance||E.far;oe!==E.far&&(E.far=oe,E.updateProjectionMatrix()),el.setFromMatrixPosition($.matrixWorld),E.position.copy(el),vf.copy(E.position),vf.add(e2[ke]),E.up.copy(t2[ke]),E.lookAt(vf),E.updateMatrixWorld(),x.makeTranslation(-el.x,-el.y,-el.z),Mp.multiplyMatrices(E.projectionMatrix,E.matrixWorldInverse),X._frustum.setFromProjectionMatrix(Mp,E.coordinateSystem,E.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)i.setRenderTarget(X.map,ke),i.clear();else{ke===0&&(i.setRenderTarget(X.map),i.clear());let E=X.getViewport(ke);o.set(r.x*E.x,r.y*E.y,r.x*E.z,r.y*E.w),z.viewport(o)}n=X.getFrustum(ke),C(d,S,ue,$,we,this.type)}X.isPointLightShadow!==!0&&this.type===zo&&b(X,S),X.needsUpdate=!1}_=this.type,v.needsUpdate=!1,i.setRenderTarget(H,U,G)};function b(T,d){let S=e.update(w);p.defines.VSM_SAMPLES!==T.blurSamples&&(p.defines.VSM_SAMPLES=T.blurSamples,m.defines.VSM_SAMPLES=T.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),T.mapPass===null?T.mapPass=new ni(s.x,s.y,{format:nr,type:vi}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),p.uniforms.shadow_pass.value=T.map.depthTexture,p.uniforms.resolution.value.set(T.map.width,T.map.height),p.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(d,null,S,p,w,null),m.uniforms.shadow_pass.value=T.mapPass.texture,m.uniforms.resolution.value.set(T.map.width,T.map.height),m.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(d,null,S,m,w,null)}function P(T,d,S,H){let U=null,G=S.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(G!==void 0)U=G;else if(U=S.isPointLight===!0?l:a,i.localClippingEnabled&&d.clipShadows===!0&&Array.isArray(d.clippingPlanes)&&d.clippingPlanes.length!==0||d.displacementMap&&d.displacementScale!==0||d.alphaMap&&d.alphaTest>0||d.map&&d.alphaTest>0||d.alphaToCoverage===!0){let z=U.uuid,N=d.uuid,V=h[z];V===void 0&&(V={},h[z]=V);let q=V[N];q===void 0&&(q=U.clone(),V[N]=q,d.addEventListener("dispose",R)),U=q}if(U.visible=d.visible,U.wireframe=d.wireframe,H===zo?U.side=d.shadowSide!==null?d.shadowSide:d.side:U.side=d.shadowSide!==null?d.shadowSide:u[d.side],U.alphaMap=d.alphaMap,U.alphaTest=d.alphaToCoverage===!0?.5:d.alphaTest,U.map=d.map,U.clipShadows=d.clipShadows,U.clippingPlanes=d.clippingPlanes,U.clipIntersection=d.clipIntersection,U.displacementMap=d.displacementMap,U.displacementScale=d.displacementScale,U.displacementBias=d.displacementBias,U.wireframeLinewidth=d.wireframeLinewidth,U.linewidth=d.linewidth,S.isPointLight===!0&&U.isMeshDistanceMaterial===!0){let z=i.properties.get(U);z.light=S}return U}function C(T,d,S,H,U,G){if(T.visible===!1)return;if(T.layers.test(U)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&G===zo)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,T.matrixWorld);let V=e.update(T),q=T.material;if(Array.isArray(q)){let $=V.groups;for(let X=0,ee=$.length;X<ee;X++){let j=$[X],Q=q[j.materialIndex];if(Q&&Q.visible){let we=P(T,Q,H,G);T.onBeforeShadow(i,T,d,S,V,we,j),i.renderBufferDirect(S,null,V,we,T,j),T.onAfterShadow(i,T,d,S,V,we,j)}}}else if(q.visible){let $=P(T,q,H,G);T.onBeforeShadow(i,T,d,S,V,$,null),i.renderBufferDirect(S,null,V,$,T,null),T.onAfterShadow(i,T,d,S,V,$,null)}}let N=T.children;for(let V=0,q=N.length;V<q;V++)C(N[V],d,S,H,U,G)}function R(T){T.target.removeEventListener("dispose",R);for(let S in h){let H=h[S],U=T.target.uuid;U in H&&(H[U].dispose(),delete H[U])}}}function i2(i,e){function t(){let W=!1,le=new en,Me=null,Te=new en(0,0,0,0);return{setMask:function(De){Me!==De&&!W&&(i.colorMask(De,De,De,De),Me=De)},setLocked:function(De){W=De},setClear:function(De,We,xt,ge,Ge){Ge===!0&&(De*=ge,We*=ge,xt*=ge),le.set(De,We,xt,ge),Te.equals(le)===!1&&(i.clearColor(De,We,xt,ge),Te.copy(le))},reset:function(){W=!1,Me=null,Te.set(-1,0,0,0)}}}function n(){let W=!1,le=!1,Me=null,Te=null,De=null;return{setReversed:function(We){if(le!==We){let xt=e.get("EXT_clip_control");We?xt.clipControlEXT(xt.LOWER_LEFT_EXT,xt.ZERO_TO_ONE_EXT):xt.clipControlEXT(xt.LOWER_LEFT_EXT,xt.NEGATIVE_ONE_TO_ONE_EXT),le=We;let ge=De;De=null,this.setClear(ge)}},getReversed:function(){return le},setTest:function(We){We?Ce(i.DEPTH_TEST):st(i.DEPTH_TEST)},setMask:function(We){Me!==We&&!W&&(i.depthMask(We),Me=We)},setFunc:function(We){if(le&&(We=W0[We]),Te!==We){switch(We){case sc:i.depthFunc(i.NEVER);break;case rc:i.depthFunc(i.ALWAYS);break;case oc:i.depthFunc(i.LESS);break;case vo:i.depthFunc(i.LEQUAL);break;case ac:i.depthFunc(i.EQUAL);break;case lc:i.depthFunc(i.GEQUAL);break;case cc:i.depthFunc(i.GREATER);break;case hc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Te=We}},setLocked:function(We){W=We},setClear:function(We){De!==We&&(De=We,le&&(We=1-We),i.clearDepth(We))},reset:function(){W=!1,Me=null,Te=null,De=null,le=!1}}}function s(){let W=!1,le=null,Me=null,Te=null,De=null,We=null,xt=null,ge=null,Ge=null;return{setTest:function(rt){W||(rt?Ce(i.STENCIL_TEST):st(i.STENCIL_TEST))},setMask:function(rt){le!==rt&&!W&&(i.stencilMask(rt),le=rt)},setFunc:function(rt,Xe,Lt){(Me!==rt||Te!==Xe||De!==Lt)&&(i.stencilFunc(rt,Xe,Lt),Me=rt,Te=Xe,De=Lt)},setOp:function(rt,Xe,Lt){(We!==rt||xt!==Xe||ge!==Lt)&&(i.stencilOp(rt,Xe,Lt),We=rt,xt=Xe,ge=Lt)},setLocked:function(rt){W=rt},setClear:function(rt){Ge!==rt&&(i.clearStencil(rt),Ge=rt)},reset:function(){W=!1,le=null,Me=null,Te=null,De=null,We=null,xt=null,ge=null,Ge=null}}}let r=new t,o=new n,a=new s,l={},h=new WeakMap,f={},u={},p={},m=new WeakMap,g=[],w=null,v=!1,_=null,b=null,P=null,C=null,R=null,T=null,d=null,S=new at(0,0,0),H=0,U=!1,G=null,z=null,N=null,V=null,q=null,$=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,ee=0,j=i.getParameter(i.VERSION);j.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(j)[1]),X=ee>=1):j.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),X=ee>=2);let Q=null,we={},ke=i.getParameter(i.SCISSOR_BOX),ue=i.getParameter(i.VIEWPORT),E=new en().fromArray(ke),x=new en().fromArray(ue);function oe(W,le,Me,Te){let De=new Uint8Array(4),We=i.createTexture();i.bindTexture(W,We),i.texParameteri(W,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(W,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let xt=0;xt<Me;xt++)W===i.TEXTURE_3D||W===i.TEXTURE_2D_ARRAY?i.texImage3D(le,0,i.RGBA,1,1,Te,0,i.RGBA,i.UNSIGNED_BYTE,De):i.texImage2D(le+xt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,De);return We}let lt={};lt[i.TEXTURE_2D]=oe(i.TEXTURE_2D,i.TEXTURE_2D,1),lt[i.TEXTURE_CUBE_MAP]=oe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),lt[i.TEXTURE_2D_ARRAY]=oe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),lt[i.TEXTURE_3D]=oe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Ce(i.DEPTH_TEST),o.setFunc(vo),Ue(!1),Ve(Nu),Ce(i.CULL_FACE),Ee(Dr);function Ce(W){f[W]!==!0&&(i.enable(W),f[W]=!0)}function st(W){f[W]!==!1&&(i.disable(W),f[W]=!1)}function Bt(W,le){return W===i.FRAMEBUFFER?p[i.DRAW_FRAMEBUFFER]===le&&p[i.READ_FRAMEBUFFER]===le?!1:(i.bindFramebuffer(i.FRAMEBUFFER,le),p[i.DRAW_FRAMEBUFFER]=le,p[i.READ_FRAMEBUFFER]=le,!0):p[W]===le?!1:(i.bindFramebuffer(W,le),p[W]=le,!0)}function ft(W){return W===i.FRAMEBUFFER&&(W=i.DRAW_FRAMEBUFFER),p[W]||null}function St(W,le){let Me=g,Te=!1;if(W){Me=m.get(le),Me===void 0&&(Me=[],m.set(le,Me));let De=W.textures;if(Me.length!==De.length||Me[0]!==i.COLOR_ATTACHMENT0){for(let We=0,xt=De.length;We<xt;We++)Me[We]=i.COLOR_ATTACHMENT0+We;Me.length=De.length,Te=!0}}else Me[0]!==i.BACK&&(Me[0]=i.BACK,Te=!0);Te&&i.drawBuffers(Me)}function bt(W){return w!==W?(i.useProgram(W),w=W,!0):!1}let pe={[Nr]:i.FUNC_ADD,[d0]:i.FUNC_SUBTRACT,[p0]:i.FUNC_REVERSE_SUBTRACT};pe[m0]=i.MIN,pe[g0]=i.MAX;let Le={[x0]:i.ZERO,[kc]:i.ONE,[y0]:i.SRC_COLOR,[zu]:i.SRC_ALPHA,[w0]:i.SRC_ALPHA_SATURATE,[S0]:i.DST_COLOR,[v0]:i.DST_ALPHA,[_0]:i.ONE_MINUS_SRC_COLOR,[ku]:i.ONE_MINUS_SRC_ALPHA,[b0]:i.ONE_MINUS_DST_COLOR,[M0]:i.ONE_MINUS_DST_ALPHA,[E0]:i.CONSTANT_COLOR,[T0]:i.ONE_MINUS_CONSTANT_COLOR,[A0]:i.CONSTANT_ALPHA,[R0]:i.ONE_MINUS_CONSTANT_ALPHA};function Ee(W,le,Me,Te,De,We,xt,ge,Ge,rt){if(W===Dr){v===!0&&(st(i.BLEND),v=!1);return}if(v===!1&&(Ce(i.BLEND),v=!0),W!==f0){if(W!==_||rt!==U){if((b!==Nr||R!==Nr)&&(i.blendEquation(i.FUNC_ADD),b=Nr,R=Nr),rt)switch(W){case ko:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Uu:i.blendFunc(i.ONE,i.ONE);break;case Fu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ou:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:yt("WebGLState: Invalid blending: ",W);break}else switch(W){case ko:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Uu:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Fu:yt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ou:yt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:yt("WebGLState: Invalid blending: ",W);break}P=null,C=null,T=null,d=null,S.set(0,0,0),H=0,_=W,U=rt}return}De=De||le,We=We||Me,xt=xt||Te,(le!==b||De!==R)&&(i.blendEquationSeparate(pe[le],pe[De]),b=le,R=De),(Me!==P||Te!==C||We!==T||xt!==d)&&(i.blendFuncSeparate(Le[Me],Le[Te],Le[We],Le[xt]),P=Me,C=Te,T=We,d=xt),(ge.equals(S)===!1||Ge!==H)&&(i.blendColor(ge.r,ge.g,ge.b,Ge),S.copy(ge),H=Ge),_=W,U=!1}function Ze(W,le){W.side===jt?st(i.CULL_FACE):Ce(i.CULL_FACE);let Me=W.side===Hn;le&&(Me=!Me),Ue(Me),W.blending===ko&&W.transparent===!1?Ee(Dr):Ee(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),o.setFunc(W.depthFunc),o.setTest(W.depthTest),o.setMask(W.depthWrite),r.setMask(W.colorWrite);let Te=W.stencilWrite;a.setTest(Te),Te&&(a.setMask(W.stencilWriteMask),a.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),a.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),nt(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?Ce(i.SAMPLE_ALPHA_TO_COVERAGE):st(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ue(W){G!==W&&(W?i.frontFace(i.CW):i.frontFace(i.CCW),G=W)}function Ve(W){W!==c0?(Ce(i.CULL_FACE),W!==z&&(W===Nu?i.cullFace(i.BACK):W===h0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):st(i.CULL_FACE),z=W}function $e(W){W!==N&&(X&&i.lineWidth(W),N=W)}function nt(W,le,Me){W?(Ce(i.POLYGON_OFFSET_FILL),(V!==le||q!==Me)&&(V=le,q=Me,o.getReversed()&&(le=-le,Me=-Me),i.polygonOffset(le,Me))):st(i.POLYGON_OFFSET_FILL)}function gt(W){W?Ce(i.SCISSOR_TEST):st(i.SCISSOR_TEST)}function Pt(W){W===void 0&&(W=i.TEXTURE0+$-1),Q!==W&&(i.activeTexture(W),Q=W)}function J(W,le,Me){Me===void 0&&(Q===null?Me=i.TEXTURE0+$-1:Me=Q);let Te=we[Me];Te===void 0&&(Te={type:void 0,texture:void 0},we[Me]=Te),(Te.type!==W||Te.texture!==le)&&(Q!==Me&&(i.activeTexture(Me),Q=Me),i.bindTexture(W,le||lt[W]),Te.type=W,Te.texture=le)}function vn(){let W=we[Q];W!==void 0&&W.type!==void 0&&(i.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function Nt(){try{i.compressedTexImage2D(...arguments)}catch(W){yt("WebGLState:",W)}}function At(){try{i.compressedTexImage3D(...arguments)}catch(W){yt("WebGLState:",W)}}function Ie(){try{i.texSubImage2D(...arguments)}catch(W){yt("WebGLState:",W)}}function Vt(){try{i.texSubImage3D(...arguments)}catch(W){yt("WebGLState:",W)}}function me(){try{i.compressedTexSubImage2D(...arguments)}catch(W){yt("WebGLState:",W)}}function Be(){try{i.compressedTexSubImage3D(...arguments)}catch(W){yt("WebGLState:",W)}}function O(){try{i.texStorage2D(...arguments)}catch(W){yt("WebGLState:",W)}}function A(){try{i.texStorage3D(...arguments)}catch(W){yt("WebGLState:",W)}}function ie(){try{i.texImage2D(...arguments)}catch(W){yt("WebGLState:",W)}}function ve(){try{i.texImage3D(...arguments)}catch(W){yt("WebGLState:",W)}}function de(W){return u[W]!==void 0?u[W]:i.getParameter(W)}function Fe(W,le){u[W]!==le&&(i.pixelStorei(W,le),u[W]=le)}function He(W){E.equals(W)===!1&&(i.scissor(W.x,W.y,W.z,W.w),E.copy(W))}function ce(W){x.equals(W)===!1&&(i.viewport(W.x,W.y,W.z,W.w),x.copy(W))}function he(W,le){let Me=h.get(le);Me===void 0&&(Me=new WeakMap,h.set(le,Me));let Te=Me.get(W);Te===void 0&&(Te=i.getUniformBlockIndex(le,W.name),i.uniformBlockBinding(le,Te,Te),Me.set(W,Te))}function Oe(W,le,Me){let De=h.get(le).get(W);l[De]!==Me&&(i.bindBufferBase(i.UNIFORM_BUFFER,De,Me),l[De]=Me)}function je(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},u={},Q=null,we={},p={},l={},m=new WeakMap,g=[],w=null,v=!1,_=null,b=null,P=null,C=null,R=null,T=null,d=null,S=new at(0,0,0),H=0,U=!1,G=null,z=null,N=null,V=null,q=null,E.set(0,0,i.canvas.width,i.canvas.height),x.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Ce,disable:st,bindFramebuffer:Bt,getBoundFramebuffer:ft,drawBuffers:St,useProgram:bt,setBlending:Ee,setMaterial:Ze,setFlipSided:Ue,setCullFace:Ve,setLineWidth:$e,setPolygonOffset:nt,setScissorTest:gt,activeTexture:Pt,bindTexture:J,unbindTexture:vn,compressedTexImage2D:Nt,compressedTexImage3D:At,texImage2D:ie,texImage3D:ve,pixelStorei:Fe,getParameter:de,updateUBOMapping:he,uniformBlockBinding:Oe,texStorage2D:O,texStorage3D:A,texSubImage2D:Ie,texSubImage3D:Vt,compressedTexSubImage2D:me,compressedTexSubImage3D:Be,scissor:He,viewport:ce,reset:je}}function s2(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Se,f=new WeakMap,u=new Set,p,m=new WeakMap,g=new Set,w=new FinalizationRegistry(O=>g.delete(O)),v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(O,A){return v?new OffscreenCanvas(O,A):ba("canvas")}function b(O,A,ie){let ve=1,de=Be(O);if((de.width>ie||de.height>ie)&&(ve=ie/Math.max(de.width,de.height)),ve<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){let Fe=Math.floor(ve*de.width),He=Math.floor(ve*de.height);p===void 0&&(p=_(Fe,He));let ce=A?_(Fe,He):p;return ce.width=Fe,ce.height=He,ce.getContext("2d").drawImage(O,0,0,Fe,He),_t("WebGLRenderer: Texture has been resized from ("+de.width+"x"+de.height+") to ("+Fe+"x"+He+")."),ce}else return"data"in O&&_t("WebGLRenderer: Image in DataTexture is too big ("+de.width+"x"+de.height+")."),O;return O}function P(O){return O.type===ii&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:O.generateMipmaps}function C(O){i.generateMipmap(O)}function R(O){return O.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?i.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(O,A,ie,ve,de,Fe=!1){if(O!==null){if(i[O]!==void 0)return i[O];_t("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let He;ve&&(He=e.get("EXT_texture_norm16"),He||_t("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ce=A;if(A===i.RED&&(ie===i.FLOAT&&(ce=i.R32F),ie===i.HALF_FLOAT&&(ce=i.R16F),ie===i.UNSIGNED_BYTE&&(ce=i.R8),ie===i.UNSIGNED_SHORT&&He&&(ce=He.R16_EXT),ie===i.SHORT&&He&&(ce=He.R16_SNORM_EXT)),A===i.RED_INTEGER&&(ie===i.UNSIGNED_BYTE&&(ce=i.R8UI),ie===i.UNSIGNED_SHORT&&(ce=i.R16UI),ie===i.UNSIGNED_INT&&(ce=i.R32UI),ie===i.BYTE&&(ce=i.R8I),ie===i.SHORT&&(ce=i.R16I),ie===i.INT&&(ce=i.R32I)),A===i.RG&&(ie===i.FLOAT&&(ce=i.RG32F),ie===i.HALF_FLOAT&&(ce=i.RG16F),ie===i.UNSIGNED_BYTE&&(ce=i.RG8),ie===i.UNSIGNED_SHORT&&He&&(ce=He.RG16_EXT),ie===i.SHORT&&He&&(ce=He.RG16_SNORM_EXT)),A===i.RG_INTEGER&&(ie===i.UNSIGNED_BYTE&&(ce=i.RG8UI),ie===i.UNSIGNED_SHORT&&(ce=i.RG16UI),ie===i.UNSIGNED_INT&&(ce=i.RG32UI),ie===i.BYTE&&(ce=i.RG8I),ie===i.SHORT&&(ce=i.RG16I),ie===i.INT&&(ce=i.RG32I)),A===i.RGB_INTEGER&&(ie===i.UNSIGNED_BYTE&&(ce=i.RGB8UI),ie===i.UNSIGNED_SHORT&&(ce=i.RGB16UI),ie===i.UNSIGNED_INT&&(ce=i.RGB32UI),ie===i.BYTE&&(ce=i.RGB8I),ie===i.SHORT&&(ce=i.RGB16I),ie===i.INT&&(ce=i.RGB32I)),A===i.RGBA_INTEGER&&(ie===i.UNSIGNED_BYTE&&(ce=i.RGBA8UI),ie===i.UNSIGNED_SHORT&&(ce=i.RGBA16UI),ie===i.UNSIGNED_INT&&(ce=i.RGBA32UI),ie===i.BYTE&&(ce=i.RGBA8I),ie===i.SHORT&&(ce=i.RGBA16I),ie===i.INT&&(ce=i.RGBA32I)),A===i.RGB&&(ie===i.UNSIGNED_SHORT&&He&&(ce=He.RGB16_EXT),ie===i.SHORT&&He&&(ce=He.RGB16_SNORM_EXT),ie===i.UNSIGNED_INT_5_9_9_9_REV&&(ce=i.RGB9_E5),ie===i.UNSIGNED_INT_10F_11F_11F_REV&&(ce=i.R11F_G11F_B10F)),A===i.RGBA){let he=Fe?Sa:Ht.getTransfer(de);ie===i.FLOAT&&(ce=i.RGBA32F),ie===i.HALF_FLOAT&&(ce=i.RGBA16F),ie===i.UNSIGNED_BYTE&&(ce=he===$t?i.SRGB8_ALPHA8:i.RGBA8),ie===i.UNSIGNED_SHORT&&He&&(ce=He.RGBA16_EXT),ie===i.SHORT&&He&&(ce=He.RGBA16_SNORM_EXT),ie===i.UNSIGNED_SHORT_4_4_4_4&&(ce=i.RGBA4),ie===i.UNSIGNED_SHORT_5_5_5_1&&(ce=i.RGB5_A1)}return(ce===i.R16F||ce===i.R32F||ce===i.RG16F||ce===i.RG32F||ce===i.RGBA16F||ce===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ce}function d(O,A){let ie;return O?A===null||A===Vi||A===Fr?ie=i.DEPTH24_STENCIL8:A===ii?ie=i.DEPTH32F_STENCIL8:A===Bo&&(ie=i.DEPTH24_STENCIL8,_t("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Vi||A===Fr?ie=i.DEPTH_COMPONENT24:A===ii?ie=i.DEPTH_COMPONENT32F:A===Bo&&(ie=i.DEPTH_COMPONENT16),ie}function S(O,A){return P(O)===!0||O.isFramebufferTexture&&O.minFilter!==mn&&O.minFilter!==ei?Math.log2(Math.max(A.width,A.height))+1:O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?A.mipmaps.length:1}function H(O){let A=new WeakRef(O);n.get(O).__ref=A,g.add(A),w.register(O,A,A)}function U(O){let A=n.get(O).__ref;A!==void 0&&(g.delete(A),w.unregister(A))}function G(O){N(O.target)}function z(O){V(O.target)}function N(O){O.removeEventListener("dispose",G),U(O),$(O),O.isVideoTexture&&f.delete(O),O.isHTMLTexture&&u.delete(O)}function V(O){O.removeEventListener("dispose",z),U(O),ee(O)}function q(){for(let O of g){let A=O.deref();A!==void 0&&(A.isRenderTarget===!0?V(A):N(A))}g.clear(),u.clear()}function $(O){let A=n.get(O);if(A.__webglInit===void 0)return;let ie=O.source,ve=m.get(ie);if(ve){let de=ve[A.__cacheKey];de.usedTimes--,de.usedTimes===0&&X(O),Object.keys(ve).length===0&&m.delete(ie)}n.remove(O)}function X(O){let A=n.get(O);i.deleteTexture(A.__webglTexture);let ie=O.source,ve=m.get(ie);delete ve[A.__cacheKey],o.memory.textures--}function ee(O){let A=n.get(O);A.__depthDisposeCallback&&A.__depthDisposeCallback();let ie=O.depthTexture;if(ie&&ie.renderTarget===O&&N(ie),O.isWebGLCubeRenderTarget)for(let de=0;de<6;de++){if(Array.isArray(A.__webglFramebuffer[de]))for(let Fe=0;Fe<A.__webglFramebuffer[de].length;Fe++)i.deleteFramebuffer(A.__webglFramebuffer[de][Fe]);else i.deleteFramebuffer(A.__webglFramebuffer[de]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[de])}else{if(Array.isArray(A.__webglFramebuffer))for(let de=0;de<A.__webglFramebuffer.length;de++)i.deleteFramebuffer(A.__webglFramebuffer[de]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let de=0;de<A.__webglColorRenderbuffer.length;de++)A.__webglColorRenderbuffer[de]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[de]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let ve=O.textures;for(let de=0,Fe=ve.length;de<Fe;de++){let He=n.get(ve[de]);He.__webglTexture&&(i.deleteTexture(He.__webglTexture),o.memory.textures--),n.remove(ve[de])}n.remove(O)}let j=0;function Q(){j=0}function we(){return j}function ke(O){j=O}function ue(){let O=j;return O>=s.maxTextures&&_t("WebGLTextures: Trying to use "+(O+1)+" texture units while this GPU supports only "+s.maxTextures),j+=1,O}function E(O){let A=[];return A.push(O.wrapS),A.push(O.wrapT),A.push(O.wrapR||0),A.push(O.magFilter),A.push(O.minFilter),A.push(O.anisotropy),A.push(O.internalFormat),A.push(O.format),A.push(O.type),A.push(O.generateMipmaps),A.push(O.mipmapsAutoUpdate),A.push(O.premultiplyAlpha),A.push(O.flipY),A.push(O.unpackAlignment),A.push(O.colorSpace),A.join()}function x(O,A){let ie=n.get(O);if(O.isVideoTexture&&Vt(O),O.isRenderTargetTexture===!1&&O.isExternalTexture!==!0&&O.version>0&&ie.__version!==O.version){let ve=O.image;if(ve===null)_t("WebGLRenderer: Texture marked for update but no image data found.");else if(ve.complete===!1)_t("WebGLRenderer: Texture marked for update but image is incomplete");else{Ee(ie,O,A);return}}else O.isExternalTexture&&(ie.__webglTexture=O.sourceTexture?O.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,ie.__webglTexture,i.TEXTURE0+A)}function oe(O,A){let ie=n.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&ie.__version!==O.version){Ee(ie,O,A);return}else O.isExternalTexture&&(ie.__webglTexture=O.sourceTexture?O.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,ie.__webglTexture,i.TEXTURE0+A)}function lt(O,A){let ie=n.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&ie.__version!==O.version){Ee(ie,O,A);return}t.bindTexture(i.TEXTURE_3D,ie.__webglTexture,i.TEXTURE0+A)}function Ce(O,A){let ie=n.get(O);if(O.version>0&&ie.__version!==O.version){Ze(ie,O,A);return}t.bindTexture(i.TEXTURE_CUBE_MAP,ie.__webglTexture,i.TEXTURE0+A)}let st={[Mo]:i.REPEAT,[Qi]:i.CLAMP_TO_EDGE,[uc]:i.MIRRORED_REPEAT},Bt={[mn]:i.NEAREST,[Bc]:i.NEAREST_MIPMAP_NEAREST,[Zu]:i.NEAREST_MIPMAP_LINEAR,[ei]:i.LINEAR,[P0]:i.LINEAR_MIPMAP_NEAREST,[Ur]:i.LINEAR_MIPMAP_LINEAR},ft={[U0]:i.NEVER,[sf]:i.ALWAYS,[F0]:i.LESS,[tf]:i.LEQUAL,[O0]:i.EQUAL,[nf]:i.GEQUAL,[z0]:i.GREATER,[k0]:i.NOTEQUAL};function St(O,A){let ie=A.magFilter,ve=A.minFilter;if(A.type===ii&&A.format!==ts&&A.format!==ss&&e.has("OES_texture_float_linear")===!1&&((ie!==mn||ve!==mn&&ve!==Bc)&&es("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),ie=mn,ve=ve!==mn&&ve!==ei&&A.mipmaps.length>0?Bc:mn),i.texParameteri(O,i.TEXTURE_WRAP_S,st[A.wrapS]),i.texParameteri(O,i.TEXTURE_WRAP_T,st[A.wrapT]),(O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY)&&i.texParameteri(O,i.TEXTURE_WRAP_R,st[A.wrapR]),i.texParameteri(O,i.TEXTURE_MAG_FILTER,Bt[ie]),i.texParameteri(O,i.TEXTURE_MIN_FILTER,Bt[ve]),A.compareFunction&&(i.texParameteri(O,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(O,i.TEXTURE_COMPARE_FUNC,ft[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===mn||A.minFilter!==Zu&&A.minFilter!==Ur||A.type===ii&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let de=e.get("EXT_texture_filter_anisotropic");i.texParameterf(O,de.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function bt(O,A){let ie=!1;O.__webglInit===void 0&&(O.__webglInit=!0,A.addEventListener("dispose",G),H(A));let ve=A.source,de=m.get(ve);de===void 0&&(de={},m.set(ve,de));let Fe=E(A);if(Fe!==O.__cacheKey){de[Fe]===void 0&&(de[Fe]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,ie=!0),de[Fe].usedTimes++;let He=de[O.__cacheKey];He!==void 0&&(de[O.__cacheKey].usedTimes--,He.usedTimes===0&&X(A)),O.__cacheKey=Fe,O.__webglTexture=de[Fe].texture}return ie}function pe(O,A,ie){return Math.floor(Math.floor(O/ie)/A)}function Le(O,A,ie,ve){let Fe=O.updateRanges;if(Fe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,ie,ve,A.data);else{Fe.sort((je,W)=>je.start-W.start);let He=0;for(let je=1;je<Fe.length;je++){let W=Fe[He],le=Fe[je],Me=W.start+W.count,Te=pe(le.start,A.width,4),De=pe(W.start,A.width,4);le.start<=Me+1&&Te===De&&pe(le.start+le.count-1,A.width,4)===Te?W.count=Math.max(W.count,le.start+le.count-W.start):(++He,Fe[He]=le)}Fe.length=He+1;let ce=t.getParameter(i.UNPACK_ROW_LENGTH),he=t.getParameter(i.UNPACK_SKIP_PIXELS),Oe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let je=0,W=Fe.length;je<W;je++){let le=Fe[je],Me=Math.floor(le.start/4),Te=Math.ceil(le.count/4),De=Me%A.width,We=Math.floor(Me/A.width),xt=Te,ge=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,De),t.pixelStorei(i.UNPACK_SKIP_ROWS,We),t.texSubImage2D(i.TEXTURE_2D,0,De,We,xt,ge,ie,ve,A.data)}O.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ce),t.pixelStorei(i.UNPACK_SKIP_PIXELS,he),t.pixelStorei(i.UNPACK_SKIP_ROWS,Oe)}}function Ee(O,A,ie){let ve=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ve=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ve=i.TEXTURE_3D);let de=bt(O,A),Fe=A.source;t.bindTexture(ve,O.__webglTexture,i.TEXTURE0+ie);let He=n.get(Fe);if(Fe.version!==He.__version||de===!0){if(t.activeTexture(i.TEXTURE0+ie),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let ge=Ht.getPrimaries(Ht.workingColorSpace),Ge=A.colorSpace===Cs?null:Ht.getPrimaries(A.colorSpace),rt=A.colorSpace===Cs||ge===Ge?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,rt)}t.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment);let he=b(A.image,!1,s.maxTextureSize);he=me(A,he);let Oe=r.convert(A.format,A.colorSpace),je=r.convert(A.type),W=T(A.internalFormat,Oe,je,A.normalized,A.colorSpace,A.isVideoTexture);St(ve,A);let le,Me=A.mipmaps,Te=A.isVideoTexture!==!0,De=He.__version===void 0||de===!0,We=Fe.dataReady,xt=S(A,he);if(A.isDepthTexture)W=d(A.format===ss,A.type),De&&(Te?t.texStorage2D(i.TEXTURE_2D,1,W,he.width,he.height):t.texImage2D(i.TEXTURE_2D,0,W,he.width,he.height,0,Oe,je,null));else if(A.isDataTexture)if(Me.length>0){Te&&De&&t.texStorage2D(i.TEXTURE_2D,xt,W,Me[0].width,Me[0].height);for(let ge=0,Ge=Me.length;ge<Ge;ge++)le=Me[ge],Te?We&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,le.width,le.height,Oe,je,le.data):t.texImage2D(i.TEXTURE_2D,ge,W,le.width,le.height,0,Oe,je,le.data);A.generateMipmaps=!1}else Te?(De&&t.texStorage2D(i.TEXTURE_2D,xt,W,he.width,he.height),We&&Le(A,he,Oe,je)):t.texImage2D(i.TEXTURE_2D,0,W,he.width,he.height,0,Oe,je,he.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Te&&De&&t.texStorage3D(i.TEXTURE_2D_ARRAY,xt,W,Me[0].width,Me[0].height,he.depth);for(let ge=0,Ge=Me.length;ge<Ge;ge++)if(le=Me[ge],A.format!==Wi)if(Oe!==null)if(Te){if(We)if(A.layerUpdates.size>0){let rt=df(le.width,le.height,A.format,A.type);for(let Xe of A.layerUpdates){let Lt=le.data.subarray(Xe*rt/le.data.BYTES_PER_ELEMENT,(Xe+1)*rt/le.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,Xe,le.width,le.height,1,Oe,Lt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,0,le.width,le.height,he.depth,Oe,le.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ge,W,le.width,le.height,he.depth,0,le.data,0,0);else _t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Te?We&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,0,le.width,le.height,he.depth,Oe,je,le.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ge,W,le.width,le.height,he.depth,0,Oe,je,le.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{Te&&De&&t.texStorage2D(i.TEXTURE_2D,xt,W,Me[0].width,Me[0].height);for(let ge=0,Ge=Me.length;ge<Ge;ge++)le=Me[ge],A.format!==Wi?Oe!==null?Te?We&&t.compressedTexSubImage2D(i.TEXTURE_2D,ge,0,0,le.width,le.height,Oe,le.data):t.compressedTexImage2D(i.TEXTURE_2D,ge,W,le.width,le.height,0,le.data):_t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Te?We&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,le.width,le.height,Oe,je,le.data):t.texImage2D(i.TEXTURE_2D,ge,W,le.width,le.height,0,Oe,je,le.data)}else if(A.isDataArrayTexture)if(Te){if(De&&t.texStorage3D(i.TEXTURE_2D_ARRAY,xt,W,he.width,he.height,he.depth),We)if(A.layerUpdates.size>0){let ge=df(he.width,he.height,A.format,A.type);for(let Ge of A.layerUpdates){let rt=he.data.subarray(Ge*ge/he.data.BYTES_PER_ELEMENT,(Ge+1)*ge/he.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ge,he.width,he.height,1,Oe,je,rt)}A.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,Oe,je,he.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,W,he.width,he.height,he.depth,0,Oe,je,he.data);else if(A.isData3DTexture)Te?(De&&t.texStorage3D(i.TEXTURE_3D,xt,W,he.width,he.height,he.depth),We&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,Oe,je,he.data)):t.texImage3D(i.TEXTURE_3D,0,W,he.width,he.height,he.depth,0,Oe,je,he.data);else if(A.isFramebufferTexture){if(De)if(Te)t.texStorage2D(i.TEXTURE_2D,xt,W,he.width,he.height);else{let ge=he.width,Ge=he.height;for(let rt=0;rt<xt;rt++)t.texImage2D(i.TEXTURE_2D,rt,W,ge,Ge,0,Oe,je,null),ge>>=1,Ge>>=1}}else if(A.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ge=i.canvas;if(ge.getAttribute("content")!=="drawable"&&ge.setAttribute("content","drawable"),he.hasAttribute("drawable")||he.setAttribute("drawable",""),he.parentNode!==ge){ge.appendChild(he),u.add(A),ge.onpaint=Lt=>{let Mn=Lt.changedElements;for(let rn of u)Mn.includes(rn.image)&&(rn.needsUpdate=!0)},ge.requestPaint();return}let Ge;try{Ge=ge.getElementImageDefaultSize(he)}catch(Lt){if(Lt.name!=="InvalidStateError")throw Lt;ge.requestPaint();return}let rt=Math.ceil(Ge.width),Xe=Math.ceil(Ge.height);if(rt===0||Xe===0)return;(De||O.__width!==rt||O.__height!==Xe)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,rt,Xe,0,i.RGBA,i.UNSIGNED_BYTE,null),O.__width=rt,O.__height=Xe),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,he,{width:rt,height:Xe}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Me.length>0){if(Te&&De){let ge=Be(Me[0]);t.texStorage2D(i.TEXTURE_2D,xt,W,ge.width,ge.height)}for(let ge=0,Ge=Me.length;ge<Ge;ge++)le=Me[ge],Te?We&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,Oe,je,le):t.texImage2D(i.TEXTURE_2D,ge,W,Oe,je,le);A.generateMipmaps=!1}else if(Te){if(De){let ge=Be(he);t.texStorage2D(i.TEXTURE_2D,xt,W,ge.width,ge.height)}We&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Oe,je,he)}else t.texImage2D(i.TEXTURE_2D,0,W,Oe,je,he);P(A)&&A.mipmapsAutoUpdate===!0&&C(ve),He.__version=Fe.version,A.onUpdate&&A.onUpdate(A)}O.__version=A.version}function Ze(O,A,ie){if(A.image.length!==6)return;let ve=bt(O,A),de=A.source;t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+ie);let Fe=n.get(de);if(de.version!==Fe.__version||ve===!0){t.activeTexture(i.TEXTURE0+ie);let He=Ht.getPrimaries(Ht.workingColorSpace),ce=A.colorSpace===Cs?null:Ht.getPrimaries(A.colorSpace),he=A.colorSpace===Cs||He===ce?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,he);let Oe=A.isCompressedTexture||A.image[0].isCompressedTexture,je=A.image[0]&&A.image[0].isDataTexture,W=[];for(let Xe=0;Xe<6;Xe++)!Oe&&!je?W[Xe]=b(A.image[Xe],!0,s.maxCubemapSize):W[Xe]=je?A.image[Xe].image:A.image[Xe],W[Xe]=me(A,W[Xe]);let le=W[0],Me=r.convert(A.format,A.colorSpace),Te=r.convert(A.type),De=T(A.internalFormat,Me,Te,A.normalized,A.colorSpace),We=A.isVideoTexture!==!0,xt=Fe.__version===void 0||ve===!0,ge=de.dataReady,Ge=S(A,le);St(i.TEXTURE_CUBE_MAP,A);let rt;if(A.isDepthTexture){if(De=d(A.format===ss,A.type),xt)if(We)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,De,le.width,le.height);else for(let Xe=0;Xe<6;Xe++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,0,De,le.width,le.height,0,Me,Te,null)}else if(Oe){We&&xt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ge,De,le.width,le.height);for(let Xe=0;Xe<6;Xe++){rt=W[Xe].mipmaps;for(let Lt=0;Lt<rt.length;Lt++){let Mn=rt[Lt];A.format!==Wi?Me!==null?We?ge&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,Lt,0,0,Mn.width,Mn.height,Me,Mn.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,Lt,De,Mn.width,Mn.height,0,Mn.data):_t("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):We?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,Lt,0,0,Mn.width,Mn.height,Me,Te,Mn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,Lt,De,Mn.width,Mn.height,0,Me,Te,Mn.data)}}}else{if(rt=A.mipmaps,We&&xt){rt.length>0&&Ge++;let Xe=Be(W[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ge,De,Xe.width,Xe.height)}for(let Xe=0;Xe<6;Xe++)if(je){We?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,0,0,0,W[Xe].width,W[Xe].height,Me,Te,W[Xe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,0,De,W[Xe].width,W[Xe].height,0,Me,Te,W[Xe].data);for(let Lt=0;Lt<rt.length;Lt++){let rn=rt[Lt].image[Xe].image;We?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,Lt+1,0,0,rn.width,rn.height,Me,Te,rn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,Lt+1,De,rn.width,rn.height,0,Me,Te,rn.data)}}else{We?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,0,0,0,Me,Te,W[Xe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,0,De,Me,Te,W[Xe]);for(let Lt=0;Lt<rt.length;Lt++){let Mn=rt[Lt];We?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,Lt+1,0,0,Me,Te,Mn.image[Xe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,Lt+1,De,Me,Te,Mn.image[Xe])}}}P(A)&&A.mipmapsAutoUpdate===!0&&C(i.TEXTURE_CUBE_MAP),Fe.__version=de.version,A.onUpdate&&A.onUpdate(A)}O.__version=A.version}function Ue(O,A,ie,ve,de,Fe){let He=r.convert(ie.format,ie.colorSpace),ce=r.convert(ie.type),he=T(ie.internalFormat,He,ce,ie.normalized,ie.colorSpace),Oe=n.get(A),je=n.get(ie);if(je.__renderTarget=A,!Oe.__hasExternalTextures){let W=Math.max(1,A.width>>Fe),le=Math.max(1,A.height>>Fe);de===i.TEXTURE_3D||de===i.TEXTURE_2D_ARRAY?t.texImage3D(de,Fe,he,W,le,A.depth,0,He,ce,null):t.texImage2D(de,Fe,he,W,le,0,He,ce,null)}t.bindFramebuffer(i.FRAMEBUFFER,O),Ie(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ve,de,je.__webglTexture,0,At(A)):(de===i.TEXTURE_2D||de>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&de<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ve,de,je.__webglTexture,Fe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ve(O,A,ie){if(i.bindRenderbuffer(i.RENDERBUFFER,O),A.depthBuffer){let ve=A.depthTexture,de=ve&&ve.isDepthTexture?ve.type:null,Fe=d(A.stencilBuffer,de),He=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ie(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,At(A),Fe,A.width,A.height):ie?i.renderbufferStorageMultisample(i.RENDERBUFFER,At(A),Fe,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,Fe,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,He,i.RENDERBUFFER,O)}else{let ve=A.textures;for(let de=0;de<ve.length;de++){let Fe=ve[de],He=r.convert(Fe.format,Fe.colorSpace),ce=r.convert(Fe.type),he=T(Fe.internalFormat,He,ce,Fe.normalized,Fe.colorSpace);Ie(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,At(A),he,A.width,A.height):ie?i.renderbufferStorageMultisample(i.RENDERBUFFER,At(A),he,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,he,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function $e(O,A,ie){let ve=A.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,O),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let de=n.get(A.depthTexture);de.__renderTarget=A;let Fe=ve?A.depthTexture.image[0]:A.depthTexture.image;(!de.__webglTexture||Fe.width!==A.width||Fe.height!==A.height)&&(Fe.width=A.width,Fe.height=A.height,A.depthTexture.needsUpdate=!0),ve?Ce(A.depthTexture,0):x(A.depthTexture,0);let He=de.__webglTexture,ce=At(A),he=ve?i.TEXTURE_CUBE_MAP_POSITIVE_X+ie:i.TEXTURE_2D,Oe=A.depthTexture.format===ss?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(A.depthTexture.format===ts)Ie(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Oe,he,He,0,ce):i.framebufferTexture2D(i.FRAMEBUFFER,Oe,he,He,0);else if(A.depthTexture.format===ss)Ie(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Oe,he,He,0,ce):i.framebufferTexture2D(i.FRAMEBUFFER,Oe,he,He,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function nt(O){let A=n.get(O),ie=O.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==O.depthTexture){let ve=O.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),ve){let de=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,ve.removeEventListener("dispose",de)};ve.addEventListener("dispose",de),A.__depthDisposeCallback=de}A.__boundDepthTexture=ve}if(O.depthTexture&&!A.__autoAllocateDepthBuffer)if(ie)for(let ve=0;ve<6;ve++)$e(A.__webglFramebuffer[ve],O,ve);else O.texture.mipmaps.length>0?$e(A.__webglFramebuffer[0],O,0):$e(A.__webglFramebuffer,O,0);else if(ie){A.__webglDepthbuffer=[];for(let ve=0;ve<6;ve++)if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[ve]),A.__webglDepthbuffer[ve]===void 0)A.__webglDepthbuffer[ve]=i.createRenderbuffer(),Ve(A.__webglDepthbuffer[ve],O,!1);else{let de=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Fe=A.__webglDepthbuffer[ve];i.bindRenderbuffer(i.RENDERBUFFER,Fe),i.framebufferRenderbuffer(i.FRAMEBUFFER,de,i.RENDERBUFFER,Fe)}}else if(O.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),Ve(A.__webglDepthbuffer,O,!1);else{let de=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Fe=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Fe),i.framebufferRenderbuffer(i.FRAMEBUFFER,de,i.RENDERBUFFER,Fe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function gt(O,A,ie){let ve=n.get(O);A!==void 0&&Ue(ve.__webglFramebuffer,O,O.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ie!==void 0&&nt(O)}function Pt(O){let A=O.texture,ie=n.get(O),ve=n.get(A);O.addEventListener("dispose",z),H(O);let de=O.textures,Fe=O.isWebGLCubeRenderTarget===!0,He=de.length>1;if(He||(ve.__webglTexture===void 0&&(ve.__webglTexture=i.createTexture()),ve.__version=A.version,o.memory.textures++),Fe){ie.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(A.mipmaps.length>0){ie.__webglFramebuffer[ce]=[];for(let he=0;he<A.mipmaps.length;he++)ie.__webglFramebuffer[ce][he]=i.createFramebuffer()}else ie.__webglFramebuffer[ce]=i.createFramebuffer()}else{if(A.mipmaps.length>0){ie.__webglFramebuffer=[];for(let ce=0;ce<A.mipmaps.length;ce++)ie.__webglFramebuffer[ce]=i.createFramebuffer()}else ie.__webglFramebuffer=i.createFramebuffer();if(He)for(let ce=0,he=de.length;ce<he;ce++){let Oe=n.get(de[ce]);Oe.__webglTexture===void 0&&(Oe.__webglTexture=i.createTexture(),o.memory.textures++)}if(O.samples>0&&Ie(O)===!1){ie.__webglMultisampledFramebuffer=i.createFramebuffer(),ie.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,ie.__webglMultisampledFramebuffer);for(let ce=0;ce<de.length;ce++){let he=de[ce];ie.__webglColorRenderbuffer[ce]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ie.__webglColorRenderbuffer[ce]);let Oe=r.convert(he.format,he.colorSpace),je=r.convert(he.type),W=T(he.internalFormat,Oe,je,he.normalized,he.colorSpace,O.isXRRenderTarget===!0),le=At(O);i.renderbufferStorageMultisample(i.RENDERBUFFER,le,W,O.width,O.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,ie.__webglColorRenderbuffer[ce])}i.bindRenderbuffer(i.RENDERBUFFER,null),O.depthBuffer&&(ie.__webglDepthRenderbuffer=i.createRenderbuffer(),Ve(ie.__webglDepthRenderbuffer,O,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Fe){t.bindTexture(i.TEXTURE_CUBE_MAP,ve.__webglTexture),St(i.TEXTURE_CUBE_MAP,A);for(let ce=0;ce<6;ce++)if(A.mipmaps.length>0)for(let he=0;he<A.mipmaps.length;he++)Ue(ie.__webglFramebuffer[ce][he],O,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,he);else Ue(ie.__webglFramebuffer[ce],O,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);P(A)?C(i.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}else if(He){for(let ce=0,he=de.length;ce<he;ce++){let Oe=de[ce],je=n.get(Oe),W=i.TEXTURE_2D;(O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(W=O.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(W,je.__webglTexture),St(W,Oe),Ue(ie.__webglFramebuffer,O,Oe,i.COLOR_ATTACHMENT0+ce,W,0),P(Oe)&&C(W)}t.unbindTexture()}else{let ce=i.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(ce=O.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ce,ve.__webglTexture),St(ce,A),A.mipmaps.length>0)for(let he=0;he<A.mipmaps.length;he++)Ue(ie.__webglFramebuffer[he],O,A,i.COLOR_ATTACHMENT0,ce,he);else Ue(ie.__webglFramebuffer,O,A,i.COLOR_ATTACHMENT0,ce,0);P(A)?C(ce):A.mipmaps.length>0&&i.texParameteri(ce,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}O.depthBuffer&&nt(O)}function J(O){let A=O.textures;for(let ie=0,ve=A.length;ie<ve;ie++){let de=A[ie];if(P(de)&&de.mipmapsAutoUpdate===!0){let Fe=R(O),He=n.get(de).__webglTexture;t.bindTexture(Fe,He),C(Fe),t.unbindTexture()}}}let vn=[];function Nt(O){if(O.samples>0){if(Ie(O)===!1){let A=O.textures,ie=O.width,ve=O.height,de=i.COLOR_BUFFER_BIT,Fe=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,He=n.get(O),ce=A.length>1;if(ce)for(let Oe=0;Oe<A.length;Oe++)t.bindFramebuffer(i.FRAMEBUFFER,He.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Oe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,He.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Oe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,He.__webglMultisampledFramebuffer),O.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,He.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,He.__webglFramebuffer);for(let Oe=0;Oe<A.length;Oe++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(de|=i.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(de|=i.STENCIL_BUFFER_BIT)),ce){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,He.__webglColorRenderbuffer[Oe]);let je=n.get(A[Oe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,je,0)}i.blitFramebuffer(0,0,ie,ve,0,0,ie,ve,de,i.NEAREST),l===!0&&(vn.length=0,vn.push(i.COLOR_ATTACHMENT0+Oe),O.depthBuffer&&O.storeMultisampledDepthBuffer===!1&&vn.push(Fe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,vn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ce)for(let Oe=0;Oe<A.length;Oe++){t.bindFramebuffer(i.FRAMEBUFFER,He.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Oe,i.RENDERBUFFER,He.__webglColorRenderbuffer[Oe]);let je=n.get(A[Oe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,He.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Oe,i.TEXTURE_2D,je,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,He.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.storeMultisampledDepthBuffer===!1&&l){let A=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function At(O){return Math.min(s.maxSamples,O.samples)}function Ie(O){let A=n.get(O);return O.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Vt(O){let A=o.render.frame;f.get(O)!==A&&(f.set(O,A),O.update())}function me(O,A){let ie=O.colorSpace,ve=O.format,de=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||ie!==Ma&&ie!==Cs&&(Ht.getTransfer(ie)===$t?(ve!==Wi||de!==li)&&_t("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):yt("WebGLTextures: Unsupported texture color space:",ie)),A}function Be(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(h.width=O.naturalWidth||O.width,h.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(h.width=O.displayWidth,h.height=O.displayHeight):(h.width=O.width,h.height=O.height),h}this.allocateTextureUnit=ue,this.resetTextureUnits=Q,this.getTextureUnits=we,this.setTextureUnits=ke,this.setTexture2D=x,this.setTexture2DArray=oe,this.setTexture3D=lt,this.setTextureCube=Ce,this.rebindTextures=gt,this.setupRenderTarget=Pt,this.updateRenderTargetMipmap=J,this.updateMultisampleRenderTarget=Nt,this.setupDepthRenderbuffer=nt,this.setupFrameBufferTexture=Ue,this.useMultisampledRTT=Ie,this.dispose=q}function r2(i,e){function t(n,s=Cs){let r,o=Ht.getTransfer(s);if(n===li)return i.UNSIGNED_BYTE;if(n===Gc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Vc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ju)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ku)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ju)return i.BYTE;if(n===$u)return i.SHORT;if(n===Bo)return i.UNSIGNED_SHORT;if(n===Hc)return i.INT;if(n===Vi)return i.UNSIGNED_INT;if(n===ii)return i.FLOAT;if(n===vi)return i.HALF_FLOAT;if(n===Qu)return i.ALPHA;if(n===ef)return i.RGB;if(n===Wi)return i.RGBA;if(n===ts)return i.DEPTH_COMPONENT;if(n===ss)return i.DEPTH_STENCIL;if(n===Wc)return i.RED;if(n===Xc)return i.RED_INTEGER;if(n===nr)return i.RG;if(n===qc)return i.RG_INTEGER;if(n===Yc)return i.RGBA_INTEGER;if(n===Ya||n===Za||n===Ja||n===$a)if(o===$t)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ya)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===$a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ya)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Za)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ja)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===$a)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Zc||n===Jc||n===$c||n===jc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Zc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Jc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===$c)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===jc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Kc||n===Qc||n===eh||n===th||n===nh||n===ja||n===ih)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Kc||n===Qc)return o===$t?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===eh)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===th)return r.COMPRESSED_R11_EAC;if(n===nh)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ja)return r.COMPRESSED_RG11_EAC;if(n===ih)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===sh||n===rh||n===oh||n===ah||n===lh||n===ch||n===hh||n===uh||n===fh||n===dh||n===ph||n===mh||n===gh||n===xh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===sh)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===rh)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===oh)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ah)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===lh)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ch)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===hh)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===uh)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===fh)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===dh)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ph)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===mh)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===gh)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===xh)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===yh||n===_h||n===vh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===yh)return o===$t?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===_h)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===vh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Mh||n===Sh||n===Ka||n===bh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Mh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Sh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ka)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===bh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Fr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var o2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,a2=`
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

}`,Rf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Pa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new yi({vertexShader:o2,fragmentShader:a2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new It(new Pi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Cf=class extends ns{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,h=null,f=null,u=null,p=null,m=null,g=null,w=typeof XRWebGLBinding<"u",v=new Rf,_={},b=t.getContextAttributes(),P=null,C=null,R=[],T=[],d=new Se,S=null,H=null,U=new Wn;U.viewport=new en;let G=new Wn;G.viewport=new en;let z=[U,G],N=new Oc,V=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(E){let x=R[E];return x===void 0&&(x=new Ao,R[E]=x),x.getTargetRaySpace()},this.getControllerGrip=function(E){let x=R[E];return x===void 0&&(x=new Ao,R[E]=x),x.getGripSpace()},this.getHand=function(E){let x=R[E];return x===void 0&&(x=new Ao,R[E]=x),x.getHandSpace()};function $(E){let x=T.indexOf(E.inputSource);if(x===-1)return;let oe=R[x];oe!==void 0&&(oe.update(E.inputSource,E.frame,h||o),oe.dispatchEvent({type:E.type,data:E.inputSource}))}function X(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",ee);for(let E=0;E<R.length;E++){let x=T[E];x!==null&&(T[E]=null,R[E].disconnect(x))}V=null,q=null,v.reset();for(let E in _)delete _[E];if(e.setRenderTarget(P),m=null,p=null,u=null,s=null,C=null,ue.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(d.width,d.height,!1),H!==null){let E=H.camera;E.fov=H.fov,E.zoom=H.zoom,E.updateProjectionMatrix(),H=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(E){r=E,n.isPresenting===!0&&_t("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(E){a=E,n.isPresenting===!0&&_t("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(E){h=E},this.getBaseLayer=function(){return p!==null?p:m},this.getBinding=function(){return u===null&&w&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(E){if(s=E,s!==null){if(P=e.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",X),s.addEventListener("inputsourceschange",ee),b.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(d),w&&"createProjectionLayer"in XRWebGLBinding.prototype){let oe=null,lt=null,Ce=null;b.depth&&(Ce=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=b.stencil?ss:ts,lt=b.stencil?Fr:Vi);let st={colorFormat:t.RGBA8,depthFormat:Ce,scaleFactor:r};u=this.getBinding(),p=u.createProjectionLayer(st),s.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),C=new ni(p.textureWidth,p.textureHeight,{format:Wi,type:li,depthTexture:new Hi(p.textureWidth,p.textureHeight,lt,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let oe={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,oe),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),C=new ni(m.framebufferWidth,m.framebufferHeight,{format:Wi,type:li,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(l),h=null,o=await s.requestReferenceSpace(a),ue.setContext(s),ue.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function ee(E){for(let x=0;x<E.removed.length;x++){let oe=E.removed[x],lt=T.indexOf(oe);lt>=0&&(T[lt]=null,R[lt].disconnect(oe))}for(let x=0;x<E.added.length;x++){let oe=E.added[x],lt=T.indexOf(oe);if(lt===-1){for(let st=0;st<R.length;st++)if(st>=T.length){T.push(oe),lt=st;break}else if(T[st]===null){T[st]=oe,lt=st;break}if(lt===-1)break}let Ce=R[lt];Ce&&Ce.connect(oe)}}function j(E,x){x===null?E.matrixWorld.copy(E.matrix):E.matrixWorld.multiplyMatrices(x.matrixWorld,E.matrix),E.matrixWorldInverse.copy(E.matrixWorld).invert()}this.updateCamera=function(E){if(s===null)return;let x=E.near,oe=E.far;v.texture!==null&&(v.depthNear>0&&(x=v.depthNear),v.depthFar>0&&(oe=v.depthFar)),N.near=G.near=U.near=x,N.far=G.far=U.far=oe,(V!==N.near||q!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),V=N.near,q=N.far),N.layers.mask=E.layers.mask|6,U.layers.mask=N.layers.mask&-5,G.layers.mask=N.layers.mask&-3;let lt=E.parent,Ce=N.cameras;j(N,lt);for(let st=0;st<Ce.length;st++)j(Ce[st],lt);N.projectionMatrix.copy(U.projectionMatrix),N.projectionMatrixInverse.copy(U.projectionMatrixInverse),H===null&&E.isPerspectiveCamera&&(H={camera:E,fov:E.fov,zoom:E.zoom}),Q(E,N,lt)};function Q(E,x,oe){oe===null?E.matrix.copy(x.matrixWorld):(E.matrix.copy(oe.matrixWorld),E.matrix.invert(),E.matrix.multiply(x.matrixWorld)),E.matrix.decompose(E.position,E.quaternion,E.scale),E.updateMatrixWorld(!0),E.projectionMatrix.copy(x.projectionMatrix),E.projectionMatrixInverse.copy(x.projectionMatrixInverse),E.isPerspectiveCamera&&(E.fov=wo*2*Math.atan(1/E.projectionMatrix.elements[5]),E.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(p===null&&m===null))return l},this.setFoveation=function(E){l=E,p!==null&&(p.fixedFoveation=E),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=E)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(N)},this.getCameraTexture=function(E){return _[E]};let we=null;function ke(E,x){if(f=x.getViewerPose(h||o),g=x,f!==null){let oe=f.views;m!==null&&(e.setRenderTargetFramebuffer(C,m.framebuffer),e.setRenderTarget(C));let lt=!1;oe.length!==N.cameras.length&&(N.cameras.length=0,lt=!0);for(let ft=0;ft<oe.length;ft++){let St=oe[ft],bt=null;if(m!==null)bt=m.getViewport(St);else{let Le=u.getViewSubImage(p,St);bt=Le.viewport,ft===0&&(e.setRenderTargetTextures(C,Le.colorTexture,Le.depthStencilTexture),e.setRenderTarget(C))}let pe=z[ft];pe===void 0&&(pe=new Wn,pe.layers.enable(ft),pe.viewport=new en,z[ft]=pe),pe.matrix.fromArray(St.transform.matrix),pe.matrix.decompose(pe.position,pe.quaternion,pe.scale),pe.projectionMatrix.fromArray(St.projectionMatrix),pe.projectionMatrixInverse.copy(pe.projectionMatrix).invert(),pe.viewport.set(bt.x,bt.y,bt.width,bt.height),ft===0&&(N.matrix.copy(pe.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),lt===!0&&N.cameras.push(pe)}let Ce=s.enabledFeatures;if(Ce&&Ce.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&w){u=n.getBinding();let ft=u.getDepthInformation(oe[0]);ft&&ft.isValid&&ft.texture&&v.init(ft,s.renderState)}if(Ce&&Ce.includes("camera-access")&&w){e.state.unbindTexture(),u=n.getBinding();for(let ft=0;ft<oe.length;ft++){let St=oe[ft].camera;if(St){let bt=_[St];bt||(bt=new Pa,_[St]=bt);let pe=u.getCameraImage(St);bt.sourceTexture=pe}}}}for(let oe=0;oe<R.length;oe++){let lt=T[oe],Ce=R[oe];lt!==null&&Ce!==void 0&&Ce.update(lt,x,h||o)}we&&we(E,x),x.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:x}),g=null}let ue=new Sp;ue.setAnimationLoop(ke),this.setAnimationLoop=function(E){we=E},this.dispose=function(){}}},l2=new qt,Lp=new Rt;Lp.set(-1,0,0,0,1,0,0,0,1);function c2(i,e){function t(v,_){v.matrixAutoUpdate===!0&&v.updateMatrix(),_.value.copy(v.matrix)}function n(v,_){_.color.getRGB(v.fogColor.value,hf(i)),_.isFog?(v.fogNear.value=_.near,v.fogFar.value=_.far):_.isFogExp2&&(v.fogDensity.value=_.density)}function s(v,_,b,P,C){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?r(v,_):_.isMeshLambertMaterial?(r(v,_),_.envMap&&(v.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(r(v,_),u(v,_)):_.isMeshPhongMaterial?(r(v,_),f(v,_),_.envMap&&(v.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(r(v,_),p(v,_),_.isMeshPhysicalMaterial&&m(v,_,C)):_.isMeshMatcapMaterial?(r(v,_),g(v,_)):_.isMeshDepthMaterial?r(v,_):_.isMeshDistanceMaterial?(r(v,_),w(v,_)):_.isMeshNormalMaterial?r(v,_):_.isLineBasicMaterial?(o(v,_),_.isLineDashedMaterial&&a(v,_)):_.isPointsMaterial?l(v,_,b,P):_.isSpriteMaterial?h(v,_):_.isShadowMaterial?(v.color.value.copy(_.color),v.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function r(v,_){v.opacity.value=_.opacity,_.color&&v.diffuse.value.copy(_.color),_.emissive&&v.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(v.map.value=_.map,t(_.map,v.mapTransform)),_.alphaMap&&(v.alphaMap.value=_.alphaMap,t(_.alphaMap,v.alphaMapTransform)),_.bumpMap&&(v.bumpMap.value=_.bumpMap,t(_.bumpMap,v.bumpMapTransform),v.bumpScale.value=_.bumpScale,_.side===Hn&&(v.bumpScale.value*=-1)),_.normalMap&&(v.normalMap.value=_.normalMap,t(_.normalMap,v.normalMapTransform),v.normalScale.value.copy(_.normalScale),_.side===Hn&&v.normalScale.value.negate()),_.displacementMap&&(v.displacementMap.value=_.displacementMap,t(_.displacementMap,v.displacementMapTransform),v.displacementScale.value=_.displacementScale,v.displacementBias.value=_.displacementBias),_.emissiveMap&&(v.emissiveMap.value=_.emissiveMap,t(_.emissiveMap,v.emissiveMapTransform)),_.specularMap&&(v.specularMap.value=_.specularMap,t(_.specularMap,v.specularMapTransform)),_.alphaTest>0&&(v.alphaTest.value=_.alphaTest);let b=e.get(_),P=b.envMap,C=b.envMapRotation;P&&(v.envMap.value=P,v.envMapRotation.value.setFromMatrix4(l2.makeRotationFromEuler(C)).transpose(),P.isCubeTexture&&P.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(Lp),v.reflectivity.value=_.reflectivity,v.ior.value=_.ior,v.refractionRatio.value=_.refractionRatio),_.lightMap&&(v.lightMap.value=_.lightMap,v.lightMapIntensity.value=_.lightMapIntensity,t(_.lightMap,v.lightMapTransform)),_.aoMap&&(v.aoMap.value=_.aoMap,v.aoMapIntensity.value=_.aoMapIntensity,t(_.aoMap,v.aoMapTransform))}function o(v,_){v.diffuse.value.copy(_.color),v.opacity.value=_.opacity,_.map&&(v.map.value=_.map,t(_.map,v.mapTransform))}function a(v,_){v.dashSize.value=_.dashSize,v.totalSize.value=_.dashSize+_.gapSize,v.scale.value=_.scale}function l(v,_,b,P){v.diffuse.value.copy(_.color),v.opacity.value=_.opacity,v.size.value=_.size*b,v.scale.value=P*.5,_.map&&(v.map.value=_.map,t(_.map,v.uvTransform)),_.alphaMap&&(v.alphaMap.value=_.alphaMap,t(_.alphaMap,v.alphaMapTransform)),_.alphaTest>0&&(v.alphaTest.value=_.alphaTest)}function h(v,_){v.diffuse.value.copy(_.color),v.opacity.value=_.opacity,v.rotation.value=_.rotation,_.map&&(v.map.value=_.map,t(_.map,v.mapTransform)),_.alphaMap&&(v.alphaMap.value=_.alphaMap,t(_.alphaMap,v.alphaMapTransform)),_.alphaTest>0&&(v.alphaTest.value=_.alphaTest)}function f(v,_){v.specular.value.copy(_.specular),v.shininess.value=Math.max(_.shininess,1e-4)}function u(v,_){_.gradientMap&&(v.gradientMap.value=_.gradientMap)}function p(v,_){v.metalness.value=_.metalness,_.metalnessMap&&(v.metalnessMap.value=_.metalnessMap,t(_.metalnessMap,v.metalnessMapTransform)),v.roughness.value=_.roughness,_.roughnessMap&&(v.roughnessMap.value=_.roughnessMap,t(_.roughnessMap,v.roughnessMapTransform)),_.envMap&&(v.envMapIntensity.value=_.envMapIntensity)}function m(v,_,b){v.ior.value=_.ior,_.diffuseRoughness>0&&(v.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(v.diffuseRoughnessMap.value=_.diffuseRoughnessMap,t(_.diffuseRoughnessMap,v.diffuseRoughnessMapTransform))),_.sheen>0&&(v.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),v.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(v.sheenColorMap.value=_.sheenColorMap,t(_.sheenColorMap,v.sheenColorMapTransform)),_.sheenRoughnessMap&&(v.sheenRoughnessMap.value=_.sheenRoughnessMap,t(_.sheenRoughnessMap,v.sheenRoughnessMapTransform))),_.clearcoat>0&&(v.clearcoat.value=_.clearcoat,v.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(v.clearcoatMap.value=_.clearcoatMap,t(_.clearcoatMap,v.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,t(_.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(v.clearcoatNormalMap.value=_.clearcoatNormalMap,t(_.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===Hn&&v.clearcoatNormalScale.value.negate())),_.dispersion>0&&(v.dispersion.value=_.dispersion),_.retroreflectivity>0&&(v.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(v.iridescence.value=_.iridescence,v.iridescenceIOR.value=_.iridescenceIOR,v.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,v.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(v.iridescenceMap.value=_.iridescenceMap,t(_.iridescenceMap,v.iridescenceMapTransform)),_.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=_.iridescenceThicknessMap,t(_.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),_.transmission>0&&(v.transmission.value=_.transmission,v.transmissionSamplerMap.value=b.texture,v.transmissionSamplerSize.value.set(b.width,b.height),_.transmissionMap&&(v.transmissionMap.value=_.transmissionMap,t(_.transmissionMap,v.transmissionMapTransform)),v.thickness.value=_.thickness,_.thicknessMap&&(v.thicknessMap.value=_.thicknessMap,t(_.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=_.attenuationDistance,v.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(v.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(v.anisotropyMap.value=_.anisotropyMap,t(_.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=_.specularIntensity,v.specularColor.value.copy(_.specularColor),_.specularColorMap&&(v.specularColorMap.value=_.specularColorMap,t(_.specularColorMap,v.specularColorMapTransform)),_.specularIntensityMap&&(v.specularIntensityMap.value=_.specularIntensityMap,t(_.specularIntensityMap,v.specularIntensityMapTransform))}function g(v,_){_.matcap&&(v.matcap.value=_.matcap)}function w(v,_){let b=e.get(_).light;v.referencePosition.value.setFromMatrixPosition(b.matrixWorld),v.nearDistance.value=b.shadow.camera.near,v.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function h2(i,e,t,n){let s={},r={};function o(b,P){let C=P.program;n.uniformBlockBinding(b,C,s[b.id])}function a(b,P){let C=s[b.id];C===void 0&&(g(b),C=l(b),s[b.id]=C,b.addEventListener("dispose",v));let R=P.program;n.updateUBOMapping(b,R);let T=e.render.frame;r[b.id]!==T&&(h(b),r[b.id]=T)}function l(b){let P=i.createBuffer(),C=b.__size,R=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,P),i.bufferData(i.UNIFORM_BUFFER,C,R),i.bindBuffer(i.UNIFORM_BUFFER,null),P}function h(b){let P=s[b.id],C=b.uniforms,R=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,P);for(let T=0,d=C.length;T<d;T++){let S=C[T];if(Array.isArray(S))for(let H=0,U=S.length;H<U;H++)f(S[H],T,H,R);else f(S,T,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(b,P,C,R){if(p(b,P,C,R)===!0){let T=b.__offset,d=b.value;if(Array.isArray(d)){let S=0;for(let H=0;H<d.length;H++){let U=d[H],G=w(U,!0);u(U,b.__data,S),S+=G.storage/Float32Array.BYTES_PER_ELEMENT}}else u(d,b.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,b.__data)}}function u(b,P,C){typeof b=="number"||typeof b=="boolean"?P[C]=b:b.isMatrix3?(P[C]=b.elements[0],P[C+1]=b.elements[1],P[C+2]=b.elements[2],P[C+3]=0,P[C+4]=b.elements[3],P[C+5]=b.elements[4],P[C+6]=b.elements[5],P[C+7]=0,P[C+8]=b.elements[6],P[C+9]=b.elements[7],P[C+10]=b.elements[8],P[C+11]=0):ArrayBuffer.isView(b)?P.set(b.subarray(0,P.length-C),C):b.toArray(P,C)}function p(b,P,C,R){let T=b.value,d=P+"_"+C;if(Array.isArray(T)){R[d]===void 0&&(R[d]=[]);let S=R[d],H=!1;for(let U=0;U<T.length;U++)m(T[U],S,U)===!0&&(H=!0);return H}return m(T,R,d)}function m(b,P,C){if(P[C]===void 0)return typeof b=="number"||typeof b=="boolean"?P[C]=b:ArrayBuffer.isView(b)?P[C]=b.slice():P[C]=b.clone(),!0;{let R=P[C];if(typeof b=="number"||typeof b=="boolean"){if(R!==b)return P[C]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(R.equals(b)===!1)return R.copy(b),!0}}return!1}function g(b){let P=b.uniforms,C=0,R=16;for(let d=0,S=P.length;d<S;d++){let H=Array.isArray(P[d])?P[d]:[P[d]];for(let U=0,G=H.length;U<G;U++){let z=H[U],N=Array.isArray(z.value)?z.value:[z.value],V=Array.isArray(P[d])||Array.isArray(z.value),q=C;for(let X=0,ee=N.length;X<ee;X++){let j=N[X],Q=w(j,V),we=C%R,ke=we%Q.boundary,ue=we+ke;C+=ke,ue!==0&&R-ue<Q.storage&&(C+=R-ue),X===0&&(q=C),C+=Q.storage}let $=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new $((C-q)/Float32Array.BYTES_PER_ELEMENT),z.__offset=q}}let T=C%R;return T>0&&(C+=R-T),b.__size=C,b.__cache={},this}function w(b,P){let C={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(C.boundary=4,C.storage=4):b.isVector2?(C.boundary=8,C.storage=8):b.isVector3||b.isColor?(C.boundary=16,C.storage=12):b.isVector4?(C.boundary=16,C.storage=16):b.isMatrix3?(C.boundary=16,C.storage=48):b.isMatrix4?(C.boundary=16,C.storage=64):b.isTexture?_t("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(C.boundary=16,C.storage=b.byteLength):_t("WebGLRenderer: Unsupported uniform value type.",b),P===!0&&(C.boundary=16,C.storage=Math.ceil(C.storage/16)*16),C}function v(b){let P=b.target;P.removeEventListener("dispose",v),i.deleteBuffer(s[P.id]),delete s[P.id],delete r[P.id]}function _(){for(let b in s)i.deleteBuffer(s[b]);s={},r={}}return{bind:o,update:a,dispose:_}}var u2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),rs=null;function f2(){return rs===null&&(rs=new Ra(u2,16,16,nr,vi),rs.name="DFG_LUT",rs.minFilter=ei,rs.magFilter=ei,rs.wrapS=Qi,rs.wrapT=Qi,rs.generateMipmaps=!1,rs.needsUpdate=!0),rs}var Ph=class{constructor(e={}){let{canvas:t=H0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:p=!1,outputBufferType:m=li}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let w=m,v=new Set([Yc,qc,Xc]),_=new Set([li,Vi,Bo,Fr,Gc,Vc]),b=new Uint32Array(4),P=new Int32Array(4),C={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,T=null,d=[],S=[],H=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=is,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let U=this,G=!1,z=null,N=null,V=null,q=null;this._outputColorSpace=zn;let $=0,X=0,ee=null,j=-1,Q=null,we=new en,ke=new en,ue=null,E=new at(0),x=0,oe=t.width,lt=t.height,Ce=1,st=null,Bt=null,ft=new en(0,0,oe,lt),St=new en(0,0,oe,lt),bt=!1,pe=new Zs,Le=new gc,Ee=!1,Ze=!1,Ue=new qt,Ve=new Z,$e=new en,nt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},gt=!1;function Pt(){return ee===null?Ce:1}let J=n;function vn(I,M){return t.getContext(I,M)}let Nt,At,Ie,Vt,me,Be,O,A,ie,ve,de,Fe,He,ce,he,Oe,je,W,le,Me,Te,De,We;try{let I={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:f,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Ge,!1),t.addEventListener("webglcontextrestored",rt,!1),t.addEventListener("webglcontextcreationerror",Xe,!1),J===null){let M="webgl2";if(J=vn(M,I),J===null)throw vn(M)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}xt()}catch(I){throw t.removeEventListener("webglcontextlost",Ge,!1),t.removeEventListener("webglcontextrestored",rt,!1),t.removeEventListener("webglcontextcreationerror",Xe,!1),yt("WebGLRenderer: "+I.message),I}function xt(){Nt=new b_(J),Nt.init(),Te=new r2(J,Nt),At=new f_(J,Nt,e,Te),Ie=new i2(J,Nt),At.reversedDepthBuffer&&p&&Ie.buffers.depth.setReversed(!0),N=J.createFramebuffer(),V=J.createFramebuffer(),q=J.createFramebuffer(),Vt=new T_(J),me=new Vv,Be=new s2(J,Nt,Ie,me,At,Te,Vt),O=new S_(U),A=new Ex(J),De=new h_(J,A),ie=new w_(J,A,Vt,De),ve=new R_(J,ie,A,De,Vt),W=new A_(J,At,Be),he=new d_(me),de=new Gv(U,O,Nt,At,De,he),Fe=new c2(U,me),He=new Xv,ce=new jv(Nt),je=new c_(U,O,Ie,ve,g,l),Oe=new n2(U,ve,At),We=new h2(J,Vt,At,Ie),le=new u_(J,Nt,Vt),Me=new E_(J,Nt,Vt),Vt.programs=de.programs,U.capabilities=At,U.extensions=Nt,U.properties=me,U.renderLists=He,U.shadowMap=Oe,U.state=Ie,U.info=Vt}w!==li&&(H=new I_(w,t.width,t.height,a,s,r));let ge=new Cf(U,J);this.xr=ge,this.getContext=function(){return J},this.getContextAttributes=function(){return J.getContextAttributes()},this.forceContextLoss=function(){let I=Nt.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=Nt.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return Ce},this.setPixelRatio=function(I){I===void 0||I===Ce||(Ce=I,this.setSize(oe,lt,!1))},this.getSize=function(I){return I.set(oe,lt)},this.setSize=function(I,M,re=!0){if(ge.isPresenting){_t("WebGLRenderer: Can't change size while VR device is presenting.");return}oe=I,lt=M,t.width=Math.floor(I*Ce),t.height=Math.floor(M*Ce),re===!0&&(t.style.width=I+"px",t.style.height=M+"px"),H!==null&&H.setSize(t.width,t.height),this.setViewport(0,0,I,M)},this.getDrawingBufferSize=function(I){return I.set(oe*Ce,lt*Ce).floor()},this.setDrawingBufferSize=function(I,M,re){oe=I,lt=M,Ce=re,t.width=Math.floor(I*re),t.height=Math.floor(M*re),H!==null&&H.setSize(t.width,t.height),this.setViewport(0,0,I,M)},this.setEffects=function(I){if(w===li){yt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(I){for(let M=0;M<I.length;M++)if(I[M].isOutputPass===!0){_t("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}H.setEffects(I||[])},this.getCurrentViewport=function(I){return I.copy(we)},this.getViewport=function(I){return I.copy(ft)},this.setViewport=function(I,M,re,te){I.isVector4?ft.set(I.x,I.y,I.z,I.w):ft.set(I,M,re,te),Ie.viewport(we.copy(ft).multiplyScalar(Pt()).round())},this.getScissor=function(I){return I.copy(St)},this.setScissor=function(I,M,re,te){I.isVector4?St.set(I.x,I.y,I.z,I.w):St.set(I,M,re,te),Ie.scissor(ke.copy(St).multiplyScalar(Pt()).round())},this.getScissorTest=function(){return bt},this.setScissorTest=function(I){Ie.setScissorTest(bt=I)},this.setOpaqueSort=function(I){st=I},this.setTransparentSort=function(I){Bt=I},this.getClearColor=function(I){return I.copy(je.getClearColor())},this.setClearColor=function(){je.setClearColor(...arguments)},this.getClearAlpha=function(){return je.getClearAlpha()},this.setClearAlpha=function(){je.setClearAlpha(...arguments)},this.clear=function(I=!0,M=!0,re=!0){let te=0;if(I){let se=!1;if(ee!==null){let ze=ee.texture.format;se=v.has(ze)}if(se){let ze=ee.texture.type,tt=_.has(ze),Re=je.getClearColor(),Ye=je.getClearAlpha(),dt=Re.r,mt=Re.g,kt=Re.b;tt?(b[0]=dt,b[1]=mt,b[2]=kt,b[3]=Ye,J.clearBufferuiv(J.COLOR,0,b)):(P[0]=dt,P[1]=mt,P[2]=kt,P[3]=Ye,J.clearBufferiv(J.COLOR,0,P))}else te|=J.COLOR_BUFFER_BIT}M&&(te|=J.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),re&&(te|=J.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),te!==0&&J.clear(te)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(I){I.setRenderer(this),z=I},this.dispose=function(){t.removeEventListener("webglcontextlost",Ge,!1),t.removeEventListener("webglcontextrestored",rt,!1),t.removeEventListener("webglcontextcreationerror",Xe,!1),H!==null&&H.dispose(),je.dispose(),He.dispose(),ce.dispose(),Be.dispose(),me.dispose(),O.dispose(),ve.dispose(),ie.dispose(),De.dispose(),We.dispose(),de.dispose(),ge.dispose(),ge.removeEventListener("sessionstart",us),ge.removeEventListener("sessionend",Si),Jn.stop()};function Ge(I){I.preventDefault(),of("WebGLRenderer: Context Lost."),G=!0}function rt(){of("WebGLRenderer: Context Restored."),G=!1;let I=Vt.autoReset,M=Oe.enabled,re=Oe.autoUpdate,te=Oe.needsUpdate,se=Oe.type;xt(),Vt.autoReset=I,Oe.enabled=M,Oe.autoUpdate=re,Oe.needsUpdate=te,Oe.type=se}function Xe(I){yt("WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function Lt(I){let M=I.target;M.removeEventListener("dispose",Lt),Mn(M)}function Mn(I){rn(I),me.remove(I)}function rn(I){let M=me.get(I).programs;M!==void 0&&(M.forEach(function(re){de.releaseProgram(re)}),(I.isShaderMaterial||I.isNodeMaterial)&&de.releaseShaderCache(I))}this.renderBufferDirect=function(I,M,re,te,se,ze){M===null&&(M=nt);let tt=se.isMesh&&se.matrixWorld.determinantAffine()<0,Re=Yi(I,M,re,te,se);Ie.setMaterial(te,tt);let Ye=re.index,dt=1;if(te.wireframe===!0){if(Ye=ie.getWireframeAttribute(re),Ye===void 0)return;dt=2}let mt=re.drawRange,kt=re.attributes.position,it=mt.start*dt,Dt=(mt.start+mt.count)*dt;ze!==null&&(it=Math.max(it,ze.start*dt),Dt=Math.min(Dt,(ze.start+ze.count)*dt)),Ye!==null?(it=Math.max(it,0),Dt=Math.min(Dt,Ye.count)):kt!=null&&(it=Math.max(it,0),Dt=Math.min(Dt,kt.count));let Kt=Dt-it;if(Kt<0||Kt===1/0)return;De.setup(se,te,Re,re,Ye);let Qt,Jt=le;if(Ye!==null&&(Qt=A.get(Ye),Jt=Me,Jt.setIndex(Qt)),se.isMesh)te.wireframe===!0?(Ie.setLineWidth(te.wireframeLinewidth*Pt()),Jt.setMode(J.LINES)):Jt.setMode(J.TRIANGLES);else if(se.isLine){let Pn=te.linewidth;Pn===void 0&&(Pn=1),Ie.setLineWidth(Pn*Pt()),se.isLineSegments?Jt.setMode(J.LINES):se.isLineLoop?Jt.setMode(J.LINE_LOOP):Jt.setMode(J.LINE_STRIP)}else se.isPoints?Jt.setMode(J.POINTS):se.isSprite&&Jt.setMode(J.TRIANGLES);if(se.isBatchedMesh)if(Nt.get("WEBGL_multi_draw"))Jt.renderMultiDraw(se._multiDrawStarts,se._multiDrawCounts,se._multiDrawCount);else{let Pn=se._multiDrawStarts,Ke=se._multiDrawCounts,Vn=se._multiDrawCount,Yt=Ye?A.get(Ye).bytesPerElement:1,ps=me.get(te).currentProgram.getUniforms();for(let On=0;On<Vn;On++)ps.setValue(J,"_gl_DrawID",On),Jt.render(Pn[On]/Yt,Ke[On])}else if(se.isInstancedMesh)Jt.renderInstances(it,Kt,se.count);else if(re.isInstancedBufferGeometry){let Pn=re._maxInstanceCount!==void 0?re._maxInstanceCount:1/0,Ke=Math.min(re.instanceCount,Pn);Jt.renderInstances(it,Kt,Ke)}else Jt.render(it,Kt)};function ul(I,M,re,te){z!==null&&I.isNodeMaterial&&z.setObject(te,I),Ee===!0&&he.setState(I,re,!1),I.transparent===!0&&I.side===jt&&I.forceSinglePass===!1?(I.side=Hn,I.needsUpdate=!0,ds(I,M,te),I.side=ai,I.needsUpdate=!0,ds(I,M,te),I.side=jt):ds(I,M,te)}this.compile=function(I,M,re=null){re===null&&(re=I),z!==null&&z.renderStart(I,M,re),T=ce.get(re),T.init(M),S.push(T),re.traverseVisible(function(se){se.isLight&&se.layers.test(M.layers)&&(T.pushLight(se),se.castShadow&&T.pushShadow(se))}),I!==re&&I.traverseVisible(function(se){se.isLight&&se.layers.test(M.layers)&&(T.pushLight(se),se.castShadow&&T.pushShadow(se))}),T.setupLights(),z!==null&&z.updateLights(T.state.lightsArray),Ze=this.localClippingEnabled,Ee=he.init(this.clippingPlanes,Ze),Ee===!0&&he.setGlobalState(this.clippingPlanes,M),z!==null&&Oe.render(T.state.shadowsArray,re,M);let te=new Set;return I.traverse(function(se){if(!(se.isMesh||se.isPoints||se.isLine||se.isSprite))return;let ze=se.material;if(ze)if(Array.isArray(ze))for(let tt=0;tt<ze.length;tt++){let Re=ze[tt];ul(Re,re,M,se),te.add(Re)}else ul(ze,re,M,se),te.add(ze)}),T=S.pop(),z!==null&&z.renderEnd(),te},this.compileAsync=function(I,M,re=null){let te=this.compile(I,M,re);return new Promise(se=>{function ze(){if(te.forEach(function(tt){let Ye=me.get(tt).currentProgram;(Ye===void 0||Ye.isReady())&&te.delete(tt)}),te.size===0){se(I);return}setTimeout(ze,10)}Nt.get("KHR_parallel_shader_compile")!==null?ze():setTimeout(ze,10)})};let $o=null;function fn(I){$o&&$o(I)}function us(){Jn.stop()}function Si(){Jn.start()}let Jn=new Sp;Jn.setAnimationLoop(fn),typeof self<"u"&&Jn.setContext(self),this.setAnimationLoop=function(I){$o=I,ge.setAnimationLoop(I),I===null?Jn.stop():Jn.start()},ge.addEventListener("sessionstart",us),ge.addEventListener("sessionend",Si),this.render=function(I,M){if(M!==void 0&&M.isCamera!==!0){yt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(G===!0)return;z!==null&&z.renderStart(I,M);let re=ge.enabled===!0&&ge.isPresenting===!0,te=H!==null&&(ee===null||re)&&H.begin(U,ee);if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),M.parent===null&&M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),ge.enabled===!0&&ge.isPresenting===!0&&(H===null||H.isCompositing()===!1)&&(ge.cameraAutoUpdate===!0&&ge.updateCamera(M),M=ge.getCamera()),I.isScene===!0&&I.onBeforeRender(U,I,M,ee),T=ce.get(I,S.length),T.init(M),T.state.textureUnits=Be.getTextureUnits(),S.push(T),Ue.multiplyMatrices(M.projectionMatrix,M.matrixWorldInverse),M.isArrayCamera?Le.setFromArrayCamera(M):pe.setFromProjectionMatrix(Ue,Ai,M.reversedDepth),Ze=this.localClippingEnabled,Ee=he.init(this.clippingPlanes,Ze),R=He.get(I,d.length),R.init(),d.push(R),this.info.render.frame++,ge.enabled===!0&&ge.isPresenting===!0){let tt=U.xr.getDepthSensingMesh();tt!==null&&Us(tt,M,-1/0,U.sortObjects)}Us(I,M,0,U.sortObjects),R.finish(),z!==null&&z.updateLights(T.state.lightsArray),U.sortObjects===!0&&R.sort(st,Bt),gt=ge.enabled===!1||ge.isPresenting===!1||ge.hasDepthSensing()===!1,gt&&je.addToRenderList(R,I),this.info.autoReset===!0&&this.info.reset(),Ee===!0&&he.beginShadows();let se=T.state.shadowsArray;if(Oe.render(se,I,M),Ee===!0&&he.endShadows(),(te&&H.hasRenderPass())===!1){let tt=R.opaque,Re=R.transmissive;if(T.setupLights(),M.isArrayCamera){let Ye=M.cameras;if(Re.length>0)for(let dt=0,mt=Ye.length;dt<mt;dt++){let kt=Ye[dt];bi(tt,Re,I,kt)}gt&&je.render(I);for(let dt=0,mt=Ye.length;dt<mt;dt++){let kt=Ye[dt];fs(R,I,kt,kt.viewport)}}else Re.length>0&&bi(tt,Re,I,M),gt&&je.render(I),fs(R,I,M)}ee!==null&&X===0&&(Be.updateMultisampleRenderTarget(ee),Be.updateRenderTargetMipmap(ee)),te&&H.end(U),I.isScene===!0&&I.onAfterRender(U,I,M),De.resetDefaultState(),j=-1,Q=null,S.pop(),S.length>0?(T=S[S.length-1],Be.setTextureUnits(T.state.textureUnits),Ee===!0&&he.setGlobalState(U.clippingPlanes,T.state.camera)):T=null,d.pop(),d.length>0?R=d[d.length-1]:R=null,z!==null&&z.renderEnd()};function Us(I,M,re,te){if(I.visible===!1)return;if(I.layers.test(M.layers)){if(I.isGroup)re=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(M);else if(I.isLight)T.pushLight(I),I.castShadow&&T.pushShadow(I);else if(I.isSprite){let tt=M.isArrayCamera?Le:pe;if(!I.frustumCulled||I.intersectsFrustum(tt)){te&&$e.setFromMatrixPosition(I.matrixWorld).applyMatrix4(Ue);let Re=ve.update(I),Ye=I.material;Ye.visible&&R.push(I,Re,Ye,re,$e.z,null,M)}}else if(I.isMesh||I.isLine||I.isPoints){let tt=M.isArrayCamera?Le:pe;if(!I.frustumCulled||I.intersectsFrustum(tt)){let Re=ve.update(I),Ye=I.material;if(te&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),$e.copy(I.boundingSphere.center)):(Re.boundingSphere===null&&Re.computeBoundingSphere(),$e.copy(Re.boundingSphere.center)),$e.applyMatrix4(I.matrixWorld).applyMatrix4(Ue)),Array.isArray(Ye)){let dt=Re.groups;for(let mt=0,kt=dt.length;mt<kt;mt++){let it=dt[mt],Dt=Ye[it.materialIndex];Dt&&Dt.visible&&R.push(I,Re,Dt,re,$e.z,it,M)}}else Ye.visible&&R.push(I,Re,Ye,re,$e.z,null,M)}}}let ze=I.children;for(let tt=0,Re=ze.length;tt<Re;tt++)Us(ze[tt],M,re,te)}function fs(I,M,re,te){let{opaque:se,transmissive:ze,transparent:tt}=I;T.setupLightsView(re),Ee===!0&&he.setGlobalState(U.clippingPlanes,re),te&&Ie.viewport(we.copy(te)),se.length>0&&dn(se,M,re),ze.length>0&&dn(ze,M,re),tt.length>0&&dn(tt,M,re),Ie.buffers.depth.setTest(!0),Ie.buffers.depth.setMask(!0),Ie.buffers.color.setMask(!0),Ie.setPolygonOffset(!1)}function bi(I,M,re,te){if((re.isScene===!0?re.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[te.id]===void 0){let it=Nt.has("EXT_color_buffer_half_float")||Nt.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[te.id]=new ni(1,1,{generateMipmaps:!0,type:it?vi:li,minFilter:Ur,samples:Math.max(4,At.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ht.workingColorSpace})}let ze=T.state.transmissionRenderTarget[te.id],tt=te.viewport||we;ze.setSize(tt.z*U.transmissionResolutionScale,tt.w*U.transmissionResolutionScale);let Re=U.getRenderTarget(),Ye=U.getActiveCubeFace(),dt=U.getActiveMipmapLevel();U.setRenderTarget(ze),U.getClearColor(E),x=U.getClearAlpha(),x<1&&U.setClearColor(16777215,.5),U.clear(),gt&&je.render(re);let mt=U.toneMapping;U.toneMapping=is;let kt=te.viewport;if(te.viewport!==void 0&&(te.viewport=void 0),T.setupLightsView(te),Ee===!0&&he.setGlobalState(U.clippingPlanes,te),dn(I,re,te),Be.updateMultisampleRenderTarget(ze),Be.updateRenderTargetMipmap(ze),Nt.has("WEBGL_multisampled_render_to_texture")===!1){let it=!1;for(let Dt=0,Kt=M.length;Dt<Kt;Dt++){let Qt=M[Dt],{object:Jt,geometry:Pn,material:Ke,group:Vn}=Qt;if(Ke.side===jt&&Jt.layers.test(te.layers)){let Yt=Ke.side;Ke.side=Hn,Ke.needsUpdate=!0,Wr(Jt,re,te,Pn,Ke,Vn),Ke.side=Yt,Ke.needsUpdate=!0,it=!0}}it===!0&&(Be.updateMultisampleRenderTarget(ze),Be.updateRenderTargetMipmap(ze))}U.setRenderTarget(Re,Ye,dt),U.setClearColor(E,x),kt!==void 0&&(te.viewport=kt),U.toneMapping=mt}function dn(I,M,re){let te=M.isScene===!0?M.overrideMaterial:null;for(let se=0,ze=I.length;se<ze;se++){let tt=I[se],{object:Re,geometry:Ye,group:dt}=tt,mt=tt.material;mt.allowOverride===!0&&te!==null&&(mt=te),Re.layers.test(re.layers)&&Wr(Re,M,re,Ye,mt,dt)}}function Wr(I,M,re,te,se,ze){z!==null&&se.isNodeMaterial&&z.setObject(I,se),I.onBeforeRender(U,M,re,te,se,ze),I.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),se.onBeforeRender(U,M,re,te,I,ze),se.transparent===!0&&se.side===jt&&se.forceSinglePass===!1?(se.side=Hn,se.needsUpdate=!0,U.renderBufferDirect(re,M,te,se,I,ze),se.side=ai,se.needsUpdate=!0,U.renderBufferDirect(re,M,te,se,I,ze),se.side=jt):U.renderBufferDirect(re,M,te,se,I,ze),I.onAfterRender(U,M,re,te,se,ze)}function qi(I){let M=0;for(let re of I)re.texture!==null&&M++;return M}function ds(I,M,re){M.isScene!==!0&&(M=nt);let te=me.get(I),se=T.state.lights,ze=T.state.shadowsArray,tt=se.state.version,Re=de.getParameters(I,se.state,ze,M,re,T.state.lightProbeGridArray),Ye=de.getProgramCacheKey(Re),dt=te.programs;te.environment=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?M.environment:null,te.fog=M.fog;let mt=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap;te.envMap=O.get(I.envMap||te.environment,mt),te.envMapRotation=te.environment!==null&&I.envMap===null?M.environmentRotation:I.envMapRotation,dt===void 0&&(I.addEventListener("dispose",Lt),dt=new Map,te.programs=dt,te.programVariants=new Map);let kt=dt.get(Ye);if(kt!==void 0){if(te.currentProgram===kt&&te.lightsStateVersion===tt)return qr(I,Re),kt}else Re.uniforms=de.getUniforms(I),z!==null&&I.isNodeMaterial&&z.build(I,re,Re),I.onBeforeCompile(Re,U),kt=de.acquireProgram(Re,Ye),dt.set(Ye,kt),te.uniforms=Re.uniforms;let it=te.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(it.clippingPlanes=he.uniform),qr(I,Re),te.needsLights=hr(I),te.lightsStateVersion=tt,te.needsLights&&(it.ambientLightColor.value=se.state.ambient,it.sunLights.value=se.state.sun,it.sunLightShadows.value=se.state.sunShadow,it.directionalLights.value=se.state.directional,it.directionalLightShadows.value=se.state.directionalShadow,it.spotLights.value=se.state.spot,it.spotLightShadows.value=se.state.spotShadow,it.rectAreaLights.value=se.state.rectArea,it.ltc_1.value=se.state.rectAreaLTC1,it.ltc_2.value=se.state.rectAreaLTC2,it.pointLights.value=se.state.point,it.pointLightShadows.value=se.state.pointShadow,it.hemisphereLights.value=se.state.hemi,it.sunShadowMatrix.value=se.state.sunShadowMatrix,it.sunShadowCascade.value=se.state.sunShadowCascade,it.directionalShadowMatrix.value=se.state.directionalShadowMatrix,it.spotLightMatrix.value=se.state.spotLightMatrix,it.spotLightMap.value=se.state.spotLightMap,it.pointShadowMatrix.value=se.state.pointShadowMatrix),te.numLightProbeGrids=qi(T.state.lightProbeGridArray),te.currentProgram=kt,te.uniformsList=null,kt}function jo(I,M,re,te,se){let ze=me.get(I),tt=ze.currentProgram.id+","+te+","+se,Re=ze.programVariants.get(tt);return Re===void 0?(Re=ds(I,M,re),ze.programVariants.set(tt,Re)):(ze.currentProgram=Re,ze.uniformsList=null,ze.outputColorSpace=te,ze.toneMapping=se),Re}function Xr(I){if(I.uniformsList===null){let M=I.currentProgram.getUniforms();I.uniformsList=Ho.seqWithValue(M.seq,I.uniforms)}return I.uniformsList}function qr(I,M){let re=me.get(I);re.outputColorSpace=M.outputColorSpace,re.batching=M.batching,re.batchingColor=M.batchingColor,re.instancing=M.instancing,re.instancingColor=M.instancingColor,re.instancingMorph=M.instancingMorph,re.skinning=M.skinning,re.morphTargets=M.morphTargets,re.morphNormals=M.morphNormals,re.morphColors=M.morphColors,re.morphTargetsCount=M.morphTargetsCount,re.numClippingPlanes=M.numClippingPlanes,re.numIntersection=M.numClipIntersection,re.vertexAlphas=M.vertexAlphas,re.vertexTangents=M.vertexTangents,re.toneMapping=M.toneMapping}function Yi(I,M,re,te,se){M.isScene!==!0&&(M=nt),Be.resetTextureUnits();let ze=M.fog,tt=te.isMeshStandardMaterial||te.isMeshLambertMaterial||te.isMeshPhongMaterial?M.environment:null,Re=ee===null?U.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:Ht.workingColorSpace,Ye=te.isMeshStandardMaterial||te.isMeshLambertMaterial&&!te.envMap||te.isMeshPhongMaterial&&!te.envMap,dt=O.get(te.envMap||tt,Ye),mt=te.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,kt=!!re.attributes.tangent&&(!!te.normalMap||te.anisotropy>0),it=!!re.morphAttributes.position,Dt=!!re.morphAttributes.normal,Kt=!!re.morphAttributes.color,Qt=is;te.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(Qt=U.toneMapping);let Jt=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,Pn=Jt!==void 0?Jt.length:0,Ke=me.get(te),Vn=T.state.lights;if(Ee===!0&&(Ze===!0||I!==Q)){let nn=I===Q&&te.id===j;he.setState(te,I,nn)}let Yt=!1,ps=!1;te.version===Ke.__version?Ke.needsLights&&Ke.lightsStateVersion!==Vn.state.version||se.isBatchedMesh&&Ke.batching===!1||!se.isBatchedMesh&&Ke.batching===!0||se.isBatchedMesh&&Ke.batchingColor===!0&&se._colorsTexture===null||se.isBatchedMesh&&Ke.batchingColor===!1&&se._colorsTexture!==null||se.isInstancedMesh&&Ke.instancing===!1||!se.isInstancedMesh&&Ke.instancing===!0||se.isSkinnedMesh&&Ke.skinning===!1||!se.isSkinnedMesh&&Ke.skinning===!0||se.isInstancedMesh&&Ke.instancingColor===!0&&se.instanceColor===null||se.isInstancedMesh&&Ke.instancingColor===!1&&se.instanceColor!==null||se.isInstancedMesh&&Ke.instancingMorph===!0&&se.morphTexture===null||se.isInstancedMesh&&Ke.instancingMorph===!1&&se.morphTexture!==null||Ke.envMap!==dt||te.fog===!0&&Ke.fog!==ze||Ke.numClippingPlanes!==void 0&&(Ke.numClippingPlanes!==he.numPlanes||Ke.numIntersection!==he.numIntersection)||Ke.vertexAlphas!==mt||Ke.vertexTangents!==kt||Ke.morphTargets!==it||Ke.morphNormals!==Dt||Ke.morphColors!==Kt||Ke.morphTargetsCount!==Pn||Ke.numLightProbeGrids!==qi(T.state.lightProbeGridArray)?Yt=!0:(Ke.outputColorSpace!==Re||Ke.toneMapping!==Qt)&&(ps=!0):(Yt=!0,Ke.__version=te.version);let On=Ke.currentProgram;(Yt===!0||ps===!0)&&(On=ps===!0?jo(te,M,se,Re,Qt):ds(te,M,se),z&&te.isNodeMaterial&&z.onUpdateProgram(te,On,Ke));let Yr=!1,Zi=!1,ms=!1,Wt=On.getUniforms(),Tn=Ke.uniforms;if(Ie.useProgram(On.program)&&(Yr=!0,Zi=!0,ms=!0),te.id!==j&&(j=te.id,Zi=!0),Yr||Q!==I){Ie.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),Wt.setValue(J,"projectionMatrix",I.projectionMatrix),Wt.setValue(J,"viewMatrix",I.matrixWorldInverse);let Zt=Wt.map.cameraPosition;Zt!==void 0&&Zt.setValue(J,Ve.setFromMatrixPosition(I.matrixWorld)),At.logarithmicDepthBuffer&&Wt.setValue(J,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(te.isMeshPhongMaterial||te.isMeshToonMaterial||te.isMeshLambertMaterial||te.isMeshBasicMaterial||te.isMeshStandardMaterial||te.isShaderMaterial)&&Wt.setValue(J,"isOrthographic",I.isOrthographicCamera===!0),Q!==I&&(Q=I,Zi=!0,ms=!0)}if(Ke.needsLights&&(Vn.state.sunShadowMap.length>0&&Wt.setValue(J,"sunShadowMap",Vn.state.sunShadowMap,Be),Vn.state.directionalShadowMap.length>0&&Wt.setValue(J,"directionalShadowMap",Vn.state.directionalShadowMap,Be),Vn.state.spotShadowMap.length>0&&Wt.setValue(J,"spotShadowMap",Vn.state.spotShadowMap,Be),Vn.state.pointShadowMap.length>0&&Wt.setValue(J,"pointShadowMap",Vn.state.pointShadowMap,Be)),se.isSkinnedMesh){Wt.setOptional(J,se,"bindMatrix"),Wt.setOptional(J,se,"bindMatrixInverse");let nn=se.skeleton;nn&&(nn.boneTexture===null&&nn.computeBoneTexture(),Wt.setValue(J,"boneTexture",nn.boneTexture,Be))}se.isBatchedMesh&&(Wt.setOptional(J,se,"batchingTexture"),Wt.setValue(J,"batchingTexture",se._matricesTexture,Be),Wt.setOptional(J,se,"batchingIdTexture"),Wt.setValue(J,"batchingIdTexture",se._indirectTexture,Be),Wt.setOptional(J,se,"batchingColorTexture"),se._colorsTexture!==null&&Wt.setValue(J,"batchingColorTexture",se._colorsTexture,Be));let fi=re.morphAttributes;if((fi.position!==void 0||fi.normal!==void 0||fi.color!==void 0)&&W.update(se,re,On),(Zi||Ke.receiveShadow!==se.receiveShadow)&&(Ke.receiveShadow=se.receiveShadow,Wt.setValue(J,"receiveShadow",se.receiveShadow)),(te.isMeshStandardMaterial||te.isMeshLambertMaterial||te.isMeshPhongMaterial)&&te.envMap===null&&M.environment!==null&&(Tn.envMapIntensity.value=M.environmentIntensity),Tn.dfgLUT!==void 0&&(Tn.dfgLUT.value=f2()),Zi){if(Wt.setValue(J,"toneMappingExposure",U.toneMappingExposure),Ke.needsLights&&cr(Tn,ms),ze&&te.fog===!0&&Fe.refreshFogUniforms(Tn,ze),Fe.refreshMaterialUniforms(Tn,te,Ce,lt,T.state.transmissionRenderTarget[I.id]),Ke.needsLights&&Ke.numLightProbeGrids>0){let nn=C,Zt=0;for(let $n of T.state.lightProbeGridArray)$n.texture!==null&&(nn.textures[Zt]=$n.texture,nn.min[Zt]=$n.boundingBox.min,nn.max[Zt]=$n.boundingBox.max,nn.resolution[Zt]=$n.resolution,nn.intensity[Zt]=$n.intensity,Zt++);for(let $n in nn)nn[$n].length=Zt;Tn.probesSH.value=nn.textures,Tn.probesMin.value=nn.min,Tn.probesMax.value=nn.max,Tn.probesResolution.value=nn.resolution,Tn.probesIntensity.value=nn.intensity}Ho.upload(J,Xr(Ke),Tn,Be)}if(te.isShaderMaterial&&te.uniformsNeedUpdate===!0&&(Ho.upload(J,Xr(Ke),Tn,Be),te.uniformsNeedUpdate=!1),te.isSpriteMaterial&&Wt.setValue(J,"center",se.center),Wt.setValue(J,"modelViewMatrix",se.modelViewMatrix),Wt.setValue(J,"normalMatrix",se.normalMatrix),Wt.setValue(J,"modelMatrix",se.matrixWorld),te.uniformsGroups!==void 0){let nn=te.uniformsGroups;for(let Zt=0,$n=nn.length;Zt<$n;Zt++){let Ni=nn[Zt];We.update(Ni,On),We.bind(Ni,On)}}return On}function cr(I,M){I.ambientLightColor.needsUpdate=M,I.sunLights.needsUpdate=M,I.sunLightShadows.needsUpdate=M,I.directionalLights.needsUpdate=M,I.directionalLightShadows.needsUpdate=M,I.pointLights.needsUpdate=M,I.pointLightShadows.needsUpdate=M,I.spotLights.needsUpdate=M,I.spotLightShadows.needsUpdate=M,I.rectAreaLights.needsUpdate=M,I.hemisphereLights.needsUpdate=M}function hr(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return ee},this.setRenderTargetTextures=function(I,M,re){let te=me.get(I);te.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,te.__autoAllocateDepthBuffer===!1&&(te.__useRenderToTexture=!1),me.get(I.texture).__webglTexture=M,me.get(I.depthTexture).__webglTexture=te.__autoAllocateDepthBuffer?void 0:re,te.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,M){let re=me.get(I);re.__webglFramebuffer=M,re.__useDefaultFramebuffer=M===void 0},this.setRenderTarget=function(I,M=0,re=0){ee=I,$=M,X=re;let te=null,se=!1,ze=!1;if(I){let Re=me.get(I);if(Re.__useDefaultFramebuffer!==void 0){Ie.bindFramebuffer(J.FRAMEBUFFER,Re.__webglFramebuffer),we.copy(I.viewport),ke.copy(I.scissor),ue=I.scissorTest,Ie.viewport(we),Ie.scissor(ke),Ie.setScissorTest(ue),j=-1;return}else if(Re.__webglFramebuffer===void 0)Be.setupRenderTarget(I);else if(Re.__hasExternalTextures)Be.rebindTextures(I,me.get(I.texture).__webglTexture,me.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let mt=I.depthTexture;if(Re.__boundDepthTexture!==mt){if(mt!==null&&me.has(mt)&&(I.width!==mt.image.width||I.height!==mt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Be.setupDepthRenderbuffer(I)}}let Ye=I.texture;(Ye.isData3DTexture||Ye.isDataArrayTexture||Ye.isCompressedArrayTexture)&&(ze=!0);let dt=me.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(dt[M])?te=dt[M][re]:te=dt[M],se=!0):I.samples>0&&Be.useMultisampledRTT(I)===!1?te=me.get(I).__webglMultisampledFramebuffer:Array.isArray(dt)?te=dt[re]:te=dt,we.copy(I.viewport),ke.copy(I.scissor),ue=I.scissorTest}else we.copy(ft).multiplyScalar(Ce).round(),ke.copy(St).multiplyScalar(Ce).round(),ue=bt;if(re!==0&&(te=N),Ie.bindFramebuffer(J.FRAMEBUFFER,te)&&Ie.drawBuffers(I,te),Ie.viewport(we),Ie.scissor(ke),Ie.setScissorTest(ue),se){let Re=me.get(I.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+M,Re.__webglTexture,re)}else if(ze){let Re=M;for(let Ye=0;Ye<I.textures.length;Ye++){let dt=me.get(I.textures[Ye]);J.framebufferTextureLayer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+Ye,dt.__webglTexture,re,Re)}}else if(I!==null&&re!==0){let Re=me.get(I.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,Re.__webglTexture,re)}j=-1};function Di(I){let M=me.get(I);return(M.__readFormat!==I.format||M.__readType!==I.type)&&(M.__readFormat=I.format,M.__readType=I.type,M.__formatReadable=At.textureFormatReadable(I.format),M.__typeReadable=At.textureTypeReadable(I.type)),M}this.readRenderTargetPixels=function(I,M,re,te,se,ze,tt,Re=0){if(!(I&&I.isWebGLRenderTarget)){yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ye=me.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&tt!==void 0&&(Ye=Ye[tt]),Array.isArray(Ye)&&(Ye=Ye[0]),Ye){let dt=Ie.getBoundFramebuffer(J.READ_FRAMEBUFFER);Ie.bindFramebuffer(J.READ_FRAMEBUFFER,Ye);try{let mt=I.textures[Re],kt=mt.format,it=mt.type;I.textures.length>1&&J.readBuffer(J.COLOR_ATTACHMENT0+Re);let Dt=Di(mt);if(Dt.__formatReadable===!1){yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Dt.__typeReadable===!1){yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}M>=0&&M<=I.width-te&&re>=0&&re<=I.height-se&&J.readPixels(M,re,te,se,Te.convert(kt),Te.convert(it),ze)}finally{Ie.bindFramebuffer(J.READ_FRAMEBUFFER,dt)}}},this.readRenderTargetPixelsAsync=async function(I,M,re,te,se,ze,tt,Re=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ye=me.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&tt!==void 0&&(Ye=Ye[tt]),Array.isArray(Ye)&&(Ye=Ye[0]),Ye)if(M>=0&&M<=I.width-te&&re>=0&&re<=I.height-se){let dt=Ie.getBoundFramebuffer(J.READ_FRAMEBUFFER);Ie.bindFramebuffer(J.READ_FRAMEBUFFER,Ye);let mt=I.textures[Re],kt=mt.format,it=mt.type;I.textures.length>1&&J.readBuffer(J.COLOR_ATTACHMENT0+Re);let Dt=Di(mt);if(Dt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Dt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Kt=J.createBuffer();J.bindBuffer(J.PIXEL_PACK_BUFFER,Kt),J.bufferData(J.PIXEL_PACK_BUFFER,ze.byteLength,J.STREAM_READ),J.readPixels(M,re,te,se,Te.convert(kt),Te.convert(it),0),J.bindBuffer(J.PIXEL_PACK_BUFFER,null),Ie.bindFramebuffer(J.READ_FRAMEBUFFER,dt);let Qt=J.fenceSync(J.SYNC_GPU_COMMANDS_COMPLETE,0);return J.flush(),await V0(J,Qt,4),J.bindBuffer(J.PIXEL_PACK_BUFFER,Kt),J.getBufferSubData(J.PIXEL_PACK_BUFFER,0,ze),J.bindBuffer(J.PIXEL_PACK_BUFFER,null),J.deleteBuffer(Kt),J.deleteSync(Qt),ze}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,M=null,re=0){let te=Math.pow(2,-re),se=Math.floor(I.image.width*te),ze=Math.floor(I.image.height*te),tt=M!==null?M.x:0,Re=M!==null?M.y:0;Be.setTexture2D(I,0),Ie.activeTexture(J.TEXTURE0),J.copyTexSubImage2D(J.TEXTURE_2D,re,0,0,tt,Re,se,ze),Ie.unbindTexture()},this.copyTextureToTexture=function(I,M,re=null,te=null,se=0,ze=0){let tt,Re,Ye,dt,mt,kt,it,Dt,Kt,Qt=I.isCompressedTexture?I.mipmaps[ze]:I.image;if(re!==null)tt=re.max.x-re.min.x,Re=re.max.y-re.min.y,Ye=re.isBox3?re.max.z-re.min.z:1,dt=re.min.x,mt=re.min.y,kt=re.isBox3?re.min.z:0;else{let Wt=Math.pow(2,-se);tt=Math.floor(I.width*Wt),Re=Math.floor(I.height*Wt),I.isDataArrayTexture?Ye=Qt.depth:I.isData3DTexture?Ye=Math.floor(Qt.depth*Wt):Ye=1,dt=0,mt=0,kt=0}te!==null?(it=te.x,Dt=te.y,Kt=te.z):(it=0,Dt=0,Kt=0);let Jt=Te.convert(M.format),Pn=Te.convert(M.type),Ke;M.isData3DTexture?(Be.setTexture3D(M,0),Ke=J.TEXTURE_3D):M.isDataArrayTexture||M.isCompressedArrayTexture?(Be.setTexture2DArray(M,0),Ke=J.TEXTURE_2D_ARRAY):(Be.setTexture2D(M,0),Ke=J.TEXTURE_2D),Ie.activeTexture(J.TEXTURE0),Ie.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,M.flipY),Ie.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),Ie.pixelStorei(J.UNPACK_ALIGNMENT,M.unpackAlignment);let Vn=Ie.getParameter(J.UNPACK_ROW_LENGTH),Yt=Ie.getParameter(J.UNPACK_IMAGE_HEIGHT),ps=Ie.getParameter(J.UNPACK_SKIP_PIXELS),On=Ie.getParameter(J.UNPACK_SKIP_ROWS),Yr=Ie.getParameter(J.UNPACK_SKIP_IMAGES);Ie.pixelStorei(J.UNPACK_ROW_LENGTH,Qt.width),Ie.pixelStorei(J.UNPACK_IMAGE_HEIGHT,Qt.height),Ie.pixelStorei(J.UNPACK_SKIP_PIXELS,dt),Ie.pixelStorei(J.UNPACK_SKIP_ROWS,mt),Ie.pixelStorei(J.UNPACK_SKIP_IMAGES,kt);let Zi=I.isDataArrayTexture||I.isData3DTexture,ms=M.isDataArrayTexture||M.isData3DTexture;if(I.isDepthTexture){let Wt=me.get(I),Tn=me.get(M),fi=me.get(Wt.__renderTarget),nn=me.get(Tn.__renderTarget);Ie.bindFramebuffer(J.READ_FRAMEBUFFER,fi.__webglFramebuffer),Ie.bindFramebuffer(J.DRAW_FRAMEBUFFER,nn.__webglFramebuffer);for(let Zt=0;Zt<Ye;Zt++)Zi&&(J.framebufferTextureLayer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,me.get(I).__webglTexture,se,kt+Zt),J.framebufferTextureLayer(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,me.get(M).__webglTexture,ze,Kt+Zt)),J.blitFramebuffer(dt,mt,dt+tt,mt+Re,it,Dt,it+tt,Dt+Re,J.DEPTH_BUFFER_BIT,J.NEAREST);Ie.bindFramebuffer(J.READ_FRAMEBUFFER,null),Ie.bindFramebuffer(J.DRAW_FRAMEBUFFER,null)}else if(se!==0||I.isRenderTargetTexture||me.has(I)){let Wt=me.get(I),Tn=me.get(M);Ie.bindFramebuffer(J.READ_FRAMEBUFFER,V),Ie.bindFramebuffer(J.DRAW_FRAMEBUFFER,q);for(let fi=0;fi<Ye;fi++)Zi?J.framebufferTextureLayer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,Wt.__webglTexture,se,kt+fi):J.framebufferTexture2D(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,Wt.__webglTexture,se),ms?J.framebufferTextureLayer(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,Tn.__webglTexture,ze,Kt+fi):J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,Tn.__webglTexture,ze),se!==0?J.blitFramebuffer(dt,mt,dt+tt,mt+Re,it,Dt,it+tt,Dt+Re,J.COLOR_BUFFER_BIT,J.NEAREST):ms?J.copyTexSubImage3D(Ke,ze,it,Dt,Kt+fi,dt,mt,tt,Re):J.copyTexSubImage2D(Ke,ze,it,Dt,dt,mt,tt,Re);Ie.bindFramebuffer(J.READ_FRAMEBUFFER,null),Ie.bindFramebuffer(J.DRAW_FRAMEBUFFER,null)}else ms?I.isDataTexture||I.isData3DTexture?J.texSubImage3D(Ke,ze,it,Dt,Kt,tt,Re,Ye,Jt,Pn,Qt.data):M.isCompressedArrayTexture?J.compressedTexSubImage3D(Ke,ze,it,Dt,Kt,Qt.width,Qt.height,Ye,Jt,Qt.data):J.texSubImage3D(Ke,ze,it,Dt,Kt,tt,Re,Ye,Jt,Pn,Qt):I.isDataTexture?J.texSubImage2D(J.TEXTURE_2D,ze,it,Dt,tt,Re,Jt,Pn,Qt.data):I.isCompressedTexture?J.compressedTexSubImage2D(J.TEXTURE_2D,ze,it,Dt,Qt.width,Qt.height,Jt,Qt.data):J.texSubImage2D(J.TEXTURE_2D,ze,it,Dt,tt,Re,Jt,Pn,Qt);Ie.pixelStorei(J.UNPACK_ROW_LENGTH,Vn),Ie.pixelStorei(J.UNPACK_IMAGE_HEIGHT,Yt),Ie.pixelStorei(J.UNPACK_SKIP_PIXELS,ps),Ie.pixelStorei(J.UNPACK_SKIP_ROWS,On),Ie.pixelStorei(J.UNPACK_SKIP_IMAGES,Yr),ze===0&&M.generateMipmaps===!0&&M.mipmapsAutoUpdate===!0&&J.generateMipmap(Ke),Ie.unbindTexture()},this.initRenderTarget=function(I){me.get(I).__webglFramebuffer===void 0&&Be.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?Be.setTextureCube(I,0):I.isData3DTexture?Be.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?Be.setTexture2DArray(I,0):Be.setTexture2D(I,0),Ie.unbindTexture()},this.resetState=function(){$=0,X=0,ee=null,Ie.reset(),De.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ht._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ht._getUnpackColorSpace()}};function il(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Sn;l.morphTargetsRelative=a;let h=0;for(let f=0;f<i.length;++f){let u=i[f],p=0,m=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in u.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(u.attributes[g]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in u.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[g].length!==i[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;o[g]===void 0&&(o[g]=[]),o[g].push(u.morphAttributes[g]),m++}if(m!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=u.index.count;else if(u.attributes.position!==void 0)g=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;l.addGroup(h,g,f),h+=g}}if(t){let f=0,u=[];for(let p=0;p<i.length;++p){let m=i[p].index;for(let g=0;g<m.count;++g)u.push(m.getX(g)+f);f+=i[p].attributes.position.count}l.setIndex(u)}for(let f in r){let u=Dp(r[f]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;l.setAttribute(f,u)}for(let f in o){let u=o[f][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[f]=[];for(let p=0;p<u;++p){let m=[];for(let w=0;w<o[f].length;++w)m.push(o[f][w][p]);let g=Dp(m);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;l.morphAttributes[f].push(g)}}}return l}function Dp(i){let e,t,n,s=-1,r=0;for(let h=0;h<i.length;++h){let f=i[h];if(e===void 0&&(e=f.array.constructor),e!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=f.itemSize),t!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=f.normalized),n!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=f.isInterleavedBufferAttribute?ii:f.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=f.count*t}let o=new e(r),a=new Rn(o,t,n),l=0;for(let h=0;h<i.length;++h){let f=i[h];if(f.isInterleavedBufferAttribute){let u=l/t;for(let p=0,m=f.count;p<m;p++)for(let g=0;g<t;g++){let w=f.getComponent(p,g);a.setComponent(p+u,g,w)}}else o.set(f.array,l);l+=f.count*t}return s!==void 0&&(a.gpuType=s),a}var d2=new Float64Array(1),Fb=new Int32Array(d2.buffer);var fe={white:16775920,belly:16773078,yellow:16766556,red:15747390,beak:16754726,leg:16091692,ink:2827312,black:4537170,shell:16773596,wood:12154431,gold:16762170,coat:16767078,feather:15974468,hair:4928812,blue:5223656,green:8177242},Ct=(i,e,t,n=0)=>{let s=Math.sin(i*127.1+e*311.7+t*74.7+n*19.3)*43758.5453;return s-Math.floor(s)};function p2(i,e={}){return new wn({color:i,roughness:.72,metalness:0,flatShading:!0,vertexColors:!0,...e})}function qe(i,e,{jitter:t=.03,tint:n=.05,extra:s}={}){let r=i.index?i.toNonIndexed():i,o=r.attributes.position,a=new Float32Array(o.count*3);for(let h=0;h<o.count;h++){let[f,u,p]=[o.getX(h),o.getY(h),o.getZ(h)].map(m=>Math.round(m*1e3)/1e3);o.setXYZ(h,f+(Ct(f,u,p,1)-.5)*t,u+(Ct(f,u,p,2)-.5)*t,p+(Ct(f,u,p,3)-.5)*t)}for(let h=0;h<o.count;h+=3){let f=1-Ct(o.getX(h),o.getY(h+1),o.getZ(h+2),4)*n;for(let u=0;u<9;u++)a[h*3+u]=f}r.setAttribute("color",new Rn(a,3)),r.computeVertexNormals();let l=new It(r,p2(e,s));return l.castShadow=l.receiveShadow=!0,l}var L=(i,e,t,n,s=0,r=0,o=0)=>(i.position.set(e,t,n),i.rotation.set(s,r,o),i),ye=(i,e,t,n,s={})=>qe(new xn(1,s.detail??2).scale(i,e,t),n,s),Br=(i,e,t=11,n={})=>qe(new gi(i.map(([s,r])=>new Se(s,r)),t),e,n),yn=(i,e,t,n,s)=>qe(new $s(i,e,t),n,s),Pe=(i,e,t,n,s)=>qe(new oi(i,e,t),n,{jitter:.01,...s}),Tt=(i,e,t,n,s=6)=>{let[r,o]=[new Z(...i),new Z(...e)],a=qe(new ct(t,t,r.distanceTo(o),s),n,{jitter:0});return a.position.copy(r).lerp(o,.5),a.quaternion.setFromUnitVectors(new Z(0,1,0),o.sub(r).normalize()),a};function an(i,e,t=.18){return new It(new xi(i,24,16),new wn({color:e,roughness:t}))}function ci(i,e,t){i.updateMatrixWorld(!0);let n=new Pr(new Z(e,t,9),new Z(0,0,-1)).intersectObject(i,!0)[0];return n?n.point.z:0}var Is=null,Pf=(i=0)=>Is?.act==="walk"?Math.sin((Is.t+i)*Math.PI*2):0;function Nh(i=1){let e=new Ft;return e.add(L(ye(.13,.17,.09,fe.red,{detail:1}),0,.03,.15),L(ye(.15,.22,.1,fe.red,{detail:1}),0,.09,0),L(ye(.12,.16,.09,fe.red,{detail:1}),0,.02,-.16)),e.scale.setScalar(i),e}function kr(i,e,t,{gap:n=.24,eye:s=.075,s:r=1,lens:o=0,wattle:a=!0}={}){for(let u of[-n,n]){let p=ci(e,u,t),m=L(new Ft,u,t,p);if(m.userData={part:"eye"},o){let g=an(o,16777215,.35);g.scale.z=.5,m.add(g,L(an(o*.62,fe.ink),u*-.06,0,o*.24),L(an(o*.2,16777215),u*-.06-o*.2,o*.24,o*.8))}else{let g=an(s,fe.ink);g.scale.set(.9,1.15,.6),m.add(g,L(an(s*.3,16777215),-s*.25,s*.45,s*.5))}i.add(m),i.add(L(ye(.09*r,.05*r,.03,16757665,{detail:1}),u*1.45,t-.17*r,ci(e,u*1.45,t-.17*r)))}let l=t-.13*r,h=ci(e,0,l),f=yn(.13*r,.3*r,4,fe.beak,{jitter:0});f.scale.y=1,f.scale.x=1.15,i.add(L(f,0,l,h+.09*r,Math.PI/2,0,0)),a&&i.add(L(ye(.065*r,.12*r,.05*r,fe.red,{detail:1}),0,l-.17*r,h+.05*r))}function En(i,e,t=0){let n=new Ft,s=-e;n.add(Tt([0,0,0],[0,s+.06,0],.045,fe.leg));for(let o of[-.6,0,.6])n.add(Tt([0,s+.05,0],[Math.sin(o)*.24,s+.035,Math.cos(o)*.24],.04,fe.leg,5));n.add(Tt([0,s+.05,0],[0,s+.035,-.13],.035,fe.leg,5));let r=i<0?0:.5;return n.userData={part:"leg",side:i<0?-1:1,top:e},L(n,i,e+Math.max(0,Pf(r+.25))*.13,t,-Pf(r)*.75)}function Li(i,e,t,n,{s=1,lift:r=0,color:o=fe.feather}={}){let a=new Ft;return[[0,0,.34],[-.13,-.1,.27],[-.24,-.17,.2]].forEach(([l,h,f],u)=>{a.add(L(ye(.09,f,.16,o,{detail:1}),.02*u,h-.12,l,.35+u*.12,0,0))}),a.scale.setScalar(s),a.userData={part:"wing",side:i},L(a,i*e,t,n,0,0,i*(.28+r*2.1+Math.abs(Pf())*.35+(Is?.act==="happy"?.5+Is.t*.7:0)))}function ir(i,e,t,n=fe.black,s=1){let r=new Ft;return[-.75,-.38,0,.38,.75].forEach((o,a)=>{let l=ye(.1,.42-Math.abs(o)*.12,.055,n,{detail:1});l.position.set(Math.sin(o)*.3,Math.cos(o)*.3,-.02*Math.abs(a-2)),l.rotation.z=-o,r.add(l)}),r.scale.setScalar(s),r.userData={part:"tail"},L(r,i,e,t,-.75,0,0)}var sr="",Wo=i=>{sr=Op[i]?i:""},Op={none:()=>new Ft,party(){let i=new Ft;for(let e=0;e<5;e++){let t=n=>.42*(1-n);i.add(L(qe(new ct(t((e+1)/5)+.001,t(e/5),.19,9),e%2?fe.gold:fe.blue,{jitter:0}),0,.19*(e+.5),0))}return i.add(L(ye(.12,.12,.12,fe.red,{detail:1}),0,.98,0)),i},santa(){let i=new Ft;return i.add(L(qe(new Bn(.43,.12,6,12),16777215,{jitter:.03}),0,0,0,Math.PI/2),rr([[.43,0],[.4,.22],[.3,.45],[.2,.58],[0,.62]],fe.red,.02,10)),i.add(Xn([.08,.52,0],[.5,.48,.05],.2,.13,fe.red),Xn([.48,.5,.05],[.72,.16,.1],.14,.07,fe.red),L(ye(.15,.15,.15,16777215,{detail:1}),.74,.06,.1)),i},wealth(){let i=new Ft,e={jitter:0,extra:{metalness:.3,roughness:.35}};i.add(rr([[.44,-.04],[.46,.24],[.4,.3]],fe.red,0,12),rr([[.36,.24],[.37,.5],[.28,.62],[0,.66]],13185068,0,12));for(let[t,n]of[[.455,0],[.45,.26]])i.add(L(qe(new Bn(t,.045,6,14),fe.gold,e),0,n,0,Math.PI/2));i.add(L(ye(.2,.09,.08,fe.gold,e),0,.12,.46),L(ye(.09,.1,.08,16767336,e),0,.19,.46),L(ye(.075,.075,.06,fe.red,{detail:1}),0,.42,.37));for(let t of[-1,1])i.add(Tt([t*.4,.2,-.08],[t*.68,.24,-.08],.035,fe.gold),L(ye(.3,.13,.04,fe.gold,e),t*.86,.27,-.08,0,0,t*.12),L(ye(.23,.085,.05,fe.red,{jitter:0}),t*.86,.27,-.07,0,0,t*.12));return i}};function as(i,e,t,n,s,r,o=0){if(!sr)return L(Nh(i),e,t,n,o);let a=Op[sr]();return a.scale.setScalar(r),L(a,e,s,n,o-.06)}function zp(){let i=new Ft;for(let e=0;e<14;e++){let t=e/14*Math.PI*2,n=Math.PI/7,s=qe(new ct(.84,.6,1.08,1,1,!0,t,n),e%2?fe.red:16777215,{jitter:0,extra:{side:jt}});i.add(L(s,0,.56,0))}return i.add(L(qe(new Bn(.85,.065,6,14),fe.red,{jitter:0}),0,1.1,0,Math.PI/2,0,Math.PI/14)),i.add(L(qe(new ct(.33,.33,.05,12),fe.gold,{jitter:0}),0,.57,.77,Math.PI/2-.2),L(or(.21,fe.red),0,.575,.8,-.2)),i}function Np(i,e,t,n=1){let s=ci(e,.2*n,t)+.06*n;for(let r of[-.22*n,.22*n]){let o=qe(new ct(.2*n,.17*n,.07*n,7),fe.ink,{jitter:0,extra:{roughness:.15}});i.add(L(o,r,t,s,Math.PI/2,0,0)),i.add(L(Pe(.1*n,.025*n,.01,10475775),r-.03*n,t+.07*n,s+.04*n,0,0,.6)),i.add(Tt([Math.sign(r)*.4*n,t+.05*n,s-.02],[Math.sign(r)*.53*n,t+.06*n,e.position.z],.025*n,fe.ink))}i.add(L(Pe(.16*n,.05*n,.05*n,fe.ink),0,t+.05*n,s))}function Up(i,e,t,n,s){let r=new Ft;return e.position.set(-t,-n,-s),r.add(e),r.userData={part:i},L(r,t,n,s)}var Xo={egg(){let i=new Ft,e=new Ft,t=L(ye(.56,.68,.54,fe.yellow),0,.86,0);if(e.add(t),sr)e.add(as(.72,0,1.53,0,1.31,.98));else{let o=new gi([[.6,1.24],[.61,1.36],[.5,1.6],[.3,1.78],[0,1.86]].map(([l,h])=>new Se(l,h)),14),a=o.attributes.position;for(let l=0;l<a.count;l++)a.getY(l)<1.3&&a.setY(l,1.27+(Math.floor(l/5)%2?.1:-.1));e.add(L(qe(o,fe.shell,{jitter:.015,extra:{side:jt}}),.03,.05,-.05,-.12,0,-.07))}let n=[[0,.02],[.36,.06],[.6,.26],[.71,.52],[.7,.78]],s=new gi(n.map(([o,a])=>new Se(o,a)),14),r=s.attributes.position;for(let o=0;o<r.count;o++)r.getY(o)>.7&&r.setY(o,.74+(Math.floor(o/n.length)%2?.17:-.09));return i.add(qe(s,fe.shell,{jitter:.015,extra:{side:jt}})),kr(e,t,1.08,{gap:.21,lens:.155,s:.82,wattle:!1}),[[.24,.74],[.3,.6],[.2,.48],[.27,.34]].reduce((o,a)=>{let l=([h,f])=>[h,f,ci(i,h,f)+.004];return i.add(Tt(l(o),l(a),.013,12163704,4)),a}),i.add(Up("sit",e,0,.5,0)),i.userData.seated=!0,i},chick(){let i=new Ft,e=new Ft,t=L(ye(.45,.42,.42,16768870),0,1.36,.08);if(e.add(t),sr)e.add(as(.62,0,1.76,.08,1.6,.88));else for(let n of[-.55,-.05,.45])e.add(Tt([n*.08,1.74,.06],[n*.2,1.93,.04],.02,fe.hair,4),Tt([n*.2,1.93,.04],[n*.48,2.05,.08],.015,fe.hair,4));return Np(e,t,1.42,.84),e.add(L(yn(.1,.22,4,fe.beak,{jitter:0}),0,1.25,ci(t,0,1.25)+.07,Math.PI/2)),i.add(L(ye(.5,.46,.5,fe.yellow),0,.78,0),Up("neck",e,0,1.05,.05)),i.add(Li(-1,.47,.92,0,{s:.62,color:16172087,lift:.12}),Li(1,.47,.92,0,{s:.62,color:16172087,lift:.12})),i.add(ir(0,.92,-.4,16172087,.34),En(-.17,.42),En(.17,.42)),i.userData.waddle=.17,i},noodle(){let i=new Ft,e=L(ye(.46,.42,.42,fe.yellow),0,1.75,0);return i.add(e,rr([[.15,0],[.11,.25],[.11,.5],[.16,.72]],fe.yellow,.86,8)),i.add(L(ye(.48,.34,.44,fe.yellow),0,.72,0),as(.72,0,2.17,0,1.97,.93)),i.add(Li(-1,.46,.86,0,{s:.68,color:fe.yellow,lift:.18}),Li(1,.46,.86,0,{s:.68,color:fe.yellow,lift:.18}),En(-.18,.5),En(.18,.5)),kr(i,e,1.8,{gap:.17,eye:.065,s:.85}),i.add(ir(0,.84,-.36,fe.yellow,.42)),i},cool(){let i=new Ft,e=rr([[0,0],[.36,.02],[.6,.2],[.64,.45],[.55,.72],[.49,.95],[.5,1.18],[.43,1.42],[.24,1.58],[0,1.62]],fe.coat,.48,12);if(i.add(e,ir(0,.95,-.5,fe.feather,.45),En(-.22,.52),En(.22,.52)),sr)i.add(as(1,0,2.1,0,1.92,1));else for(let[t,n,s,r]of[[0,.3,.5,.35],[0,.12,.72,.12],[.02,-.08,.78,-.12],[0,-.28,.6,-.45],[-.17,.2,.42,.2],[.17,.2,.46,.2],[-.2,0,.5,0],[.2,0,.56,0],[-.17,-.2,.46,-.3],[.18,-.2,.46,-.3],[-.32,.06,.28,.1],[.32,.06,.3,.1]])i.add(L(yn(.17,s,4,fe.hair,{jitter:.03,tint:.16}),t*1.12+.03,2-Math.abs(t)*.45-Math.abs(n)*.3+s*.36,n,r,.5,-t*1.5-.12));Np(i,e,1.66,.98),i.add(L(yn(.12,.26,4,fe.beak,{jitter:0}),0,1.44,ci(e,0,1.44)+.08,Math.PI/2));for(let t of[-1,1]){let n=new Ft,s=(r,o,a,l)=>{let h=Xn(r,o,a,a*.75,l);return h.scale.z=.6,h};n.add(s([0,.04,0],[t*.3,-.26,.02],.13,fe.feather),L(ye(.13,.13,.1,fe.feather,{detail:1}),t*.31,-.27,.02),s([t*.31,-.27,.02],[t*.06,-.46,.2],.12,fe.feather));for(let r of[-.05,.03,.1])n.add(Tt([t*.08,-.45,.2],[t*-.03,-.49-r,.27],.035,fe.feather,5));n.userData={part:"wing",side:t},i.add(L(n,t*.47,1.3,0))}return i},puff(){let i=new Ft,e=L(ye(.98,.76,.8,fe.coat),0,1.13,0);return i.add(e,as(.95,0,1.92,0,1.76,1.15),Li(-1,.93,1.2,0,{s:.95,lift:.12}),Li(1,.93,1.2,0,{s:.95,lift:.12})),i.add(ir(.2,1.5,-.62,fe.coat,.8),En(-.3,.5),En(.3,.5)),kr(i,e,1.28,{gap:.36,lens:.23,s:1.15}),i},tall(){let i=new Ft,e=rr([[0,0],[.42,.03],[.66,.24],[.68,.5],[.52,.78],[.38,1.05],[.34,1.4],[.34,1.7],[.28,1.95],[.14,2.09],[0,2.12]],fe.coat,.44,12);return i.add(e,as(.95,0,2.58,0,2.31,.76),Li(-1,.62,1.12,0),Li(1,.62,1.12,0),ir(.12,1.16,-.52,fe.black,1.05),En(-.24,.55),En(.24,.55)),kr(i,e,2.12,{gap:.17,s:.95}),i},runner(){let i=new Ft,e=new Ft,t=L(ye(.56,.52,.86,fe.coat),0,1.1,-.1),n=Br([[.42,0],[.33,.35],[.27,.7],[.29,.95],[.25,1.15],[.12,1.28],[0,1.3]],fe.coat,10);L(n,0,1.18,.38,.38),e.add(t,n,as(.95,0,2.42,.86,2.3,.68,.3),Li(-1,.52,1.36,.05,{s:1.1,lift:.3}),Li(1,.52,1.36,.05,{s:1.1,lift:.3}),ir(0,1.35,-.84,fe.black,1.1));for(let s of[-.24,.24]){let r=an(.15,16777215,.35);e.add(L(r,s,2.12,.92)),e.add(L(an(.09,fe.ink),s*1.32,2.13,.99),L(an(.028,16777215),s*1.55,2.17,1.04))}if(e.add(L(yn(.14,.38,4,fe.beak,{jitter:0}),0,2.1,1.24,Math.PI/2-.22),L(yn(.11,.27,4,fe.beak,{jitter:0}),0,1.89,1.14,Math.PI/2+.38),L(ye(.08,.17,.07,fe.red,{detail:1}),0,1.68,1.02)),Is)e.add(En(-.22,.78,0),En(.22,.78,0));else{e.add(Tt([-.2,.72,.05],[-.2,.42,.32],.05,fe.leg),Tt([-.2,.42,.32],[-.2,.07,.2],.045,fe.leg));for(let s of[-.5,0,.5])e.add(Tt([-.2,.06,.2],[-.2+Math.sin(s)*.26,.04,.2+Math.cos(s)*.26],.04,fe.leg,5));e.add(Tt([.2,.75,-.2],[.2,.5,-.62],.05,fe.leg),Tt([.2,.5,-.62],[.2,.62,-1.05],.045,fe.leg));for(let s of[-.5,0,.5])e.add(Tt([.2,.62,-1.05],[.2+Math.sin(s)*.3,.62-Math.cos(s)*.3+.08,-1.2],.04,fe.leg,5))}return e.rotation.y=Math.PI/2-.12,e.position.x=-.1,i.add(e),i.userData.turn=0,i},flyer(){let i=new Ft,e=new Ft,t=rr([[0,0],[.34,.03],[.57,.22],[.6,.5],[.48,.82],[.4,1.1],[.42,1.36],[.35,1.6],[.18,1.74],[0,1.77]],fe.coat,.44,12);e.add(t,as(1,0,2.27,0,2.04,.84),ir(0,1,-.5,fe.feather,.9),En(-.22,.52),En(.22,.52)),kr(e,t,1.86,{gap:.24,lens:.17,s:.01});let n=ci(t,0,1.66);e.add(L(yn(.14,.32,4,fe.beak,{jitter:0}),0,1.71,n+.1,Math.PI/2-.25),L(yn(.11,.24,4,fe.beak,{jitter:0}),0,1.53,n+.06,Math.PI/2+.45),L(ye(.09,.06,.06,9381410,{detail:1}),0,1.62,n+.03));for(let s of[-.06,.06])e.add(L(ye(.06,.14,.06,fe.red,{detail:1}),s,1.36,n+.04));for(let s of[-1,1]){let r=new Ft;r.add(L(ye(.12,.42,.1,fe.coat,{detail:1}),0,-.34,0));for(let o=0;o<7;o++){let a=o*.24,l=.46-o*.035;r.add(L(ye(.1,l,.045,o%2?fe.feather:fe.coat,{detail:1}),s*-Math.sin(a)*l*.75,-.72+o*.1-Math.cos(a)*l*.65,-.02*o,0,0,s*-a))}r.userData={part:"wing",side:s},e.add(L(r,s*.42,1.36,0,0,0,s*(Is?.2:1.72)))}return Is||(e.scale.setScalar(.86),e.position.y=.5),i.add(e),Is&&i.add(...[...e.children].filter(s=>s.userData.part==="leg")),i.userData.turn=-.2,i},big(){let i=Fp(1);return kr(i,i.userData.body,1.62,{gap:.21}),i.add(as(1,0,2.1,0,1.93,.96),ir(-.1,1.05,-.72,fe.coat,.95)),i},king(){let i=Fp(1.12);if(kr(i,i.userData.body,1.8,{gap:.23,eye:.085,s:1.1}),sr!=="none"){let e=new gi([[.5,1.5],[.8,1.15],[1.04,.65],[1.22,.1]].map(([t,n])=>new Se(t,n)),14,Math.PI*.3,Math.PI*1.4);i.add(qe(e,fe.red,{jitter:.03,extra:{side:jt}}));for(let t=0;t<=14;t++){let n=Math.PI*.3+t/14*Math.PI*1.4;i.add(L(ye(.15,.11,.13,t%3===1?15326667:16777215,{detail:1}),Math.sin(n)*1.22,.12,Math.cos(n)*1.22))}i.add(L(qe(new Bn(.52,.1,6,12),16777215,{jitter:.03}),0,1.45,0,Math.PI/2))}if(i.userData.turn=-.3,sr)return i.add(as(1,0,2.3,0,2.16,1.06)),i;i.add(L(qe(new ct(.47,.45,.17,12,1,!0),fe.gold,{jitter:0,extra:{side:jt,metalness:.25,roughness:.4}}),0,2.2,0));for(let e=0;e<9;e++){let t=e/9*Math.PI*2;i.add(L(yn(.17,.62,4,fe.black,{jitter:.02}),Math.sin(t)*.4,2.55,Math.cos(t)*.4,Math.cos(t)*.24,0,-Math.sin(t)*.24))}return[fe.red,fe.blue,fe.green,fe.blue,fe.red].forEach((e,t)=>{let n=(t-2)*.52;i.add(L(ye(.06,.06,.04,e,{detail:1,extra:{roughness:.2}}),Math.sin(n)*.47,2.2,Math.cos(n)*.47))}),i}};function rr(i,e,t,n){return L(Br(i,e,n),0,t,0)}function Xn(i,e,t,n,s){let[r,o]=[new Z(...i),new Z(...e)],a=qe(new ct(n,t,r.distanceTo(o),8),s,{jitter:.01});return a.position.copy(r).lerp(o,.5),a.quaternion.setFromUnitVectors(new Z(0,1,0),o.sub(r).normalize()),a}function or(i,e){let t=new Ii;for(let n=0;n<10;n++){let s=n/10*Math.PI*2,r=n%2?i*.45:i;t[n?"lineTo":"moveTo"](Math.sin(s)*r,Math.cos(s)*r)}return qe(new Gi(t,{depth:.04,bevelEnabled:!1}),e,{jitter:0})}function Fp(i){let e=new Ft,t=rr([[0,0],[.5,.03],[.82,.26],[.86,.55],[.68,.88],[.5,1.12],[.46,1.4],[.38,1.62],[.2,1.76],[0,1.79]].map(([n,s])=>[n*i,s*i]),fe.coat,.3,13);return e.add(t,Li(-1,.8*i,.98*i,.12,{s:i}),Li(1,.8*i,.98*i,.12,{s:i}),En(-.3*i,.42),En(.3*i,.42)),e.userData.body=t,e}function kp(){let i=new Ft,e=11039039,t=8344112;for(let n=0;n<7;n++)i.add(L(Pe(.1,2.5,.1,n%2?e:12157001),-1.2+n*.4,1.36,.6));for(let n of[.12,2.6])i.add(L(Pe(2.75,.2,.2,t),0,n,.62));for(let n of[-1.3,1.3])i.add(L(Pe(.18,2.6,.18,t),n,1.36,.62),L(Pe(.14,.14,1.2,t),n,2.6,0));return i.add(L(Pe(2.7,.1,1.2,e),0,2.72,.05)),i.add(L(Pe(.3,.3,.12,fe.gold,{extra:{metalness:.4,roughness:.35}}),0,1.3,.72),L(Pe(.07,.12,.02,fe.ink),0,1.28,.79)),i.userData.turn=0,i}function Bp(){let i=new Ft,e=(t,n)=>ye(.5*t,.68*t,.5*t,n,{jitter:.01,extra:n===fe.gold?{metalness:.3,roughness:.35}:{}});i.add(L(e(1,fe.gold),0,.86,0),L(or(.2,16774863),0,.92,.5,-.1));for(let t=0;t<90;t++){let n=Ct(t,1,2)*Math.PI*2,s=.12+Ct(t,5,2)*.42,r=.62+s*.42+(Ct(t,2,8)-.5)*.12,o=n+.55+Ct(t,3,3)*.35;i.add(Tt([Math.sin(n)*r,s,Math.cos(n)*r],[Math.sin(o)*r,s+(Ct(t,7,7)-.5)*.22,Math.cos(o)*r],.045,[14129742,12154431,15251304][t%3],4))}return i.add(L(Br([[0,.02],[.5,.04],[.72,.25],[.8,.5],[.66,.42],[0,.3]],11101999,12),0,0,0)),i}var Lf=i=>{Is=i};var _n=()=>new Ft,sn=Math.PI,ut=(i=.38,e=.25)=>({jitter:0,tint:.06,extra:{roughness:i,metalness:e}}),Uh={side:jt},Jo=i=>(i.userData.keep=!0,i.castShadow=!1,i),Hr=i=>({jitter:0,tint:0,extra:{emissive:i,emissiveIntensity:.55,roughness:.25}}),Zo=(i,e,t,n=ut(),s=14)=>qe(new gi(i.map(([r,o])=>new Se(r,o)),s,e,sn*2-e*2),t,{...n,extra:{...n.extra,...Uh}}),qo=(i,e,t=ut(),n=14)=>Zo(i,0,e,t,n),m2=(i,e,t,n=ut())=>{let s=qe(new Bn(i,e,6,16),t,n);return s.rotation.x=sn/2,s},Nf=(i,e,t,n=ut())=>{let s=new Ii(i.map(([r,o])=>new Se(r,o)));return qe(new Gi(s,{depth:e,bevelEnabled:!1}),t,n)},ar={robot(){let i=_n(),e=16184570;i.add(Zo([[.6,1.2],[.62,1.5],[.6,1.74]],.92,e),qo([[.61,1.74],[.6,1.9],[.5,2.12],[.3,2.26],[0,2.3]],e)),i.add(L(Pe(.2,.42,.62,e,ut()),0,2.2,.05),L(Pe(.12,.15,.1,3654832,Hr(2067068)),0,2.24,.38));for(let t of[-1,1])i.add(L(Nf([[0,0],[.09,.14],[.78,.66],[.2,.02]].map(([n,s])=>[n*t,s]),.05,fe.gold,ut(.3,.35)),0,1.93,.56,-.1)),i.add(L(Pe(.16,.42,.34,14277608,ut()),t*.62,1.56,.02),L(Pe(.06,.24,.2,4026326,ut()),t*.71,1.56,.02)),i.add(L(Pe(.18,.13,.12,e,ut()),t*.4,1.27,.48,0,t*.62));return i.add(L(Pe(.2,.16,.12,14697786,ut()),0,1.93,.6),L(Pe(.3,.15,.14,14697786,ut()),0,1.2,.6)),i},titan(){let i=_n(),e=3888504,t=2767960;i.add(Zo([[.66,1.16],[.68,1.46]],.6,e,ut(),10),qo([[.67,1.44],[.67,1.86],[.52,2.1],[.26,2.2],[0,2.2]],e,ut(),10));let n=Jo(qe(new ct(.69,.69,.2,14,1,!0,-.85,1.7),16756782,{...Hr(16747008),extra:{emissive:16747008,emissiveIntensity:.7,...Uh}}));i.add(L(n,0,1.68,.02)),i.add(L(Pe(.24,.5,.5,t,ut()),0,2.12,-.04),L(Pe(.9,.09,.16,t,ut()),0,1.86,.6),L(Pe(.62,.09,.14,t,ut()),0,1.51,.63));for(let s of[-1,1])i.add(L(qe(new ct(.2,.2,.2,8),14066234,ut()),s*.72,1.62,0,0,0,sn/2),L(Pe(.12,.62,.3,t,ut()),s*.62,2.06,-.16,-.2,0,-s*.18),Tt([s*.62,2.3,-.2],[s*.7,2.62,-.28],.03,14066234));return i},diamond(){let i=_n(),e=5234902,t=3127732,n=10286574,s=.6,r=.3;for(let o=-2;o<2;o++)for(let a=-2;a<2;a++)i.add(L(Pe(r,.22,r,[e,n,e,t][(o*3+a*5+40)%4],ut(.2,.1)),(o+.5)*r,2.08,(a+.5)*r));for(let o=0;o<3;o++)for(let a=-2;a<2;a++){let l=(a+.5)*r,h=1.83-o*r,f=u=>[e,t,e,n][(a+o*3+u+40)%4];i.add(L(Pe(.12,r,r,f(0),ut(.2,.1)),-s,h,l),L(Pe(.12,r,r,f(1),ut(.2,.1)),s,h,l),L(Pe(r,r,.12,f(2),ut(.2,.1)),l,h,-s)),(o===0||a===-2||a===1)&&i.add(L(Pe(o&&Math.abs(l)>.3?.18:r,r,.12,f(3),ut(.2,.1)),o?Math.sign(l)*.51:l,h,s))}return i},hunter(){let i=_n(),e=15695658;i.add(Zo([[.62,1.18],[.66,1.5],[.64,1.72]],.8,e),qo([[.65,1.7],[.62,1.92],[.46,2.16],[.22,2.27],[0,2.28]],e));let t=Jo(new It(new xi(.665,16,8,sn/2-.82,1.64,sn/2-.36,.42),new wn({color:6090890,emissive:2076245,emissiveIntensity:.4,transparent:!0,opacity:.5,roughness:.1,depthWrite:!1,side:jt})));i.add(L(t,0,1.6,.03));for(let n of[-1,1])i.add(L(qe(new ct(.19,.23,.18,8),13122094,ut()),n*.68,1.6,0,0,0,sn/2),L(yn(.09,.46,4,16765272,ut()),n*.72,1.98,-.06,-.2,0,-n*.2));return i.add(L(Pe(.13,.1,.5,13122094,ut()),0,2.28,0)),i},kaiju(){let i=_n(),e=5008222,t={jitter:.035,tint:.12};i.add(Zo([[.5,1.12],[.6,1.3],[.62,1.62],[.58,1.86]],.85,e,t),qo([[.6,1.84],[.56,2],[.4,2.2],[0,2.32]],e,t)),i.add(L(ye(.36,.13,.26,6127472,t),0,2,.5,.12));for(let n of[-.27,-.09,.09,.27])i.add(L(yn(.05,.14,4,16777215,{jitter:0}),n,1.86,.66-Math.abs(n)*.35,sn));for(let n of[-1,1])i.add(L(an(.1,16769658),n*.27,2.16,.42),L(an(.05,fe.ink),n*.28,2.17,.5));return[[2.42,-.16,.24],[2.22,-.48,.3],[1.9,-.66,.34]].forEach(([n,s,r])=>i.add(L(Nf([[-r,0],[-r*.5,r*.9],[0,r*.55],[r*.15,r*1.5],[r*.5,r*.6],[r,r*.5],[r*.9,0]],.06,5951999,Hr(1806304)),.03,n-.1,s,0,sn/2,0))),i},afro(){let i=_n();for(let[e,t,n,s]of[[0,2.24,-.08,.5],[-.4,2.12,-.06,.38],[.4,2.12,-.06,.38],[-.5,1.8,-.18,.3],[.5,1.8,-.18,.3],[0,2,-.42,.44],[-.22,2.42,.02,.32],[.24,2.42,0,.32],[0,2.14,.26,.3]])i.add(L(ye(s,s*.92,s,5913390,{detail:1,jitter:.09,tint:.2}),e,t,n));return i.add(L(qe(new Bn(.5,.055,6,16),14697786,{jitter:0}),0,1.92,.03,sn/2+.12)),i},quiff(){let i=_n(),e=3352636,t={jitter:.03,tint:.2,detail:1};i.add(qo([[.51,1.74],[.53,1.9],[.42,2.1],[0,2.18]],e,{jitter:.02,tint:.18,extra:{}}),L(ye(.42,.24,.5,e,t),0,2.2,.22,-.35),L(ye(.34,.26,.3,4535889,t),0,2.38,.5,-.2),L(ye(.2,.16,.18,5917290,t),.04,2.36,.7));for(let n of[-1,1])i.add(L(Pe(.07,.34,.16,e),n*.49,1.6,.12));return i},star(){let i=_n();return i.add(qo([[.52,1.82],[.56,2],[.48,2.2],[.26,2.32],[0,2.35]],14826292,{jitter:.015,tint:.08,extra:{}}),L(ye(.4,.045,.3,12922666,{jitter:.01}),0,1.87,.6,.14),L(qe(new ct(.2,.2,.05,12),16777215,{jitter:0}),0,2.08,.51,sn/2-.25),L(or(.16,fe.gold),0,2.075,.53,-.25)),i}},g2=i=>{let e=_n(),t=.5,n=i==="gold"?7024522:fe.ink,s=i==="gold"?fe.gold:fe.ink;for(let r of[-1,1])i==="gold"&&e.add(L(qe(new ct(.21,.21,.06,10),s,ut(.3,.35)),r*.22,1.63,t,sn/2)),e.add(L(i==="gold"?qe(new ct(.165,.165,.08,10),n,{jitter:0,extra:{roughness:.1}}):Nf([[-.21,.12],[.21,.12],[.18,-.08],[.08,-.14],[-.1,-.14],[-.2,-.05]].map(([o,a])=>[o*r,a]),.07,n,{jitter:0,extra:{roughness:.12}}),r*.22,1.63,t-(i==="gold"?0:.03),i==="gold"?sn/2:0)),e.add(L(Pe(.1,.028,.012,12576511),r*.22-.05,1.69,t+.055,0,0,.6),Tt([r*.41,1.67,t-.03],[r*.5,1.68,0],.025,s));return e.add(L(Pe(.12,.045,.05,s),0,1.68,t)),e},ls=(i,e)=>ci(i.body,0,i.y(e)),Hp=(i,e,t,n)=>{let s=ls(i,e);return L(qe(new ct(s+.03,s+.035,t*i.k,18,1,!0),n,{...ut(.5,.1),extra:{roughness:.5,metalness:.1,...Uh}}),0,i.y(e),0)},Ps={chain(i,e){let t=ls(e,1.28);for(let r=2;r<17;r++){let o=(r/18-.5)*3.4,a=Math.sin(o)*t*.98,l=e.y(1.28-Math.cos(o)*.17),h=Math.max(-.1,ci(e.body,a,l))+.035;i.add(L(ye(.05,.05,.05,fe.gold,{detail:1,...ut(.3,.4)}),a,l,h))}let n=ls(e,.98)+.05,s=_n();s.add(L(qe(new ct(.17,.17,.06,12),fe.gold,ut(.3,.4)),0,0,0,sn/2),L(qe(new Bn(.08,.026,6,10,sn*1.45),9657344,{jitter:0}),0,0,.045,0,0,sn*.28)),s.scale.setScalar(Math.min(1,e.k*1.2)),i.add(L(s,0,e.y(.98),n,-.35))},belt(i,e,t=4861726){i.add(Hp(e,.74,.17,t));let n=_n();n.add(Pe(.32,.25,.07,fe.gold,ut(.3,.4)),L(or(.09,14697786),0,0,.03)),n.scale.setScalar(Math.min(1,e.k*1.2)),i.add(L(n,0,e.y(.74),ls(e,.74)+.05))},cape(i,e,t,n){let s=ls(e,1.36),r=Math.max(ls(e,.78),s),o=.22,a=e.y(1.4),l=new gi([[s+.03,0],[(s+r)/2+.1,(o-a)*.24],[r+.12,(o-a)*.6],[r+.26,o-a]].map(([f,u])=>new Se(f,u)),14,sn*.36,sn*1.28),h=_n();h.add(qe(l,t,{jitter:.035,tint:.14,extra:Uh})),h.userData={part:"tail"},i.add(L(h,0,a,0));for(let f of[-1,1])i.add(L(ye(.09,.09,.07,n,ut(.3,.4)),f*s*.72,e.y(1.32),ci(e.body,f*s*.72,e.y(1.32))+.03))},chest(i,e,t,n,s,r){i.add(Zo([.8,1.02,1.24].map(l=>[ls(e,l)+.05,e.y(l)]),0,t,ut(),14),Hp(e,.66,.16,n));let o=-.35,a=_n();if(r)a.add(L(qe(new ct(.15,.17,.08,8),n,ut()),0,0,0,sn/2),L(Jo(qe(new ct(.1,.1,.1,8),s,Hr(s))),0,0,.02,sn/2));else for(let l of[-1,1])a.add(L(Pe(.26,.13,.08,s,ut()),l*.24,.05,-.03,0,l*.25));a.scale.setScalar(Math.min(1,e.k*1.15)),i.add(L(a,0,e.y(.98),ls(e,.98)+.08,o));for(let l of[-1,1]){let h=_n();h.add(ye(.27,.2,.27,t,ut()),L(Pe(.2,.05,.3,s,ut()),l*.04,.18,0,0,0,-l*.4)),h.scale.setScalar(e.k*.95),i.add(L(h,l*(ls(e,1.24)+.2*e.k),e.y(1.24),0))}},blocks(i,e){let t=[5234902,3127732,5234902,10286574],n=.27*e.k;for(let s=0;s<3;s++){let r=e.y(1.08)-s*n,o=Math.max(ci(e.body,0,r-n/2),ci(e.body,0,r+n/2))+.02,a=Math.round(o*sn*2/n);for(let l=0;l<a;l++){let h=l/a*sn*2;s===0&&Math.abs(Math.sin(h))>.86||i.add(L(Pe(n*1.08,n,.12,t[(l*3+s)%4],ut(.2,.1)),Math.sin(h)*o,r,Math.cos(h)*o,0,h))}}for(let s of[-1,1])i.add(L(Pe(.36*e.k,.2*e.k,.42*e.k,5234902,ut(.2,.1)),s*(ls(e,1.24)+.18*e.k),e.y(1.26),0,0,0,-s*.2))}},Df=(i,e=16777215,t=16777215,n=.2)=>{let s=_n();return s.add(L(Pe(.3,.07,.48,e),0,.04,.06),L(ye(.16,.12,.25,i,{detail:1,jitter:.01}),0,.13,.1),L(qe(new ct(.12,.14,n,8),i,{jitter:0}),0,.14+n/2,-.06),L(Pe(.31,.04,.1,t),0,.17,.08)),s},sl=(i,e)=>{let t=_n();return t.add(L(Pe(.34,.3,.38,i,ut()),0,.17,0),L(Pe(.42,.12,.6,e,ut()),0,.06,.07)),t},Yo={robot(){let i=_n();i.add(L(qe(new ct(.06,.07,.42,8),15329780,ut()),0,0,0),L(qe(new ct(.095,.075,.1,8),4026326,ut()),0,.23,0)),i.add(L(Jo(qe(new Po(.055,1.35,3,8),16777215,Hr(16757724))),0,1,0));for(let[e,t]of[[.1,.5],[.16,.2]])i.add(L(Jo(new It(new Po(e,1.35,4,12),new gn({color:16736180,transparent:!0,opacity:t,depthWrite:!1}))),0,1,0));return i},titan(){let i=_n(),e=12174550;i.add(L(qe(new ct(.07,.07,.4,8),1911621,ut()),0,0,0),L(Pe(.46,.12,.2,14066234,ut()),0,.23,0));for(let t=0;t<6;t++){let n=.42+t*.235,s=.3-t*.022;i.add(L(Pe(s,.2,.09,t%2?e:14673649,ut(.25,.4)),0,n,0),L(Pe(.07,.07,.11,16751150,Hr(16747008)),0,n+.115,0));for(let r of[-1,1])i.add(L(yn(.06,.12,4,e,ut()),r*(s/2+.03),n,0,0,0,-r*sn/2))}return i.add(L(yn(.13,.26,4,14673649,ut(.25,.4)),0,1.9,0,0,sn/4)),i},diamond(){let i=_n(),e=.125,t=(n,s,r)=>i.add(L(Pe(e,e,e,r,ut(.2,.1)),(n-s)*e*.7071,(n+s)*e*.7071,0,0,0,sn/4));[[-1,-1],[0,0],[1,1]].forEach(([n,s])=>t(n,s,8015142)),[[2,2],[3,1],[1,3],[4,1],[1,4],[3,2],[2,3]].forEach(([n,s])=>t(n,s,1937298));for(let n=3;n<11;n++)t(n,n,11860980),t(n+1,n,5234902),t(n,n+1,5234902);return t(11,11,14221307),i},hunter(){let i=_n();i.add(L(Jo(qe(new ct(.2,.17,.5,10),5937758,ut()),0,0,0),L(qe(new ct(.235,.235,.12,10),3960644,ut()),0,.05,0),L(qe(new ct(.15,.2,.2,10),8635526,ut()),0,.35,0),L(qe(new ct(.1,.1,.05,10),16769658,Hr(16762170))),0,.45,0));for(let t of[0,sn/2,sn,-sn/2])i.add(L(Pe(.06,.3,.06,16765272,ut()),Math.sin(t)*.2,.15,Math.cos(t)*.2,0,t));return i},street(){return Gp(fe.gold,16771496)},rock(){let i=Gp(2827312,14277608);return i.add(L(qe(new ct(.03,.03,1.12,8),12896472,ut(.25,.5)),0,-.72,0),L(qe(new ct(.24,.27,.06,12),3352636,ut()),0,-1.27,0)),i}};function Gp(i,e){let t=_n();return t.add(L(qe(new ct(.085,.055,.46,8),i,ut(.3,.3)),0,.04,0),L(m2(.115,.03,16777215),0,.3,0,sn/2),L(ye(.145,.16,.145,e,{detail:1,...ut(.35,.4),tint:.25}),0,.4,0)),t}var x2={robot:{head:ar.robot,chest:(i,e)=>Ps.chest(i,e,16184570,4026326,16762170),feet:()=>sl(16184570,14697786),hold:Yo.robot,lean:[.25,0,-.12]},titan:{head:ar.titan,chest:(i,e)=>Ps.chest(i,e,3888504,2767960,16751150,!0),feet:()=>sl(3888504,2767960),hold:Yo.titan,lean:[.2,0,-.1]},diamond:{head:ar.diamond,chest:(i,e)=>Ps.blocks(i,e),feet:()=>sl(5234902,3127732),hold:Yo.diamond,lean:[.15,.42,-.12]},hunter:{head:ar.hunter,chest:(i,e)=>Ps.chest(i,e,15695658,13122094,6090890,!0),feet:()=>sl(15695658,13122094),hold:Yo.hunter,lean:[1.25,0,-.75]},kaiju:{head:ar.kaiju,feet:()=>sl(5008222,6127472)},street:{head:ar.afro,eyes:"gold",chest:(i,e)=>Ps.chain(i,e),feet:()=>Df(14697786),hold:Yo.street,lean:[-.35,0,.5],high:!0},rock:{head:ar.quiff,eyes:"dark",chest:(i,e)=>{Ps.cape(i,e,4535889,14211302),Ps.belt(i,e,3352636)},feet:()=>Df(3352636,5917290,fe.gold,.3),hold:Yo.rock,lean:[0,0,0],high:!0},star:{head:ar.star,chest:(i,e)=>{Ps.cape(i,e,4026326,fe.gold),Ps.belt(i,e,14826292)},feet:()=>Df(14826292,16777215,fe.gold)}},y2={egg:{head:[0,1.1,0,1.12]},chick:{head:[0,1.4,.08,.93],body:[.8,.6],feet:.75},noodle:{head:[0,1.78,0,.93],body:[.75,.5],feet:.75},cool:{head:[0,1.66,0,1.06],body:[1.05,.85]},puff:{head:[0,1.32,0,1.45,1.9],body:[.72,.42]},tall:{head:[0,2.1,0,.78],body:[1.02,.95]},runner:{head:[0,2.1,.84,.68,.68,.12]},flyer:{head:[0,1.84,0,.88],body:[1,.85]},big:{head:[0,1.62,0,1],body:[1.02,1]},king:{head:[0,1.8,0,1.1],body:[1.14,1.12]}};function Vp(i,e){let t=x2[e],n=y2[i];if(!t||!n)return Xo[i]();Wo("none");let s=Xo[i]();Wo("");let r=(w,v)=>{let _=null;return s.traverse(b=>{b.userData.part===w&&(v===void 0||b.userData.side===v)&&(_??(_=b))}),_},[o,a,l,h,f=h,u=0]=n.head,p=_n(),m=t.head();if(m.position.y=-1.62,t.eyes){let w=g2(t.eyes);w.position.y=-1.62,p.add(w)}if(p.add(m),e==="diamond"&&(p.children.at(-1).position.y+=.1),p.scale.set(f,h,i==="puff"?1.55:h),L(p,o,a,l,u),(i==="runner"?s.children[0]:r("neck")?.children[0]||r("sit")?.children[0]||s).add(p),n.body&&t.chest){let w=i==="flyer"?s.children[0]:s,v=w.children.filter(C=>C.isMesh),_=s.userData.body||v[i==="noodle"?2:0],[b,P]=n.body;t.chest(w,{body:_,k:P,y:C=>b+(C-1.02)*P})}if(!s.userData.seated&&t.feet)for(let w of[-1,1]){let v=r("leg",w);if(!v)continue;let _=t.feet();_.scale.setScalar(n.feet||1),v.add(L(_,0,-(v.userData.top??v.position.y),0,0,w*.12))}let g=t.hold&&!s.userData.seated&&r("wing",1);if(g){let w=i==="big"||i==="king"||i==="puff"?1:i==="chick"||i==="noodle"?.66:.85,v=_n(),_=(t.high?new Z(-.1,.05,.86):new Z(.24,-.38,.48)).multiplyScalar(w);t.high&&i==="puff"&&(_.z=1.05);let b=Xn([0,0,0],_.toArray(),.19*w,.13*w,fe.feather),P=t.hold();P.scale.setScalar(w),e==="rock"&&(P.scale.y=(g.position.y+_.y)/1.3),v.add(b,L(ye(.16*w,.14*w,.16*w,fe.feather,{detail:1}),..._.toArray()),L(P,..._.toArray(),...t.lean)),v.userData={part:"wing",side:1},g.parent.add(L(v,g.position.x-.06,g.position.y,g.position.z)),g.removeFromParent()}return s}var{sin:Hb,cos:Gb,PI:Vb,abs:Wb,max:Xb,min:qb,round:Yb,floor:Zb,hypot:Jb,exp:$b,sqrt:jb}=Math;var _2=i=>[0,2,4].map(e=>parseInt(i.slice(e,e+2),16));var hi=(i,e,t,n,s)=>({alt:i,v:[...e,...t,...n,...s]}),Wp=[[.2,.29,.55],[.23,.33,.6],[.17,.25,.5],[.42,.48,.8]],Xp=hi(38,[1,1,1],[1,1,1],[.62,.69,.85],[1,1,1]),Kb={pm:[hi(-17,...Wp),hi(-13,[.28,.38,.74],[.32,.42,.78],[.26,.34,.68],[.48,.54,.9]),hi(-10,[.36,.42,.88],[.41,.47,.92],[.34,.38,.8],[.54,.57,.98]),hi(-7,[.52,.44,.84],[.58,.5,.88],[.48,.4,.78],[.64,.56,.94]),hi(-4,[.7,.5,.74],[.78,.58,.8],[.64,.46,.72],[.78,.62,.86]),hi(-1,[.98,.66,.66],[1.04,.78,.68],[.64,.5,.8],[.9,.7,.84]),hi(4,[1.12,.8,.62],[1.32,1.02,.54],[.52,.56,.92],[.98,.83,.9]),hi(14,[1.05,.94,.82],[1.14,1.01,.78],[.58,.64,.9],[1.02,.96,.92]),Xp],am:[hi(-15,...Wp),hi(-9,[.4,.5,.72],[.45,.55,.74],[.38,.47,.68],[.58,.64,.86]),hi(-3.5,[.8,.7,.86],[.84,.76,.88],[.72,.65,.82],[.86,.79,.92]),hi(2,[1.04,.9,.9],[1.08,.95,.86],[.7,.68,.86],[1,.92,.92]),hi(12,[1.02,1.01,.97],[1.03,1.02,.94],[.64,.7,.86],[1.01,1,.98]),Xp]};var Uf={skin:"E09468 FCC898 FCE4C8",red:"A81C34 EC4038 FC8C70",blue:"2C4498 4878E0 80ACFC",shirt:"A89060 DCCCA4 F8F0D8",navy:"242A40 444C64 6C7690",leg:"D06C14 F88C20 FCB850"};for(let i in Uf){let e=Uf[i].split(" ").map(_2);Uf[i]=[...e,e[0].map((t,n)=>t*.36+[6,0,14][n])]}var be=(i=0,e=0,t=0)=>new Z(i,e,t),{sin:K,cos:pt,PI:ht,abs:bn,max:Mt,min:cn,random:vt,hypot:ln,atan2:Gn,sqrt:Vr}=Math,Qe=(i,e=0,t=1)=>Mt(e,cn(t,i)),Ae=(i,e,t)=>i+(e-i)*t,ui=i=>{let e=Qe(i);return e*e*(3-2*e)},zt=(i,e,t,n)=>Ae(e,i,Math.exp(-t*n)),Ns=(i,e,t,n)=>i+Gn(K(e-i),pt(e-i))*(1-Math.exp(-t*n)),Cn=i=>i[Math.floor(vt()*i.length)],Y=(i,e)=>i+vt()*(e-i),Vf=Math.floor,Ls=(i,e=.25)=>ui(i/e)*(1-ui((i-1+e)/e)),hs=class{constructor(e=200,t=9){Object.assign(this,{k:e,c:t,x:0,v:0})}kick(e){this.v+=e}step(e,t=0){return this.v+=((t-this.x)*this.k-this.v*this.c)*e,this.x+=this.v*e,this.x}};function hl(i){let e=new wn({vertexColors:!0,roughness:.78,side:i});return e.onBeforeCompile=t=>{t.fragmentShader=t.fragmentShader.replace("#include <opaque_fragment>",`float rimK = pow(1.0 - saturate(dot(normalize(normal), normalize(vViewPosition))), 3.0);
outgoingLight += diffuseColor.rgb * rimK * 0.55;
#include <opaque_fragment>`)},e}var zh={front:hl(ai),double:hl(jt)},Kp={value:0};function Wf(i){let e=hl(i),t=e.onBeforeCompile;return e.onBeforeCompile=n=>{t(n),n.uniforms.cover=Kp,n.vertexShader=`varying float upK; varying vec3 onGround;
${n.vertexShader}`.replace("#include <begin_vertex>",`#include <begin_vertex>
upK = normalize(mat3(modelMatrix) * objectNormal).y; onGround = (modelMatrix * vec4(position, 1.0)).xyz;`),n.fragmentShader=`uniform float cover; varying float upK; varying vec3 onGround;
${n.fragmentShader}`.replace("#include <color_fragment>",`#include <color_fragment>
float yd = pow(onGround.x / 4.6, 2.0) + pow((onGround.z - 0.35) / 1.95, 2.0);
diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.9, 0.95, 1.0), cover * smoothstep(0.3, 0.6, upK) * (onGround.y < 0.05 ? smoothstep(0.7, 1.7, yd) : 1.0));`)},e}var Ff={front:Wf(ai),double:Wf(jt)},Mi=0,Of=(i,e)=>i.traverse(t=>{t.isMesh&&(t.onBeforeRender=()=>{Kp.value=Mi*(e?e.snow:1),t.material.uniformsNeedUpdate=!0})}),cs=i=>Object.assign(i,{transparent:!0,depthWrite:!1}),rl=1.5,Qp=new gn({color:4861738,side:Hn});Qp.onBeforeCompile=i=>{i.vertexShader=`attribute vec3 grow;
${i.vertexShader}`.replace("#include <begin_vertex>","vec3 transformed = position + grow;")};function em(i,e){let t=i.map(n=>{let s=(n.geometry.index?n.geometry.toNonIndexed():n.geometry.clone()).applyMatrix4(new qt().multiplyMatrices(e,n.matrixWorld)),r=s.attributes.position.count,o=s.attributes.color,a=new Float32Array(r*3),l=n.material.color;for(let f=0;f<r;f++)a[f*3]=l.r*(o?o.getX(f):1),a[f*3+1]=l.g*(o?o.getY(f):1),a[f*3+2]=l.b*(o?o.getZ(f):1);let h=new Sn;return h.setAttribute("position",s.attributes.position),h.setAttribute("normal",s.attributes.normal),h.setAttribute("color",new Rn(a,3)),h});return il(t)}function v2(i,e){let t=i.attributes.position,n=i.attributes.normal,s=new Map,r=l=>`${Math.round(t.getX(l)*400)},${Math.round(t.getY(l)*400)},${Math.round(t.getZ(l)*400)}`;for(let l=0;l<t.count;l++){let h=r(l),f=s.get(h)||be();f.x+=n.getX(l),f.y+=n.getY(l),f.z+=n.getZ(l),s.set(h,f)}let o=new Float32Array(t.count*3);s.forEach(l=>l.normalize().multiplyScalar(e));for(let l=0;l<t.count;l++)s.get(r(l)).toArray(o,l*3);let a=new Sn;return a.setAttribute("position",t),a.setAttribute("grow",new Rn(o,3)),new It(a,Qp)}function hn(i,{ink:e=0,cast:t=!0,mat:n=zh}={}){let s=[],r={front:[],double:[]},o=[];i.updateMatrixWorld(!0),(function h(f){for(let u of f.children){if(u.userData.part){s.push(u);continue}u.isMesh&&!u.userData.keep&&((u.material.side===jt?r.double:r.front).push(u),o.push(u)),h(u)}})(i);let a=i.matrixWorld.clone().invert(),l=[];for(let h of["front","double"])if(r[h].length){let f=new It(em(r[h],a),n[h]);f.castShadow=t,f.receiveShadow=!0,l.push(f),e&&h==="front"&&l.push(v2(f.geometry,e))}return s.forEach(h=>i.attach(h)),o.forEach(h=>h.removeFromParent()),l.length&&i.add(...l),s.forEach(h=>{h.userData.base=h.rotation.clone(),hn(h,{ink:e/(h.scale.x||1),cast:t,mat:n})}),i}var et=(...i)=>{let e=new Ft;return i.length&&e.add(...i),e},Xi=(i,e,t,n,...s)=>{let r=L(et(...s),e,t,n);return r.userData.part=i,r},Gr=(i,e)=>e>-3.2?0:(-e-3.2)*.035+Mt(0,K(i*.24+1.4)+.55)*cn(1,(-e-3.2)/9)*.95,In={x:-2.35,y:0,z:.95},si={x:-2.72,z:.16},cl=(i,e)=>(i/4.6)**2+((e-.35)/1.95)**2;function M2(){let i=et(),e=[],t=[],n=(z,N,V,q,$=90,X=3.2)=>{let ee={kind:z,g:N,h:V,r:q,busy:0,snow:1,turn:N.rotation.z,size:N.scale.x,swing:new hs($,X),puff:new hs(180,8)};return e.push(ee),ee},s;{let z=new Pi(80,46,100,62).rotateX(-ht/2).translate(0,0,-12).toNonIndexed(),N=z.attributes.position;for(let X=0;X<N.count;X++){let ee=Math.round(N.getX(X)*100)/100,j=Math.round(N.getZ(X)*100)/100,Q=ee+(Ct(ee,j,1)-.5)*.5,we=j+(Ct(ee,j,2)-.5)*.5;N.setXYZ(X,Q,Gr(Q,we)+(we<-3?(Ct(ee,j,3)-.5)*.12:0),we)}let V=new Float32Array(N.count*3),q=new at,$=new at;for(let X=0;X<N.count;X+=3){let ee=(N.getX(X)+N.getX(X+1)+N.getX(X+2))/3,j=(N.getZ(X)+N.getZ(X+1)+N.getZ(X+2))/3,Q=Ct(ee,j,5),we=K(ee*.55+j*.8)*.5+.5;q.set(8373585).lerp($.set(10737761),we*.55+Q*.25).lerp($.set(5941324),Q>.82?.45:0);let ke=cl(ee,j)+(Q-.5)*.3,ue=bn(ee+3.6+(j+1)*.35)<.75&&j<-.6&&j>-4?.8:9;cn(ke,ue)<1?q.set(15320971).lerp($.set(14200172),Q*.8):ke<1.22&&q.lerp($.set(13482860),.55);for(let E=0;E<3;E++)q.toArray(V,(X+E)*3)}z.setAttribute("color",new Rn(V,3)),z.computeVertexNormals(),s=new It(z,Wf(ai)),s.receiveShadow=!0}let r=et(),o=14174266,a=12139056,l=16773592,h=7029592;r.add(L(Pe(3,2,2.6,o),0,1,0));for(let z=0;z<9;z++)r.add(L(Pe(.03,2,.02,a),-1.32+z*.33,1,1.31));let f=new Ii([[-1.5,2],[-1.32,2.7],[0,3.4],[1.32,2.7],[1.5,2]].map(([z,N])=>new Se(z,N)));r.add(L(qe(new Gi(f,{depth:2.6,bevelEnabled:!1}),o,{jitter:0}),0,0,-1.3));for(let z of[-1,1]){r.add(L(Pe(.92,.13,3.05,h),z*1.5,2.32,0,0,0,z*-1.32),L(Pe(1.64,.13,3.05,h),z*.68,3.1,0,0,0,z*-.49));for(let N=0;N<7;N++)r.add(L(Pe(1.62,.05,.05,8541805),z*.69,3.19,-1.35+N*.45,0,0,z*-.49));r.add(L(Pe(.1,2.05,.1,l),z*1.5,1,1.3))}r.add(L(Pe(1.34,1.5,.08,l),0,.75,1.32),L(Pe(1.1,1.28,.06,3809320,{jitter:0}),0,.67,1.345),L(Pe(.62,.62,.08,l),0,2.45,1.32),L(Pe(.42,.42,.08,16767354),0,2.45,1.36));let u=Xi("cap",0,0,0,...[-1,1].map(z=>L(Pe(1.72,.2,3.16,16777215),z*.7,3.2,0,0,0,z*-.47)),L(ye(.32,.16,1.58,16777215,{detail:1}),0,3.52,0));u.visible=!1,r.add(u);let p=Xi("door",-.56,.68,1.39,L(Pe(1.12,1.3,.05,11023405),.56,0,0));for(let z of[-1,1])p.add(L(Pe(.11,1.6,.04,l),.56,0,.035,0,0,z*.7));r.add(p),r.add(L(Pe(.04,.42,.03,l),0,2.45,1.41),L(Pe(.42,.04,.03,l),0,2.45,1.41)),L(r,-4.7,0,-4.3,0,.5);let m=n("barn",r,1.6,1.75,160,7),g=et();for(let[z,N]of[[-.5,-.5],[.5,-.5],[-.5,.5],[.5,.5]])g.add(Tt([z,0,N],[z*.25,3.5,N*.25],.045,12169894,4));for(let z of[.9,1.8,2.7]){let N=.5*(1-z/4.7);for(let V of[-1,1])g.add(Tt([-N,z,V*N],[N,z,V*N],.03,12169894,4),Tt([V*N,z,-N],[V*N,z,N],.03,12169894,4))}L(g,4.1,Gr(4.1,-7)-.1,-7),i.add(g);let w=L(et(),4.1,Gr(4.1,-7)+3.5,-6.7);for(let z=0;z<10;z++){let N=L(Pe(.2,.78,.03,z%2?16183266:14703176),0,.62,0,0,.35),V=et(N);V.rotation.z=z/10*ht*2,w.add(V)}w.add(L(ye(.13,.13,.1,8022624,{detail:1}),0,0,.03)),hn(w,{mat:Ff});let v=(z,N,V,q,$=!0)=>{let X=et();X.add(Xn([0,0,0],[.03,1.3,0],.21,.13,9067068),Xn([0,.9,0],[.5,1.6,.1],.1,.06,9067068)),[[0,1.9,0,.95],[.62,2,.1,.62],[-.6,1.95,.12,.6],[.12,2.6,0,.72],[-.2,2.1,.55,.55]].forEach(([j,Q,we,ke],ue)=>X.add(L(ye(ke,ke*.88,ke,new at(q).offsetHSL(0,0,(ue-2)*.018).getHex(),{detail:1,jitter:.16,tint:.16}),j,Q,we))),X.scale.setScalar(V),L(X,z,Gr(z,N),N,0,Ct(z,N,1)*.6-.3);let ee=n("tree",X,1.75*V,1.25*V,60,2.6);if($)for(let j=0;j<8;j++){let Q=-1.4+Ct(j,z,1)*2.8,we=1.6+Ct(j,z,2)*1.2;t.push({tr:ee,on:be(K(Q)*.98,we,.25+pt(Q)*.75),pos:be(),v:be(),state:"on",t:0,size:V})}};v(4.7,-2.9,1.05,5614927),v(6.9,-4.6,1.15,6797654),v(-8.4,-4.2,1.2,6074451),v(2.5,-8.8,.8,7979106,!1),v(9.8,-3.2,1.1,5614927),v(-11.4,-3.4,1.15,6797654);let _=(z,N,V)=>{let q=et(Xn([0,0,0],[0,.8,0],.15,.12,9067068));[[.95,1],[.78,1.55],[.58,2.05],[.36,2.5]].forEach(([$,X],ee)=>q.add(L(yn($,.95,8,new at(3115612).offsetHSL(0,0,ee*.025).getHex(),{jitter:.09,tint:.12}),0,X,0,0,ee))),q.scale.setScalar(V),L(q,z,Gr(z,N),N),N>-11.2&&bn(z)<8?n("pine",q,1.6*V,.95*V,70,3):i.add(q)};[[-3.4,-9.5,.8],[-2.5,-11,1],[3.6,-10.4,.75],[7.6,-10,1.1],[9,-11.5,1.3],[-7.6,-10,1],[-9.4,-11,1.25],[12.5,-9,1.2],[-13.5,-8.5,1.2],[5,-13,.9],[-4.6,-13,1.1],[5.6,-12.4,.9]].forEach(z=>_(...z));{let z=(q,$)=>i.add(L(Pe(.17,.95,.17,9396546,{jitter:.04}),q,.45,$,0,Ct(q,$,1)*.4,(Ct(q,$,2)-.5)*.08)),N=(q,$,X,ee)=>{for(let j of[.36,.7])i.add(Tt([q,j+(Ct(q,j,1)-.5)*.06,$+.1],[X,j+(Ct(X,j,2)-.5)*.06,ee+.1],.055,j>.5?11040081:10185288,5))},V=[[-2.1,-2.55],[-.85,-2.7],[.4,-2.75],[1.65,-2.7],[2.9,-2.55],[3.95,-2.15],[6.2,-2],[7.5,-2.1],[8.8,-2.2],[10.1,-2.2]];V.forEach(([q,$],X)=>{z(q,$),X&&X!==6&&N(...V[X-1],q,$)}),[[-6.8,-2.3],[-8,-2.2],[-9.3,-2.2],[-10.6,-2.1]].forEach(([q,$],X,ee)=>{z(q,$),X&&N(...ee[X-1],q,$)})}let b=et();for(let z=0;z<9;z++){let N=z/9*ht*2;b.add(L(ye(.075+Ct(z,5,1)*.025,.06,.07,z%2?10130332:8354438,{detail:1}),K(N)*.29,.04,pt(N)*.29,0,N))}for(let z=0;z<5;z++){let N=z*1.257+.3;b.add(Tt([K(N)*.24,.05,pt(N)*.24],[K(N)*-.03,.27,pt(N)*-.03],.034,z%2?7030320:8213046))}L(b,In.x,0,In.z),n("fire",b,.25,.42,200,9),i.add(Tt([si.x-.5,.15,si.z-.12],[si.x+.42,.15,si.z-.04],.14,9068349),...[[-.505,-.12],[.425,-.04]].map(([z,N])=>L(ye(.012,.118,.118,14728068,{detail:1}),si.x+z,.15,si.z+N)));let P=et(L(Pe(1.15,.08,.42,10185288),0,.12,0),L(Pe(1.15,.26,.06,11040081),0,.24,.22,.15),L(Pe(1.15,.26,.06,9396546),0,.24,-.22,-.15),L(Pe(.06,.3,.5,9396546),-.58,.22,0),L(Pe(.06,.3,.5,9396546),.58,.22,0),L(Pe(1.08,.02,.4,8376562),0,.29,0));L(P,1.45,0,-1.35,0,-.08),n("trough",P,.25,.5,260,10),n("can",L(et(Br([[0,0],[.2,0],[.22,.38],[.13,.5],[.15,.6],[0,.6]],12175055,10)),-2.9,0,-1.35),.3,.3,120,3.5);let C=(z,N,V)=>{let q=et();for(let $=0;$<7;$++){let X=$/7*ht*2;q.add(L(ye(.15,.19,.15,$%2?16091948:15235615,{detail:1}),K(X)*.12,.18,pt(X)*.12))}q.add(Tt([0,.32,0],[.04,.46,0],.03,6064700,5)),q.scale.setScalar(V),n("pumpkin",L(q,z,0,N),.2*V,.32*V,110,3)};C(-3.45,-1.15,1),C(-3.85,-.8,.75),C(4.95,.2,.9);for(let z=0;z<26;z++){let N=(Ct(z,9,1)-.5)*24,V=-2+Ct(z,9,2)*5;cl(N,V)<1.35||i.add(L(ye(.09+Ct(z,1,9)*.1,.07,.1,12170152,{detail:0}),N,.03,V))}for(let z=0;z<44;z++){let N=(Ct(z,4,1)-.5)*24,V=-2.3+Ct(z,4,2)*5.4;if(cl(N,V)<1.25)continue;let q=[16777215,16767053,16748448,12164336][z%4],$=.2+Ct(z,4,3)*.1;i.add(Tt([N,0,V],[N,$,V],.012,5020222,3));for(let X=0;X<5;X++)i.add(L(ye(.05,.028,.05,q,{detail:0,jitter:0}),N+K(X*1.257)*.065,$,V+pt(X*1.257)*.065));i.add(L(ye(.04,.035,.04,16098851,{detail:0,jitter:0}),N,$+.02,V))}hn(i,{mat:Ff}),s&&i.add(s),Of(i);let R={};e.forEach(z=>{hn(z.g,{mat:Ff}),Of(z.g,z),z.home=z.g.position.clone(),z.id=`${z.kind}${R[z.kind]=(R[z.kind]??-1)+1}`}),Of(w);let T=new As(em([ye(.095,.1,.095,15877947,{detail:1})],new qt),zh.front,t.length);T.castShadow=!0,T.frustumCulled=!1,t.forEach((z,N)=>{z.tr.g.updateWorldMatrix(!0,!1);let V=z.tr.g.localToWorld(z.pos.copy(z.on));T.setMatrixAt(N,new qt().makeTranslation(V.x,V.y,V.z))});let d={value:0},S={value:new en(0,0,0,0)},H=new wn({roughness:.9}),U=et();{let z=il([-1,0,1].map(ee=>new $s(.035,.3+(ee?0:.08),3).translate(0,.15,0).rotateZ(-ee*.38).translate(ee*.05,0,0)));H.onBeforeCompile=ee=>{ee.uniforms.wind=d,ee.uniforms.poke=S,ee.vertexShader=`uniform float wind; uniform vec4 poke;
${ee.vertexShader}`.replace("#include <begin_vertex>",`#include <begin_vertex>
float ph = instanceMatrix[3][0] * 0.9 + instanceMatrix[3][2];
transformed.x += (sin(wind * 1.7 + ph) * 0.09 + sin(wind * 3.9 + ph * 2.0) * 0.025) * position.y * 3.0;
vec2 away = vec2(instanceMatrix[3][0], instanceMatrix[3][2]) - poke.xy; transformed.x += poke.z * exp(-dot(away, away) * 1.6) * sin(poke.w * 11.0 + ph) * position.y * 1.5;`)};let N=new at,V=new at,q=[];for(let ee=0;ee<520;ee++){let j=(Ct(ee,7,1)-.5)*26,Q=-6.5+Ct(ee,7,2)*9.8;cl(j,Q)>1.2&&q.push([j,Q,ee])}U=new As(z,H,q.length);let $=new qt,X=new Ri;q.forEach(([ee,j,Q],we)=>{let ke=.7+Ct(Q,7,3)*.8;$.compose(be(ee,Gr(ee,j),j),X.setFromAxisAngle(be(0,1,0),Ct(Q,7,4)*6),be(ke,ke,ke)),U.setMatrixAt(we,$),U.setColorAt(we,N.set(6270527).lerp(V.set(10935388),Ct(Q,7,5)))}),U.receiveShadow=!0}let G=[[2.9,6.3,-20,.8],[8,5.6,-20,.95],[-9,6,-21,.9],[16,6.6,-23,1],[-17,6.4,-22,1],[4,7,-25,1.3],[-5,6.9,-25,1.25],[12,5.2,-26,1.1],[-13,5.1,-26,1.15],[0,5,-27,1.1]].map(([z,N,V,q])=>{let $=et();return[[-1.4,0,.8],[-.4,.42,1.15],[.75,.3,.95],[1.6,-.05,.7],[.2,-.2,1]].forEach(([X,ee,j])=>$.add(L(ye(j,j*.72,j*.7,16777215,{detail:2,jitter:.08,tint:.02}),X,ee,0))),hn($,{cast:!1}),$.scale.setScalar(q),$.userData.s=q,$.children.forEach(X=>{X.receiveShadow=!1,X.material=Xf}),L($,z,N,V)});return{root:et(i,U,w,T,...e.map(z=>z.g),...G),wind:d,sails:w,clouds:G,pieces:e,apples:t,red:T,poke:S,grassMat:H,house:m,door:p,cap:u}}var Xf=new wn({color:16777215,emissive:10470616,emissiveIntensity:.55,roughness:1});function qf(i,e,t){let n=et();n.add(L(ye(.36,.34,.47,i,{detail:2}),0,.66,-.02,-.12),L(ye(.27,.3,.27,i),0,.72,.27));let s=Xi("neck",0,.78,.26);s.add(Xn([0,-.04,0],[0,.36,.14],.2,.115,i),L(ye(.15,.155,.16,i),0,.42,.16));let r=L(Nh(.55),0,.57,.17);s.add(r,L(yn(.055,.15,4,fe.beak,{jitter:0}),0,.4,.35,ht/2+.1),L(ye(.035,.075,.035,fe.red,{detail:1}),0,.3,.29));for(let a of[-1,1]){let l=L(et(),a*.105,.46,.255);l.userData.part="eye",l.add(an(.042,16777215),L(an(.028,fe.ink),a*.012,0,.02)),s.add(l)}n.add(s);for(let a of[-1,1]){let l=Xi("wing",a*.33,.8,.06);l.userData.side=a,[[0,.3],[-.13,.25],[-.25,.19]].forEach(([h,f],u)=>l.add(L(ye(.055,f,.13,u?e:i,{detail:1}),0,-.14-u*.015,h,.75))),n.add(l)}let o=Xi("tail",0,.86,-.42);return[-.6,-.2,.2,.6].forEach((a,l)=>{let h=L(ye(.07,.3-bn(a)*.1,.04,l%2?e:i,{detail:1}),K(a)*.16,.16,-.05);h.rotation.z=-a*.7,o.add(h)}),o.rotation.x=-.5,n.add(o),n.add(En(-.15,.4),En(.15,.4)),n.scale.setScalar(t),n}function S2(){let i=qf(12866348,8204066,.52),e=i.children.find(n=>n.userData.part==="neck"),t=i.children.find(n=>n.userData.part==="tail");return e.add(L(Nh(.85),0,.6,.17),L(ye(.19,.2,.17,15903034),0,.12,.06),L(ye(.05,.12,.04,fe.red,{detail:1}),0,.26,.3)),t.clear(),[[-.5,2059095],[-.22,2853484],[0,1527621],[.22,2853484],[.5,2059095]].forEach(([n,s],r)=>{let o=.62-bn(n)*.35;t.add(Xn([n*.2,0,0],[n*.5,o,-.16],.085,.07,s),Xn([n*.5,o,-.16],[n*.75,o+.02-r%2*.05,-.5],.07,.015,s))}),i}function qp(){let i=et();i.add(L(ye(.3,.29,.31,16767055),0,.38,0));let e=Xi("neck",0,.55,.06);e.add(L(ye(.23,.22,.22,16769130),0,.14,.05),L(yn(.055,.12,4,fe.beak,{jitter:0}),0,.12,.29,ht/2));for(let t of[-.11,.11]){let n=Xi("eye",t,.18,.235,an(.034,fe.ink));e.add(n)}i.add(e);for(let t of[-1,1]){let n=Xi("wing",t*.27,.46,0,L(ye(.05,.14,.11,16172087,{detail:1}),0,-.1,-.02,.4));n.userData.side=t,i.add(n)}return i.add(En(-.1,.2),En(.1,.2)),i.scale.setScalar(.42),i}var Ds=Object.keys(Xo),b2=["robot","titan","diamond","hunter","kaiju","street","rock","star"],w2={egg:.4,chick:.385,noodle:.335,cool:.38,puff:.42,tall:.375,runner:.415,flyer:.425,big:.45,king:.45};function E2(i,e,t){Lf({act:"idle",t:0}),Wo(e);let n=Ds[i]||Ds[0],s=t?Vp(n,t):Xo[n]();return Lf(null),Wo(""),n==="runner"&&(s.children[0].rotation.y=0,s.children[0].position.x=0),s.scale.setScalar(w2[n]),s}var lr=class{constructor(e,{ink:t=.02,hop:n=!1,size:s=1,flat:r=null}={}){this.flat=r,this.root=et(),this.body=et(),this.tilt=et(this.body),this.root.add(this.tilt);let o=e.scale.x;e.scale.setScalar(1),hn(e,{ink:t}),this.p={leg:[],wing:[],tail:[],eye:[],neck:[],sit:[]},this.seated=!!e.userData.seated,this.waddle=e.userData.waddle||.07;let a=this.seated?0:.5;this.hip=a;let l=L(et(),0,-a,0);for(let h of[...e.children])h.userData.part==="leg"?this.root.add(h):l.add(h);this.body.add(l),this.tilt.position.y=a,this.root.traverse(h=>{h.userData.part&&this.p[h.userData.part].push(h)}),this.scale=o*s,this.root.scale.setScalar(this.scale),this.height=r?r.height:new Ci().setFromObject(this.root).max.y,Object.assign(this,{hop:n||!this.p.leg.length,pos:be(),h:0,v:0,phase:vt(),peck:0,flap:0,joy:0,blink:Y(1,4),goal:null,held:!1,y:0,vy:0,want:0,shake:0,think:Y(0,3),startled:0,gaze:0,wob:0,duck:0,sail:0,glide:0,tub:!1,perch:0,doze:0,asleep:!1,sl:0,crouch:0,leap:0,act:null,actAt:Y(1,4)}),this.sq=new hs(210,9.5),this.roll=new hs(70,3.6),this.t={beat:Y(0,6),rock:Y(0,6),tail:0,flap:0,sleep:Y(0,6)},this.s={joy:0,wob:0,scare:0,run:0}}go(e,t,n){!this.seated&&!this.tub&&!this.asleep&&(this.goal={x:e,z:t,speed:n})}get busy(){return!!this.goal}jump(e=2.2,t=!1){this.asleep||(this.seated?(this.wob=1,this.sq.kick(-1.6)):this.y<=0&&!this.crouch&&(this.leap=e,this.crouch=t?.001:.13))}nudge(e=1){this.roll.kick((vt()<.5?-1:1)*1.5*e),this.sq.kick(-.6*e)}idle(e){if(!(!this.goal&&!this.held&&!this.asleep&&!this.doze&&!this.startled&&!this.want&&!this.sail&&this.y<=0&&!this.gaze&&this.joy<.5))return this.act=null,this.actAt=Y(1.2,3),{yaw:0,roll:0,up:0,wing:0,hop:0,nod:0};if(!this.act&&(this.actAt-=e)<0){let a=["look","look","tilt","bop","fluff","stretch"].filter(l=>l!==this.lastAct);this.act={n:this.lastAct=Cn(a),t:0,side:vt()<.5?-1:1}}let n={yaw:0,roll:0,up:0,wing:0,hop:0,nod:0},s=this.act;if(!s)return n;let r={look:2.6,tilt:1.9,bop:1.15,fluff:1.3,stretch:1.8}[s.n],o=(s.t+=e)/r;if(o>=1)return this.act=null,this.actAt=this.chad?Y(1,3.2):Y(3,8),n;if(s.n==="look")n.yaw=s.side*.6*(o<.5?Ls(o*2,.3):-Ls(o*2-1,.3));else if(s.n==="tilt")n.roll=s.side*.2*Ls(o,.22),n.up=.03*Ls(o,.22);else if(s.n==="bop"){let a=bn(K(o*ht*2));n.hop=a*.16,n.up=(a-.45)*.1*Ls(o,.15),n.wing=a*.5}else if(s.n==="fluff"){let a=K(o*ht);n.roll=K(o*ht*6)*.085*a,n.wing=a*.35,n.up=-.04*a}else{let a=Ls(o,.3);n.up=.085*a,n.wing=a*.9,n.nod=-.16*a}return n}update(e,t){if(this.goal&&!this.held){let P=this.goal.x-this.pos.x,C=this.goal.z-this.pos.z,R=ln(P,C);R<.07?this.goal=null:(this.h=Ns(this.h,Gn(P,C),7,e),this.v=zt(this.v,cn(this.goal.speed,R*5+.15),6,e))}this.goal||(this.v=zt(this.v,0,9,e)),this.held||(this.pos.x+=K(this.h)*this.v*e,this.pos.z+=pt(this.h)*this.v*e),this.asleep&&!this.seated&&!this.held&&(this.h=Ns(this.h,this.bedH,1.6,e));let n=this.s,s=this.t,r=this.small??(this.small={yaw:0,roll:0,up:0,wing:0,hop:0,nod:0}),o=this.idle(e);for(let P in r)r[P]=zt(r[P],o[P],P==="roll"?9:18,e);n.joy=zt(n.joy,this.joy,5,e),n.scare=zt(n.scare,this.startled?1:0,8,e),this.sl=zt(this.sl,this.asleep?1:0,2.2,e),this.glide=zt(this.glide,this.sail?1:0,6,e),this.crouch&&(this.crouch-=e)<=0&&(this.crouch=0,this.vy=this.leap,this.sq.kick(2.1)),this.sail&&!this.held?(this.y=zt(this.y,this.sail+K(t*2.6)*.07,1.9,e),this.vy=0):(this.y>0||this.vy>0)&&(this.vy-=9*e,this.y+=this.vy*e,this.y<=0&&(this.sq.kick(Mt(-3,this.vy*1.05)),this.y=0,this.vy=0));let a=n.run=Qe(this.v/.6)*(1-this.glide),l=Qe((this.v-1)/1.5),h=Mt(this.y>.02?.9:0,this.flap,l*.8);this.phase+=this.v*e/(this.hop?.55:.62*Mt(.6,this.scale/.4)),s.beat+=e*(2.6+n.joy*4.4),s.tail+=e*(2.6+a*7+n.joy*5),s.flap+=e*(h>.3?23:10),s.sleep+=e*1.35;let f=this.phase*ht*2,u=this.sl;this.p.leg.forEach(P=>{var R;let C=f+(P.userData.side>0?ht:0);P.visible=u<.7,P.rotation.x=P.userData.base.x+(this.held?.5+K(t*2.4+P.userData.side)*.12:-K(C)*(.65+l*.35)*a),P.position.y=((R=P.userData).y??(R.y=P.position.y))+Mt(0,pt(C))*.1*a}),this.peck=zt(this.peck,this.want,this.chad?9:12,e),this.flapS=zt(this.flapS||0,Mt(h,n.joy*.5,r.wing),12,e),this.p.wing.forEach(P=>{let C=P.userData.side;P.rotation.z=P.userData.base.z+C*Ae(this.flapS*(.75+(r.wing&&!h?.12:.6)*K(s.flap))+.05*K(s.beat*.9),1.45+.28*K(t*6),this.glide)}),this.p.tail.forEach(P=>{P.rotation.z=P.userData.base.z+K(s.tail)*(.06+n.joy*.2)*(1-u)}),this.p.neck.forEach(P=>{P.rotation.x=P.userData.base.x+this.peck*1.45+l*.35+K(f*2)*.12*a+K(s.beat-.9)*.03+r.nod-this.sq.x*.5+u*(this.chad?.35:.5),P.rotation.y=r.yaw+u*(this.chad?0:1.1),P.rotation.z=r.roll*.7+u*.12}),this.blink-=e,this.blink<0&&(this.blink=vt()<.2?.32:Y(1.8,5));let p=this.asleep||this.doze?.08:this.joy>.6?.25:this.blink<.13?.1:this.startled?1.2:1;this.p.eye.forEach(P=>{P.scale.y=zt(P.scale.y,p,24,e)});let m=1-a,g=(this.hop?bn(K(f/2))*.32*a:bn(K(f))*.05*a)+(bn(K(s.beat))*.13*n.joy+r.hop)*m*(1-u),w=this.p.neck.length?.35:1,v=this.p.neck.length?.45:this.hop?.4:.72,_=this.roll.step(e);if(this.up=zt(this.up||0,this.gaze,5,e),this.tilt.rotation.set(this.peck*v-this.up*.42+l*.22-n.joy*.08+r.nod*.5+u*.06,r.yaw*.5*w,(this.hop?0:K(f)*this.waddle*a)+K(t*5)*this.shake*.05+K(s.beat)*n.joy*.09*m+r.roll*w+_-this.glide*.16*K(t*1.7)),this.tilt.position.y=this.hip+g-this.peck*(this.p.neck.length?.03:.06)-u*(this.p.leg.length?.27:0),this.seated){this.wob=zt(this.wob,this.joy*.45,1.3,e),n.wob=zt(n.wob,this.wob,7,e),s.rock+=e*(1.8+n.wob*2.4);let P=this.startled&&!this.held?1-.5*Ls(t*.28%1,.3):u*.32;this.duck=zt(this.duck,P,6,e);let C=(.04+n.wob*.2)*(1-u*.7);this.tilt.rotation.set(K(s.rock*.8+1)*C*.45+this.peck*.2-this.up*.12,0,K(s.rock)*C+_),this.p.sit.forEach(R=>{var T;R.position.y=((T=R.userData).y??(T.y=R.position.y))-this.duck*.42+K(s.beat)*.018+Mt(0,r.up)*1.2+r.hop*.8,R.rotation.set(this.peck*.95-this.up*.2+r.nod+u*.12,(K(t*.7)*.12+r.yaw*1.2)*(1-this.peck)*(1-u),K(s.rock-.8)*C*.8+r.roll+_*.6+u*.13)})}let b=this.sq.step(e,this.crouch?-.17:0)+K(s.beat)*(.016+n.joy*.03)*(1-u)+K(s.sleep)*.045*u+r.up-n.scare*.05;this.body.scale.set(1-b*.55,1+b,1-b*.55),this.perch=zt(this.perch,this.tub==="in"?.26:0,14,e),this.held||(this.root.position.set(this.pos.x,this.y+this.perch,this.pos.z),this.root.rotation.set(0,this.h,0))}},T2=[16237469,15973783,15902601],Fh=4862246,zf={smile:[.02,-.12,.05,.9,0,1],laugh:[.04,-.15,.2,1,.75,1],love:[.045,-.3,.82,1,0,1],care:[.03,-.3,.3,.7,.1,1.05],wow:[.07,-.1,-.1,.4,.6,1.1],bored:[-.015,.12,.42,-.55,0,.95],sly:[-.01,.42,.45,.55,0,.95],hungry:[.03,-.4,.3,-.7,.15,1],drool:[.05,-.05,0,.25,.45,1.25],sip:[.03,0,.75,0,.12,1],yawn:[.05,-.25,.97,0,.95,1],sleepy:[.01,-.1,.62,.2,0,.95],rage:[-.035,.8,-.1,-.35,1,.55],sneak:[-.03,.75,.25,.85,.12,.6],evilgrin:[-.03,.75,.05,1,.8,.6],dizzy:[.05,-.4,.55,-.3,.35,.5]};function A2(){let i=Object.assign(document.createElement("canvas"),{width:64,height:64}),e=i.getContext("2d");e.fillStyle="#c04a36",e.fillRect(0,0,64,64),e.globalAlpha=.55,e.fillStyle="#66261f";for(let n of[4,36])e.fillRect(n,0,14,64),e.fillRect(0,n,64,14);e.globalAlpha=.8,e.fillStyle="#e8a37a";for(let n of[26,58])e.fillRect(n,0,3,64),e.fillRect(0,n,64,3);let t=new Js(i);return t.colorSpace=zn,t.wrapS=t.wrapT=Mo,(n,s)=>{let r=t.clone();return r.repeat.set(n,s),new wn({map:r,roughness:.9})}}var ol=.27,Yp=.26,Zp=.33,kf=.33,al=.72,Bf=be(.25,.5,0),Jp=be(0,-1,0),tn=be(),Fn=be(),Hf=be(),Oh=be();function Gf(i,e,t,n){let{a:s,b:r,up:o,lo:a,end:l}=i;tn.copy(t).sub(e);let h=Qe(tn.length(),.06,s+r-.002);tn.normalize();let f=Qe((s*s+h*h-r*r)/(2*s*h),-1,1);Fn.copy(n).addScaledVector(tn,-n.dot(tn)).normalize(),Oh.copy(e).addScaledVector(tn,s*f).addScaledVector(Fn,s*Vr(1-f*f)),Hf.copy(e).addScaledVector(tn,h),o.position.copy(e),o.quaternion.setFromUnitVectors(Jp,Fn.copy(Oh).sub(e).normalize()),a.position.copy(Oh),a.quaternion.setFromUnitVectors(Jp,Fn.copy(Hf).sub(Oh).normalize()),l.position.copy(Hf)}var Yf=class{constructor(e){this.stage=e;let t=e===1,n=e===3,s=.011,r=T2[e-1];this.root=et(),this.fall=et(),this.root.add(this.fall),this.torso=et(),this.head=et(),this.fall.add(this.torso);let o=A2(),a=14207398,l=4682655,h=t?l:4541274,f=(N,V)=>t?o(N,V):null,u=(N,V,q)=>{let $=qe(N,a,{jitter:.008});if(t){let X=new It(N.index?N.toNonIndexed():N,f(V,q));return X.geometry.computeVertexNormals(),X.castShadow=X.receiveShadow=!0,X.userData.keep=!0,X}return $},p=(N,V,q,$)=>L(qe(new ct(N,V,q,9),$,{jitter:.008}),0,-q/2,0),m=et();m.add(u(new gi([[0,-.03],[.215,-.03],[.235,.1],[.225,.28],[.265,.45],[.23,.56],[.1,.62],[0,.62]].map(([N,V])=>new Se(N,V)),14).scale(1,1,.86),6,3)),m.add(L(qe(new ct(.09,.1,.14,9),r,{jitter:0}),0,.64,0));let g=(N,V,q,$,X,ee,j)=>{for(let Q=0;Q<ee;Q++){let we=X*2/ee,ke=qe(new ct(N,V,q,1,1,!0,-X+Q*we,we).scale(1,1,.9),j(Q),{jitter:0,extra:{side:jt}});m.add(L(ke,0,$,0))}};if(t){g(.25,.25,.2,.09,ht,14,()=>l),g(.268,.25,.26,.31,.78,5,()=>l),m.add(L(Pe(.17,.12,.025,3827354),0,.33,.24,.05),L(Pe(.17,.02,.03,15978374),0,.385,.245,.05));for(let N of[-.14,.14])m.add(Tt([N,.42,.215],[N*1.05,.6,.06],.028,3827354),Tt([N*1.05,.6,.06],[N*.7,.2,-.215],.028,3827354),L(an(.026,16764757),N,.42,.24))}else{g(.226,.23,.12,.02,ht,12,()=>h);let N=16644851,V=15656922;g(.268,.258,.32,.32,.72,5,()=>N);for(let q of[-1,1])m.add(Tt([q*.16,.47,.2],[q*.09,.64,.02],.016,V),Tt([q*.2,.17,.155],[q*.05,.17,-.215],.016,V),L(ye(.09,.04,.025,N,{detail:1}),q*.08,.17,-.235,0,0,q*.5));n&&m.add(L(or(.085,15221039),0,.34,.235,.04)),this.skirt=Xi("skirt",0,.17,0);for(let q=0;q<6;q++){let $=.31666666666666665;this.skirt.add(L(qe(new ct(.262,n?.36:.33,.44,1,2,!0,-.95+q*$,$).scale(1,1,.92),q%2?V:N,{jitter:0,extra:{side:jt}}),0,-.22,0))}this.skirt.add(L(Pe(.2,.11,.02,V),0,-.13,.275,-.12)),m.add(this.skirt)}this.chest=hn(m,{ink:s}),this.torso.add(m);let w=(N,V,q,$,X,ee)=>([$,X,ee].forEach(j=>{hn(j,{ink:s}),N.add(j)}),{a:V,b:q,up:$,lo:X,end:ee}),v=N=>{let V=et(),q=et(),$=et(),X=t?ol:ol*.62;V.add(L(u(new ct(.088,t?.08:.092,X,9),3,1.4),0,-X/2,0),L(u(new xn(.094,1),2,1),0,0,0)),t?V.add(L(qe(new ct(.088,.088,.06,9),14854264,{jitter:0}),0,-ol+.02,0)):V.add(p(.062,.056,ol,r)),q.add(an(.058,r,.8),p(.056,.045,Yp,r)),$.add(L(ye(.062,.068,.056,r,{detail:2,jitter:.004}),0,-.02,0));for(let ee=0;ee<4;ee++)$.add(L(ye(.018,.038,.02,r,{detail:1,jitter:0}),-.036+ee*.024,-.075,.018));return $.add(L(ye(.02,.036,.022,r,{detail:1,jitter:0}),N*-.058,-.03,.03,0,0,N*-.6)),w(this.torso,ol,Yp,V,q,$)},_=()=>{let N=et(p(.115,.098,Zp,h)),V=et(an(.098,h,.9),p(.098,.088,kf-.05,h),L(qe(new ct(.102,.105,.06,9),t?11127782:9143688,{jitter:.01}),0,-kf+.08,0)),q=et();return t&&N.add(L(Pe(.1,.1,.02,13998690),.01,-.24,.105,0,0,.2)),q.add(L(ye(.088,.07,.15,8013099,{detail:2}),0,-.035,.05),L(Pe(.15,.03,.27,5122844),0,-.095,.05),L(qe(new ct(.078,.085,.1,9),8013099),0,.02,0)),w(this.fall,Zp,kf,N,V,q)};this.arms=[v(-1),v(1)],this.legs=[_(),_()],this.eyes=[],this.brows=[],this.makeHead(t,n,r,s),this.head.traverse(N=>{N.receiveShadow=!1}),this.torso.add(this.head),this.head.position.set(0,.67,.015),this.head.scale.setScalar(1.24),this.items={};let b=(N,V,q)=>{hn(q,{ink:.008}),q.visible=!1,this.arms[V].end.add(q),this.items[N]=q},P=et(Br([[0,0],[.1,.01],[.17,.08],[.195,.16],[.17,.16],[.14,.09]],9264184,10,{extra:{side:jt}}),L(ye(.165,.07,.165,16238145,{detail:2}),0,.125,0));for(let N=0;N<12;N++)P.add(L(ye(.02,.02,.02,16768890,{detail:0}),(Ct(N,1,8)-.5)*.22,.185,(Ct(N,2,8)-.5)*.22));b("bowl",0,L(P,.05,-.07,.07));let C=et(qe(new ct(.12,.14,.24,10),5223656),Xn([0,-.06,.12],[0,.15,.36],.036,.026,5223656),L(qe(new ct(.065,.03,.05,8),3839176),0,.17,.38,.85));C.add(L(qe(new Bn(.1,.016,5,10,ht),3839176,{jitter:0}),0,.11,0,0,ht/2)),b("can",1,L(C,0,-.2,.02));let R=et();for(let N=0;N<6;N++)R.add(L(ye(.032,.032,.032,N%2?15963027:15235192,{detail:1}),K(N*1.1)*.03,-.05-N*.042,.02));b("worm",1,R),b("spoon",1,L(et(Tt([0,-.12,0],[0,.3,0],.018,11039039),L(ye(.062,.088,.03,12421200,{detail:1}),0,.36,0)),0,0,.03,0,0,-2.6)),b("cup",1,L(et(qe(new ct(.065,.055,.14,10),15227466,{jitter:.004}),L(qe(new ct(.055,.055,.01,10),12577019,{jitter:0}),0,.068,0)),0,.02,.075));let T=et(L(Pe(.2,.28,.03,13124666),-.1,0,0,0,.3),L(Pe(.2,.28,.03,13124666),.1,0,0,0,-.3),L(Pe(.18,.25,.03,16775400),-.095,0,.018,0,.3),L(Pe(.18,.25,.03,16775400),.095,0,.018,0,-.3));T.add(L(ye(.045,.04,.012,16777215,{detail:1}),.1,0,-.022,0,-.3),L(ye(.025,.025,.012,16777215,{detail:1}),.128,.05,-.028),L(ye(.012,.016,.01,16767053,{detail:0}),.15,.048,-.034)),b("book",0,L(T,.12,.03,.05,-.35,ht));let d=et(Tt([0,-.08,0],[0,.2,0],.022,3486268),L(qe(new ct(.19,.155,.065,14),4933973,{jitter:0}),0,.38,0,ht/2),L(qe(new ct(.155,.155,.012,14),7697023,{jitter:0}),0,.38,.032,ht/2));b("pan",0,L(d,0,0,.02));let S=new Ii([[-.035,0],[.045,0],[.045,.22],[-.028,.34]].map(([N,V])=>new Se(N,V)));b("knife",1,L(et(Tt([0,-.07,0],[0,.09,0],.022,3877434),L(qe(new Gi(S,{depth:.016,bevelEnabled:!1}),15134452,{jitter:0}),0,.09,-.008)),0,0,.02)),b("key",1,L(et(L(qe(new Bn(.05,.015,5,12),fe.gold,{jitter:0}),0,-.13,0),Tt([0,-.18,0],[0,-.32,0],.014,fe.gold),L(Pe(.05,.03,.014,fe.gold),.025,-.3,0)),0,0,.03));let H=et(Tt([0,0,-.62],[0,0,.66],.078,7309898),Tt([0,0,.6],[0,0,.72],.098,5136950),Xn([0,0,-.58],[0,0,-.74],.08,.12,5136950),Tt([0,0,.12],[0,0,.18],.084,15978374),L(Pe(.05,.17,.07,3817810),0,-.13,.1),L(Pe(.07,.11,.15,3817810),-.1,.08,.2),L(Pe(.075,.07,.02,6746367),-.1,.09,.29));hn(H,{ink:.008}),H.visible=!1,H.scale.setScalar(1.1),L(H,.16,.58,.12),this.torso.add(H),this.items.tube=H,this.aimUp=.6,this.kick=0;let U=12088122,G=et(L(qe(new ct(.175,.175,.085,14),U,{jitter:0}),-.12,0,0,ht/2),L(qe(new ct(.13,.13,.085,12),U,{jitter:0}),.09,0,0,ht/2),L(qe(new ct(.16,.16,.01,14),15117154,{jitter:0}),-.12,0,.042,ht/2),L(qe(new ct(.115,.115,.01,12),15117154,{jitter:0}),.09,0,.042,ht/2),L(qe(new ct(.05,.05,.012,10),4860958,{jitter:0}),0,0,.044,ht/2),L(Pe(.42,.042,.03,6043686),.38,0,.04),L(Pe(.12,.07,.03,U),.63,0,.03),L(Pe(.03,.09,.02,4860958),-.18,0,.05));hn(G,{ink:.008}),L(G,0,.24,.32,0,-.12,.33),G.visible=!1,this.torso.add(G),this.items.guitar=G;let z=et(Xn([0,0,-.08],[0,0,.72],.014,.009,8213046));hn(z,{ink:.005}),this.marsh=new It(new ct(.055,.055,.09,10).rotateX(ht/2),new wn({color:16777215})),this.marsh.position.z=.71,z.add(this.marsh),L(z,.15,.2,.38,-.12),z.visible=!1,this.torso.add(z),this.items.stick=z,this.root.traverse(N=>{N.isMesh&&(N.frustumCulled=!1)}),Object.assign(this,{pos:be(),h:0,v:0,phase:0,goal:null,act:"idle",at:0,face:"smile",f:[...zf.smile],look:null,talk:0,blink:2,down:0,wild:0}),this.cur={hip:al,lean:0,twist:0,roll:0,hx:0,hy:0,hz:0,L:be(-.34,0,.06),R:be(.34,0,.06),gx:0,gz:0,kneel:0,sit:0}}makeHead(e,t,n,s){let r=this.head,o=et(),a=et(),l=new xn(1,5),h=l.attributes.position;for(let d=0;d<h.count;d++){let S=h.getX(d),H=h.getY(d),U=h.getZ(d),G=H<0?1+H*.2:1;h.setXYZ(d,S*.272*G,.29+H*(H<0?.285:.3),U*.262*G)}let f=new It(l,new wn({color:n}));l.computeVertexNormals();let u=new xn(1,5).attributes.position;for(let d=0;d<h.count;d++){let S=be(u.getX(d)/.272,u.getY(d)/.29,u.getZ(d)/.262).normalize();l.attributes.normal.setXYZ(d,S.x,S.y,S.z)}o.add(f),this.surface=(d,S)=>p(d,S);let p=(d,S)=>{let H=(S-.29)/(S<.29?.285:.3),U=H<0?1+H*.2:1;return Vr(Mt(.02,1-H*H-(d/(.272*U))**2))*.262*U};for(let d of[-1,1])o.add(L(ye(.04,.072,.052,n,{detail:2,jitter:.003}),d*.278,.28,0,0,0,d*-.15),L(ye(.02,.042,.02,14916216,{detail:1,jitter:0}),d*.292,.28,.025));o.add(L(ye(.285,.21,.275,Fh,{detail:2,jitter:.015}),0,.42,-.035),L(ye(.268,.25,.17,Fh,{detail:2,jitter:.015}),0,.31,-.13));let m=(d,S,H,U)=>{let G=yn(U,H,4,new at(Fh).offsetHSL(0,0,(Ct(H,U,S.x)-.4)*.06).getHex(),{jitter:.006});G.position.copy(S).addScaledVector(d,H*.3),G.quaternion.setFromUnitVectors(be(0,1,0),d),o.add(G)},g=e?[]:t?[[.5,.2,9,.3,1.5],[.56,.11,6,.36,2.2],[.42,.255,11,.24,.8]]:[[.51,.19,9,.17,-.15],[.58,.1,6,.2,.12],[.42,.255,11,.14,-.7]],w=t?.25:.75,v=t?.085:.08;g.forEach(([d,S,H,U,G],z)=>{for(let N=0;N<H;N++){let V=N/H*ht*2+z*.4;z===2&&pt(V)>.45||m(be(K(V)+w+(Ct(N,z,1)-.5)*.7,G+(Ct(N,z,2)-.5)*.4,pt(V)+(Ct(N,z,3)-.5)*.5).normalize(),be(K(V)*S,d,pt(V)*S-.03),U*(.8+Ct(N,z,4)*.5),v)}});for(let d=0;d<7;d++){let S=-.2+d*.066,H=d<3?-.5:.35;m(be(H+(Ct(d,6,1)-.5)*.5,t?-.35:-1,t?.75:.3).normalize(),be(S,.5,Vr(Mt(.01,.07-S*S))-.02),.15+Ct(d,6,2)*.05,e?.05:.062)}a.add(L(ye(.036,.042,.05,new at(n).offsetHSL(0,.03,-.045).getHex(),{detail:2,jitter:0}),0,.215,p(0,.215)+.02));for(let d of[-.165,.165])a.add(L(ye(.042,.027,.012,t?14243135:16095878,{detail:2,jitter:0}),d,.17,p(d,.17)-.002,0,d*3));let _=.108,b=.29,P=p(_,b),C=2958119;for(let d of[-1,1]){let S=new It(new Bn(.098,.0115,8,26),new wn({color:C}));a.add(L(S,d*_,b,P+.052,0,d*.12),Tt([d*(_+.095),b+.02,P+.03],[d*.283,b+.03,.02],.0095,C,5))}if(a.add(Tt([-.018,b+.02,P+.062],[.018,b+.02,P+.062],.0105,C,5)),e){let S=et(),H=qe(new ct(.47,.49,.03,20,1),15779685,{jitter:.03,tint:.14});S.add(H,L(qe(new ct(.2,.268,.21,12),15779685,{tint:.12}),0,.11,0),L(ye(.2,.045,.2,15779685,{detail:1}),0,.21,0),L(qe(new ct(.262,.274,.055,14),11551535,{jitter:0}),0,.045,0));for(let U=0;U<22;U++){let G=U/22*ht*2;S.add(L(yn(.012,.09,3,16768916,{jitter:0}),K(G)*.485,0,pt(G)*.485,ht/2,0,-G+(Ct(U,1,1)-.5)))}o.add(L(S,0,.475,-.03,-.13,0,.05));for(let U=0;U<9;U++){let G=ht*.62+U/8*ht*.76;m(be(K(G)*.5,-.8,pt(G)*.4).normalize(),be(K(G)*.25,.32,pt(G)*.24-.03),.13,.05)}}hn(o,{ink:s*.7}),hn(a),r.add(o,a),this.eyes=[-1,1].map(d=>{let S=L(et(),d*_,b,P-.012);S.rotation.y=d*.2,S.scale.z=.62;let H=an(.079,t?16773356:16777215,.3);if(S.add(H),t)for(let V=0;V<7;V++){let q=V*.9+d,$=(X,ee)=>{let j=pt(ee)*X,Q=K(ee)*X;return[j,Q,Vr(Mt(0,.0063-j*j-Q*Q))]};S.add(Tt($(.074,q),$(.056,q+.12),.0028,14169644,4),Tt($(.056,q+.12),$(.042,q-.05),.002,14169644,4))}let U=et(L(an(.04,7028518,.3),0,0,0),L(an(.029,1905174,.2),0,0,.022),L(new It(new xi(.0125,10,8),new gn({color:16777215})),.016,.02,.043));S.add(U);let G=new wn({color:new at(n).offsetHSL(0,0,-.03),side:jt,roughness:.8}),z=new It(new xi(.0865,18,10,0,ht*2,0,ht/2),G),N=new It(z.geometry,G);return S.add(z,N),r.add(S),{e:S,pupil:U,lid:z,low:N}}),this.brows=[-1,1].map(d=>{let S=L(et(ye(.075,t?.024:.018,.02,Fh,{detail:2,jitter:.003})),d*.112,.42,p(.112,.4)+.045);return hn(S),r.add(S),S});let R=14,T=d=>{let S=new Sn;S.setAttribute("position",new Rn(new Float32Array((R+1)*2*3),3));let H=[];for(let G=0;G<R;G++)H.push(G*2,G*2+1,G*2+2,G*2+1,G*2+3,G*2+2);S.setIndex(H);let U=new It(S,new gn({color:d,side:jt}));return r.add(U),U};this.mouth={N:R,inside:T(5903894),tongue:T(14704730),teeth:T(16777215),lipT:T(8138792),lipB:T(8138792)}}setMouth(e,t,n=1){let{N:s,inside:r,tongue:o,teeth:a,lipT:l,lipB:h}=this.mouth,f=.118,u=(.108+Mt(0,e)*.02-t*.012)*n,p=(m,g,w,v,_,b)=>{let P=m.geometry.attributes.position;P.setXYZ(g*2,w,v,this.surface(w,v)+b),P.setXYZ(g*2+1,w,_,this.surface(w,_)+b),P.needsUpdate=!0};for(let m=0;m<=s;m++){let g=m/s*2-1,w=g*u,v=1-g*g,_=e*.042*(g*g-.5),b=f+_+t*.018*v,P=f+_-t*.12*Vr(Mt(0,v)),C=.0085*(1-g*g*.5);p(r,m,w,b,P,.007),p(o,m,w,Ae(b,P,.62+g*g*.3),P,t>.3?.009:-.05),p(a,m,w,b,Ae(b,P,Qe(t*1.2)*.3),t>.18?.0105:-.05),p(l,m,w,b+C,b-C,.012),p(h,m,w,P+C,P-C,t>.05?.012:.0115)}}go(e,t,n){this.goal={x:e,z:t,speed:n}}get busy(){return!!this.goal}do(e,t){this.act=e,this.at=0,t&&(this.face=t)}hold(...e){Object.entries(this.items).forEach(([t,n])=>{n.visible=e.includes(t)})}world(e,t,n){return this.torso.localToWorld(be(e,t,n))}update(e,t){if(this.at+=e,this.goal){let R=this.goal.x-this.pos.x,T=this.goal.z-this.pos.z,d=ln(R,T);d<.07?this.goal=null:(this.h=Ns(this.h,Gn(R,T),7,e),this.v=zt(this.v,cn(this.goal.speed,d*4+.15),7,e))}this.goal||(this.v=zt(this.v,0,11,e)),this.pos.x+=K(this.h)*this.v*e,this.pos.z+=pt(this.h)*this.v*e,this.root.position.set(this.pos.x,0,this.pos.z),this.root.rotation.y=this.h;let n=this.at,s=Qe(this.v/.5),r=Qe((this.v-1.1)/1),o=.17+this.v*.085,a=this.act==="sneak";this.phase+=this.v*e/(o*4);let l=this.phase*ht*2,h=K(l),f=K(t*2)*.006,u={hip:al-.015+f,lean:.03+s*.04+r*.24,twist:h*.12*s,roll:0,hx:0,hy:0,hz:0,sit:0,L:be(-.33-s*.01,0+s*.06+r*.16,.07-h*(.17+r*.15)*s),R:be(.33+s*.01,0+s*.06+r*.16,.07+h*(.17+r*.15)*s),kneel:0,rate:11},p=()=>u.L.set(-.2,.2,.33),m=K(t*3);switch(this.act){case"bowl":p();break;case"scatter":{p();let R=n%1.25/1.25;if(u.lean=.12,u.hx=-.05,R<.35)u.R.set(-.04,.36,.36);else{let T=ui((R-.35)/.35);u.R.set(Ae(-.04,.5,T),Ae(.42,.14,T),Ae(.42,.42,T)),u.twist=Ae(.25,-.35,T)}u.rate=14;break}case"pour":u.R.set(.22,.26,.46),u.L.set(-.3,.1,.2),u.lean=.2,u.roll=-.06,u.hx=.15;break;case"offer":u.hip=.52,u.kneel=.7,u.lean=.28,u.R.set(.1,.24,.5+m*.015),u.L.set(-.24,.02,.26);break;case"lift":{let R=1-ui(n/.9-.45);u.hip=Ae(al,.6,R),u.lean=.72*R,u.hx=-.25*R,u.L.set(-.2,.12,.36),u.R.set(.2,.1,.38);break}case"cuddle":{let R=n*.62%1,T=Qe(R/.7),d=R>.7?K((R-.7)/.3*ht):0;u.L.set(.06,.03,.4),u.R.set(.22+d*.05,Ae(.62,.3,R>.7?1-(R-.7)/.3:T),.5+d*.05),u.roll=K(n*1.3)*.05,u.hz=-.14+K(n*1.3)*.05,u.hx=.2,u.lean=-.07;break}case"strum":{let R=n*7;u.sit=1,u.lean=.05,u.L.set(-.12+K(R)*.02,.2+K(R)*.075,.43),u.R.set(.4-Vf(n/1.7)%3*.05,.42-Vf(n/1.7)%3*.02,.35),u.roll=K(n*1.75)*.05,u.hz=K(n*1.75)*.13,u.hx=.08;break}case"roast":u.sit=1,u.lean=.12,u.R.set(.15,.2,.36),u.L.set(-.22,.08,.3),u.roll=m*.012,u.hx=.1;break;case"munch":{let R=Qe(n/.6);u.sit=1,u.R.set(Ae(.2,.05,R),Ae(.3,.7,R)+Mt(0,K(n*5))*.015,.33),u.L.set(-.24,.06,.28),u.hz=m*.04,u.lean=0;break}case"toss":{let R=ui((n-.45)/.25);u.sit=1,u.R.set(Ae(.42,.3,R),Ae(.6,.5,R),Ae(-.05,.48,R)),u.L.set(-.24,.06,.28),u.lean=.12*R,u.rate=16;break}case"yawn":{let R=Ls(n/2.4,.3);u.L.set(-.34-R*.12,Ae(.05,.98,R),.06),u.R.set(Ae(.33,.1,R),Ae(.05,.62,R),Ae(.08,.34,R)),u.lean=-.1*R,u.hx=-.22*R,u.hz=.08*R,u.rate=7;break}case"wave":u.R.set(.44+K(n*9)*.08,.92,.12),u.hz=.1;break;case"rub":u.L.set(-.06+pt(n*4)*.07,.14+K(n*4)*.05,.29),u.R.set(.35,.06,.15),u.lean=.13,u.hx=.25,u.roll=m*.02;break;case"drink":{let R=ui(n/.7)*(n>2.6?1-ui((n-2.6)/.6):1);u.R.set(Ae(.3,.05,R),Ae(.18,.72,R),Ae(.3,.33,R)),u.hx=-.28*R,u.lean=-.05*R;break}case"read":{u.L.set(-.12,.36,.36),u.R.set(.16,.34,.34);let R=K(n*1.3)>.1;u.hx=R?.02:.32,this.face=R?"sly":"drool";break}case"hide":u.L.set(-.16,.14,-.26),u.R.set(.18,.16,-.24),u.lean=-.06,u.hy=.5,u.hx=-.15,u.roll=K(n*3)*.04;break;case"stir":u.R.set(.3,.36+K(n*3)*.02,.3),u.L.set(-.02+pt(n*4)*.05,.14+K(n*4)*.04,.28),u.hz=m*.05;break;case"chase":u.L.set(-.46,.8+h*.05,-.08),u.R.set(.46,.3-h*.06,.36),u.lean=.3,u.hx=-.22;break;case"sneak":u.hip=.6+bn(h)*.03,u.L.set(-.42,.66,-.02),u.R.set(.3,.26,.42),u.lean=.4,u.hx=-.3,u.roll=h*.08;break;case"shout":u.L.set(-.44,.88+K(n*16)*.05,.1),u.R.set(.46,.66+K(n*16+1)*.05,.24),u.lean=.12,u.hx=-.1+K(n*20)*.02;break;case"aim":{let R=this.aimUp,T=this.kick*.09;u.lean=-.04-this.kick*.12,u.twist=0,u.R.set(.14,.42,.24-T),u.L.set(.08,.47+K(R)*.27,.22+pt(R)*.27-T),u.hz=.16,u.rate=16;break}case"stoop":u.hip=.46,u.kneel=.8,u.lean=.55,u.R.set(.24,-.12,.36),u.L.set(-.24,.05,.28),u.rate=14;break;case"cheer":{let R=n*9;u.hip=al-.04-bn(K(R))*.05,u.lean=-.08,u.R.set(.16,.66+K(R)*.04,.24),u.L.set(-.42,.95+K(R)*.07,.06),u.hx=-.12,u.roll=K(R/2)*.05,u.rate=13;break}case"gaze":u.L.set(-.3,.02,.08),u.R.set(.13,.86,.3),u.lean=-.1,u.hx=-.12;break;case"down":u.L.set(-.46,.7,.16),u.R.set(.46,.66,.18),u.hx=-.5+K(n*3)*.06;break;case"dance":{let R=n*5.2;u.hip=al-.05-bn(K(R))*.05,u.roll=K(R)*.14,u.twist=K(R/2)*.35,u.L.set(-.4,.62+K(R)*.25,.16),u.R.set(.4,.62-K(R)*.25,.16),u.hz=-K(R)*.16;break}case"key":u.R.set(.32+K(n*6)*.03,.62,.32),u.L.set(-.3,.12,.14),u.hz=.12,u.roll=m*.03;break;default:u.hz=K(t*.7)*.03,this.items.spoon.visible&&(u.R.set(.35,.06,.15),u.L.set(-.05,.13,.29)),this.items.pan.visible&&(u.L.set(-.36,.3,.26),u.R.set(.36,.24,.3))}let g=this.cur,w=u.rate;u.sit&&(u.hip=.37+f);for(let R of["sit","hip","lean","twist","roll","hx","hy","hz","kneel"])g[R]=zt(g[R],u[R],w,e);if(g.L.lerp(u.L,1-Math.exp(-w*e)),g.R.lerp(u.R,1-Math.exp(-w*e)),this.look){tn.copy(this.look);let R=tn.x-this.pos.x,T=tn.z-this.pos.z,d=Gn(K(Gn(R,T)-this.h),pt(Gn(R,T)-this.h)),S=Gn(1.4-tn.y,Mt(.35,ln(R,T)));g.gx=zt(g.gx,Qe(d,-1.2,1.2),6,e),g.gz=zt(g.gz,Qe(S,this.act==="gaze"||this.act==="aim"?-.95:-.4,.45),6,e)}else g.gx=zt(g.gx,K(t*.43)*.35,2,e),g.gz=zt(g.gz,.05,2,e);let v=bn(pt(l))*(.02+r*.05)*s;this.torso.position.set(0,g.hip-.02+v-s*.015,0),this.torso.rotation.set(g.lean,g.twist,g.roll),this.head.rotation.set(g.hx-g.lean*.7+g.gz*.4,g.hy+g.gx*.5-g.twist-Qe(Gn(K(this.h),pt(this.h)),-1,1)*.32,g.hz-g.roll*.5),Gf(this.arms[0],tn.clone().copy(Bf).setX(-Bf.x),g.L,be(-.75,-.6,-.5)),Gf(this.arms[1],Bf,g.R,be(.75,-.6,-.5)),this.arms.forEach((R,T)=>{let d=this.act==="pour"?.75:0;R.end.rotation.set(-g.lean+(T?d:0)+(this.act==="drink"&&T?-g.hx*-3.2:0),T?-.1:.1,this.act==="chase"||this.act==="shout"||this.act==="sneak"?T?-.25:.35:0)}),this.kick=zt(this.kick,0,7,e),this.items.tube.rotation.x=this.act==="cheer"?-1.15+K(this.at*9)*.12:-this.aimUp-this.kick*.2,this.items.tube.position.z=.12-this.kick*.1,this.legs.forEach((R,T)=>{let d=T?1:-1,S=((this.phase+(T?.5:0))%1+1)%1,H=Ae(.6,.38,r),U,G=0,z=0;if(S<H)U=Ae(o,-o,S/H);else{let V=(S-H)/(1-H);U=Ae(-o,o,ui(V)),G=K(V*ht)*(.09+r*.2+(a?.12:0)),z=K(V*ht)*(.5+r*.7)*(V<.6?1:.2)}U*=s,G*=s,g.kneel>.02&&(U=Ae(U,T?.2:-.3,g.kneel),G=Ae(G,T?0:.03,g.kneel),z=T?z:Ae(z,1.2,g.kneel)),this.act==="dance"&&(G=Mt(0,K(n*5.2+(T?ht:0)))*.12),g.sit>.02&&(U=Ae(U,.4,g.sit),G=Ae(G,0,g.sit));let N=be(d*.115,g.hip-.02+v,0);Gf(R,N,be(d*(.13+(this.act==="dance"?.05:0)),.12+G,U),be(d*(.12+g.sit*.2),g.sit*1.2,1)),R.end.rotation.x=z}),this.torso.position.y+=0,this.skirt&&(this.skirt.rotation.x=zt(this.skirt.rotation.x,-g.lean*.7-s*.12-r*.2+K(l*2)*.06*s,9,e)),this.fall.rotation.x=this.down*1.42,this.fall.position.set(0,this.down*.12,this.down*-.55);let _=zf[this.face]||zf.smile;this.talk=Mt(0,this.talk-e),this.f=this.f.map((R,T)=>zt(R,_[T],9,e)),this.blink-=e,this.blink<0&&(this.blink=Y(2,5));let b=this.blink<.14&&this.face!=="rage"?1:Qe(this.f[2]+K(t*.9)*.02,-.15,1);this.eyes.forEach(({pupil:R,lid:T,low:d},S)=>{let H=this.face==="rage"?K(t*31+S)*.003:0,U=this.face==="dizzy";R.position.set(Qe(g.gx*.045+(S?-.006:.006),-.034,.034)+H+(U?pt(t*9+S*2)*.025:0),Qe(-g.gz*.035,-.028,.028)+(U?K(t*9+S*2)*.025:0),.081-.037*this.f[5]),R.scale.setScalar(this.f[5]),T.rotation.x=Ae(-.75,1.15,b),d.rotation.x=ht+Ae(.9,.35,Mt(0,b))+(this.f[3]>.5?-.22:0),T.visible=b>-.1}),this.brows.forEach((R,T)=>{let d=T?1:-1;R.position.y=.412+this.f[0],R.position.x=d*(.112-Mt(0,this.f[1])*.014),R.rotation.z=d*this.f[1]*.75,R.rotation.y=d*.3}),this.lid=b;let P=this.talk?bn(K(t*13))*.45:0,C=this.face==="rage"?K(t*17)*.08:0;this.open=Qe(Mt(this.f[4]+C,P),0,1.1),this.setMouth(this.f[3],this.open,this.act==="drink"?.55:1)}},Zf=class{constructor(e,t){this.k={};let n=new Ii;n.moveTo(0,-.5),n.bezierCurveTo(-.9,.05,-.5,.65,0,.25),n.bezierCurveTo(.5,.65,.9,.05,0,-.5);let s={chip:new oi(.11,.11,.11),grain:new xn(.028,0),drop:new xn(.024,0).scale(1,1.7,1),dust:new xn(.1,1),feather:new xn(.06,0).scale(.45,1.3,.14),heart:new Gi(n,{depth:.18,bevelEnabled:!1}).scale(.13,.13,.13),star:or(.075,16777215).geometry,fly:new xn(.022,0),snow:new xn(.07,0),leaf:new xn(.06,0).scale(1,.25,.6),spark:new xn(.018,0),marsh:new xn(.05,1),note:il([new xi(.05,8,6).scale(1.2,.85,.6).toNonIndexed(),new oi(.018,.2,.018).translate(.05,.1,0).toNonIndexed(),new oi(.08,.04,.018).rotateZ(-.5).translate(.085,.18,0).toNonIndexed()]),zed:il([[0,.5,.9,0],[0,0,1.15,.86],[0,-.5,.9,0]].map(([r,o,a,l])=>new oi(a,.2,.12).rotateZ(l).translate(r,o,0))).scale(.13,.13,.13)};for(let[r,o,a,l]of t){let h=new As(s[r],new(l?gn:wn)({color:a,transparent:r==="dust",opacity:r==="dust"?.55:1,depthWrite:r!=="dust"}),o);r==="dust"&&cs(h.material),h.frustumCulled=!1,h.count=0,h.castShadow=r==="grain",e.add(h),this.k[r]={m:h,n:o,list:[]}}this.o=new kn}add(e,t,n,s,r,o,a,l,h={}){let f=this.k[e];f.list.length>=f.n&&f.list.shift(),f.list.push({x:t,y:n,z:s,vx:r,vy:o,vz:a,life:l,age:0,g:9,size:1,spin:Y(-5,5),r:Y(0,6),...h})}update(e){for(let{m:t,list:n}of Object.values(this.k)){for(let s=n.length-1;s>=0;s--){let r=n[s];if(r.age+=e,r.age>r.life||r.gone){n.splice(s,1);continue}if(r.vy-=r.g*e,r.drag){let o=Math.exp(-r.drag*e);r.vx*=o,r.vy*=o,r.vz*=o}r.x+=r.vx*e+(r.sway?K(r.age*5+r.r)*r.sway*e:0),r.y+=r.vy*e,r.z+=r.vz*e,r.r+=r.spin*e,r.y<.03&&r.g>0&&(r.y=.03,r.vx*=.3,r.vz*=.3,r.vy=r.vy<-1?-r.vy*.25:0,r.spin=0,r.landed=!0,r.splash&&(r.gone=!0))}t.count=n.length,n.forEach((s,r)=>{let o=cn(1,s.age*7)*cn(1,(s.life-s.age)*4),a=s.size*(s.grow?1+s.age*s.grow:1)*Mt(.01,o);this.o.position.set(s.x,s.y,s.z),this.o.rotation.set(s.flat?0:s.r,s.flat?K(s.r)*.4:s.r*.7,s.flat?K(s.r*.7)*.25:0),this.o.scale.setScalar(a),this.o.updateMatrix(),t.setMatrixAt(r,this.o.matrix)}),t.instanceMatrix.needsUpdate=!0}}},$p={alt:-14,top:330274,mid:923712,low:1978984,sun:10336501,power:1.05,sky:5599416,earth:2634586,fill:.95,fog:1582671,front:.85},jp=[{alt:38,top:4169702,mid:10214648,low:15661294,sun:16773846,power:3.3,sky:13626111,earth:15912858,fill:1.6,fog:13626101,front:.95},{alt:62,top:2064344,mid:7128310,low:14086911,sun:16777215,power:3.6,sky:12904191,earth:15388832,fill:1.6,fog:12904698,front:.9}],Jf={am:[$p,{alt:-9,top:1189978,mid:3107482,low:8368312,sun:10141928,power:.6,sky:8037580,earth:4479084,fill:1.15,fog:4484240,front:.95},{alt:-3.5,top:3824796,mid:15769780,low:7375036,sun:16762048,power:.7,sky:12891356,earth:9206936,fill:1.4,fog:11052232,front:1},{alt:2,top:6065872,mid:16762032,low:12101844,sun:16757896,power:2.5,sky:15256792,earth:14198920,fill:1.4,fog:14467276,front:.85},{alt:12,top:5943526,mid:12577006,low:16774364,sun:16771520,power:3,sky:14217460,earth:14996640,fill:1.55,fog:14479596,front:.85},...jp],pm:[{...$p,alt:-17},{alt:-13,top:594752,mid:1321584,low:2770576,sun:9480436,power:.9,sky:4481224,earth:2108514,fill:1,fog:1847412,front:.88},{alt:-10,top:1056874,mid:2312364,low:5273812,sun:9348344,power:.75,sky:4219108,earth:2635400,fill:1.12,fog:2771104,front:.9},{alt:-7,top:2434684,mid:5588660,low:10513092,sun:11049720,power:.65,sky:7100644,earth:4469914,fill:1.22,fog:5589156,front:.95},{alt:-4.5,top:3484030,mid:9191580,low:15492228,sun:15243968,power:.6,sky:11032792,earth:7616652,fill:1.32,fog:8670872,front:1.02},{alt:-2,top:4145296,mid:12082312,low:16745030,sun:16751226,power:.8,sky:14190768,earth:10769512,fill:1.4,fog:12087434,front:1.1},{alt:0,top:3955364,mid:14715516,low:16749112,sun:16744512,power:2.2,sky:13674680,earth:12615772,fill:1.45,fog:14719604,front:1.15},{alt:7,top:4885196,mid:15255452,low:16761962,sun:16758882,power:3,sky:14865612,earth:15247464,fill:1.45,fog:15517846,front:1.15},{alt:18,top:4889310,mid:11853036,low:16770736,sun:16768934,power:3.3,sky:14215410,earth:15779976,fill:1.55,fog:14542556,front:1.1},...jp]};for(let i of new Set([...Jf.am,...Jf.pm]))for(let e of["top","mid","low","sun","sky","earth","fog"])i[e]=new at(i[e]);var R2={hungry:[new at(16761994),.14],evil:[new at(13123676),.26]},ll={alt:45,track:.35,south:!0,moon:.4,cloud:.2,rain:0,snow:0,fog:0,storm:!1,wind:.2};function C2(i){let e=new ni(4,4,{type:vi,samples:4,depthTexture:new Hi(4,4)}),t={map:{value:e.texture},depth:{value:e.depthTexture},res:{value:new Se},sunP:{value:new Se(.7,.6)},k:{value:0},wide:{value:1.8},haze:{value:0},gold:{value:new at(16756810)}},n=new It(new Pi(2,2),new yi({uniforms:t,depthTest:!1,depthWrite:!1,vertexShader:"void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`uniform sampler2D map, depth; uniform vec2 res, sunP; uniform float k, wide, haze; uniform vec3 gold;
float dist(vec2 p){ float z = texture2D(depth, p / res).r * 2.0 - 1.0; return 90.0 / (90.5 - z * 89.5); }
void main(){ vec2 p = gl_FragCoord.xy; vec4 c = texture2D(map, p / res); float d = dist(p); vec2 to = sunP * res - p; float far = length(to / res.y); vec2 dir = normalize(to);
  dir = normalize(dir + vec2(-0.25, 0.75)); float rim = 0.0; // light comes from behind and above, a little from the sun's side
  if (d < 60.0) for (int i = 1; i <= 6; i++) { float s = float(i) / 6.0; for (int j = -1; j <= 1; j++) { float a = float(j) * 0.7; vec2 q = mat2(cos(a), sin(a), -sin(a), cos(a)) * dir * wide * s; float gap = dist(p + q) - d; rim += step(0.42 + d * 0.012, gap) * (1.0 - s * 0.75) * (j == 0 ? 1.0 : 0.6); } }
  rim = clamp(rim / 3.2, 0.0, 1.0) * mix(1.0, 0.45, smoothstep(0.25, 1.3, far)) * smoothstep(60.0, 20.0, d);
  c.rgb = mix(c.rgb, gold * (1.5 + 0.8 * rim), rim * k); c.rgb += gold * haze * exp(-far * far * 9.0) * (d < 60.0 ? 0.55 : 0.12);
  gl_FragColor = vec4(c.rgb, 1.0);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));n.frustumCulled=!1;let s=new Ro,r=new Ir;return s.add(n),{u:t,dispose(){e.depthTexture.dispose(),e.dispose(),n.geometry.dispose(),n.material.dispose()},size(o,a){e.setSize(o,a),t.res.value.set(o,a)},render(o,a){i.setRenderTarget(e),i.render(o,a),i.setRenderTarget(null),i.render(s,r)}}}async function rw(i,e){let t=document.createElement("canvas"),n=null,s=new Ph({canvas:t,antialias:!0,alpha:!!e.debug,powerPreference:"default",preserveDrawingBuffer:!!e.debug});s.outputColorSpace=zn,s.toneMapping=Wa,s.toneMappingExposure=.98,s.shadowMap.enabled=!0,s.shadowMap.type=Lr;let r=new Ro,o=new Wn(27,1.6,.5,90);r.fog=new Ea(13626101,13,46);let a=()=>({value:new at}),l={top:a(),mid:a(),low:a(),sunC:a(),sunAt:{value:be(.1,.05,-1)},moonAt:{value:be(0,.05,-1)},day:{value:1},night:{value:0},clear:{value:1},phase:{value:.5},south:{value:1},time:{value:0},flash:{value:0},moonlight:{value:0},dusk:{value:0},pulse:{value:1}},h=new It(new xi(70,32,20),new yi({side:Hn,depthWrite:!1,fog:!1,uniforms:l,vertexShader:"varying vec3 d; void main(){ d = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`varying vec3 d; uniform vec3 top, mid, low, sunC, sunAt, moonAt; uniform float day, night, clear, phase, south, time, flash, moonlight, pulse, dusk;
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
}`}));r.add(h);let f=new Ha,u=new Fo,p=new er(16756832,0,7,1.6);u.castShadow=!0,u.shadow.mapSize.set(2048,2048),u.shadow.radius=3,u.shadow.bias=-4e-4,u.shadow.normalBias=.022,Object.assign(u.shadow.camera,{left:-9,right:9,top:7,bottom:-6,near:1,far:34});let m=new Fo(16770764,.95);m.position.set(.6,2.4,9),r.add(m);let g=new er(16757854,0,6.5,1.5);L(g,-2.1,1.35,-2.2);let w=new It(new xn(.1,1),new gn({color:16767370})),v=hn(L(et(L(yn(.16,.13,6,4866120),0,.17,0),L(Pe(.15,.04,.15,4866120),0,-.12,0)),-2.1,1.1,-2.55));L(w,-2.1,1.1,-2.55);let _=new It(new Pi(.4,.4),cs(new gn({color:16765040,opacity:0})));{let c=be(0,2.45,1.405).applyAxisAngle(be(0,1,0),.5);L(_,-4.7+c.x,c.y,-4.3+c.z,0,.5)}let b=(()=>{let c=Object.assign(document.createElement("canvas"),{width:64,height:64}),y=c.getContext("2d"),D=y.createRadialGradient(32,32,1,32,32,32);return D.addColorStop(0,"rgba(255,255,255,0.75)"),D.addColorStop(.35,"rgba(255,255,255,0.28)"),D.addColorStop(1,"rgba(255,255,255,0)"),y.fillStyle=D,y.fillRect(0,0,64,64),new Js(c)})(),P=(c,y,D,F,B,k=16755018)=>{let ne=L(new It(new Pi(F,F),cs(new gn({map:b,color:k,opacity:0,fog:!1,toneMapped:!1}))),c,y,D);return ne.userData.k=B,ne.renderOrder=3,r.add(ne),ne},C=[P(_.position.x+.05,_.position.y,_.position.z+.1,1.7,.8),P(-2.1,1.12,-2.45,1.2,.8)],R=P(In.x,.4,In.z+.05,2.4,.6,16747061),T=new er(16766632,0,3.4,1.1);r.add(g,w,v,_,T),L(p,-3.9,1.6,-2.2),r.add(f,u,p);let d=M2();r.add(d.root);let S=new Zf(r,[["grain",150,16764741],["drop",60,9427448],["dust",40,15982520],["feather",60,16777215],["heart",24,16731501,!0],["star",30,16767053,!0],["fly",40,15269770,!0],["snow",60,16777215],["leaf",40,8176218],["zed",14,16777215,!0],["spark",50,16752700,!0],["marsh",8,16773596],["chip",60,13226726,!0],["note",12,16769162,!0]]),H=Xi("egg",0,0,0),U=Bp();U.children.slice(0,2).forEach(c=>H.add(c)),U.add(H),hn(U,{ink:.02}),U.scale.setScalar(.52),L(U,2.75,0,1.2),r.add(U);let G=et();for(let c=0;c<4;c++){let y=kp();y.children.slice(-3).forEach((F,B)=>{(B===0||c)&&F.removeFromParent()}),y.position.set(0,0,0);let D=et(L(y,0,0,.62));y.scale.x=.94,D.rotation.y=c*ht/2,G.add(D)}G.add(L(Pe(2.7,.12,2.7,11039039),0,2.74,0),L(qe(new Bn(.2,.05,6,12),fe.gold,{jitter:0}),0,2.95,0)),hn(G,{ink:.02}),G.scale.set(.52,.5,.52),G.visible=!1,r.add(G);let z=(c,y,D,F)=>{let B=new As(c,cs(new gn({color:y,opacity:F})),D);return B.frustumCulled=!1,B.count=0,r.add(B),{m:B,n:D,p:Array.from({length:D},()=>({x:Y(-8,8),y:Y(0,7),z:Y(-6,4.5),k:Y(.75,1.25)}))}},N=z(new oi(.013,.42,.013),13624567,460,.7),V=z(new xn(.035,0),16777215,300,.95),q=[[-1.7,1.35,.55],[1.5,1.55,.42],[.1,-.75,.5],[-3.2,.3,.36]].map(([c,y,D],F)=>{let B=new Lo(1,9).rotateX(-ht/2),k=B.attributes.position;for(let ae=1;ae<k.count;ae++){let Ne=ae===k.count-1?1:.75+Ct(ae,F,1)*.4;k.setX(ae,k.getX(ae)*Ne),k.setZ(ae,k.getZ(ae)*Ne*.55)}k.setXYZ(k.count-1,k.getX(1),0,k.getZ(1));let ne=new It(B,cs(new wn({color:8828120,roughness:.15,opacity:.6})));return ne.receiveShadow=!0,ne.userData.s=D,ne.visible=!1,r.add(L(ne,c,.012,y)),ne}),$=0,X=0,ee=4,j=new kn,Q={...ll};function we({m:c,n:y,p:D},F,B,k,ne,ae){if(c.count=Math.round(y*F),!!c.count){for(let Ne=0;Ne<c.count;Ne++){let xe=D[Ne];xe.y-=B*xe.k*ne,xe.x+=k*ne*xe.k+(ae?0:K(oe*1.3+Ne)*.3*ne),xe.y<0&&(ae&&Ne%9===0&&xe.z>-2&&S.add("drop",xe.x,.04,xe.z,Y(-.4,.4),Y(.5,1),Y(-.2,.2),.3,{size:.6}),xe.y+=7,xe.x=Y(-8,8),xe.z=Y(-6,4.5)),j.position.set(xe.x,xe.y,xe.z),j.rotation.z=ae?k/B:0,j.updateMatrix(),c.setMatrixAt(Ne,j.matrix)}c.instanceMatrix.needsUpdate=!0}}function ke(c){let y=ue.sky||ll,D=Bs?1-Math.exp(-.9*c):1;for(let F of["cloud","rain","snow","fog","wind"])Q[F]=Ae(Q[F],y[F],D);we(N,Q.rain<.03?0:.2+Q.rain*.8,9,-1-Q.wind*4,c,!0),we(V,Q.snow<.03?0:.3+Q.snow*.7,.9,-.2-Q.wind,c,!1),$=Ae($,Q.rain>.1?1:0,Bs?1-Math.exp(-.25*c):1),q.forEach(F=>{F.visible=$>.05,F.scale.setScalar(F.userData.s*(.5+$*.5)),F.material.opacity=.6*$}),X=Mt(0,X-c*3.2),y.storm&&(ee-=c)<0&&(ee=X>0||vt()<.7?Y(5,14):.22,X<.05&&me("thunder",.8),X=1)}let ue={hour:12,awake:[],sky:null,hat:"",outfit:"",form:-1,stage:0,caught:!1,chase:0,loot:!1,still:!1},E=null,x=null,oe=0,lt=null,Ce=0,st=0,Bt=0,ft=0,St=0,bt=0,pe=0,Le=0,Ee=0,Ze=0,Ue=(c,y)=>({}),Ve=[new lr(qf(16775920,15852752,.47),Ue("hen",.95)),new lr(S2(),Ue("roo",1.05)),new lr(qf(16775920,15852752,.44),Ue("hen",.95)),new lr(qp(),Ue("chk",.5)),new lr(qp(),Ue("chk",.5))];Ve.forEach((c,y)=>{c.pos.set([-2.6,1.7,.5,2.2,2][y],0,[1.1,-.6,-.9,-.2,.1][y]),c.h=Y(-1,1),c.home=c.pos.clone(),r.add(c.root)});let $e=()=>[E,...Ve],nt=be(.45,0,.45),gt=be(1.6,0,.05),Pt=hn(zp(),{ink:.02});Pt.scale.setScalar(.57),Pt.position.copy(gt),Pt.visible=!1,r.add(Pt);let J=()=>Pt.visible&&!ue.caught;function vn(c){let y=E,D=b2.includes(ue.outfit)&&(ue.outfit!=="diamond"||c>=Ds.indexOf("big"))?ue.outfit:"",F=Ds[c]==="big"&&ue.hat&&!D?ue.hat:Ds[c]||Ds[0];E=new lr(E2(c,ue.hat,D),{hop:!1,...Ue(F,0)}),E.chad=!0,Pt.visible=Ds[c]==="puff",E.flies=c>=Ds.indexOf("flyer"),y?(E.pos.copy(y.pos),E.h=y.h,y.root.removeFromParent(),At(y.pos,12,"star")):(E.pos.set(.75,0,.55),E.h=-.1),y&&y.asleep&&(E.asleep=!0,E.sl=1),E.seated&&(E.pos.copy(nt),E.h=.25),r.add(E.root)}function Nt(c){let y=x;x=new Yf(c),x.home=!!(y&&y.home),M&&y&&(M.hit=M.alert),y?(x.pos.copy(y.pos),x.h=y.h,y.root.removeFromParent(),x.home||At(be(y.pos.x,.8,y.pos.z),22,"dust",1.8)):x.pos.set(-4.4,0,.1),r.add(x.root)}let At=(c,y,D="dust",F=1)=>{for(let B=0;B<y;B++){let k=Y(0,6.3),ne=Y(.4,1.3);S.add(D,c.x+K(k)*.15,(c.y||0)+Y(.1,.4),c.z+pt(k)*.15,K(k)*ne,Y(.4,1.5),pt(k)*ne,Y(.5,.9),{g:D==="dust"?-.2:4,drag:2.5,size:F,grow:D==="dust"?1.6:0})}},Ie=(c,y)=>S.add("heart",c.x+Y(-.3,.3),y,c.z+.25,Y(-.12,.12),Y(.45,.7),0,1.7,{g:0,flat:!0,size:Y(.7,1.15),sway:.25}),Vt=(c,y)=>{for(let D=0;D<y;D++)S.add("feather",c.pos.x+Y(-.15,.15),Y(.3,.7),c.pos.z,Y(-.8,.8),Y(.8,1.9),Y(-.5,.5),Y(1.4,2.4),{g:2.2,drag:2.2,sway:.6})},me=(c,y)=>{e.sound&&e.sound(c,y)},Be=(...c)=>{let y=oe+9;return()=>oe>y||c.every(D=>!D.busy)},O=(c,y,D)=>{c.faceH=Gn(y-c.pos.x,D-c.pos.z)},A=(c,y=0)=>{c.faceH=y};function*ie(){x.hold(),x.do("idle",x.stage===1?"smile":x.stage===2?"bored":"sneak"),yield Y(.6,1.4)}function*ve(c,y){let D=E.pos.clone();E.goal=null,E.tub="hop",E.jump(3.5,!0);for(let F=0;F<1;F+=Ge/.72)E.pos.lerpVectors(D,c,ui(F)),y&&F>.55&&(E.tub="in"),yield 0;E.pos.copy(c),E.tub=y?"in":!1}function*de(){x.go(-.7,.4,.7),E.go(gt.x-.68,gt.z+.4,.7),yield Be(E),O(E,gt.x,gt.z),yield .5,yield*ve(gt,!0),A(E,-.15),At(be(gt.x,.6,gt.z),5,"star"),E.wob=1,yield 1,O(x,gt.x,gt.z),x.look=be(gt.x,.7,gt.z),x.stage===1&&x.do("wave","smile"),E.doze=1,yield 4.5,yield 1.5,E.doze=0,E.startled=1,E.jump(1.7),yield .9,E.startled=0,E.joy=1,yield 1.1,E.joy=0,x.look=null,yield*ve(be(gt.x-.8,0,.75),!1)}let Fe=function*(c){x.hold(),x.do("idle","smile"),x.go(si.x+.05,si.z+.36,.8),yield Be(x),x.goal=null,x.faceH=c,x.look=null,x.do("roast");let y=x.pos.clone();for(let D=0;D<1;D+=Ge/.45)x.pos.x=Ae(y.x,si.x,D),x.pos.z=Ae(y.z,si.z,D),x.seat=!0,yield 0},He=function*(){x.hold(),x.do("idle","smile");let c=x.pos.clone();for(let y=0;y<1;y+=Ge/.4)x.pos.z=Ae(c.z,si.z+.36,y),yield 0;x.seat=!1},ce=()=>{E.seated||E.go(-1.25,1.05,.7),Ve.forEach((c,y)=>{c.eat=null,c.think=oe+14,!c.busy&&y!==1&&c.go([-1.55,0,-.95,-1.65,-1.05][y],[.35,0,.6,1.35,1.45][y],.6)})};function*he(){yield*Fe(.3),x.hold("guitar"),x.do("strum","smile"),ce(),yield .8;for(let c=0;c<3;c++){me("strum",.8),c===1&&(x.face="love",E.joy=1,E.seated||A(E,0));for(let y=0;y<8;y++){let D=x.world(.1,.5,.4);if(S.add("note",D.x+Y(-.1,.4),D.y,D.z,Y(.05,.3),Y(.3,.5),0,2.2,{g:0,sway:.4,flat:!0,size:Y(.8,1.2)}),c){let F=Cn(Ve);vt()<.4&&!F.busy&&!F.away&&F.jump(1.3)}yield .6}}E.joy=0,x.face="laugh",yield .8,yield*He()}function*Oe(c=!0){let y=new at(16777215),D=new at(14259786);yield*Fe(Gn(In.x-si.x,In.z-si.z)-.05),x.marsh.visible=!0,x.marsh.material.color.copy(y),x.hold("stick"),x.do("roast",c?"care":"drool"),ce(),x.look=be(In.x,.6,In.z);for(let B=0;B<1;B+=Ge/6)x.marsh.material.color.lerpColors(y,D,B),x.items.stick.rotation.z+=Ge*1.2,vt()<Ge*3&&qh(1),yield 0;if(x.hold(),x.look=null,x.faceH=.35,x.do("munch","laugh"),x.talk=1.8,yield 2.2,!c){x.do("munch","drool"),x.talk=2,yield 2.4,yield*He();return}for(let B=0;B<2;B++){let k=B?Ve.find(Et=>!Et.away&&!Et.asleep):E;if(!k)break;let ne=k.pos.x+(k.seated?-.3:-.28),ae=k.pos.z+.3;O(x,k.pos.x,k.pos.z),x.look=be(k.pos.x,.4,k.pos.z),x.do("toss","smile"),yield .6;let Ne=x.world(.3,.5,.48),xe=.75,_e={landed:!1};S.add("marsh",Ne.x,Ne.y,Ne.z,(ne-Ne.x)/xe,(4.5*xe*xe-Ne.y)/xe,(ae-Ne.z)/xe,5,_e);let ot=S.k.marsh.list.at(-1);yield xe,me("plop",.2),B?Ve.forEach(Et=>{Et.eat={x:ne+Y(-.2,.2),z:ae+Y(-.1,.2),until:oe+2.6}}):k.eat={x:ne,z:ae,until:oe+1.9},x.do("roast","laugh"),yield 1.7,ot.gone=!0,At(be(ne,.05,ae),4,"star",.7),B||(E.joy=1,E.jump(1.9),jr(E),Ie(E.pos,E.height+.2)),yield 1.3,E.joy=0}x.look=null,x.faceH=.35,x.do("munch","love"),x.talk=1.2,yield 1.8,yield*He()}let je={nap:de,guitar:he,roast:Oe,*feed(){let c=Qe(E.pos.x-1.25,-1.7,.6);x.hold("bowl"),x.do("bowl","smile"),x.go(c,.35,.85),E.go(c+1.25,.85,.5),yield Be(x,E),x.faceH=.6,x.look=be(c+1.1,0,.9),yield .35,x.do("scatter","laugh"),me("cluck",.7);for(let y=0;y<4;y++){yield .62;let D=x.world(.45,.2,.42);for(let F=0;F<16;F++)S.add("grain",D.x,D.y,D.z,Y(.25,1.25),Y(.2,1.1),Y(-.1,.75),Y(9,14),{size:Y(.8,1.4),feed:!0});y===0&&[E,...Ve].forEach((F,B)=>{F.eat={x:c+Y(.75,1.6),z:Y(.55,1.35),until:oe+8.5-B*.3},E.seated&&B&&(F.eat={x:B%2?Y(-.45,-.15):Y(1.1,1.5),z:Y(.6,1.4),until:F.eat.until})}),yield .63}x.do("bowl","care"),yield 3,Bt=.25,yield 2.2,Bt=0},*water(){if(d.pieces.some(c=>(c.kind==="can"||c.kind==="trough")&&(c.gone||c.held))){yield*this.amble();return}x.hold(),x.do("idle","smile"),x.go(-2.35,-1.05,.95),yield Be(x),O(x,-2.9,-1.35),x.do("stoop","smile"),me("plop",.4),yield .8,x.hold("can"),x.do("idle","smile"),x.go(.45,-1,.85),yield Be(x),x.faceH=1.75,x.look=be(1.45,.2,-1.35),x.do("pour","care"),Ve.slice(0,3).forEach((c,y)=>{c.eat={x:1.05+y*.4,z:-.85,until:oe+7}});for(let c=0;c<34;c++){let y=x.world(.22,.3,.86);S.add("drop",y.x+Y(-.03,.03),y.y,y.z,K(x.h)*.3,0,pt(x.h)*.3,1.2,{splash:!0}),yield .07}x.do("idle","smile"),yield 1.2},*worm(){x.hold("worm"),x.do("idle","smile"),E.go(.7,.8,.6),x.go(-.2,.38,.85),yield Be(x,E),O(x,E.pos.x,E.pos.z),O(E,x.pos.x,x.pos.z),x.look=be(E.pos.x,.5,E.pos.z),x.do("offer","wow"),yield 1.3,E.jump(2.4),yield .28,x.hold(),x.face="laugh",E.joy=1,At(be(E.pos.x,.5,E.pos.z),6,"star"),yield 1.7,E.joy=0},*cuddle(c=E){x.hold(),x.do("idle","wow"),x.look=null,c.eat=null,c.want=0,c.seated||c.go(Qe(c.pos.x,-1.2,1),Qe(c.pos.z,.3,.9),.6),yield .15,x.go((c.goal?c.goal.x:c.pos.x)-.6,(c.goal?c.goal.z:c.pos.z)-.02,1),yield Be(x,c),O(x,c.pos.x,c.pos.z),x.do("lift","care"),c.jump(1.4),yield .35,fn=c,c.held=!0,c.lift=0,yield .6,x.faceH=.12,x.do("cuddle","love"),Bt=1,c.joy=1,me(c.chad?"coo":Ve.indexOf(c)>2?"peep":"coo",.8),yield .7;for(let y=0;y<12;y++)Ie(x.pos,1.75),y===4&&(x.face="laugh"),y===6&&(x.face="love"),yield .6;if(c.seated){O(x,nt.x,nt.z),x.do("lift","smile"),Bt=0,yield .3,c.lower=!0,yield .6,Us(),c.joy=0,c.wob=1,x.do("wave","laugh"),yield 1.6;return}x.do("lift","smile"),x.at=0,Bt=0,yield .5,Us(),c.pos.set(x.pos.x+.3,0,x.pos.z+.42),c.y=.45,c.h=.6,c.joy=0,x.do("wave","laugh"),c.go(c.pos.x+.9,.7,.9),c.think=oe+3,yield 1.6},*stand(){x.hold(),x.do("idle","smile"),us=!0;for(let c=0,y=2+Vf(vt()*3);c<y;c++)x.faceH=Y(-.5,.7),x.look=Cn([null,null,E.root.position,(Ve.find(D=>!D.away)||E).root.position,be(Y(-3,4),3.4,-4)]),vt()<.12&&(x.do("yawn","yawn"),yield 2.4,x.do("idle","smile")),yield Y(3.5,6.5);us=!1},*amble(){x.hold(),x.do("idle","smile"),us=!0,x.go(Y(-1.7,.4),Y(-.7,.5),.55),yield Be(x),x.faceH=Y(-.3,.6),yield Y(2,4),us=!1},*lap(){if(E.seated){x.hold(),x.go(-.55,.6,.8),yield Be(x),O(x,nt.x,nt.z),x.look=be(nt.x,.4,nt.z);for(let c=0;c<4;c++)x.do("wave",c%2?"smile":"laugh"),E.wob=1,E.joy=1,yield .9;E.joy=0;return}x.hold(),x.do("wave","laugh"),x.look=E.root.position,yield*le(1.9),x.do("idle","smile")},*parade(){if(E.seated){yield*this.lap();return}x.hold(),x.go(.05,-.1,.8),x.do("idle","smile"),yield Be(x),x.faceH=.1,x.look=E.root.position,x.do("wave","laugh"),yield*Me(.85),x.do("idle","smile")},*fly(){if(!E.flies){yield*this.parade();return}x.hold(),x.go(.05,.1,.8),yield Be(x),x.faceH=.1,x.look=E.root.position,x.do("wave","wow"),yield*Te(1.7),x.do("wave","laugh"),E.joy=1,yield 1.2,E.joy=0},*stroll(){x.hold(),x.do("idle","smile"),x.go(Y(-2.4,-.6),Y(-.6,.6),.7),E.go(Y(-.6,1.9),Y(.2,1.1),.55),yield Be(x,E),x.faceH=.3,x.do("wave","smile"),E.want=1,yield .4,E.want=0,yield .3,E.want=1,yield .4,E.want=0,yield 1}},W=(c,y=1)=>[.05+K(c)*2.25*y,.15+pt(c)*.95*y];function*le(c){let y=Gn((E.pos.x-.05)/2.25,(E.pos.z-.15)/.95),D=y+ht*2;for(;y<D;)y+=.45,E.go(...W(y),c),yield()=>!E.goal||ln(E.goal.x-E.pos.x,E.goal.z-E.pos.z)<.4}function*Me(c){let y=Gn((E.pos.x-.05)/2.25,(E.pos.z-.15)/.95),D=y+ht*2+.3,F=B=>W(y-.36-B*.3);for(De=Ve.filter(B=>!B.away),De.forEach(B=>{B.eat=null,B.want=0});y<D;){let B=ln(E.pos.x-W(y)[0],E.pos.z-W(y)[1]);B<.5&&(y+=c*Ge/ln(pt(y)*2.25,K(y)*.95)),E.go(...W(y+.12),c*(B>.3?1.35:1)),De.forEach((k,ne)=>{let[ae,Ne]=F(ne),xe=ln(ae-k.pos.x,Ne-k.pos.z);xe>.12&&k.go(ae,Ne,Qe(xe*2.2,.5,1.5))}),yield 0}De=null,E.goal=null}function*Te(c){A(E,1.2),E.want=1,yield .3,E.want=0,E.jump(2.6),Vt(E,5),me("squawk",.4),yield .2,E.sail=.85,yield*le(c),E.sail=.12,yield .7,E.sail=0,At(E.pos,6)}let De=null,We={*roast(){yield*Oe(!1)},nap:de,*rumble(){x.hold("spoon"),x.do("rub","hungry"),x.look=null,x.faceH=.35,yield .8;for(let c=0;c<6;c++)x.shiver=.25,yield .35;yield 1.2},*book(){x.hold("book"),x.do("idle","bored"),x.go(E.pos.x>.4?-.75:-1.5,.35,.6),yield Be(x),x.faceH=.55,x.look=E.root.position,x.do("read","sly"),yield 4.5,O(E,x.pos.x,x.pos.z),E.startled=1,yield .4,x.do("hide","smile"),x.look=be(2,3,2),yield 1.8,E.startled=0,E.go(Qe(E.pos.x+.9,-1,2),E.pos.z,.8),x.do("read","sly"),yield 1.8},*drink(){x.hold("cup"),x.faceH=.4,x.look=null,x.do("drink","sip"),yield 3.4,x.do("idle","bored"),yield 1.6},*stare(){x.hold("spoon"),x.do("stir","bored");let c=E.pos.x;x.go(Qe(c-.95,-2.4,1),.45,.5),yield Be(x),O(x,E.pos.x,E.pos.z),x.look=E.root.position,x.do("stir","drool"),Bt=.6,yield .8,yield 1.6,O(E,x.pos.x,x.pos.z),E.startled=1,yield .6,x.face="sly",E.go(Qe(c+1,0,2.1),.7,1.4),yield 1.6,E.startled=0,Bt=0,x.look=null},*stroll(){x.hold("spoon"),x.do("idle","bored"),x.go(Y(-2.4,0),Y(-.6,.6),.5),E.go(Y(-.4,1.9),Y(.2,1.1),.55),yield Be(x,E),x.faceH=.2,yield 1},*lap(){if(E.seated){yield*this.stare();return}x.look=E.root.position,x.hold("spoon"),x.do("stir","sly"),yield*E.flies&&vt()<.5?Te(1.6):le(1.7)},*parade(){if(E.seated){yield*this.stare();return}x.hold("spoon"),x.go(.05,-.1,.6),x.do("idle","bored"),yield Be(x),x.faceH=.1,x.look=E.root.position,x.do("rub","drool"),yield*Me(.85)}},xt={*chase(){if(E.seated){yield*this.siege();return}x.hold("pan","knife"),x.do("sneak","sneak"),x.look=E.root.position;let c=E.pos.x>0?-1:1;x.go(Qe(E.pos.x+c*1.35,-2.6,2.4),E.pos.z-.1,.42+ue.chase*.25),yield Be(x),O(x,E.pos.x,E.pos.z),E.startled=1,O(E,x.pos.x,x.pos.z),E.jump(2),yield .3,x.do("shout","rage"),bt=.4,Vt(E,6),me("squawk",.7),Ve.forEach(Ne=>Ne.jump(1.8)),yield .75;let y=c<0?1:-1,D=2.15,F=Ae(1.15,.42,ue.chase),B=2.2+ue.chase,k=Gn((E.pos.x-.05)/2.25,(E.pos.z-.15)/.95),ne=k,ae=vt()<.5?ne+y*ht*2*B*Y(.55,.9):null;for(x.do("chase","rage"),ge=!0;bn(k-ne)<ht*2*B;){yield 0;let Ne=ln(E.pos.x-x.pos.x,E.pos.z-x.pos.z),xe=D*Qe(1.5-(Ne-F)*.3,.8,1.35);k+=y*xe*Ge/ln(pt(k)*2.25,K(k)*.95);let _e=k+y*.35;E.go(...W(_e),xe*1.15);let ot=k-y*(F/1.55);if(x.go(...W(ot,.98),Qe(D*(.85+(Ne-F)*.6),1.2,3)),vt()<Ge*5&&Vt(E,1),vt()<Ge*9&&At(be(x.pos.x,0,x.pos.z),1),vt()<Ge*6&&At(be(E.pos.x,0,E.pos.z),1,"dust",.7),E.flies&&(E.sail=K((k-ne)*1.1)*y>.25?.62:0),ae&&y*(k-ae)>0){yield*rt(y);break}}ge=!1,E.startled=0,E.sail=0,x.goal=null,E.go(E.pos.x>0?1.7:-1.2,.8,1.6),x.do("idle","rage"),yield 1.2,x.do("shout","rage"),yield 1,x.do("idle","sneak"),yield 1.6},*siege(){x.hold("pan","knife"),x.do("sneak","sneak"),x.look=be(nt.x,.4,nt.z),x.go(-.75,.5,.45+ue.chase*.25),yield Be(x),O(x,nt.x,nt.z),x.do("shout","rage"),bt=.3,E.startled=1,E.wob=1,Vt(E,4),me("squawk",.6),Ve.forEach(D=>D.jump(1.8)),yield 1,ge=!0,x.do("sneak","sneak");let c=Gn(x.pos.x-nt.x,x.pos.z-nt.z),y=Ae(1.25,.9,ue.chase);for(let D=0;D<14;D++)c-=.5,x.go(nt.x+K(c)*y,nt.z+pt(c)*y*.9,.95),D%5===2&&(E.wob=.7,Vt(E,1)),yield()=>!x.goal||ln(x.goal.x-x.pos.x,x.goal.z-x.pos.z)<.25;yield Be(x),ge=!1,O(x,nt.x,nt.z),x.do("idle","bored"),yield 1.6,x.do("shout","rage"),yield 1,x.go(-1.6,.2,.8),x.do("idle","sneak"),yield Be(x),E.startled=0,E.wob=.6,yield 1.8},*sulk(){x.hold("pan","knife"),x.do("sneak","evilgrin"),x.go(2.2,-.8,.6),yield Be(x),x.faceH=.1,x.look=E.root.position,yield 2.2,yield 1.2}},ge=!1,Ge=0;function*rt(c){x.goal=null,x.do("down","wow");for(let y=0;y<1;y+=Ge/.32)x.down=ui(y),x.pos.x+=K(x.h)*Ge*1.6,yield 0;x.down=1,At(be(x.pos.x+K(x.h)*.8,0,x.pos.z+pt(x.h)*.8),16,"dust",1.6),bt=.35,x.face="dizzy",ge=!1,E.sail=0,E.go(...W(Gn(E.pos.x/2.25,E.pos.z/.95)+c*1.2),1.8);for(let y=0;y<12;y++){let D=y*1.1;S.add("star",x.pos.x+K(x.h)*1.25+K(D)*.3,.75,x.pos.z+pt(x.h)*1.25+pt(D)*.3,0,.12,0,.8,{g:0,spin:4,flat:!0}),y===5&&(E.startled=0,O(E,x.pos.x,x.pos.z),E.joy=1),yield .2}E.joy=0;for(let y=1;y>0;y-=Ge/.6)x.down=ui(y),yield 0;x.down=0}let Xe={*dance(){x.hold("key"),x.go(-.95,.75,1),x.do("idle","evilgrin"),yield Be(x),x.faceH=.25,x.do("dance","evilgrin"),yield 3.6},*key(){x.hold("key"),x.go(-.7,.8,.8),x.do("idle","evilgrin"),yield Be(x),x.faceH=.35,x.look=be(.45,.6,.5),x.do("key","evilgrin"),yield 3},*prowl(){x.hold("key"),x.look=be(.45,.6,.45),x.do("sneak","evilgrin"),x.go(-.6,-.5,.7),yield Be(x),x.go(1.5,-.5,.7),yield Be(x),x.go(1.65,.7,.7),yield Be(x),x.faceH=-.4,yield 1.4,x.go(-.8,1.45,.8),yield Be(x)}};function*Lt(){E.held=!1,x.hold("pan","knife"),x.do("chase","rage"),E.go(.45,.45,2),x.go(-.85,.6,2),yield E.seated?.9:Be(E),A(E,.2),G.visible=!0,G.position.set(.45,0,.45);let c=0;for(St=5;St>0;)c+=14*Ge,St=Mt(0,St-c*Ge),yield 0;At(be(.45,0,.45),26,"dust",1.8),bt=.45,me("clang",.8),Vt(E,10),E.squash=1,rn=!0,yield .8}function*Mn(){let c=0;for(rn=!1,At(be(.45,.5,.45),18,"star"),E.joy=1;St<7;)c+=9*Ge,St+=c*Ge,yield 0;G.visible=!1,E.jump(2.6),Ie(E.pos,1),yield .8,E.joy=0}let rn=!1,ul={1:[je,["stand","amble","stand","parade","amble","fly"]],2:[We,["rumble","book","stare","drink","stroll","parade","book","lap"]],3:[xt,["chase","chase","sulk"]],4:[Xe,["dance","key","prowl"]]};function*$o(){let c="";ue.caught&&!rn&&(yield*Lt()),!ue.caught&&rn&&(yield*Mn()),!Jn&&!ue.caught&&x.stage!==3&&(x.do("idle",x.stage===1?"smile":"bored"),x.go(-1.2,.35,1),yield Be(x));let y=!0;for(;;){if(Jn){let k=Jn;Jn=null,Si=k.name,yield*je[k.name](k.b),Si="",x.look=null,x.faceH=void 0,y=!1,yield*ie();continue}let[D,F]=ul[ue.caught?4:ue.stage],B=y&&!ue.caught?F[0]:c!=="nap"&&D.nap&&J()&&vt()<.3?"nap":Cn(F.filter(k=>k!==c));dd()&&ue.stage<3&&!ue.caught&&vt()<.6&&(B=c==="roast"&&D.guitar?"guitar":c==="guitar"||!D.guitar||vt()<.5?"roast":"guitar"),D[e.debug?.act]&&(B=e.debug.act),y=!1,c=Si=B,yield*D[B](),x.look=null,x.faceH=void 0,yield*ie()}}let fn=null,us=!1,Si="",Jn=null;function Us(){fn&&(fn.held=fn.lower=!1,fn.root.scale.setScalar(fn.scale)),fn=null}function fs(c,y){return ue.stage===3||ue.caught||M||x.home||$r||E.asleep||ue.still||Si===c?!1:(Jn={name:c,b:y},(["stand","amble","stroll","rumble","stare","drink","book"].includes(Si)||c==="cuddle"&&["feed","water"].includes(Si))&&bi(),!0)}function bi(){Us(),us=Si="",x.seat=!1,ge=!1,De=null,Bt=0,E&&(E.sail=0,E.held=E.lower=E.tub=!1,E.doze=0,E.joy=0,E.want=0,E.startled=0,E.goal=null,E.faceH=void 0),x.down=0,x.goal=null,x.look=null,lt=$r?bm():x.home||E.asleep?Em():$o(),Ce=0}let dn=et(),Wr=et(Br([[0,-.16],[.3,-.15],[.52,-.07],[.86,0],[.88,.035],[.52,.11],[.36,.17],[0,.17]],12174552,18),L(qe(new Bn(.87,.035,6,20),8220624,{jitter:0}),0,.015,0,ht/2),L(qe(new ct(.2,.26,.07,12),6971320,{jitter:0}),0,-.18,0)),qi=et(L(ye(.13,.15,.12,8379490,{detail:2,jitter:.003}),0,.36,0),L(ye(.08,.1,.07,8379490,{detail:1}),0,.2,0));for(let c of[-1,1])qi.add(L(ye(.042,.06,.03,1511966,{detail:1,jitter:0}),c*.055,.37,.1,0,0,c*-.35),Tt([c*.05,.47,0],[c*.09,.57,0],.01,8379490),L(an(.022,16767053),c*.09,.585,0));hn(Wr,{ink:.018}),hn(qi,{ink:.01});let ds=hl(ai);ds.emissive.set(4160048);let jo=hl(ai);jo.emissive.set(1843256),ds.fog=jo.fog=!1,Wr.traverse(c=>{c.isMesh&&c.material===zh.front&&(c.material=jo)}),qi.traverse(c=>{c.isMesh&&c.material===zh.front&&(c.material=ds)});let Xr=new It(new xi(.38,18,10,0,ht*2,0,ht/2),cs(new wn({color:10874111,opacity:.34,roughness:.1})));L(Xr,0,.14,0),Xr.scale.y=1.25;let qr=Array.from({length:9},(c,y)=>{let D=y/9*ht*2,F=new It(new xn(.055,1),new gn({color:16777215}));return L(F,K(D)*.68,-.055,pt(D)*.68)}),Yi=2.7,cr=P(0,0,0,1,1,10479871),hr=P(0,0,0,1,1,16773280);[cr,hr].forEach(c=>{c.visible=!1}),qr.forEach(c=>{c.scale.setScalar(1.5),c.material.fog=!1,c.material.toneMapped=!1});let Di=new It(new ct(.2,.62,1,18,1,!0).translate(0,-.5,0),cs(new gn({color:11075535,opacity:.4,side:jt,fog:!1}))),I=new It(new Lo(.64,20).rotateX(-ht/2),cs(new gn({color:13959140,opacity:.5,fog:!1})));dn.add(Wr,qi,Xr,...qr),dn.scale.setScalar(Yi),[dn,Di,I].forEach(c=>{c.visible=!1,r.add(c)}),dn.traverse(c=>{c.frustumCulled=!1});let M=null,re={s:null,w:0},te={s:null,w:0},se=e.debug?.visit??Y(12,30);function ze(c,y){let D=0;for(typeof c.w=="number"&&(c.w-=y);c.s&&D++<4&&(typeof c.w=="function"?c.w():c.w<=0);){let F=c.s.next();if(F.done){c.s=null;break}if(c.w=F.value??0,c.w===0)break}}let tt=()=>{[dn,Di,I,cr,hr].forEach(c=>{c.visible=!1})};function*Re(c,y,D,F,B,k=1.5){M.to.set(c,y,D),M.pull=k;for(let ne=0;ne<F;ne+=Ge*(B?1:M.fast)){if(!B&&(M.alert||M.age>M.until))return;yield 0}}function*Ye(c,y){for(let D=0;D<c&&!M.alert;D++)M.side*=-1,yield*Re(M.side*Y(3.4,5.2),Y(5.6,7.4),Y(-25,-17),Y(2.6,3.6),!1,y)}let dt=["tree","pine","pumpkin","can","trough"],mt=[],kt=null,it=[...Ve.map((c,y)=>({id:`hen${y}`,b:c})),...d.pieces.filter(c=>dt.includes(c.kind)).map(c=>({id:c.id,o:c}))],Dt=c=>c.b?c.b.stolen:c.o.gone,Kt=c=>c.o?c.o.home:be(c.b.home.x,0,c.b.home.z);function Qt(c,y,D,F,B,k){if(c.b){let ae=c.b;ae.held=!0,ae.root.position.set(y,D,F),ae.root.rotation.set(K(k*1.7)*.2,ae.h+k,K(k*2)*.2),ae.root.scale.setScalar(ae.scale*B);return}let ne=c.o;ne.held=!0,ne.small=B,ne.g.position.set(y,D,F),ne.g.rotation.z=ne.turn+K(k*2)*.16,ne.g.scale.setScalar(ne.size*B)}function Jt(c,y,D){if(c.b){let B=c.b;B.held=B.stolen=!1,B.away=0,B.flap=0,B.y=0,B.root.visible=!0,B.root.scale.setScalar(B.scale),B.root.rotation.set(0,B.h,0),B.pos.set(y,0,D),B.think=oe+3;return}let F=c.o;F.held=F.gone=!1,F.small=1,F.g.visible=!0,F.g.position.copy(F.home),F.g.rotation.z=F.turn,F.g.scale.setScalar(F.size)}function Pn(c){if(c.b){let D=c.b;D.held=!1,D.stolen=!0,D.away=1e9,D.flap=0,D.y=0,D.asleep=!1,D.eat=D.goal=null,D.root.visible=!1,D.root.scale.setScalar(D.scale),D.pos.set(-6,0,.4);return}let y=c.o;y.held=!1,y.gone=!0,y.small=1,y.g.visible=!1,y.g.position.copy(y.home),y.g.scale.setScalar(y.size)}function Ke(c,y,D){let F=M&&M.thing===c&&c.b?M.spot:Kt(c);mt.push({t:c,from:y.clone(),to:be(F.x,c.o?c.o.home.y:0,F.z),small:c.small||1,k:0,secs:D}),c.b?(c.b.stolen=!1,c.b.away=0,c.b.held=!0,c.b.flap=1,c.b.root.visible=!0):(c.o.gone=!1,c.o.held=!0,c.o.g.visible=!0)}function Vn(c){for(let y=mt.length-1;y>=0;y--){let D=mt[y];D.k=cn(1,D.k+c/D.secs);let F=D.k,B=F*F*(3-2*F),k=K(F*14)*.35*(1-F);vt()<c*14&&gs({x:Ae(D.from.x,D.to.x,B)+Y(-.4,.4),y:Ae(D.from.y,D.to.y,F)+Y(0,.8),z:Ae(D.from.z,D.to.z,B)+.3,vx:Y(-.2,.2),vy:Y(0,.4),vz:0,life:Y(.5,.9),size:.8,c:Cn([16769126,16774864,10479871]),g:.2,near:!0}),Qt(D.t,Ae(D.from.x,D.to.x,B)+k,Ae(D.from.y,D.to.y,F),Ae(D.from.z,D.to.z,B),Ae(D.small,1,B),K(F*9)*(1-F)*.8),F===1&&(mt.splice(y,1),Jt(D.t,D.to.x,D.to.z),At(be(D.to.x,D.to.y+.15,D.to.z+.2),9,"dust",.9),me("plop",.5),D.t.b?(jr(D.t.b),D.t.b.jump(1.6),Vt(D.t.b,3)):(D.t.o.busy=1.2,D.t.o.puff.kick(-1.6),D.t.o.swing.kick(.5)))}}function Yt(c,y){if(!c)return;let D=kt===null;kt=c;for(let F of it){let B=c.includes(F.id);if(!(mt.some(k=>k.t===F)||M&&(M.thing===F||M.aboard===F))){if(B&&!Dt(F))Pn(F);else if(!B&&Dt(F))if(D||y){let k=Kt(F);Jt(F,k.x,k.z)}else F.small=.5,Ke(F,Kt(F).setY?be(Kt(F).x+Y(-1,1),6.5,Kt(F).z):Kt(F),4),me("sparkle",.6)}}}let ps=e.debug?.roam??45,On=15,Yr=20,Zi=3,ms=c=>{o.updateMatrixWorld();let y=c.b?c.b.root.position:c.o.home,[D]=_s(y);return D>Ei*.06&&D<Ei*.94&&y.z>-6};function*Wt(){let c=vt()<.65?1:-1;M={pos:be(c*17,9,-36),vel:be(),to:be(c*5,7,-24),pull:.9,side:c,alert:!1,seen:!1,hit:!1,hits:0,safe:0,won:!1,wob:0,beam:0,lift:0,thing:null,aboard:null,fast:.8,trail:[],until:1e9,spot:null,gone:!1,age:0},dn.visible=cr.visible=hr.visible=!0,me("ufo",.8);let y=M;for(yield*Re(c*5,7,-24,3.2,!1,.9),M.seen=!0,ue.ufo=!1,e.visit?.(),lt=fi(),Ce=0,M.until=M.age+ps;!M.alert&&M.age<M.until;)yield*Ye(1);M.until=1e9;let D=it.filter(k=>!Dt(k)&&!mt.some(ne=>ne.t===k)&&!(k.b&&(k.b.asleep||k.b.held))),F=D.filter(ms),B=D.find(k=>k.id===e.debug?.loot)||(F.length?Cn(F):D.length?Cn(D):null);if(!M.alert&&B){let k=M.age,ne=B.b;M.thing=B,ne&&(ne.goal=null,ne.eat=null,ne.want=0,ne.pos.x=Qe(ne.pos.x,-2.6,2));let ae=M.spot=(ne?ne.pos:B.o.home).clone();if(ne&&(ae.y=0),me("ufo",.9),yield*Re(ae.x*.5+c*.4,4.7,-7.5,3.4,!1,1.7),dr=Mt(dr,4),!M.alert){me("beam",.8);for(let xe=0;xe<1&&!M.alert;xe+=Ge/.5)M.beam=xe,yield 0;M.beam=1,M.alert||(M.lifting=!0,ne?(ne.held=!0,ne.startled=1,ne.flap=1,Vt(ne,4),me("squawk",.5)):(me("rustle",.5),d.apples.forEach(xe=>{xe.tr===B.o&&xe.state==="on"&&(xe.state="wait",xe.t=Y(0,2))})));let Ne=On-(M.age-k);for(let xe=0,_e=0;xe<1&&!M.alert;xe+=Ge/Ne)M.lift=ui(xe),ne&&vt()<Ge*3&&Vt(ne,1),(_e+=Ge)>3&&(_e=0,me("beam",.5)),yield 0}if(!M.alert){for(M.thing=null,M.lifting=!1,M.lift=0,Pn(B),M.aboard=B,At(be(M.pos.x,M.pos.y-1,M.pos.z),8,"star"),me("sparkle",.4);M.beam>0;)M.beam=Mt(0,M.beam-Ge*3),yield 0;M.spot=null}}if(!M.alert)for(M.until=M.age+Yr,M.aboard&&(M.happy=1);!M.alert&&M.age<M.until;)yield*Ye(1,1.25);if(M.alert){if(M.beam=0,M.wob=.6,M.happy=0,M.aboard)B.small=.45,M.aboard=null,Ke(B,M.pos,4.5);else if(M.lifting){let ae=B.b?B.b.root.position:B.o.g.position;B.small=Ae(1,.45,M.lift),Ke(B,ae,Mt(.7,3.4*M.lift)),B.b&&Vt(B.b,6)}M.lifting=!1,M.thing=null,me("zip",.6),M.side=M.pos.x>x.pos.x?1:-1,yield*Re(M.side*4.6,7.2,-25,1.6,!0,2.4);for(let ae=0;!M.hit&&ae<16;ae+=Ge){let Ne=M.age;M.to.set(M.side*(Zt?3+K(Ne*3.4)*2.6:3.6+K(Ne*.9)*1.2),Zt?6+K(Ne*5)*1.7:6.8,-24),M.pull=Zt?3:1.7,yield 0}M.hit||$f(),M.gone=!0,M.smoke=1,me("panic",.8);let k=M.pos.x,ne=k>0?1:-1;yield*Re(k-ne*1.6,M.pos.y-1.2,-25,.6,!0,3.4),yield*Re(k+ne*1.2,M.pos.y+.5,-27,.7,!0,3.4),yield*Re(ne*26,7.5,-38,2.6,!0,1.3)}else{M.gone=!0;let k=M.aboard?.id;M.aboard=null,k&&e.took?.(k),yield .6,me("zip",.8),yield*Re(c*-26,13,-34,2.2,!0,1.8)}M===y&&Tn()}function Tn(){let c=M&&M.alert;tt(),M=null,se=e.debug?.visit??Y(12,30),$e().forEach(y=>{y.gaze=0,y.startled=0}),c||bi()}function*fi(){nn(),x.hold(),x.do("gaze","wow"),x.look=M.pos;let c=!1,y=oe+6;for(;M&&!M.gone;){if(M.spot&&!c&&bn(x.pos.x-M.spot.x)<1.2)c=!0,x.do("idle","wow"),x.go(M.spot.x+(M.spot.x>-.9?-1.6:1.6),.35,1.2),yield Be(x),x.do("gaze","wow");else if(oe>y&&!M.spot){y=oe+Y(5,9);let D=vt();if(D<.45)x.do("idle","wow"),x.go(Y(-1.6,.8),Y(-.4,.5),1),yield Be(x);else if(D<.75){x.do("wave","rage");for(let F=0;F<1.6&&M&&!M.spot;F+=Ge)O(x,M.pos.x,M.pos.z),yield 0}if(!M)break;x.do("gaze","wow")}M&&O(x,M.pos.x,M.pos.z),yield 0}x.do("idle","wow"),x.look=null,yield 6}function nn(){Us(),ge=!1,Bt=0,E.held=E.lower=!1,E.doze=0,E.joy=0,E.want=0,E.goal=null,x.down=0,x.goal=null,x.shiver=0}let Zt=null,$n=null,Ni=hn(et(Tt([0,0,-.3],[0,0,.26],.075,15921910),Xn([0,0,.26],[0,0,.5],.075,.005,15747132),L(Pe(.34,.02,.14,15747132),0,0,-.26),L(Pe(.02,.34,.14,15747132),0,0,-.26)),{ink:.014}),Fs=P(0,0,0,1,1,16752704);Ni.visible=Fs.visible=!1,r.add(Ni);function tm(c){Zt={pos:c.clone(),vel:be(M.side*4,4.4,-1.5),t:0}}function $f(){if(!M||M.hit)return;M.hit=!0,M.wob=1.6,Zt=null,Ni.visible=Fs.visible=!1,bt=.3,Ko=1,Qf(3),Le=.35,me("blast",1);let{x:c,y,z:D}=M.pos;for(let F=0;F<150;F++){let B=1-2*(F+.5)/150,k=Vr(1-B*B),ne=F*2.39996,ae=Y(3,11);gs({x:c,y,z:D+1.5,vx:k*pt(ne)*ae,vy:B*ae,vz:k*K(ne)*ae*.4,life:Y(.8,1.8),size:Y(1.3,2.8),c:Cn([16769126,16751164,16774864,16738890]),g:.8,twinkle:F%3===0,near:!0})}for(let F=0;F<12;F++)S.add("dust",c+Y(-1.4,1.4),y+Y(-.7,.7),D+1.6,Y(-1.4,1.4),Y(-.5,1),0,Y(1,1.8),{g:-.2,size:3.4,grow:1.4});$n={from:be(c,y-.6,D+1),k:0}}function nm(){(!M||!M.won)&&(M&&(M.won=!0),e.won?.())}function im(c){if(Zt&&M&&!M.hit){let y=Zt;y.t+=c,tn.copy(M.pos).sub(y.pos);let D=tn.length(),F=Ae(6,17,cn(1,y.t/.9));tn.multiplyScalar(F/Mt(D,.01)),tn.x+=K(y.t*5)*3.4*Qe((D-5)/10),tn.y+=pt(y.t*4)*2.4*Qe((D-5)/10),y.vel.lerp(tn,1-Math.exp(-c*Ae(.8,7,Qe((y.t-.35)/1.3)))),y.pos.addScaledVector(y.vel,c),Ni.visible=Fs.visible=!0;let B=1+Qe(-y.pos.z/16)*1.6;Ni.position.copy(y.pos),Ni.scale.setScalar(B),Ni.lookAt(Fn.copy(y.pos).add(y.vel)),Fn.copy(y.vel).normalize().multiplyScalar(-.45*B).add(y.pos),Fs.position.copy(Fn),Fs.quaternion.copy(o.quaternion),Fs.scale.setScalar(B*Y(1.3,1.8)),Fs.material.opacity=.95,S.add("dust",Fn.x,Fn.y,Fn.z,Y(-.2,.2),Y(-.1,.2),0,Y(1.2,2),{g:-.05,size:.8*B,grow:1});for(let k=0;k<2;k++)gs({x:Fn.x,y:Fn.y,z:Fn.z,vx:Y(-.5,.5),vy:Y(-.5,.5),vz:Y(0,1),life:.3,size:.7,c:16760928,near:!0});(D<F*c+1.4||y.t>4.5)&&$f()}else Zt&&(Zt=null,Ni.visible=Fs.visible=!1);if($n){let y=$n;y.k=cn(1,y.k+c/1.9);let D=y.k*y.k*(1.6-.6*y.k),F=Ae(y.from.x,2.75,D),B=Ae(y.from.y,1.15,D)+K(y.k*ht)*1.3,k=Ae(y.from.z,1.3,D);for(let ne=0;ne<3;ne++)gs({x:F+Y(-.06,.06),y:B+Y(-.06,.06),z:k,vx:Y(-.4,.4),vy:Y(-.1,.6),vz:0,life:Y(.4,.8),size:Ae(2,1,D),c:Cn([3718645,15138303,9303039]),g:.4,near:!0});y.k===1&&($n=null,At(be(2.75,1.15,1.4),14,"star"),me("sparkle",.8),nm())}}let sm=()=>{x.faceH=M.side*1.85,x.look=M.pos,x.aimUp=zt(x.aimUp,.72+K(oe*2.3)*.05,9,Ge)},rm=be(0,-1,0);function*kh(c,y){for(let D=0;D<c&&M&&!(y&&y());D+=Ge)sm(),yield 0}function*om(){nn(),$e().forEach(c=>{c.goal=null}),x.hold(),x.do("idle","rage"),x.look=M.pos,O(x,M.pos.x,M.pos.z),yield .9,wi.n=0,me("pump",.7),x.go(Qe(x.pos.x,-1.5,.7),.2,2.8),yield Be(x),x.hold("tube"),x.do("aim","rage"),me("thock",.5),yield*kh(6,()=>M.hit||M.pos.z<-19);for(let c=0;c<4&&M&&!M.hit;c++)me("lock",c===3?.9:.6),M.lock=c+1,yield*kh(c===3?.55:.32);if(M&&!M.hit){x.items.tube.updateWorldMatrix(!0,!1);let c=x.items.tube.localToWorld(be(0,0,.72)),y=x.items.tube.localToWorld(be(0,0,-.7));x.kick=1,bt=.25,me("missile"),tm(c),S.add("star",c.x,c.y,c.z,0,0,0,.22,{g:0,size:3,flat:!0});for(let D=0;D<14;D++)S.add("dust",y.x,y.y,y.z,Y(-.7,.7)+(y.x-c.x)*1.5,Y(-.6,.5),Y(.2,1.4),Y(.8,1.5),{g:-.2,size:1.3,grow:1.6});yield*kh(6,()=>M.hit)}for(x.hold("tube"),x.faceH=.2,x.look=null,x.do("cheer",x.stage===3?"evilgrin":"laugh"),rn||E.jump(2.4),Ve.forEach(c=>{!c.away&&!c.y&&(c.jump(Y(1.6,2.4)),c.joy=1)}),E.joy=1,me("cluck"),yield 2.1,x.hold(),x.do(x.stage===3?"rub":"dance",x.stage===3?"evilgrin":"laugh"),yield 2.2;M;)yield 0;$e().forEach(c=>{c.joy=0}),bi()}let jf=[];dn.traverse(c=>{c.isMesh&&jf.push([c,c.material])});let[am,lm]=[16777215,16730168].map(c=>new gn({color:c,fog:!1,toneMapped:!1})),Kf=new hs(260,9),Os={t:0,c:""};function Qf(c){pe=[.09,.11,.17][c-1],Ee=[.6,.72,1][c-1],Os.t=pe+.18,Kf.kick(5+c*2),c===3&&(Le=.5)}function cm(c){Os.t=Mt(0,Os.t-c);let y=Os.t?Os.t>.13?"white":"red":"";y!==Os.c&&jf.forEach(([F,B])=>{F.material=y?y==="white"?am:lm:B}),Os.c=y;let D=Qe(Kf.step(c),-.3,.3);dn.scale.set(Yi*(1+D),Yi*(1-D),Yi*(1+D))}function ed(c){let[y,D]=_s(c),F=_l(c)*Yi;return[y,D-F*.12,Mt(44,F*.92+16),Mt(40,F*.5+16)]}let td=(c,y)=>[M.pos,...M.trail.map(D=>D.p)].some(D=>{let[F,B,k,ne]=ed(D);return ln((c-F)/k,(y-B)/ne)<1});function hm(c,y){if(!M||!M.seen||M.alert||M.gone||(c!==void 0&&o.updateMatrixWorld(),c!==void 0&&!td(c,y)))return 0;if(M.age<M.safe)return-1;M.hits++,M.fast*=1.3,M.safe=M.age+.35,M.wob=1.5;let D=M.hits,[F]=_s(M.pos),B=c===void 0||bn(c-F)<4?vt()<.5?-1:1:Math.sign(F-c);Qf(D),me(`hit/${D}`,1),M.vel.x+=B*Y(4,5.5),M.vel.y+=Y(1.5,3),M.thing||(M.to.x=(M.pos.x>0?-1:1)*Y(2.5,5));let k=be(M.pos.x-B*.5,M.pos.y,M.pos.z+1.5);for(let ne=0;ne<26+D*10;ne++){let ae=Y(0,ht*2),Ne=Y(2,6+D);gs({x:k.x,y:k.y,z:k.z,vx:pt(ae)*Ne,vy:K(ae)*Ne,vz:0,life:Y(.3,.8),size:Y(.8,1.7),c:Cn([16769126,16751164,16774864]),g:1.6,near:!0})}for(let ne=0;ne<6+D*4;ne++)S.add("chip",k.x,k.y,k.z,B*Y(-3,1)+Y(-1.5,1.5),Y(1,5),Y(0,1.5),Y(.8,1.4),{g:8,size:Y(1.2,2.8)});return wi.n=D,wi.pop.kick(9),D>=Zi&&(M.alert=!0,lt=om(),Ce=0),D}let wi={n:0,pop:new hs(170,9),at:be()},um=[0,1,2].map(()=>{let c=et(Xn([0,.1,0],[0,.34,0],.03,.062,16730682),L(ye(.042,.042,.042,16730682,{detail:1}),0,0,0));return hn(c,{ink:.02}),c.traverse(y=>{y.material&&y.material.emissive&&(y.material=y.material.clone(),y.material.emissive.set(16724e3),y.material.emissiveIntensity=.7)}),c.visible=!1,r.add(c),c});function fm(c){(!M||M.gone)&&(wi.n=0);let y=wi.pop.step(c);wi.at.set(x.root.position.x,x.root.position.y+2.4+Mt(0,y)*.5,x.root.position.z+.1),um.forEach((D,F)=>{D.visible=F<wi.n&&!0,D.visible&&(D.position.copy(wi.at),D.position.x+=(F-(wi.n-1)/2)*.27,D.rotation.z=-(F-(wi.n-1)/2)*.16,D.scale.setScalar(1.5*(1+y)))})}function dm(c){if(M){M.age+=c;let y=M.age,D=M.wob,F=M.vel,B=cn(c,.05),k=M.pull*(M.alert||M.gone?1:M.fast);if(M.wob=zt(M.wob,M.gone&&M.smoke?1:0,2.2,c),F.x+=((M.to.x-M.pos.x)*k*k-2*k*F.x)*B,F.y+=((M.to.y-M.pos.y)*k*k-2*k*F.y)*B,F.z+=((M.to.z-M.pos.z)*k*k-2*k*F.z)*B,M.pos.addScaledVector(F,B),M.trail=[{p:M.pos.clone(),t:Ze},...M.trail.filter(xe=>Ze-xe.t<.2)],M.seen&&!M.gone){let[xe,_e]=_s(M.pos),ot=_l(M.pos),Et=Yi*.7*ot+5-_e,Xt=Yi*.8*ot,on=cn(1,c*9);Et>0&&(M.pos.y-=Et/ot*on,F.y=cn(F.y,0));let Ln=Mt(0,Xt-xe)-Mt(0,xe+Xt-Ei);Ln&&(M.pos.x+=Ln/ot*on,F.x*Ln<0&&(F.x=0))}let ne=Yi;dn.position.set(M.pos.x+K(y*27)*.14*D,M.pos.y+K(y*1.3)*.16+(M.happy?bn(K(y*11))*.4:0),M.pos.z),dn.rotation.set(.2+K(y*.9)*.05+Qe(F.z*.03,-.25,.25)+K(y*17)*.16*D,K(y*.5)*.3,Qe(-F.x*.075,-.6,.6)+K(y*1.1)*.04+K(y*13)*.24*D),qi.rotation.y=K(y*1.7)*.7,qi.position.y=M.alert?bn(K(y*14))*.05:0;let ae=M.alert?[16730698,16747098]:[16769126,6746367,16743120];qr.forEach((xe,_e)=>xe.material.color.set(M.alert?Qo(y*7+_e)%2?ae[0]:5904930:_e<M.hits*3?vt()<.12?16756832:2759202:ae[(_e+Qo(y*5))%3]));let Ne=.55+.45*K(y*(M.alert?15:5));cr.material.color.set(M.alert?16743014:10479871),hr.material.color.set(ae[M.alert?0:Qo(y*1.6)%3]);for(let[xe,_e,ot,Et]of[[cr,3.5,.34,.05],[hr,1.7,.5+.45*Ne,-.2]])xe.position.set(dn.position.x,dn.position.y+Et*ne,dn.position.z+(Et<0?ne*.5:-ne)),xe.quaternion.copy(o.quaternion),xe.scale.setScalar(_e*ne),xe.material.opacity=ot;if(vt()<c*(M.smoke?40:M.hits*5)&&S.add("dust",dn.position.x+Y(-.6,.6),dn.position.y,dn.position.z+1,Y(-.3,.3),Y(0,.7),0,1.7,{g:-.3,size:2.6,grow:1.4}),Di.visible=I.visible=M.beam>.02&&!!M.spot,Di.visible){tn.copy(dn.position),tn.y-=.16*ne,Fn.copy(M.spot).sub(tn);let xe=Fn.length();Di.position.copy(tn),Di.quaternion.setFromUnitVectors(rm,Fn.multiplyScalar(1/xe)),Di.scale.set(M.beam*1.5,xe*M.beam,M.beam*1.5),Di.material.opacity=(.36+K(y*19)*.06)*M.beam,I.position.set(M.spot.x,.03,M.spot.z),I.scale.setScalar(M.beam*1.5*(1+K(y*9)*.05)),I.material.opacity=.5*M.beam}if(M.lifting&&M.thing){let xe=M.lift,_e=xe*xe,ot=M.thing.o?M.thing.o.home.y:0;Qt(M.thing,Ae(M.spot.x,M.pos.x,_e)+K(y*3)*.05,ot+xe*(M.pos.y-.4-ot),Ae(M.spot.z,M.pos.z,_e),Ae(1,.45,xe),xe*9)}}else(ue.ufo||e.debug?.visit!=null)&&!ue.still&&!x.home&&!E.asleep&&!$r&&!re.s&&!(ue.stage===3&&ge&&vt()<.98)&&(se-=c)<0&&(re.s=Wt(),re.w=0);re.s&&ze(re,c),im(c),Vn(c),fm(c)}let Bh=1800,Ji=new As(new xn(.085,0),Object.assign(cs(new gn({color:16777215,fog:!1,toneMapped:!1})),{blendDst:kc}),Bh),zs=[],Ko=0,nd=e.debug?.show??Y(3,6),fl=new kn,pm=new at;Ji.instanceColor=new Ys(new Float32Array(Bh*3),3),Ji.frustumCulled=!1,Ji.count=0,Ji.renderOrder=-1,r.add(Ji);let id=[16734810,16763196,6283402,6080767,13208575,16747216,16773572],gs=c=>{zs.length>=Bh&&zs.shift(),zs.push({age:0,size:1,g:.9,drag:1.5,...c})};function mm(c,y,D){let F=Cn(["ball","ball","ring","willow","heart","double"]),B=Cn(id),k=Cn(id),ne=F==="heart"||F==="ring"?44:84,ae=Y(3.6,5),Ne=Y(-.5,.5);Ko=1,me("boom",.45);for(let xe=0;xe<ne;xe++){let _e=xe/ne*ht*2,ot;if(F==="heart")ot=be(16*K(_e)**3,13*pt(_e)-5*pt(2*_e)-2*pt(3*_e)-pt(4*_e),0).multiplyScalar(ae/15);else if(F==="ring")ot=be(pt(_e),K(_e)*.45,K(_e)).multiplyScalar(ae).applyAxisAngle(be(0,0,1),Ne);else{let on=1-2*(xe+.5)/ne,Ln=Vr(1-on*on),Mr=xe*2.39996;ot=be(Ln*pt(Mr),on,Ln*K(Mr)).multiplyScalar(ae*Y(.86,1.04)*(F==="double"&&xe%2?.5:1))}let Et=vt(),Xt=vt()<.4;for(let[on,Ln]of[[1,1],[.93,.62],[.86,.4]])gs({x:c,y,z:D,vx:ot.x*on,vy:ot.y*on,vz:ot.z*on,size:Ln,life:F==="willow"?2.2+Et*.8:1.3+Et*.6,c:F==="willow"?16765562:F==="double"&&xe%2?k:B,g:F==="willow"?1.5:.8,twinkle:Xt})}}function*sd(){let c=Y(-3.5,8),y=Y(-24,-18),D=Y(4,6)-Q.cloud*.8,F={x:c,y:.5,z:y};vt()<.5&&me("rocket",.4);for(let B=0;B<1;B+=Ge/1.05)F.y=Ae(.5,D,1-(1-B)**2),F.x=c+K(B*9)*.1,gs({x:F.x,y:F.y,z:y,vx:Y(-.15,.15),vy:-.6,vz:0,life:.45,c:16767392,size:.7}),yield 0;mm(F.x,F.y,y)}function*gm(c){let y=c?18+Qo(vt()*6):10+Qo(vt()*4);for(let D=0;D<y;D++)Zr.push({s:sd(),w:0}),vt()<(c?.5:.3)&&Zr.push({s:sd(),w:.25}),yield Y(.9,2.2);nd=Y(3,6)}let Zr=[],Qo=Math.floor;function xm(c){let y=ue.sky||ll,D=wt.alt<-5&&Q.rain<.25&&Q.snow<.35&&Q.fog<.4&&!y.storm&&!ue.still,F=ue.show||(e.debug?.show!=null?2:0);D&&F&&!te.s&&(nd-=c)<=0&&(te.s=gm(F===2),te.w=0,ue.show=0,e.shown?.()),D||(te.s=null),te.s&&ze(te,c);for(let ne=Zr.length-1;ne>=0;ne--)ze(Zr[ne],c),Zr[ne].s||Zr.splice(ne,1);Ko=Mt(0,Ko-c*1.6);let B=1-Qe((Q.cloud-.6)/.4)*.45,k=0;for(let ne=zs.length-1;ne>=0;ne--){let ae=zs[ne];if(ae.age+=c,ae.age>ae.life){zs.splice(ne,1);continue}let Ne=Math.exp(-ae.drag*c);ae.vx*=Ne,ae.vy=ae.vy*Ne-ae.g*c,ae.vz*=Ne,ae.x+=ae.vx*c,ae.y+=ae.vy*c,ae.z+=ae.vz*c;let xe=ae.age/ae.life,_e=ae.size*(1-xe*xe)*(ae.twinkle&&xe>.5?.45+.55*bn(K(ae.age*31)):1);fl.position.set(ae.x,ae.y,ae.z),fl.scale.setScalar(Mt(.01,_e)),fl.updateMatrix(),Ji.setMatrixAt(k,fl.matrix),Ji.setColorAt(k,pm.set(xe<.06?16777215:ae.c).multiplyScalar(B)),k++}Ji.count=k,k&&(Ji.instanceMatrix.needsUpdate=!0,Ji.instanceColor.needsUpdate=!0)}function ym(c,y,D){if(!c.asleep){if(c.away){oe>c.away&&(c.away=0,c.root.visible=!0,c.pos.set(-4.6,0,.5),c.go(-2.2,.7,1.1),c.think=oe+4,At(c.pos,6));return}if(M&&M.seen&&!M.gone){if(c!==M.thing?.b){c.want=0,c.eat=null;let F=c.pos.x-M.pos.x,B=M.beam>.02&&ln(F,c.pos.z-M.pos.z)<.95&&!(c.chad&&rn);B&&!c.busy?c.go(c.pos.x+(F<0?-.5:.5),Qe(c.pos.z,-.6,1.5),1.3):B||(c.goal=null),c.gaze=1,c.startled=1,O(c,M.pos.x+.01,M.pos.z+.4)}return}if(c.gaze=0,ge||ue.stage===3&&!ue.caught&&x&&ln(c.pos.x-x.pos.x,c.pos.z-x.pos.z)<.95){let F=c.pos.x-x.pos.x,B=c.pos.z-x.pos.z,k=ln(F,B)||1;k<1.25&&c.think<oe&&(c.think=oe+.5,c.go(Qe(c.pos.x+F/k*1.4+Y(-.4,.4),-3.4,2.4),Qe(c.pos.z+B/k*1.1+Y(-.4,.4),-1.3,1.5),1.9),Vt(c,2),c.startled=1,vt()<.4&&c.jump(1.8));return}if(De&&De.includes(c)){c.startled=0;return}if(c.chad||(c.startled=0),c.seated&&!c.held&&!rn){if(c.eat&&oe>c.eat.until&&(c.eat=null),c.eat?O(c,c.eat.x,nt.z+.8):oe>c.think&&(c.think=oe+Y(2.5,5),!c.joy&&!c.startled&&(c.pecks=oe+Y(1.2,2.4))),c.want=!c.startled&&!c.joy&&(c.eat||c.pecks>oe)&&K(oe*3.4)>-.1?1:0,c.peck>.8&&vt()<D*5){let F=c.pos.x+K(c.h)*.36,B=c.pos.z+pt(c.h)*.36,k=S.k.grain.list.find(ne=>ne.landed&&ln(ne.x-F,ne.z-B)<.4);k&&(k.gone=!0),S.add("grain",F,.08,B,Y(-.4,.4),Y(.5,1),Y(0,.4),1.6,{size:.8})}return}if(c.eat){let F=ln(c.eat.x-c.pos.x,c.eat.z-c.pos.z);if(oe>c.eat.until)c.eat=null,c.want=0;else if(F>.22)c.busy||c.go(c.eat.x,c.eat.z,c.chad?.9:1.15),c.want=0;else{if(c.goal=null,c.want=K(oe*(c.chad?4.2:6)+y*1.7)>-.1?1:.1,c.want===1&&vt()<D*5){let B=S.k.grain.list.find(k=>k.landed&&ln(k.x-c.pos.x,k.z-c.pos.z)<.55);B&&(B.gone=!0)}vt()<D*.5&&(c.eat.x+=Y(-.25,.25))}return}if(!(c.held||c.chad&&(!x.home&&!us||rn))){if(oe>c.think)if(c.think=oe+Y(1.4,4.5),vt()<.5){let B=c.chad?nt:y>3&&!Ve[0].stolen?Ve[0].pos:c.home;c.go(Qe(B.x+Y(-1.1,1.1),-3.5,2.5),Qe(B.z+Y(-.6,.6),-1.4,1.5),Y(.35,.7))}else c.pecks=oe+Y(.6,1.6);c.want=!c.busy&&c.pecks>oe&&K(oe*8+y)>0?1:0}}}function _m(){let c=$e().filter(y=>!y.held&&!y.away);for(let y=0;y<c.length;y++){for(let D=y+1;D<c.length;D++)Mm(c[y],c[D],c[y].seated?.62:.42);if(c[0].seated&&y>0){let D=c[y].pos,F=D.x-nt.x;D.z>nt.z&&bn(F)<.5&&(D.x+=(F<0?-1:1)*.012)}if(Pt.visible&&c[y].tub!=="in"&&c[y].tub!=="hop"&&ea(c[y].pos,gt,.56),!rn||!c[y].chad){let D=x.pos,F=c[y].pos.x-D.x,B=c[y].pos.z-D.z,k=ln(F,B)||1,ne=c[y].chad?.45:.42;k<ne&&x.act!=="lift"&&(c[y].pos.x+=F/k*(ne-k)*.3,c[y].pos.z+=B/k*(ne-k)*.3);let ae=c[y].pos.x-2.75,Ne=c[y].pos.z-1.2,xe=ln(ae,Ne)||1;if(xe<.62&&(c[y].pos.x+=ae/xe*(.62-xe)*.4,c[y].pos.z+=Ne/xe*(.62-xe)*.4),rn){let _e=c[y].pos.x-.45,ot=c[y].pos.z-.45,Et=ln(_e,ot)||1;Et<1.05&&(c[y].pos.x+=_e/Et*(1.05-Et)*.4,c[y].pos.z+=ot/Et*(1.05-Et)*.4)}}}}function ea(c,y,D){let F=c.x-y.x,B=c.z-y.z,k=ln(F,B)||1;k<D&&(c.x+=F/k*(D-k)*.35,c.z+=B/k*(D-k)*.35+.002)}function vm(){if(E.pos.copy(nt),E.held||rn||x.act==="lift")return;let c=x.pos.x-nt.x,y=x.pos.z-nt.z,D=ln(c,y)||1;D<.52&&(x.pos.x+=c/D*(.52-D)*.4,x.pos.z+=y/D*(.52-D)*.4)}function Mm(c,y,D){let F=c.pos.x-y.pos.x,B=c.pos.z-y.pos.z,k=ln(F,B)||1;if(k<D){let ne=(D-k)/k*.25;c.chad||(c.pos.x+=F*ne,c.pos.z+=B*ne),y.chad||(y.pos.x-=F*ne,y.pos.z-=B*ne)}}let Jr=new Set,dl=be(-3.86,0,-2.75),Hh=[[-.6,.8],[1.85,.75],[-.4,-.3],[1.2,1.35],[-.15,1.3]],ur=c=>c.chad?"chad":`hen${Ve.indexOf(c)}`,Gh=()=>ue.hour>=22||ue.hour<8,ta=()=>ue.hour>=6&&ue.hour<8,xs=c=>Gh()&&!(ta()&&Jr.has(c)),$r=!1,na=0,rd=0,ia=(c,y,D=1)=>{for(let F=0;F<D;F++)S.add("zed",c.x+.15+F*.12,y+F*.16,c.z+.2,.1,.24,0,2.6,{g:0,sway:.18,spin:.4,r:0,flat:!0,size:.75+F*.25,grow:.25})},jr=c=>me(c.chad?Ds.indexOf("tall")<=ue.form?Cn(["cluck","crow"]):ue.form<2?"peep":"cluck":c===Ve[1]?"crow":Ve.indexOf(c)>2?"peep":"cluck",c===Ve[1]||c.chad?.5:.6);function od(c){c.asleep=!0,c.bedAt=c.upAt=0,Object.assign(c,{goal:null,eat:null,want:0,joy:0,startled:0,gaze:0,sail:0,pecks:0,faceH:void 0,bedH:Y(-.6,.6)})}function Vh(c){c.asleep=!1,c.bedAt=c.upAt=0,c.think=oe+Y(1,2.5),c.actAt=.7,c.sq.kick(1.4),ta()&&(Jr.add(ur(c)),e.woke?.(ur(c))),c.chad&&bi()}function Sm(){Gh()&&(xs("joe")&&!ue.still&&(x.home=!0,x.pos.copy(dl)),$e().forEach((c,y)=>{xs(ur(c))&&(y?(c.pos.set(Hh[y-1][0],0,Hh[y-1][1]),c.h=Y(-.7,.7)):c.seated||(c.pos.set(.45,0,.45),c.h=.2),od(c),c.sl=1)}))}function*bm(){x.hold(),x.do("yawn","yawn"),x.look=null,yield 2.4,x.do("idle","sleepy"),x.go(-3.1,-.9,.9),yield Be(x),x.go(dl.x,dl.z,.75),na=1,yield Be(x),x.home=!0,$r=!1,x.goal=null,yield .25,na=0,me("knock",.25),bi()}function*wm(){na=1,me("knock",.3),yield .5,x.home=!1,x.pos.copy(dl),x.h=.6,x.hold(),x.do("idle","sleepy"),x.look=null,x.go(-3.1,-.9,.8),yield Be(x),na=0,x.go(-1.9,.3,.8),yield Be(x),x.faceH=.25,x.do("yawn","yawn"),yield 2.5,x.do("wave",x.stage===3?"evilgrin":"smile"),yield 1.8,bi()}function*Em(){for(;;){if(x.home){yield 1;continue}x.hold(),x.do("idle",x.stage===3?"sneak":"smile"),x.go(Y(-2.4,-.7),Y(-.5,.7),.6),yield Be(x),x.faceH=.3,x.do(Cn(["wave","yawn"]),Cn(["smile","yawn"])),yield 2.4,x.do("idle","smile"),yield Y(1,3)}}let jn=(()=>{let c=F=>{let B=Object.assign(document.createElement("canvas"),{width:128,height:112}),k=B.getContext("2d");k.fillStyle="#ffffff";for(let[ae,Ne,xe]of[[40,40,27],[70,32,30],[94,48,25],[66,56,30],[38,86,8],[27,101,5]])k.beginPath(),k.arc(ae,Ne,xe,0,7),k.fill();k.font="44px sans-serif",k.textAlign="center",k.textBaseline="middle",k.fillStyle="#000",k.fillText(F,67,47);let ne=new Js(B);return ne.colorSpace=zn,ne},y=new It(new Pi(1.05,.92),cs(new gn({fog:!1,toneMapped:!1,opacity:0}))),D={};return y.visible=!1,y.renderOrder=5,r.add(y),{m:y,who:null,t:0,next:2,start(F){let B=Cn(F.chad?["\u{1F33D}","\u2B50","\u{1F6F8}","\u{1F308}","\u{1F34E}"]:["\u{1F33D}","\u{1F41B}","\u{1F34E}","\u{1F33B}"]);this.icon=B,y.material.map=D[B]??(D[B]=c(B)),y.material.needsUpdate=!0,this.who=F,this.t=0}}})();function Tm(c){!M&&!re.s&&!ue.still&&($e().forEach((F,B)=>{let k=ur(F),ne=xs(k);if(ne&&!F.asleep){if(F.chad?!x.home||F.held||F.tub:F.away||F.held)return;F.bedAt||(F.bedAt=oe+(F.chad?1.5:Y(1,9))),oe>F.bedAt&&(B&&!F.bedGo&&(F.bedGo=oe+6,F.eat=null,F.go(...Hh[B-1],.5)),(!B||!F.busy||oe>F.bedGo)&&(F.bedGo=0,od(F),F.chad&&bi()))}!ne&&F.asleep&&(F.upAt||(F.upAt=oe+(F===Ve[1]?.6:Y(1.5,7))),oe>F.upAt&&(Vh(F),F===Ve[1]&&me("crow",.45)))}),xs("joe")&&!x.home&&!$r&&!E.held&&!M&&($r=!0,bi()),!xs("joe")&&x.home&&!x.up&&(x.up=!0,lt=wm(),Ce=E.asleep?.2:Y(1,3)),x.home||(x.up=!1)),d.door.rotation.y=zt(d.door.rotation.y,-1.9*na,6,c);let D=$e().filter(F=>F.asleep);if((rd-=c)<0){if(rd=Y(1,2.2),D.length){let F=Cn(D);F!==jn.who&&ia(F.pos,F.height+.05)}x.home&&vt()<.6&&ia(be(-3.6,0,-2.6),2.6,2)}if(jn.who){let F=jn.who,B=(jn.t+=c)/4.6;if(B>=1||!F.asleep)jn.who=null,jn.m.visible=!1,jn.next=Y(1.5,4);else{let k=Ls(B,.2);jn.m.visible=!0,jn.m.material.opacity=k*.92,jn.m.scale.setScalar(.55+k*.35),jn.m.position.set(F.pos.x+.42,F.height+.42+K(oe*1.4)*.03,F.pos.z+.1),jn.m.quaternion.copy(o.quaternion)}}else D.length&&(jn.next-=c)<0&&jn.start(vt()<.5&&E.asleep?E:Cn(D))}let pl=new hs(120,5),ks={on:null,s:null,w:0},fr={s:null,w:0},ml={s:null,w:0},dr=0,pr=0,ad=(c,y)=>{let D=et(L(ye(.15,.14,.21,c,{detail:1}),0,.16,-.02),L(ye(.115,.11,.12,c,{detail:1}),0,.29,.17),L(ye(.022,.018,.016,15043210,{detail:0,jitter:0}),0,.285,.29));for(let F of[-1,1])D.add(L(an(.02,fe.ink),F*.062,.32,.262),L(ye(.05,.035,.09,y,{detail:0}),F*.09,.04,.06));return D},Am={rabbit(){let c=ad(15786703,14732466);for(let y of[-1,1])c.add(L(ye(.034,.14,.024,15786703,{detail:1}),y*.05,.48,.13,-.16,0,y*-.16),L(ye(.018,.1,.014,15771808,{detail:1}),y*.052,.48,.152,-.16,0,y*-.16));return c.add(L(ye(.06,.06,.06,16777215,{detail:1}),0,.2,-.23)),c},mouse(){let c=ad(11117480,14264736);for(let y of[-1,1])c.add(L(ye(.07,.07,.02,13219e3,{detail:1}),y*.09,.4,.14));return c.add(Tt([0,.1,-.2],[.05,.2,-.45],.014,14264736,4)),c.scale.setScalar(.72),c},frog(){let y=et(L(ye(.16,.11,.17,6273098,{detail:1}),0,.12,0),L(ye(.13,.07,.1,13232026,{detail:1}),0,.09,.09));for(let D of[-1,1])y.add(L(ye(.05,.05,.05,6273098,{detail:1}),D*.08,.23,.07),L(an(.026,fe.ink),D*.082,.24,.108),L(ye(.05,.05,.12,4889658,{detail:0}),D*.16,.06,-.04,0,D*.5));return y},hedgehog(){let c=et(L(ye(.12,.11,.18,15255968,{detail:1}),0,.13,.06),L(an(.024,fe.ink),0,.13,.25));for(let y of[-1,1])c.add(L(an(.016,fe.ink),y*.05,.18,.2));for(let y=0;y<34;y++){let D=(Ct(y,1,1)-.5)*2.9,F=Ct(y,1,2)*2-.55,B=be(K(D),pt(D),0).multiplyScalar(pt(F*.8)).add(be(0,0,-K(F))).normalize(),k=yn(.035,.15,4,y%3?8017216:6044974,{jitter:0});k.position.set(B.x*.13,.13+B.y*.12,-.04+B.z*.17),k.quaternion.setFromUnitVectors(be(0,1,0),B),c.add(k)}return c}},Kr={},Rm=c=>(Kr[c]||(Kr[c]=et(hn(Am[c](),{ink:.012})),Kr[c].visible=!1,r.add(Kr[c])),Kr[c]),Ui=(()=>{let c=et(L(ye(.13,.12,.19,5214160,{detail:1}),0,0,0),L(ye(.1,.08,.13,16769720,{detail:1}),0,-.045,.04),L(ye(.1,.1,.1,5214160,{detail:1}),0,.09,.17),L(yn(.03,.09,4,fe.beak,{jitter:0}),0,.08,.3,ht/2),L(Pe(.1,.02,.2,3500190),0,.02,-.25,.2));for(let y of[-1,1]){c.add(L(an(.018,fe.ink),y*.06,.115,.245));let D=Xi("wing",y*.1,.05,0,L(ye(.17,.02,.09,3500190,{detail:1}),y*.15,0,0));D.userData.side=y,c.add(D)}return hn(c,{ink:.012}),c.visible=!1,r.add(c),c})();function*ld(c){let y=c.x>0?-1:1,D=c.clone(),F=be(c.x+y*2.4,c.y+.5,cn(c.z+2.6,-1)),B=be(c.x+y*9,c.y+3.4,c.z-3);Ui.visible=!0,me("chirp",.6);for(let k=0;k<1;k+=Ge/3.4){let ne=D.clone().lerp(F,cn(1,k*1.6)).lerp(F.clone().lerp(B,k),k);ne.y+=K(k*15)*.09,tn.copy(ne).sub(Ui.position),Ui.position.copy(ne),k>.01&&(Ui.rotation.y=Ns(Ui.rotation.y,Gn(tn.x,tn.z),8,Ge)),Ui.children.forEach(ae=>{ae.userData.side&&(ae.rotation.z=ae.userData.side*K(oe*24)*.8)}),yield 0}Ui.visible=!1}function*Cm(c,y,D){let F=Rm(c),B=y>0?1:-1;ks.on=c,F.visible=!0;let k=y,ne=D,ae=-B*.3,Ne=c==="hedgehog"?.95:1,xe=function*(_e,ot,Et,Xt){let on=k,Ln=ne,Mr=Gn(_e-on,ot-Ln);me("boing",.25);for(let Qn=0;Qn<1;Qn+=Ge/Xt){ae=Ns(ae,Mr,14,Ge),k=Ae(on,_e,Qn),ne=Ae(Ln,ot,Qn);let to=K(Qn*ht)*Et,no=1+(to/(Et||1)-.4)*.22;F.position.set(k,to,ne),F.rotation.set((Qn-.5)*.5,ae,0),F.scale.set(Ne*(1.1-no*.1),Ne*no,Ne),yield 0}};pr=1,yield*xe(y+B*.1,D+.35,.5,.42),F.scale.setScalar(Ne);for(let _e=0;_e<1;_e+=Ge/1.5)ae=Ns(ae,K(_e*6)*.5,5,Ge),F.rotation.set(0,ae,K(_e*12)*.05),F.scale.y=Ne*(1+K(_e*19)*.03),yield 0;if(c==="frog"&&me("ribbit",.4),c==="hedgehog"){let _e=k,ot=ne;for(let Et=0;Et<1;Et+=Ge/2.6)k=_e+B*Et*1.9,ne=ot-Et*.5,ae=Ns(ae,B*1.8,6,Ge),F.position.set(k,0,ne),F.rotation.set(0,ae,K(Et*40)*.07),yield 0}else for(let _e=0;_e<4;_e++)yield*xe(k+B*.62,ne-.16,.32,.36),yield .05;d.poke.value.x=k,d.poke.value.y=ne,pr=.8,me("rustle",.3);for(let _e=0;_e<1;_e+=Ge/.25)F.scale.setScalar(Ne*Mt(.01,1-_e)),yield 0;F.visible=!1,ks.on=null}function*Im(c,y){let D=vd(c,y),F=c>Ei/2?-1:1;for(let B=0;B<1;B+=Ge/1.1){D.x+=F*Ge*7,D.y-=Ge*2.1;for(let k=0;k<2;k++)gs({x:D.x+Y(-.05,.05),y:D.y+Y(-.05,.05),z:D.z,vx:F*.6,vy:-.1,vz:0,g:.1,life:.7,size:.8,c:k?13623551:16774080});yield 0}}let gl=(c,y,D,F,B)=>{for(let k=0;k<D;k++)S.add(c,y.x+Y(-F,F),y.y+Y(-F,F)*.6,y.z+Y(0,F),Y(-.4,.4),Y(-.2,.8),Y(0,.5),Y(1.2,2.4),{g:3,drag:1.5,sway:.4,...B})},Pm={tree(c,y){if(c.busy=1.6,c.swing.kick(.62),me("rustle",.5),Mi*c.snow>.3){cd(c,y,1);return}gl("leaf",y,7,.8*c.size,{g:1.6});let D=d.apples.filter(F=>F.tr===c&&F.state==="on");for(let F=0;F<2&&D.length;F++){let B=D.splice(Math.floor(vt()*D.length),1)[0];B.state="wait",B.t=.2+F*.3}!fr.s&&!xs("hen0")&&vt()<.6&&(Ui.position.copy(y),fr.s=ld(y),fr.w=.15)},pine(c,y){c.busy=1.4,c.swing.kick(.5),me("rustle",.35),Mi*c.snow>.3?cd(c,y,.8):gl("leaf",y,5,.6,{g:1.6})},pumpkin(c){c.busy=1.1,c.swing.kick(3.4),c.puff.kick(-1.6),me("thock",.5)},can(c){c.busy=1.3,c.swing.kick(2.6),me("tink",.35),fs("water")},fire(c){c.busy=.8,dd()&&fs(vt()<.5?"guitar":"roast"),$i>.1?(xr=1,me("crackle",.5),qh(16)):(c.puff.kick(-1),me("thock",.3),At(In,5,"dust",.7))},trough(c,y){c.busy=.8,fs("water"),c.puff.kick(-1.2),me("plop",.45);for(let D=0;D<14;D++)S.add("drop",y.x+Y(-.4,.4),.35,y.z,Y(-.7,.7),Y(1.2,2.4),Y(0,.7),1,{splash:!0,size:1.1})},barn(c){c.busy=1.6;let y=Mi*c.snow>.3;if(y){c.snow=0;let D=be(-3.7,2.7,-2.6);for(let F=0;F<34;F++)S.add("snow",D.x+Y(-1.6,1.4),D.y+Y(-.5,.5),D.z+Y(-.6,.4),Y(-.3,.5),Y(-.4,.3),Y(.2,1),Y(1,1.8),{size:Y(.8,2.2),g:6});me("whoosh",.4)}if(x.home&&!x.up){ta()?(Jr.add("joe"),e.woke?.("joe"),me("knock",.5),c.puff.kick(1)):(c.puff.kick(-.5),c.swing.kick(.12),ia(be(-3.6,0,-2.6),2.6,3),me("snore",.6));return}c.puff.kick(.9),me("knock",.5),!y&&vt()<.6&&me("moo",.45)}};function cd(c,y,D){c.snow=0,gl("snow",y,16,.8*D,{size:1.3,g:5,sway:0})}function hd(c){c.asleep||c.held||(c.pokes=(c.pokes||[]).filter(y=>oe-y<2.6),c.pokes.push(oe),c.pokes.length>=3?(c.pokes=[],fs("cuddle",c)):c.pokes.length===1&&Si!=="cuddle"&&!(Jn&&Jn.name==="cuddle")&&fs("feed"))}function Lm(c){if(c!==M?.thing?.b&&hd(c),!(c.lock>oe||c.held)){if(c.lock=oe+1.1,c.asleep){ta()?(Vh(c),jr(c),c===Ve[1]&&Ve.forEach(y=>{y.asleep&&(y.upAt=oe+Y(.8,2.5),Jr.add(ur(y)),e.woke?.(ur(y)))})):(c.nudge(),ia(c.pos,c.height+.05),me("snore",.3));return}jr(c),c!==M?.thing?.b&&(c.busy||A(c,0),c===Ve[1]?(c.gaze=1,c.lock=oe+1.8,c.crowTo=oe+1.1,c.sq.kick(1.6)):(c.jump(1.9),Vt(c,2)))}}function Dm(c,y){if(!Ei||!x)return"";o.updateMatrixWorld();let D=(_e,ot,Et=20)=>{let[Xt,on]=_s(_e);return ln(Xt-c,on-y)/Mt(Et,ot*_l(_e))},F=null,B=1;for(let _e of Ve){if(_e.away||_e.held)continue;let ot=D(be(_e.root.position.x,_e.root.position.y+_e.height*.5,_e.root.position.z),_e.height*.7,22);ot<B&&(B=ot,F=_e)}let k=null;for(let _e of d.pieces){if(_e.gone||_e.held)continue;let ot=be(_e.g.position.x,_e.g.position.y+_e.h,_e.g.position.z),Et=D(ot,_e.r,14),Xt=_e.r<.6;Et<1&&(!k||Xt&&k.o.r>=.6||Xt===k.o.r<.6&&Et<k.d)&&(k={o:_e,c:ot,d:Et})}if(F&&!(k&&k.o.r<.6&&k.d<B))return Lm(F),ur(F)==="hen1"?"rooster":Ve.indexOf(F)>2?"chick":"hen";if(k)return k.o.busy<=0&&Pm[k.o.kind](k.o,k.c),k.o.kind;if(Pt.visible&&D(be(gt.x,.3,gt.z),.42,18)<1)return E.tub||(me("thock",.35),J()&&fs("nap")),"bucket";if(D(d.sails.position,.95)<1)return dr<1&&(dr=9,me("whoosh",.35)),"mill";if(D(be(-2.1,1.1,-2.55),.2,18)<1)return Qr<.2&&(Qr=1,me("tink",.25)),"lantern";let ne=Wm(c,y);if(ne&&ne[1]>-7){let[_e,ot]=ne;if(cl(_e,ot)<1.1){At(be(_e,0,ot),4,"dust",.8);{let Et=Ve.filter(Xt=>!Xt.asleep&&!Xt.away&&!Xt.held&&!Xt.eat&&!M&&!ge).sort((Xt,on)=>ln(Xt.pos.x-_e,Xt.pos.z-ot)-ln(on.pos.x-_e,on.pos.z-ot))[0];Et&&(Et.go(Qe(_e,-3.4,2.4),Qe(ot,-1.3,1.6),1.1),Et.think=oe+3,Et.pecks=oe+3)}return"yard"}if(pr<.15){if(d.poke.value.set(_e,ot,0,0),pr=1,me("rustle",.35),xs("hen0")||wt.alt<-7)for(let Et=0;Et<6;Et++)S.add("fly",_e+Y(-.4,.4),.2,ot+Y(-.3,.3),Y(-.3,.3),Y(.2,.6),Y(-.2,.2),Y(2,4),{g:0,sway:.4,flat:!0});!xs("hen0")&&!ks.s&&Mi<.3?(ks.s=Cm(Cn(Q.rain>.1?["frog"]:["rabbit","rabbit","frog","hedgehog"]),Qe(_e,-4.4,4.4),Qe(ot,-2,2.3)),ks.w=.12):Mi>=.3&&gl("snow",be(_e,.2,ot),8,.3,{size:.8,sway:0})}return"grass"}if(M&&M.seen&&!M.alert&&!M.gone)return me("whoosh",.4),"miss";let ae=null,Ne=1;for(let _e of d.clouds)if(_e.visible){let ot=D(_e.position,1.9*_e.scale.x,16);ot<Ne&&(Ne=ot,ae=_e)}if(ae){let _e=ae.userData;if(!(_e.rush>.3)&&(_e.rush=2.6,(_e.sq??(_e.sq=new hs(90,5))).kick(-1.6),me("whoosh",.2),Q.rain>.1))for(let ot=0;ot<12;ot++)S.add("drop",ae.position.x+Y(-1.5,1.5),ae.position.y-.8,ae.position.z,0,-1,0,1.5,{size:4});return"cloud"}let xe=Xm();if(xe&&ln(xe[0]-c,xe[1]-y)<Mt(20,xe[2])){if(bn(pl.v)<.2){pl.kick(2.2),me("sparkle",.35);let _e=vd(xe[0],xe[1]);for(let ot=0;ot<10;ot++)gs({x:_e.x,y:_e.y,z:_e.z,vx:K(ot*.63)*2.2,vy:pt(ot*.63)*2.2,vz:0,g:0,life:.9,size:.7,c:16773296})}return wt.alt<-2?"moon":"sun"}return wt.alt<-5&&!ml.s?(ml.s=Im(c,y),ml.w=0,me("sparkle",.35)):wt.alt>=-5&&!fr.s&&(Ui.position.set(c>Ei/2?5:-5,4.4,-7),fr.s=ld(Ui.position.clone()),fr.w=0),"sky"}let Qr=0;function Nm(c){dr=zt(dr,0,.9,c),Qr=zt(Qr,0,1.4,c),pr=zt(pr,0,1.7,c),d.poke.value.z=pr*1.4,d.poke.value.w+=c,pl.step(c);for(let y of d.pieces){if(y.gone||y.held||(y.busy-=c,y.snow=cn(1,y.snow+c/45),!y.busy&&!y.swing.v))continue;y.g.rotation.z=y.turn+y.swing.step(c)*(y.kind==="tree"||y.kind==="pine"?1:.8);let D=y.puff.step(c)+(y.kind==="barn"&&x.home?K(oe*1.3)*.008:0);y.g.scale.set(y.size*(1-D*.4),y.size*(1+D),y.size*(1-D*.4))}{let y=Mi*d.house.snow;d.cap.visible=y>.12,d.cap.scale.set(1,Ae(.95,1,Qe(y)),1)}for(let y of d.clouds)y.userData.rush&&(y.userData.rush=zt(y.userData.rush,0,.7,c),y.userData.sq.step(c));for(let y of[ks,fr,ml])y.s&&ze(y,c);Ve.forEach(y=>{y.crowTo&&oe>y.crowTo?(y.crowTo=0,y.gaze=0):y.crowTo&&(y.gaze=1)}),d.apples.forEach((y,D)=>{y.t-=c;let F=y.size,B=1;if(y.state==="on"||y.state==="wait"||y.state==="grow")y.tr.g.updateWorldMatrix(!1,!1),y.pos.copy(y.on),y.tr.g.localToWorld(y.pos),y.state==="wait"&&y.t<0&&(y.state="fall",y.t=Y(12,18),y.v.set(Y(-.5,.5),.3,Y(.5,1.1))),y.state==="grow"&&(B=Qe(1+y.t/4),(y.t<-4||B>=1&&y.t>0)&&(y.state="on"),B=Qe(-y.t/4),B>=1&&(y.state="on"));else{y.v.y-=9*c,y.pos.addScaledVector(y.v,c);let k=Gr(y.pos.x,y.pos.z)+.09*F;y.pos.y<k&&(y.pos.y=k,y.v.y<-1.2&&me("thock",.12),y.v.y=y.v.y<-.8?y.v.y*-.38:0,y.v.x*=1-cn(1,c*1.4),y.v.z*=1-cn(1,c*1.4)),B=Qe(y.t),y.t<0&&(y.state="grow",y.t=0)}y.show=B*(y.tr.gone&&y.state!=="fall"?0:1)*(Mi>.4&&y.state!=="fall"?0:1),j.position.copy(y.pos),j.rotation.set(y.pos.z*8,0,-y.pos.x*8),j.scale.setScalar(Mt(.001,F*y.show)),j.updateMatrix(),d.red.setMatrixAt(D,j.matrix),j.scale.setScalar(1),j.rotation.set(0,0,0)}),d.red.instanceMatrix.needsUpdate=!0}let mr=be(-2.75,.3,-6.4),gr={on:"",up:0},xl=hn(et(Tt([0,0,0],[0,5.1,0],.04,15262940),L(ye(.08,.08,.08,fe.gold,{detail:1}),0,5.14,0)),{ink:.012});L(xl,mr.x,mr.y,mr.z),xl.visible=!1,r.add(xl);function ud(c){let y=c==="cn"?480:640,D=320,F=Object.assign(document.createElement("canvas"),{width:y,height:D}),B=F.getContext("2d"),k=(ae,Ne,xe,_e,ot,Et)=>{B.beginPath();for(let Xt=0;Xt<_e*2;Xt++){let on=Et+Xt*ht/_e,Ln=Xt%2?xe*ot:xe;B.lineTo(ae+K(on)*Ln,Ne-pt(on)*Ln)}B.closePath(),B.fill()};if(c==="cn"){B.fillStyle="#ee1c25",B.fillRect(0,0,y,D),B.fillStyle="#ffff00",k(80,80,48,5,.382,0);for(let[Ne,xe]of[[10,2],[12,4],[12,7],[10,9]])k(Ne*16,xe*16,16,5,.382,Gn(5-Ne,xe-5));return F}B.fillStyle="#00008b",B.fillRect(0,0,y,D),B.save(),B.beginPath(),B.rect(0,0,320,160),B.clip();let ne=(ae,Ne)=>{B.strokeStyle=ae,B.lineWidth=Ne,B.beginPath(),B.moveTo(0,0),B.lineTo(320,160),B.moveTo(320,0),B.lineTo(0,160),B.stroke()};ne("#fff",32),B.save(),B.beginPath();for(let[ae,Ne]of[[[160,80],[0,80],[0,160],[160,160]].slice(0,0)].filter(xe=>xe.length))B.moveTo(ae,Ne);for(let ae of[[0,80,0,160],[320,80,320,0],[160,0,0,0],[160,160,320,160]])B.moveTo(160,80),B.lineTo(ae[0],ae[1]),B.lineTo(ae[2],ae[3]),B.closePath();B.clip(),ne("#e4002b",21.4),B.restore(),B.fillStyle="#fff",B.fillRect(0,53.3,320,53.4),B.fillRect(133.3,0,53.4,160),B.fillStyle="#e4002b",B.fillRect(0,64,320,32),B.fillRect(144,0,32,160),B.restore(),B.fillStyle="#fff",k(160,240,48,7,4/9,0);for(let[ae,Ne,xe,_e]of[[480,320*5/6,320/14,7],[400,140,320/14,7],[480,320/6,320/14,7],[480+640/9,320*89/240,320/14,7],[512,320*13/24,320/24,5]])k(ae,Ne,xe,_e,_e===5?.382:4/9,0);return F}let Kn=null;function Um(c){let y=ue.sky&&ue.sky.flag||"";if(y!==gr.on&&(gr.on=y,gr.up=Bs?0:.35,Kn&&(Kn.removeFromParent(),Kn.geometry.dispose(),Kn.material.map.dispose(),Kn.material.dispose(),Kn=null),xl.visible=!!y,y)){let B=new Js(ud(y));B.colorSpace=zn,B.anisotropy=4;let k=y==="cn"?1.65:2;Kn=new It(new Pi(k,y==="cn"?1.1:1,16,4).translate(k/2,0,0),new wn({map:B,side:jt,roughness:.9,emissive:16777215,emissiveMap:B,emissiveIntensity:.22})),Kn.userData.len=k,Kn.frustumCulled=!1,r.add(Kn)}if(y&&(gr.up=cn(1,gr.up+c/14)),!Kn)return;Kn.position.set(mr.x+.04,mr.y+Ae(1.6,4.5,ui(gr.up)),mr.z);let D=Kn.geometry.attributes.position,F=Kn.userData.len;for(let B=0;B<D.count;B++){let k=D.getX(B)/F,ne=cn(1,k*1.6);D.setZ(B,K(k*7-oe*3.2)*.13*ne)}D.needsUpdate=!0,Kn.rotation.z=-.1+K(oe*.9)*.03}let Fm=[16742946,16758062,16773280].map(c=>new gn({color:c,fog:!1,toneMapped:!1})),sa=et(...[[0,0,.17,.52,0],[.09,.03,.1,.32,0],[-.09,.02,.1,.36,0],[.01,.07,.11,.36,1],[0,.11,.06,.2,2]].map(([c,y,D,F,B])=>{let k=L(new It(new $s(D,F,6).translate(0,F/2,0),Fm[B]),c,.08,y);return k.userData.r=Y(0,6),k}));L(sa,In.x,0,In.z);let Wh=L(new It(new xn(.13,1).scale(1.2,.4,1.2),new gn({color:16734750,fog:!1})),In.x,.05,In.z),fd=L(new er(16747068,0,6.5,1.35),In.x+.05,.75,In.z+.15);r.add(sa,Wh,fd);let $i=0,xr=0,Xh=()=>wt.alt<.5&&Q.rain<.15&&Q.snow<.5&&!ue.still?x.home||E.asleep&&Gh()?.3:1:0,dd=()=>Xh()===1,qh=c=>{for(let y=0;y<c;y++)S.add("spark",In.x+Y(-.1,.1),Y(.3,.5),In.z+Y(-.08,.1),Y(-.2,.2),Y(.6,1.5),Y(-.1,.1),Y(.8,1.8),{g:-.1,sway:.5,drag:.6})};function Om(c){$i=Bs?zt($i,Xh(),1.2,c):Xh(),xr=zt(xr,0,2,c);let y=$i>.03;sa.visible=$i>.36,Wh.visible=y,R.visible=y;let D=.88+K(oe*11)*.06+K(oe*17.3)*.05;sa.children.forEach((F,B)=>{let k=oe*(5+B*.7)+F.userData.r,ne=Qe(($i-.3)/.7)*(1+xr*.5);F.scale.set(ne*(1+K(k*1.3)*.12),ne*(.9+K(k*1.9)*.2),ne),F.rotation.set(0,k*.2,K(k)*.13-Q.wind*.2)}),Wh.scale.setScalar(.85+D*.15),fd.intensity=$i*D*(7+xr*5),R.material.opacity=$i*D*(.5+xr*.2),sa.visible&&(vt()<c*4&&qh(1),vt()<c*.35&&me("crackle",.15))}let pd=new at(8359167),zm=new at(5924040),km=new at(16753958),Bm=be(-.3,.37,-.88),Hm=m.color.clone(),yr={sky:f.color.clone(),earth:f.groundColor.clone(),sun:u.color.clone()},_r=0,ys=new at,md=new at,wt={power:3,fill:1.5,front:.95,dir:be(-4,8,6),evil:0,dark:0,alt:45},Bs=!1;function gd(c){let y=ue.sky||ll,D=Bs?1-Math.exp(-1.6*c):1,F=ue.caught||ue.stage===3?"evil":ue.stage===2?"hungry":"";wt.alt=Ae(wt.alt,Qe(y.alt,-18,62),D);let B=(y.az??(y.south?90-180*y.track:90+180*y.track))*ht/180,k=K(B)>.001,ne=Jf[k?"am":"pm"],ae=0;for(;ae<ne.length-2&&wt.alt>ne[ae+1].alt;)ae++;let Ne=ne[ae],xe=ne[ae+1],_e=Qe((wt.alt-Ne.alt)/(xe.alt-Ne.alt)),[ot,Et]=R2[F]||[md,0],Xt=Qe((Q.cloud-.35)/.65),on=Qe((wt.alt+4)/5),Ln=Qe((-wt.alt-2)/7),Mr=.5-.5*pt(y.moon*ht*2),Qn=(Dn,El,Tl,Al=1)=>{ys.copy(Ne[El]).lerp(xe[El],_e);let Sr=ys.r*.3+ys.g*.55+ys.b*.15;ys.lerp(md.setRGB(Sr*.62,Sr*.68,Sr*.77),Xt*Tl),Et&&ys.lerp(ot,Et*Al*(.45+.55*Mt(on,.25))),Dn.lerp(ys,D)};Qn(l.top.value,"top",.75,.8),Qn(l.mid.value,"mid",.75),Qn(l.low.value,"low",.8),Qn(l.sunC.value,"sun",0,0),Qn(yr.sky,"sky",.5,.5),Qn(yr.earth,"earth",.5,.4),Qn(yr.sun,"sun",.7,.5),Qn(r.fog.color,"fog",.7,.7),wt.power=Ae(wt.power,Ae(Ne.power,xe.power,_e)*(1-Xt*.6-Q.rain*.15)*Ae(1,.72+.5*Mr,Ln),D),wt.fill=Ae(wt.fill,Ae(Ne.fill,xe.fill,_e)*(1-Q.rain*.08),D),wt.front=Ae(wt.front,Ae(Ne.front,xe.front,_e),D);let to=wt.alt*ht/180,no=Math.exp(-((wt.alt/7)**2));wt.alt>-4.5?tn.set(pt(to)*pt(B),Mt(.28,K(to)),pt(to)*K(B)):tn.set(.1,.74,-.66);let bl=!k;bl&&wt.alt>-4.5&&tn.lerp(Bm,Eh.smoothstep(40-wt.alt,0,25)),wt.rising=k,wt.dir.lerp(tn.normalize().multiplyScalar(11),D),u.intensity=wt.power+X*2,f.intensity=wt.fill+X*1.6+Ko*.5,m.intensity=wt.front;let bd=bl?1-Xt*Xt:0,la=bd*.95*Math.exp(-((wt.alt/9)**2))*Qe((wt.alt+5)/5),wd=Qe((wt.alt+.6)/2.4);_r=bd*no*Qe((wt.alt+6.5)/5);let Zm=k?0:Qe(-wt.alt/3),Ed=bl?Qe((wt.alt+7)/3):0;f.color.copy(yr.sky).lerp(pd,.75*la),f.groundColor.copy(yr.earth).lerp(zm,.7*la),m.color.copy(Hm).lerp(pd,.3*la).lerp(yr.sky,.8*Zm),u.color.copy(yr.sun).lerp(km,.6*la),m.intensity*=1+.55*_r,f.intensity*=Ae(1,Ae(1.25,1,wd),Ed)*(1+.14*_r),u.intensity*=Ae(1,Ae(.12,(1+1.3*_r)*(1+.55*la),wd),Ed),u.position.copy(wt.dir).multiplyScalar(1.7),l.sunAt.value.set(bl?wt.alt*.004-.2:Qe(pt(B)*.08,-.035,.035)-.005,(wt.alt+1)*.0155-.068,k?1:-1),l.moonAt.value.set(0,.092,-1),l.dusk.value=k?0:no,l.day.value=on,l.night.value=k?Ln:Qe((-wt.alt-4.5)/8),l.clear.value=(1-Xt*.94)*(1-Q.fog*.95);for(let Dn of["low","mid","top"])Q.fog>.02&&l[Dn].value.lerp(r.fog.color,Q.fog*(Dn==="top"?.6:.95));l.phase.value=y.moon,l.pulse.value=1+Mt(-.3,pl.x),l.south.value=y.south?-1:1,l.time.value=oe,l.flash.value=X,l.moonlight.value=Mr;let io=Mt(Ln,Xt*.35),wl=.94+K(oe*9)*.03+K(oe*23)*.02;g.intensity=(11*io+Qr*14)*wl,T.intensity=4.2*Ln+Xt*.8;{let Dn=x.home?E.pos:x.pos;T.position.set(Dn.x+.25,1.55,Dn.z+1.5)}w.material.color.setRGB(Ae(.45,1,io),Ae(.4,.8,io),Ae(.35,.42,io)),_.material.opacity=zt(_.material.opacity,io*(x.home?.6:1),3,c),C.forEach(Dn=>{Dn.material.opacity=_.material.opacity*Dn.userData.k*wl}),Mi=Bs?zt(Mi,y.cover||0,.8,c):y.cover||0,d.grassMat.emissive.setRGB(.5,.56,.64).multiplyScalar(Mi*Ae(.3,1,on)),wt.evil=Ae(wt.evil,F==="evil"?1:0,D),p.color.set(16753736).lerp(ys.set(16738890),wt.evil),p.intensity=(wt.evil*4.5+(1-wt.evil)*io*(x.home?3:6.5))*wl,L(p,-3.75,1.7,-2.1),M&&M.beam>.02&&(p.color.set(10354632),p.intensity=M.beam*9*wl,p.position.set(M.pos.x,1.2,M.pos.z));{let Dn=11.4*((e.debug?.far??rl)-1);r.fog.near=Ae(13,7,Q.fog)+Dn,r.fog.far=Ae(Ae(46,34,Q.rain),17,Q.fog)+Dn}Xf.color.set(16777215).lerp(l.sunC.value,no*.55).lerp(ys.set(7766170),Xt*.8).multiplyScalar(Ae(.3,1,on)),Xf.emissive.copy(l.mid.value).multiplyScalar(Ae(.5,.75,on)),d.clouds.forEach((Dn,El)=>{let Tl=Qe((Q.cloud*11+(Q.cloud>.08?1:0)-El)*1.5);Dn.visible=Tl>.02;{let Al=Dn.userData.sq?Dn.userData.sq.x:0,Sr=Dn.userData.s*Mt(.01,Tl)*(1+Xt*.35);Dn.scale.set(Sr*(1-Al*.6),Sr*(1+Al),Sr)}})}let Ei=0,ra=0,vr=cn(2,devicePixelRatio||1),ri=null,Yh=!1,I2=1;function xd(){let c=i.clientWidth,y=i.clientHeight;!c||!y||c===Ei&&y===ra||(Ei=c,ra=y,s.setPixelRatio(vr),s.setSize(c,y,!1),ri&&yd(c,y),o.aspect=c/y,o.updateProjectionMatrix())}let yd=(c,y)=>{ri.size(c*vr,y*vr),ri.u.wide.value=1.8*vr},Gm=()=>{if(_r<.03||Yh)return ri?.dispose(),ri=null,s.render(r,o);if(!ri){if(!s.extensions.has("EXT_color_buffer_float")&&!s.extensions.has("EXT_color_buffer_half_float"))return Yh=!0,s.render(r,o);ri=C2(s);let c=s.getSize(new Se);yd(c.x,c.y)}Fn.copy(l.sunAt.value).normalize().multiplyScalar(40).add(o.position).project(o),ri.u.sunP.value.set((Fn.x+1)/2,(Fn.y+1)/2),ri.u.k.value=.75*_r,ri.u.haze.value=.16*_r,ri.render(r,o)},P2=()=>({man:x,chad:E,hens:Ve,farm:d,now:wt,air:Q,sky:l,time:oe,st:ue,u:M,bits:S,snowOn:Mi,flash:X,wet:$,puddles:q,glowing:zs,rocket:Zt,alarm:wi,flag:gr,flagPicture:ud,POLE:mr,CAMP:In,SEAT:si,tub:Pt,cage:G,critter:ks,animals:Kr,sparrow:Ui,saucer:dn,pilot:qi,rain:N,snow:V,dream:jn,blaze:xr,rising:wt.rising,fire:$i,hungry:ue.stage===2,nest:U,egg:H,pet:fn,lamp:cn(1,w.material.color.r-.45+Qr),pane:_.material.opacity,shake:(bt?K(oe*70)*bt*8:0)+pt(Ze*53)*Ee*Ee*5,sway:K(Ze*61)*Ee*Ee*6,hurt:Os.c,empty:Vm}),Zh=be(),yl=new Pr,_d=(c,y)=>yl.setFromCamera(new Se(c/Ei*2-1,1-y/ra*2),o),Vm=!1,_s=c=>(Zh.copy(c).project(o),[(Zh.x+1)*.5*Ei,(1-Zh.y)*.5*ra]),_l=c=>ra*.5/(Math.tan(o.fov*ht/360)*o.position.distanceTo(c)),Wm=(c,y)=>{_d(c,y);let D=yl.ray.origin,F=yl.ray.direction,B=F.y<-.001?-D.y/F.y:99;return B<40?[D.x+F.x*B,D.z+F.z*B]:null},vd=(c,y)=>(_d(c,y),yl.ray.at(24,be())),Xm=()=>{if(wt.alt>=-2&&l.sunAt.value.z>=0)return null;let c=be().copy(wt.alt<-2?l.moonAt.value:l.sunAt.value).normalize().multiplyScalar(60).add(o.position);return[..._s(c),3*_l(c)]},Jh=(c,y,D,F)=>{let[B,k]=_s(be(c,y,D));return{x:B,y:k,h:k-_s(be(c,F,D))[1]}};function vl(c){if(xd(),Ze+=c,Ee=ue.calm?0:Mt(0,Ee-c*2.4),ue.calm&&(bt=0,X=cn(X,.2)),cm(c),pe>0){pe-=c;return}if(Le>0&&(Le-=c,c*=.35),Ge=c,oe+=c,lt&&!ue.still){let k=0;for(typeof Ce=="number"&&(Ce-=c);k++<4&&(typeof Ce=="function"?Ce():Ce<=0)&&(Ce=lt.next().value??0,Ce!==0););}[E,...Ve].forEach((k,ne)=>{ym(k,ne,c),k.faceH!==void 0&&!k.busy&&(k.h=Ns(k.h,k.faceH,7,c)),k.busy&&(k.faceH=void 0)}),rn?(E.pos.set(.45,0,.45),E.goal=null,E.shake=E.asleep?0:.6,vt()<c*.5&&E.jump(1.5)):E.shake=0,x.faceH!==void 0&&!x.busy&&(x.h=Ns(x.h,x.faceH,7,c)),x.busy&&(x.faceH=void 0),Tm(c),Nm(c),_m(),$e().forEach(k=>{!k.held&&!k.seated&&ea(k.pos,In,.55)}),x.seat||(ea(x.pos,In,.52),ea(x.pos,si,.34)),Om(c),Pt.visible&&ea(x.pos,gt,.66),E.seated&&vm(),x.update(c,oe);{let k=Ae(1,.66,Qe((-1.2-x.pos.z)/1.7));x.root.scale.setScalar(k),x.root.visible=!x.home}if(x.shiver>0?(x.shiver-=c,x.chest.scale.set(1+K(oe*17)*.015,1,1+K(oe*17)*.035)):x.chest.scale.setScalar(1),$e().forEach(k=>k.update(c,oe)),fn&&fn.held){fn.lift=cn(1,Mt(0,(fn.lift||0)+c*(fn.lower?-1.8:1.8)));let k=ui(fn.lift),ne=cn(1,.72/fn.height),ae=x.world(.03,.02,.4);x.root.updateMatrixWorld(!0),fn.root.position.lerpVectors(fn.pos,ae,k),fn.root.scale.setScalar(fn.scale*Ae(1,ne,k)),fn.root.rotation.set(-.12*k,x.h+.35*k,x.torso.rotation.z*1.2*k)}fn!==E&&E.root.scale.setScalar(zt(E.root.scale.x,E.scale,6,c)),G.position.y=St,S.update(c),d.wind.value+=c*(.7+Q.wind*2.4),d.sails.rotation.z=d.sails.rotation.z-c*(.35+Q.wind*3.2+dr),d.clouds.forEach((k,ne)=>{k.position.x+=c*(.05+Q.wind*.35+ne*.01+(k.userData.rush||0)),k.position.x>24&&(k.position.x=-24)});let y=H;y.rotation.z=ue.loot?K(oe*13)*.13*Mt(0,K(oe*2.2)):0,y.position.y=ue.loot?bn(K(oe*3))*.1:0,vt()<c*(ue.loot?5:.7)&&S.add("star",2.75+Y(-.35,.35),Y(.35,.85),1.4,0,Y(.1,.35),0,.8,{g:0,size:Y(.35,.8),flat:!0}),Um(c),dm(c),ke(c),xm(c),gd(c),vt()<c*.07&&!ge&&!xs("hen0")&&me("cluck",.22),wt.alt<-7&&Q.rain<.05&&Q.snow<.05&&vt()<c*3&&S.add("fly",Y(-5,5),Y(.15,.9),Y(-2.5,2.4),Y(-.15,.15),Y(-.03,.12),Y(-.1,.1),Y(2.5,5),{g:0,sway:.35,flat:!0,spin:1}),st=zt(st,Bt,1.8,c),ft=zt(ft,Qe(((x.home?0:x.pos.x)+E.pos.x)/2,-1.2,1.2),1.2,c),bt=Mt(0,bt-c);let D=bt?K(oe*70)*bt*.12:0,F=Qe((o.aspect-1.5)/1.6),B=e.debug?.far??rl;o.fov=Ae(26,20.5,st),o.position.set((ue.calm?0:K(oe*.12)*.35)+ft*Ae(.25,.7,st),Ae(2.4+(B-1)*1.6,2.2,st)+D,Ae(11.4*B,11.4,st)-F*.6),o.lookAt(ft*Ae(.35,.95,st)+D,Ae(1.74+(B-1)*1.9,1.3,st),0),o.updateProjectionMatrix(),h.position.copy(o.position)}let qm=0,oa=0,Ml=0,aa=0,eo=0,Md=!1;function Sl(){if(Ee){let c=Ee*Ee;o.rotateZ(K(Ze*47)*c*.02),o.translateX(K(Ze*61)*c*.16),o.translateY(pt(Ze*53)*c*.13)}Gm(),qm++%2===0&&e.layout({hero:Jh(E.root.position.x,E.root.position.y,E.root.position.z,E.root.position.y+E.height),man:x.home?null:Jh(x.pos.x,0,x.pos.z,x.down>.5?.7:2.05*x.root.scale.x),ufo:M&&M.seen&&!M.alert&&!M.gone?(c=>({x:c[0],y:c[1]+c[3],w:c[2]*2,h:c[3]*2}))(ed(M.pos)):null,chest:Jh(2.75,0,1.2,.85)})}function Sd(c){if(Md)return;if(Ml=requestAnimationFrame(Sd),e.paused()){oa=0;return}let y=oa?(c-oa)/1e3:.016;if(!ue.still&&!(oa&&y<.0145)){oa=c;for(let D=cn(.1,y);D>.001;D-=.05)vl(cn(.05,D));Sl(),y<.2&&(aa=aa*.96+y*.04,++eo>90&&aa>.026&&vr>1?(vr=Mt(1,vr-.35),Ei=0,eo=0):eo>200&&aa>.03&&ri?(Yh=!0,eo=0):eo>200&&aa>.036&&u.shadow.mapSize.x>1024&&(u.shadow.mapSize.set(1024,1024),u.shadow.map?.dispose(),u.shadow.map=null,eo=0))}}let Ym=new Promise(c=>t.addEventListener("webglcontextlost",y=>{y.preventDefault(),c()}));return{canvas:t,lost:Ym,set(c){let y=ue.stage,D=ue.caught,F=c.form,B=c.sky?.hat||"",k=c.outfit||"";Object.assign(ue,{chase:c.chase,loot:c.loot,still:c.still,calm:!!c.calm,ufo:!!c.ufo,show:c.show||0,sky:c.sky?{...ll,...c.sky}:null}),(F!==ue.form||B!==ue.hat||k!==ue.outfit)&&(ue.form=F,ue.hat=B,ue.outfit=k,vn(F),rn&&A(E,.2)),typeof c.hour=="number"&&(ue.hour=c.hour),c.awake&&c.awake.forEach(ae=>Jr.add(ae));let ne=c.caught?3:c.stage;if(ue.caught=c.caught,ne!==y||c.caught!==D){ue.stage=ne;let ae=!x;(!x||x.stage!==ne)&&Nt(ne),ae&&x.pos.set(-1.6,0,.4),c.caught&&(ae||c.still)?(rn=!0,G.visible=!0,G.position.set(.45,0,.45),St=0,E.h=.2):c.still&&(rn=!1,G.visible=!1),ae&&Sm(),bi()}if(Yt(c.gone,c.still),ue.still&&(x.h=.45,x.hold(...ue.caught?["key"]:[["bowl"],["spoon"],["pan","knife"]][ne-1]),x.do(["bowl","rub","idle"][ne-1],["laugh","hungry","evilgrin"][ne-1]),Ml)){for(let ae=0;ae<30;ae++)vl(.05);Sl()}},ufoTap:hm,tap:Dm,poke:()=>hd(E),asleep:()=>!!(E&&E.asleep),heroTap(){if(E.asleep){ta()?(Vh(E),jr(E)):(E.nudge(),ia(E.pos,E.height+.1,2),me("snore",.5));return}jr(E),E.seated&&E.sq.kick(1.2),E.held||(E.jump(2.5),At(E.pos,5,"star")),E.joy=1,Ie(E.pos,E.height+.15),setTimeout(()=>{E.held||(E.joy=0)},900)},start(){xd();for(let c=0;c<(ue.still?30:1);c++)vl(.03);Sl(),Ml=requestAnimationFrame(Sd),i.appendChild(t)},destroy(){Md=!0,cancelAnimationFrame(Ml),t.remove(),ri?.dispose(),r.traverse(c=>{c.geometry?.dispose()}),s?.dispose(),s?.forceContextLoss()},picture(c,y,D,F){let B=r.children.map(Ne=>[Ne,Ne.visible]),k=new Wn(21.5,y/D,.5,90),ne=c!=="farm";if(this.set({form:4,stage:ne?c:1,caught:!1,chase:0,loot:!1,still:!0}),ne){x.pos.set(0,0,0),x.h=[.35,.3,.45][c-1],c===3&&x.do("chase","rage"),Bs=!1;for(let Ne=0;Ne<60;Ne++)x.look=null,x.pos.set(0,0,0),x.goal=null,oe=3,x.blink=2,Ge=.03,x.update(.03,oe)}Bs=!1,ue.stage=1,ke(1),gd(1),r.children.forEach(Ne=>{Ne.isLight||(Ne.visible=ne?Ne===x.root:Ne===h||Ne===d.root)}),ne?(k.position.set(0,1.35,7),k.lookAt(0,1.14,0)):(k.fov=26,k.position.set(0,2.4+(rl-1)*1.6,11.4*rl),k.lookAt(0,1.74+(rl-1)*1.9,0)),k.updateProjectionMatrix(),s.setPixelRatio(1),s.setSize(y,D,!1),ne&&(r.fog.near=80,r.fog.far=90),s.setClearColor(0,0),s.render(r,k);let ae=t.toDataURL(F,.9);return B.forEach(([Ne,xe])=>{Ne.visible=xe}),Ei=0,ae},advance:vl,draw:Sl,get state(){return{alarm:wi,doing:Si,pet:fn,fire:$i,sun:u.position,sunAt:l.sunAt.value,farm:d,critter:ks,awake:Jr,touches:(c,y)=>(o.updateMatrixWorld(),td(c,y)),snowOn:Mi,apples:d.apples,line:De,where:c=>(o.updateMatrixWorld(),_s(c)),man:x,chad:E,hens:Ve,st:ue,u:M,get rocket(){return Zt},glowing:zs,golden:!!ri,warm:u.color,shade:f.color,mid:l.mid.value,info:s?s.info.render:null}}}}export{rw as mount};
