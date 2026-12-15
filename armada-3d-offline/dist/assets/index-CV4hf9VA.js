(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=t(i);fetch(i.href,r)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Fo="180",On={ROTATE:0,DOLLY:1,PAN:2},Ei={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},wc=0,ha=1,Ac=2,Il=1,Nl=2,bn=3,zn=0,Ft=1,zt=2,Bn=0,wi=1,da=2,ua=3,fa=4,Rc=5,Jn=100,Cc=101,Pc=102,Dc=103,Lc=104,Uc=200,Ic=201,Nc=202,Fc=203,zr=204,Hr=205,Oc=206,Bc=207,kc=208,zc=209,Hc=210,Vc=211,Gc=212,Wc=213,jc=214,Vr=0,Gr=1,Wr=2,Ci=3,jr=4,Xr=5,$r=6,qr=7,Fl=0,Xc=1,$c=2,kn=0,qc=1,Yc=2,Kc=3,Ol=4,Zc=5,Jc=6,Qc=7,Bl=300,Pi=301,Di=302,Yr=303,Kr=304,Ys=306,Gs=1e3,ei=1001,Zr=1002,nn=1003,eh=1004,ds=1005,cn=1006,er=1007,ti=1008,mn=1009,kl=1010,zl=1011,$i=1012,Oo=1013,ii=1014,wn=1015,ns=1016,Bo=1017,ko=1018,qi=1020,Hl=35902,Vl=35899,Gl=1021,Wl=1022,tn=1023,Yi=1026,Ki=1027,jl=1028,zo=1029,Xl=1030,Ho=1031,Vo=1033,Bs=33776,ks=33777,zs=33778,Hs=33779,Jr=35840,Qr=35841,eo=35842,to=35843,no=36196,io=37492,so=37496,ro=37808,oo=37809,ao=37810,lo=37811,co=37812,ho=37813,uo=37814,fo=37815,po=37816,mo=37817,go=37818,_o=37819,vo=37820,xo=37821,Mo=36492,yo=36494,So=36495,bo=36283,Eo=36284,To=36285,wo=36286,th=3200,nh=3201,$l=0,ih=1,Fn="",It="srgb",Li="srgb-linear",Ws="linear",Qe="srgb",ci=7680,pa=519,sh=512,rh=513,oh=514,ql=515,ah=516,lh=517,ch=518,hh=519,ma=35044,ga="300 es",hn=2e3,js=2001;class oi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const i=n[e];if(i!==void 0){const r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}}const Ct=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let _a=1234567;const ji=Math.PI/180,Zi=180/Math.PI;function Ni(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ct[s&255]+Ct[s>>8&255]+Ct[s>>16&255]+Ct[s>>24&255]+"-"+Ct[e&255]+Ct[e>>8&255]+"-"+Ct[e>>16&15|64]+Ct[e>>24&255]+"-"+Ct[t&63|128]+Ct[t>>8&255]+"-"+Ct[t>>16&255]+Ct[t>>24&255]+Ct[n&255]+Ct[n>>8&255]+Ct[n>>16&255]+Ct[n>>24&255]).toLowerCase()}function He(s,e,t){return Math.max(e,Math.min(t,s))}function Go(s,e){return(s%e+e)%e}function dh(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function uh(s,e,t){return s!==e?(t-s)/(e-s):0}function Xi(s,e,t){return(1-t)*s+t*e}function fh(s,e,t,n){return Xi(s,e,1-Math.exp(-t*n))}function ph(s,e=1){return e-Math.abs(Go(s,e*2)-e)}function mh(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function gh(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function _h(s,e){return s+Math.floor(Math.random()*(e-s+1))}function vh(s,e){return s+Math.random()*(e-s)}function xh(s){return s*(.5-Math.random())}function Mh(s){s!==void 0&&(_a=s);let e=_a+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function yh(s){return s*ji}function Sh(s){return s*Zi}function bh(s){return(s&s-1)===0&&s!==0}function Eh(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Th(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function wh(s,e,t,n,i){const r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),d=r((e-n)/2),u=o((e-n)/2),p=r((n-e)/2),g=o((n-e)/2);switch(i){case"XYX":s.set(a*h,c*d,c*u,a*l);break;case"YZY":s.set(c*u,a*h,c*d,a*l);break;case"ZXZ":s.set(c*d,c*u,a*h,a*l);break;case"XZX":s.set(a*h,c*g,c*p,a*l);break;case"YXY":s.set(c*p,a*h,c*g,a*l);break;case"ZYZ":s.set(c*g,c*p,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function bi(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Lt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const Ai={DEG2RAD:ji,RAD2DEG:Zi,generateUUID:Ni,clamp:He,euclideanModulo:Go,mapLinear:dh,inverseLerp:uh,lerp:Xi,damp:fh,pingpong:ph,smoothstep:mh,smootherstep:gh,randInt:_h,randFloat:vh,randFloatSpread:xh,seededRandom:Mh,degToRad:yh,radToDeg:Sh,isPowerOfTwo:bh,ceilPowerOfTwo:Eh,floorPowerOfTwo:Th,setQuaternionFromProperEuler:wh,normalize:Lt,denormalize:bi};class Ae{constructor(e=0,t=0){Ae.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=He(this.x,e.x,t.x),this.y=He(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=He(this.x,e,t),this.y=He(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(He(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(He(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class si{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],d=n[i+3];const u=r[o+0],p=r[o+1],g=r[o+2],_=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=d;return}if(a===1){e[t+0]=u,e[t+1]=p,e[t+2]=g,e[t+3]=_;return}if(d!==_||c!==u||l!==p||h!==g){let m=1-a;const f=c*u+l*p+h*g+d*_,M=f>=0?1:-1,E=1-f*f;if(E>Number.EPSILON){const A=Math.sqrt(E),R=Math.atan2(A,f*M);m=Math.sin(m*R)/A,a=Math.sin(a*R)/A}const v=a*M;if(c=c*m+u*v,l=l*m+p*v,h=h*m+g*v,d=d*m+_*v,m===1-a){const A=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=A,l*=A,h*=A,d*=A}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,r,o){const a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],d=r[o],u=r[o+1],p=r[o+2],g=r[o+3];return e[t]=a*g+h*d+c*p-l*u,e[t+1]=c*g+h*u+l*d-a*p,e[t+2]=l*g+h*p+a*u-c*d,e[t+3]=h*g-a*d-c*u-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),d=a(r/2),u=c(n/2),p=c(i/2),g=c(r/2);switch(o){case"XYZ":this._x=u*h*d+l*p*g,this._y=l*p*d-u*h*g,this._z=l*h*g+u*p*d,this._w=l*h*d-u*p*g;break;case"YXZ":this._x=u*h*d+l*p*g,this._y=l*p*d-u*h*g,this._z=l*h*g-u*p*d,this._w=l*h*d+u*p*g;break;case"ZXY":this._x=u*h*d-l*p*g,this._y=l*p*d+u*h*g,this._z=l*h*g+u*p*d,this._w=l*h*d-u*p*g;break;case"ZYX":this._x=u*h*d-l*p*g,this._y=l*p*d+u*h*g,this._z=l*h*g-u*p*d,this._w=l*h*d+u*p*g;break;case"YZX":this._x=u*h*d+l*p*g,this._y=l*p*d+u*h*g,this._z=l*h*g-u*p*d,this._w=l*h*d-u*p*g;break;case"XZY":this._x=u*h*d-l*p*g,this._y=l*p*d-u*h*g,this._z=l*h*g+u*p*d,this._w=l*h*d+u*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],d=t[10],u=n+a+d;if(u>0){const p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(o-i)*p}else if(n>a&&n>d){const p=2*Math.sqrt(1+n-a-d);this._w=(h-c)/p,this._x=.25*p,this._y=(i+o)/p,this._z=(r+l)/p}else if(a>d){const p=2*Math.sqrt(1+a-n-d);this._w=(r-l)/p,this._x=(i+o)/p,this._y=.25*p,this._z=(c+h)/p}else{const p=2*Math.sqrt(1+d-n-a);this._w=(o-i)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(He(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+i*l-r*c,this._y=i*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,r=this._z,o=this._w;let a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const p=1-t;return this._w=p*o+t*this._w,this._x=p*n+t*this._x,this._y=p*i+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),d=Math.sin((1-t)*h)/l,u=Math.sin(t*h)/l;return this._w=o*d+this._w*u,this._x=n*d+this._x*u,this._y=i*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class T{constructor(e=0,t=0,n=0){T.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(va.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(va.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*i-a*n),h=2*(a*t-r*i),d=2*(r*n-o*t);return this.x=t+c*l+o*d-a*h,this.y=n+c*h+a*l-r*d,this.z=i+c*d+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=He(this.x,e.x,t.x),this.y=He(this.y,e.y,t.y),this.z=He(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=He(this.x,e,t),this.y=He(this.y,e,t),this.z=He(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(He(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return tr.copy(this).projectOnVector(e),this.sub(tr)}reflect(e){return this.sub(tr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(He(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const tr=new T,va=new si;class Be{constructor(e,t,n,i,r,o,a,c,l){Be.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l)}set(e,t,n,i,r,o,a,c,l){const h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],d=n[7],u=n[2],p=n[5],g=n[8],_=i[0],m=i[3],f=i[6],M=i[1],E=i[4],v=i[7],A=i[2],R=i[5],P=i[8];return r[0]=o*_+a*M+c*A,r[3]=o*m+a*E+c*R,r[6]=o*f+a*v+c*P,r[1]=l*_+h*M+d*A,r[4]=l*m+h*E+d*R,r[7]=l*f+h*v+d*P,r[2]=u*_+p*M+g*A,r[5]=u*m+p*E+g*R,r[8]=u*f+p*v+g*P,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+i*r*l-i*o*c}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],d=h*o-a*l,u=a*c-h*r,p=l*r-o*c,g=t*d+n*u+i*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=d*_,e[1]=(i*l-h*n)*_,e[2]=(a*n-i*o)*_,e[3]=u*_,e[4]=(h*t-i*c)*_,e[5]=(i*r-a*t)*_,e[6]=p*_,e[7]=(n*c-l*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-i*l,i*c,-i*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(nr.makeScale(e,t)),this}rotate(e){return this.premultiply(nr.makeRotation(-e)),this}translate(e,t){return this.premultiply(nr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const nr=new Be;function Yl(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Xs(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Ah(){const s=Xs("canvas");return s.style.display="block",s}const xa={};function Ji(s){s in xa||(xa[s]=!0,console.warn(s))}function Rh(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const Ma=new Be().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ya=new Be().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ch(){const s={enabled:!0,workingColorSpace:Li,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Qe&&(i.r=Rn(i.r),i.g=Rn(i.g),i.b=Rn(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Qe&&(i.r=Ri(i.r),i.g=Ri(i.g),i.b=Ri(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Fn?Ws:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return Ji("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return Ji("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Li]:{primaries:e,whitePoint:n,transfer:Ws,toXYZ:Ma,fromXYZ:ya,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:It},outputColorSpaceConfig:{drawingBufferColorSpace:It}},[It]:{primaries:e,whitePoint:n,transfer:Qe,toXYZ:Ma,fromXYZ:ya,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:It}}}),s}const $e=Ch();function Rn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ri(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let hi;class Ph{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{hi===void 0&&(hi=Xs("canvas")),hi.width=e.width,hi.height=e.height;const i=hi.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=hi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Xs("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Rn(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Rn(t[n]/255)*255):t[n]=Rn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Dh=0;class Wo{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Dh++}),this.uuid=Ni(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(ir(i[o].image)):r.push(ir(i[o]))}else r=ir(i);n.url=r}return t||(e.images[this.uuid]=n),n}}function ir(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Ph.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Lh=0;const sr=new T;class Ot extends oi{constructor(e=Ot.DEFAULT_IMAGE,t=Ot.DEFAULT_MAPPING,n=ei,i=ei,r=cn,o=ti,a=tn,c=mn,l=Ot.DEFAULT_ANISOTROPY,h=Fn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Lh++}),this.uuid=Ni(),this.name="",this.source=new Wo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ae(0,0),this.repeat=new Ae(1,1),this.center=new Ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Be,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(sr).x}get height(){return this.source.getSize(sr).y}get depth(){return this.source.getSize(sr).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Bl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Gs:e.x=e.x-Math.floor(e.x);break;case ei:e.x=e.x<0?0:1;break;case Zr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Gs:e.y=e.y-Math.floor(e.y);break;case ei:e.y=e.y<0?0:1;break;case Zr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Ot.DEFAULT_IMAGE=null;Ot.DEFAULT_MAPPING=Bl;Ot.DEFAULT_ANISOTROPY=1;class tt{constructor(e=0,t=0,n=0,i=1){tt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r;const c=e.elements,l=c[0],h=c[4],d=c[8],u=c[1],p=c[5],g=c[9],_=c[2],m=c[6],f=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const E=(l+1)/2,v=(p+1)/2,A=(f+1)/2,R=(h+u)/4,P=(d+_)/4,L=(g+m)/4;return E>v&&E>A?E<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(E),i=R/n,r=P/n):v>A?v<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(v),n=R/i,r=L/i):A<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(A),n=P/r,i=L/r),this.set(n,i,r,t),this}let M=Math.sqrt((m-g)*(m-g)+(d-_)*(d-_)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(d-_)/M,this.z=(u-h)/M,this.w=Math.acos((l+p+f-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=He(this.x,e.x,t.x),this.y=He(this.y,e.y,t.y),this.z=He(this.z,e.z,t.z),this.w=He(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=He(this.x,e,t),this.y=He(this.y,e,t),this.z=He(this.z,e,t),this.w=He(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(He(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Uh extends oi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:cn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new tt(0,0,e,t),this.scissorTest=!1,this.viewport=new tt(0,0,e,t);const i={width:e,height:t,depth:n.depth},r=new Ot(i);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:cn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const i=Object.assign({},e.textures[t].image);this.textures[t].source=new Wo(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ri extends Uh{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Kl extends Ot{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=nn,this.minFilter=nn,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Ih extends Ot{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=nn,this.minFilter=nn,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class is{constructor(e=new T(1/0,1/0,1/0),t=new T(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Zt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Zt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Zt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Zt):Zt.fromBufferAttribute(r,o),Zt.applyMatrix4(e.matrixWorld),this.expandByPoint(Zt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),us.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),us.copy(n.boundingBox)),us.applyMatrix4(e.matrixWorld),this.union(us)}const i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Zt),Zt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Bi),fs.subVectors(this.max,Bi),di.subVectors(e.a,Bi),ui.subVectors(e.b,Bi),fi.subVectors(e.c,Bi),Pn.subVectors(ui,di),Dn.subVectors(fi,ui),Wn.subVectors(di,fi);let t=[0,-Pn.z,Pn.y,0,-Dn.z,Dn.y,0,-Wn.z,Wn.y,Pn.z,0,-Pn.x,Dn.z,0,-Dn.x,Wn.z,0,-Wn.x,-Pn.y,Pn.x,0,-Dn.y,Dn.x,0,-Wn.y,Wn.x,0];return!rr(t,di,ui,fi,fs)||(t=[1,0,0,0,1,0,0,0,1],!rr(t,di,ui,fi,fs))?!1:(ps.crossVectors(Pn,Dn),t=[ps.x,ps.y,ps.z],rr(t,di,ui,fi,fs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Zt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Zt).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(vn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),vn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),vn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),vn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),vn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),vn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),vn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),vn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(vn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const vn=[new T,new T,new T,new T,new T,new T,new T,new T],Zt=new T,us=new is,di=new T,ui=new T,fi=new T,Pn=new T,Dn=new T,Wn=new T,Bi=new T,fs=new T,ps=new T,jn=new T;function rr(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){jn.fromArray(s,r);const a=i.x*Math.abs(jn.x)+i.y*Math.abs(jn.y)+i.z*Math.abs(jn.z),c=e.dot(jn),l=t.dot(jn),h=n.dot(jn);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const Nh=new is,ki=new T,or=new T;class ss{constructor(e=new T,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Nh.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ki.subVectors(e,this.center);const t=ki.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(ki,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(or.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ki.copy(e.center).add(or)),this.expandByPoint(ki.copy(e.center).sub(or))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const xn=new T,ar=new T,ms=new T,Ln=new T,lr=new T,gs=new T,cr=new T;class rs{constructor(e=new T,t=new T(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,xn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=xn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(xn.copy(this.origin).addScaledVector(this.direction,t),xn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){ar.copy(e).add(t).multiplyScalar(.5),ms.copy(t).sub(e).normalize(),Ln.copy(this.origin).sub(ar);const r=e.distanceTo(t)*.5,o=-this.direction.dot(ms),a=Ln.dot(this.direction),c=-Ln.dot(ms),l=Ln.lengthSq(),h=Math.abs(1-o*o);let d,u,p,g;if(h>0)if(d=o*c-a,u=o*a-c,g=r*h,d>=0)if(u>=-g)if(u<=g){const _=1/h;d*=_,u*=_,p=d*(d+o*u+2*a)+u*(o*d+u+2*c)+l}else u=r,d=Math.max(0,-(o*u+a)),p=-d*d+u*(u+2*c)+l;else u=-r,d=Math.max(0,-(o*u+a)),p=-d*d+u*(u+2*c)+l;else u<=-g?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-c),r),p=-d*d+u*(u+2*c)+l):u<=g?(d=0,u=Math.min(Math.max(-r,-c),r),p=u*(u+2*c)+l):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-c),r),p=-d*d+u*(u+2*c)+l);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),p=-d*d+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(ar).addScaledVector(ms,u),p}intersectSphere(e,t){xn.subVectors(e.center,this.origin);const n=xn.dot(this.direction),i=xn.dot(xn)-n*n,r=e.radius*e.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,i=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,i=(e.min.x-u.x)*l),h>=0?(r=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),d>=0?(a=(e.min.z-u.z)*d,c=(e.max.z-u.z)*d):(a=(e.max.z-u.z)*d,c=(e.min.z-u.z)*d),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,xn)!==null}intersectTriangle(e,t,n,i,r){lr.subVectors(t,e),gs.subVectors(n,e),cr.crossVectors(lr,gs);let o=this.direction.dot(cr),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ln.subVectors(this.origin,e);const c=a*this.direction.dot(gs.crossVectors(Ln,gs));if(c<0)return null;const l=a*this.direction.dot(lr.cross(Ln));if(l<0||c+l>o)return null;const h=-a*Ln.dot(cr);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ct{constructor(e,t,n,i,r,o,a,c,l,h,d,u,p,g,_,m){ct.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l,h,d,u,p,g,_,m)}set(e,t,n,i,r,o,a,c,l,h,d,u,p,g,_,m){const f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=i,f[1]=r,f[5]=o,f[9]=a,f[13]=c,f[2]=l,f[6]=h,f[10]=d,f[14]=u,f[3]=p,f[7]=g,f[11]=_,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ct().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/pi.setFromMatrixColumn(e,0).length(),r=1/pi.setFromMatrixColumn(e,1).length(),o=1/pi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){const u=o*h,p=o*d,g=a*h,_=a*d;t[0]=c*h,t[4]=-c*d,t[8]=l,t[1]=p+g*l,t[5]=u-_*l,t[9]=-a*c,t[2]=_-u*l,t[6]=g+p*l,t[10]=o*c}else if(e.order==="YXZ"){const u=c*h,p=c*d,g=l*h,_=l*d;t[0]=u+_*a,t[4]=g*a-p,t[8]=o*l,t[1]=o*d,t[5]=o*h,t[9]=-a,t[2]=p*a-g,t[6]=_+u*a,t[10]=o*c}else if(e.order==="ZXY"){const u=c*h,p=c*d,g=l*h,_=l*d;t[0]=u-_*a,t[4]=-o*d,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*h,t[9]=_-u*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){const u=o*h,p=o*d,g=a*h,_=a*d;t[0]=c*h,t[4]=g*l-p,t[8]=u*l+_,t[1]=c*d,t[5]=_*l+u,t[9]=p*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){const u=o*c,p=o*l,g=a*c,_=a*l;t[0]=c*h,t[4]=_-u*d,t[8]=g*d+p,t[1]=d,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=p*d+g,t[10]=u-_*d}else if(e.order==="XZY"){const u=o*c,p=o*l,g=a*c,_=a*l;t[0]=c*h,t[4]=-d,t[8]=l*h,t[1]=u*d+_,t[5]=o*h,t[9]=p*d-g,t[2]=g*d-p,t[6]=a*h,t[10]=_*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Fh,e,Oh)}lookAt(e,t,n){const i=this.elements;return jt.subVectors(e,t),jt.lengthSq()===0&&(jt.z=1),jt.normalize(),Un.crossVectors(n,jt),Un.lengthSq()===0&&(Math.abs(n.z)===1?jt.x+=1e-4:jt.z+=1e-4,jt.normalize(),Un.crossVectors(n,jt)),Un.normalize(),_s.crossVectors(jt,Un),i[0]=Un.x,i[4]=_s.x,i[8]=jt.x,i[1]=Un.y,i[5]=_s.y,i[9]=jt.y,i[2]=Un.z,i[6]=_s.z,i[10]=jt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],d=n[5],u=n[9],p=n[13],g=n[2],_=n[6],m=n[10],f=n[14],M=n[3],E=n[7],v=n[11],A=n[15],R=i[0],P=i[4],L=i[8],b=i[12],y=i[1],D=i[5],F=i[9],z=i[13],j=i[2],W=i[6],X=i[10],K=i[14],H=i[3],oe=i[7],he=i[11],Ee=i[15];return r[0]=o*R+a*y+c*j+l*H,r[4]=o*P+a*D+c*W+l*oe,r[8]=o*L+a*F+c*X+l*he,r[12]=o*b+a*z+c*K+l*Ee,r[1]=h*R+d*y+u*j+p*H,r[5]=h*P+d*D+u*W+p*oe,r[9]=h*L+d*F+u*X+p*he,r[13]=h*b+d*z+u*K+p*Ee,r[2]=g*R+_*y+m*j+f*H,r[6]=g*P+_*D+m*W+f*oe,r[10]=g*L+_*F+m*X+f*he,r[14]=g*b+_*z+m*K+f*Ee,r[3]=M*R+E*y+v*j+A*H,r[7]=M*P+E*D+v*W+A*oe,r[11]=M*L+E*F+v*X+A*he,r[15]=M*b+E*z+v*K+A*Ee,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],d=e[6],u=e[10],p=e[14],g=e[3],_=e[7],m=e[11],f=e[15];return g*(+r*c*d-i*l*d-r*a*u+n*l*u+i*a*p-n*c*p)+_*(+t*c*p-t*l*u+r*o*u-i*o*p+i*l*h-r*c*h)+m*(+t*l*d-t*a*p-r*o*d+n*o*p+r*a*h-n*l*h)+f*(-i*a*h-t*c*d+t*a*u+i*o*d-n*o*u+n*c*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],d=e[9],u=e[10],p=e[11],g=e[12],_=e[13],m=e[14],f=e[15],M=d*m*l-_*u*l+_*c*p-a*m*p-d*c*f+a*u*f,E=g*u*l-h*m*l-g*c*p+o*m*p+h*c*f-o*u*f,v=h*_*l-g*d*l+g*a*p-o*_*p-h*a*f+o*d*f,A=g*d*c-h*_*c-g*a*u+o*_*u+h*a*m-o*d*m,R=t*M+n*E+i*v+r*A;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/R;return e[0]=M*P,e[1]=(_*u*r-d*m*r-_*i*p+n*m*p+d*i*f-n*u*f)*P,e[2]=(a*m*r-_*c*r+_*i*l-n*m*l-a*i*f+n*c*f)*P,e[3]=(d*c*r-a*u*r-d*i*l+n*u*l+a*i*p-n*c*p)*P,e[4]=E*P,e[5]=(h*m*r-g*u*r+g*i*p-t*m*p-h*i*f+t*u*f)*P,e[6]=(g*c*r-o*m*r-g*i*l+t*m*l+o*i*f-t*c*f)*P,e[7]=(o*u*r-h*c*r+h*i*l-t*u*l-o*i*p+t*c*p)*P,e[8]=v*P,e[9]=(g*d*r-h*_*r-g*n*p+t*_*p+h*n*f-t*d*f)*P,e[10]=(o*_*r-g*a*r+g*n*l-t*_*l-o*n*f+t*a*f)*P,e[11]=(h*a*r-o*d*r-h*n*l+t*d*l+o*n*p-t*a*p)*P,e[12]=A*P,e[13]=(h*_*i-g*d*i+g*n*u-t*_*u-h*n*m+t*d*m)*P,e[14]=(g*a*i-o*_*i-g*n*c+t*_*c+o*n*m-t*a*m)*P,e[15]=(o*d*i-h*a*i+h*n*c-t*d*c-o*n*u+t*a*u)*P,this}scale(e){const t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,d=a+a,u=r*l,p=r*h,g=r*d,_=o*h,m=o*d,f=a*d,M=c*l,E=c*h,v=c*d,A=n.x,R=n.y,P=n.z;return i[0]=(1-(_+f))*A,i[1]=(p+v)*A,i[2]=(g-E)*A,i[3]=0,i[4]=(p-v)*R,i[5]=(1-(u+f))*R,i[6]=(m+M)*R,i[7]=0,i[8]=(g+E)*P,i[9]=(m-M)*P,i[10]=(1-(u+_))*P,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let r=pi.set(i[0],i[1],i[2]).length();const o=pi.set(i[4],i[5],i[6]).length(),a=pi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],Jt.copy(this);const l=1/r,h=1/o,d=1/a;return Jt.elements[0]*=l,Jt.elements[1]*=l,Jt.elements[2]*=l,Jt.elements[4]*=h,Jt.elements[5]*=h,Jt.elements[6]*=h,Jt.elements[8]*=d,Jt.elements[9]*=d,Jt.elements[10]*=d,t.setFromRotationMatrix(Jt),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=hn,c=!1){const l=this.elements,h=2*r/(t-e),d=2*r/(n-i),u=(t+e)/(t-e),p=(n+i)/(n-i);let g,_;if(c)g=r/(o-r),_=o*r/(o-r);else if(a===hn)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===js)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=hn,c=!1){const l=this.elements,h=2/(t-e),d=2/(n-i),u=-(t+e)/(t-e),p=-(n+i)/(n-i);let g,_;if(c)g=1/(o-r),_=o/(o-r);else if(a===hn)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===js)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=d,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const pi=new T,Jt=new ct,Fh=new T(0,0,0),Oh=new T(1,1,1),Un=new T,_s=new T,jt=new T,Sa=new ct,ba=new si;class gn{constructor(e=0,t=0,n=0,i=gn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],d=i[2],u=i[6],p=i[10];switch(t){case"XYZ":this._y=Math.asin(He(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-He(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(He(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-He(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(He(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-He(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Sa.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Sa,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ba.setFromEuler(this),this.setFromQuaternion(ba,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}gn.DEFAULT_ORDER="XYZ";class jo{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Bh=0;const Ea=new T,mi=new si,Mn=new ct,vs=new T,zi=new T,kh=new T,zh=new si,Ta=new T(1,0,0),wa=new T(0,1,0),Aa=new T(0,0,1),Ra={type:"added"},Hh={type:"removed"},gi={type:"childadded",child:null},hr={type:"childremoved",child:null};class xt extends oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Bh++}),this.uuid=Ni(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=xt.DEFAULT_UP.clone();const e=new T,t=new gn,n=new si,i=new T(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ct},normalMatrix:{value:new Be}}),this.matrix=new ct,this.matrixWorld=new ct,this.matrixAutoUpdate=xt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new jo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return mi.setFromAxisAngle(e,t),this.quaternion.multiply(mi),this}rotateOnWorldAxis(e,t){return mi.setFromAxisAngle(e,t),this.quaternion.premultiply(mi),this}rotateX(e){return this.rotateOnAxis(Ta,e)}rotateY(e){return this.rotateOnAxis(wa,e)}rotateZ(e){return this.rotateOnAxis(Aa,e)}translateOnAxis(e,t){return Ea.copy(e).applyQuaternion(this.quaternion),this.position.add(Ea.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ta,e)}translateY(e){return this.translateOnAxis(wa,e)}translateZ(e){return this.translateOnAxis(Aa,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Mn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?vs.copy(e):vs.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),zi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Mn.lookAt(zi,vs,this.up):Mn.lookAt(vs,zi,this.up),this.quaternion.setFromRotationMatrix(Mn),i&&(Mn.extractRotation(i.matrixWorld),mi.setFromRotationMatrix(Mn),this.quaternion.premultiply(mi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ra),gi.child=e,this.dispatchEvent(gi),gi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Hh),hr.child=e,this.dispatchEvent(hr),hr.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Mn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Mn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Mn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ra),gi.child=e,this.dispatchEvent(gi),gi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zi,e,kh),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zi,zh,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const d=c[l];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];i.animations.push(r(e.animations,c))}}if(t){const a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),d=o(e.shapes),u=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}xt.DEFAULT_UP=new T(0,1,0);xt.DEFAULT_MATRIX_AUTO_UPDATE=!0;xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Qt=new T,yn=new T,dr=new T,Sn=new T,_i=new T,vi=new T,Ca=new T,ur=new T,fr=new T,pr=new T,mr=new tt,gr=new tt,_r=new tt;class en{constructor(e=new T,t=new T,n=new T){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Qt.subVectors(e,t),i.cross(Qt);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Qt.subVectors(i,t),yn.subVectors(n,t),dr.subVectors(e,t);const o=Qt.dot(Qt),a=Qt.dot(yn),c=Qt.dot(dr),l=yn.dot(yn),h=yn.dot(dr),d=o*l-a*a;if(d===0)return r.set(0,0,0),null;const u=1/d,p=(l*c-a*h)*u,g=(o*h-a*c)*u;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Sn)===null?!1:Sn.x>=0&&Sn.y>=0&&Sn.x+Sn.y<=1}static getInterpolation(e,t,n,i,r,o,a,c){return this.getBarycoord(e,t,n,i,Sn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Sn.x),c.addScaledVector(o,Sn.y),c.addScaledVector(a,Sn.z),c)}static getInterpolatedAttribute(e,t,n,i,r,o){return mr.setScalar(0),gr.setScalar(0),_r.setScalar(0),mr.fromBufferAttribute(e,t),gr.fromBufferAttribute(e,n),_r.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(mr,r.x),o.addScaledVector(gr,r.y),o.addScaledVector(_r,r.z),o}static isFrontFacing(e,t,n,i){return Qt.subVectors(n,t),yn.subVectors(e,t),Qt.cross(yn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Qt.subVectors(this.c,this.b),yn.subVectors(this.a,this.b),Qt.cross(yn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return en.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return en.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return en.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return en.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return en.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,r=this.c;let o,a;_i.subVectors(i,n),vi.subVectors(r,n),ur.subVectors(e,n);const c=_i.dot(ur),l=vi.dot(ur);if(c<=0&&l<=0)return t.copy(n);fr.subVectors(e,i);const h=_i.dot(fr),d=vi.dot(fr);if(h>=0&&d<=h)return t.copy(i);const u=c*d-h*l;if(u<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(_i,o);pr.subVectors(e,r);const p=_i.dot(pr),g=vi.dot(pr);if(g>=0&&p<=g)return t.copy(r);const _=p*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(vi,a);const m=h*g-p*d;if(m<=0&&d-h>=0&&p-g>=0)return Ca.subVectors(r,i),a=(d-h)/(d-h+(p-g)),t.copy(i).addScaledVector(Ca,a);const f=1/(m+_+u);return o=_*f,a=u*f,t.copy(n).addScaledVector(_i,o).addScaledVector(vi,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Zl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},In={h:0,s:0,l:0},xs={h:0,s:0,l:0};function vr(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class Ie{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=It){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,$e.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=$e.workingColorSpace){return this.r=e,this.g=t,this.b=n,$e.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=$e.workingColorSpace){if(e=Go(e,1),t=He(t,0,1),n=He(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=vr(o,r,e+1/3),this.g=vr(o,r,e),this.b=vr(o,r,e-1/3)}return $e.colorSpaceToWorking(this,i),this}setStyle(e,t=It){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=It){const n=Zl[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Rn(e.r),this.g=Rn(e.g),this.b=Rn(e.b),this}copyLinearToSRGB(e){return this.r=Ri(e.r),this.g=Ri(e.g),this.b=Ri(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=It){return $e.workingToColorSpace(Pt.copy(this),e),Math.round(He(Pt.r*255,0,255))*65536+Math.round(He(Pt.g*255,0,255))*256+Math.round(He(Pt.b*255,0,255))}getHexString(e=It){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=$e.workingColorSpace){$e.workingToColorSpace(Pt.copy(this),t);const n=Pt.r,i=Pt.g,r=Pt.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const d=o-a;switch(l=h<=.5?d/(o+a):d/(2-o-a),o){case n:c=(i-r)/d+(i<r?6:0);break;case i:c=(r-n)/d+2;break;case r:c=(n-i)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=$e.workingColorSpace){return $e.workingToColorSpace(Pt.copy(this),t),e.r=Pt.r,e.g=Pt.g,e.b=Pt.b,e}getStyle(e=It){$e.workingToColorSpace(Pt.copy(this),e);const t=Pt.r,n=Pt.g,i=Pt.b;return e!==It?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(In),this.setHSL(In.h+e,In.s+t,In.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(In),e.getHSL(xs);const n=Xi(In.h,xs.h,t),i=Xi(In.s,xs.s,t),r=Xi(In.l,xs.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Pt=new Ie;Ie.NAMES=Zl;let Vh=0;class ai extends oi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Vh++}),this.uuid=Ni(),this.name="",this.type="Material",this.blending=wi,this.side=zn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zr,this.blendDst=Hr,this.blendEquation=Jn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ie(0,0,0),this.blendAlpha=0,this.depthFunc=Ci,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=pa,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ci,this.stencilZFail=ci,this.stencilZPass=ci,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==wi&&(n.blending=this.blending),this.side!==zn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==zr&&(n.blendSrc=this.blendSrc),this.blendDst!==Hr&&(n.blendDst=this.blendDst),this.blendEquation!==Jn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ci&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==pa&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ci&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ci&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ci&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(t){const r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class mt extends ai{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.combine=Fl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const vt=new T,Ms=new Ae;let Gh=0;class dn{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Gh++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ma,this.updateRanges=[],this.gpuType=wn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ms.fromBufferAttribute(this,t),Ms.applyMatrix3(e),this.setXY(t,Ms.x,Ms.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)vt.fromBufferAttribute(this,t),vt.applyMatrix3(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)vt.fromBufferAttribute(this,t),vt.applyMatrix4(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)vt.fromBufferAttribute(this,t),vt.applyNormalMatrix(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)vt.fromBufferAttribute(this,t),vt.transformDirection(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=bi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Lt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=bi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Lt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=bi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Lt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=bi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Lt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=bi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Lt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Lt(t,this.array),n=Lt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Lt(t,this.array),n=Lt(n,this.array),i=Lt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=Lt(t,this.array),n=Lt(n,this.array),i=Lt(i,this.array),r=Lt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ma&&(e.usage=this.usage),e}}class Jl extends dn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Ql extends dn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class je extends dn{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Wh=0;const Kt=new ct,xr=new xt,xi=new T,Xt=new is,Hi=new is,Tt=new T;class Mt extends oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Wh++}),this.uuid=Ni(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Yl(e)?Ql:Jl)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Be().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Kt.makeRotationFromQuaternion(e),this.applyMatrix4(Kt),this}rotateX(e){return Kt.makeRotationX(e),this.applyMatrix4(Kt),this}rotateY(e){return Kt.makeRotationY(e),this.applyMatrix4(Kt),this}rotateZ(e){return Kt.makeRotationZ(e),this.applyMatrix4(Kt),this}translate(e,t,n){return Kt.makeTranslation(e,t,n),this.applyMatrix4(Kt),this}scale(e,t,n){return Kt.makeScale(e,t,n),this.applyMatrix4(Kt),this}lookAt(e){return xr.lookAt(e),xr.updateMatrix(),this.applyMatrix4(xr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xi).negate(),this.translate(xi.x,xi.y,xi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,r=e.length;i<r;i++){const o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new je(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new is);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new T(-1/0,-1/0,-1/0),new T(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const r=t[n];Xt.setFromBufferAttribute(r),this.morphTargetsRelative?(Tt.addVectors(this.boundingBox.min,Xt.min),this.boundingBox.expandByPoint(Tt),Tt.addVectors(this.boundingBox.max,Xt.max),this.boundingBox.expandByPoint(Tt)):(this.boundingBox.expandByPoint(Xt.min),this.boundingBox.expandByPoint(Xt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ss);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new T,1/0);return}if(e){const n=this.boundingSphere.center;if(Xt.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];Hi.setFromBufferAttribute(a),this.morphTargetsRelative?(Tt.addVectors(Xt.min,Hi.min),Xt.expandByPoint(Tt),Tt.addVectors(Xt.max,Hi.max),Xt.expandByPoint(Tt)):(Xt.expandByPoint(Hi.min),Xt.expandByPoint(Hi.max))}Xt.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)Tt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Tt));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Tt.fromBufferAttribute(a,l),c&&(xi.fromBufferAttribute(e,l),Tt.add(xi)),i=Math.max(i,n.distanceToSquared(Tt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new dn(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let L=0;L<n.count;L++)a[L]=new T,c[L]=new T;const l=new T,h=new T,d=new T,u=new Ae,p=new Ae,g=new Ae,_=new T,m=new T;function f(L,b,y){l.fromBufferAttribute(n,L),h.fromBufferAttribute(n,b),d.fromBufferAttribute(n,y),u.fromBufferAttribute(r,L),p.fromBufferAttribute(r,b),g.fromBufferAttribute(r,y),h.sub(l),d.sub(l),p.sub(u),g.sub(u);const D=1/(p.x*g.y-g.x*p.y);isFinite(D)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(D),m.copy(d).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(D),a[L].add(_),a[b].add(_),a[y].add(_),c[L].add(m),c[b].add(m),c[y].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let L=0,b=M.length;L<b;++L){const y=M[L],D=y.start,F=y.count;for(let z=D,j=D+F;z<j;z+=3)f(e.getX(z+0),e.getX(z+1),e.getX(z+2))}const E=new T,v=new T,A=new T,R=new T;function P(L){A.fromBufferAttribute(i,L),R.copy(A);const b=a[L];E.copy(b),E.sub(A.multiplyScalar(A.dot(b))).normalize(),v.crossVectors(R,b);const D=v.dot(c[L])<0?-1:1;o.setXYZW(L,E.x,E.y,E.z,D)}for(let L=0,b=M.length;L<b;++L){const y=M[L],D=y.start,F=y.count;for(let z=D,j=D+F;z<j;z+=3)P(e.getX(z+0)),P(e.getX(z+1)),P(e.getX(z+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new dn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);const i=new T,r=new T,o=new T,a=new T,c=new T,l=new T,h=new T,d=new T;if(e)for(let u=0,p=e.count;u<p;u+=3){const g=e.getX(u+0),_=e.getX(u+1),m=e.getX(u+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),h.subVectors(o,r),d.subVectors(i,r),h.cross(d),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,p=t.count;u<p;u+=3)i.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,r),d.subVectors(i,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Tt.fromBufferAttribute(e,t),Tt.normalize(),e.setXYZ(t,Tt.x,Tt.y,Tt.z)}toNonIndexed(){function e(a,c){const l=a.array,h=a.itemSize,d=a.normalized,u=new l.constructor(c.length*h);let p=0,g=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?p=c[_]*a.data.stride+a.offset:p=c[_]*h;for(let f=0;f<h;f++)u[g++]=l[p++]}return new dn(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Mt,n=this.index.array,i=this.attributes;for(const a in i){const c=i[a],l=e(c,n);t.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let h=0,d=l.length;h<d;h++){const u=l[h],p=e(u,n);c.push(p)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const i={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){const p=l[d];h.push(p.toJSON(e.data))}h.length>0&&(i[c]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const i=e.attributes;for(const l in i){const h=i[l];this.setAttribute(l,h.clone(t))}const r=e.morphAttributes;for(const l in r){const h=[],d=r[l];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,h=o.length;l<h;l++){const d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Pa=new ct,Xn=new rs,ys=new ss,Da=new T,Ss=new T,bs=new T,Es=new T,Mr=new T,Ts=new T,La=new T,ws=new T;class Ce extends xt{constructor(e=new Mt,t=new mt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const a=this.morphTargetInfluences;if(r&&a){Ts.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=a[c],d=r[c];h!==0&&(Mr.fromBufferAttribute(d,e),o?Ts.addScaledVector(Mr,h):Ts.addScaledVector(Mr.sub(t),h))}t.add(Ts)}return t}raycast(e,t){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ys.copy(n.boundingSphere),ys.applyMatrix4(r),Xn.copy(e.ray).recast(e.near),!(ys.containsPoint(Xn.origin)===!1&&(Xn.intersectSphere(ys,Da)===null||Xn.origin.distanceToSquared(Da)>(e.far-e.near)**2))&&(Pa.copy(r).invert(),Xn.copy(e.ray).applyMatrix4(Pa),!(n.boundingBox!==null&&Xn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Xn)))}_computeIntersections(e,t,n){let i;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=u.length;g<_;g++){const m=u[g],f=o[m.materialIndex],M=Math.max(m.start,p.start),E=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let v=M,A=E;v<A;v+=3){const R=a.getX(v),P=a.getX(v+1),L=a.getX(v+2);i=As(this,f,e,n,l,h,d,R,P,L),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const g=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);for(let m=g,f=_;m<f;m+=3){const M=a.getX(m),E=a.getX(m+1),v=a.getX(m+2);i=As(this,o,e,n,l,h,d,M,E,v),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=u.length;g<_;g++){const m=u[g],f=o[m.materialIndex],M=Math.max(m.start,p.start),E=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let v=M,A=E;v<A;v+=3){const R=v,P=v+1,L=v+2;i=As(this,f,e,n,l,h,d,R,P,L),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const g=Math.max(0,p.start),_=Math.min(c.count,p.start+p.count);for(let m=g,f=_;m<f;m+=3){const M=m,E=m+1,v=m+2;i=As(this,o,e,n,l,h,d,M,E,v),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}}function jh(s,e,t,n,i,r,o,a){let c;if(e.side===Ft?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,e.side===zn,a),c===null)return null;ws.copy(a),ws.applyMatrix4(s.matrixWorld);const l=t.ray.origin.distanceTo(ws);return l<t.near||l>t.far?null:{distance:l,point:ws.clone(),object:s}}function As(s,e,t,n,i,r,o,a,c,l){s.getVertexPosition(a,Ss),s.getVertexPosition(c,bs),s.getVertexPosition(l,Es);const h=jh(s,e,t,n,Ss,bs,Es,La);if(h){const d=new T;en.getBarycoord(La,Ss,bs,Es,d),i&&(h.uv=en.getInterpolatedAttribute(i,a,c,l,d,new Ae)),r&&(h.uv1=en.getInterpolatedAttribute(r,a,c,l,d,new Ae)),o&&(h.normal=en.getInterpolatedAttribute(o,a,c,l,d,new T),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a,b:c,c:l,normal:new T,materialIndex:0};en.getNormal(Ss,bs,Es,u.normal),h.face=u,h.barycoord=d}return h}class Ze extends Mt{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],d=[];let u=0,p=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,i,o,2),g("x","z","y",1,-1,e,n,-t,i,o,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new je(l,3)),this.setAttribute("normal",new je(h,3)),this.setAttribute("uv",new je(d,2));function g(_,m,f,M,E,v,A,R,P,L,b){const y=v/P,D=A/L,F=v/2,z=A/2,j=R/2,W=P+1,X=L+1;let K=0,H=0;const oe=new T;for(let he=0;he<X;he++){const Ee=he*D-z;for(let Ve=0;Ve<W;Ve++){const st=Ve*y-F;oe[_]=st*M,oe[m]=Ee*E,oe[f]=j,l.push(oe.x,oe.y,oe.z),oe[_]=0,oe[m]=0,oe[f]=R>0?1:-1,h.push(oe.x,oe.y,oe.z),d.push(Ve/P),d.push(1-he/L),K+=1}}for(let he=0;he<L;he++)for(let Ee=0;Ee<P;Ee++){const Ve=u+Ee+W*he,st=u+Ee+W*(he+1),ht=u+(Ee+1)+W*(he+1),qe=u+(Ee+1)+W*he;c.push(Ve,st,qe),c.push(st,ht,qe),H+=6}a.addGroup(p,H,b),p+=H,u+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ze(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Ui(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Ut(s){const e={};for(let t=0;t<s.length;t++){const n=Ui(s[t]);for(const i in n)e[i]=n[i]}return e}function Xh(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function ec(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:$e.workingColorSpace}const $h={clone:Ui,merge:Ut};var qh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Yh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Hn extends ai{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=qh,this.fragmentShader=Yh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ui(e.uniforms),this.uniformsGroups=Xh(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class tc extends xt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ct,this.projectionMatrix=new ct,this.projectionMatrixInverse=new ct,this.coordinateSystem=hn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Nn=new T,Ua=new Ae,Ia=new Ae;class $t extends tc{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Zi*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ji*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Zi*2*Math.atan(Math.tan(ji*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Nn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Nn.x,Nn.y).multiplyScalar(-e/Nn.z),Nn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Nn.x,Nn.y).multiplyScalar(-e/Nn.z)}getViewSize(e,t){return this.getViewBounds(e,Ua,Ia),t.subVectors(Ia,Ua)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ji*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,t-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Mi=-90,yi=1;class Kh extends xt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new $t(Mi,yi,e,t);i.layers=this.layers,this.add(i);const r=new $t(Mi,yi,e,t);r.layers=this.layers,this.add(r);const o=new $t(Mi,yi,e,t);o.layers=this.layers,this.add(o);const a=new $t(Mi,yi,e,t);a.layers=this.layers,this.add(a);const c=new $t(Mi,yi,e,t);c.layers=this.layers,this.add(c);const l=new $t(Mi,yi,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,c]=t;for(const l of t)this.remove(l);if(e===hn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===js)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(d,u,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class nc extends Ot{constructor(e=[],t=Pi,n,i,r,o,a,c,l,h){super(e,t,n,i,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Zh extends ri{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new nc(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ze(5,5,5),r=new Hn({name:"CubemapFromEquirect",uniforms:Ui(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ft,blending:Bn});r.uniforms.tEquirect.value=t;const o=new Ce(i,r),a=t.minFilter;return t.minFilter===ti&&(t.minFilter=cn),new Kh(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}}class wt extends xt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Jh={type:"move"};class yr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new T,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new T),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new T,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new T),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(const _ of e.hand.values()){const m=t.getJointPose(_,n),f=this._getHandJoint(l,_);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,g=.005;l.inputState.pinching&&u>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Jh)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new wt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class Xo{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ie(e),this.density=t}clone(){return new Xo(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Qh extends xt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gn,this.environmentIntensity=1,this.environmentRotation=new gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Sr=new T,ed=new T,td=new Be;class an{constructor(e=new T(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=Sr.subVectors(n,t).cross(ed.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Sr),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||td.getNormalMatrix(e),i=this.coplanarPoint(Sr).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const $n=new ss,nd=new Ae(.5,.5),Rs=new T;class $o{constructor(e=new an,t=new an,n=new an,i=new an,r=new an,o=new an){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=hn,n=!1){const i=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],d=r[5],u=r[6],p=r[7],g=r[8],_=r[9],m=r[10],f=r[11],M=r[12],E=r[13],v=r[14],A=r[15];if(i[0].setComponents(l-o,p-h,f-g,A-M).normalize(),i[1].setComponents(l+o,p+h,f+g,A+M).normalize(),i[2].setComponents(l+a,p+d,f+_,A+E).normalize(),i[3].setComponents(l-a,p-d,f-_,A-E).normalize(),n)i[4].setComponents(c,u,m,v).normalize(),i[5].setComponents(l-c,p-u,f-m,A-v).normalize();else if(i[4].setComponents(l-c,p-u,f-m,A-v).normalize(),t===hn)i[5].setComponents(l+c,p+u,f+m,A+v).normalize();else if(t===js)i[5].setComponents(c,u,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),$n.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),$n.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere($n)}intersectsSprite(e){$n.center.set(0,0,0);const t=nd.distanceTo(e.center);return $n.radius=.7071067811865476+t,$n.applyMatrix4(e.matrixWorld),this.intersectsSphere($n)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(Rs.x=i.normal.x>0?e.max.x:e.min.x,Rs.y=i.normal.y>0?e.max.y:e.min.y,Rs.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Rs)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class qo extends ai{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ie(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const $s=new T,qs=new T,Na=new ct,Vi=new rs,Cs=new ss,br=new T,Fa=new T;class ic extends xt{constructor(e=new Mt,t=new qo){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)$s.fromBufferAttribute(t,i-1),qs.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=$s.distanceTo(qs);e.setAttribute("lineDistance",new je(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Cs.copy(n.boundingSphere),Cs.applyMatrix4(i),Cs.radius+=r,e.ray.intersectsSphere(Cs)===!1)return;Na.copy(i).invert(),Vi.copy(e.ray).applyMatrix4(Na);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){const p=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let _=p,m=g-1;_<m;_+=l){const f=h.getX(_),M=h.getX(_+1),E=Ps(this,e,Vi,c,f,M,_);E&&t.push(E)}if(this.isLineLoop){const _=h.getX(g-1),m=h.getX(p),f=Ps(this,e,Vi,c,_,m,g-1);f&&t.push(f)}}else{const p=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let _=p,m=g-1;_<m;_+=l){const f=Ps(this,e,Vi,c,_,_+1,_);f&&t.push(f)}if(this.isLineLoop){const _=Ps(this,e,Vi,c,g-1,p,g-1);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Ps(s,e,t,n,i,r,o){const a=s.geometry.attributes.position;if($s.fromBufferAttribute(a,i),qs.fromBufferAttribute(a,r),t.distanceSqToSegment($s,qs,br,Fa)>n)return;br.applyMatrix4(s.matrixWorld);const l=e.ray.origin.distanceTo(br);if(!(l<e.near||l>e.far))return{distance:l,point:Fa.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}const Oa=new T,Ba=new T;class id extends ic{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Oa.fromBufferAttribute(t,i),Ba.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Oa.distanceTo(Ba);e.setAttribute("lineDistance",new je(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Yo extends ai{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ie(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const ka=new ct,Ao=new rs,Ds=new ss,Ls=new T;class sc extends xt{constructor(e=new Mt,t=new Yo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ds.copy(n.boundingSphere),Ds.applyMatrix4(i),Ds.radius+=r,e.ray.intersectsSphere(Ds)===!1)return;ka.copy(i).invert(),Ao.copy(e.ray).applyMatrix4(ka);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,d=n.attributes.position;if(l!==null){const u=Math.max(0,o.start),p=Math.min(l.count,o.start+o.count);for(let g=u,_=p;g<_;g++){const m=l.getX(g);Ls.fromBufferAttribute(d,m),za(Ls,m,c,i,e,t,this)}}else{const u=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let g=u,_=p;g<_;g++)Ls.fromBufferAttribute(d,g),za(Ls,g,c,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function za(s,e,t,n,i,r,o){const a=Ao.distanceSqToPoint(s);if(a<t){const c=new T;Ao.closestPointToPoint(s,c),c.applyMatrix4(n);const l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class rc extends Ot{constructor(e,t,n,i,r,o,a,c,l){super(e,t,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class oc extends Ot{constructor(e,t,n=ii,i,r,o,a=nn,c=nn,l,h=Yi,d=1){if(h!==Yi&&h!==Ki)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:e,height:t,depth:d};super(u,i,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Wo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class ac extends Ot{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Ko extends Mt{constructor(e=1,t=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:i,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));const o=[],a=[],c=[],l=[],h=t/2,d=Math.PI/2*e,u=t,p=2*d+u,g=n*2+r,_=i+1,m=new T,f=new T;for(let M=0;M<=g;M++){let E=0,v=0,A=0,R=0;if(M<=n){const b=M/n,y=b*Math.PI/2;v=-h-e*Math.cos(y),A=e*Math.sin(y),R=-e*Math.cos(y),E=b*d}else if(M<=n+r){const b=(M-n)/r;v=-h+b*t,A=e,R=0,E=d+b*u}else{const b=(M-n-r)/n,y=b*Math.PI/2;v=h+e*Math.sin(y),A=e*Math.cos(y),R=e*Math.sin(y),E=d+u+b*d}const P=Math.max(0,Math.min(1,E/p));let L=0;M===0?L=.5/i:M===g&&(L=-.5/i);for(let b=0;b<=i;b++){const y=b/i,D=y*Math.PI*2,F=Math.sin(D),z=Math.cos(D);f.x=-A*z,f.y=v,f.z=A*F,a.push(f.x,f.y,f.z),m.set(-A*z,R,A*F),m.normalize(),c.push(m.x,m.y,m.z),l.push(y+L,P)}if(M>0){const b=(M-1)*_;for(let y=0;y<i;y++){const D=b+y,F=b+y+1,z=M*_+y,j=M*_+y+1;o.push(D,F,z),o.push(F,j,z)}}}this.setIndex(o),this.setAttribute("position",new je(a,3)),this.setAttribute("normal",new je(c,3)),this.setAttribute("uv",new je(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ko(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Zo extends Mt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);const r=[],o=[],a=[],c=[],l=new T,h=new Ae;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){const p=n+d/t*i;l.x=e*Math.cos(p),l.y=e*Math.sin(p),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[u]/e+1)/2,h.y=(o[u+1]/e+1)/2,c.push(h.x,h.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new je(o,3)),this.setAttribute("normal",new je(a,3)),this.setAttribute("uv",new je(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zo(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class At extends Mt{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;i=Math.floor(i),r=Math.floor(r);const h=[],d=[],u=[],p=[];let g=0;const _=[],m=n/2;let f=0;M(),o===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new je(d,3)),this.setAttribute("normal",new je(u,3)),this.setAttribute("uv",new je(p,2));function M(){const v=new T,A=new T;let R=0;const P=(t-e)/n;for(let L=0;L<=r;L++){const b=[],y=L/r,D=y*(t-e)+e;for(let F=0;F<=i;F++){const z=F/i,j=z*c+a,W=Math.sin(j),X=Math.cos(j);A.x=D*W,A.y=-y*n+m,A.z=D*X,d.push(A.x,A.y,A.z),v.set(W,P,X).normalize(),u.push(v.x,v.y,v.z),p.push(z,1-y),b.push(g++)}_.push(b)}for(let L=0;L<i;L++)for(let b=0;b<r;b++){const y=_[b][L],D=_[b+1][L],F=_[b+1][L+1],z=_[b][L+1];(e>0||b!==0)&&(h.push(y,D,z),R+=3),(t>0||b!==r-1)&&(h.push(D,F,z),R+=3)}l.addGroup(f,R,0),f+=R}function E(v){const A=g,R=new Ae,P=new T;let L=0;const b=v===!0?e:t,y=v===!0?1:-1;for(let F=1;F<=i;F++)d.push(0,m*y,0),u.push(0,y,0),p.push(.5,.5),g++;const D=g;for(let F=0;F<=i;F++){const j=F/i*c+a,W=Math.cos(j),X=Math.sin(j);P.x=b*X,P.y=m*y,P.z=b*W,d.push(P.x,P.y,P.z),u.push(0,y,0),R.x=W*.5+.5,R.y=X*.5*y+.5,p.push(R.x,R.y),g++}for(let F=0;F<i;F++){const z=A+F,j=D+F;v===!0?h.push(j,j+1,z):h.push(j+1,j,z),L+=3}l.addGroup(f,L,v===!0?1:2),f+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new At(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Qi extends At{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new Qi(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class os extends Mt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};const r=[],o=[];a(i),l(n),h(),this.setAttribute("position",new je(r,3)),this.setAttribute("normal",new je(r.slice(),3)),this.setAttribute("uv",new je(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(M){const E=new T,v=new T,A=new T;for(let R=0;R<t.length;R+=3)p(t[R+0],E),p(t[R+1],v),p(t[R+2],A),c(E,v,A,M)}function c(M,E,v,A){const R=A+1,P=[];for(let L=0;L<=R;L++){P[L]=[];const b=M.clone().lerp(v,L/R),y=E.clone().lerp(v,L/R),D=R-L;for(let F=0;F<=D;F++)F===0&&L===R?P[L][F]=b:P[L][F]=b.clone().lerp(y,F/D)}for(let L=0;L<R;L++)for(let b=0;b<2*(R-L)-1;b++){const y=Math.floor(b/2);b%2===0?(u(P[L][y+1]),u(P[L+1][y]),u(P[L][y])):(u(P[L][y+1]),u(P[L+1][y+1]),u(P[L+1][y]))}}function l(M){const E=new T;for(let v=0;v<r.length;v+=3)E.x=r[v+0],E.y=r[v+1],E.z=r[v+2],E.normalize().multiplyScalar(M),r[v+0]=E.x,r[v+1]=E.y,r[v+2]=E.z}function h(){const M=new T;for(let E=0;E<r.length;E+=3){M.x=r[E+0],M.y=r[E+1],M.z=r[E+2];const v=m(M)/2/Math.PI+.5,A=f(M)/Math.PI+.5;o.push(v,1-A)}g(),d()}function d(){for(let M=0;M<o.length;M+=6){const E=o[M+0],v=o[M+2],A=o[M+4],R=Math.max(E,v,A),P=Math.min(E,v,A);R>.9&&P<.1&&(E<.2&&(o[M+0]+=1),v<.2&&(o[M+2]+=1),A<.2&&(o[M+4]+=1))}}function u(M){r.push(M.x,M.y,M.z)}function p(M,E){const v=M*3;E.x=e[v+0],E.y=e[v+1],E.z=e[v+2]}function g(){const M=new T,E=new T,v=new T,A=new T,R=new Ae,P=new Ae,L=new Ae;for(let b=0,y=0;b<r.length;b+=9,y+=6){M.set(r[b+0],r[b+1],r[b+2]),E.set(r[b+3],r[b+4],r[b+5]),v.set(r[b+6],r[b+7],r[b+8]),R.set(o[y+0],o[y+1]),P.set(o[y+2],o[y+3]),L.set(o[y+4],o[y+5]),A.copy(M).add(E).add(v).divideScalar(3);const D=m(A);_(R,y+0,M,D),_(P,y+2,E,D),_(L,y+4,v,D)}}function _(M,E,v,A){A<0&&M.x===1&&(o[E]=M.x-1),v.x===0&&v.z===0&&(o[E]=A/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function f(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new os(e.vertices,e.indices,e.radius,e.details)}}class Ks extends os{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ks(e.radius,e.detail)}}class as extends os{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new as(e.radius,e.detail)}}class un extends os{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new un(e.radius,e.detail)}}class ls extends Mt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,d=e/a,u=t/c,p=[],g=[],_=[],m=[];for(let f=0;f<h;f++){const M=f*u-o;for(let E=0;E<l;E++){const v=E*d-r;g.push(v,-M,0),_.push(0,0,1),m.push(E/a),m.push(1-f/c)}}for(let f=0;f<c;f++)for(let M=0;M<a;M++){const E=M+l*f,v=M+l*(f+1),A=M+1+l*(f+1),R=M+1+l*f;p.push(E,v,R),p.push(v,A,R)}this.setIndex(p),this.setAttribute("position",new je(g,3)),this.setAttribute("normal",new je(_,3)),this.setAttribute("uv",new je(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ls(e.width,e.height,e.widthSegments,e.heightSegments)}}class at extends Mt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const h=[],d=new T,u=new T,p=[],g=[],_=[],m=[];for(let f=0;f<=n;f++){const M=[],E=f/n;let v=0;f===0&&o===0?v=.5/t:f===n&&c===Math.PI&&(v=-.5/t);for(let A=0;A<=t;A++){const R=A/t;d.x=-e*Math.cos(i+R*r)*Math.sin(o+E*a),d.y=e*Math.cos(o+E*a),d.z=e*Math.sin(i+R*r)*Math.sin(o+E*a),g.push(d.x,d.y,d.z),u.copy(d).normalize(),_.push(u.x,u.y,u.z),m.push(R+v,1-E),M.push(l++)}h.push(M)}for(let f=0;f<n;f++)for(let M=0;M<t;M++){const E=h[f][M+1],v=h[f][M],A=h[f+1][M],R=h[f+1][M+1];(f!==0||o>0)&&p.push(E,v,R),(f!==n-1||c<Math.PI)&&p.push(v,A,R)}this.setIndex(p),this.setAttribute("position",new je(g,3)),this.setAttribute("normal",new je(_,3)),this.setAttribute("uv",new je(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new at(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Ht extends Mt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],c=[],l=[],h=new T,d=new T,u=new T;for(let p=0;p<=n;p++)for(let g=0;g<=i;g++){const _=g/i*r,m=p/n*Math.PI*2;d.x=(e+t*Math.cos(m))*Math.cos(_),d.y=(e+t*Math.cos(m))*Math.sin(_),d.z=t*Math.sin(m),a.push(d.x,d.y,d.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),u.subVectors(d,h).normalize(),c.push(u.x,u.y,u.z),l.push(g/i),l.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=i;g++){const _=(i+1)*p+g-1,m=(i+1)*(p-1)+g-1,f=(i+1)*(p-1)+g,M=(i+1)*p+g;o.push(_,m,M),o.push(m,f,M)}this.setIndex(o),this.setAttribute("position",new je(a,3)),this.setAttribute("normal",new je(c,3)),this.setAttribute("uv",new je(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ht(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class fn extends ai{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ie(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$l,this.normalScale=new Ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Jo extends fn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ae(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return He(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ie(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ie(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ie(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class sd extends ai{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=th,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class rd extends ai{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class od extends qo{constructor(e){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}}class Qo extends xt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ie(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class ad extends Qo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ie(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Er=new ct,Ha=new T,Va=new T;class lc{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ae(512,512),this.mapType=mn,this.map=null,this.mapPass=null,this.matrix=new ct,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $o,this._frameExtents=new Ae(1,1),this._viewportCount=1,this._viewports=[new tt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Ha.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ha),Va.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Va),t.updateMatrixWorld(),Er.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Er,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Er)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Ga=new ct,Gi=new T,Tr=new T;class ld extends lc{constructor(){super(new $t(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ae(4,2),this._viewportCount=6,this._viewports=[new tt(2,1,1,1),new tt(0,1,1,1),new tt(3,1,1,1),new tt(1,1,1,1),new tt(3,0,1,1),new tt(1,0,1,1)],this._cubeDirections=[new T(1,0,0),new T(-1,0,0),new T(0,0,1),new T(0,0,-1),new T(0,1,0),new T(0,-1,0)],this._cubeUps=[new T(0,1,0),new T(0,1,0),new T(0,1,0),new T(0,1,0),new T(0,0,1),new T(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Gi.setFromMatrixPosition(e.matrixWorld),n.position.copy(Gi),Tr.copy(n.position),Tr.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Tr),n.updateMatrixWorld(),i.makeTranslation(-Gi.x,-Gi.y,-Gi.z),Ga.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ga,n.coordinateSystem,n.reversedDepth)}}class cd extends Qo{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new ld}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class cc extends tc{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=i+t,c=i-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class hd extends lc{constructor(){super(new cc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class dd extends Qo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.target=new xt,this.shadow=new hd}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class ud extends $t{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const Wa=new ct;class fd{constructor(e,t,n=0,i=1/0){this.ray=new rs(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new jo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Wa.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Wa),this}intersectObject(e,t=!0,n=[]){return Ro(e,this,n,t),n.sort(ja),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)Ro(e[i],this,n,t);return n.sort(ja),n}}function ja(s,e){return s.distance-e.distance}function Ro(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){const r=s.children;for(let o=0,a=r.length;o<a;o++)Ro(r[o],e,t,!0)}}class Xa{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=He(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(He(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class pd extends id{constructor(e=10,t=10,n=4473924,i=8947848){n=new Ie(n),i=new Ie(i);const r=t/2,o=e/t,a=e/2,c=[],l=[];for(let u=0,p=0,g=-a;u<=t;u++,g+=o){c.push(-a,0,g,a,0,g),c.push(g,0,-a,g,0,a);const _=u===r?n:i;_.toArray(l,p),p+=3,_.toArray(l,p),p+=3,_.toArray(l,p),p+=3,_.toArray(l,p),p+=3}const h=new Mt;h.setAttribute("position",new je(c,3)),h.setAttribute("color",new je(l,3));const d=new qo({vertexColors:!0,toneMapped:!1});super(h,d),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}class md extends oi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function $a(s,e,t,n){const i=gd(n);switch(t){case Gl:return s*e;case jl:return s*e/i.components*i.byteLength;case zo:return s*e/i.components*i.byteLength;case Xl:return s*e*2/i.components*i.byteLength;case Ho:return s*e*2/i.components*i.byteLength;case Wl:return s*e*3/i.components*i.byteLength;case tn:return s*e*4/i.components*i.byteLength;case Vo:return s*e*4/i.components*i.byteLength;case Bs:case ks:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case zs:case Hs:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Qr:case to:return Math.max(s,16)*Math.max(e,8)/4;case Jr:case eo:return Math.max(s,8)*Math.max(e,8)/2;case no:case io:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case so:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case ro:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case oo:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case ao:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case lo:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case co:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case ho:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case uo:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case fo:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case po:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case mo:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case go:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case _o:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case vo:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case xo:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Mo:case yo:case So:return Math.ceil(s/4)*Math.ceil(e/4)*16;case bo:case Eo:return Math.ceil(s/4)*Math.ceil(e/4)*8;case To:case wo:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function gd(s){switch(s){case mn:case kl:return{byteLength:1,components:1};case $i:case zl:case ns:return{byteLength:2,components:1};case Bo:case ko:return{byteLength:2,components:4};case ii:case Oo:case wn:return{byteLength:4,components:1};case Hl:case Vl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Fo}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Fo);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function hc(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function _d(s){const e=new WeakMap;function t(a,c){const l=a.array,h=a.usage,d=l.byteLength,u=s.createBuffer();s.bindBuffer(c,u),s.bufferData(c,l,h),a.onUploadCallback();let p;if(l instanceof Float32Array)p=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=s.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=s.HALF_FLOAT:p=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=s.SHORT;else if(l instanceof Uint32Array)p=s.UNSIGNED_INT;else if(l instanceof Int32Array)p=s.INT;else if(l instanceof Int8Array)p=s.BYTE;else if(l instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,c,l){const h=c.array,d=c.updateRanges;if(s.bindBuffer(l,a),d.length===0)s.bufferSubData(l,0,h);else{d.sort((p,g)=>p.start-g.start);let u=0;for(let p=1;p<d.length;p++){const g=d[u],_=d[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++u,d[u]=_)}d.length=u+1;for(let p=0,g=d.length;p<g;p++){const _=d[p];s.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(s.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}var vd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,xd=`#ifdef USE_ALPHAHASH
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
#endif`,Md=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,yd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Sd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,bd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ed=`#ifdef USE_AOMAP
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
#endif`,Td=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,wd=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Ad=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Rd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Cd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Pd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Dd=`#ifdef USE_IRIDESCENCE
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
#endif`,Ld=`#ifdef USE_BUMPMAP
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
#endif`,Ud=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Id=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Nd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Fd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Od=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Bd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,kd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,zd=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Hd=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,Vd=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Gd=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Wd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Xd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$d=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,qd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Yd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Kd=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Zd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Jd=`#ifdef USE_ENVMAP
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
#endif`,Qd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,eu=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,tu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,nu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,iu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,su=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ru=`#ifdef USE_GRADIENTMAP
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
}`,ou=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,au=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,cu=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,hu=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,du=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,uu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,fu=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,pu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,mu=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,gu=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,_u=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,vu=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,xu=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Mu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,yu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Su=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bu=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Eu=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Tu=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,wu=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Au=`#if defined( USE_POINTS_UV )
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
#endif`,Ru=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Cu=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Pu=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Du=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Lu=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Uu=`#ifdef USE_MORPHTARGETS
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
#endif`,Iu=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Nu=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Fu=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Ou=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ku=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,zu=`#ifdef USE_NORMALMAP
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
#endif`,Hu=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Vu=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Gu=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Wu=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ju=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Xu=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,$u=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,qu=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Yu=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ku=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Zu=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ju=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Qu=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,ef=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,tf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,nf=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,sf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,rf=`#ifdef USE_SKINNING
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
#endif`,of=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,af=`#ifdef USE_SKINNING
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
#endif`,lf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,cf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,hf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,df=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,uf=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,ff=`#ifdef USE_TRANSMISSION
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
#endif`,pf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_f=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const vf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,xf=`uniform sampler2D t2D;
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
}`,Mf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yf=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ef=`#include <common>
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
}`,Tf=`#if DEPTH_PACKING == 3200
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
}`,wf=`#define DISTANCE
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
}`,Af=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Rf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Cf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pf=`uniform float scale;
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
}`,Df=`uniform vec3 diffuse;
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
}`,Lf=`#include <common>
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
}`,Uf=`uniform vec3 diffuse;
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
}`,If=`#define LAMBERT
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
}`,Nf=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Ff=`#define MATCAP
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
}`,Of=`#define MATCAP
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
}`,Bf=`#define NORMAL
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
}`,kf=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,zf=`#define PHONG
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
}`,Hf=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Vf=`#define STANDARD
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
}`,Gf=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,Wf=`#define TOON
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
}`,jf=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Xf=`uniform float size;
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
}`,$f=`uniform vec3 diffuse;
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
}`,qf=`#include <common>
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
}`,Yf=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Kf=`uniform float rotation;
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
}`,Zf=`uniform vec3 diffuse;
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
}`,ze={alphahash_fragment:vd,alphahash_pars_fragment:xd,alphamap_fragment:Md,alphamap_pars_fragment:yd,alphatest_fragment:Sd,alphatest_pars_fragment:bd,aomap_fragment:Ed,aomap_pars_fragment:Td,batching_pars_vertex:wd,batching_vertex:Ad,begin_vertex:Rd,beginnormal_vertex:Cd,bsdfs:Pd,iridescence_fragment:Dd,bumpmap_pars_fragment:Ld,clipping_planes_fragment:Ud,clipping_planes_pars_fragment:Id,clipping_planes_pars_vertex:Nd,clipping_planes_vertex:Fd,color_fragment:Od,color_pars_fragment:Bd,color_pars_vertex:kd,color_vertex:zd,common:Hd,cube_uv_reflection_fragment:Vd,defaultnormal_vertex:Gd,displacementmap_pars_vertex:Wd,displacementmap_vertex:jd,emissivemap_fragment:Xd,emissivemap_pars_fragment:$d,colorspace_fragment:qd,colorspace_pars_fragment:Yd,envmap_fragment:Kd,envmap_common_pars_fragment:Zd,envmap_pars_fragment:Jd,envmap_pars_vertex:Qd,envmap_physical_pars_fragment:hu,envmap_vertex:eu,fog_vertex:tu,fog_pars_vertex:nu,fog_fragment:iu,fog_pars_fragment:su,gradientmap_pars_fragment:ru,lightmap_pars_fragment:ou,lights_lambert_fragment:au,lights_lambert_pars_fragment:lu,lights_pars_begin:cu,lights_toon_fragment:du,lights_toon_pars_fragment:uu,lights_phong_fragment:fu,lights_phong_pars_fragment:pu,lights_physical_fragment:mu,lights_physical_pars_fragment:gu,lights_fragment_begin:_u,lights_fragment_maps:vu,lights_fragment_end:xu,logdepthbuf_fragment:Mu,logdepthbuf_pars_fragment:yu,logdepthbuf_pars_vertex:Su,logdepthbuf_vertex:bu,map_fragment:Eu,map_pars_fragment:Tu,map_particle_fragment:wu,map_particle_pars_fragment:Au,metalnessmap_fragment:Ru,metalnessmap_pars_fragment:Cu,morphinstance_vertex:Pu,morphcolor_vertex:Du,morphnormal_vertex:Lu,morphtarget_pars_vertex:Uu,morphtarget_vertex:Iu,normal_fragment_begin:Nu,normal_fragment_maps:Fu,normal_pars_fragment:Ou,normal_pars_vertex:Bu,normal_vertex:ku,normalmap_pars_fragment:zu,clearcoat_normal_fragment_begin:Hu,clearcoat_normal_fragment_maps:Vu,clearcoat_pars_fragment:Gu,iridescence_pars_fragment:Wu,opaque_fragment:ju,packing:Xu,premultiplied_alpha_fragment:$u,project_vertex:qu,dithering_fragment:Yu,dithering_pars_fragment:Ku,roughnessmap_fragment:Zu,roughnessmap_pars_fragment:Ju,shadowmap_pars_fragment:Qu,shadowmap_pars_vertex:ef,shadowmap_vertex:tf,shadowmask_pars_fragment:nf,skinbase_vertex:sf,skinning_pars_vertex:rf,skinning_vertex:of,skinnormal_vertex:af,specularmap_fragment:lf,specularmap_pars_fragment:cf,tonemapping_fragment:hf,tonemapping_pars_fragment:df,transmission_fragment:uf,transmission_pars_fragment:ff,uv_pars_fragment:pf,uv_pars_vertex:mf,uv_vertex:gf,worldpos_vertex:_f,background_vert:vf,background_frag:xf,backgroundCube_vert:Mf,backgroundCube_frag:yf,cube_vert:Sf,cube_frag:bf,depth_vert:Ef,depth_frag:Tf,distanceRGBA_vert:wf,distanceRGBA_frag:Af,equirect_vert:Rf,equirect_frag:Cf,linedashed_vert:Pf,linedashed_frag:Df,meshbasic_vert:Lf,meshbasic_frag:Uf,meshlambert_vert:If,meshlambert_frag:Nf,meshmatcap_vert:Ff,meshmatcap_frag:Of,meshnormal_vert:Bf,meshnormal_frag:kf,meshphong_vert:zf,meshphong_frag:Hf,meshphysical_vert:Vf,meshphysical_frag:Gf,meshtoon_vert:Wf,meshtoon_frag:jf,points_vert:Xf,points_frag:$f,shadow_vert:qf,shadow_frag:Yf,sprite_vert:Kf,sprite_frag:Zf},re={common:{diffuse:{value:new Ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Be}},envmap:{envMap:{value:null},envMapRotation:{value:new Be},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Be}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Be}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Be},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Be},normalScale:{value:new Ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Be},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Be}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Be}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Be}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ie(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0},uvTransform:{value:new Be}},sprite:{diffuse:{value:new Ie(16777215)},opacity:{value:1},center:{value:new Ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}}},ln={basic:{uniforms:Ut([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.fog]),vertexShader:ze.meshbasic_vert,fragmentShader:ze.meshbasic_frag},lambert:{uniforms:Ut([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.fog,re.lights,{emissive:{value:new Ie(0)}}]),vertexShader:ze.meshlambert_vert,fragmentShader:ze.meshlambert_frag},phong:{uniforms:Ut([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.fog,re.lights,{emissive:{value:new Ie(0)},specular:{value:new Ie(1118481)},shininess:{value:30}}]),vertexShader:ze.meshphong_vert,fragmentShader:ze.meshphong_frag},standard:{uniforms:Ut([re.common,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.roughnessmap,re.metalnessmap,re.fog,re.lights,{emissive:{value:new Ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag},toon:{uniforms:Ut([re.common,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.gradientmap,re.fog,re.lights,{emissive:{value:new Ie(0)}}]),vertexShader:ze.meshtoon_vert,fragmentShader:ze.meshtoon_frag},matcap:{uniforms:Ut([re.common,re.bumpmap,re.normalmap,re.displacementmap,re.fog,{matcap:{value:null}}]),vertexShader:ze.meshmatcap_vert,fragmentShader:ze.meshmatcap_frag},points:{uniforms:Ut([re.points,re.fog]),vertexShader:ze.points_vert,fragmentShader:ze.points_frag},dashed:{uniforms:Ut([re.common,re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ze.linedashed_vert,fragmentShader:ze.linedashed_frag},depth:{uniforms:Ut([re.common,re.displacementmap]),vertexShader:ze.depth_vert,fragmentShader:ze.depth_frag},normal:{uniforms:Ut([re.common,re.bumpmap,re.normalmap,re.displacementmap,{opacity:{value:1}}]),vertexShader:ze.meshnormal_vert,fragmentShader:ze.meshnormal_frag},sprite:{uniforms:Ut([re.sprite,re.fog]),vertexShader:ze.sprite_vert,fragmentShader:ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Be},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ze.background_vert,fragmentShader:ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Be}},vertexShader:ze.backgroundCube_vert,fragmentShader:ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ze.cube_vert,fragmentShader:ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ze.equirect_vert,fragmentShader:ze.equirect_frag},distanceRGBA:{uniforms:Ut([re.common,re.displacementmap,{referencePosition:{value:new T},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ze.distanceRGBA_vert,fragmentShader:ze.distanceRGBA_frag},shadow:{uniforms:Ut([re.lights,re.fog,{color:{value:new Ie(0)},opacity:{value:1}}]),vertexShader:ze.shadow_vert,fragmentShader:ze.shadow_frag}};ln.physical={uniforms:Ut([ln.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Be},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Be},clearcoatNormalScale:{value:new Ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Be},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Be},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Be},sheen:{value:0},sheenColor:{value:new Ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Be},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Be},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Be},transmissionSamplerSize:{value:new Ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Be},attenuationDistance:{value:0},attenuationColor:{value:new Ie(0)},specularColor:{value:new Ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Be},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Be},anisotropyVector:{value:new Ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Be}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag};const Us={r:0,b:0,g:0},qn=new gn,Jf=new ct;function Qf(s,e,t,n,i,r,o){const a=new Ie(0);let c=r===!0?0:1,l,h,d=null,u=0,p=null;function g(E){let v=E.isScene===!0?E.background:null;return v&&v.isTexture&&(v=(E.backgroundBlurriness>0?t:e).get(v)),v}function _(E){let v=!1;const A=g(E);A===null?f(a,c):A&&A.isColor&&(f(A,1),v=!0);const R=s.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(E,v){const A=g(v);A&&(A.isCubeTexture||A.mapping===Ys)?(h===void 0&&(h=new Ce(new Ze(1,1,1),new Hn({name:"BackgroundCubeMaterial",uniforms:Ui(ln.backgroundCube.uniforms),vertexShader:ln.backgroundCube.vertexShader,fragmentShader:ln.backgroundCube.fragmentShader,side:Ft,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,P,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),qn.copy(v.backgroundRotation),qn.x*=-1,qn.y*=-1,qn.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(qn.y*=-1,qn.z*=-1),h.material.uniforms.envMap.value=A,h.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Jf.makeRotationFromEuler(qn)),h.material.toneMapped=$e.getTransfer(A.colorSpace)!==Qe,(d!==A||u!==A.version||p!==s.toneMapping)&&(h.material.needsUpdate=!0,d=A,u=A.version,p=s.toneMapping),h.layers.enableAll(),E.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new Ce(new ls(2,2),new Hn({name:"BackgroundMaterial",uniforms:Ui(ln.background.uniforms),vertexShader:ln.background.vertexShader,fragmentShader:ln.background.fragmentShader,side:zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=$e.getTransfer(A.colorSpace)!==Qe,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(d!==A||u!==A.version||p!==s.toneMapping)&&(l.material.needsUpdate=!0,d=A,u=A.version,p=s.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function f(E,v){E.getRGB(Us,ec(s)),n.buffers.color.setClear(Us.r,Us.g,Us.b,v,o)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(E,v=1){a.set(E),c=v,f(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(E){c=E,f(a,c)},render:_,addToRenderList:m,dispose:M}}function ep(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=u(null);let r=i,o=!1;function a(y,D,F,z,j){let W=!1;const X=d(z,F,D);r!==X&&(r=X,l(r.object)),W=p(y,z,F,j),W&&g(y,z,F,j),j!==null&&e.update(j,s.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,v(y,D,F,z),j!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(j).buffer))}function c(){return s.createVertexArray()}function l(y){return s.bindVertexArray(y)}function h(y){return s.deleteVertexArray(y)}function d(y,D,F){const z=F.wireframe===!0;let j=n[y.id];j===void 0&&(j={},n[y.id]=j);let W=j[D.id];W===void 0&&(W={},j[D.id]=W);let X=W[z];return X===void 0&&(X=u(c()),W[z]=X),X}function u(y){const D=[],F=[],z=[];for(let j=0;j<t;j++)D[j]=0,F[j]=0,z[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:F,attributeDivisors:z,object:y,attributes:{},index:null}}function p(y,D,F,z){const j=r.attributes,W=D.attributes;let X=0;const K=F.getAttributes();for(const H in K)if(K[H].location>=0){const he=j[H];let Ee=W[H];if(Ee===void 0&&(H==="instanceMatrix"&&y.instanceMatrix&&(Ee=y.instanceMatrix),H==="instanceColor"&&y.instanceColor&&(Ee=y.instanceColor)),he===void 0||he.attribute!==Ee||Ee&&he.data!==Ee.data)return!0;X++}return r.attributesNum!==X||r.index!==z}function g(y,D,F,z){const j={},W=D.attributes;let X=0;const K=F.getAttributes();for(const H in K)if(K[H].location>=0){let he=W[H];he===void 0&&(H==="instanceMatrix"&&y.instanceMatrix&&(he=y.instanceMatrix),H==="instanceColor"&&y.instanceColor&&(he=y.instanceColor));const Ee={};Ee.attribute=he,he&&he.data&&(Ee.data=he.data),j[H]=Ee,X++}r.attributes=j,r.attributesNum=X,r.index=z}function _(){const y=r.newAttributes;for(let D=0,F=y.length;D<F;D++)y[D]=0}function m(y){f(y,0)}function f(y,D){const F=r.newAttributes,z=r.enabledAttributes,j=r.attributeDivisors;F[y]=1,z[y]===0&&(s.enableVertexAttribArray(y),z[y]=1),j[y]!==D&&(s.vertexAttribDivisor(y,D),j[y]=D)}function M(){const y=r.newAttributes,D=r.enabledAttributes;for(let F=0,z=D.length;F<z;F++)D[F]!==y[F]&&(s.disableVertexAttribArray(F),D[F]=0)}function E(y,D,F,z,j,W,X){X===!0?s.vertexAttribIPointer(y,D,F,j,W):s.vertexAttribPointer(y,D,F,z,j,W)}function v(y,D,F,z){_();const j=z.attributes,W=F.getAttributes(),X=D.defaultAttributeValues;for(const K in W){const H=W[K];if(H.location>=0){let oe=j[K];if(oe===void 0&&(K==="instanceMatrix"&&y.instanceMatrix&&(oe=y.instanceMatrix),K==="instanceColor"&&y.instanceColor&&(oe=y.instanceColor)),oe!==void 0){const he=oe.normalized,Ee=oe.itemSize,Ve=e.get(oe);if(Ve===void 0)continue;const st=Ve.buffer,ht=Ve.type,qe=Ve.bytesPerElement,$=ht===s.INT||ht===s.UNSIGNED_INT||oe.gpuType===Oo;if(oe.isInterleavedBufferAttribute){const Z=oe.data,pe=Z.stride,Ue=oe.offset;if(Z.isInstancedInterleavedBuffer){for(let be=0;be<H.locationSize;be++)f(H.location+be,Z.meshPerAttribute);y.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let be=0;be<H.locationSize;be++)m(H.location+be);s.bindBuffer(s.ARRAY_BUFFER,st);for(let be=0;be<H.locationSize;be++)E(H.location+be,Ee/H.locationSize,ht,he,pe*qe,(Ue+Ee/H.locationSize*be)*qe,$)}else{if(oe.isInstancedBufferAttribute){for(let Z=0;Z<H.locationSize;Z++)f(H.location+Z,oe.meshPerAttribute);y.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let Z=0;Z<H.locationSize;Z++)m(H.location+Z);s.bindBuffer(s.ARRAY_BUFFER,st);for(let Z=0;Z<H.locationSize;Z++)E(H.location+Z,Ee/H.locationSize,ht,he,Ee*qe,Ee/H.locationSize*Z*qe,$)}}else if(X!==void 0){const he=X[K];if(he!==void 0)switch(he.length){case 2:s.vertexAttrib2fv(H.location,he);break;case 3:s.vertexAttrib3fv(H.location,he);break;case 4:s.vertexAttrib4fv(H.location,he);break;default:s.vertexAttrib1fv(H.location,he)}}}}M()}function A(){L();for(const y in n){const D=n[y];for(const F in D){const z=D[F];for(const j in z)h(z[j].object),delete z[j];delete D[F]}delete n[y]}}function R(y){if(n[y.id]===void 0)return;const D=n[y.id];for(const F in D){const z=D[F];for(const j in z)h(z[j].object),delete z[j];delete D[F]}delete n[y.id]}function P(y){for(const D in n){const F=n[D];if(F[y.id]===void 0)continue;const z=F[y.id];for(const j in z)h(z[j].object),delete z[j];delete F[y.id]}}function L(){b(),o=!0,r!==i&&(r=i,l(r.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:L,resetDefaultState:b,dispose:A,releaseStatesOfGeometry:R,releaseStatesOfProgram:P,initAttributes:_,enableAttribute:m,disableUnusedAttributes:M}}function tp(s,e,t){let n;function i(l){n=l}function r(l,h){s.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,d){d!==0&&(s.drawArraysInstanced(n,l,h,d),t.update(h,n,d))}function a(l,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,d);let p=0;for(let g=0;g<d;g++)p+=h[g];t.update(p,n,1)}function c(l,h,d,u){if(d===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)o(l[g],h[g],u[g]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,h,0,u,0,d);let g=0;for(let _=0;_<d;_++)g+=h[_]*u[_];t.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function np(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const P=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(P){return!(P!==tn&&n.convert(P)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(P){const L=P===ns&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(P!==mn&&n.convert(P)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==wn&&!L)}function c(P){if(P==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const d=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),f=s.getParameter(s.MAX_VERTEX_ATTRIBS),M=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),E=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,R=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:M,maxVaryings:E,maxFragmentUniforms:v,vertexTextures:A,maxSamples:R}}function ip(s){const e=this;let t=null,n=0,i=!1,r=!1;const o=new an,a=new Be,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const p=d.length!==0||u||n!==0||i;return i=u,n=d.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,p){const g=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,f=s.get(d);if(!i||g===null||g.length===0||r&&!m)r?h(null):l();else{const M=r?0:n,E=M*4;let v=f.clippingState||null;c.value=v,v=h(g,u,E,p);for(let A=0;A!==E;++A)v[A]=t[A];f.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,p,g){const _=d!==null?d.length:0;let m=null;if(_!==0){if(m=c.value,g!==!0||m===null){const f=p+_*4,M=u.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<f)&&(m=new Float32Array(f));for(let E=0,v=p;E!==_;++E,v+=4)o.copy(d[E]).applyMatrix4(M,a),o.normal.toArray(m,v),m[v+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function sp(s){let e=new WeakMap;function t(o,a){return a===Yr?o.mapping=Pi:a===Kr&&(o.mapping=Di),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Yr||a===Kr)if(e.has(o)){const c=e.get(o).texture;return t(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new Zh(c.height);return l.fromEquirectangularTexture(s,o),e.set(o,l),o.addEventListener("dispose",i),t(l.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const Ti=4,qa=[.125,.215,.35,.446,.526,.582],Qn=20,wr=new cc,Ya=new Ie;let Ar=null,Rr=0,Cr=0,Pr=!1;const Kn=(1+Math.sqrt(5))/2,Si=1/Kn,Ka=[new T(-Kn,Si,0),new T(Kn,Si,0),new T(-Si,0,Kn),new T(Si,0,Kn),new T(0,Kn,-Si),new T(0,Kn,Si),new T(-1,1,-1),new T(1,1,-1),new T(-1,1,1),new T(1,1,1)],rp=new T;class Za{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,r={}){const{size:o=256,position:a=rp}=r;Ar=this._renderer.getRenderTarget(),Rr=this._renderer.getActiveCubeFace(),Cr=this._renderer.getActiveMipmapLevel(),Pr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,i,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=el(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Qa(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ar,Rr,Cr),this._renderer.xr.enabled=Pr,e.scissorTest=!1,Is(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Pi||e.mapping===Di?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ar=this._renderer.getRenderTarget(),Rr=this._renderer.getActiveCubeFace(),Cr=this._renderer.getActiveMipmapLevel(),Pr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:cn,minFilter:cn,generateMipmaps:!1,type:ns,format:tn,colorSpace:Li,depthBuffer:!1},i=Ja(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ja(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=op(r)),this._blurMaterial=ap(r,e,t)}return i}_compileMaterial(e){const t=new Ce(this._lodPlanes[0],e);this._renderer.compile(t,wr)}_sceneToCubeUV(e,t,n,i,r){const c=new $t(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,p=d.toneMapping;d.getClearColor(Ya),d.toneMapping=kn,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(i),d.clearDepth(),d.setRenderTarget(null));const _=new mt({name:"PMREM.Background",side:Ft,depthWrite:!1,depthTest:!1}),m=new Ce(new Ze,_);let f=!1;const M=e.background;M?M.isColor&&(_.color.copy(M),e.background=null,f=!0):(_.color.copy(Ya),f=!0);for(let E=0;E<6;E++){const v=E%3;v===0?(c.up.set(0,l[E],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[E],r.y,r.z)):v===1?(c.up.set(0,0,l[E]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[E],r.z)):(c.up.set(0,l[E],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[E]));const A=this._cubeSize;Is(i,v*A,E>2?A:0,A,A),d.setRenderTarget(i),f&&d.render(m,c),d.render(e,c)}m.geometry.dispose(),m.material.dispose(),d.toneMapping=p,d.autoClear=u,e.background=M}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===Pi||e.mapping===Di;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=el()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Qa());const r=i?this._cubemapMaterial:this._equirectMaterial,o=new Ce(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const c=this._cubeSize;Is(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,wr)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Ka[(i-r-1)%Ka.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new Ce(this._lodPlanes[i],l),u=l.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Qn-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):Qn;m>Qn&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Qn}`);const f=[];let M=0;for(let P=0;P<Qn;++P){const L=P/_,b=Math.exp(-L*L/2);f.push(b),P===0?M+=b:P<m&&(M+=2*b)}for(let P=0;P<f.length;P++)f[P]=f[P]/M;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=f,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:E}=this;u.dTheta.value=g,u.mipInt.value=E-n;const v=this._sizeLods[i],A=3*v*(i>E-Ti?i-E+Ti:0),R=4*(this._cubeSize-v);Is(t,A,R,3*v,2*v),c.setRenderTarget(t),c.render(d,wr)}}function op(s){const e=[],t=[],n=[];let i=s;const r=s-Ti+1+qa.length;for(let o=0;o<r;o++){const a=Math.pow(2,i);t.push(a);let c=1/a;o>s-Ti?c=qa[o-s+Ti-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,d=1+l,u=[h,h,d,h,d,d,h,h,d,d,h,d],p=6,g=6,_=3,m=2,f=1,M=new Float32Array(_*g*p),E=new Float32Array(m*g*p),v=new Float32Array(f*g*p);for(let R=0;R<p;R++){const P=R%3*2/3-1,L=R>2?0:-1,b=[P,L,0,P+2/3,L,0,P+2/3,L+1,0,P,L,0,P+2/3,L+1,0,P,L+1,0];M.set(b,_*g*R),E.set(u,m*g*R);const y=[R,R,R,R,R,R];v.set(y,f*g*R)}const A=new Mt;A.setAttribute("position",new dn(M,_)),A.setAttribute("uv",new dn(E,m)),A.setAttribute("faceIndex",new dn(v,f)),e.push(A),i>Ti&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Ja(s,e,t){const n=new ri(s,e,t);return n.texture.mapping=Ys,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Is(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function ap(s,e,t){const n=new Float32Array(Qn),i=new T(0,1,0);return new Hn({name:"SphericalGaussianBlur",defines:{n:Qn,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:ea(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Bn,depthTest:!1,depthWrite:!1})}function Qa(){return new Hn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ea(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Bn,depthTest:!1,depthWrite:!1})}function el(){return new Hn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ea(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Bn,depthTest:!1,depthWrite:!1})}function ea(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function lp(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===Yr||c===Kr,h=c===Pi||c===Di;if(l||h){let d=e.get(a);const u=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return t===null&&(t=new Za(s)),d=l?t.fromEquirectangular(a,d):t.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),d.texture;if(d!==void 0)return d.texture;{const p=a.image;return l&&p&&p.height>0||h&&p&&i(p)?(t===null&&(t=new Za(s)),d=l?t.fromEquirectangular(a):t.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function i(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function cp(s){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&Ji("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function hp(s,e,t,n){const i={},r=new WeakMap;function o(d){const u=d.target;u.index!==null&&e.remove(u.index);for(const g in u.attributes)e.remove(u.attributes[g]);u.removeEventListener("dispose",o),delete i[u.id];const p=r.get(u);p&&(e.remove(p),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function a(d,u){return i[u.id]===!0||(u.addEventListener("dispose",o),i[u.id]=!0,t.memory.geometries++),u}function c(d){const u=d.attributes;for(const p in u)e.update(u[p],s.ARRAY_BUFFER)}function l(d){const u=[],p=d.index,g=d.attributes.position;let _=0;if(p!==null){const M=p.array;_=p.version;for(let E=0,v=M.length;E<v;E+=3){const A=M[E+0],R=M[E+1],P=M[E+2];u.push(A,R,R,P,P,A)}}else if(g!==void 0){const M=g.array;_=g.version;for(let E=0,v=M.length/3-1;E<v;E+=3){const A=E+0,R=E+1,P=E+2;u.push(A,R,R,P,P,A)}}else return;const m=new(Yl(u)?Ql:Jl)(u,1);m.version=_;const f=r.get(d);f&&e.remove(f),r.set(d,m)}function h(d){const u=r.get(d);if(u){const p=d.index;p!==null&&u.version<p.version&&l(d)}else l(d);return r.get(d)}return{get:a,update:c,getWireframeAttribute:h}}function dp(s,e,t){let n;function i(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,p){s.drawElements(n,p,r,u*o),t.update(p,n,1)}function l(u,p,g){g!==0&&(s.drawElementsInstanced(n,p,r,u*o,g),t.update(p,n,g))}function h(u,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,u,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];t.update(m,n,1)}function d(u,p,g,_){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<u.length;f++)l(u[f]/o,p[f],_[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,u,0,_,0,g);let f=0;for(let M=0;M<g;M++)f+=p[M]*_[M];t.update(f,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function up(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function fp(s,e,t){const n=new WeakMap,i=new tt;function r(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0;let u=n.get(a);if(u===void 0||u.count!==d){let y=function(){L.dispose(),n.delete(a),a.removeEventListener("dispose",y)};var p=y;u!==void 0&&u.texture.dispose();const g=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,f=a.morphAttributes.position||[],M=a.morphAttributes.normal||[],E=a.morphAttributes.color||[];let v=0;g===!0&&(v=1),_===!0&&(v=2),m===!0&&(v=3);let A=a.attributes.position.count*v,R=1;A>e.maxTextureSize&&(R=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);const P=new Float32Array(A*R*4*d),L=new Kl(P,A,R,d);L.type=wn,L.needsUpdate=!0;const b=v*4;for(let D=0;D<d;D++){const F=f[D],z=M[D],j=E[D],W=A*R*4*D;for(let X=0;X<F.count;X++){const K=X*b;g===!0&&(i.fromBufferAttribute(F,X),P[W+K+0]=i.x,P[W+K+1]=i.y,P[W+K+2]=i.z,P[W+K+3]=0),_===!0&&(i.fromBufferAttribute(z,X),P[W+K+4]=i.x,P[W+K+5]=i.y,P[W+K+6]=i.z,P[W+K+7]=0),m===!0&&(i.fromBufferAttribute(j,X),P[W+K+8]=i.x,P[W+K+9]=i.y,P[W+K+10]=i.z,P[W+K+11]=j.itemSize===4?i.w:1)}}u={count:d,texture:L,size:new Ae(A,R)},n.set(a,u),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const _=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(s,"morphTargetBaseInfluence",_),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function pp(s,e,t,n){let i=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,d=e.get(c,h);if(i.get(d)!==l&&(e.update(d),i.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){const u=c.skeleton;i.get(u)!==l&&(u.update(),i.set(u,l))}return d}function o(){i=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}const dc=new Ot,tl=new oc(1,1),uc=new Kl,fc=new Ih,pc=new nc,nl=[],il=[],sl=new Float32Array(16),rl=new Float32Array(9),ol=new Float32Array(4);function Fi(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let r=nl[i];if(r===void 0&&(r=new Float32Array(i),nl[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function St(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function bt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Zs(s,e){let t=il[e];t===void 0&&(t=new Int32Array(e),il[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function mp(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function gp(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(St(t,e))return;s.uniform2fv(this.addr,e),bt(t,e)}}function _p(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(St(t,e))return;s.uniform3fv(this.addr,e),bt(t,e)}}function vp(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(St(t,e))return;s.uniform4fv(this.addr,e),bt(t,e)}}function xp(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(St(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),bt(t,e)}else{if(St(t,n))return;ol.set(n),s.uniformMatrix2fv(this.addr,!1,ol),bt(t,n)}}function Mp(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(St(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),bt(t,e)}else{if(St(t,n))return;rl.set(n),s.uniformMatrix3fv(this.addr,!1,rl),bt(t,n)}}function yp(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(St(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),bt(t,e)}else{if(St(t,n))return;sl.set(n),s.uniformMatrix4fv(this.addr,!1,sl),bt(t,n)}}function Sp(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function bp(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(St(t,e))return;s.uniform2iv(this.addr,e),bt(t,e)}}function Ep(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(St(t,e))return;s.uniform3iv(this.addr,e),bt(t,e)}}function Tp(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(St(t,e))return;s.uniform4iv(this.addr,e),bt(t,e)}}function wp(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Ap(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(St(t,e))return;s.uniform2uiv(this.addr,e),bt(t,e)}}function Rp(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(St(t,e))return;s.uniform3uiv(this.addr,e),bt(t,e)}}function Cp(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(St(t,e))return;s.uniform4uiv(this.addr,e),bt(t,e)}}function Pp(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(tl.compareFunction=ql,r=tl):r=dc,t.setTexture2D(e||r,i)}function Dp(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||fc,i)}function Lp(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||pc,i)}function Up(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||uc,i)}function Ip(s){switch(s){case 5126:return mp;case 35664:return gp;case 35665:return _p;case 35666:return vp;case 35674:return xp;case 35675:return Mp;case 35676:return yp;case 5124:case 35670:return Sp;case 35667:case 35671:return bp;case 35668:case 35672:return Ep;case 35669:case 35673:return Tp;case 5125:return wp;case 36294:return Ap;case 36295:return Rp;case 36296:return Cp;case 35678:case 36198:case 36298:case 36306:case 35682:return Pp;case 35679:case 36299:case 36307:return Dp;case 35680:case 36300:case 36308:case 36293:return Lp;case 36289:case 36303:case 36311:case 36292:return Up}}function Np(s,e){s.uniform1fv(this.addr,e)}function Fp(s,e){const t=Fi(e,this.size,2);s.uniform2fv(this.addr,t)}function Op(s,e){const t=Fi(e,this.size,3);s.uniform3fv(this.addr,t)}function Bp(s,e){const t=Fi(e,this.size,4);s.uniform4fv(this.addr,t)}function kp(s,e){const t=Fi(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function zp(s,e){const t=Fi(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Hp(s,e){const t=Fi(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Vp(s,e){s.uniform1iv(this.addr,e)}function Gp(s,e){s.uniform2iv(this.addr,e)}function Wp(s,e){s.uniform3iv(this.addr,e)}function jp(s,e){s.uniform4iv(this.addr,e)}function Xp(s,e){s.uniform1uiv(this.addr,e)}function $p(s,e){s.uniform2uiv(this.addr,e)}function qp(s,e){s.uniform3uiv(this.addr,e)}function Yp(s,e){s.uniform4uiv(this.addr,e)}function Kp(s,e,t){const n=this.cache,i=e.length,r=Zs(t,i);St(n,r)||(s.uniform1iv(this.addr,r),bt(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||dc,r[o])}function Zp(s,e,t){const n=this.cache,i=e.length,r=Zs(t,i);St(n,r)||(s.uniform1iv(this.addr,r),bt(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||fc,r[o])}function Jp(s,e,t){const n=this.cache,i=e.length,r=Zs(t,i);St(n,r)||(s.uniform1iv(this.addr,r),bt(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||pc,r[o])}function Qp(s,e,t){const n=this.cache,i=e.length,r=Zs(t,i);St(n,r)||(s.uniform1iv(this.addr,r),bt(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||uc,r[o])}function em(s){switch(s){case 5126:return Np;case 35664:return Fp;case 35665:return Op;case 35666:return Bp;case 35674:return kp;case 35675:return zp;case 35676:return Hp;case 5124:case 35670:return Vp;case 35667:case 35671:return Gp;case 35668:case 35672:return Wp;case 35669:case 35673:return jp;case 5125:return Xp;case 36294:return $p;case 36295:return qp;case 36296:return Yp;case 35678:case 36198:case 36298:case 36306:case 35682:return Kp;case 35679:case 36299:case 36307:return Zp;case 35680:case 36300:case 36308:case 36293:return Jp;case 36289:case 36303:case 36311:case 36292:return Qp}}class tm{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ip(t.type)}}class nm{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=em(t.type)}}class im{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(e,t[a.id],n)}}}const Dr=/(\w+)(\])?(\[|\.)?/g;function al(s,e){s.seq.push(e),s.map[e.id]=e}function sm(s,e,t){const n=s.name,i=n.length;for(Dr.lastIndex=0;;){const r=Dr.exec(n),o=Dr.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){al(t,l===void 0?new tm(a,s,e):new nm(a,s,e));break}else{let d=t.map[a];d===void 0&&(d=new im(a),al(t,d)),t=d}}}class Vs{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);sm(r,o,this)}}setValue(e,t,n,i){const r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){const a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,r=e.length;i!==r;++i){const o=e[i];o.id in t&&n.push(o)}return n}}function ll(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}const rm=37297;let om=0;function am(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const cl=new Be;function lm(s){$e._getMatrix(cl,$e.workingColorSpace,s);const e=`mat3( ${cl.elements.map(t=>t.toFixed(4))} )`;switch($e.getTransfer(s)){case Ws:return[e,"LinearTransferOETF"];case Qe:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function hl(s,e,t){const n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+am(s.getShaderSource(e),a)}else return r}function cm(s,e){const t=lm(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function hm(s,e){let t;switch(e){case qc:t="Linear";break;case Yc:t="Reinhard";break;case Kc:t="Cineon";break;case Ol:t="ACESFilmic";break;case Jc:t="AgX";break;case Qc:t="Neutral";break;case Zc:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ns=new T;function dm(){$e.getLuminanceCoefficients(Ns);const s=Ns.x.toFixed(4),e=Ns.y.toFixed(4),t=Ns.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function um(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Wi).join(`
`)}function fm(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function pm(s,e){const t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(e,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function Wi(s){return s!==""}function dl(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ul(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const mm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Co(s){return s.replace(mm,_m)}const gm=new Map;function _m(s,e){let t=ze[e];if(t===void 0){const n=gm.get(e);if(n!==void 0)t=ze[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Co(t)}const vm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fl(s){return s.replace(vm,xm)}function xm(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function pl(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Mm(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Il?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===Nl?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===bn&&(e="SHADOWMAP_TYPE_VSM"),e}function ym(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Pi:case Di:e="ENVMAP_TYPE_CUBE";break;case Ys:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Sm(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Di:e="ENVMAP_MODE_REFRACTION";break}return e}function bm(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Fl:e="ENVMAP_BLENDING_MULTIPLY";break;case Xc:e="ENVMAP_BLENDING_MIX";break;case $c:e="ENVMAP_BLENDING_ADD";break}return e}function Em(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Tm(s,e,t,n){const i=s.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const c=Mm(t),l=ym(t),h=Sm(t),d=bm(t),u=Em(t),p=um(t),g=fm(r),_=i.createProgram();let m,f,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Wi).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Wi).join(`
`),f.length>0&&(f+=`
`)):(m=[pl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Wi).join(`
`),f=[pl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==kn?"#define TONE_MAPPING":"",t.toneMapping!==kn?ze.tonemapping_pars_fragment:"",t.toneMapping!==kn?hm("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ze.colorspace_pars_fragment,cm("linearToOutputTexel",t.outputColorSpace),dm(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Wi).join(`
`)),o=Co(o),o=dl(o,t),o=ul(o,t),a=Co(a),a=dl(a,t),a=ul(a,t),o=fl(o),a=fl(a),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===ga?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ga?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const E=M+m+o,v=M+f+a,A=ll(i,i.VERTEX_SHADER,E),R=ll(i,i.FRAGMENT_SHADER,v);i.attachShader(_,A),i.attachShader(_,R),t.index0AttributeName!==void 0?i.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function P(D){if(s.debug.checkShaderErrors){const F=i.getProgramInfoLog(_)||"",z=i.getShaderInfoLog(A)||"",j=i.getShaderInfoLog(R)||"",W=F.trim(),X=z.trim(),K=j.trim();let H=!0,oe=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(H=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,_,A,R);else{const he=hl(i,A,"vertex"),Ee=hl(i,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+W+`
`+he+`
`+Ee)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(X===""||K==="")&&(oe=!1);oe&&(D.diagnostics={runnable:H,programLog:W,vertexShader:{log:X,prefix:m},fragmentShader:{log:K,prefix:f}})}i.deleteShader(A),i.deleteShader(R),L=new Vs(i,_),b=pm(i,_)}let L;this.getUniforms=function(){return L===void 0&&P(this),L};let b;this.getAttributes=function(){return b===void 0&&P(this),b};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=i.getProgramParameter(_,rm)),y},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=om++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=A,this.fragmentShader=R,this}let wm=0;class Am{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Rm(e),t.set(e,n)),n}}class Rm{constructor(e){this.id=wm++,this.code=e,this.usedTimes=0}}function Cm(s,e,t,n,i,r,o){const a=new jo,c=new Am,l=new Set,h=[],d=i.logarithmicDepthBuffer,u=i.vertexTextures;let p=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(b){return l.add(b),b===0?"uv":`uv${b}`}function m(b,y,D,F,z){const j=F.fog,W=z.geometry,X=b.isMeshStandardMaterial?F.environment:null,K=(b.isMeshStandardMaterial?t:e).get(b.envMap||X),H=K&&K.mapping===Ys?K.image.height:null,oe=g[b.type];b.precision!==null&&(p=i.getMaxPrecision(b.precision),p!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));const he=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Ee=he!==void 0?he.length:0;let Ve=0;W.morphAttributes.position!==void 0&&(Ve=1),W.morphAttributes.normal!==void 0&&(Ve=2),W.morphAttributes.color!==void 0&&(Ve=3);let st,ht,qe,$;if(oe){const Ye=ln[oe];st=Ye.vertexShader,ht=Ye.fragmentShader}else st=b.vertexShader,ht=b.fragmentShader,c.update(b),qe=c.getVertexShaderID(b),$=c.getFragmentShaderID(b);const Z=s.getRenderTarget(),pe=s.state.buffers.depth.getReversed(),Ue=z.isInstancedMesh===!0,be=z.isBatchedMesh===!0,We=!!b.map,Rt=!!b.matcap,C=!!K,dt=!!b.aoMap,Fe=!!b.lightMap,De=!!b.bumpMap,_e=!!b.normalMap,ut=!!b.displacementMap,ve=!!b.emissiveMap,ke=!!b.metalnessMap,Et=!!b.roughnessMap,_t=b.anisotropy>0,w=b.clearcoat>0,x=b.dispersion>0,O=b.iridescence>0,G=b.sheen>0,Y=b.transmission>0,V=_t&&!!b.anisotropyMap,Se=w&&!!b.clearcoatMap,ie=w&&!!b.clearcoatNormalMap,xe=w&&!!b.clearcoatRoughnessMap,Me=O&&!!b.iridescenceMap,te=O&&!!b.iridescenceThicknessMap,ce=G&&!!b.sheenColorMap,Pe=G&&!!b.sheenRoughnessMap,ye=!!b.specularMap,ae=!!b.specularColorMap,Oe=!!b.specularIntensityMap,U=Y&&!!b.transmissionMap,ne=Y&&!!b.thicknessMap,se=!!b.gradientMap,fe=!!b.alphaMap,Q=b.alphaTest>0,q=!!b.alphaHash,ge=!!b.extensions;let Ne=kn;b.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(Ne=s.toneMapping);const rt={shaderID:oe,shaderType:b.type,shaderName:b.name,vertexShader:st,fragmentShader:ht,defines:b.defines,customVertexShaderID:qe,customFragmentShaderID:$,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:be,batchingColor:be&&z._colorsTexture!==null,instancing:Ue,instancingColor:Ue&&z.instanceColor!==null,instancingMorph:Ue&&z.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:Z===null?s.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:Li,alphaToCoverage:!!b.alphaToCoverage,map:We,matcap:Rt,envMap:C,envMapMode:C&&K.mapping,envMapCubeUVHeight:H,aoMap:dt,lightMap:Fe,bumpMap:De,normalMap:_e,displacementMap:u&&ut,emissiveMap:ve,normalMapObjectSpace:_e&&b.normalMapType===ih,normalMapTangentSpace:_e&&b.normalMapType===$l,metalnessMap:ke,roughnessMap:Et,anisotropy:_t,anisotropyMap:V,clearcoat:w,clearcoatMap:Se,clearcoatNormalMap:ie,clearcoatRoughnessMap:xe,dispersion:x,iridescence:O,iridescenceMap:Me,iridescenceThicknessMap:te,sheen:G,sheenColorMap:ce,sheenRoughnessMap:Pe,specularMap:ye,specularColorMap:ae,specularIntensityMap:Oe,transmission:Y,transmissionMap:U,thicknessMap:ne,gradientMap:se,opaque:b.transparent===!1&&b.blending===wi&&b.alphaToCoverage===!1,alphaMap:fe,alphaTest:Q,alphaHash:q,combine:b.combine,mapUv:We&&_(b.map.channel),aoMapUv:dt&&_(b.aoMap.channel),lightMapUv:Fe&&_(b.lightMap.channel),bumpMapUv:De&&_(b.bumpMap.channel),normalMapUv:_e&&_(b.normalMap.channel),displacementMapUv:ut&&_(b.displacementMap.channel),emissiveMapUv:ve&&_(b.emissiveMap.channel),metalnessMapUv:ke&&_(b.metalnessMap.channel),roughnessMapUv:Et&&_(b.roughnessMap.channel),anisotropyMapUv:V&&_(b.anisotropyMap.channel),clearcoatMapUv:Se&&_(b.clearcoatMap.channel),clearcoatNormalMapUv:ie&&_(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xe&&_(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Me&&_(b.iridescenceMap.channel),iridescenceThicknessMapUv:te&&_(b.iridescenceThicknessMap.channel),sheenColorMapUv:ce&&_(b.sheenColorMap.channel),sheenRoughnessMapUv:Pe&&_(b.sheenRoughnessMap.channel),specularMapUv:ye&&_(b.specularMap.channel),specularColorMapUv:ae&&_(b.specularColorMap.channel),specularIntensityMapUv:Oe&&_(b.specularIntensityMap.channel),transmissionMapUv:U&&_(b.transmissionMap.channel),thicknessMapUv:ne&&_(b.thicknessMap.channel),alphaMapUv:fe&&_(b.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(_e||_t),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!W.attributes.uv&&(We||fe),fog:!!j,useFog:b.fog===!0,fogExp2:!!j&&j.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:pe,skinning:z.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:Ee,morphTextureStride:Ve,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:s.shadowMap.enabled&&D.length>0,shadowMapType:s.shadowMap.type,toneMapping:Ne,decodeVideoTexture:We&&b.map.isVideoTexture===!0&&$e.getTransfer(b.map.colorSpace)===Qe,decodeVideoTextureEmissive:ve&&b.emissiveMap.isVideoTexture===!0&&$e.getTransfer(b.emissiveMap.colorSpace)===Qe,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===zt,flipSided:b.side===Ft,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:ge&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ge&&b.extensions.multiDraw===!0||be)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return rt.vertexUv1s=l.has(1),rt.vertexUv2s=l.has(2),rt.vertexUv3s=l.has(3),l.clear(),rt}function f(b){const y=[];if(b.shaderID?y.push(b.shaderID):(y.push(b.customVertexShaderID),y.push(b.customFragmentShaderID)),b.defines!==void 0)for(const D in b.defines)y.push(D),y.push(b.defines[D]);return b.isRawShaderMaterial===!1&&(M(y,b),E(y,b),y.push(s.outputColorSpace)),y.push(b.customProgramCacheKey),y.join()}function M(b,y){b.push(y.precision),b.push(y.outputColorSpace),b.push(y.envMapMode),b.push(y.envMapCubeUVHeight),b.push(y.mapUv),b.push(y.alphaMapUv),b.push(y.lightMapUv),b.push(y.aoMapUv),b.push(y.bumpMapUv),b.push(y.normalMapUv),b.push(y.displacementMapUv),b.push(y.emissiveMapUv),b.push(y.metalnessMapUv),b.push(y.roughnessMapUv),b.push(y.anisotropyMapUv),b.push(y.clearcoatMapUv),b.push(y.clearcoatNormalMapUv),b.push(y.clearcoatRoughnessMapUv),b.push(y.iridescenceMapUv),b.push(y.iridescenceThicknessMapUv),b.push(y.sheenColorMapUv),b.push(y.sheenRoughnessMapUv),b.push(y.specularMapUv),b.push(y.specularColorMapUv),b.push(y.specularIntensityMapUv),b.push(y.transmissionMapUv),b.push(y.thicknessMapUv),b.push(y.combine),b.push(y.fogExp2),b.push(y.sizeAttenuation),b.push(y.morphTargetsCount),b.push(y.morphAttributeCount),b.push(y.numDirLights),b.push(y.numPointLights),b.push(y.numSpotLights),b.push(y.numSpotLightMaps),b.push(y.numHemiLights),b.push(y.numRectAreaLights),b.push(y.numDirLightShadows),b.push(y.numPointLightShadows),b.push(y.numSpotLightShadows),b.push(y.numSpotLightShadowsWithMaps),b.push(y.numLightProbes),b.push(y.shadowMapType),b.push(y.toneMapping),b.push(y.numClippingPlanes),b.push(y.numClipIntersection),b.push(y.depthPacking)}function E(b,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),y.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),b.push(a.mask)}function v(b){const y=g[b.type];let D;if(y){const F=ln[y];D=$h.clone(F.uniforms)}else D=b.uniforms;return D}function A(b,y){let D;for(let F=0,z=h.length;F<z;F++){const j=h[F];if(j.cacheKey===y){D=j,++D.usedTimes;break}}return D===void 0&&(D=new Tm(s,y,b,r),h.push(D)),D}function R(b){if(--b.usedTimes===0){const y=h.indexOf(b);h[y]=h[h.length-1],h.pop(),b.destroy()}}function P(b){c.remove(b)}function L(){c.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:v,acquireProgram:A,releaseProgram:R,releaseShaderCache:P,programs:h,dispose:L}}function Pm(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function Dm(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function ml(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function gl(){const s=[];let e=0;const t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(d,u,p,g,_,m){let f=s[e];return f===void 0?(f={id:d.id,object:d,geometry:u,material:p,groupOrder:g,renderOrder:d.renderOrder,z:_,group:m},s[e]=f):(f.id=d.id,f.object=d,f.geometry=u,f.material=p,f.groupOrder=g,f.renderOrder=d.renderOrder,f.z=_,f.group=m),e++,f}function a(d,u,p,g,_,m){const f=o(d,u,p,g,_,m);p.transmission>0?n.push(f):p.transparent===!0?i.push(f):t.push(f)}function c(d,u,p,g,_,m){const f=o(d,u,p,g,_,m);p.transmission>0?n.unshift(f):p.transparent===!0?i.unshift(f):t.unshift(f)}function l(d,u){t.length>1&&t.sort(d||Dm),n.length>1&&n.sort(u||ml),i.length>1&&i.sort(u||ml)}function h(){for(let d=e,u=s.length;d<u;d++){const p=s[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:h,sort:l}}function Lm(){let s=new WeakMap;function e(n,i){const r=s.get(n);let o;return r===void 0?(o=new gl,s.set(n,[o])):i>=r.length?(o=new gl,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function Um(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new T,color:new Ie};break;case"SpotLight":t={position:new T,direction:new T,color:new Ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new T,color:new Ie,distance:0,decay:0};break;case"HemisphereLight":t={direction:new T,skyColor:new Ie,groundColor:new Ie};break;case"RectAreaLight":t={color:new Ie,position:new T,halfWidth:new T,halfHeight:new T};break}return s[e.id]=t,t}}}function Im(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let Nm=0;function Fm(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Om(s){const e=new Um,t=Im(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new T);const i=new T,r=new ct,o=new ct;function a(l){let h=0,d=0,u=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let p=0,g=0,_=0,m=0,f=0,M=0,E=0,v=0,A=0,R=0,P=0;l.sort(Fm);for(let b=0,y=l.length;b<y;b++){const D=l[b],F=D.color,z=D.intensity,j=D.distance,W=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=F.r*z,d+=F.g*z,u+=F.b*z;else if(D.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(D.sh.coefficients[X],z);P++}else if(D.isDirectionalLight){const X=e.get(D);if(X.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const K=D.shadow,H=t.get(D);H.shadowIntensity=K.intensity,H.shadowBias=K.bias,H.shadowNormalBias=K.normalBias,H.shadowRadius=K.radius,H.shadowMapSize=K.mapSize,n.directionalShadow[p]=H,n.directionalShadowMap[p]=W,n.directionalShadowMatrix[p]=D.shadow.matrix,M++}n.directional[p]=X,p++}else if(D.isSpotLight){const X=e.get(D);X.position.setFromMatrixPosition(D.matrixWorld),X.color.copy(F).multiplyScalar(z),X.distance=j,X.coneCos=Math.cos(D.angle),X.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),X.decay=D.decay,n.spot[_]=X;const K=D.shadow;if(D.map&&(n.spotLightMap[A]=D.map,A++,K.updateMatrices(D),D.castShadow&&R++),n.spotLightMatrix[_]=K.matrix,D.castShadow){const H=t.get(D);H.shadowIntensity=K.intensity,H.shadowBias=K.bias,H.shadowNormalBias=K.normalBias,H.shadowRadius=K.radius,H.shadowMapSize=K.mapSize,n.spotShadow[_]=H,n.spotShadowMap[_]=W,v++}_++}else if(D.isRectAreaLight){const X=e.get(D);X.color.copy(F).multiplyScalar(z),X.halfWidth.set(D.width*.5,0,0),X.halfHeight.set(0,D.height*.5,0),n.rectArea[m]=X,m++}else if(D.isPointLight){const X=e.get(D);if(X.color.copy(D.color).multiplyScalar(D.intensity),X.distance=D.distance,X.decay=D.decay,D.castShadow){const K=D.shadow,H=t.get(D);H.shadowIntensity=K.intensity,H.shadowBias=K.bias,H.shadowNormalBias=K.normalBias,H.shadowRadius=K.radius,H.shadowMapSize=K.mapSize,H.shadowCameraNear=K.camera.near,H.shadowCameraFar=K.camera.far,n.pointShadow[g]=H,n.pointShadowMap[g]=W,n.pointShadowMatrix[g]=D.shadow.matrix,E++}n.point[g]=X,g++}else if(D.isHemisphereLight){const X=e.get(D);X.skyColor.copy(D.color).multiplyScalar(z),X.groundColor.copy(D.groundColor).multiplyScalar(z),n.hemi[f]=X,f++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=re.LTC_FLOAT_1,n.rectAreaLTC2=re.LTC_FLOAT_2):(n.rectAreaLTC1=re.LTC_HALF_1,n.rectAreaLTC2=re.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;const L=n.hash;(L.directionalLength!==p||L.pointLength!==g||L.spotLength!==_||L.rectAreaLength!==m||L.hemiLength!==f||L.numDirectionalShadows!==M||L.numPointShadows!==E||L.numSpotShadows!==v||L.numSpotMaps!==A||L.numLightProbes!==P)&&(n.directional.length=p,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=E,n.pointShadowMap.length=E,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=E,n.spotLightMatrix.length=v+A-R,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=P,L.directionalLength=p,L.pointLength=g,L.spotLength=_,L.rectAreaLength=m,L.hemiLength=f,L.numDirectionalShadows=M,L.numPointShadows=E,L.numSpotShadows=v,L.numSpotMaps=A,L.numLightProbes=P,n.version=Nm++)}function c(l,h){let d=0,u=0,p=0,g=0,_=0;const m=h.matrixWorldInverse;for(let f=0,M=l.length;f<M;f++){const E=l[f];if(E.isDirectionalLight){const v=n.directional[d];v.direction.setFromMatrixPosition(E.matrixWorld),i.setFromMatrixPosition(E.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),d++}else if(E.isSpotLight){const v=n.spot[p];v.position.setFromMatrixPosition(E.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(E.matrixWorld),i.setFromMatrixPosition(E.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),p++}else if(E.isRectAreaLight){const v=n.rectArea[g];v.position.setFromMatrixPosition(E.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(E.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(E.width*.5,0,0),v.halfHeight.set(0,E.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(E.isPointLight){const v=n.point[u];v.position.setFromMatrixPosition(E.matrixWorld),v.position.applyMatrix4(m),u++}else if(E.isHemisphereLight){const v=n.hemi[_];v.direction.setFromMatrixPosition(E.matrixWorld),v.direction.transformDirection(m),_++}}}return{setup:a,setupView:c,state:n}}function _l(s){const e=new Om(s),t=[],n=[];function i(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Bm(s){let e=new WeakMap;function t(i,r=0){const o=e.get(i);let a;return o===void 0?(a=new _l(s),e.set(i,[a])):r>=o.length?(a=new _l(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const km=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,zm=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Hm(s,e,t){let n=new $o;const i=new Ae,r=new Ae,o=new tt,a=new sd({depthPacking:nh}),c=new rd,l={},h=t.maxTextureSize,d={[zn]:Ft,[Ft]:zn,[zt]:zt},u=new Hn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ae},radius:{value:4}},vertexShader:km,fragmentShader:zm}),p=u.clone();p.defines.HORIZONTAL_PASS=1;const g=new Mt;g.setAttribute("position",new dn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Ce(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Il;let f=this.type;this.render=function(R,P,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;const b=s.getRenderTarget(),y=s.getActiveCubeFace(),D=s.getActiveMipmapLevel(),F=s.state;F.setBlending(Bn),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const z=f!==bn&&this.type===bn,j=f===bn&&this.type!==bn;for(let W=0,X=R.length;W<X;W++){const K=R[W],H=K.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;i.copy(H.mapSize);const oe=H.getFrameExtents();if(i.multiply(oe),r.copy(H.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/oe.x),i.x=r.x*oe.x,H.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/oe.y),i.y=r.y*oe.y,H.mapSize.y=r.y)),H.map===null||z===!0||j===!0){const Ee=this.type!==bn?{minFilter:nn,magFilter:nn}:{};H.map!==null&&H.map.dispose(),H.map=new ri(i.x,i.y,Ee),H.map.texture.name=K.name+".shadowMap",H.camera.updateProjectionMatrix()}s.setRenderTarget(H.map),s.clear();const he=H.getViewportCount();for(let Ee=0;Ee<he;Ee++){const Ve=H.getViewport(Ee);o.set(r.x*Ve.x,r.y*Ve.y,r.x*Ve.z,r.y*Ve.w),F.viewport(o),H.updateMatrices(K,Ee),n=H.getFrustum(),v(P,L,H.camera,K,this.type)}H.isPointLightShadow!==!0&&this.type===bn&&M(H,L),H.needsUpdate=!1}f=this.type,m.needsUpdate=!1,s.setRenderTarget(b,y,D)};function M(R,P){const L=e.update(_);u.defines.VSM_SAMPLES!==R.blurSamples&&(u.defines.VSM_SAMPLES=R.blurSamples,p.defines.VSM_SAMPLES=R.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new ri(i.x,i.y)),u.uniforms.shadow_pass.value=R.map.texture,u.uniforms.resolution.value=R.mapSize,u.uniforms.radius.value=R.radius,s.setRenderTarget(R.mapPass),s.clear(),s.renderBufferDirect(P,null,L,u,_,null),p.uniforms.shadow_pass.value=R.mapPass.texture,p.uniforms.resolution.value=R.mapSize,p.uniforms.radius.value=R.radius,s.setRenderTarget(R.map),s.clear(),s.renderBufferDirect(P,null,L,p,_,null)}function E(R,P,L,b){let y=null;const D=L.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(D!==void 0)y=D;else if(y=L.isPointLight===!0?c:a,s.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){const F=y.uuid,z=P.uuid;let j=l[F];j===void 0&&(j={},l[F]=j);let W=j[z];W===void 0&&(W=y.clone(),j[z]=W,P.addEventListener("dispose",A)),y=W}if(y.visible=P.visible,y.wireframe=P.wireframe,b===bn?y.side=P.shadowSide!==null?P.shadowSide:P.side:y.side=P.shadowSide!==null?P.shadowSide:d[P.side],y.alphaMap=P.alphaMap,y.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,y.map=P.map,y.clipShadows=P.clipShadows,y.clippingPlanes=P.clippingPlanes,y.clipIntersection=P.clipIntersection,y.displacementMap=P.displacementMap,y.displacementScale=P.displacementScale,y.displacementBias=P.displacementBias,y.wireframeLinewidth=P.wireframeLinewidth,y.linewidth=P.linewidth,L.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const F=s.properties.get(y);F.light=L}return y}function v(R,P,L,b,y){if(R.visible===!1)return;if(R.layers.test(P.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&y===bn)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,R.matrixWorld);const z=e.update(R),j=R.material;if(Array.isArray(j)){const W=z.groups;for(let X=0,K=W.length;X<K;X++){const H=W[X],oe=j[H.materialIndex];if(oe&&oe.visible){const he=E(R,oe,b,y);R.onBeforeShadow(s,R,P,L,z,he,H),s.renderBufferDirect(L,null,z,he,R,H),R.onAfterShadow(s,R,P,L,z,he,H)}}}else if(j.visible){const W=E(R,j,b,y);R.onBeforeShadow(s,R,P,L,z,W,null),s.renderBufferDirect(L,null,z,W,R,null),R.onAfterShadow(s,R,P,L,z,W,null)}}const F=R.children;for(let z=0,j=F.length;z<j;z++)v(F[z],P,L,b,y)}function A(R){R.target.removeEventListener("dispose",A);for(const L in l){const b=l[L],y=R.target.uuid;y in b&&(b[y].dispose(),delete b[y])}}}const Vm={[Vr]:Gr,[Wr]:$r,[jr]:qr,[Ci]:Xr,[Gr]:Vr,[$r]:Wr,[qr]:jr,[Xr]:Ci};function Gm(s,e){function t(){let U=!1;const ne=new tt;let se=null;const fe=new tt(0,0,0,0);return{setMask:function(Q){se!==Q&&!U&&(s.colorMask(Q,Q,Q,Q),se=Q)},setLocked:function(Q){U=Q},setClear:function(Q,q,ge,Ne,rt){rt===!0&&(Q*=Ne,q*=Ne,ge*=Ne),ne.set(Q,q,ge,Ne),fe.equals(ne)===!1&&(s.clearColor(Q,q,ge,Ne),fe.copy(ne))},reset:function(){U=!1,se=null,fe.set(-1,0,0,0)}}}function n(){let U=!1,ne=!1,se=null,fe=null,Q=null;return{setReversed:function(q){if(ne!==q){const ge=e.get("EXT_clip_control");q?ge.clipControlEXT(ge.LOWER_LEFT_EXT,ge.ZERO_TO_ONE_EXT):ge.clipControlEXT(ge.LOWER_LEFT_EXT,ge.NEGATIVE_ONE_TO_ONE_EXT),ne=q;const Ne=Q;Q=null,this.setClear(Ne)}},getReversed:function(){return ne},setTest:function(q){q?Z(s.DEPTH_TEST):pe(s.DEPTH_TEST)},setMask:function(q){se!==q&&!U&&(s.depthMask(q),se=q)},setFunc:function(q){if(ne&&(q=Vm[q]),fe!==q){switch(q){case Vr:s.depthFunc(s.NEVER);break;case Gr:s.depthFunc(s.ALWAYS);break;case Wr:s.depthFunc(s.LESS);break;case Ci:s.depthFunc(s.LEQUAL);break;case jr:s.depthFunc(s.EQUAL);break;case Xr:s.depthFunc(s.GEQUAL);break;case $r:s.depthFunc(s.GREATER);break;case qr:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}fe=q}},setLocked:function(q){U=q},setClear:function(q){Q!==q&&(ne&&(q=1-q),s.clearDepth(q),Q=q)},reset:function(){U=!1,se=null,fe=null,Q=null,ne=!1}}}function i(){let U=!1,ne=null,se=null,fe=null,Q=null,q=null,ge=null,Ne=null,rt=null;return{setTest:function(Ye){U||(Ye?Z(s.STENCIL_TEST):pe(s.STENCIL_TEST))},setMask:function(Ye){ne!==Ye&&!U&&(s.stencilMask(Ye),ne=Ye)},setFunc:function(Ye,_n,rn){(se!==Ye||fe!==_n||Q!==rn)&&(s.stencilFunc(Ye,_n,rn),se=Ye,fe=_n,Q=rn)},setOp:function(Ye,_n,rn){(q!==Ye||ge!==_n||Ne!==rn)&&(s.stencilOp(Ye,_n,rn),q=Ye,ge=_n,Ne=rn)},setLocked:function(Ye){U=Ye},setClear:function(Ye){rt!==Ye&&(s.clearStencil(Ye),rt=Ye)},reset:function(){U=!1,ne=null,se=null,fe=null,Q=null,q=null,ge=null,Ne=null,rt=null}}}const r=new t,o=new n,a=new i,c=new WeakMap,l=new WeakMap;let h={},d={},u=new WeakMap,p=[],g=null,_=!1,m=null,f=null,M=null,E=null,v=null,A=null,R=null,P=new Ie(0,0,0),L=0,b=!1,y=null,D=null,F=null,z=null,j=null;const W=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,K=0;const H=s.getParameter(s.VERSION);H.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(H)[1]),X=K>=1):H.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),X=K>=2);let oe=null,he={};const Ee=s.getParameter(s.SCISSOR_BOX),Ve=s.getParameter(s.VIEWPORT),st=new tt().fromArray(Ee),ht=new tt().fromArray(Ve);function qe(U,ne,se,fe){const Q=new Uint8Array(4),q=s.createTexture();s.bindTexture(U,q),s.texParameteri(U,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(U,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let ge=0;ge<se;ge++)U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY?s.texImage3D(ne,0,s.RGBA,1,1,fe,0,s.RGBA,s.UNSIGNED_BYTE,Q):s.texImage2D(ne+ge,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Q);return q}const $={};$[s.TEXTURE_2D]=qe(s.TEXTURE_2D,s.TEXTURE_2D,1),$[s.TEXTURE_CUBE_MAP]=qe(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[s.TEXTURE_2D_ARRAY]=qe(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),$[s.TEXTURE_3D]=qe(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Z(s.DEPTH_TEST),o.setFunc(Ci),De(!1),_e(ha),Z(s.CULL_FACE),dt(Bn);function Z(U){h[U]!==!0&&(s.enable(U),h[U]=!0)}function pe(U){h[U]!==!1&&(s.disable(U),h[U]=!1)}function Ue(U,ne){return d[U]!==ne?(s.bindFramebuffer(U,ne),d[U]=ne,U===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=ne),U===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=ne),!0):!1}function be(U,ne){let se=p,fe=!1;if(U){se=u.get(ne),se===void 0&&(se=[],u.set(ne,se));const Q=U.textures;if(se.length!==Q.length||se[0]!==s.COLOR_ATTACHMENT0){for(let q=0,ge=Q.length;q<ge;q++)se[q]=s.COLOR_ATTACHMENT0+q;se.length=Q.length,fe=!0}}else se[0]!==s.BACK&&(se[0]=s.BACK,fe=!0);fe&&s.drawBuffers(se)}function We(U){return g!==U?(s.useProgram(U),g=U,!0):!1}const Rt={[Jn]:s.FUNC_ADD,[Cc]:s.FUNC_SUBTRACT,[Pc]:s.FUNC_REVERSE_SUBTRACT};Rt[Dc]=s.MIN,Rt[Lc]=s.MAX;const C={[Uc]:s.ZERO,[Ic]:s.ONE,[Nc]:s.SRC_COLOR,[zr]:s.SRC_ALPHA,[Hc]:s.SRC_ALPHA_SATURATE,[kc]:s.DST_COLOR,[Oc]:s.DST_ALPHA,[Fc]:s.ONE_MINUS_SRC_COLOR,[Hr]:s.ONE_MINUS_SRC_ALPHA,[zc]:s.ONE_MINUS_DST_COLOR,[Bc]:s.ONE_MINUS_DST_ALPHA,[Vc]:s.CONSTANT_COLOR,[Gc]:s.ONE_MINUS_CONSTANT_COLOR,[Wc]:s.CONSTANT_ALPHA,[jc]:s.ONE_MINUS_CONSTANT_ALPHA};function dt(U,ne,se,fe,Q,q,ge,Ne,rt,Ye){if(U===Bn){_===!0&&(pe(s.BLEND),_=!1);return}if(_===!1&&(Z(s.BLEND),_=!0),U!==Rc){if(U!==m||Ye!==b){if((f!==Jn||v!==Jn)&&(s.blendEquation(s.FUNC_ADD),f=Jn,v=Jn),Ye)switch(U){case wi:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case da:s.blendFunc(s.ONE,s.ONE);break;case ua:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case fa:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case wi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case da:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case ua:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case fa:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}M=null,E=null,A=null,R=null,P.set(0,0,0),L=0,m=U,b=Ye}return}Q=Q||ne,q=q||se,ge=ge||fe,(ne!==f||Q!==v)&&(s.blendEquationSeparate(Rt[ne],Rt[Q]),f=ne,v=Q),(se!==M||fe!==E||q!==A||ge!==R)&&(s.blendFuncSeparate(C[se],C[fe],C[q],C[ge]),M=se,E=fe,A=q,R=ge),(Ne.equals(P)===!1||rt!==L)&&(s.blendColor(Ne.r,Ne.g,Ne.b,rt),P.copy(Ne),L=rt),m=U,b=!1}function Fe(U,ne){U.side===zt?pe(s.CULL_FACE):Z(s.CULL_FACE);let se=U.side===Ft;ne&&(se=!se),De(se),U.blending===wi&&U.transparent===!1?dt(Bn):dt(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);const fe=U.stencilWrite;a.setTest(fe),fe&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),ve(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?Z(s.SAMPLE_ALPHA_TO_COVERAGE):pe(s.SAMPLE_ALPHA_TO_COVERAGE)}function De(U){y!==U&&(U?s.frontFace(s.CW):s.frontFace(s.CCW),y=U)}function _e(U){U!==wc?(Z(s.CULL_FACE),U!==D&&(U===ha?s.cullFace(s.BACK):U===Ac?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):pe(s.CULL_FACE),D=U}function ut(U){U!==F&&(X&&s.lineWidth(U),F=U)}function ve(U,ne,se){U?(Z(s.POLYGON_OFFSET_FILL),(z!==ne||j!==se)&&(s.polygonOffset(ne,se),z=ne,j=se)):pe(s.POLYGON_OFFSET_FILL)}function ke(U){U?Z(s.SCISSOR_TEST):pe(s.SCISSOR_TEST)}function Et(U){U===void 0&&(U=s.TEXTURE0+W-1),oe!==U&&(s.activeTexture(U),oe=U)}function _t(U,ne,se){se===void 0&&(oe===null?se=s.TEXTURE0+W-1:se=oe);let fe=he[se];fe===void 0&&(fe={type:void 0,texture:void 0},he[se]=fe),(fe.type!==U||fe.texture!==ne)&&(oe!==se&&(s.activeTexture(se),oe=se),s.bindTexture(U,ne||$[U]),fe.type=U,fe.texture=ne)}function w(){const U=he[oe];U!==void 0&&U.type!==void 0&&(s.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function x(){try{s.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function O(){try{s.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function G(){try{s.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Y(){try{s.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function V(){try{s.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Se(){try{s.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ie(){try{s.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function xe(){try{s.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Me(){try{s.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function te(){try{s.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ce(U){st.equals(U)===!1&&(s.scissor(U.x,U.y,U.z,U.w),st.copy(U))}function Pe(U){ht.equals(U)===!1&&(s.viewport(U.x,U.y,U.z,U.w),ht.copy(U))}function ye(U,ne){let se=l.get(ne);se===void 0&&(se=new WeakMap,l.set(ne,se));let fe=se.get(U);fe===void 0&&(fe=s.getUniformBlockIndex(ne,U.name),se.set(U,fe))}function ae(U,ne){const fe=l.get(ne).get(U);c.get(ne)!==fe&&(s.uniformBlockBinding(ne,fe,U.__bindingPointIndex),c.set(ne,fe))}function Oe(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},oe=null,he={},d={},u=new WeakMap,p=[],g=null,_=!1,m=null,f=null,M=null,E=null,v=null,A=null,R=null,P=new Ie(0,0,0),L=0,b=!1,y=null,D=null,F=null,z=null,j=null,st.set(0,0,s.canvas.width,s.canvas.height),ht.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Z,disable:pe,bindFramebuffer:Ue,drawBuffers:be,useProgram:We,setBlending:dt,setMaterial:Fe,setFlipSided:De,setCullFace:_e,setLineWidth:ut,setPolygonOffset:ve,setScissorTest:ke,activeTexture:Et,bindTexture:_t,unbindTexture:w,compressedTexImage2D:x,compressedTexImage3D:O,texImage2D:Me,texImage3D:te,updateUBOMapping:ye,uniformBlockBinding:ae,texStorage2D:ie,texStorage3D:xe,texSubImage2D:G,texSubImage3D:Y,compressedTexSubImage2D:V,compressedTexSubImage3D:Se,scissor:ce,viewport:Pe,reset:Oe}}function Wm(s,e,t,n,i,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ae,h=new WeakMap;let d;const u=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,x){return p?new OffscreenCanvas(w,x):Xs("canvas")}function _(w,x,O){let G=1;const Y=_t(w);if((Y.width>O||Y.height>O)&&(G=O/Math.max(Y.width,Y.height)),G<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){const V=Math.floor(G*Y.width),Se=Math.floor(G*Y.height);d===void 0&&(d=g(V,Se));const ie=x?g(V,Se):d;return ie.width=V,ie.height=Se,ie.getContext("2d").drawImage(w,0,0,V,Se),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Y.width+"x"+Y.height+") to ("+V+"x"+Se+")."),ie}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Y.width+"x"+Y.height+")."),w;return w}function m(w){return w.generateMipmaps}function f(w){s.generateMipmap(w)}function M(w){return w.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?s.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function E(w,x,O,G,Y=!1){if(w!==null){if(s[w]!==void 0)return s[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let V=x;if(x===s.RED&&(O===s.FLOAT&&(V=s.R32F),O===s.HALF_FLOAT&&(V=s.R16F),O===s.UNSIGNED_BYTE&&(V=s.R8)),x===s.RED_INTEGER&&(O===s.UNSIGNED_BYTE&&(V=s.R8UI),O===s.UNSIGNED_SHORT&&(V=s.R16UI),O===s.UNSIGNED_INT&&(V=s.R32UI),O===s.BYTE&&(V=s.R8I),O===s.SHORT&&(V=s.R16I),O===s.INT&&(V=s.R32I)),x===s.RG&&(O===s.FLOAT&&(V=s.RG32F),O===s.HALF_FLOAT&&(V=s.RG16F),O===s.UNSIGNED_BYTE&&(V=s.RG8)),x===s.RG_INTEGER&&(O===s.UNSIGNED_BYTE&&(V=s.RG8UI),O===s.UNSIGNED_SHORT&&(V=s.RG16UI),O===s.UNSIGNED_INT&&(V=s.RG32UI),O===s.BYTE&&(V=s.RG8I),O===s.SHORT&&(V=s.RG16I),O===s.INT&&(V=s.RG32I)),x===s.RGB_INTEGER&&(O===s.UNSIGNED_BYTE&&(V=s.RGB8UI),O===s.UNSIGNED_SHORT&&(V=s.RGB16UI),O===s.UNSIGNED_INT&&(V=s.RGB32UI),O===s.BYTE&&(V=s.RGB8I),O===s.SHORT&&(V=s.RGB16I),O===s.INT&&(V=s.RGB32I)),x===s.RGBA_INTEGER&&(O===s.UNSIGNED_BYTE&&(V=s.RGBA8UI),O===s.UNSIGNED_SHORT&&(V=s.RGBA16UI),O===s.UNSIGNED_INT&&(V=s.RGBA32UI),O===s.BYTE&&(V=s.RGBA8I),O===s.SHORT&&(V=s.RGBA16I),O===s.INT&&(V=s.RGBA32I)),x===s.RGB&&(O===s.UNSIGNED_INT_5_9_9_9_REV&&(V=s.RGB9_E5),O===s.UNSIGNED_INT_10F_11F_11F_REV&&(V=s.R11F_G11F_B10F)),x===s.RGBA){const Se=Y?Ws:$e.getTransfer(G);O===s.FLOAT&&(V=s.RGBA32F),O===s.HALF_FLOAT&&(V=s.RGBA16F),O===s.UNSIGNED_BYTE&&(V=Se===Qe?s.SRGB8_ALPHA8:s.RGBA8),O===s.UNSIGNED_SHORT_4_4_4_4&&(V=s.RGBA4),O===s.UNSIGNED_SHORT_5_5_5_1&&(V=s.RGB5_A1)}return(V===s.R16F||V===s.R32F||V===s.RG16F||V===s.RG32F||V===s.RGBA16F||V===s.RGBA32F)&&e.get("EXT_color_buffer_float"),V}function v(w,x){let O;return w?x===null||x===ii||x===qi?O=s.DEPTH24_STENCIL8:x===wn?O=s.DEPTH32F_STENCIL8:x===$i&&(O=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===ii||x===qi?O=s.DEPTH_COMPONENT24:x===wn?O=s.DEPTH_COMPONENT32F:x===$i&&(O=s.DEPTH_COMPONENT16),O}function A(w,x){return m(w)===!0||w.isFramebufferTexture&&w.minFilter!==nn&&w.minFilter!==cn?Math.log2(Math.max(x.width,x.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?x.mipmaps.length:1}function R(w){const x=w.target;x.removeEventListener("dispose",R),L(x),x.isVideoTexture&&h.delete(x)}function P(w){const x=w.target;x.removeEventListener("dispose",P),y(x)}function L(w){const x=n.get(w);if(x.__webglInit===void 0)return;const O=w.source,G=u.get(O);if(G){const Y=G[x.__cacheKey];Y.usedTimes--,Y.usedTimes===0&&b(w),Object.keys(G).length===0&&u.delete(O)}n.remove(w)}function b(w){const x=n.get(w);s.deleteTexture(x.__webglTexture);const O=w.source,G=u.get(O);delete G[x.__cacheKey],o.memory.textures--}function y(w){const x=n.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),n.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let G=0;G<6;G++){if(Array.isArray(x.__webglFramebuffer[G]))for(let Y=0;Y<x.__webglFramebuffer[G].length;Y++)s.deleteFramebuffer(x.__webglFramebuffer[G][Y]);else s.deleteFramebuffer(x.__webglFramebuffer[G]);x.__webglDepthbuffer&&s.deleteRenderbuffer(x.__webglDepthbuffer[G])}else{if(Array.isArray(x.__webglFramebuffer))for(let G=0;G<x.__webglFramebuffer.length;G++)s.deleteFramebuffer(x.__webglFramebuffer[G]);else s.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&s.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&s.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let G=0;G<x.__webglColorRenderbuffer.length;G++)x.__webglColorRenderbuffer[G]&&s.deleteRenderbuffer(x.__webglColorRenderbuffer[G]);x.__webglDepthRenderbuffer&&s.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const O=w.textures;for(let G=0,Y=O.length;G<Y;G++){const V=n.get(O[G]);V.__webglTexture&&(s.deleteTexture(V.__webglTexture),o.memory.textures--),n.remove(O[G])}n.remove(w)}let D=0;function F(){D=0}function z(){const w=D;return w>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+i.maxTextures),D+=1,w}function j(w){const x=[];return x.push(w.wrapS),x.push(w.wrapT),x.push(w.wrapR||0),x.push(w.magFilter),x.push(w.minFilter),x.push(w.anisotropy),x.push(w.internalFormat),x.push(w.format),x.push(w.type),x.push(w.generateMipmaps),x.push(w.premultiplyAlpha),x.push(w.flipY),x.push(w.unpackAlignment),x.push(w.colorSpace),x.join()}function W(w,x){const O=n.get(w);if(w.isVideoTexture&&ke(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&O.__version!==w.version){const G=w.image;if(G===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(G.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(O,w,x);return}}else w.isExternalTexture&&(O.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,O.__webglTexture,s.TEXTURE0+x)}function X(w,x){const O=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&O.__version!==w.version){$(O,w,x);return}t.bindTexture(s.TEXTURE_2D_ARRAY,O.__webglTexture,s.TEXTURE0+x)}function K(w,x){const O=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&O.__version!==w.version){$(O,w,x);return}t.bindTexture(s.TEXTURE_3D,O.__webglTexture,s.TEXTURE0+x)}function H(w,x){const O=n.get(w);if(w.version>0&&O.__version!==w.version){Z(O,w,x);return}t.bindTexture(s.TEXTURE_CUBE_MAP,O.__webglTexture,s.TEXTURE0+x)}const oe={[Gs]:s.REPEAT,[ei]:s.CLAMP_TO_EDGE,[Zr]:s.MIRRORED_REPEAT},he={[nn]:s.NEAREST,[eh]:s.NEAREST_MIPMAP_NEAREST,[ds]:s.NEAREST_MIPMAP_LINEAR,[cn]:s.LINEAR,[er]:s.LINEAR_MIPMAP_NEAREST,[ti]:s.LINEAR_MIPMAP_LINEAR},Ee={[sh]:s.NEVER,[hh]:s.ALWAYS,[rh]:s.LESS,[ql]:s.LEQUAL,[oh]:s.EQUAL,[ch]:s.GEQUAL,[ah]:s.GREATER,[lh]:s.NOTEQUAL};function Ve(w,x){if(x.type===wn&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===cn||x.magFilter===er||x.magFilter===ds||x.magFilter===ti||x.minFilter===cn||x.minFilter===er||x.minFilter===ds||x.minFilter===ti)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(w,s.TEXTURE_WRAP_S,oe[x.wrapS]),s.texParameteri(w,s.TEXTURE_WRAP_T,oe[x.wrapT]),(w===s.TEXTURE_3D||w===s.TEXTURE_2D_ARRAY)&&s.texParameteri(w,s.TEXTURE_WRAP_R,oe[x.wrapR]),s.texParameteri(w,s.TEXTURE_MAG_FILTER,he[x.magFilter]),s.texParameteri(w,s.TEXTURE_MIN_FILTER,he[x.minFilter]),x.compareFunction&&(s.texParameteri(w,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(w,s.TEXTURE_COMPARE_FUNC,Ee[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===nn||x.minFilter!==ds&&x.minFilter!==ti||x.type===wn&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){const O=e.get("EXT_texture_filter_anisotropic");s.texParameterf(w,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,i.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function st(w,x){let O=!1;w.__webglInit===void 0&&(w.__webglInit=!0,x.addEventListener("dispose",R));const G=x.source;let Y=u.get(G);Y===void 0&&(Y={},u.set(G,Y));const V=j(x);if(V!==w.__cacheKey){Y[V]===void 0&&(Y[V]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,O=!0),Y[V].usedTimes++;const Se=Y[w.__cacheKey];Se!==void 0&&(Y[w.__cacheKey].usedTimes--,Se.usedTimes===0&&b(x)),w.__cacheKey=V,w.__webglTexture=Y[V].texture}return O}function ht(w,x,O){return Math.floor(Math.floor(w/O)/x)}function qe(w,x,O,G){const V=w.updateRanges;if(V.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,x.width,x.height,O,G,x.data);else{V.sort((te,ce)=>te.start-ce.start);let Se=0;for(let te=1;te<V.length;te++){const ce=V[Se],Pe=V[te],ye=ce.start+ce.count,ae=ht(Pe.start,x.width,4),Oe=ht(ce.start,x.width,4);Pe.start<=ye+1&&ae===Oe&&ht(Pe.start+Pe.count-1,x.width,4)===ae?ce.count=Math.max(ce.count,Pe.start+Pe.count-ce.start):(++Se,V[Se]=Pe)}V.length=Se+1;const ie=s.getParameter(s.UNPACK_ROW_LENGTH),xe=s.getParameter(s.UNPACK_SKIP_PIXELS),Me=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,x.width);for(let te=0,ce=V.length;te<ce;te++){const Pe=V[te],ye=Math.floor(Pe.start/4),ae=Math.ceil(Pe.count/4),Oe=ye%x.width,U=Math.floor(ye/x.width),ne=ae,se=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,Oe),s.pixelStorei(s.UNPACK_SKIP_ROWS,U),t.texSubImage2D(s.TEXTURE_2D,0,Oe,U,ne,se,O,G,x.data)}w.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,ie),s.pixelStorei(s.UNPACK_SKIP_PIXELS,xe),s.pixelStorei(s.UNPACK_SKIP_ROWS,Me)}}function $(w,x,O){let G=s.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(G=s.TEXTURE_2D_ARRAY),x.isData3DTexture&&(G=s.TEXTURE_3D);const Y=st(w,x),V=x.source;t.bindTexture(G,w.__webglTexture,s.TEXTURE0+O);const Se=n.get(V);if(V.version!==Se.__version||Y===!0){t.activeTexture(s.TEXTURE0+O);const ie=$e.getPrimaries($e.workingColorSpace),xe=x.colorSpace===Fn?null:$e.getPrimaries(x.colorSpace),Me=x.colorSpace===Fn||ie===xe?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,x.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,x.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me);let te=_(x.image,!1,i.maxTextureSize);te=Et(x,te);const ce=r.convert(x.format,x.colorSpace),Pe=r.convert(x.type);let ye=E(x.internalFormat,ce,Pe,x.colorSpace,x.isVideoTexture);Ve(G,x);let ae;const Oe=x.mipmaps,U=x.isVideoTexture!==!0,ne=Se.__version===void 0||Y===!0,se=V.dataReady,fe=A(x,te);if(x.isDepthTexture)ye=v(x.format===Ki,x.type),ne&&(U?t.texStorage2D(s.TEXTURE_2D,1,ye,te.width,te.height):t.texImage2D(s.TEXTURE_2D,0,ye,te.width,te.height,0,ce,Pe,null));else if(x.isDataTexture)if(Oe.length>0){U&&ne&&t.texStorage2D(s.TEXTURE_2D,fe,ye,Oe[0].width,Oe[0].height);for(let Q=0,q=Oe.length;Q<q;Q++)ae=Oe[Q],U?se&&t.texSubImage2D(s.TEXTURE_2D,Q,0,0,ae.width,ae.height,ce,Pe,ae.data):t.texImage2D(s.TEXTURE_2D,Q,ye,ae.width,ae.height,0,ce,Pe,ae.data);x.generateMipmaps=!1}else U?(ne&&t.texStorage2D(s.TEXTURE_2D,fe,ye,te.width,te.height),se&&qe(x,te,ce,Pe)):t.texImage2D(s.TEXTURE_2D,0,ye,te.width,te.height,0,ce,Pe,te.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){U&&ne&&t.texStorage3D(s.TEXTURE_2D_ARRAY,fe,ye,Oe[0].width,Oe[0].height,te.depth);for(let Q=0,q=Oe.length;Q<q;Q++)if(ae=Oe[Q],x.format!==tn)if(ce!==null)if(U){if(se)if(x.layerUpdates.size>0){const ge=$a(ae.width,ae.height,x.format,x.type);for(const Ne of x.layerUpdates){const rt=ae.data.subarray(Ne*ge/ae.data.BYTES_PER_ELEMENT,(Ne+1)*ge/ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Q,0,0,Ne,ae.width,ae.height,1,ce,rt)}x.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Q,0,0,0,ae.width,ae.height,te.depth,ce,ae.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Q,ye,ae.width,ae.height,te.depth,0,ae.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?se&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,Q,0,0,0,ae.width,ae.height,te.depth,ce,Pe,ae.data):t.texImage3D(s.TEXTURE_2D_ARRAY,Q,ye,ae.width,ae.height,te.depth,0,ce,Pe,ae.data)}else{U&&ne&&t.texStorage2D(s.TEXTURE_2D,fe,ye,Oe[0].width,Oe[0].height);for(let Q=0,q=Oe.length;Q<q;Q++)ae=Oe[Q],x.format!==tn?ce!==null?U?se&&t.compressedTexSubImage2D(s.TEXTURE_2D,Q,0,0,ae.width,ae.height,ce,ae.data):t.compressedTexImage2D(s.TEXTURE_2D,Q,ye,ae.width,ae.height,0,ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?se&&t.texSubImage2D(s.TEXTURE_2D,Q,0,0,ae.width,ae.height,ce,Pe,ae.data):t.texImage2D(s.TEXTURE_2D,Q,ye,ae.width,ae.height,0,ce,Pe,ae.data)}else if(x.isDataArrayTexture)if(U){if(ne&&t.texStorage3D(s.TEXTURE_2D_ARRAY,fe,ye,te.width,te.height,te.depth),se)if(x.layerUpdates.size>0){const Q=$a(te.width,te.height,x.format,x.type);for(const q of x.layerUpdates){const ge=te.data.subarray(q*Q/te.data.BYTES_PER_ELEMENT,(q+1)*Q/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,q,te.width,te.height,1,ce,Pe,ge)}x.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,ce,Pe,te.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,ye,te.width,te.height,te.depth,0,ce,Pe,te.data);else if(x.isData3DTexture)U?(ne&&t.texStorage3D(s.TEXTURE_3D,fe,ye,te.width,te.height,te.depth),se&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,ce,Pe,te.data)):t.texImage3D(s.TEXTURE_3D,0,ye,te.width,te.height,te.depth,0,ce,Pe,te.data);else if(x.isFramebufferTexture){if(ne)if(U)t.texStorage2D(s.TEXTURE_2D,fe,ye,te.width,te.height);else{let Q=te.width,q=te.height;for(let ge=0;ge<fe;ge++)t.texImage2D(s.TEXTURE_2D,ge,ye,Q,q,0,ce,Pe,null),Q>>=1,q>>=1}}else if(Oe.length>0){if(U&&ne){const Q=_t(Oe[0]);t.texStorage2D(s.TEXTURE_2D,fe,ye,Q.width,Q.height)}for(let Q=0,q=Oe.length;Q<q;Q++)ae=Oe[Q],U?se&&t.texSubImage2D(s.TEXTURE_2D,Q,0,0,ce,Pe,ae):t.texImage2D(s.TEXTURE_2D,Q,ye,ce,Pe,ae);x.generateMipmaps=!1}else if(U){if(ne){const Q=_t(te);t.texStorage2D(s.TEXTURE_2D,fe,ye,Q.width,Q.height)}se&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ce,Pe,te)}else t.texImage2D(s.TEXTURE_2D,0,ye,ce,Pe,te);m(x)&&f(G),Se.__version=V.version,x.onUpdate&&x.onUpdate(x)}w.__version=x.version}function Z(w,x,O){if(x.image.length!==6)return;const G=st(w,x),Y=x.source;t.bindTexture(s.TEXTURE_CUBE_MAP,w.__webglTexture,s.TEXTURE0+O);const V=n.get(Y);if(Y.version!==V.__version||G===!0){t.activeTexture(s.TEXTURE0+O);const Se=$e.getPrimaries($e.workingColorSpace),ie=x.colorSpace===Fn?null:$e.getPrimaries(x.colorSpace),xe=x.colorSpace===Fn||Se===ie?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,x.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,x.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,xe);const Me=x.isCompressedTexture||x.image[0].isCompressedTexture,te=x.image[0]&&x.image[0].isDataTexture,ce=[];for(let q=0;q<6;q++)!Me&&!te?ce[q]=_(x.image[q],!0,i.maxCubemapSize):ce[q]=te?x.image[q].image:x.image[q],ce[q]=Et(x,ce[q]);const Pe=ce[0],ye=r.convert(x.format,x.colorSpace),ae=r.convert(x.type),Oe=E(x.internalFormat,ye,ae,x.colorSpace),U=x.isVideoTexture!==!0,ne=V.__version===void 0||G===!0,se=Y.dataReady;let fe=A(x,Pe);Ve(s.TEXTURE_CUBE_MAP,x);let Q;if(Me){U&&ne&&t.texStorage2D(s.TEXTURE_CUBE_MAP,fe,Oe,Pe.width,Pe.height);for(let q=0;q<6;q++){Q=ce[q].mipmaps;for(let ge=0;ge<Q.length;ge++){const Ne=Q[ge];x.format!==tn?ye!==null?U?se&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+q,ge,0,0,Ne.width,Ne.height,ye,Ne.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+q,ge,Oe,Ne.width,Ne.height,0,Ne.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?se&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+q,ge,0,0,Ne.width,Ne.height,ye,ae,Ne.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+q,ge,Oe,Ne.width,Ne.height,0,ye,ae,Ne.data)}}}else{if(Q=x.mipmaps,U&&ne){Q.length>0&&fe++;const q=_t(ce[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,fe,Oe,q.width,q.height)}for(let q=0;q<6;q++)if(te){U?se&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,0,0,ce[q].width,ce[q].height,ye,ae,ce[q].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,Oe,ce[q].width,ce[q].height,0,ye,ae,ce[q].data);for(let ge=0;ge<Q.length;ge++){const rt=Q[ge].image[q].image;U?se&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+q,ge+1,0,0,rt.width,rt.height,ye,ae,rt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+q,ge+1,Oe,rt.width,rt.height,0,ye,ae,rt.data)}}else{U?se&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,0,0,ye,ae,ce[q]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,Oe,ye,ae,ce[q]);for(let ge=0;ge<Q.length;ge++){const Ne=Q[ge];U?se&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+q,ge+1,0,0,ye,ae,Ne.image[q]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+q,ge+1,Oe,ye,ae,Ne.image[q])}}}m(x)&&f(s.TEXTURE_CUBE_MAP),V.__version=Y.version,x.onUpdate&&x.onUpdate(x)}w.__version=x.version}function pe(w,x,O,G,Y,V){const Se=r.convert(O.format,O.colorSpace),ie=r.convert(O.type),xe=E(O.internalFormat,Se,ie,O.colorSpace),Me=n.get(x),te=n.get(O);if(te.__renderTarget=x,!Me.__hasExternalTextures){const ce=Math.max(1,x.width>>V),Pe=Math.max(1,x.height>>V);Y===s.TEXTURE_3D||Y===s.TEXTURE_2D_ARRAY?t.texImage3D(Y,V,xe,ce,Pe,x.depth,0,Se,ie,null):t.texImage2D(Y,V,xe,ce,Pe,0,Se,ie,null)}t.bindFramebuffer(s.FRAMEBUFFER,w),ve(x)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,G,Y,te.__webglTexture,0,ut(x)):(Y===s.TEXTURE_2D||Y>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Y<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,G,Y,te.__webglTexture,V),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ue(w,x,O){if(s.bindRenderbuffer(s.RENDERBUFFER,w),x.depthBuffer){const G=x.depthTexture,Y=G&&G.isDepthTexture?G.type:null,V=v(x.stencilBuffer,Y),Se=x.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ie=ut(x);ve(x)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ie,V,x.width,x.height):O?s.renderbufferStorageMultisample(s.RENDERBUFFER,ie,V,x.width,x.height):s.renderbufferStorage(s.RENDERBUFFER,V,x.width,x.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Se,s.RENDERBUFFER,w)}else{const G=x.textures;for(let Y=0;Y<G.length;Y++){const V=G[Y],Se=r.convert(V.format,V.colorSpace),ie=r.convert(V.type),xe=E(V.internalFormat,Se,ie,V.colorSpace),Me=ut(x);O&&ve(x)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Me,xe,x.width,x.height):ve(x)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Me,xe,x.width,x.height):s.renderbufferStorage(s.RENDERBUFFER,xe,x.width,x.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function be(w,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,w),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const G=n.get(x.depthTexture);G.__renderTarget=x,(!G.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),W(x.depthTexture,0);const Y=G.__webglTexture,V=ut(x);if(x.depthTexture.format===Yi)ve(x)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Y,0,V):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Y,0);else if(x.depthTexture.format===Ki)ve(x)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Y,0,V):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Y,0);else throw new Error("Unknown depthTexture format")}function We(w){const x=n.get(w),O=w.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==w.depthTexture){const G=w.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),G){const Y=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,G.removeEventListener("dispose",Y)};G.addEventListener("dispose",Y),x.__depthDisposeCallback=Y}x.__boundDepthTexture=G}if(w.depthTexture&&!x.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");const G=w.texture.mipmaps;G&&G.length>0?be(x.__webglFramebuffer[0],w):be(x.__webglFramebuffer,w)}else if(O){x.__webglDepthbuffer=[];for(let G=0;G<6;G++)if(t.bindFramebuffer(s.FRAMEBUFFER,x.__webglFramebuffer[G]),x.__webglDepthbuffer[G]===void 0)x.__webglDepthbuffer[G]=s.createRenderbuffer(),Ue(x.__webglDepthbuffer[G],w,!1);else{const Y=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,V=x.__webglDepthbuffer[G];s.bindRenderbuffer(s.RENDERBUFFER,V),s.framebufferRenderbuffer(s.FRAMEBUFFER,Y,s.RENDERBUFFER,V)}}else{const G=w.texture.mipmaps;if(G&&G.length>0?t.bindFramebuffer(s.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=s.createRenderbuffer(),Ue(x.__webglDepthbuffer,w,!1);else{const Y=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,V=x.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,V),s.framebufferRenderbuffer(s.FRAMEBUFFER,Y,s.RENDERBUFFER,V)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Rt(w,x,O){const G=n.get(w);x!==void 0&&pe(G.__webglFramebuffer,w,w.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),O!==void 0&&We(w)}function C(w){const x=w.texture,O=n.get(w),G=n.get(x);w.addEventListener("dispose",P);const Y=w.textures,V=w.isWebGLCubeRenderTarget===!0,Se=Y.length>1;if(Se||(G.__webglTexture===void 0&&(G.__webglTexture=s.createTexture()),G.__version=x.version,o.memory.textures++),V){O.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(x.mipmaps&&x.mipmaps.length>0){O.__webglFramebuffer[ie]=[];for(let xe=0;xe<x.mipmaps.length;xe++)O.__webglFramebuffer[ie][xe]=s.createFramebuffer()}else O.__webglFramebuffer[ie]=s.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){O.__webglFramebuffer=[];for(let ie=0;ie<x.mipmaps.length;ie++)O.__webglFramebuffer[ie]=s.createFramebuffer()}else O.__webglFramebuffer=s.createFramebuffer();if(Se)for(let ie=0,xe=Y.length;ie<xe;ie++){const Me=n.get(Y[ie]);Me.__webglTexture===void 0&&(Me.__webglTexture=s.createTexture(),o.memory.textures++)}if(w.samples>0&&ve(w)===!1){O.__webglMultisampledFramebuffer=s.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let ie=0;ie<Y.length;ie++){const xe=Y[ie];O.__webglColorRenderbuffer[ie]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,O.__webglColorRenderbuffer[ie]);const Me=r.convert(xe.format,xe.colorSpace),te=r.convert(xe.type),ce=E(xe.internalFormat,Me,te,xe.colorSpace,w.isXRRenderTarget===!0),Pe=ut(w);s.renderbufferStorageMultisample(s.RENDERBUFFER,Pe,ce,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ie,s.RENDERBUFFER,O.__webglColorRenderbuffer[ie])}s.bindRenderbuffer(s.RENDERBUFFER,null),w.depthBuffer&&(O.__webglDepthRenderbuffer=s.createRenderbuffer(),Ue(O.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(V){t.bindTexture(s.TEXTURE_CUBE_MAP,G.__webglTexture),Ve(s.TEXTURE_CUBE_MAP,x);for(let ie=0;ie<6;ie++)if(x.mipmaps&&x.mipmaps.length>0)for(let xe=0;xe<x.mipmaps.length;xe++)pe(O.__webglFramebuffer[ie][xe],w,x,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,xe);else pe(O.__webglFramebuffer[ie],w,x,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);m(x)&&f(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Se){for(let ie=0,xe=Y.length;ie<xe;ie++){const Me=Y[ie],te=n.get(Me);let ce=s.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(ce=w.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ce,te.__webglTexture),Ve(ce,Me),pe(O.__webglFramebuffer,w,Me,s.COLOR_ATTACHMENT0+ie,ce,0),m(Me)&&f(ce)}t.unbindTexture()}else{let ie=s.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(ie=w.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ie,G.__webglTexture),Ve(ie,x),x.mipmaps&&x.mipmaps.length>0)for(let xe=0;xe<x.mipmaps.length;xe++)pe(O.__webglFramebuffer[xe],w,x,s.COLOR_ATTACHMENT0,ie,xe);else pe(O.__webglFramebuffer,w,x,s.COLOR_ATTACHMENT0,ie,0);m(x)&&f(ie),t.unbindTexture()}w.depthBuffer&&We(w)}function dt(w){const x=w.textures;for(let O=0,G=x.length;O<G;O++){const Y=x[O];if(m(Y)){const V=M(w),Se=n.get(Y).__webglTexture;t.bindTexture(V,Se),f(V),t.unbindTexture()}}}const Fe=[],De=[];function _e(w){if(w.samples>0){if(ve(w)===!1){const x=w.textures,O=w.width,G=w.height;let Y=s.COLOR_BUFFER_BIT;const V=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Se=n.get(w),ie=x.length>1;if(ie)for(let Me=0;Me<x.length;Me++)t.bindFramebuffer(s.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Me,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Se.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Me,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer);const xe=w.texture.mipmaps;xe&&xe.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Se.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let Me=0;Me<x.length;Me++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(Y|=s.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(Y|=s.STENCIL_BUFFER_BIT)),ie){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Se.__webglColorRenderbuffer[Me]);const te=n.get(x[Me]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,te,0)}s.blitFramebuffer(0,0,O,G,0,0,O,G,Y,s.NEAREST),c===!0&&(Fe.length=0,De.length=0,Fe.push(s.COLOR_ATTACHMENT0+Me),w.depthBuffer&&w.resolveDepthBuffer===!1&&(Fe.push(V),De.push(V),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,De)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Fe))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ie)for(let Me=0;Me<x.length;Me++){t.bindFramebuffer(s.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Me,s.RENDERBUFFER,Se.__webglColorRenderbuffer[Me]);const te=n.get(x[Me]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Se.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Me,s.TEXTURE_2D,te,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&c){const x=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[x])}}}function ut(w){return Math.min(i.maxSamples,w.samples)}function ve(w){const x=n.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function ke(w){const x=o.render.frame;h.get(w)!==x&&(h.set(w,x),w.update())}function Et(w,x){const O=w.colorSpace,G=w.format,Y=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||O!==Li&&O!==Fn&&($e.getTransfer(O)===Qe?(G!==tn||Y!==mn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),x}function _t(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(l.width=w.naturalWidth||w.width,l.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(l.width=w.displayWidth,l.height=w.displayHeight):(l.width=w.width,l.height=w.height),l}this.allocateTextureUnit=z,this.resetTextureUnits=F,this.setTexture2D=W,this.setTexture2DArray=X,this.setTexture3D=K,this.setTextureCube=H,this.rebindTextures=Rt,this.setupRenderTarget=C,this.updateRenderTargetMipmap=dt,this.updateMultisampleRenderTarget=_e,this.setupDepthRenderbuffer=We,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=ve}function jm(s,e){function t(n,i=Fn){let r;const o=$e.getTransfer(i);if(n===mn)return s.UNSIGNED_BYTE;if(n===Bo)return s.UNSIGNED_SHORT_4_4_4_4;if(n===ko)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Hl)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Vl)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===kl)return s.BYTE;if(n===zl)return s.SHORT;if(n===$i)return s.UNSIGNED_SHORT;if(n===Oo)return s.INT;if(n===ii)return s.UNSIGNED_INT;if(n===wn)return s.FLOAT;if(n===ns)return s.HALF_FLOAT;if(n===Gl)return s.ALPHA;if(n===Wl)return s.RGB;if(n===tn)return s.RGBA;if(n===Yi)return s.DEPTH_COMPONENT;if(n===Ki)return s.DEPTH_STENCIL;if(n===jl)return s.RED;if(n===zo)return s.RED_INTEGER;if(n===Xl)return s.RG;if(n===Ho)return s.RG_INTEGER;if(n===Vo)return s.RGBA_INTEGER;if(n===Bs||n===ks||n===zs||n===Hs)if(o===Qe)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Bs)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ks)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===zs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Hs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Bs)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ks)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===zs)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Hs)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Jr||n===Qr||n===eo||n===to)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Jr)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Qr)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===eo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===to)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===no||n===io||n===so)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===no||n===io)return o===Qe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===so)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ro||n===oo||n===ao||n===lo||n===co||n===ho||n===uo||n===fo||n===po||n===mo||n===go||n===_o||n===vo||n===xo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ro)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===oo)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ao)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===lo)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===co)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ho)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===uo)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===fo)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===po)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===mo)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===go)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===_o)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===vo)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===xo)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Mo||n===yo||n===So)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Mo)return o===Qe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===yo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===So)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===bo||n===Eo||n===To||n===wo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===bo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Eo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===To)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===wo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===qi?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}const Xm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$m=`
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

}`;class qm{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new ac(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Hn({vertexShader:Xm,fragmentShader:$m,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ce(new ls(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Ym extends oi{constructor(e,t){super();const n=this;let i=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,d=null,u=null,p=null,g=null;const _=typeof XRWebGLBinding<"u",m=new qm,f={},M=t.getContextAttributes();let E=null,v=null;const A=[],R=[],P=new Ae;let L=null;const b=new $t;b.viewport=new tt;const y=new $t;y.viewport=new tt;const D=[b,y],F=new ud;let z=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let Z=A[$];return Z===void 0&&(Z=new yr,A[$]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function($){let Z=A[$];return Z===void 0&&(Z=new yr,A[$]=Z),Z.getGripSpace()},this.getHand=function($){let Z=A[$];return Z===void 0&&(Z=new yr,A[$]=Z),Z.getHandSpace()};function W($){const Z=R.indexOf($.inputSource);if(Z===-1)return;const pe=A[Z];pe!==void 0&&(pe.update($.inputSource,$.frame,l||o),pe.dispatchEvent({type:$.type,data:$.inputSource}))}function X(){i.removeEventListener("select",W),i.removeEventListener("selectstart",W),i.removeEventListener("selectend",W),i.removeEventListener("squeeze",W),i.removeEventListener("squeezestart",W),i.removeEventListener("squeezeend",W),i.removeEventListener("end",X),i.removeEventListener("inputsourceschange",K);for(let $=0;$<A.length;$++){const Z=R[$];Z!==null&&(R[$]=null,A[$].disconnect(Z))}z=null,j=null,m.reset();for(const $ in f)delete f[$];e.setRenderTarget(E),p=null,u=null,d=null,i=null,v=null,qe.stop(),n.isPresenting=!1,e.setPixelRatio(L),e.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(i,t)),d},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function($){if(i=$,i!==null){if(E=e.getRenderTarget(),i.addEventListener("select",W),i.addEventListener("selectstart",W),i.addEventListener("selectend",W),i.addEventListener("squeeze",W),i.addEventListener("squeezestart",W),i.addEventListener("squeezeend",W),i.addEventListener("end",X),i.addEventListener("inputsourceschange",K),M.xrCompatible!==!0&&await t.makeXRCompatible(),L=e.getPixelRatio(),e.getSize(P),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let pe=null,Ue=null,be=null;M.depth&&(be=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,pe=M.stencil?Ki:Yi,Ue=M.stencil?qi:ii);const We={colorFormat:t.RGBA8,depthFormat:be,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(We),i.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),v=new ri(u.textureWidth,u.textureHeight,{format:tn,type:mn,depthTexture:new oc(u.textureWidth,u.textureHeight,Ue,void 0,void 0,void 0,void 0,void 0,void 0,pe),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const pe={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(i,t,pe),i.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new ri(p.framebufferWidth,p.framebufferHeight,{format:tn,type:mn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),qe.setContext(i),qe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function K($){for(let Z=0;Z<$.removed.length;Z++){const pe=$.removed[Z],Ue=R.indexOf(pe);Ue>=0&&(R[Ue]=null,A[Ue].disconnect(pe))}for(let Z=0;Z<$.added.length;Z++){const pe=$.added[Z];let Ue=R.indexOf(pe);if(Ue===-1){for(let We=0;We<A.length;We++)if(We>=R.length){R.push(pe),Ue=We;break}else if(R[We]===null){R[We]=pe,Ue=We;break}if(Ue===-1)break}const be=A[Ue];be&&be.connect(pe)}}const H=new T,oe=new T;function he($,Z,pe){H.setFromMatrixPosition(Z.matrixWorld),oe.setFromMatrixPosition(pe.matrixWorld);const Ue=H.distanceTo(oe),be=Z.projectionMatrix.elements,We=pe.projectionMatrix.elements,Rt=be[14]/(be[10]-1),C=be[14]/(be[10]+1),dt=(be[9]+1)/be[5],Fe=(be[9]-1)/be[5],De=(be[8]-1)/be[0],_e=(We[8]+1)/We[0],ut=Rt*De,ve=Rt*_e,ke=Ue/(-De+_e),Et=ke*-De;if(Z.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(Et),$.translateZ(ke),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),be[10]===-1)$.projectionMatrix.copy(Z.projectionMatrix),$.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{const _t=Rt+ke,w=C+ke,x=ut-Et,O=ve+(Ue-Et),G=dt*C/w*_t,Y=Fe*C/w*_t;$.projectionMatrix.makePerspective(x,O,G,Y,_t,w),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function Ee($,Z){Z===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(Z.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(i===null)return;let Z=$.near,pe=$.far;m.texture!==null&&(m.depthNear>0&&(Z=m.depthNear),m.depthFar>0&&(pe=m.depthFar)),F.near=y.near=b.near=Z,F.far=y.far=b.far=pe,(z!==F.near||j!==F.far)&&(i.updateRenderState({depthNear:F.near,depthFar:F.far}),z=F.near,j=F.far),F.layers.mask=$.layers.mask|6,b.layers.mask=F.layers.mask&3,y.layers.mask=F.layers.mask&5;const Ue=$.parent,be=F.cameras;Ee(F,Ue);for(let We=0;We<be.length;We++)Ee(be[We],Ue);be.length===2?he(F,b,y):F.projectionMatrix.copy(b.projectionMatrix),Ve($,F,Ue)};function Ve($,Z,pe){pe===null?$.matrix.copy(Z.matrixWorld):($.matrix.copy(pe.matrixWorld),$.matrix.invert(),$.matrix.multiply(Z.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(Z.projectionMatrix),$.projectionMatrixInverse.copy(Z.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Zi*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(u===null&&p===null))return c},this.setFoveation=function($){c=$,u!==null&&(u.fixedFoveation=$),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(F)},this.getCameraTexture=function($){return f[$]};let st=null;function ht($,Z){if(h=Z.getViewerPose(l||o),g=Z,h!==null){const pe=h.views;p!==null&&(e.setRenderTargetFramebuffer(v,p.framebuffer),e.setRenderTarget(v));let Ue=!1;pe.length!==F.cameras.length&&(F.cameras.length=0,Ue=!0);for(let C=0;C<pe.length;C++){const dt=pe[C];let Fe=null;if(p!==null)Fe=p.getViewport(dt);else{const _e=d.getViewSubImage(u,dt);Fe=_e.viewport,C===0&&(e.setRenderTargetTextures(v,_e.colorTexture,_e.depthStencilTexture),e.setRenderTarget(v))}let De=D[C];De===void 0&&(De=new $t,De.layers.enable(C),De.viewport=new tt,D[C]=De),De.matrix.fromArray(dt.transform.matrix),De.matrix.decompose(De.position,De.quaternion,De.scale),De.projectionMatrix.fromArray(dt.projectionMatrix),De.projectionMatrixInverse.copy(De.projectionMatrix).invert(),De.viewport.set(Fe.x,Fe.y,Fe.width,Fe.height),C===0&&(F.matrix.copy(De.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Ue===!0&&F.cameras.push(De)}const be=i.enabledFeatures;if(be&&be.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){d=n.getBinding();const C=d.getDepthInformation(pe[0]);C&&C.isValid&&C.texture&&m.init(C,i.renderState)}if(be&&be.includes("camera-access")&&_){e.state.unbindTexture(),d=n.getBinding();for(let C=0;C<pe.length;C++){const dt=pe[C].camera;if(dt){let Fe=f[dt];Fe||(Fe=new ac,f[dt]=Fe);const De=d.getCameraImage(dt);Fe.sourceTexture=De}}}}for(let pe=0;pe<A.length;pe++){const Ue=R[pe],be=A[pe];Ue!==null&&be!==void 0&&be.update(Ue,Z,l||o)}st&&st($,Z),Z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Z}),g=null}const qe=new hc;qe.setAnimationLoop(ht),this.setAnimationLoop=function($){st=$},this.dispose=function(){}}}const Yn=new gn,Km=new ct;function Zm(s,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,ec(s)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function i(m,f,M,E,v){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),d(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),u(m,f),f.isMeshPhysicalMaterial&&p(m,f,v)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),_(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(o(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?c(m,f,M,E):f.isSpriteMaterial?l(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Ft&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Ft&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const M=e.get(f),E=M.envMap,v=M.envMapRotation;E&&(m.envMap.value=E,Yn.copy(v),Yn.x*=-1,Yn.y*=-1,Yn.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Yn.y*=-1,Yn.z*=-1),m.envMapRotation.value.setFromMatrix4(Km.makeRotationFromEuler(Yn)),m.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function o(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function c(m,f,M,E){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*M,m.scale.value=E*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function l(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function d(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function u(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,M){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Ft&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function _(m,f){const M=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Jm(s,e,t,n){let i={},r={},o=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,E){const v=E.program;n.uniformBlockBinding(M,v)}function l(M,E){let v=i[M.id];v===void 0&&(g(M),v=h(M),i[M.id]=v,M.addEventListener("dispose",m));const A=E.program;n.updateUBOMapping(M,A);const R=e.render.frame;r[M.id]!==R&&(u(M),r[M.id]=R)}function h(M){const E=d();M.__bindingPointIndex=E;const v=s.createBuffer(),A=M.__size,R=M.usage;return s.bindBuffer(s.UNIFORM_BUFFER,v),s.bufferData(s.UNIFORM_BUFFER,A,R),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,E,v),v}function d(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(M){const E=i[M.id],v=M.uniforms,A=M.__cache;s.bindBuffer(s.UNIFORM_BUFFER,E);for(let R=0,P=v.length;R<P;R++){const L=Array.isArray(v[R])?v[R]:[v[R]];for(let b=0,y=L.length;b<y;b++){const D=L[b];if(p(D,R,b,A)===!0){const F=D.__offset,z=Array.isArray(D.value)?D.value:[D.value];let j=0;for(let W=0;W<z.length;W++){const X=z[W],K=_(X);typeof X=="number"||typeof X=="boolean"?(D.__data[0]=X,s.bufferSubData(s.UNIFORM_BUFFER,F+j,D.__data)):X.isMatrix3?(D.__data[0]=X.elements[0],D.__data[1]=X.elements[1],D.__data[2]=X.elements[2],D.__data[3]=0,D.__data[4]=X.elements[3],D.__data[5]=X.elements[4],D.__data[6]=X.elements[5],D.__data[7]=0,D.__data[8]=X.elements[6],D.__data[9]=X.elements[7],D.__data[10]=X.elements[8],D.__data[11]=0):(X.toArray(D.__data,j),j+=K.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,F,D.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function p(M,E,v,A){const R=M.value,P=E+"_"+v;if(A[P]===void 0)return typeof R=="number"||typeof R=="boolean"?A[P]=R:A[P]=R.clone(),!0;{const L=A[P];if(typeof R=="number"||typeof R=="boolean"){if(L!==R)return A[P]=R,!0}else if(L.equals(R)===!1)return L.copy(R),!0}return!1}function g(M){const E=M.uniforms;let v=0;const A=16;for(let P=0,L=E.length;P<L;P++){const b=Array.isArray(E[P])?E[P]:[E[P]];for(let y=0,D=b.length;y<D;y++){const F=b[y],z=Array.isArray(F.value)?F.value:[F.value];for(let j=0,W=z.length;j<W;j++){const X=z[j],K=_(X),H=v%A,oe=H%K.boundary,he=H+oe;v+=oe,he!==0&&A-he<K.storage&&(v+=A-he),F.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=v,v+=K.storage}}}const R=v%A;return R>0&&(v+=A-R),M.__size=v,M.__cache={},this}function _(M){const E={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(E.boundary=4,E.storage=4):M.isVector2?(E.boundary=8,E.storage=8):M.isVector3||M.isColor?(E.boundary=16,E.storage=12):M.isVector4?(E.boundary=16,E.storage=16):M.isMatrix3?(E.boundary=48,E.storage=48):M.isMatrix4?(E.boundary=64,E.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),E}function m(M){const E=M.target;E.removeEventListener("dispose",m);const v=o.indexOf(E.__bindingPointIndex);o.splice(v,1),s.deleteBuffer(i[E.id]),delete i[E.id],delete r[E.id]}function f(){for(const M in i)s.deleteBuffer(i[M]);o=[],i={},r={}}return{bind:c,update:l,dispose:f}}class Qm{constructor(e={}){const{canvas:t=Ah(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,f=null;const M=[],E=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=kn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let A=!1;this._outputColorSpace=It;let R=0,P=0,L=null,b=-1,y=null;const D=new tt,F=new tt;let z=null;const j=new Ie(0);let W=0,X=t.width,K=t.height,H=1,oe=null,he=null;const Ee=new tt(0,0,X,K),Ve=new tt(0,0,X,K);let st=!1;const ht=new $o;let qe=!1,$=!1;const Z=new ct,pe=new T,Ue=new tt,be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let We=!1;function Rt(){return L===null?H:1}let C=n;function dt(S,I){return t.getContext(S,I)}try{const S={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Fo}`),t.addEventListener("webglcontextlost",se,!1),t.addEventListener("webglcontextrestored",fe,!1),t.addEventListener("webglcontextcreationerror",Q,!1),C===null){const I="webgl2";if(C=dt(I,S),C===null)throw dt(I)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let Fe,De,_e,ut,ve,ke,Et,_t,w,x,O,G,Y,V,Se,ie,xe,Me,te,ce,Pe,ye,ae,Oe;function U(){Fe=new cp(C),Fe.init(),ye=new jm(C,Fe),De=new np(C,Fe,e,ye),_e=new Gm(C,Fe),De.reversedDepthBuffer&&u&&_e.buffers.depth.setReversed(!0),ut=new up(C),ve=new Pm,ke=new Wm(C,Fe,_e,ve,De,ye,ut),Et=new sp(v),_t=new lp(v),w=new _d(C),ae=new ep(C,w),x=new hp(C,w,ut,ae),O=new pp(C,x,w,ut),te=new fp(C,De,ke),ie=new ip(ve),G=new Cm(v,Et,_t,Fe,De,ae,ie),Y=new Zm(v,ve),V=new Lm,Se=new Bm(Fe),Me=new Qf(v,Et,_t,_e,O,p,c),xe=new Hm(v,O,De),Oe=new Jm(C,ut,De,_e),ce=new tp(C,Fe,ut),Pe=new dp(C,Fe,ut),ut.programs=G.programs,v.capabilities=De,v.extensions=Fe,v.properties=ve,v.renderLists=V,v.shadowMap=xe,v.state=_e,v.info=ut}U();const ne=new Ym(v,C);this.xr=ne,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){const S=Fe.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){const S=Fe.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(S){S!==void 0&&(H=S,this.setSize(X,K,!1))},this.getSize=function(S){return S.set(X,K)},this.setSize=function(S,I,B=!0){if(ne.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=S,K=I,t.width=Math.floor(S*H),t.height=Math.floor(I*H),B===!0&&(t.style.width=S+"px",t.style.height=I+"px"),this.setViewport(0,0,S,I)},this.getDrawingBufferSize=function(S){return S.set(X*H,K*H).floor()},this.setDrawingBufferSize=function(S,I,B){X=S,K=I,H=B,t.width=Math.floor(S*B),t.height=Math.floor(I*B),this.setViewport(0,0,S,I)},this.getCurrentViewport=function(S){return S.copy(D)},this.getViewport=function(S){return S.copy(Ee)},this.setViewport=function(S,I,B,k){S.isVector4?Ee.set(S.x,S.y,S.z,S.w):Ee.set(S,I,B,k),_e.viewport(D.copy(Ee).multiplyScalar(H).round())},this.getScissor=function(S){return S.copy(Ve)},this.setScissor=function(S,I,B,k){S.isVector4?Ve.set(S.x,S.y,S.z,S.w):Ve.set(S,I,B,k),_e.scissor(F.copy(Ve).multiplyScalar(H).round())},this.getScissorTest=function(){return st},this.setScissorTest=function(S){_e.setScissorTest(st=S)},this.setOpaqueSort=function(S){oe=S},this.setTransparentSort=function(S){he=S},this.getClearColor=function(S){return S.copy(Me.getClearColor())},this.setClearColor=function(){Me.setClearColor(...arguments)},this.getClearAlpha=function(){return Me.getClearAlpha()},this.setClearAlpha=function(){Me.setClearAlpha(...arguments)},this.clear=function(S=!0,I=!0,B=!0){let k=0;if(S){let N=!1;if(L!==null){const ee=L.texture.format;N=ee===Vo||ee===Ho||ee===zo}if(N){const ee=L.texture.type,le=ee===mn||ee===ii||ee===$i||ee===qi||ee===Bo||ee===ko,me=Me.getClearColor(),ue=Me.getClearAlpha(),Re=me.r,Le=me.g,Te=me.b;le?(g[0]=Re,g[1]=Le,g[2]=Te,g[3]=ue,C.clearBufferuiv(C.COLOR,0,g)):(_[0]=Re,_[1]=Le,_[2]=Te,_[3]=ue,C.clearBufferiv(C.COLOR,0,_))}else k|=C.COLOR_BUFFER_BIT}I&&(k|=C.DEPTH_BUFFER_BIT),B&&(k|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",se,!1),t.removeEventListener("webglcontextrestored",fe,!1),t.removeEventListener("webglcontextcreationerror",Q,!1),Me.dispose(),V.dispose(),Se.dispose(),ve.dispose(),Et.dispose(),_t.dispose(),O.dispose(),ae.dispose(),Oe.dispose(),G.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",rn),ne.removeEventListener("sessionend",sa),Vn.stop()};function se(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function fe(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const S=ut.autoReset,I=xe.enabled,B=xe.autoUpdate,k=xe.needsUpdate,N=xe.type;U(),ut.autoReset=S,xe.enabled=I,xe.autoUpdate=B,xe.needsUpdate=k,xe.type=N}function Q(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function q(S){const I=S.target;I.removeEventListener("dispose",q),ge(I)}function ge(S){Ne(S),ve.remove(S)}function Ne(S){const I=ve.get(S).programs;I!==void 0&&(I.forEach(function(B){G.releaseProgram(B)}),S.isShaderMaterial&&G.releaseShaderCache(S))}this.renderBufferDirect=function(S,I,B,k,N,ee){I===null&&(I=be);const le=N.isMesh&&N.matrixWorld.determinant()<0,me=Mc(S,I,B,k,N);_e.setMaterial(k,le);let ue=B.index,Re=1;if(k.wireframe===!0){if(ue=x.getWireframeAttribute(B),ue===void 0)return;Re=2}const Le=B.drawRange,Te=B.attributes.position;let Ge=Le.start*Re,Je=(Le.start+Le.count)*Re;ee!==null&&(Ge=Math.max(Ge,ee.start*Re),Je=Math.min(Je,(ee.start+ee.count)*Re)),ue!==null?(Ge=Math.max(Ge,0),Je=Math.min(Je,ue.count)):Te!=null&&(Ge=Math.max(Ge,0),Je=Math.min(Je,Te.count));const gt=Je-Ge;if(gt<0||gt===1/0)return;ae.setup(N,k,me,B,ue);let lt,nt=ce;if(ue!==null&&(lt=w.get(ue),nt=Pe,nt.setIndex(lt)),N.isMesh)k.wireframe===!0?(_e.setLineWidth(k.wireframeLinewidth*Rt()),nt.setMode(C.LINES)):nt.setMode(C.TRIANGLES);else if(N.isLine){let we=k.linewidth;we===void 0&&(we=1),_e.setLineWidth(we*Rt()),N.isLineSegments?nt.setMode(C.LINES):N.isLineLoop?nt.setMode(C.LINE_LOOP):nt.setMode(C.LINE_STRIP)}else N.isPoints?nt.setMode(C.POINTS):N.isSprite&&nt.setMode(C.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)Ji("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),nt.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(Fe.get("WEBGL_multi_draw"))nt.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{const we=N._multiDrawStarts,ft=N._multiDrawCounts,Xe=N._multiDrawCount,Gt=ue?w.get(ue).bytesPerElement:1,li=ve.get(k).currentProgram.getUniforms();for(let Wt=0;Wt<Xe;Wt++)li.setValue(C,"_gl_DrawID",Wt),nt.render(we[Wt]/Gt,ft[Wt])}else if(N.isInstancedMesh)nt.renderInstances(Ge,gt,N.count);else if(B.isInstancedBufferGeometry){const we=B._maxInstanceCount!==void 0?B._maxInstanceCount:1/0,ft=Math.min(B.instanceCount,we);nt.renderInstances(Ge,gt,ft)}else nt.render(Ge,gt)};function rt(S,I,B){S.transparent===!0&&S.side===zt&&S.forceSinglePass===!1?(S.side=Ft,S.needsUpdate=!0,hs(S,I,B),S.side=zn,S.needsUpdate=!0,hs(S,I,B),S.side=zt):hs(S,I,B)}this.compile=function(S,I,B=null){B===null&&(B=S),f=Se.get(B),f.init(I),E.push(f),B.traverseVisible(function(N){N.isLight&&N.layers.test(I.layers)&&(f.pushLight(N),N.castShadow&&f.pushShadow(N))}),S!==B&&S.traverseVisible(function(N){N.isLight&&N.layers.test(I.layers)&&(f.pushLight(N),N.castShadow&&f.pushShadow(N))}),f.setupLights();const k=new Set;return S.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;const ee=N.material;if(ee)if(Array.isArray(ee))for(let le=0;le<ee.length;le++){const me=ee[le];rt(me,B,N),k.add(me)}else rt(ee,B,N),k.add(ee)}),f=E.pop(),k},this.compileAsync=function(S,I,B=null){const k=this.compile(S,I,B);return new Promise(N=>{function ee(){if(k.forEach(function(le){ve.get(le).currentProgram.isReady()&&k.delete(le)}),k.size===0){N(S);return}setTimeout(ee,10)}Fe.get("KHR_parallel_shader_compile")!==null?ee():setTimeout(ee,10)})};let Ye=null;function _n(S){Ye&&Ye(S)}function rn(){Vn.stop()}function sa(){Vn.start()}const Vn=new hc;Vn.setAnimationLoop(_n),typeof self<"u"&&Vn.setContext(self),this.setAnimationLoop=function(S){Ye=S,ne.setAnimationLoop(S),S===null?Vn.stop():Vn.start()},ne.addEventListener("sessionstart",rn),ne.addEventListener("sessionend",sa),this.render=function(S,I){if(I!==void 0&&I.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(I),I=ne.getCamera()),S.isScene===!0&&S.onBeforeRender(v,S,I,L),f=Se.get(S,E.length),f.init(I),E.push(f),Z.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),ht.setFromProjectionMatrix(Z,hn,I.reversedDepth),$=this.localClippingEnabled,qe=ie.init(this.clippingPlanes,$),m=V.get(S,M.length),m.init(),M.push(m),ne.enabled===!0&&ne.isPresenting===!0){const ee=v.xr.getDepthSensingMesh();ee!==null&&Js(ee,I,-1/0,v.sortObjects)}Js(S,I,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(oe,he),We=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,We&&Me.addToRenderList(m,S),this.info.render.frame++,qe===!0&&ie.beginShadows();const B=f.state.shadowsArray;xe.render(B,S,I),qe===!0&&ie.endShadows(),this.info.autoReset===!0&&this.info.reset();const k=m.opaque,N=m.transmissive;if(f.setupLights(),I.isArrayCamera){const ee=I.cameras;if(N.length>0)for(let le=0,me=ee.length;le<me;le++){const ue=ee[le];oa(k,N,S,ue)}We&&Me.render(S);for(let le=0,me=ee.length;le<me;le++){const ue=ee[le];ra(m,S,ue,ue.viewport)}}else N.length>0&&oa(k,N,S,I),We&&Me.render(S),ra(m,S,I);L!==null&&P===0&&(ke.updateMultisampleRenderTarget(L),ke.updateRenderTargetMipmap(L)),S.isScene===!0&&S.onAfterRender(v,S,I),ae.resetDefaultState(),b=-1,y=null,E.pop(),E.length>0?(f=E[E.length-1],qe===!0&&ie.setGlobalState(v.clippingPlanes,f.state.camera)):f=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function Js(S,I,B,k){if(S.visible===!1)return;if(S.layers.test(I.layers)){if(S.isGroup)B=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(I);else if(S.isLight)f.pushLight(S),S.castShadow&&f.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||ht.intersectsSprite(S)){k&&Ue.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Z);const le=O.update(S),me=S.material;me.visible&&m.push(S,le,me,B,Ue.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||ht.intersectsObject(S))){const le=O.update(S),me=S.material;if(k&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Ue.copy(S.boundingSphere.center)):(le.boundingSphere===null&&le.computeBoundingSphere(),Ue.copy(le.boundingSphere.center)),Ue.applyMatrix4(S.matrixWorld).applyMatrix4(Z)),Array.isArray(me)){const ue=le.groups;for(let Re=0,Le=ue.length;Re<Le;Re++){const Te=ue[Re],Ge=me[Te.materialIndex];Ge&&Ge.visible&&m.push(S,le,Ge,B,Ue.z,Te)}}else me.visible&&m.push(S,le,me,B,Ue.z,null)}}const ee=S.children;for(let le=0,me=ee.length;le<me;le++)Js(ee[le],I,B,k)}function ra(S,I,B,k){const N=S.opaque,ee=S.transmissive,le=S.transparent;f.setupLightsView(B),qe===!0&&ie.setGlobalState(v.clippingPlanes,B),k&&_e.viewport(D.copy(k)),N.length>0&&cs(N,I,B),ee.length>0&&cs(ee,I,B),le.length>0&&cs(le,I,B),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function oa(S,I,B,k){if((B.isScene===!0?B.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[k.id]===void 0&&(f.state.transmissionRenderTarget[k.id]=new ri(1,1,{generateMipmaps:!0,type:Fe.has("EXT_color_buffer_half_float")||Fe.has("EXT_color_buffer_float")?ns:mn,minFilter:ti,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:$e.workingColorSpace}));const ee=f.state.transmissionRenderTarget[k.id],le=k.viewport||D;ee.setSize(le.z*v.transmissionResolutionScale,le.w*v.transmissionResolutionScale);const me=v.getRenderTarget(),ue=v.getActiveCubeFace(),Re=v.getActiveMipmapLevel();v.setRenderTarget(ee),v.getClearColor(j),W=v.getClearAlpha(),W<1&&v.setClearColor(16777215,.5),v.clear(),We&&Me.render(B);const Le=v.toneMapping;v.toneMapping=kn;const Te=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),f.setupLightsView(k),qe===!0&&ie.setGlobalState(v.clippingPlanes,k),cs(S,B,k),ke.updateMultisampleRenderTarget(ee),ke.updateRenderTargetMipmap(ee),Fe.has("WEBGL_multisampled_render_to_texture")===!1){let Ge=!1;for(let Je=0,gt=I.length;Je<gt;Je++){const lt=I[Je],nt=lt.object,we=lt.geometry,ft=lt.material,Xe=lt.group;if(ft.side===zt&&nt.layers.test(k.layers)){const Gt=ft.side;ft.side=Ft,ft.needsUpdate=!0,aa(nt,B,k,we,ft,Xe),ft.side=Gt,ft.needsUpdate=!0,Ge=!0}}Ge===!0&&(ke.updateMultisampleRenderTarget(ee),ke.updateRenderTargetMipmap(ee))}v.setRenderTarget(me,ue,Re),v.setClearColor(j,W),Te!==void 0&&(k.viewport=Te),v.toneMapping=Le}function cs(S,I,B){const k=I.isScene===!0?I.overrideMaterial:null;for(let N=0,ee=S.length;N<ee;N++){const le=S[N],me=le.object,ue=le.geometry,Re=le.group;let Le=le.material;Le.allowOverride===!0&&k!==null&&(Le=k),me.layers.test(B.layers)&&aa(me,I,B,ue,Le,Re)}}function aa(S,I,B,k,N,ee){S.onBeforeRender(v,I,B,k,N,ee),S.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),N.onBeforeRender(v,I,B,k,S,ee),N.transparent===!0&&N.side===zt&&N.forceSinglePass===!1?(N.side=Ft,N.needsUpdate=!0,v.renderBufferDirect(B,I,k,N,S,ee),N.side=zn,N.needsUpdate=!0,v.renderBufferDirect(B,I,k,N,S,ee),N.side=zt):v.renderBufferDirect(B,I,k,N,S,ee),S.onAfterRender(v,I,B,k,N,ee)}function hs(S,I,B){I.isScene!==!0&&(I=be);const k=ve.get(S),N=f.state.lights,ee=f.state.shadowsArray,le=N.state.version,me=G.getParameters(S,N.state,ee,I,B),ue=G.getProgramCacheKey(me);let Re=k.programs;k.environment=S.isMeshStandardMaterial?I.environment:null,k.fog=I.fog,k.envMap=(S.isMeshStandardMaterial?_t:Et).get(S.envMap||k.environment),k.envMapRotation=k.environment!==null&&S.envMap===null?I.environmentRotation:S.envMapRotation,Re===void 0&&(S.addEventListener("dispose",q),Re=new Map,k.programs=Re);let Le=Re.get(ue);if(Le!==void 0){if(k.currentProgram===Le&&k.lightsStateVersion===le)return ca(S,me),Le}else me.uniforms=G.getUniforms(S),S.onBeforeCompile(me,v),Le=G.acquireProgram(me,ue),Re.set(ue,Le),k.uniforms=me.uniforms;const Te=k.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Te.clippingPlanes=ie.uniform),ca(S,me),k.needsLights=Sc(S),k.lightsStateVersion=le,k.needsLights&&(Te.ambientLightColor.value=N.state.ambient,Te.lightProbe.value=N.state.probe,Te.directionalLights.value=N.state.directional,Te.directionalLightShadows.value=N.state.directionalShadow,Te.spotLights.value=N.state.spot,Te.spotLightShadows.value=N.state.spotShadow,Te.rectAreaLights.value=N.state.rectArea,Te.ltc_1.value=N.state.rectAreaLTC1,Te.ltc_2.value=N.state.rectAreaLTC2,Te.pointLights.value=N.state.point,Te.pointLightShadows.value=N.state.pointShadow,Te.hemisphereLights.value=N.state.hemi,Te.directionalShadowMap.value=N.state.directionalShadowMap,Te.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Te.spotShadowMap.value=N.state.spotShadowMap,Te.spotLightMatrix.value=N.state.spotLightMatrix,Te.spotLightMap.value=N.state.spotLightMap,Te.pointShadowMap.value=N.state.pointShadowMap,Te.pointShadowMatrix.value=N.state.pointShadowMatrix),k.currentProgram=Le,k.uniformsList=null,Le}function la(S){if(S.uniformsList===null){const I=S.currentProgram.getUniforms();S.uniformsList=Vs.seqWithValue(I.seq,S.uniforms)}return S.uniformsList}function ca(S,I){const B=ve.get(S);B.outputColorSpace=I.outputColorSpace,B.batching=I.batching,B.batchingColor=I.batchingColor,B.instancing=I.instancing,B.instancingColor=I.instancingColor,B.instancingMorph=I.instancingMorph,B.skinning=I.skinning,B.morphTargets=I.morphTargets,B.morphNormals=I.morphNormals,B.morphColors=I.morphColors,B.morphTargetsCount=I.morphTargetsCount,B.numClippingPlanes=I.numClippingPlanes,B.numIntersection=I.numClipIntersection,B.vertexAlphas=I.vertexAlphas,B.vertexTangents=I.vertexTangents,B.toneMapping=I.toneMapping}function Mc(S,I,B,k,N){I.isScene!==!0&&(I=be),ke.resetTextureUnits();const ee=I.fog,le=k.isMeshStandardMaterial?I.environment:null,me=L===null?v.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Li,ue=(k.isMeshStandardMaterial?_t:Et).get(k.envMap||le),Re=k.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,Le=!!B.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),Te=!!B.morphAttributes.position,Ge=!!B.morphAttributes.normal,Je=!!B.morphAttributes.color;let gt=kn;k.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(gt=v.toneMapping);const lt=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,nt=lt!==void 0?lt.length:0,we=ve.get(k),ft=f.state.lights;if(qe===!0&&($===!0||S!==y)){const Dt=S===y&&k.id===b;ie.setState(k,S,Dt)}let Xe=!1;k.version===we.__version?(we.needsLights&&we.lightsStateVersion!==ft.state.version||we.outputColorSpace!==me||N.isBatchedMesh&&we.batching===!1||!N.isBatchedMesh&&we.batching===!0||N.isBatchedMesh&&we.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&we.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&we.instancing===!1||!N.isInstancedMesh&&we.instancing===!0||N.isSkinnedMesh&&we.skinning===!1||!N.isSkinnedMesh&&we.skinning===!0||N.isInstancedMesh&&we.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&we.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&we.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&we.instancingMorph===!1&&N.morphTexture!==null||we.envMap!==ue||k.fog===!0&&we.fog!==ee||we.numClippingPlanes!==void 0&&(we.numClippingPlanes!==ie.numPlanes||we.numIntersection!==ie.numIntersection)||we.vertexAlphas!==Re||we.vertexTangents!==Le||we.morphTargets!==Te||we.morphNormals!==Ge||we.morphColors!==Je||we.toneMapping!==gt||we.morphTargetsCount!==nt)&&(Xe=!0):(Xe=!0,we.__version=k.version);let Gt=we.currentProgram;Xe===!0&&(Gt=hs(k,I,N));let li=!1,Wt=!1,Oi=!1;const pt=Gt.getUniforms(),qt=we.uniforms;if(_e.useProgram(Gt.program)&&(li=!0,Wt=!0,Oi=!0),k.id!==b&&(b=k.id,Wt=!0),li||y!==S){_e.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),pt.setValue(C,"projectionMatrix",S.projectionMatrix),pt.setValue(C,"viewMatrix",S.matrixWorldInverse);const Bt=pt.map.cameraPosition;Bt!==void 0&&Bt.setValue(C,pe.setFromMatrixPosition(S.matrixWorld)),De.logarithmicDepthBuffer&&pt.setValue(C,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&pt.setValue(C,"isOrthographic",S.isOrthographicCamera===!0),y!==S&&(y=S,Wt=!0,Oi=!0)}if(N.isSkinnedMesh){pt.setOptional(C,N,"bindMatrix"),pt.setOptional(C,N,"bindMatrixInverse");const Dt=N.skeleton;Dt&&(Dt.boneTexture===null&&Dt.computeBoneTexture(),pt.setValue(C,"boneTexture",Dt.boneTexture,ke))}N.isBatchedMesh&&(pt.setOptional(C,N,"batchingTexture"),pt.setValue(C,"batchingTexture",N._matricesTexture,ke),pt.setOptional(C,N,"batchingIdTexture"),pt.setValue(C,"batchingIdTexture",N._indirectTexture,ke),pt.setOptional(C,N,"batchingColorTexture"),N._colorsTexture!==null&&pt.setValue(C,"batchingColorTexture",N._colorsTexture,ke));const Yt=B.morphAttributes;if((Yt.position!==void 0||Yt.normal!==void 0||Yt.color!==void 0)&&te.update(N,B,Gt),(Wt||we.receiveShadow!==N.receiveShadow)&&(we.receiveShadow=N.receiveShadow,pt.setValue(C,"receiveShadow",N.receiveShadow)),k.isMeshGouraudMaterial&&k.envMap!==null&&(qt.envMap.value=ue,qt.flipEnvMap.value=ue.isCubeTexture&&ue.isRenderTargetTexture===!1?-1:1),k.isMeshStandardMaterial&&k.envMap===null&&I.environment!==null&&(qt.envMapIntensity.value=I.environmentIntensity),Wt&&(pt.setValue(C,"toneMappingExposure",v.toneMappingExposure),we.needsLights&&yc(qt,Oi),ee&&k.fog===!0&&Y.refreshFogUniforms(qt,ee),Y.refreshMaterialUniforms(qt,k,H,K,f.state.transmissionRenderTarget[S.id]),Vs.upload(C,la(we),qt,ke)),k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(Vs.upload(C,la(we),qt,ke),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&pt.setValue(C,"center",N.center),pt.setValue(C,"modelViewMatrix",N.modelViewMatrix),pt.setValue(C,"normalMatrix",N.normalMatrix),pt.setValue(C,"modelMatrix",N.matrixWorld),k.isShaderMaterial||k.isRawShaderMaterial){const Dt=k.uniformsGroups;for(let Bt=0,Qs=Dt.length;Bt<Qs;Bt++){const Gn=Dt[Bt];Oe.update(Gn,Gt),Oe.bind(Gn,Gt)}}return Gt}function yc(S,I){S.ambientLightColor.needsUpdate=I,S.lightProbe.needsUpdate=I,S.directionalLights.needsUpdate=I,S.directionalLightShadows.needsUpdate=I,S.pointLights.needsUpdate=I,S.pointLightShadows.needsUpdate=I,S.spotLights.needsUpdate=I,S.spotLightShadows.needsUpdate=I,S.rectAreaLights.needsUpdate=I,S.hemisphereLights.needsUpdate=I}function Sc(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(S,I,B){const k=ve.get(S);k.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),ve.get(S.texture).__webglTexture=I,ve.get(S.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:B,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,I){const B=ve.get(S);B.__webglFramebuffer=I,B.__useDefaultFramebuffer=I===void 0};const bc=C.createFramebuffer();this.setRenderTarget=function(S,I=0,B=0){L=S,R=I,P=B;let k=!0,N=null,ee=!1,le=!1;if(S){const ue=ve.get(S);if(ue.__useDefaultFramebuffer!==void 0)_e.bindFramebuffer(C.FRAMEBUFFER,null),k=!1;else if(ue.__webglFramebuffer===void 0)ke.setupRenderTarget(S);else if(ue.__hasExternalTextures)ke.rebindTextures(S,ve.get(S.texture).__webglTexture,ve.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){const Te=S.depthTexture;if(ue.__boundDepthTexture!==Te){if(Te!==null&&ve.has(Te)&&(S.width!==Te.image.width||S.height!==Te.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ke.setupDepthRenderbuffer(S)}}const Re=S.texture;(Re.isData3DTexture||Re.isDataArrayTexture||Re.isCompressedArrayTexture)&&(le=!0);const Le=ve.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Le[I])?N=Le[I][B]:N=Le[I],ee=!0):S.samples>0&&ke.useMultisampledRTT(S)===!1?N=ve.get(S).__webglMultisampledFramebuffer:Array.isArray(Le)?N=Le[B]:N=Le,D.copy(S.viewport),F.copy(S.scissor),z=S.scissorTest}else D.copy(Ee).multiplyScalar(H).floor(),F.copy(Ve).multiplyScalar(H).floor(),z=st;if(B!==0&&(N=bc),_e.bindFramebuffer(C.FRAMEBUFFER,N)&&k&&_e.drawBuffers(S,N),_e.viewport(D),_e.scissor(F),_e.setScissorTest(z),ee){const ue=ve.get(S.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+I,ue.__webglTexture,B)}else if(le){const ue=I;for(let Re=0;Re<S.textures.length;Re++){const Le=ve.get(S.textures[Re]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+Re,Le.__webglTexture,B,ue)}}else if(S!==null&&B!==0){const ue=ve.get(S.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,ue.__webglTexture,B)}b=-1},this.readRenderTargetPixels=function(S,I,B,k,N,ee,le,me=0){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ue=ve.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&le!==void 0&&(ue=ue[le]),ue){_e.bindFramebuffer(C.FRAMEBUFFER,ue);try{const Re=S.textures[me],Le=Re.format,Te=Re.type;if(!De.textureFormatReadable(Le)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!De.textureTypeReadable(Te)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=S.width-k&&B>=0&&B<=S.height-N&&(S.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+me),C.readPixels(I,B,k,N,ye.convert(Le),ye.convert(Te),ee))}finally{const Re=L!==null?ve.get(L).__webglFramebuffer:null;_e.bindFramebuffer(C.FRAMEBUFFER,Re)}}},this.readRenderTargetPixelsAsync=async function(S,I,B,k,N,ee,le,me=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ue=ve.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&le!==void 0&&(ue=ue[le]),ue)if(I>=0&&I<=S.width-k&&B>=0&&B<=S.height-N){_e.bindFramebuffer(C.FRAMEBUFFER,ue);const Re=S.textures[me],Le=Re.format,Te=Re.type;if(!De.textureFormatReadable(Le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!De.textureTypeReadable(Te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ge=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,Ge),C.bufferData(C.PIXEL_PACK_BUFFER,ee.byteLength,C.STREAM_READ),S.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+me),C.readPixels(I,B,k,N,ye.convert(Le),ye.convert(Te),0);const Je=L!==null?ve.get(L).__webglFramebuffer:null;_e.bindFramebuffer(C.FRAMEBUFFER,Je);const gt=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await Rh(C,gt,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,Ge),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,ee),C.deleteBuffer(Ge),C.deleteSync(gt),ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,I=null,B=0){const k=Math.pow(2,-B),N=Math.floor(S.image.width*k),ee=Math.floor(S.image.height*k),le=I!==null?I.x:0,me=I!==null?I.y:0;ke.setTexture2D(S,0),C.copyTexSubImage2D(C.TEXTURE_2D,B,0,0,le,me,N,ee),_e.unbindTexture()};const Ec=C.createFramebuffer(),Tc=C.createFramebuffer();this.copyTextureToTexture=function(S,I,B=null,k=null,N=0,ee=null){ee===null&&(N!==0?(Ji("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ee=N,N=0):ee=0);let le,me,ue,Re,Le,Te,Ge,Je,gt;const lt=S.isCompressedTexture?S.mipmaps[ee]:S.image;if(B!==null)le=B.max.x-B.min.x,me=B.max.y-B.min.y,ue=B.isBox3?B.max.z-B.min.z:1,Re=B.min.x,Le=B.min.y,Te=B.isBox3?B.min.z:0;else{const Yt=Math.pow(2,-N);le=Math.floor(lt.width*Yt),me=Math.floor(lt.height*Yt),S.isDataArrayTexture?ue=lt.depth:S.isData3DTexture?ue=Math.floor(lt.depth*Yt):ue=1,Re=0,Le=0,Te=0}k!==null?(Ge=k.x,Je=k.y,gt=k.z):(Ge=0,Je=0,gt=0);const nt=ye.convert(I.format),we=ye.convert(I.type);let ft;I.isData3DTexture?(ke.setTexture3D(I,0),ft=C.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(ke.setTexture2DArray(I,0),ft=C.TEXTURE_2D_ARRAY):(ke.setTexture2D(I,0),ft=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,I.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,I.unpackAlignment);const Xe=C.getParameter(C.UNPACK_ROW_LENGTH),Gt=C.getParameter(C.UNPACK_IMAGE_HEIGHT),li=C.getParameter(C.UNPACK_SKIP_PIXELS),Wt=C.getParameter(C.UNPACK_SKIP_ROWS),Oi=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,lt.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,lt.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Re),C.pixelStorei(C.UNPACK_SKIP_ROWS,Le),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Te);const pt=S.isDataArrayTexture||S.isData3DTexture,qt=I.isDataArrayTexture||I.isData3DTexture;if(S.isDepthTexture){const Yt=ve.get(S),Dt=ve.get(I),Bt=ve.get(Yt.__renderTarget),Qs=ve.get(Dt.__renderTarget);_e.bindFramebuffer(C.READ_FRAMEBUFFER,Bt.__webglFramebuffer),_e.bindFramebuffer(C.DRAW_FRAMEBUFFER,Qs.__webglFramebuffer);for(let Gn=0;Gn<ue;Gn++)pt&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,ve.get(S).__webglTexture,N,Te+Gn),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,ve.get(I).__webglTexture,ee,gt+Gn)),C.blitFramebuffer(Re,Le,le,me,Ge,Je,le,me,C.DEPTH_BUFFER_BIT,C.NEAREST);_e.bindFramebuffer(C.READ_FRAMEBUFFER,null),_e.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(N!==0||S.isRenderTargetTexture||ve.has(S)){const Yt=ve.get(S),Dt=ve.get(I);_e.bindFramebuffer(C.READ_FRAMEBUFFER,Ec),_e.bindFramebuffer(C.DRAW_FRAMEBUFFER,Tc);for(let Bt=0;Bt<ue;Bt++)pt?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Yt.__webglTexture,N,Te+Bt):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Yt.__webglTexture,N),qt?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Dt.__webglTexture,ee,gt+Bt):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Dt.__webglTexture,ee),N!==0?C.blitFramebuffer(Re,Le,le,me,Ge,Je,le,me,C.COLOR_BUFFER_BIT,C.NEAREST):qt?C.copyTexSubImage3D(ft,ee,Ge,Je,gt+Bt,Re,Le,le,me):C.copyTexSubImage2D(ft,ee,Ge,Je,Re,Le,le,me);_e.bindFramebuffer(C.READ_FRAMEBUFFER,null),_e.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else qt?S.isDataTexture||S.isData3DTexture?C.texSubImage3D(ft,ee,Ge,Je,gt,le,me,ue,nt,we,lt.data):I.isCompressedArrayTexture?C.compressedTexSubImage3D(ft,ee,Ge,Je,gt,le,me,ue,nt,lt.data):C.texSubImage3D(ft,ee,Ge,Je,gt,le,me,ue,nt,we,lt):S.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,ee,Ge,Je,le,me,nt,we,lt.data):S.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,ee,Ge,Je,lt.width,lt.height,nt,lt.data):C.texSubImage2D(C.TEXTURE_2D,ee,Ge,Je,le,me,nt,we,lt);C.pixelStorei(C.UNPACK_ROW_LENGTH,Xe),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Gt),C.pixelStorei(C.UNPACK_SKIP_PIXELS,li),C.pixelStorei(C.UNPACK_SKIP_ROWS,Wt),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Oi),ee===0&&I.generateMipmaps&&C.generateMipmap(ft),_e.unbindTexture()},this.initRenderTarget=function(S){ve.get(S).__webglFramebuffer===void 0&&ke.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?ke.setTextureCube(S,0):S.isData3DTexture?ke.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?ke.setTexture2DArray(S,0):ke.setTexture2D(S,0),_e.unbindTexture()},this.resetState=function(){R=0,P=0,L=null,_e.reset(),ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=$e._getDrawingBufferColorSpace(e),t.unpackColorSpace=$e._getUnpackColorSpace()}}const vl={type:"change"},ta={type:"start"},mc={type:"end"},Fs=new rs,xl=new an,eg=Math.cos(70*Ai.DEG2RAD),yt=new T,kt=2*Math.PI,et={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Lr=1e-6;class tg extends md{constructor(e,t=null){super(e,t),this.state=et.NONE,this.target=new T,this.cursor=new T,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:On.ROTATE,MIDDLE:On.DOLLY,RIGHT:On.PAN},this.touches={ONE:Ei.ROTATE,TWO:Ei.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new T,this._lastQuaternion=new si,this._lastTargetPosition=new T,this._quat=new si().setFromUnitVectors(e.up,new T(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Xa,this._sphericalDelta=new Xa,this._scale=1,this._panOffset=new T,this._rotateStart=new Ae,this._rotateEnd=new Ae,this._rotateDelta=new Ae,this._panStart=new Ae,this._panEnd=new Ae,this._panDelta=new Ae,this._dollyStart=new Ae,this._dollyEnd=new Ae,this._dollyDelta=new Ae,this._dollyDirection=new T,this._mouse=new Ae,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=ig.bind(this),this._onPointerDown=ng.bind(this),this._onPointerUp=sg.bind(this),this._onContextMenu=dg.bind(this),this._onMouseWheel=ag.bind(this),this._onKeyDown=lg.bind(this),this._onTouchStart=cg.bind(this),this._onTouchMove=hg.bind(this),this._onMouseDown=rg.bind(this),this._onMouseMove=og.bind(this),this._interceptControlDown=ug.bind(this),this._interceptControlUp=fg.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(vl),this.update(),this.state=et.NONE}update(e=null){const t=this.object.position;yt.copy(t).sub(this.target),yt.applyQuaternion(this._quat),this._spherical.setFromVector3(yt),this.autoRotate&&this.state===et.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;isFinite(n)&&isFinite(i)&&(n<-Math.PI?n+=kt:n>Math.PI&&(n-=kt),i<-Math.PI?i+=kt:i>Math.PI&&(i-=kt),n<=i?this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(yt.setFromSpherical(this._spherical),yt.applyQuaternion(this._quatInverse),t.copy(this.target).add(yt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const a=yt.length();o=this._clampDistance(a*this._scale);const c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){const a=new T(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;const l=new T(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=yt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Fs.origin.copy(this.object.position),Fs.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Fs.direction))<eg?this.object.lookAt(this.target):(xl.setFromNormalAndCoplanarPoint(this.object.up,this.target),Fs.intersectPlane(xl,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Lr||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Lr||this._lastTargetPosition.distanceToSquared(this.target)>Lr?(this.dispatchEvent(vl),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?kt/60*this.autoRotateSpeed*e:kt/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){yt.setFromMatrixColumn(t,0),yt.multiplyScalar(-e),this._panOffset.add(yt)}_panUp(e,t){this.screenSpacePanning===!0?yt.setFromMatrixColumn(t,1):(yt.setFromMatrixColumn(t,0),yt.crossVectors(this.object.up,yt)),yt.multiplyScalar(e),this._panOffset.add(yt)}_pan(e,t){const n=this.domElement;if(this.object.isPerspectiveCamera){const i=this.object.position;yt.copy(i).sub(this.target);let r=yt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),i=e-n.left,r=t-n.top,o=n.width,a=n.height;this._mouse.x=i/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(kt*this._rotateDelta.x/t.clientHeight),this._rotateUp(kt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(kt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-kt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(kt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-kt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panStart.set(n,i)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,r=Math.sqrt(n*n+i*i);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(i,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(kt*this._rotateDelta.x/t.clientHeight),this._rotateUp(kt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,r=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Ae,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function ng(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s)))}function ig(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function sg(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(mc),this.state=et.NONE;break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function rg(s){let e;switch(s.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case On.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=et.DOLLY;break;case On.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=et.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=et.ROTATE}break;case On.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=et.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=et.PAN}break;default:this.state=et.NONE}this.state!==et.NONE&&this.dispatchEvent(ta)}function og(s){switch(this.state){case et.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case et.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case et.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function ag(s){this.enabled===!1||this.enableZoom===!1||this.state!==et.NONE||(s.preventDefault(),this.dispatchEvent(ta),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(mc))}function lg(s){this.enabled!==!1&&this._handleKeyDown(s)}function cg(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case Ei.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(s),this.state=et.TOUCH_ROTATE;break;case Ei.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(s),this.state=et.TOUCH_PAN;break;default:this.state=et.NONE}break;case 2:switch(this.touches.TWO){case Ei.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=et.TOUCH_DOLLY_PAN;break;case Ei.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=et.TOUCH_DOLLY_ROTATE;break;default:this.state=et.NONE}break;default:this.state=et.NONE}this.state!==et.NONE&&this.dispatchEvent(ta)}function hg(s){switch(this._trackPointer(s),this.state){case et.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case et.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case et.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case et.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=et.NONE}}function dg(s){this.enabled!==!1&&s.preventDefault()}function ug(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function fg(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const J={worldSize:1800,weapons:{phaser:{damage:.74,cooldown:.62,range:1,speed:760,color:5629951},torpedo:{damage:1.85,cooldown:2.15,range:1.12,speed:300,color:16751445},ion:{damage:1.08,cooldown:1.8,range:.92,speed:540,color:11631359,shieldMultiplier:1.8,ionDuration:3.5}},shieldDoctrines:{standard:{label:"Standard",description:"Balanced recharge and protection."},reflective:{label:"Reflective",description:"Reduces phaser damage and reflects some energy; torpedoes deal extra damage."},adaptive:{label:"Adaptive",description:"Repeated phaser hits are increasingly resisted; torpedoes disrupt adaptation."},ablative:{label:"Ablative",description:"Strong torpedo resistance and larger shield capacity; phasers penetrate more."}},defenses:{turret:{credits:320,alloy:180,hp:900,shield:260,range:365,damage:34,fireRate:1.35}},hazards:{nebula:{radius:115},asteroidField:{radius:170},ionStorm:{radius:92,pulse:1.8,damage:9},minefield:{radius:78,pulse:2.8,damage:24}},ships:{scout:{label:"Peregrine Scout",hp:95,speed:115,range:185,damage:13,fireRate:.72,scale:.72,credits:150,alloy:80,role:"Long-range recon sensors",sensorRange:640,cloakSense:400},frigate:{label:"Aegis Frigate",hp:170,speed:78,range:230,damage:20,fireRate:1.05,scale:.92,credits:280,alloy:140,role:"Escort / dual cannon"},cruiser:{label:"Resolute Cruiser",hp:310,speed:52,range:285,damage:34,fireRate:1.35,scale:1.18,credits:420,alloy:210,role:"Line combat / heavy beam"},carrier:{label:"Atlas Carrier",hp:420,speed:35,range:315,damage:15,fireRate:.8,scale:1.35,credits:650,alloy:320,role:"Command / broadside"},miner:{label:"Prospector Miner",hp:125,speed:58,range:0,damage:0,fireRate:1,scale:.78,credits:220,alloy:110,role:"Mining / 24 ore cargo",cargo:24,miningRate:2.2},science:{label:"Meridian Science Vessel",hp:165,speed:68,range:0,damage:0,fireRate:1,scale:.92,credits:380,alloy:210,role:"Advanced cloak detection; nearby allies resist jamming",sensorRange:700,cloakDetectRange:800,jamResistanceRange:220},sensor:{label:"Longwatch Sensor Platform",hp:420,speed:0,range:0,damage:0,fireRate:1,scale:1,credits:320,alloy:180,role:"Stationary deep-space sensor",sensorRange:620},repair:{label:"Aesculapius Repair Ship",hp:210,speed:62,range:0,damage:0,fireRate:1,scale:1,credits:360,alloy:190,role:"Repairs nearby allied hull and shields",repairRange:155,repairRate:20,shieldRepairRate:28,model:"support"},destroyer:{label:"Vanguard Destroyer",hp:245,speed:67,range:330,damage:52,fireRate:2.25,scale:1.08,credits:520,alloy:290,role:"Long-range photon torpedo specialist",defaultWeapon:"torpedo",model:"destroyer"},ewar:{label:"Spectre Electronic Warfare Ship",hp:195,speed:72,range:205,damage:12,fireRate:1.1,scale:.98,credits:480,alloy:250,role:"Jams nearby enemy weapons and sensors",jamRange:245,jamFactor:.68,model:"ewar"},boarding:{label:"Marauder Boarding Transport",hp:260,speed:74,range:115,damage:12,fireRate:1.2,scale:1.04,credits:560,alloy:310,role:"Captures unshielded, critically weakened ships at close range",boardingRange:82,boardingThreshold:.28,boardingCooldown:7,boardingChance:.28,model:"boarding"},heavycarrier:{label:"Leviathan Heavy Carrier",hp:560,speed:29,range:260,damage:22,fireRate:1.25,scale:1.52,credits:900,alloy:480,role:"Deploys fighter escorts to harass nearby hostiles",fighterRange:350,fighterDamage:9,fighterFireRate:1.1,model:"heavycarrier"},fighter:{label:"Carrier Fighter",hp:36,speed:150,range:150,damage:8,fireRate:.9,scale:.34,credits:0,alloy:0,role:"Carrier-deployed interceptor",buildable:!1,model:"fighter"}}},Po={scout:"scout",frigate:"escort",cruiser:"line",carrier:"carrier",miner:"economy",science:"recon",sensor:"sensor",repair:"support",destroyer:"artillery",ewar:"disruption",boarding:"boarding",heavycarrier:"capital"};J.roles={scout:{label:"Scout",counter:"Fragile; avoid direct combat"},escort:{label:"Escort",counter:"Outranged by artillery"},line:{label:"Line cruiser",counter:"Vulnerable to focused heavy weapons"},carrier:{label:"Carrier",counter:"Needs escorts against raiders"},economy:{label:"Economy",counter:"Unarmed and vulnerable"},recon:{label:"Recon / science",counter:"Low direct firepower"},sensor:{label:"Sensor platform",counter:"Stationary and easy to siege"},support:{label:"Support",counter:"Protect from enemy focus fire"},artillery:{label:"Artillery",counter:"Slow firing; vulnerable at close range"},disruption:{label:"Disruption",counter:"Depends on nearby fleet support"},boarding:{label:"Boarding",counter:"Needs depleted shields and close range"},capital:{label:"Capital ship",counter:"Expensive and slow to replace"}};J.shipRoles=Po;const Os=(s,e,t,n)=>Object.fromEntries(Object.entries(e).map(([i,r])=>{const o=J.ships[i];if(!o)return[i,null];const a={...o,label:r,role:Po[i]||"line"};for(const c of["hp","speed","range","damage","fireRate"])typeof o[c]=="number"&&(a[c]=Math.round(o[c]*(t[c]||1)*100)/100);return a.shields=Math.round(a.hp*.42*(t.shields||1)),[i,{type:i,archetype:i,label:r,role:Po[i]||"line",stats:a,credits:Math.round(o.credits*n),alloy:Math.round(o.alloy*n),buildable:o.buildable!==!1}]}).filter(([,i])=>i));J.factions={federation:{id:"federation",label:"United Federation",accent:7920127,description:"Durable ships and strong shields; steady, flexible fleet.",modifiers:{hp:1.06,speed:.97,damage:1,range:1,fireRate:1,shields:1.13},economy:1,roster:Os("federation",{scout:"Venture Scout",frigate:"Aegis Escort",cruiser:"Galaxy Cruiser",carrier:"Akira Carrier",miner:"Dilithium Freighter",science:"Nebula Science Vessel",sensor:"Sensor Array",repair:"Nebula Repair Vessel",destroyer:"Defiant Destroyer",ewar:"Steamrunner Electronic Warfare",boarding:"Marine Transport",heavycarrier:"Sovereign Heavy Carrier"},{hp:1.06,speed:.97,damage:1,range:1,fireRate:1,shields:1.13},1)},klingon:{id:"klingon",label:"Klingon Empire",accent:16741726,description:"Fast, forceful ships with lower cost and strong close combat.",modifiers:{hp:.93,speed:1.06,damage:1.13,range:.98,fireRate:.97,shields:.9},economy:.92,roster:Os("klingon",{scout:"NuQ'Duj Scout",frigate:"B'Rel Raider",cruiser:"Vor'cha Cruiser",carrier:"Klingon Flight Tender",miner:"Klingon Resource Hauler",science:"Klingon Intelligence Ship",sensor:"Long Range Sensor Outpost",repair:"Field Repair Cruiser",destroyer:"Negh’Var Destroyer",ewar:"Disruptor Jammer",boarding:"SuQ’jagh Boarding Ship",heavycarrier:"Fek’lhr Battle Carrier"},{hp:.93,speed:1.06,damage:1.13,range:.98,fireRate:.97,shields:.9},.92)},romulan:{id:"romulan",label:"Romulan Star Empire",accent:10412685,description:"Quick, elusive ships built around cloaking, sensors and ambush.",modifiers:{hp:.96,speed:1.09,damage:1.04,range:1.05,fireRate:1.02,shields:.96},economy:1.04,roster:Os("romulan",{scout:"Talon Scout",frigate:"Shrike Raider",cruiser:"D’deridex Warbird",carrier:"Shadow Carrier",miner:"Romulan Resource Vessel",science:"Covert Science Vessel",sensor:"Tachyon Sensor Platform",repair:"Mobile Repair Vessel",destroyer:"Raptor Artillery Ship",ewar:"Griffin Sensor Jammer",boarding:"Covert Insertion Transport",heavycarrier:"Phoenix Heavy Warbird"},{hp:.96,speed:1.09,damage:1.04,range:1.05,fireRate:1.02,shields:.96},1.04)},borg:{id:"borg",label:"Borg Collective",accent:10347950,description:"Slow, resilient vessels with high material cost and sustained firepower.",modifiers:{hp:1.25,speed:.8,damage:1.1,range:1.08,fireRate:1.04,shields:1.2},economy:1.24,roster:Os("borg",{scout:"Detector",frigate:"Interceptor",cruiser:"Sphere",carrier:"Diamond",miner:"Resource Assimilator",science:"Sensor Probe",sensor:"Tachyon Node",repair:"Regeneration Sphere",destroyer:"Assimilator",ewar:"Jamming Sphere",boarding:"Assimilation Craft",heavycarrier:"Cube"},{hp:1.25,speed:.8,damage:1.1,range:1.08,fireRate:1.04,shields:1.2},1.24)}};Object.assign(J.factions.federation,{strength:"Shield lattice and field repairs",weakness:"Slower deployment than raiding fleets",abilities:{shieldRegen:1.14,repairOutput:1.22},strongAgainst:"borg",counterBonus:.12,counterText:"Klingon assault fleets can overwhelm Federation lines."});Object.assign(J.factions.klingon,{strength:"High aggression, lower fleet cost, and a wounded-ship firing surge",weakness:"Weaker shields and poor range trades",abilities:{lowHullCooldown:.78,boardingBonus:.12},strongAgainst:"federation",counterBonus:.12,counterText:"Romulan cloak and range tactics punish Klingon pursuit."});Object.assign(J.factions.romulan,{strength:"Broad cloaking access and fast cloak recovery",weakness:"Lower hull and sensor detection can reveal cloaked units",abilities:{cloakDrain:.68,cloakRecovery:1.3},strongAgainst:"klingon",counterBonus:.12,counterText:"Borg sensor networks and regeneration blunt Romulan ambushes."});Object.assign(J.factions.borg,{strength:"Heavy hulls, shields, and regeneration",weakness:"Slow, expensive ships with vulnerable supply lines",abilities:{shieldRegen:1.32},strongAgainst:"romulan",counterBonus:.12,counterText:"Federation shield doctrine and sustained fire counter Borg fleets."});delete J.factions.klingon.roster.repair;delete J.factions.romulan.roster.repair;delete J.factions.borg.roster.repair;delete J.factions.borg.roster.carrier;function Ur(s,e){const t=J.factions[s]?s:"federation";return J.factions[t].roster[e]||null}const na=(s,e="federation")=>{var i,r;const t=((r=(i=J.factions)==null?void 0:i[e])==null?void 0:r.accent)||7920127,n=new Ie(s?16744551:6613759).lerp(new Ie(t),.34);return{hull:s?4799312:3232614,light:n.getHex(),glow:s?16727100:t}},pn=(s,e=.55,t=.35,n=0,i=.3)=>new fn({color:s,metalness:e,roughness:t,emissive:n,emissiveIntensity:i}),it=(s,e,t,n,i)=>{const r=new Ce(e,t);return n&&r.position.set(...n),i&&r.rotation.set(...i),r.castShadow=!0,r.receiveShadow=!0,s.add(r),r};function Ml(s,e,t,n,i){const r=new mt({color:e});for(let o=0;o<t;o++){const a=o*Math.PI*2/t,c=new Ce(new Ze(3.2,1.1,1.7),r);c.position.set(Math.cos(a)*n,i,Math.sin(a)*n),c.rotation.y=-a,s.add(c)}}function yl(s,e="federation"){const t=new wt,n=na(s,e),i=pn(n.hull,.76,.28,s?2230288:338747,.38),r=pn(n.light,.64,.24,n.glow,.6),o=new mt({color:n.light});it(t,new At(22,29,12,32),i,[0,1,0]),it(t,new At(15,20,9,24),r,[0,8,0]),it(t,new at(13,28,20),i,[0,15,0]).scale.set(1.12,.68,1.12),it(t,new at(5,20,14),o,[0,22,0]);for(const[l,h,d,u]of[[34,1.5,2,r],[46,1.1,-5,o],[27,.8,10,o]]){const p=it(t,new Ht(l,h,10,96),u,[0,d,0],[Math.PI/2,0,0]);l===46&&(t.userData.spinRing=p)}for(let l=0;l<8;l++){const h=l*Math.PI/4,d=Math.cos(h),u=Math.sin(h);it(t,new Ze(24,4,9),i,[d*34,0,u*34],[0,-h,0]).scale.set(1,1,1),it(t,new Ze(10,2,11),r,[d*44,1,u*44],[0,-h,0]);const g=it(t,new At(4,7,12,12),i,[d*40,5,u*40]);g.rotation.z=d*.18,g.rotation.x=u*.18,it(t,new Ze(9,3,14),i,[d*52,-1,u*52],[0,-h,0]),it(t,new Ze(5,1,2),o,[d*52,1,u*52],[0,-h,0]);const _=it(t,new At(1.9,2.8,12,12),r,[d*31,11,u*31],[Math.PI/2,0,-h]);_.rotation.z=-h,l%2===0&&it(t,new un(3,1),r,[d*58,0,u*58])}Ml(t,n.light,24,24,4),Ml(t,n.light,16,34,-1);for(let l=0;l<4;l++){const h=l*Math.PI/2,d=it(t,new Ze(2,2,36),r,[Math.cos(h)*13,2,Math.sin(h)*13],[0,-h,0]);d.material=r}const c=new Ce(new at(65,32,24),new Jo({color:5565183,emissive:1478143,transparent:!0,opacity:.1,roughness:.15,metalness:.15,side:zt,depthWrite:!1}));return c.visible=!1,t.add(c),t.userData.shieldMesh=c,t.userData.base=!0,t.userData.type="starbase",t.userData.faction=e,t}function Sl(s,e="federation"){const t=new wt,n=na(s,e),i=pn(n.hull,.7,.3),r=pn(n.light,.55,.25,n.glow,1);it(t,new At(17,24,8,24),i),it(t,new At(9,12,4,20),r,[0,5,0]),it(t,new At(2,4,26,12),i,[0,19,0]);const o=it(t,new at(13,24,16,0,Math.PI*2,0,Math.PI*.55),r,[0,33,0],[Math.PI,0,0]);return o.rotation.x=Math.PI,it(t,new Ht(22,1.4,10,64),r,[0,2,0],[Math.PI/2,0,0]),it(t,new un(4,1),new mt({color:n.light}),[0,43,0]),t.userData.type="sensor",t.userData.faction=e,t.userData.sensorPlatform=!0,t}function bl(s,e="federation"){const t=new wt,n=na(s,e),i=pn(n.hull,.72,.3),r=pn(n.light,.58,.24,n.glow,.8);it(t,new At(18,24,8,24),i),it(t,new Ht(25,1.2,8,56),r,[0,-3,0],[Math.PI/2,0,0]),it(t,new at(9,18,14),r,[0,9,0]);for(const a of[-1,1])it(t,new At(2.3,3.1,24,12),r,[a*5,11,14],[Math.PI/2,0,0]);const o=new Ce(new at(33,20,14),new Jo({color:5565183,emissive:1478143,transparent:!0,opacity:.09,roughness:.18,side:zt,depthWrite:!1}));return o.visible=!1,t.add(o),t.userData={type:"defense",faction:e,base:!0,shieldMesh:o},t}function El(s){const e=Math.sin(s*127.1+311.7)*43758.5453;return e-Math.floor(e)}function Tl(s=1,e=1){const t=new wt,n=new as(14,2),i=n.getAttribute("position");for(let c=0;c<i.count;c++){const l=i.getX(c),h=i.getY(c),d=i.getZ(c),u=Math.sin(l*2.7+s)*Math.cos(h*3.1-s*.7)*Math.sin(d*2.4+s*.3),p=.84+u*.13+El(Math.round((l+h*3+d*7)*997+s))*.15;i.setXYZ(c,l*p,h*p,d*p)}n.computeVertexNormals();const r=[4608865,5857642,5200231,6445651],o=pn(r[Math.floor(El(s)*r.length)],.16,.96);it(t,n,o,[0,0,0]);const a=pn(s%3===0?5622718:s%3===1?6986702:12817248,.72,.25,1800056,.5);for(let c=0;c<3;c++){const l=s*1.31+c*2.094;it(t,new un(2.4+c%2,1),a,[Math.cos(l)*7,4+c%2*2,Math.sin(l)*7],[l*.6,0,l]).scale.set(.62,1.8,.65)}for(let c=0;c<5;c++){const l=s+c*2.4;it(t,new Ks(1.4+c%3*.5,0),pn(2701126,.08,1),[Math.cos(l)*10,Math.sin(s+c)*7,Math.sin(l)*10]).scale.set(1.8,.6,1)}return t.scale.setScalar(e),t.rotation.set(s*.13,s*.47,s*.19),t.userData.type="asteroid",t}function pg(s=1){const e=new wt;it(e,new Ks(5,1),pn(7365208,.2,.9,3152140,.25)).scale.set(1.4,.75,1);for(let n=0;n<3;n++){const i=new Ce(new Qi(2.2-n*.5,13+n*8,8,1,!0),new mt({color:n===0?16753500:6216191,transparent:!0,opacity:.22-n*.045,depthWrite:!1,side:zt}));i.rotation.z=Math.PI/2,i.position.x=-9-n*8,e.add(i)}return e.userData.seed=s,e}function mg(s){const e=new wt;if(s==="asteroidField"){const t=new mt({color:10204616,transparent:!0,opacity:.18,depthWrite:!1}),n=new mt({color:6666448,transparent:!0,opacity:.09,depthWrite:!1}),i=new Ce(new Zo(.92,64),n);i.rotation.x=-Math.PI/2,e.add(i);for(let r=0;r<3;r++){const o=new Ce(new Ht(.55+r*.19,.008,6,100),t);o.rotation.x=Math.PI/2,e.add(o)}for(let r=0;r<26;r++){const o=r*2.399,a=.48+r*37%49/100,c=new Ce(new as(.025+r%4*.008,1),new fn({color:r%3?7964565:5613220,roughness:.92,metalness:.12}));c.position.set(Math.cos(o)*a,.015+r%3*.012,Math.sin(o)*a),c.rotation.set(o*.6,o,.3),c.userData.qualityDetail=!0,e.add(c)}}else if(s==="nebula"){const t=new Ce(new at(1,24,16),new mt({color:7754173,transparent:!0,opacity:.12,depthWrite:!1}));t.scale.set(1,.22,1),e.add(t);const n=new Ce(new Ht(1,.012,8,72),new mt({color:12950783,transparent:!0,opacity:.65}));n.rotation.x=Math.PI/2,e.add(n)}else if(s==="ionStorm"){const t=new Ce(new at(1,20,14),new mt({color:4573695,transparent:!0,opacity:.09,wireframe:!0}));t.scale.set(1,.28,1),e.add(t);for(let n=0;n<3;n++){const i=new Ce(new Ht(.55+n*.16,.014,6,56),new mt({color:n%2?10257663:7270143,transparent:!0,opacity:.75}));i.rotation.set(Math.PI/2,(n-1)*.45,n*.7),e.add(i)}}else{const t=new mt({color:16735830,transparent:!0,opacity:.48});for(let i=0;i<8;i++){const r=i*Math.PI/4,o=new Ce(new un(4,1),t);o.position.set(Math.cos(r)*.72,3,Math.sin(r)*.72),e.add(o)}const n=new Ce(new Ht(1,.016,6,56),t);n.rotation.x=Math.PI/2,e.add(n)}return e.userData={hazardType:s},e}function wl(s,e=1){const t=document.createElement("canvas");t.width=t.height=512;const n=t.getContext("2d");let i;s==="planet"?(i=n.createLinearGradient(0,0,0,512),i.addColorStop(0,"#9e715e"),i.addColorStop(.48,"#356879"),i.addColorStop(1,"#18384e")):(i=n.createLinearGradient(0,0,512,512),i.addColorStop(0,"#aaa99e"),i.addColorStop(.55,"#777d84"),i.addColorStop(1,"#4a5260")),n.fillStyle=i,n.fillRect(0,0,512,512);let r=e;const o=()=>(r=r*1664525+1013904223>>>0,r/4294967296);for(let c=0;c<950;c++){const l=o()*512,h=o()*512,d=(2+o()*14)*(s==="planet"?1.5:1),u=o()>.5?"rgba(215,221,215,.08)":"rgba(8,16,27,.14)";n.beginPath(),n.arc(l,h,d,0,Math.PI*2),n.fillStyle=u,n.fill(),d>8&&(n.beginPath(),n.arc(l-d*.13,h-d*.16,d*.7,Math.PI,Math.PI*1.8),n.strokeStyle="rgba(240,239,221,.12)",n.lineWidth=1.2,n.stroke())}if(s==="planet")for(let c=0;c<17;c++){const l=o()*512;n.beginPath(),n.ellipse(o()*512,l,15+o()*65,3+o()*8,o()*.18,0,Math.PI*2),n.fillStyle=c%2?"rgba(220,156,102,.2)":"rgba(30,102,117,.26)",n.fill()}const a=new rc(t);return a.colorSpace=It,a.anisotropy=4,a}function gg(s){s.background=new Ie(132625),s.fog=new Xo(198932,42e-5),s.add(new ad(10210047,1119781,1.42));const e=new dd(14807039,2.45);e.position.set(-240,420,180),e.castShadow=!0,e.shadow.mapSize.set(2048,2048),e.shadow.camera.left=-950,e.shadow.camera.right=950,e.shadow.camera.top=950,e.shadow.camera.bottom=-950,s.add(e);const t=new cd(2653183,520,1500);t.position.set(250,100,-300),s.add(t);const n=new pd(1800,90,2179162,1057333);n.position.y=-15,n.material.transparent=!0,n.material.opacity=.43,s.add(n);const i=new Mt,r=[],o=[];for(let _=0;_<2500;_++){r.push((Math.random()-.5)*3e3,Math.random()*1300-260,(Math.random()-.5)*3e3);const m=.58+Math.random()*.42;o.push(.62*m,.76*m,m)}i.setAttribute("position",new je(r,3)),i.setAttribute("color",new je(o,3)),s.add(new sc(i,new Yo({size:1.45,sizeAttenuation:!1,vertexColors:!0,transparent:!0,opacity:.82})));const a=new wt,c=new fn({map:wl("planet",37),roughness:.92,metalness:.02}),l=new Ce(new at(225,72,56),c);l.castShadow=!0,l.receiveShadow=!0,a.add(l);const h=new Ce(new at(231,64,48),new mt({color:5289957,transparent:!0,opacity:.075,side:Ft,depthWrite:!1}));a.add(h);const d=new Ce(new at(227,64,48),new fn({color:10801875,transparent:!0,opacity:.12,roughness:1,wireframe:!0,depthWrite:!1}));d.userData.qualityDetail=!0,a.add(d),a.position.set(690,130,-610),s.add(a);const u=new wt;u.position.copy(a.position);const p=new Ce(new at(53,40,32),new fn({map:wl("moon",81),roughness:1,metalness:.04}));p.position.set(-315,12,30),p.castShadow=!0,p.receiveShadow=!0,u.add(p),s.add(u),s.userData.celestialBodies=[{name:"Nacre",object:a,radius:231,gravityRadius:342},{name:"Nacre Moon",object:p,radius:53,gravityRadius:106}];for(let _=0;_<9;_++){const m=new Ce(new at(1,20,14),new mt({color:_%2?1194608:1844315,transparent:!0,opacity:.045,depthWrite:!1}));m.position.set((Math.random()-.5)*1600,150+Math.random()*180,(Math.random()-.5)*1600),m.scale.set(100+Math.random()*180,25,100+Math.random()*180),s.add(m)}const g=Array.from({length:3},(_,m)=>{const f=pg(m+1);return f.position.set(-850+m*530,120+m*65,-450-m*300),f.userData.phase=m*2.1,f.userData.qualityDetail=!0,s.add(f),f});return _=>{a.rotation.y+=_*.006,d.rotation.y-=_*.009,u.rotation.y+=_*.012;for(const[m,f]of g.entries())f.position.x+=_*(32+m*11),f.position.z+=_*(13+m*4),f.rotation.x+=_*.15,f.rotation.z+=_*.24,f.position.x>1e3&&(f.position.x=-1e3,f.position.z=-400-m*300)}}const ni={federation:{strategy:"Hold a resilient line, protect allied ships, and win through shields and repair throughput.",branches:[{id:"aegis",name:"Aegis Grid",effect:"shieldRegen",increment:.12,nodes:[["Harmonic Screens","Shield recharge +12%"],["Layered Deflectors","Shield recharge +24%"],["Regenerative Lattice","Shield recharge +36%"]]},{id:"relief",name:"Relief Network",effect:"repairOutput",increment:.18,nodes:[["Field Medics","Repair output +18%"],["Mobile Yards","Repair output +36%"],["Fleet Resilience","Repair output +54%"]]},{id:"phasers",name:"Precision Phasers",effect:"damage",increment:.06,nodes:[["Target Solution","Weapon damage +6%"],["Coordinated Salvo","Weapon damage +12%"],["Array Synchrony","Weapon damage +18%"]]}]},klingon:{strategy:"Close quickly, exploit damaged targets, and commit to decisive boarding and assault.",branches:[{id:"engine",name:"Raptor Engines",effect:"speed",increment:.08,nodes:[["Pursuit Burn","Speed +8%"],["Flanking Vector","Speed +16%"],["Shock Approach","Speed +24%"]]},{id:"disruptor",name:"Disruptor Doctrine",effect:"damage",increment:.07,nodes:[["Hot Emitter","Weapon damage +7%"],["Overload Salvo","Weapon damage +14%"],["Battle Fury","Weapon damage +21%"]]},{id:"boarding",name:"Warrior Raids",effect:"boardingBonus",increment:.1,nodes:[["Grapple Teams","Boarding chance +10%"],["Transport Breach","Boarding chance +20%"],["Honor Guard","Boarding chance +30%"]]}]},romulan:{strategy:"Scout unseen, strike isolated or weakened ships, and disengage before the enemy can focus fire.",branches:[{id:"cloak",name:"Cloaking Field",effect:"cloakEfficiency",increment:.1,nodes:[["Low-Signature Coil","Cloak drain -10%"],["Subspace Veil","Cloak drain -20%"],["Perfect Shroud","Cloak drain -30%"]]},{id:"sensors",name:"Tachyon Intelligence",effect:"sensors",increment:.12,nodes:[["Passive Array","Sensor reach +12%"],["Signal Prediction","Sensor reach +24%"],["Battlefield Foresight","Sensor reach +36%"]]},{id:"ambush",name:"Decisive Ambush",effect:"damage",increment:.08,nodes:[["First Strike","Weapon damage +8%"],["Disruptive Volley","Weapon damage +16%"],["Silent Kill","Weapon damage +24%"]]}]},borg:{strategy:"Concentrate a collective advance, absorb return fire, and overwhelm durable priority targets.",branches:[{id:"adaptation",name:"Adaptive Regeneration",effect:"shieldRegen",increment:.14,nodes:[["Reactive Nodes","Shield recharge +14%"],["Redundant Grid","Shield recharge +28%"],["Collective Repair","Shield recharge +42%"]]},{id:"hull",name:"Living Alloy",effect:"hull",increment:.1,nodes:[["Reinforced Drones","Hull +10%"],["Distributed Mass","Hull +20%"],["Unyielding Cube","Hull +30%"]]},{id:"cutters",name:"Assimilation Cutters",effect:"damage",increment:.07,nodes:[["Beam Modulation","Weapon damage +7%"],["Shield Shear","Weapon damage +14%"],["Nanite Cascade","Weapon damage +21%"]]}]}},on=s=>String(s).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]);function _g(s,e={}){const t=ni[s]||ni.federation,n=[155,400,645],i=[],r=[];t.branches.forEach((a,c)=>{const l=n[c],h=e[a.id]||0;i.push(`<path d="M400 48 C400 76 ${l} 68 ${l} 92" class="tech-link root-link"/>`);for(let d=1;d<=3;d++){const u=92+(d-1)*112,p=d<=h;d>1&&i.push(`<path d="M${l} ${u-18}V${u-2}" class="tech-link ${d<=h?"researched":""}"/>`),r.push(`<g class="tech-node ${p?"researched":""} ${d===h+1?"available":""}" data-tech-branch="${on(a.id)}" data-tech-tier="${d}" tabindex="0" role="button" aria-label="${on(a.name)} tier ${d}: ${on(a.nodes[d-1][0])}"><title>${on(a.name)} · ${on(a.nodes[d-1][0])} · ${on(a.nodes[d-1][1])}${p?" · researched":" · activate to research"}</title><circle cx="${l}" cy="${u}" r="17"/><text x="${l}" y="${u+4}" class="node-tier">${p?"✓":d}</text><text x="${l}" y="${u+32}" class="node-name">${on(a.nodes[d-1][0])}</text><text x="${l}" y="${u+46}" class="node-effect">${on(a.nodes[d-1][1])}</text></g>`)}});const o=t.branches.map((a,c)=>`<text class="branch-name" x="${n[c]}" y="74">${on(a.name)}</text>`).join("");return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 440" role="img" aria-label="${on(s)} faction technology tree"><style>.tech-link{fill:none;stroke:#37708a;stroke-width:2;stroke-opacity:.72}.tech-link.researched{stroke:#6ee7bd;stroke-opacity:.9}.tech-node{cursor:pointer}.tech-node circle{fill:#0c1a29;stroke:#3a5c72;stroke-width:2}.tech-node.researched circle{fill:#103d3b;stroke:#70e6b8}.tech-node.available circle{fill:#10405b;stroke:#73e5ff;filter:drop-shadow(0 0 6px #45cfff88)}.tech-node:hover circle{stroke:#fff;stroke-width:3}.node-tier{fill:#dffaff;text-anchor:middle;font:700 12px system-ui;pointer-events:none}.node-name{fill:#dbedfa;text-anchor:middle;font:600 11px system-ui;pointer-events:none}.node-effect{fill:#8daac0;text-anchor:middle;font:10px system-ui;pointer-events:none}.branch-name,.tree-core{fill:#83e5ff;text-anchor:middle;font:700 12px system-ui;letter-spacing:1px}.tree-sub{fill:#6b879e;text-anchor:middle;font:8px system-ui;letter-spacing:.8px}</style><defs><linearGradient id="techbg" x2="0" y2="1"><stop stop-color="#10243a"/><stop offset="1" stop-color="#050c17"/></linearGradient><radialGradient id="core"><stop stop-color="#7ceaff" stop-opacity=".38"/><stop offset="1" stop-color="#15334d" stop-opacity=".03"/></radialGradient></defs><rect width="800" height="440" rx="14" fill="url(#techbg)"/><circle cx="400" cy="31" r="60" fill="url(#core)"/><text x="400" y="26" class="tree-core">FACTION DOCTRINE</text><text x="400" y="43" class="tree-sub">CHOOSE A BRANCH · ADVANCE EACH BRANCH IN ORDER</text>${i.join("")}${o}${r.join("")}</svg>`}function Ir(s,e,t){const n=e.faction||s.teamFactions[e.team],i=r=>{const o=e.obj.position.distanceTo(r.obj.position),a=r.hp/Math.max(1,r.maxHp),c=r.target&&s.units.some(d=>!d.dead&&d.team===e.team&&d.id===r.target),l=r.type==="miner"?1.5:r.type==="science"||r.type==="sensor"?1.12:r.type==="repair"?.9:1;let h=o*l;return n==="federation"?(c&&(h*=.48),e.type==="repair"&&a<.9&&(h*=.45)):n==="klingon"?(h*=.66+a*.3,a<.55&&(h*=.62)):n==="romulan"?(h*=.48+a*.72,!r.cloaked&&(r.shieldHp||0)<=0&&(h*=.78)):n==="borg"&&(h*=.82,(r.type==="starbase"||r.maxHp>500)&&(h*=.72),r.target&&t.some(d=>d.target===r.id)&&(h*=.72)),h};return t.slice().sort((r,o)=>i(r)-i(o))[0]||null}function Al(s,e,t){if(e.team!==1||!s.hostileAI)return null;const n=e.faction||s.teamFactions[e.team],i=t?e.obj.position.distanceTo(t.obj.position):1/0;if(n==="romulan"&&s.canCloak(e)){if(e.cloaked&&t&&i<Math.max(260,(e.stats.range||180)*1.15))return"decloak";if(!e.cloaked&&e.cloakEnergy>65&&(!t||i>Math.max(420,(e.stats.range||180)*1.9)))return"cloak"}return n==="klingon"&&e.type==="destroyer"&&s.canResearchWeapon("torpedo",e.type)&&(e.weaponMode="torpedo"),n==="borg"&&e.type==="ewar"&&s.canResearchWeapon("ion",e.type)&&(e.weaponMode="ion"),null}const Nr=new Map;function vg(s){if(Nr.has(s))return Nr.get(s);const e=document.createElement("canvas");e.width=e.height=256;const t=e.getContext("2d");t.fillStyle="#b8c3c9",t.fillRect(0,0,256,256),t.strokeStyle="#596b76",t.lineWidth=2;for(let i=0;i<256;i+=32){t.beginPath(),t.moveTo(0,i),t.lineTo(256,i),t.stroke();for(let r=i/32%2*16;r<256;r+=64)t.strokeRect(r+1,i+2,60,28),t.fillStyle=(r+i)%3?"rgba(255,255,255,.1)":"rgba(13,36,53,.16)",t.fillRect(r+3,i+4,56,24)}t.fillStyle="#e4eff3";for(let i=0;i<36;i++){const r=i*47%250,o=i*71%250;t.fillRect(r,o,2,2)}const n=new rc(e);return n.colorSpace=It,n.wrapS=n.wrapT=Gs,n.repeat.set(1.5,1.5),n.anisotropy=4,Nr.set(s,n),n}function Fr(s,e=.45,t=.32,n=null){return new fn({color:s,metalness:e,roughness:t,emissive:s,emissiveIntensity:.12,...n===null?{}:{map:vg(n)}})}function Ke(s,e,t,n,i,r,o=1,a=1,c=1){let l=new Ce(e,t);return l.position.set(n,i,r),l.scale.set(o,a,c),l.castShadow=!0,l.receiveShadow=!0,s.add(l),l}function xg(s,e,t,n,i,r){const o=new T().subVectors(n,t),a=new Ce(new At(r,i,o.length(),10),e);return a.position.copy(t).add(n).multiplyScalar(.5),a.quaternion.setFromUnitVectors(new T(0,1,0),o.normalize()),a.castShadow=!0,s.add(a),a}function Or(s,e,t="federation"){var f;const n=J.ships[s],i=new wt,r=Fr(e?7613228:2379115,.72,.26,e),o=((f=J.factions[t])==null?void 0:f.accent)||7920127,a=new Ie(e?16747640:9169663).lerp(new Ie(o),.32),c=Fr(a,.55,.2),l=Fr(1055275,.35,.4),h=new fn({color:e?16729390:3858431,emissive:e?16725276:43775,emissiveIntensity:2}),d=n.model||s;Ke(i,new at(1,24,16),r,0,0,0,s==="scout"?.48:.72,.22,s==="carrier"?2.2:1.65),Ke(i,new Qi(["carrier","heavycarrier","destroyer"].includes(s)?.62:.42,s==="carrier"?2.5:1.8,12),r,0,.02,1.18,1,1,1).rotation.x=Math.PI/2,Ke(i,new Ze(s==="carrier"?1.35:.9,.22,s==="carrier"?1.1:.72),c,0,.22,-.18);for(let M=0;M<5;M++){const E=.72-M*.38,v=Math.max(.28,.66-M*.075),A=Ke(i,new Ze(v,.035,.23),M%2?l:c,0,.245,E);A.material=M%2?l:c}for(const M of[-1,1])Ke(i,new Ze(.045,.035,1.12),c,M*.19,.238,-.05),Ke(i,new Ze(.11,.045,.34),l,M*.29,.24,-.62);if(t==="klingon"||t==="romulan"){const M=t==="klingon"?[[.38,0,-.12],[1.28,0,-.8],[1.1,0,.38],[.5,0,.55]]:[[.36,0,-.28],[1.58,0,-1.02],[1.46,0,.72],[.56,0,.5]];for(const E of[-1,1]){const v=new Mt,A=[];for(const L of[0,1,2,0,2,3])A.push(M[L][0]*E,M[L][1]+.015,M[L][2]);v.setAttribute("position",new je(A,3)),v.computeVertexNormals();const R=new Ce(v,t==="klingon"?r:c);R.material.side=zt,R.castShadow=!0,i.add(R);const P=Ke(i,new Ze(.055,.045,t==="klingon"?1.1:1.45),t==="klingon"?c:h,E*.79,.06,-.08);P.rotation.y=E*(t==="klingon"?.42:.28)}}if(t==="borg"){Ke(i,new Ze(1.25,.38,1.26),r,0,.08,-.08),Ke(i,new Ze(.88,.18,.9),l,0,.31,-.05);for(const M of[-1,1])Ke(i,new Ze(.12,.13,.9),c,M*.42,.27,-.05),Ke(i,new Ze(.58,.06,.08),h,M*.06,.42,-.05);Ke(i,new Ze(.56,.12,.54),c,0,.43,-.08)}const u=["carrier","heavycarrier"].includes(s)?1.55:s==="scout"?1.02:d==="destroyer"?1.38:1.25;for(const M of[-1,1])xg(i,r,new T(M*.25,0,-.25),new T(M*u,.03,-.72),.12,.075),Ke(i,new Ko(.12,.85,5,10),l,M*u,.04,-.72,1,1,1).rotation.z=M*.08,Ke(i,new Ze(.09,.12,.95),h,M*u,.13,-.72),Ke(i,new at(.14,12,8),c,M*u,.04,-1.2);Ke(i,new at(.2,16,12),h,0,-.15,1.35);for(let M=-1;M<=1;M++)Ke(i,new At(.09,.14,.22,12),h,M*.23,-.03,-1.1).rotation.x=Math.PI/2;const p=[];for(const M of[-1,1]){const E=new wt;E.position.set(M*(["carrier","heavycarrier","destroyer"].includes(s)?.62:.42),.22,.35),i.add(E),Ke(E,new at(.13,12,8),c,0,0,0),Ke(E,new At(.045,.06,.48,8),l,0,0,.23).rotation.x=Math.PI/2;const v=new xt;v.position.set(0,0,.49),E.add(v),p.push({turret:E,muzzle:v,side:M})}if(d==="support"&&(Ke(i,new Ht(.48,.08,8,24),c,0,.42,0),Ke(i,new Ze(.12,.12,1.2),h,0,.52,0)),d==="destroyer")for(const M of[-1,1])Ke(i,new At(.17,.22,.82,10),c,M*.48,.3,-.52,1,1,1).rotation.x=Math.PI/2;if(d==="ewar"){Ke(i,new Ht(.48,.055,8,24),h,0,.48,-.3);for(let M=0;M<3;M++)Ke(i,new un(.13,0),c,0,.65,-.25-M*.32)}if(d==="boarding"){Ke(i,new Ze(.65,.3,.82),l,0,.42,-.15);for(const M of[-1,1])Ke(i,new Ze(.12,.08,.85),h,M*.45,.26,-.2)}if(d==="heavycarrier")for(const M of[-1,1])Ke(i,new Ze(.45,.12,1.25),c,M*.42,.34,-.5),Ke(i,new Ze(.08,.06,.9),h,M*.42,.42,-.5);if(d==="fighter"){Ke(i,new Qi(.35,.95,8),c,0,.05,.2).rotation.x=Math.PI/2;for(const M of[-1,1])Ke(i,new Ze(.55,.06,.25),r,M*.32,0,-.12)}const g=new Jo({color:5565183,emissive:1478143,emissiveIntensity:.5,transparent:!0,opacity:.08,roughness:.16,metalness:.15,side:zt,depthWrite:!1}),_=new Ce(new at(2.3,20,14),g);_.visible=!1,i.add(_);const m=new Ce(new at(2.42,18,12),new mt({color:10646783,transparent:!0,opacity:.22,wireframe:!0,depthWrite:!1}));return m.visible=!1,i.add(m),i.scale.setScalar(n.scale*(s==="fighter"?2.6:2.35)),i.userData={type:s,team:e,faction:t,weapons:p,engine:h,shieldMesh:_,cloakMesh:m,teamMaterials:{hull:r,edge:c,glow:h}},i}function Rl(s,e="phaser"){const t=new wt,n=i=>new mt({color:s,transparent:!0,opacity:i,depthWrite:!1});if(e==="torpedo"){const i=new Ce(new at(.11,14,10),n(1));i.scale.set(.9,.9,1.8),t.add(i);const r=new Ce(new at(.18,12,8),n(.25));r.scale.set(1,1,2.2),t.add(r);for(let o=0;o<2;o++){const a=new Ce(new Ht(.15,.018,6,20),n(.7));a.position.z=-.12-o*.16,t.add(a)}}else if(e==="ion"){const i=new Ce(new as(.12,1),n(.95));t.add(i);for(let r=0;r<3;r++){const o=new Ce(new Ht(.2+r*.035,.012,5,22),n(.6));o.rotation.set(r*.9,r*1.2,r*.48),t.add(o)}}else{const i=new Ce(new At(.035,.085,.95,8),n(.88));i.rotation.x=Math.PI/2,t.add(i);const r=new Ce(new at(.075,12,10),n(1));t.add(r);const o=new Ce(new at(.14,12,10),n(.28));t.add(o)}return t}const Mg=new Set(["eliminate","own_bases","credits","survive","escort"]);function Br(s={}){var r;const e=Array.isArray(s.objectives)?s.objectives.slice(0,8).map((o,a)=>({id:String(o.id||`objective-${a+1}`),text:String(o.text||`Objective ${a+1}`).slice(0,100),type:Mg.has(o.type)?o.type:"eliminate",target:Math.max(1,Number(o.target)||1),team:o.team===0?0:1,unitId:Number(o.unitId)||0,destination:Array.isArray(o.destination)?[Number(o.destination[0])||0,Number(o.destination[1])||0]:[0,0],complete:!!o.complete})):[],t=Array.isArray(s.reinforcements)?s.reinforcements.slice(0,12).map((o,a)=>{var c;return{id:String(o.id||`reinforcement-${a+1}`),at:Math.max(0,Math.min(7200,Number(o.at)||0)),type:((c=J.ships[o.type])==null?void 0:c.buildable)!==!1&&J.ships[o.type]?o.type:"frigate",team:o.team===0?0:1,count:Math.max(1,Math.min(12,Math.floor(Number(o.count)||1))),position:Array.isArray(o.position)?[Number(o.position[0])||0,Number(o.position[1])||0]:[0,0],done:!!o.done}}):[],n={victory:null,defeat:null};for(const o of["victory","defeat"]){const a=(r=s.branches)==null?void 0:r[o];if(a&&Array.isArray(a.units)&&a.units.length<=500)try{const c=JSON.stringify(a);c.length<=2e6&&(n[o]=JSON.parse(c))}catch{}}const i=["eliminate","survive","credits","objectives"].includes(s.victoryCondition)?s.victoryCondition:"eliminate";return{name:String(s.name||"Sector Conflict").slice(0,60),description:String(s.description||"Defeat the opposing fleet.").slice(0,240),victoryCondition:i,enemyTeam:s.enemyTeam===0?0:1,surviveSeconds:Math.max(30,Math.min(7200,Number(s.surviveSeconds)||300)),creditsTarget:Math.max(100,Math.min(1e5,Number(s.creditsTarget)||3e3)),objectives:e,reinforcements:t,branches:n,result:["victory","defeat"].includes(s.result)?s.result:null,elapsed:Math.max(0,Number(s.elapsed)||0)}}function kr(s,e,t){return e.some(n=>!n.dead&&n.team===s)||t.some(n=>!n.dead&&n.team===s)}function yg(s,{units:e,bases:t,credits:n,dt:i}){if(s.result)return s;s.elapsed+=i;for(const r of s.objectives)if(!r.complete){if(r.type==="eliminate")r.complete=!kr(r.team,e,t);else if(r.type==="own_bases")r.complete=t.filter(o=>!o.dead&&o.type==="starbase"&&o.team===r.team).length>=r.target;else if(r.type==="credits")r.complete=n>=r.target;else if(r.type==="survive")r.complete=s.elapsed>=r.target;else if(r.type==="escort"){const o=e.find(l=>l.id===r.unitId);if(!o||o.dead)return s.result="defeat",s;const[a,c]=r.destination;r.complete=Math.hypot(o.obj.position.x-a,o.obj.position.z-c)<=34}}return kr(0,e,t)?((s.victoryCondition==="eliminate"&&!kr(s.enemyTeam,e,t)||s.victoryCondition==="survive"&&s.elapsed>=s.surviveSeconds||s.victoryCondition==="credits"&&n>=s.creditsTarget||s.victoryCondition==="objectives"&&s.objectives.length&&s.objectives.every(r=>r.complete))&&(s.result="victory"),s):(s.result="defeat",s)}class Sg{constructor(e,t){this.scene=e,this.fx=t,this.units=[],this.teamFactions={0:"federation",1:"romulan"},this.factionTables=this.defaultFactionTables(),this.factionTech=Object.fromEntries(Object.keys(ni).map(n=>[n,Object.fromEntries(ni[n].branches.map(i=>[i.id,0]))])),this.shots=[],this.resources=[],this.bases=[],this.tradeRoutes=[],this.next=1,this.credits=1200,this.alloy=900,this.research={weapons:0,shields:0,engines:0,sensors:0},this.shieldDoctrine="standard",this.sensorTick=0,this.contacts=new Map,this.fog=!0,this.fogCells=[],this.discoveredCells=new Set,this.selected=new Set,this.hostileAI=!0,this.time=0,this.onLog=()=>{},this.onBattle=()=>{},this.lastBattle=new Map,this.formation="wedge",this.stance="escort",this.focusTarget=null,this.fighterWings=new Map,this.hazards=[],this.nextHazard=1,this.mission=Br()}defaultFactionTables(){return Object.fromEntries(Object.entries(J.factions).map(([e,t])=>[e,Object.fromEntries(Object.entries(t.roster).map(([n,i])=>[n,{stats:{...i.stats},credits:i.credits,alloy:i.alloy}]))]))}applyResearch(e,t){if(t!==0)return e;const n=this.research;return e.damage*=1+.15*n.weapons,e.hp*=1+.2*n.shields,typeof e.shields=="number"&&(e.shields*=1+.2*n.shields),e.speed*=1+.12*n.engines,e}factionTechFactor(e,t){var r;const n=ni[e];if(!n)return 1;let i=0;for(const o of n.branches)o.effect===t&&(i+=(((r=this.factionTech[e])==null?void 0:r[o.id])||0)*o.increment);return 1+i}applyFactionTech(e,t){const n={...e};return n.hp*=this.factionTechFactor(t,"hull"),n.sensorRange&&(n.sensorRange*=this.factionTechFactor(t,"sensors")),n}researchFactionTech(e){var a,c;const t=this.teamFactions[0],n=(a=ni[t])==null?void 0:a.branches.find(l=>l.id===e);if(!n)return!1;const i=((c=this.factionTech[t])==null?void 0:c[e])||0;if(i>=3)return!1;const r=280+i*210,o=180+i*140;if(this.credits<r||this.alloy<o)return!1;this.credits-=r,this.alloy-=o,this.factionTech[t][e]=i+1;for(const l of this.units.filter(h=>!h.dead&&h.faction===t)){const h=l.hp/Math.max(1,l.maxHp),d=l.shieldHp/Math.max(1,l.shieldMax);l.stats=this.applyFactionTech(this.applyResearch({...this.shipSpec(l.type,l.faction)},l.team),l.faction),l.maxHp=l.stats.hp,l.hp=Math.max(1,l.maxHp*h),l.shieldMax=(l.stats.shields??l.maxHp*.42)*(l.shieldDoctrine==="ablative"?1.4:1),l.shieldHp=l.shieldMax*d,this.updateShieldVisual(l)}return this.onLog(`${J.factions[t].label} technology advanced: ${n.name} ${i+1}/3`),!0}applyFactionTechState(e){var t;for(const[n,i]of Object.entries(this.factionTech))for(const r of Object.keys(i)){const o=Number((t=e==null?void 0:e[n])==null?void 0:t[r]);i[r]=Number.isFinite(o)?Math.max(0,Math.min(3,Math.floor(o))):0}for(const n of this.units.filter(i=>!i.dead)){const i=n.hp/Math.max(1,n.maxHp);n.stats=this.applyFactionTech(this.applyResearch({...this.shipSpec(n.type,n.faction)},n.team),n.faction),n.maxHp=n.stats.hp,n.hp=Math.max(1,n.maxHp*i)}}factionTableSpec(e,t){var n,i;return((i=(n=this.factionTables)==null?void 0:n[e])==null?void 0:i[t])||null}shipSpec(e,t=null){const n=J.factions[t]?t:"federation",i=this.factionTableSpec(n,e),r=Ur(n,e);return i?{...i.stats,label:(r==null?void 0:r.label)||J.ships[e].label,role:(r==null?void 0:r.role)||J.shipRoles[e]||"line"}:r?r.stats:J.ships[e]}availableRoster(e=0){const t=this.teamFactions[e],n=J.factions[t]||J.factions.federation;return Object.entries(this.factionTables[t]||{}).filter(([i])=>{var r;return(r=n.roster[i])==null?void 0:r.buildable}).map(([i,r])=>{const o=this.shipSpec(i,t);return[i,{...o,credits:r.credits,alloy:r.alloy}]})}normalizeFactionTables(e){var i,r;const t=this.defaultFactionTables(),n=["hp","shields","speed","range","damage","fireRate"];for(const[o,a]of Object.entries(t))for(const[c,l]of Object.entries(a)){const h=(i=e==null?void 0:e[o])==null?void 0:i[c];if(h){for(const d of n){const u=Number((r=h.stats)==null?void 0:r[d]);Number.isFinite(u)&&(l.stats[d]=Math.max(d==="speed"||d==="range"||d==="damage"?0:.1,Math.min(d==="hp"||d==="shields"?9999:d==="speed"?300:d==="range"?1e3:d==="damage"?500:20,u)))}for(const d of["credits","alloy"]){const u=Number(h[d]);Number.isFinite(u)&&(l[d]=Math.max(0,Math.min(1e5,Math.round(u))))}}}return t}refreshFactionUnits(e=null,t=null){for(const n of this.units.filter(i=>!i.dead&&(!e||i.faction===e)&&(!t||i.type===t))){const i=n.hp/Math.max(1,n.maxHp),r=n.shieldHp/Math.max(1,n.shieldMax);n.stats=this.applyFactionTech(this.applyResearch({...this.shipSpec(n.type,n.faction)},n.team),n.faction),n.maxHp=n.stats.hp,n.hp=Math.max(1,n.maxHp*i),n.shieldMax=(n.stats.shields??n.maxHp*.42)*(n.shieldDoctrine==="ablative"?1.4:1),n.shieldHp=n.shieldMax*r,this.updateShieldVisual(n)}}applyFactionTables(e){const t=this.normalizeFactionTables(e);return JSON.stringify(t)===JSON.stringify(this.factionTables)?!1:(this.factionTables=t,this.refreshFactionUnits(),!0)}updateFactionTable(e,t,n={}){const i=this.factionTableSpec(e,t);if(!i)return!1;for(const r of["hp","shields","speed","range","damage","fireRate"])n[r]!==void 0&&Number.isFinite(+n[r])&&(i.stats[r]=Math.max(r==="speed"||r==="range"||r==="damage"?0:.1,Math.min(r==="hp"||r==="shields"?9999:r==="speed"?300:r==="range"?1e3:r==="damage"?500:20,+n[r])));for(const r of["credits","alloy"])n[r]!==void 0&&Number.isFinite(+n[r])&&(i[r]=Math.max(0,Math.min(1e5,Math.round(+n[r]))));return this.refreshFactionUnits(e,t),this.onLog(`Stat table updated · ${J.factions[e].label} ${Ur(e,t).label}`),!0}factionDamageFactor(e,t){if(!e||!t)return 1;const n=e.faction||this.teamFactions[e.team],i=t.faction||this.teamFactions[t.team],r=J.factions[n],o=J.factions[i];return(r==null?void 0:r.strongAgainst)===i?1+(r.counterBonus||.12):(o==null?void 0:o.strongAgainst)===n?1-(o.counterBonus||.12)*.5:1}rebuildUnitModel(e){const t=e.obj.position.clone(),n=e.obj.rotation.clone(),i=e.obj.visible;this.scene.remove(e.obj);const r=e.type==="sensor"?Sl(e.team,e.faction):Or(e.type,e.team,e.faction);r.position.copy(t),r.rotation.copy(n),r.userData.cloaked=!!e.cloaked,r.userData.cloakMesh&&(r.userData.cloakMesh.visible=!!e.cloaked),r.visible=i,this.scene.add(r),e.obj=r,this.updateShieldVisual(e)}setFaction(e,t,n=!0){if(e!==0&&e!==1||!J.factions[t])return!1;if(this.teamFactions[e]===t)return!0;this.teamFactions[e]=t;for(const i of this.units.filter(r=>r.team===e&&!r.dead)){const r=i.hp/Math.max(1,i.maxHp),o=i.shieldHp/Math.max(1,i.shieldMax);i.faction=t,i.stats=this.applyFactionTech(this.applyResearch({...this.shipSpec(i.type,t)},e),t),i.maxHp=i.stats.hp,i.hp=Math.max(1,i.maxHp*r);const a=i.shieldDoctrine||"standard";i.shieldMax=(i.stats.shields??i.maxHp*.42)*(a==="ablative"?1.4:1),i.shieldHp=i.shieldMax*o,this.rebuildUnitModel(i)}for(const i of this.bases.filter(r=>r.team===e&&!r.dead)){const r=i.obj.position.clone(),o=i.obj.rotation.clone();this.scene.remove(i.obj),i.obj=i.type==="starbase"?yl(e,t):bl(e,t),i.obj.position.copy(r),i.obj.rotation.copy(o),this.scene.add(i.obj),this.updateShieldVisual(i)}return n&&this.onLog(`Faction selected: ${J.factions[t].label}`),!0}spawn(e,t,n,i=null){const r=i||this.teamFactions[t]||(t?"romulan":"federation"),o=J.factions[r]?r:t?"romulan":"federation",a=this.shipSpec(e,o),c=e==="sensor"?Sl(t,o):Or(e,t,o);c.position.copy(n),c.rotation.y=t?Math.PI:0,this.scene.add(c);const l=this.applyFactionTech(this.applyResearch({...a},t),o),h={id:this.next++,type:e,team:t,faction:o,obj:c,hp:l.hp,maxHp:l.hp,order:null,orderQueue:[],target:null,cool:Math.random()*.4,dead:!1,stats:l,cargo:0,cargoCredits:0,cargoAlloy:0,miningTarget:null,returning:!1,weaponMode:l.defaultWeapon||"phaser",mineCooldownUntil:0,shieldDoctrine:t===0?this.shieldDoctrine:"standard",cloaked:!1,cloakEnergy:100,cloakMax:100,cloakCooldownUntil:0,boardingCooldownUntil:0,sensorRange:l.sensorRange||0,shieldMax:(l.shields??l.hp*.42)*(this.shieldDoctrine==="ablative"?1.4:1),shieldHp:(l.shields??l.hp*.42)*(this.shieldDoctrine==="ablative"?1.4:1),shieldHitAt:-99,lastShieldWeapon:null,adaptiveStacks:0};return this.units.push(h),this.updateShieldVisual(h),h}createFogGrid(){const e=J.worldSize,t=100,n=new mt({color:132625,transparent:!0,opacity:.94,depthWrite:!1});for(let i=-e/2;i<e/2;i+=t)for(let r=-e/2;r<e/2;r+=t){const o=new Ce(new ls(t-1,t-1),n);o.rotation.x=-Math.PI/2,o.position.set(i+t/2,-8,r+t/2),o.renderOrder=2,this.scene.add(o),this.fogCells.push({x:i+t/2,z:r+t/2,mesh:o,key:`${i/t+e/(2*t)}:${r/t+e/(2*t)}`})}}canCloak(e){return!!e&&!e.dead&&(["scout","frigate","cruiser"].includes(e.type)||e.faction==="romulan"&&["destroyer","ewar"].includes(e.type))}toggleCloak(e){const t=this.units.filter(i=>e.includes(i.id)&&this.canCloak(i));if(!t.length)return!1;const n=!t.every(i=>i.cloaked);for(const i of t){if(n){if(this.time<i.cloakCooldownUntil||i.cloakEnergy<20)continue;i.cloaked=!0,i.target=null,i.shieldHitAt=this.time,i.obj.userData.cloaked=!0,i.obj.userData.cloakMesh&&(i.obj.userData.cloakMesh.visible=!0)}else i.cloaked=!1,i.cloakCooldownUntil=this.time+8,i.obj.userData.cloaked=!1,i.obj.userData.cloakMesh&&(i.obj.userData.cloakMesh.visible=!1);this.updateShieldVisual(i)}return t.some(i=>i.cloaked===n)}setMission(e){this.mission=Br(e);for(const t of this.mission.objectives.filter(n=>n.type==="escort")){const n=this.units.find(i=>i.id===t.unitId&&i.team===0&&!i.dead);n&&(n.order=new T(t.destination[0],0,t.destination[1]),n.orderQueue=[],n.target=null)}return this.onLog(`Mission loaded: ${this.mission.name}`),this.mission}updateMissionEvents(){for(const e of this.mission.reinforcements)if(!(e.done||this.mission.elapsed<e.at)){e.done=!0;for(let t=0;t<e.count;t++){const n=(t-(e.count-1)/2)*18,i=new T(e.position[0]+n,0,e.position[1]),r=this.spawn(e.type,e.team,i);this.onLog(`Reinforcements arrived: ${r.stats.label||J.ships[e.type].label} · ${e.team===0?"Blue":"Red"}`)}}}setFog(e){if(this.fog=!!e,!this.fog)for(const t of this.fogCells)t.mesh.visible=!1}sensorSources(e=0){const t=[];for(const n of this.units.filter(i=>!i.dead&&i.team===e&&!i.cloaked)){let i=n.sensorRange||300,r=n.type==="scout"&&J.ships.scout.cloakSense||0,o=n.type;n.type==="sensor"?(i=620+180*this.research.sensors,r=this.research.sensors?450+170*(this.research.sensors-1):0):n.type==="science"?(i=700,r=800):n.type==="scout"?(i=640,r=J.ships.scout.cloakSense||400):n.type==="miner"&&(i=210),this.units.some(a=>!a.dead&&a.team!==e&&a.type==="ewar"&&a.obj.position.distanceTo(n.obj.position)<=(a.stats.jamRange||245))&&(i*=.65,r*=.65),t.push({obj:n.obj,range:i,cloakRange:r,kind:o})}for(const n of this.bases.filter(i=>!i.dead&&i.team===e&&i.type==="starbase"))t.push({obj:n.obj,range:420,cloakRange:300,kind:"starbase"});return t}updateSensors(e){if(this.sensorTick-=e,this.sensorTick>0)return;this.sensorTick=.22;for(const i of[0,1]){const r=this.sensorSources(i),o=r.filter(a=>a.cloakRange>0&&(a.kind==="science"||a.kind==="sensor"&&this.research.sensors>0));for(const a of this.units.filter(c=>!c.dead&&c.team!==i&&c.cloaked)){let c=!1;for(const l of o)if(l.obj.position.distanceTo(a.obj.position)<=l.cloakRange){this.contacts.set(i+":"+a.id,this.time+1),c=!0;break}if(!c)for(const l of r.filter(h=>h.kind==="scout"||h.kind==="starbase")){const h=l.obj.position.distanceTo(a.obj.position);if(h>l.cloakRange||l.cloakRange<=0)continue;const d=1-h/l.cloakRange,u=1-Math.exp(-(.02+1.8*Math.pow(d,2.4))*.22);if(Math.random()<u){this.contacts.set(i+":"+a.id,this.time+2.6);break}}}}const t=this.sensorSources(0),n=(i,r)=>{const o=this.terrainSensorScale({x:i,z:r});return t.some(a=>Math.hypot(a.obj.position.x-i,a.obj.position.z-r)<=a.range*o)};for(const i of this.fogCells){const r=n(i.x,i.z);this.fog&&r&&this.discoveredCells.add(i.key),i.mesh.visible=this.fog&&!this.discoveredCells.has(i.key)}for(const i of this.hazards){const r=Math.floor((i.obj.position.x+J.worldSize/2)/100)+":"+Math.floor((i.obj.position.z+J.worldSize/2)/100);i.obj.visible=!this.fog||this.discoveredCells.has(r)}for(const i of this.units){if(i.team===0){i.obj.visible=!0;continue}const r=n(i.obj.position.x,i.obj.position.z);i.obj.visible=i.cloaked?(this.contacts.get("0:"+i.id)||0)>this.time:this.fog?r:!0}for(const i of this.bases)i.team!==0&&(i.obj.visible=this.fog?n(i.obj.position.x,i.obj.position.z):!0);for(const i of this.resources){const r=i.obj.position.x,o=i.obj.position.z,a=Math.floor((r+J.worldSize/2)/100)+":"+Math.floor((o+J.worldSize/2)/100);i.obj.visible=i.ore>0&&(!this.fog||this.discoveredCells.has(a))}}updateCloak(e){var t,n,i,r;for(const o of this.units){if(o.team===1&&this.hostileAI&&this.canCloak(o)){const a=this.units.filter(h=>!h.dead&&h.team===0&&h.type!=="miner"),c=Ir(this,o,a),l=Al(this,o,c);l==="cloak"&&!o.cloaked&&(o.cloaked=!0,o.order=(c==null?void 0:c.obj.position.clone())||null,o.obj.userData.cloaked=!0,o.obj.userData.cloakMesh&&(o.obj.userData.cloakMesh.visible=!0)),l==="decloak"&&o.cloaked&&(o.cloaked=!1,o.order=null,o.obj.userData.cloaked=!1,o.obj.userData.cloakMesh&&(o.obj.userData.cloakMesh.visible=!1),this.updateShieldVisual(o))}this.canCloak(o)&&(o.cloaked?(o.cloakEnergy=Math.max(0,o.cloakEnergy-7*e*(((n=(t=J.factions[o.faction])==null?void 0:t.abilities)==null?void 0:n.cloakDrain)||1)*(1-(this.factionTechFactor(o.faction,"cloakEfficiency")-1))),o.cloakEnergy<=0&&(o.cloaked=!1,o.cloakCooldownUntil=this.time+8,o.obj.userData.cloaked=!1,o.obj.userData.cloakMesh&&(o.obj.userData.cloakMesh.visible=!1),this.onLog(`${J.ships[o.type].label} decloaked: energy exhausted`),this.updateShieldVisual(o))):o.cloakEnergy=Math.min(o.cloakMax,o.cloakEnergy+9*e*(((r=(i=J.factions[o.faction])==null?void 0:i.abilities)==null?void 0:r.cloakRecovery)||1)*this.factionTechFactor(o.faction,"cloakEfficiency")))}}buildDefense(e,t,n=!1,i=null){const r=J.defenses.turret;if(!n&&(this.credits<r.credits||this.alloy<r.alloy))return null;n||(this.credits-=r.credits,this.alloy-=r.alloy);const o=bl(e,this.teamFactions[e]);o.position.copy(t),this.scene.add(o),i&&(this.next=Math.max(this.next,i+1));const a={id:i||this.next++,type:"defense",team:e,obj:o,hp:r.hp,maxHp:r.hp,range:r.range,damage:r.damage,fireRate:r.fireRate,cool:.3,creditsPerSecond:0,dead:!1,target:null,weaponMode:"phaser",shieldDoctrine:"standard",shieldMax:r.shield,shieldHp:r.shield,shieldHitAt:-99,sensorRange:0};return this.bases.push(a),this.updateShieldVisual(a),a}addHazard(e,t,n=!0,i=null,r={}){if(!J.hazards[e])return null;const o=mg(e),a=r.radius||J.hazards[e].radius;o.position.copy(t),o.scale.set(a,1,a),this.scene.add(o);const c={id:i||`hazard-${this.nextHazard++}`,type:e,obj:o,radius:a,team:r.team??null,cooldowns:new Map(r.cooldowns||[])};return this.hazards.push(c),c}deployMinefield(e){const t=this.units.find(r=>e.includes(r.id)&&!r.dead&&r.team===0&&r.type==="ewar");if(!t||this.time<(t.mineCooldownUntil||0)||this.credits<140||this.alloy<80)return!1;this.credits-=140,this.alloy-=80,t.mineCooldownUntil=this.time+24;const n=new T(-Math.sin(t.obj.rotation.y),0,-Math.cos(t.obj.rotation.y)).multiplyScalar(J.hazards.minefield.radius+34),i=t.obj.position.clone().add(n);return i.x=Ai.clamp(i.x,-1800/2+30,J.worldSize/2-30),i.z=Ai.clamp(i.z,-1800/2+30,J.worldSize/2-30),this.addHazard("minefield",i,!0,null,{team:t.team}),this.onLog("Electronic warfare ship deployed a minefield"),!0}inHazard(e,t){return this.hazards.some(n=>(!t||n.type===t)&&Math.hypot(e.x-n.obj.position.x,e.z-n.obj.position.z)<n.radius)}celestialProximity(e){let t=null;for(const n of this.scene.userData.celestialBodies||[]){const i=n.object.getWorldPosition(new T),r=Math.hypot(e.x-i.x,e.z-i.z);r<n.gravityRadius&&(!t||r<t.distance)&&(t={...n,center:i,distance:r})}return t}terrainSensorScale(e){let t=1;this.inHazard(e,"nebula")&&(t*=.46),this.inHazard(e,"asteroidField")&&(t*=.68);const n=this.celestialProximity(e);return n&&(t*=n.name.includes("Moon")?.78:.72),t}terrainCover(e,t){const n=e.obj.position;if(this.inHazard(n,"asteroidField"))return t==="torpedo"?.82:.68;const i=this.celestialProximity(n);if(i)return i.name.includes("Moon")?.82:.76;let r=1/0;for(const o of this.resources){const a=Math.hypot(n.x-o.obj.position.x,n.z-o.obj.position.z);r=Math.min(r,a)}return r<34?t==="torpedo"?.9:.78:1}steerAroundTerrain(e,t,n,i){var l;const r=e.obj.position,o=Math.min(i,Math.max(50,(((l=e.stats)==null?void 0:l.speed)||60)*.8));let a=0;const c=[];for(const h of this.resources)c.push({x:h.obj.position.x,z:h.obj.position.z,r:19*(h.obj.scale.x||1)});for(const h of this.scene.userData.celestialBodies||[]){const d=h.object.getWorldPosition(new T);c.push({x:d.x,z:d.z,r:h.radius+22})}for(let h=0;h<c.length;h++){const d=c[h],u=d.x-r.x,p=d.z-r.z,g=u*n.x+p*n.z;if(g<=0||g>=o+d.r)continue;const _=Math.abs(u*n.z-p*n.x);if(_<d.r+12){const m=u*n.z-p*n.x>=0?-1:1;a+=m*Math.min(.75,(d.r+12-_)/(d.r+12)*.75)}}return a&&n.applyAxisAngle(new T(0,1,0),Ai.clamp(a,-1,1)).normalize(),n}updateHazards(e){for(const t of this.hazards){if(t.obj.rotation.y+=e*(t.type==="ionStorm"?.16:.025),t.type==="nebula"||t.type==="asteroidField")continue;const n=J.hazards[t.type].pulse;for(const i of[...this.units.filter(r=>!r.dead),...this.bases.filter(r=>!r.dead)]){if(t.team!==null&&t.team===i.team||Math.hypot(i.obj.position.x-t.obj.position.x,i.obj.position.z-t.obj.position.z)>t.radius)continue;const r=t.cooldowns.get(i.id)||0;this.time<r||(t.cooldowns.set(i.id,this.time+n),this.applyDamage(i,J.hazards[t.type].damage,t.type==="ionStorm"?"ion":"phaser",null),i.hp<=0&&this.destroy(i))}}}syncHazards(e){const t=new Set(e.map(n=>n.id));for(let n=this.hazards.length-1;n>=0;n--)t.has(this.hazards[n].id)||(this.scene.remove(this.hazards[n].obj),this.hazards.splice(n,1));for(const n of e){let i=this.hazards.find(r=>r.id===n.id);i||(i=this.addHazard(n.type,new T(...n.pos),!0,n.id,{cooldowns:n.cooldowns,team:n.team})),i&&(i.obj.position.fromArray(n.pos),i.radius=n.radius||J.hazards[i.type].radius,i.team=n.team??null,i.obj.scale.set(i.radius,1,i.radius),i.cooldowns=new Map(n.cooldowns||[]))}}createStrategicMap(){for(let e=0;e<18;e++){const t=e*2.399,n=180+e*137%630,i=Math.cos(t)*n,r=Math.sin(t)*n,o=Tl(e+1,.72+e%5*.13);o.position.set(i,-2,r),o.userData.resourceIndex=e,this.scene.add(o),this.resources.push({obj:o,ore:120,capacity:120,alloyRemaining:120,creditsRemaining:0,id:e,kind:"asteroid"})}for(const[e,t]of[[0,-430],[1,430]])this.buildBase(e,new T(t,0,0),!0);this.addHazard("nebula",new T(-70,0,285)),this.addHazard("asteroidField",new T(-330,0,-260)),this.addHazard("ionStorm",new T(130,0,-295)),this.addHazard("minefield",new T(55,0,65)),this.createFogGrid()}buildBase(e,t,n=!1,i=null){if(!n){if(this.credits<650||this.alloy<420)return null;this.credits-=650,this.alloy-=420}const r=yl(e,this.teamFactions[e]);r.position.copy(t),this.scene.add(r),i&&(this.next=Math.max(this.next,i+1));const o={id:i||this.next++,type:"starbase",team:e,obj:r,hp:6500,maxHp:6500,range:620,damage:88,fireRate:1.15,cool:Math.random(),creditsPerSecond:1.25,dead:!1,target:null,weaponMode:"phaser",shieldDoctrine:"standard",shieldMax:1800,shieldHp:1800,shieldHitAt:-99,lastShieldWeapon:null,adaptiveStacks:0,sensorRange:420};return this.bases.push(o),this.updateShieldVisual(o),o}canResearchWeapon(e,t=null){return e==="phaser"||e==="torpedo"&&(this.research.weapons>=1||t==="destroyer")||e==="ion"&&this.research.weapons>=2}setUnitShieldDoctrine(e,t){const n={standard:0,reflective:1,adaptive:2,ablative:3};if(n[t]===void 0||this.research.shields<n[t])return!1;const i=this.units.filter(r=>e.includes(r.id)&&r.team===0&&!r.dead);for(const r of i){const o=r.shieldMax?r.shieldHp/r.shieldMax:1;r.shieldDoctrine=t,r.shieldMax=(r.stats.shields??r.maxHp*.42)*(t==="ablative"?1.4:1),r.shieldHp=r.shieldMax*o,r.adaptiveStacks=0,this.updateShieldVisual(r)}return i.length>0}selectShieldDoctrine(e){const t={standard:0,reflective:1,adaptive:2,ablative:3};if(t[e]===void 0||this.research.shields<t[e])return!1;this.shieldDoctrine=e;for(const n of this.units.filter(i=>i.team===0&&!i.dead)){const i=n.shieldMax?n.shieldHp/n.shieldMax:1;n.shieldDoctrine=e,n.shieldMax=(n.stats.shields??n.maxHp*.42)*(e==="ablative"?1.4:1),n.shieldHp=n.shieldMax*i,n.adaptiveStacks=0,this.updateShieldVisual(n)}return this.onLog(`Fleet shield doctrine set to ${J.shieldDoctrines[e].label}`),!0}updateShieldVisual(e){var o,a;const t=(a=(o=e.obj)==null?void 0:o.userData)==null?void 0:a.shieldMesh;if(!t)return;const n=e.shieldDoctrine||"standard",i={standard:5824511,reflective:14916863,adaptive:7405480,ablative:16761711};t.material.color.setHex(i[n]||i.standard),t.material.emissive.setHex(i[n]||i.standard),t.visible=e.shieldHp>0&&!e.cloaked;const r=Math.max(0,Math.min(1,((e.shieldPulseUntil||0)-this.time)/.42));t.material.opacity=t.visible?.07+.17*(e.shieldHp/Math.max(1,e.shieldMax))+.12*r:0,t.material.emissiveIntensity=.5+1.8*r,t.scale.setScalar(1+.065*r)}applyDamage(e,t,n="phaser",i=null){if(i&&(t*=this.terrainCover(e,n)),this.time<(e.ionizedUntil||0)&&n!=="ion"&&(t*=1.12),n==="ion"){const g=t*J.weapons.ion.shieldMultiplier;(e.shieldHp||0)>0?(e.shieldHp=Math.max(0,e.shieldHp-g),e.hp-=t*.16):e.hp-=t*.72,e.ionizedUntil=this.time+J.weapons.ion.ionDuration,e.shieldHitAt=this.time,e.shieldPulseUntil=this.time+.42,this.updateShieldVisual(e);return}const r=e.shieldDoctrine||"standard",o=Math.max(0,e.shieldHp||0);let a=1,c=0;o>0&&(r==="reflective"?n==="phaser"?(a=.72,c=Math.min(t,o)*.2):a=1.35:r==="adaptive"?n==="torpedo"?(e.adaptiveStacks=0,e.lastShieldWeapon="torpedo",a=1.25):(e.lastShieldWeapon==="phaser"?e.adaptiveStacks=Math.min(3,(e.adaptiveStacks||0)+1):e.adaptiveStacks=0,e.lastShieldWeapon="phaser",a=1-.15*(e.adaptiveStacks||0)):r==="ablative"&&(a=n==="torpedo"?.62:1.2));const l=Math.min(o,t),h=l*a,d=Math.min(o,h),u=Math.max(0,h-o),p=Math.max(0,t-o);e.shieldHp=Math.max(0,o-d),e.hp-=p+u,e.shieldHitAt=this.time,e.shieldPulseUntil=this.time+.42,this.updateShieldVisual(e),c&&i&&!i.dead&&(i.hp-=c,i.shieldHitAt=this.time,i.hp<=0?this.destroy(i):this.updateShieldVisual(i))}destroy(e){if(e.dead)return;const t=e.obj.position.clone(),n=e.team?16738381:6021119;if(e.hp=0,e.dead=!0,this.scene.remove(e.obj),this.fighterWings.has(e.id)){for(const i of this.fighterWings.get(e.id))this.scene.remove(i.obj);this.fighterWings.delete(e.id)}e.type!=="fighter"&&this.createWreck(e),this.explode(t,n,e.type==="starbase"?5.2:e.type==="fighter"?.7:2.1,.9),e.type==="starbase"?this.onLog("Starbase destroyed"):this.onLog("Vessel destroyed: "+e.type)}researchUpgrade(e){const t=this.research[e];if(t===void 0||t>=3)return!1;const n=250+t*200,i=160+t*130;if(this.credits<n||this.alloy<i)return!1;this.credits-=n,this.alloy-=i,this.research[e]++;for(const r of this.units.filter(o=>o.team===0&&!o.dead)){const o=r.maxHp,a=r.shieldMax;if(r.stats=this.applyFactionTech(this.applyResearch({...this.shipSpec(r.type,r.faction)},r.team),r.faction),r.maxHp=r.stats.hp,e==="shields"){const c=r.maxHp-o;r.hp+=c,r.shieldMax=(r.stats.shields??r.maxHp*.42)*(r.shieldDoctrine==="ablative"?1.4:1),r.shieldHp+=r.shieldMax-a,this.updateShieldVisual(r)}}return this.onLog(`${e[0].toUpperCase()+e.slice(1)} research upgraded to level ${this.research[e]}`),!0}buy(e){const t=this.factionTableSpec(this.teamFactions[0],e),n=Ur(this.teamFactions[0],e),i=t&&{...this.shipSpec(e,this.teamFactions[0]),credits:t.credits,alloy:t.alloy,label:n==null?void 0:n.label};if(!i||!t.buildable||this.credits<i.credits||this.alloy<i.alloy)return null;this.credits-=i.credits,this.alloy-=i.alloy;const r=this.bases.find(c=>c.team===0&&!c.dead&&c.type==="starbase")||this.units.find(c=>c.team===0&&c.type==="carrier"),o=r?r.obj.position.clone():new T(-100,0,0);o.x+=(Math.random()-.5)*55,o.z+=(Math.random()-.5)*55;const a=this.spawn(e,0,o);return this.onLog("Commissioned "+i.label),a}getUnit(e){return this.units.find(t=>t.id===e&&!t.dead)}getTarget(e){return this.getUnit(e)||this.bases.find(t=>t.id===e&&!t.dead)}setFormation(e){return["wedge","line","column","diamond"].includes(e)?(this.formation=e,!0):!1}setStance(e){return["escort","hold","focus"].includes(e)?(this.stance=e,this.focusTarget=null,!0):!1}formationTargets(e,t){const n=e.reduce((h,d)=>h.add(d.obj.position),new T).multiplyScalar(1/e.length),i=t.clone().sub(n);i.y=0;const r=i.lengthSq()>.01?Math.atan2(i.x,i.z):0,o=32,a=e.map((h,d)=>{if(this.formation==="line")return new T((d-(e.length-1)/2)*o,0,0);if(this.formation==="column")return new T(0,0,-d*o);if(this.formation==="diamond"){if(d===0)return new T(0,0,0);const g=Math.ceil(d/4),_=(d-1)%4,m=g*o;return[new T(-m,0,0),new T(m,0,0),new T(0,0,-m),new T(0,0,m)][_]}if(d===0)return new T(0,0,0);const u=Math.ceil(d/2),p=(d%2?1:-1)*u*o*.8;return new T(p,0,-u*o)}),c=Math.cos(r),l=Math.sin(r);return a.map(h=>new T(t.x+h.x*c+h.z*l,0,t.z-h.x*l+h.z*c))}setMove(e,t){const n=this.units.filter(r=>e.includes(r.id)&&r.team===0&&!r.dead);if(!n.length)return;const i=this.formationTargets(n,t);n.forEach((r,o)=>{r.target=null,r.miningTarget=null,r.returning=!1,r.order=i[o],r.orderQueue=[]})}queueMove(e,t){const n=this.units.filter(r=>e.includes(r.id)&&r.team===0&&!r.dead);if(!n.length)return;const i=this.formationTargets(n,t);n.forEach((r,o)=>{r.target=null,r.miningTarget=null,r.returning=!1,r.order?r.orderQueue.push(i[o]):r.order=i[o]})}setAttack(e,t){for(const n of this.units.filter(i=>e.includes(i.id)&&i.team===0))n.miningTarget=null,n.returning=!1,n.order=null,n.orderQueue=[],n.target=t}orderMine(e,t){const n=this.resources[t];if(!n||n.ore<=0)return!1;let i=0;for(const r of this.units.filter(o=>e.includes(o.id)&&o.team===0&&o.type==="miner"))r.target=null,r.order=null,r.miningTarget=t,r.returning=!1,i++;return i>0}addTradeRoute(e,t,n=!1){const i=this.bases.find(h=>h.id===e&&!h.dead),r=this.bases.find(h=>h.id===t&&!h.dead);if(!i||!r||i.type!=="starbase"||r.type!=="starbase"||i===r||i.team!==0||r.team!==0||this.tradeRoutes.some(h=>h.from===e&&h.to===t))return!1;if(!n){if(this.credits<180||this.alloy<90)return!1;this.credits-=180,this.alloy-=90}const o=[i.obj.position.clone().add(new T(0,1,0)),r.obj.position.clone().add(new T(0,1,0))],a=new Mt().setFromPoints(o),c=new ic(a,new od({color:5363420,dashSize:18,gapSize:10,transparent:!0,opacity:.55}));c.computeLineDistances(),this.scene.add(c);const l=new Ce(new un(4,0),new mt({color:8781808}));return this.scene.add(l),this.tradeRoutes.push({from:e,to:t,line:c,pod:l,progress:0,seconds:0}),this.onLog("Trade route established between starbases"),!0}removeTradeRoute(e){const t=this.tradeRoutes[e];return t?(this.scene.remove(t.line,t.pod),t.line.geometry.dispose(),t.line.material.dispose(),t.pod.geometry.dispose(),t.pod.material.dispose(),this.tradeRoutes.splice(e,1),!0):!1}createWreck(e){const t=e.obj.position.clone(),n=new wt,i=new fn({color:7293757,metalness:.7,roughness:.55}),r=new mt({color:16754015});for(let c=0;c<3;c++){const l=new Ce(new Ze(6+c*2,3,4),i);l.position.set((c-1)*5,c%2*2,(c-1)*3),l.rotation.set(c*.4,c*.7,.3),n.add(l)}const o=new Ce(new un(3,0),r);o.position.y=7,n.add(o),n.position.copy(t),n.userData.resourceIndex=this.resources.length,this.scene.add(n);const a=e.type==="starbase"?{ore:60,alloy:150,credits:220}:{ore:18,alloy:45,credits:75};this.resources.push({obj:n,id:this.resources.length,kind:"wreck",ore:a.ore,capacity:a.ore,alloyRemaining:a.alloy,creditsRemaining:a.credits})}update(e){var t,n,i,r,o,a,c;if(!this.mission.result){this.time+=e,this.updateCloak(e),this.updateSensors(e),this.updateHazards(e);for(const l of[...this.units.filter(h=>!h.dead),...this.bases.filter(h=>!h.dead)]){const h=l.shieldDoctrine||"standard",d=h==="ablative"?6:4,u=h==="ablative"?.025:.045;l.shieldHp<l.shieldMax&&this.time-(l.shieldHitAt??-99)>d&&this.time>(l.ionizedUntil||0)?(l.shieldHp=Math.min(l.shieldMax,l.shieldHp+l.shieldMax*u*e*(((n=(t=J.factions[l.faction||this.teamFactions[l.team]])==null?void 0:t.abilities)==null?void 0:n.shieldRegen)||1)*this.factionTechFactor(l.faction||this.teamFactions[l.team],"shieldRegen")),this.updateShieldVisual(l)):(l.shieldPulseUntil||0)>this.time&&this.updateShieldVisual(l)}for(const l of this.bases)if(!l.dead){l.type==="starbase"&&l.team===0&&(this.credits+=l.creditsPerSecond*e),l.cool-=e*(this.time>(l.ionizedUntil||0)?1:.5);let h=this.getTarget(l.target);(!h||h.team===l.team)&&(h=this.units.filter(u=>!u.dead&&u.team!==l.team&&u.type!=="miner"&&(!u.cloaked||(this.contacts.get(l.team+":"+u.id)||0)>this.time)).sort((u,p)=>u.obj.position.distanceTo(l.obj.position)-p.obj.position.distanceTo(l.obj.position))[0]||null,l.target=(h==null?void 0:h.id)||null),h&&l.obj.position.distanceTo(h.obj.position)<=l.range&&l.cool<=0&&(this.fireBase(l,h),l.cool=l.fireRate)}for(const l of this.tradeRoutes){const h=this.bases.find(u=>u.id===l.from&&!u.dead),d=this.bases.find(u=>u.id===l.to&&!u.dead);!h||!d||(l.progress=(l.progress+e/22)%1,l.pod.position.copy(h.obj.position).lerp(d.obj.position,l.progress),l.pod.position.y=9+Math.sin(this.time*2)*2,l.seconds+=e,l.seconds>=44&&(l.seconds-=44,this.credits+=90,this.alloy+=18,this.onLog("Trade convoy arrived: +90 credits, +18 alloy")))}for(const l of this.units){if(l.dead)continue;if(l.cool-=e*(this.time>(l.ionizedUntil||0)?1:.48),l.type==="miner"){this.updateMiner(l,e);continue}if(l.type==="sensor")continue;if(l.type==="repair"){this.updateRepairShip(l,e);continue}if(l.type==="heavycarrier"&&this.updateFighterWing(l,e),l.type==="science"){l.order&&(l.obj.position.distanceTo(l.order)<5?l.order=((i=l.orderQueue)==null?void 0:i.shift())||null:this.moveToward(l,l.order,e));continue}if(l.cloaked)if(l.team===1&&this.hostileAI){const d=this.units.filter(p=>!p.dead&&p.team===0&&p.type!=="miner"),u=Ir(this,l,d);if(u&&Al(this,l,u)==="decloak")l.cloaked=!1,l.order=null,l.obj.userData.cloaked=!1,l.obj.userData.cloakMesh&&(l.obj.userData.cloakMesh.visible=!1),this.updateShieldVisual(l);else{u?this.moveToward(l,u.obj.position,e):l.order&&this.moveToward(l,l.order,e);continue}}else{l.order&&(l.obj.position.distanceTo(l.order)<5?l.order=((r=l.orderQueue)==null?void 0:r.shift())||null:this.moveToward(l,l.order,e));continue}let h=this.getTarget(l.target);if(h&&(h.team===l.team||h.cloaked&&(this.contacts.get("1:"+h.id)||0)<=this.time)&&(h=null),!h&&l.team===0&&l.type!=="miner"&&this.stance==="focus"){let d=this.getTarget(this.focusTarget);(!d||d.team===0)&&(d=[...this.units.filter(p=>!p.dead&&p.team===1&&(!p.cloaked||(this.contacts.get("0:"+p.id)||0)>this.time)),...this.bases.filter(p=>!p.dead&&p.team===1)].sort((p,g)=>p.obj.position.distanceTo(l.obj.position)-g.obj.position.distanceTo(l.obj.position))[0]||null,this.focusTarget=(d==null?void 0:d.id)||null),d&&(h=d)}if(!h&&l.team===0&&l.type!=="miner"&&this.stance==="escort"&&(h=this.units.filter(u=>!u.dead&&u.team===1&&u.target&&this.units.some(p=>!p.dead&&p.team===0&&p.id===u.target)).sort((u,p)=>u.obj.position.distanceTo(l.obj.position)-p.obj.position.distanceTo(l.obj.position))[0]||null),h&&l.team===0&&this.stance==="hold"&&l.obj.position.distanceTo(h.obj.position)>l.stats.range*J.weapons[l.weaponMode||"phaser"].range&&(h=null),!h&&l.team===1&&this.hostileAI){const d=[...this.units.filter(u=>!u.dead&&u.team===0&&u.type!=="miner"&&(!u.cloaked||(this.contacts.get("1:"+u.id)||0)>this.time)),...this.bases.filter(u=>!u.dead&&u.team===0)];h=Ir(this,l,d),h&&(l.target=h.id)}if(h){if(l.type==="boarding"&&this.tryBoard(l,h)){l.target=null;continue}const d=l.obj.position.distanceTo(h.obj.position),u=l.stats.range*J.weapons[l.weaponMode||"phaser"].range;d>u*.78?!(l.team===0&&this.stance==="hold")&&!(l.team===0&&this.stance==="escort"&&!l.target)&&this.moveToward(l,h.obj.position,e):l.cool<=0&&(this.fire(l,h),l.cool=l.stats.fireRate*J.weapons[l.weaponMode||"phaser"].cooldown*(l.hp/l.maxHp<.35&&((a=(o=J.factions[l.faction])==null?void 0:o.abilities)==null?void 0:a.lowHullCooldown)||1))}else l.order&&(l.obj.position.distanceTo(l.order)<5?l.order=((c=l.orderQueue)==null?void 0:c.shift())||null:this.moveToward(l,l.order,e))}for(const l of this.shots){l.life-=e;const h=l.to.clone().sub(l.mesh.position),d=h.length(),u=l.speed*e;d<=u||d<3?(l.target.dead||(this.applyDamage(l.target,l.damage,l.weaponType,l.attacker),l.target.hp<=0&&this.destroy(l.target)),l.life=0,this.explode(l.mesh.position,l.color)):(l.mesh.position.add(h.normalize().multiplyScalar(u)),l.mesh.lookAt(l.to))}this.shots=this.shots.filter(l=>l.life<=0?(this.scene.remove(l.mesh),!1):!0),yg(this.mission,{units:this.units,bases:this.bases,credits:this.credits,dt:e}),this.mission.result||this.updateMissionEvents(),this.mission.result&&this.onLog(this.mission.result==="victory"?"MISSION VICTORY · "+this.mission.name:"MISSION DEFEAT · "+this.mission.name)}}updateRepairShip(e,t){var o,a,c,l,h;const n=e.stats.repairRange||155,r=this.units.filter(d=>!d.dead&&d.team===e.team&&d!==e&&d.type!=="fighter"&&(d.hp<d.maxHp||d.shieldHp<d.shieldMax)).sort((d,u)=>d.obj.position.distanceTo(e.obj.position)-u.obj.position.distanceTo(e.obj.position))[0];r&&e.obj.position.distanceTo(r.obj.position)<=n?(r.hp=Math.min(r.maxHp,r.hp+(e.stats.repairRate||20)*(((a=(o=J.factions[e.faction])==null?void 0:o.abilities)==null?void 0:a.repairOutput)||1)*this.factionTechFactor(e.faction,"repairOutput")*t),r.shieldHp=Math.min(r.shieldMax,r.shieldHp+(e.stats.shieldRepairRate||28)*(((l=(c=J.factions[e.faction])==null?void 0:c.abilities)==null?void 0:l.repairOutput)||1)*this.factionTechFactor(e.faction,"repairOutput")*t),this.updateShieldVisual(r),e.obj.rotation.y=Math.atan2(r.obj.position.x-e.obj.position.x,r.obj.position.z-e.obj.position.z)):e.order&&(e.obj.position.distanceTo(e.order)<5?e.order=((h=e.orderQueue)==null?void 0:h.shift())||null:this.moveToward(e,e.order,t))}isJammed(e){return this.units.some(t=>!t.dead&&t.team!==e.team&&t.type==="ewar"&&t.obj.position.distanceTo(e.obj.position)<=(t.stats.jamRange||245))}jamFactor(e){const t=this.units.filter(r=>!r.dead&&r.team!==e.team&&r.type==="ewar"&&r.obj.position.distanceTo(e.obj.position)<=(r.stats.jamRange||245)).sort((r,o)=>r.obj.position.distanceTo(e.obj.position)-o.obj.position.distanceTo(e.obj.position))[0],n=(t==null?void 0:t.stats.jamFactor)||.68;return this.units.some(r=>!r.dead&&r.team===e.team&&r.type==="science"&&r.obj.position.distanceTo(e.obj.position)<=(r.stats.jamResistanceRange||220))?1-(1-n)*.5:n}tryBoard(e,t){var n,i,r;return e.type!=="boarding"||t.type==="starbase"||t.type==="fighter"||t.dead||this.time<(e.boardingCooldownUntil||0)||e.obj.position.distanceTo(t.obj.position)>(e.stats.boardingRange||82)||t.hp/t.maxHp>(e.stats.boardingThreshold||.28)||(t.shieldHp||0)>0?!1:(e.boardingCooldownUntil=this.time+(e.stats.boardingCooldown||7),Math.random()<Math.min(.9,(e.stats.boardingChance||.28)+(((i=(n=J.factions[e.faction])==null?void 0:n.abilities)==null?void 0:i.boardingBonus)||0)+(this.factionTechFactor(e.faction,"boardingBonus")-1))?(t.team=e.team,t.faction=this.teamFactions[e.team],t.stats=this.applyResearch({...this.shipSpec(t.type,t.faction)},e.team),t.maxHp=t.stats.hp,t.hp=Math.max(1,t.maxHp*.35),t.shieldMax=t.maxHp*.42*(((r=J.factions[t.faction])==null?void 0:r.modifiers.shields)||1)*(t.shieldDoctrine==="ablative"?1.4:1),t.shieldHp=0,this.rebuildUnitModel(t),t.target=null,t.order=null,t.orderQueue=[],t.cloaked=!1,t.obj.userData.team=e.team,t.obj.userData.cloaked=!1,t.obj.userData.cloakMesh&&(t.obj.userData.cloakMesh.visible=!1),this.updateShieldVisual(t),this.onLog(`${J.ships[e.type].label} captured ${J.ships[t.type].label}`),!0):(this.onLog("Boarding raid repelled"),!1))}updateFighterWing(e,t){let n=this.fighterWings.get(e.id);n||(n=[-1,1].map((r,o)=>{const a=Or("fighter",e.team);return this.scene.add(a),{obj:a,side:r,target:null,cool:o*.45,phase:o*Math.PI}}),this.fighterWings.set(e.id,n));const i=this.units.filter(r=>!r.dead&&r.team!==e.team&&r.type!=="fighter"&&(!r.cloaked||(this.contacts.get(e.team+":"+r.id)||0)>this.time));for(const r of n){r.cool-=t;let o=r.target&&!r.target.dead&&r.target.team!==e.team?r.target:null;(!o||e.obj.position.distanceTo(o.obj.position)>(e.stats.fighterRange||350))&&(o=i.sort((d,u)=>d.obj.position.distanceTo(e.obj.position)-u.obj.position.distanceTo(e.obj.position))[0]||null),r.target=o;const a=new T(Math.cos(this.time*1.7+r.phase)*24,5,Math.sin(this.time*1.7+r.phase)*24).add(e.obj.position),c=o?o.obj.position:a,l=c.clone().sub(r.obj.position),h=l.length();h>1&&(r.obj.position.addScaledVector(l.normalize(),Math.min(h,(o?145:70)*t)),r.obj.lookAt(c)),o&&h<=(e.stats.fighterRange||350)&&r.cool<=0&&(this.applyDamage(o,(e.stats.fighterDamage||9)*this.factionDamageFactor(e,o),"phaser",e),o.hp<=0&&this.destroy(o),r.cool=e.stats.fighterFireRate||1.1)}}updateMiner(e,t){if(!e.returning&&e.miningTarget===null)return;const n=this.bases.find(a=>a.team===e.team&&!a.dead);if(!n)return;if(e.returning||e.cargo>=e.stats.cargo){e.returning=!0,e.miningTarget=null,e.obj.position.distanceTo(n.obj.position)<52?(e.team===0&&(this.alloy+=e.cargoAlloy,this.credits+=e.cargoCredits),this.onLog(`Miner delivered: ${Math.floor(e.cargoAlloy)} alloy · ${Math.floor(e.cargoCredits)} credits`),e.cargo=0,e.cargoCredits=0,e.cargoAlloy=0,e.returning=!1):this.moveToward(e,n.obj.position,t);return}const i=this.resources[e.miningTarget];if(!i||i.ore<=0){e.returning=!0;return}if(e.obj.position.distanceTo(i.obj.position)>28){this.moveToward(e,i.obj.position,t);return}const r=Math.min(i.ore,e.stats.miningRate*t,e.stats.cargo-e.cargo),o=r/Math.max(i.ore,1e-4);e.cargo+=r,e.cargoCredits+=i.creditsRemaining*o,e.cargoAlloy+=i.alloyRemaining*o,i.ore-=r,i.creditsRemaining*=1-o,i.alloyRemaining*=1-o,i.ore<=0&&(i.obj.visible=!1),(e.cargo>=e.stats.cargo||i.ore<=0)&&(e.returning=!0)}moveToward(e,t,n){const i=t.clone().sub(e.obj.position);i.y=0;const r=i.length();if(r<.01)return;i.normalize(),this.steerAroundTerrain(e,t,i,r);const o=this.celestialProximity(e.obj.position),a=(this.inHazard(e.obj.position,"nebula")?.72:1)*(this.inHazard(e.obj.position,"asteroidField")?.88:1)*(o?o.name.includes("Moon")?.82:.7:1);e.obj.position.addScaledVector(i,Math.min(r,(e.stats||J.ships[e.type]).speed*n*(e.cloaked?.82:1)*a));const c=Math.atan2(i.x,i.z);let l=Math.atan2(Math.sin(c-e.obj.rotation.y),Math.cos(c-e.obj.rotation.y));e.obj.rotation.y+=l*Math.min(1,n*2.4)}emitBattle(e,t){const n=`${e.id}:${t.id}`,i=this.lastBattle.get(n)??-1/0;this.time-i>15&&(this.lastBattle.set(n,this.time),this.onBattle({attacker:e,target:t,at:this.time}))}fire(e,t){const n=e.stats||J.ships[e.type],i=e.obj.userData.weapons;if(!(i!=null&&i.length))return;const r=e.weaponMode||"phaser",o=J.weapons[r],a=i[Math.floor(Math.random()*i.length)],c=a.muzzle.getWorldPosition(new T),l=t.obj.position.clone(),h=o.color,d=Rl(h,r);d.scale.setScalar(r==="torpedo"?2.5:1),d.position.copy(c),this.scene.add(d),this.shots.push({mesh:d,to:l,target:t,attacker:e,weaponType:r,damage:n.damage*o.damage*this.factionDamageFactor(e,t)*this.factionTechFactor(e.faction,"damage")*(this.isJammed(t)?this.jamFactor(t):1),speed:o.speed,life:3.2,color:h}),this.emitBattle(e,t),this.explode(c,h,r==="torpedo"?.32:.15)}fireBase(e,t){const n=e.team?16735826:5892863,i=e.obj.position.clone().add(new T(0,10,0)),r=t.obj.position.clone(),o=Rl(n,"phaser");o.scale.setScalar(2.8),o.position.copy(i),this.scene.add(o),this.shots.push({mesh:o,to:r,target:t,attacker:e,weaponType:"phaser",damage:e.damage*.74*this.factionDamageFactor(e,t)*this.factionTechFactor(e.faction||this.teamFactions[e.team],"damage"),speed:760,life:3,color:n}),this.emitBattle(e,t),this.explode(i,n,.65)}explode(e,t,n=1,i=.2){const r=new wt,o=new Ce(new at(1,16,12),new mt({color:t,transparent:!0,opacity:.68,depthWrite:!1}));o.scale.set(.72,.72,.72),r.add(o);const a=new Ce(new Ht(.72,.055,8,32),new mt({color:16770733,transparent:!0,opacity:.86,depthWrite:!1}));a.rotation.x=Math.PI/2,r.add(a);const c=[],l=[];for(let u=0;u<18;u++){const p=new T(Math.random()*2-1,Math.random()*2-1,Math.random()*2-1).normalize();c.push(p.x*.7,p.y*.7,p.z*.7),l.push(p)}const h=new Mt;h.setAttribute("position",new je(c,3));const d=new sc(h,new Yo({color:16765322,size:.12,transparent:!0,opacity:.95,depthWrite:!1,sizeAttenuation:!0}));r.add(d),r.position.copy(e),this.scene.add(r),r.userData.ring=a,r.userData.sparks=d,r.userData.directions=l,this.fx.push({mesh:r,life:i,max:i,size:n})}exportSector(){return{format:"armada-sector-v4",teamFactions:{...this.teamFactions},factionTables:this.factionTables,factionTech:this.factionTech,units:this.units.filter(e=>!e.dead).map(e=>({id:e.id,type:e.type,team:e.team,faction:e.faction,name:e.name,pos:e.obj.position.toArray(),rot:e.obj.rotation.y,hp:e.hp,maxHp:e.maxHp,name:e.name,stats:e.stats,weaponMode:e.weaponMode,shieldDoctrine:e.shieldDoctrine,shieldHp:e.shieldHp,shieldMax:e.shieldMax,cloaked:e.cloaked,cloakEnergy:e.cloakEnergy,mineCooldownUntil:e.mineCooldownUntil||0})),bases:this.bases.filter(e=>!e.dead).map(e=>({id:e.id,type:e.type,team:e.team,pos:e.obj.position.toArray(),hp:e.hp,shieldHp:e.shieldHp,shieldMax:e.shieldMax})),mission:{...this.mission,result:null,elapsed:0,objectives:this.mission.objectives.map(e=>({...e,complete:!1})),reinforcements:this.mission.reinforcements.map(e=>({...e,done:!1}))},credits:this.credits,alloy:this.alloy,research:this.research,shieldDoctrine:this.shieldDoctrine,fog:this.fog,hazards:this.hazards.map(e=>({id:e.id,type:e.type,pos:e.obj.position.toArray(),radius:e.radius,team:e.team}))}}loadSector(e){var t;if(!e||!Array.isArray(e.units)||e.units.length>500||!Array.isArray(e.bases||[]))throw Error("Invalid sector file");for(const n of this.fighterWings.values())for(const i of n)this.scene.remove(i.obj);this.fighterWings.clear();for(let n=this.tradeRoutes.length-1;n>=0;n--)this.removeTradeRoute(n);for(const n of this.units)this.scene.remove(n.obj);for(const n of this.bases)this.scene.remove(n.obj);this.units=[],this.bases=[],this.selected.clear(),this.next=1,this.time=0,this.sensorTick=0,this.applyFactionTables(e.factionTables||this.defaultFactionTables()),e.factionTech&&this.applyFactionTechState(e.factionTech);for(const n of[0,1])J.factions[(t=e.teamFactions)==null?void 0:t[n]]&&(this.teamFactions[n]=e.teamFactions[n]);for(const n of e.units){if(!J.ships[n.type]||!Array.isArray(n.pos)||n.pos.length!==3)continue;const i=this.spawn(n.type,n.team?1:0,new T(...n.pos),n.faction||this.teamFactions[n.team?1:0]);n.id&&(i.id=n.id,this.next=Math.max(this.next,n.id+1)),i.obj.rotation.y=n.rot||0,i.hp=n.hp??i.maxHp,i.maxHp=n.maxHp||i.maxHp,i.name=n.name,i.stats=n.stats||{...J.ships[n.type]},i.weaponMode=n.weaponMode||i.weaponMode,i.shieldDoctrine=n.shieldDoctrine||i.shieldDoctrine,i.shieldHp=n.shieldHp??i.shieldHp,i.shieldMax=n.shieldMax??i.shieldMax,i.cloaked=!!n.cloaked,i.cloakEnergy=n.cloakEnergy??i.cloakEnergy,i.obj.userData.cloaked=i.cloaked,i.obj.userData.cloakMesh&&(i.obj.userData.cloakMesh.visible=i.cloaked),this.updateShieldVisual(i)}for(const n of e.bases||[]){if(!Array.isArray(n.pos)||n.pos.length!==3)continue;const i=n.type==="defense"?this.buildDefense(n.team?1:0,new T(...n.pos),!0,n.id||null):this.buildBase(n.team?1:0,new T(...n.pos),!0,n.id||null);i&&(i.hp=n.hp??i.hp,i.shieldHp=n.shieldHp??i.shieldHp,i.shieldMax=n.shieldMax??i.shieldMax,this.updateShieldVisual(i))}return e.credits!==void 0&&(this.credits=e.credits),e.alloy!==void 0&&(this.alloy=e.alloy),e.research&&(this.research={...this.research,...e.research}),e.shieldDoctrine&&this.selectShieldDoctrine(e.shieldDoctrine),e.fog!==void 0&&this.setFog(e.fog),Array.isArray(e.hazards)&&this.syncHazards(e.hazards),e.mission&&this.setMission(e.mission),!0}syncResourceSnapshot(e){for(let t=0;t<e.length;t++){const n=e[t];let i=this.resources[t];if(!i){const r=new wt;if(n.kind==="wreck"){const o=new fn({color:7293757,metalness:.7,roughness:.55});for(let c=0;c<3;c++){const l=new Ce(new Ze(6+c*2,3,4),o);l.position.set((c-1)*5,c%2*2,(c-1)*3),l.rotation.set(c*.4,c*.7,.3),r.add(l)}const a=new Ce(new un(3,0),new mt({color:16754015}));a.position.y=7,r.add(a)}else{const o=Tl(t+41,.9);r.add(o)}r.userData.resourceIndex=t,this.scene.add(r),i={obj:r,id:n.id??t,kind:n.kind||"wreck",ore:0,capacity:n.ore||0,alloyRemaining:0,creditsRemaining:0},this.resources.push(i)}n.pos&&i.obj.position.fromArray(n.pos),i.id=n.id??i.id,i.kind=n.kind||i.kind,i.ore=n.ore,i.creditsRemaining=n.creditsRemaining||0,i.alloyRemaining=n.alloyRemaining||0,i.obj.visible=i.ore>0}for(;this.resources.length>e.length;){const t=this.resources.pop();this.scene.remove(t.obj)}}snapshot(){return{teamFactions:{...this.teamFactions},factionTables:this.factionTables,factionTech:this.factionTech,time:this.time,fog:this.fog,discoveredCells:[...this.discoveredCells],mission:this.mission,units:this.units.filter(e=>!e.dead).map(e=>{var t;return{id:e.id,type:e.type,team:e.team,faction:e.faction,name:e.name,pos:e.obj.position.toArray(),rot:e.obj.rotation.y,hp:e.hp,maxHp:e.maxHp,weaponMode:e.weaponMode,cloaked:e.cloaked,cloakEnergy:e.cloakEnergy,cloakCooldownUntil:e.cloakCooldownUntil,mineCooldownUntil:e.mineCooldownUntil,boardingCooldownUntil:e.boardingCooldownUntil,ionizedUntil:e.ionizedUntil||0,shieldHp:e.shieldHp,shieldMax:e.shieldMax,shieldDoctrine:e.shieldDoctrine,target:e.target,order:((t=e.order)==null?void 0:t.toArray())||null,orderQueue:(e.orderQueue||[]).map(n=>n.toArray()),cargo:e.cargo,cargoCredits:e.cargoCredits,cargoAlloy:e.cargoAlloy,miningTarget:e.miningTarget,returning:e.returning,stats:e.stats}}),bases:this.bases.filter(e=>!e.dead).map(e=>({id:e.id,type:e.type,team:e.team,pos:e.obj.position.toArray(),hp:e.hp,shieldHp:e.shieldHp,shieldMax:e.shieldMax,shieldDoctrine:e.shieldDoctrine,target:e.target,cool:e.cool,ionizedUntil:e.ionizedUntil||0})),credits:this.credits,alloy:this.alloy,resources:this.resources.map(e=>({id:e.id,kind:e.kind,pos:e.obj.position.toArray(),ore:e.ore,creditsRemaining:e.creditsRemaining||0,alloyRemaining:e.alloyRemaining||0})),ore:this.resources.map(e=>e.ore),research:this.research,shieldDoctrine:this.shieldDoctrine,hazards:this.hazards.map(e=>({id:e.id,type:e.type,pos:e.obj.position.toArray(),radius:e.radius,team:e.team,cooldowns:[...e.cooldowns]})),formation:this.formation,stance:this.stance,focusTarget:this.focusTarget,routes:this.tradeRoutes.map(e=>({from:e.from,to:e.to,progress:e.progress,seconds:e.seconds}))}}applySnapshot(e){var r,o;if(!(e!=null&&e.units))return;e.factionTables&&this.applyFactionTables(e.factionTables),e.factionTech&&this.applyFactionTechState(e.factionTech);for(const a of[0,1])(r=e.teamFactions)!=null&&r[a]&&e.teamFactions[a]!==this.teamFactions[a]&&this.setFaction(a,e.teamFactions[a],!1);const t=new Set(e.units.map(a=>a.id));for(const a of this.units)if(!t.has(a.id)&&(a.dead=!0,this.scene.remove(a.obj),this.fighterWings.has(a.id))){for(const c of this.fighterWings.get(a.id))this.scene.remove(c.obj);this.fighterWings.delete(a.id)}this.selected=new Set([...this.selected].filter(a=>t.has(a)));for(const a of e.units){let c=this.getUnit(a.id);if(c||(c=this.spawn(a.type,a.team,new T(...a.pos),a.faction||this.teamFactions[a.team]),c.id=a.id,this.next=Math.max(this.next,a.id+1)),c.obj.position.fromArray(a.pos),c.obj.rotation.y=a.rot,c.team!==a.team){c.team=a.team,c.obj.userData.team=a.team;const l=c.obj.userData.teamMaterials;l&&(l.hull.color.setHex(a.team?7613228:2379115),l.edge.color.setHex(a.team?16747640:9169663),l.glow.color.setHex(a.team?16729390:3858431),l.glow.emissive.setHex(a.team?16725276:43775))}a.faction&&c.faction!==a.faction&&(c.faction=a.faction,this.rebuildUnitModel(c)),c.name=a.name,c.hp=a.hp,c.maxHp=a.maxHp||c.maxHp,c.weaponMode=a.weaponMode||c.weaponMode,c.cloaked=!!a.cloaked,c.cloakEnergy=a.cloakEnergy??c.cloakEnergy,c.cloakCooldownUntil=a.cloakCooldownUntil??c.cloakCooldownUntil,c.mineCooldownUntil=a.mineCooldownUntil??c.mineCooldownUntil,c.boardingCooldownUntil=a.boardingCooldownUntil??c.boardingCooldownUntil,c.ionizedUntil=a.ionizedUntil||0,c.obj.userData.cloaked=c.cloaked,c.obj.userData.cloakMesh&&(c.obj.userData.cloakMesh.visible=c.cloaked),c.shieldHp=a.shieldHp??c.shieldHp,c.shieldMax=a.shieldMax??c.shieldMax,c.shieldDoctrine=a.shieldDoctrine||c.shieldDoctrine,c.target=a.target,this.updateShieldVisual(c),c.order=a.order?new T(...a.order):null,c.orderQueue=(a.orderQueue||[]).map(l=>new T(...l)),c.cargo=a.cargo||0,c.cargoCredits=a.cargoCredits||0,c.cargoAlloy=a.cargoAlloy||0,c.miningTarget=a.miningTarget??null,c.returning=!!a.returning,a.stats&&(c.stats=a.stats)}const n=new Set((e.bases||[]).map(a=>a.id));for(const a of this.bases)n.has(a.id)||(a.dead=!0,this.scene.remove(a.obj));for(const a of e.bases||[]){let c=this.bases.find(l=>l.id===a.id&&!l.dead);c||(c=a.type==="defense"?this.buildDefense(a.team,new T(...a.pos),!0,a.id):this.buildBase(a.team,new T(...a.pos),!0,a.id)),c&&(c.obj.position.fromArray(a.pos),c.hp=a.hp,c.shieldHp=a.shieldHp??c.shieldHp,c.shieldMax=a.shieldMax??c.shieldMax,c.shieldDoctrine=a.shieldDoctrine||c.shieldDoctrine,c.target=a.target,c.cool=a.cool??c.cool,c.ionizedUntil=a.ionizedUntil||0,this.updateShieldVisual(c))}e.hazards&&this.syncHazards(e.hazards),this.credits=e.credits??this.credits,this.alloy=e.alloy??this.alloy,e.research&&(this.research=e.research),e.shieldDoctrine&&(this.shieldDoctrine=e.shieldDoctrine),e.formation&&this.setFormation(e.formation),e.stance&&this.setStance(e.stance),this.focusTarget=e.focusTarget??this.focusTarget,e.resources?this.syncResourceSnapshot(e.resources):(o=e.ore)==null||o.forEach((a,c)=>{const l=this.resources[c];l&&(l.ore=a,l.obj.visible=a>0)}),e.time!==void 0&&(this.time=e.time),e.fog!==void 0&&(this.fog=e.fog),e.discoveredCells&&(this.discoveredCells=new Set(e.discoveredCells)),e.mission&&(this.mission=Br(e.mission));const i=new Set((e.routes||[]).map(a=>`${a.from}:${a.to}`));for(let a=this.tradeRoutes.length-1;a>=0;a--)i.has(`${this.tradeRoutes[a].from}:${this.tradeRoutes[a].to}`)||this.removeTradeRoute(a);for(const a of e.routes||[])if(!this.tradeRoutes.some(c=>c.from===a.from&&c.to===a.to)){this.addTradeRoute(a.from,a.to,!0);const c=this.tradeRoutes.at(-1);c&&(c.progress=a.progress,c.seconds=a.seconds)}}}class bg{constructor(e,t){var n;this.ws=null,this.id=((n=crypto.randomUUID)==null?void 0:n.call(crypto))||Math.random().toString(36).slice(2),this.onMessage=e,this.onStatus=t,this.room="sector-a",this.isHost=!1,this.settings=null,this.retry=null,this.retryDelay=1e3,this.closedByUser=!0}connect(e,t,n){this.close(),this.settings={url:e,name:t,room:n},this.room=n,this.retryDelay=1e3,this.closedByUser=!1,this.open()}open(){if(this.closedByUser||!this.settings)return;let e;try{e=new WebSocket(this.settings.url)}catch{this.scheduleRetry();return}this.ws=e,e.onopen=()=>{this.retryDelay=1e3,this.onStatus("CONNECTED · "+this.room),this.send({kind:"hello",name:this.settings.name,room:this.room})},e.onmessage=t=>{try{this.onMessage(JSON.parse(t.data))}catch(n){console.error("Relay message error",n)}},e.onerror=()=>this.onStatus("Relay error · retrying"),e.onclose=()=>{this.ws===e&&(this.ws=null),this.closedByUser?this.onStatus("Disconnected"):(this.onStatus("Disconnected · reconnecting"),this.scheduleRetry())}}scheduleRetry(){if(this.closedByUser||this.retry)return;const e=this.retryDelay;this.retryDelay=Math.min(15e3,this.retryDelay*2),this.retry=setTimeout(()=>{this.retry=null,this.open()},e)}send(e){var t;((t=this.ws)==null?void 0:t.readyState)===WebSocket.OPEN&&this.ws.send(JSON.stringify({...e,sender:this.id,room:this.room}))}close(){this.closedByUser=!0,this.retry&&(clearTimeout(this.retry),this.retry=null);const e=this.ws;this.ws=null,e&&(e.onclose=null,e.close()),this.isHost=!1,this.onStatus("Offline · local skirmish")}}class Eg{constructor(e,t,n=null){this.sim=e,this.net=t,this.music=n,this.$=i=>document.getElementById(i),this.onSelect=()=>{},this.bind(),e.onLog=i=>this.log(i),this.lastRoster="",this.lastSelected=""}bind(){const e=this.$("shipBuildControls"),t=()=>{e&&(e.innerHTML=this.sim.availableRoster(0).map(([a,c])=>{var u;const l=J.factions[this.sim.teamFactions[0]],h="#"+l.accent.toString(16).padStart(6,"0"),d=`${c.label} · ${((u=J.roles[c.role])==null?void 0:u.label)||c.role} · Hull ${Math.round(c.hp)} · Shields ${Math.round(c.shields||c.hp*.42)} · Speed ${Math.round(c.speed)} · Range ${Math.round(c.range)} · Damage ${Math.round(c.damage)} · ${c.credits} credits / ${c.alloy} alloy`;return`<button class="ship-card" data-build="${a}" title="${d}" aria-label="Build ${d}"><img src="${this.shipIcon(a,h)}" alt=""><em>${c.credits} cr</em></button>`}).join(""))};t(),this.renderBuildDock=t,e&&(e.onclick=a=>{const c=a.target.closest("[data-build]");if(!c)return;const l=this.sim.buy(c.dataset.build);l?(this.net.send({kind:"command",command:"build",type:l.type}),this.refresh()):this.log("Insufficient credits / alloy")}),document.querySelectorAll("[data-faction]").forEach(a=>{const c=+a.dataset.team;a.value=this.sim.teamFactions[c],a.onchange=()=>{var l;this.sim.setFaction(c,a.value)&&(this.net.send({kind:"command",command:"faction",team:c,faction:a.value}),c===0&&((l=this.music)==null||l.setFaction(a.value)),t(),this.lastRoster="",this.lastSelected=-1,this.lastBuildFaction=this.sim.teamFactions[0],this.refresh())}});const n=this.$("connect"),i=this.$("disconnect"),r=this.$("starbase"),o=this.$("deployDefense");o&&(o.onclick=()=>{this.$("mapType").value="defense",this.$("mapTeam").value="0",this.placeMode=!0,this.deployDefenseMode=!0,this.log("Deploy defense turret: click a map location · 320 credits / 180 alloy")}),n&&(n.onclick=()=>{var a,c,l;return this.net.connect((a=this.$("url"))==null?void 0:a.value,(c=this.$("name"))==null?void 0:c.value,(l=this.$("room"))==null?void 0:l.value)}),i&&(i.onclick=()=>this.net.close()),r&&(r.onclick=()=>{var c;const a=((c=this.sim.bases.find(l=>l.team===0))==null?void 0:c.obj.position.clone())||new T(-400,0,0);a.x+=75+Math.random()*35,a.z+=65+Math.random()*35,this.sim.buildBase(0,a)?(this.net.send({kind:"command",command:"base",pos:a.toArray()}),this.log("Starbase commissioned · +1.25 credits/s")):this.log("Starbase requires 650 credits and 420 alloy")}),this.bindEditor(),this.bindFactionStatEditor(),this.bindTechModal(),this.bindModalPanels(),this.bindMusicControls()}shipIcon(e,t){const n={scout:"M48 6 54 36 89 58 88 66 56 56 54 86 67 93 66 98 49 92 32 98 31 93 44 86 42 56 10 66 9 58 44 36Z",frigate:"M48 5 56 32 94 54 91 65 57 56 54 85 69 94 68 99 49 92 30 99 29 94 44 85 41 56 7 65 4 54 42 32Z",cruiser:"M50 4 60 31 97 48 92 60 59 54 56 84 72 94 70 99 50 92 30 99 28 94 44 84 41 54 8 60 3 48 40 31Z",carrier:"M50 4 66 30 99 42 97 68 62 60 57 84 77 96 73 100 50 91 27 100 23 96 43 84 38 60 3 68 1 42 34 30Z",destroyer:"M50 3 58 34 72 46 97 47 89 59 59 56 55 88 67 96 65 100 50 93 35 100 33 96 45 88 41 56 11 59 3 47 28 46 42 34Z",miner:"M50 8 58 32 91 45 94 59 59 55 54 78 74 88 72 94 50 90 28 94 26 88 46 78 41 55 6 59 9 45 42 32Z",science:"M50 5 56 34 82 42 75 53 57 50 54 82 66 92 64 97 50 91 36 97 34 92 46 82 43 50 25 53 18 42 44 34Z",sensor:"M50 12 57 38 86 51 75 58 57 53 54 85 68 92 65 97 50 91 35 97 32 92 46 85 43 53 25 58 14 51 43 38Z",repair:"M50 6 59 34 93 51 91 63 59 56 54 81 71 92 68 98 50 91 32 98 29 92 46 81 41 56 9 63 7 51 41 34Z",ewar:"M50 4 57 35 93 46 96 58 59 56 54 84 70 94 66 99 50 92 34 99 30 94 46 84 41 56 4 58 7 46 43 35Z",boarding:"M50 4 61 34 96 53 88 65 59 56 54 84 70 95 65 100 50 91 35 100 30 95 46 84 41 56 12 65 4 53 39 34Z",heavycarrier:"M50 2 64 29 100 39 98 70 62 60 57 83 78 94 74 100 50 91 26 100 22 94 43 83 38 60 2 70 0 39 36 29Z"};return"data:image/svg+xml;charset=utf-8,"+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 104"><defs><linearGradient id="h" x2="0" y2="1"><stop stop-color="#effcff"/><stop offset=".48" stop-color="${t}"/><stop offset="1" stop-color="#10283d"/></linearGradient></defs><path d="${n[e]||n.cruiser}" fill="url(#h)" stroke="#ddfaff" stroke-opacity=".8" stroke-width="1.3"/><path d="M48 41h4v35h-4z" fill="#eaffff" opacity=".7"/><circle cx="50" cy="31" r="4" fill="#fff"/><path d="M43 85h14l-7 16z" fill="#67dcff" opacity=".85"/></svg>`)}bindTechModal(){const e=this.$("techModal"),t=this.$("settingsModal"),n=this.$("techFaction"),i=this.$("techTreeImage");if(!e||!n)return;n.innerHTML=Object.entries(J.factions).map(([o,a])=>`<option value="${o}">${a.label}</option>`).join("");const r=()=>{const o=n.value,a=ni[o],c=this.sim.factionTech[o]||{};i.innerHTML=_g(o,c),this.$("techStrategy").textContent=a.strategy;const l=o===this.sim.teamFactions[0],h=a.branches.map(d=>`${d.name} ${c[d.id]||0}/3`).join(" · ");this.$("techProgress").textContent=(l?`Fleet resources: ${Math.floor(this.sim.credits)} credits · ${Math.floor(this.sim.alloy)} alloy · `:"View only · select this faction for Blue to research · ")+h};n.value=this.sim.teamFactions[0],n.onchange=r,i.onclick=o=>{var u;const a=o.target.closest("[data-tech-branch]");if(!a)return;const c=n.value,l=a.dataset.techBranch,h=+a.dataset.techTier,d=((u=this.sim.factionTech[c])==null?void 0:u[l])||0;if(c!==this.sim.teamFactions[0]){this.log("Select this faction for Blue before researching its tree");return}if(h!==d+1){this.log(h<=d?"Technology already researched":"Research the previous node first");return}this.sim.researchFactionTech(l)?(this.net.send({kind:"command",command:"factionTech",branch:l}),r()):this.log("Insufficient credits / alloy for technology")},i.onkeydown=o=>{(o.key==="Enter"||o.key===" ")&&o.target.matches("[data-tech-branch]")&&(o.preventDefault(),o.target.dispatchEvent(new MouseEvent("click",{bubbles:!0})))},this.$("techOpen").onclick=()=>{n.value=this.sim.teamFactions[0],r(),e.showModal()},this.$("settingsOpen").onclick=()=>t.showModal(),this.$("quickHelp").onclick=()=>t.showModal(),document.querySelectorAll("[data-close-modal]").forEach(o=>o.onclick=()=>this.$(o.dataset.closeModal).close());for(const o of[e,t])o.addEventListener("click",a=>{a.target===o&&o.close()});this.refreshTech=r}bindModalPanels(){var r;const e=document.querySelector("aside"),t=this.$("panelModal"),n=this.$("panelModalNav"),i=this.$("panelModalContent");if(!(!e||!t||!n||!i)){this.panelSections=[...e.querySelectorAll("[data-panel]")];for(const o of this.panelSections){const a=o.dataset.panel,c=((r=o.querySelector("h2"))==null?void 0:r.textContent)||a,l=document.createElement("button");l.type="button",l.dataset.panelOpen=a,l.textContent=c,l.onclick=()=>this.openPanel(a),n.append(l),o.hidden=!0,i.append(o)}e.remove(),this.$("panelsOpen").onclick=()=>this.openPanel(this.currentPanel||"roster"),document.querySelectorAll('[data-close-modal="panelModal"]').forEach(o=>o.onclick=()=>t.close()),t.addEventListener("click",o=>{o.target===t&&t.close()}),this.panelSections.length&&this.openPanel("roster",!1)}}openPanel(e,t=!0){var i,r;const n=(i=this.panelSections)==null?void 0:i.find(o=>o.dataset.panel===e);if(!n)return!1;for(const o of this.panelSections)o.hidden=o!==n;return this.currentPanel=e,this.$("panelModalTitle").textContent=((r=n.querySelector("h2"))==null?void 0:r.textContent)||"Fleet Command",document.querySelectorAll("[data-panel-open]").forEach(o=>o.classList.toggle("active",o.dataset.panelOpen===e)),t&&!this.$("panelModal").open&&this.$("panelModal").showModal(),!0}bindMusicControls(){if(!this.music)return;this.music.setFaction(this.sim.teamFactions[0]);const e=()=>{const t=this.music.name.replace(/^\d+\. /,"").replace(/\.mp3$/,"");this.$("musicTrack").textContent=t,this.$("musicToggle").textContent=this.music.playing?"❚❚":"♪",this.$("musicToggle").title=this.music.playing?"Pause faction music":"Play faction music"};this.music.onChange=e,this.$("musicPrev").onclick=()=>this.music.step(-1),this.$("musicNext").onclick=()=>this.music.step(1),this.$("musicToggle").onclick=()=>this.music.toggle(),this.$("musicVolume").oninput=t=>this.music.setVolume(t.target.value),window.addEventListener("pointerdown",()=>this.music.enable(),{once:!0}),e()}quickIcon(e,t="#8deaff"){const n={phaser:'<path d="M26 3 12 23h9l-3 18 16-23h-9z"/>',torpedo:'<path d="M24 4 31 19 24 36 17 19z"/><path d="M11 16 4 23l10 3M37 16l7 7-10 3"/>',ion:'<circle cx="24" cy="24" r="17"/><path d="M24 7v34M7 24h34M12 12l24 24M36 12 12 36"/>',shield:'<path d="M24 4 39 10v11c0 10-6 16-15 21C15 37 9 31 9 21V10z"/><path d="m16 23 6 6 11-13"/>',mine:'<path d="M24 5v8m0 22v8M5 24h8m22 0h8M11 11l6 6m14 14 6 6m0-26-6 6m-14 14-6 6"/><circle cx="24" cy="24" r="10"/><circle cx="24" cy="24" r="3"/>',raid:'<path d="M7 34 24 10l17 24H7z"/><path d="M24 18v13m-6-7 6-6 6 6"/>',cloak:'<path d="M5 24s7-12 19-12 19 12 19 12-7 12-19 12S5 24 5 24z"/><circle cx="24" cy="24" r="5"/><path d="M10 9 38 39"/>',wedge:'<path d="m24 9 15 25H9z"/><circle cx="24" cy="23" r="2" fill="#06101b"/><circle cx="17" cy="30" r="2" fill="#06101b"/><circle cx="31" cy="30" r="2" fill="#06101b"/>',line:'<path d="M8 24h32"/><circle cx="12" cy="24" r="4"/><circle cx="24" cy="24" r="4"/><circle cx="36" cy="24" r="4"/>',column:'<path d="M24 7v34"/><circle cx="24" cy="12" r="4"/><circle cx="24" cy="24" r="4"/><circle cx="24" cy="36" r="4"/>',diamond:'<path d="m24 7 17 17-17 17L7 24z"/><circle cx="24" cy="12" r="2"/><circle cx="36" cy="24" r="2"/><circle cx="24" cy="36" r="2"/><circle cx="12" cy="24" r="2"/>'};return"data:image/svg+xml;charset=utf-8,"+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none" stroke="${t}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${n[e]||n.phaser}</svg>`)}refreshQuickControls(e,t){const n=this.$("selectionQuickActions");if(!n)return;const i=t.length>1,r=t.map(l=>`${l.id}:${l.weaponMode}:${l.shieldDoctrine}:${l.cloaked}`).join("|")+`/${this.sim.research.weapons}:${this.sim.research.shields}:${this.sim.formation}:${this.sim.stance}`;if(r===this.quickActionSignature)return;this.quickActionSignature=r;const o=[],a=[["phaser","phaser","Phaser array"],["torpedo","torpedo","Photon torpedoes"],["ion","ion","Ion disruptor"]];for(const[l,h,d]of a)if(t.some(p=>p.stats.range>0&&this.sim.canResearchWeapon(l,p.type))||l!=="phaser"){const p=t.some(_=>_.stats.range>0&&this.sim.canResearchWeapon(l,_.type)),g=t.length>0&&t.every(_=>_.weaponMode===l);o.push(`<button class="quick-action ${g?"active":""}" data-quick="weapon" data-value="${l}" ${p?"":"disabled"} title="${d}${p?" · select for chosen ships":" · research required"}" aria-label="${d}"><img src="${this.quickIcon(h)}" alt=""></button>`)}const c=[["standard","Standard shields",0],["reflective","Reflective shields · phaser reflection",1],["adaptive","Adaptive shields · phaser resistance",2],["ablative","Ablative shields · torpedo resistance",3]];for(const[l,h,d]of c)o.push(`<button class="quick-action ${t.length&&t.every(u=>u.shieldDoctrine===l)?"active":""}" data-quick="shield" data-value="${l}" ${this.sim.research.shields>=d?"":"disabled"} title="${h}${this.sim.research.shields>=d?"":" · research required"}" aria-label="${h}"><img src="${this.quickIcon("shield",l==="reflective"?"#e2a6ff":l==="adaptive"?"#80f0ba":l==="ablative"?"#ffc978":"#8deaff")}" alt=""></button>`);if(t.length&&t.every(l=>this.sim.canCloak(l))&&o.push(`<button class="quick-action" data-quick="cloak" title="${t.every(l=>l.cloaked)?"Decloak selected ships":"Engage cloak on selected ships"}" aria-label="Toggle cloaking"><img src="${this.quickIcon("cloak","#c9a7ff")}" alt=""></button>`),t.some(l=>l.type==="ewar")&&o.push(`<button class="quick-action" data-quick="mine" title="Lay minefield · 140 credits / 80 alloy · 24 s cooldown" aria-label="Deploy minefield"><img src="${this.quickIcon("mine","#ff8779")}" alt=""></button>`),t.some(l=>l.type==="boarding")&&o.push(`<button class="quick-action" data-quick="raid" title="Teleport boarding raid · select a nearby unshielded target" aria-label="Launch boarding raid"><img src="${this.quickIcon("raid","#ffd27e")}" alt=""></button>`),i){const l=[["wedge","Wedge"],["line","Line"],["column","Column"],["diamond","Diamond"]];o.push('<span class="quick-divider"></span>');for(const[h,d]of l)o.push(`<button class="quick-action formation-action ${this.sim.formation===h?"active":""}" data-quick="formation" data-value="${h}" title="${d} formation" aria-label="${d} formation"><img src="${this.quickIcon(h)}" alt=""></button>`)}n.innerHTML=o.join(""),n.onclick=l=>{const h=l.target.closest("[data-quick]");if(!h)return;const d=t.map(g=>g.id),u=h.dataset.quick,p=h.dataset.value;if(u==="weapon"){for(const g of t)this.sim.canResearchWeapon(p,g.type)&&(g.weaponMode=p);for(const g of t)this.sim.canResearchWeapon(p,g.type)&&this.net.send({kind:"command",command:"weapon",id:g.id,value:p})}else if(u==="shield")this.sim.setUnitShieldDoctrine(d,p)&&this.net.send({kind:"command",command:"shipShield",ids:d,value:p});else if(u==="cloak")this.sim.toggleCloak(d)&&this.net.send({kind:"command",command:"cloak",ids:d});else if(u==="formation")this.sim.setFormation(p),this.net.send({kind:"command",command:"formation",value:p});else if(u==="mine")this.sim.deployMinefield(d)?this.net.send({kind:"command",command:"mineDeploy",ids:d}):this.log("Minefield unavailable: select an EWAR ship or check resources / cooldown");else if(u==="raid"){const g=t.filter(f=>f.type==="boarding"),_=[...this.sim.units.filter(f=>!f.dead&&f.team===1),...this.sim.bases.filter(f=>!f.dead&&f.team===1)],m=_.sort((f,M)=>f.obj.position.distanceTo(e.obj.position)-M.obj.position.distanceTo(e.obj.position))[0];m?(this.sim.setAttack(g.map(f=>f.id),m.id),this.net.send({kind:"command",command:"attack",ids:g.map(f=>f.id),target:m.id})):this.log("No enemy target is visible")}this.quickActionSignature="",this.refresh()}}bindModalPanels(){var r;const e=document.querySelector("aside"),t=this.$("panelModal"),n=this.$("panelModalNav"),i=this.$("panelModalContent");if(!(!e||!t||!n||!i)){this.panelSections=[...e.querySelectorAll("[data-panel]")];for(const o of this.panelSections){const a=o.dataset.panel,c=((r=o.querySelector("h2"))==null?void 0:r.textContent)||a,l=document.createElement("button");l.type="button",l.dataset.panelOpen=a,l.textContent=c,l.onclick=()=>this.openPanel(a),n.append(l),o.hidden=!0,i.append(o)}e.remove(),this.$("panelsOpen").onclick=()=>this.openPanel(this.currentPanel||"roster"),document.querySelectorAll('[data-close-modal="panelModal"]').forEach(o=>o.onclick=()=>t.close()),t.addEventListener("click",o=>{o.target===t&&t.close()}),this.panelSections.length&&this.openPanel("roster",!1)}}openPanel(e,t=!0){var i,r;const n=(i=this.panelSections)==null?void 0:i.find(o=>o.dataset.panel===e);if(!n)return!1;for(const o of this.panelSections)o.hidden=o!==n;return this.currentPanel=e,this.$("panelModalTitle").textContent=((r=n.querySelector("h2"))==null?void 0:r.textContent)||"Fleet Command",document.querySelectorAll("[data-panel-open]").forEach(o=>o.classList.toggle("active",o.dataset.panelOpen===e)),t&&!this.$("panelModal").open&&this.$("panelModal").showModal(),!0}bindMusicControls(){if(!this.music)return;this.music.setFaction(this.sim.teamFactions[0]);const e=()=>{const t=this.music.name.replace(/^\d+\. /,"").replace(/\.mp3$/,"");this.$("musicTrack").textContent=t,this.$("musicToggle").textContent=this.music.playing?"❚❚":"♪",this.$("musicToggle").title=this.music.playing?"Pause faction music":"Play faction music"};this.music.onChange=e,this.$("musicPrev").onclick=()=>this.music.step(-1),this.$("musicNext").onclick=()=>this.music.step(1),this.$("musicToggle").onclick=()=>this.music.toggle(),this.$("musicVolume").oninput=t=>this.music.setVolume(t.target.value),window.addEventListener("pointerdown",()=>this.music.enable(),{once:!0}),e()}bindFactionStatEditor(){const e=this.$("factionStatFaction"),t=this.$("factionStatUnit");if(!e||!t)return;e.innerHTML=Object.entries(J.factions).map(([o,a])=>`<option value="${o}">${a.label}</option>`).join("");const n=["hp","shields","speed","range","damage","fireRate","credits","alloy"],i=()=>{const o=e.value,a=J.factions[o].roster;t.innerHTML=Object.keys(this.sim.factionTables[o]||{}).filter(c=>a[c]).map(c=>{var l;return`<option value="${c}">${a[c].label} · ${((l=J.roles[a[c].role])==null?void 0:l.label)||a[c].role}</option>`}).join(""),r()},r=()=>{var u,p;const o=e.value,a=t.value,c=this.sim.factionTableSpec(o,a),l=(u=J.factions[o])==null?void 0:u.roster[a];if(!c||!l)return;for(const g of n)this.$("factionStat"+g[0].toUpperCase()+g.slice(1)).value=g==="credits"||g==="alloy"?c[g]:c.stats[g];const h=J.roles[l.role];this.$("factionStatRole").textContent=`Role baseline: ${(h==null?void 0:h.label)||l.role}. Counterplay: ${(h==null?void 0:h.counter)||"Use combined arms."}`;const d=J.factions[o];this.$("factionAbilitySummary").textContent=`Strength: ${d.strength}. Weakness: ${d.weakness}. Favored matchup: ${((p=J.factions[d.strongAgainst])==null?void 0:p.label)||"none"} (+${Math.round((d.counterBonus||0)*100)}% damage). Counterplay: ${d.counterText}`};e.onchange=i,t.onchange=r,this.$("applyFactionStats").onclick=()=>{var l;const o=e.value,a=t.value,c=Object.fromEntries(n.map(h=>[h,+this.$("factionStat"+h[0].toUpperCase()+h.slice(1)).value]));this.sim.updateFactionTable(o,a,c)&&(this.net.send({kind:"command",command:"factionStats",faction:o,type:a,updates:c}),(l=this.renderBuildDock)==null||l.call(this),this.lastRoster="",this.lastSelected="",this.refresh(),r())},e.value=this.sim.teamFactions[0],i()}bindEditor(){const e=this.$("shipEditor");e&&(e.innerHTML='<h3>Selected ship properties</h3><label>Name<input id="editName" maxlength="32" placeholder="Vessel name"></label><label>Hull max<input id="editHp" type="number" min="1" max="9999"></label><label>Speed<input id="editSpeed" type="number" min="1" max="300"></label><label>Weapon range<input id="editRange" type="number" min="1" max="1000"></label><label>Damage<input id="editDamage" type="number" min="1" max="500"></label><label>Weapon system<select id="editWeapon"><option value="phaser">Phasers · rapid energy</option><option value="torpedo">Photon torpedoes · heavy salvo</option><option value="ion">Ion disruptor · shield drain and weapon delay</option></select></label><div class="btnrow"><button id="applyShip">Apply</button><button id="cloakToggle" class="secondary" disabled>Engage cloak</button></div><div id="cloakStatus" class="help"></div><h3>Fleet command</h3><label>Formation<select id="formationPreset"><option value="wedge">Wedge</option><option value="line">Line</option><option value="column">Column</option><option value="diamond">Diamond</option></select></label><label>Combat stance<select id="combatStance"><option value="escort">Escort · protect fleet</option><option value="hold">Hold · defend position</option><option value="focus">Focus fire · shared target</option></select></label><p class="help">Shift + right-click ground queues a waypoint. Right-click without Shift replaces the movement plan.</p><h3>Map editor</h3><div class="btnrow"><button id="mineOrder">Mine selected</button></div><label>Place vessel<select id="mapType">'+Object.entries(J.ships).filter(([,t])=>t.buildable!==!1).map(([t,n])=>'<option value="'+t+'">'+n.label+"</option>").join("")+'<option value="starbase">Starbase</option><option value="defense">Defense Turret</option><option value="hazard:nebula">Nebula</option><option value="hazard:asteroidField">Asteroid Field</option><option value="hazard:ionStorm">Ion Storm</option><option value="hazard:minefield">Minefield</option></select></label><label>Team<select id="mapTeam"><option value="0">Blue</option><option value="1">Red</option></select></label><div class="btnrow"><button id="placeShip">Place</button><button id="clearMap" class="secondary">Reset</button></div><div class="btnrow"><button id="saveMap">Export map</button><button id="loadMap" class="secondary">Import map</button></div><input id="mapFile" type="file" accept="application/json,.json" hidden><p class="help">Place mode: click the map. Ship edits and maps are saved locally and can be shared as JSON.</p>',this.$("applyShip").onclick=()=>{const t=this.selectedUnit();if(t){t.name=this.$("editName").value.trim()||t.name||t.stats.label||J.ships[t.type].label,t.maxHp=+this.$("editHp").value||t.maxHp,t.hp=Math.min(t.hp,t.maxHp);for(const n of["speed","range","damage"]){let i=+this.$("edit"+n[0].toUpperCase()+n.slice(1)).value;i>0&&(t.stats[n]=i)}this.net.send({kind:"command",command:"shipEdit",id:t.id,name:t.name,maxHp:t.maxHp,stats:{speed:t.stats.speed,range:t.stats.range,damage:t.stats.damage}}),this.refresh()}},this.$("formationPreset").value=this.sim.formation,this.$("combatStance").value=this.sim.stance,this.$("formationPreset").onchange=()=>{this.sim.setFormation(this.$("formationPreset").value),this.net.send({kind:"command",command:"formation",value:this.sim.formation}),this.log("Fleet formation set to "+this.sim.formation)},this.$("combatStance").onchange=()=>{this.sim.setStance(this.$("combatStance").value),this.net.send({kind:"command",command:"stance",value:this.sim.stance}),this.log("Combat stance set to "+this.sim.stance)},this.$("cloakToggle").onclick=()=>{const t=[...this.sim.selected];this.sim.toggleCloak(t)?this.net.send({kind:"command",command:"cloak",ids:t}):this.log("Cloak unavailable: low energy or cooldown")},this.$("editWeapon").onchange=()=>{const t=this.selectedUnit();t&&this.sim.canResearchWeapon(this.$("editWeapon").value,t.type)?(t.weaponMode=this.$("editWeapon").value,this.net.send({kind:"command",command:"weapon",id:t.id,value:t.weaponMode})):this.$("editWeapon").value="phaser"},this.$("mineOrder").onclick=()=>{this.mineMode=!0,this.log("Mining order: select miners, then click an asteroid")},this.$("placeShip").onclick=()=>{this.placeMode=!0,this.deployDefenseMode=!1,this.log("Place mode: click the map to add a vessel or structure")},this.$("clearMap").onclick=()=>{if(!confirm("Clear this sector?"))return;const t={...this.sim.exportSector(),units:[],bases:[]};this.sim.loadSector(t),this.net.send({kind:"command",command:"sector",data:t}),this.refresh(),this.refreshMission()},this.$("saveMap").onclick=()=>this.downloadJson(this.sim.exportSector(),"armada-sector.json"),this.$("loadMap").onclick=()=>this.$("mapFile").click(),this.$("mapFile").onchange=async t=>{try{const n=JSON.parse(await t.target.files[0].text());this.sim.loadSector(n),this.net.send({kind:"command",command:"sector",data:n}),this.refresh(),this.refreshMission(),this.log("Sector loaded")}catch(n){this.log("Could not load sector: "+n.message)}t.target.value=""},this.bindMissionEditor())}downloadJson(e,t){const n=document.createElement("a");n.href=URL.createObjectURL(new Blob([JSON.stringify(e,null,2)],{type:"application/json"})),n.download=t,n.click(),URL.revokeObjectURL(n.href)}missionRow(e={}){var i,r;const t=document.createElement("div");t.className="objective-editor-row";const n=this.sim.units.filter(o=>o.team===0&&!o.dead&&o.type!=="fighter");t.innerHTML='<input class="objective-text" maxlength="100" placeholder="Objective description"><select class="objective-type"><option value="eliminate">Eliminate team</option><option value="own_bases">Own starbases</option><option value="credits">Reach credits</option><option value="survive">Survive seconds</option><option value="escort">Escort ship</option></select><input class="objective-target" type="number" min="1" value="1" title="Target count / amount"><select class="objective-team"><option value="1">Red team</option><option value="0">Blue team</option></select><button class="secondary objective-remove" type="button">×</button><select class="objective-unit"><option value="0">Select escort ship</option>'+n.map(o=>{var a;return'<option value="'+o.id+'">'+(o.name||((a=o.stats)==null?void 0:a.label)||J.ships[o.type].label)+" #"+o.id+"</option>"}).join("")+'</select><input class="objective-x" type="number" placeholder="Destination X"><input class="objective-z" type="number" placeholder="Destination Z">',t.querySelector(".objective-text").value=e.text||"",t.querySelector(".objective-type").value=e.type||"eliminate",t.querySelector(".objective-target").value=e.target||1,t.querySelector(".objective-team").value=e.team===0?"0":"1",t.querySelector(".objective-unit").value=String(e.unitId||0),t.querySelector(".objective-x").value=((i=e.destination)==null?void 0:i[0])??0,t.querySelector(".objective-z").value=((r=e.destination)==null?void 0:r[1])??0,t.querySelector(".objective-remove").onclick=()=>t.remove(),t.querySelector(".objective-type").onchange=()=>t.classList.toggle("escort-row",t.querySelector(".objective-type").value==="escort"),t.classList.toggle("escort-row",t.querySelector(".objective-type").value==="escort"),this.$("missionObjectiveList").append(t)}reinforcementRow(e={}){var i,r;const t=document.createElement("div");t.className="reinforcement-editor-row";const n=Object.entries(J.ships).filter(([,o])=>o.buildable!==!1);t.innerHTML='<input class="reinforce-at" type="number" min="0" max="7200" title="Arrival time in seconds" placeholder="Time (s)"><select class="reinforce-type">'+n.map(([o,a])=>'<option value="'+o+'">'+a.label+"</option>").join("")+'</select><select class="reinforce-team"><option value="1">Red</option><option value="0">Blue</option></select><input class="reinforce-count" type="number" min="1" max="12" title="Ship count"><input class="reinforce-x" type="number" title="Spawn X"><input class="reinforce-z" type="number" title="Spawn Z"><button class="secondary reinforcement-remove" type="button">×</button>',t.querySelector(".reinforce-at").value=e.at??60,t.querySelector(".reinforce-type").value=e.type||"frigate",t.querySelector(".reinforce-team").value=e.team===0?"0":"1",t.querySelector(".reinforce-count").value=e.count??1,t.querySelector(".reinforce-x").value=((i=e.position)==null?void 0:i[0])??0,t.querySelector(".reinforce-z").value=((r=e.position)==null?void 0:r[1])??0,t.querySelector(".reinforcement-remove").onclick=()=>t.remove(),this.$("missionReinforcementList").append(t)}bindMissionEditor(){const e=this.$("addObjective");if(!e)return;this.missionBranches={...this.sim.mission.branches||{}};const t=n=>{const i=n==="victory"?"Victory":"Defeat",r=this.$("branch"+i+"File"),o=this.$("branch"+i+"Name");!r||!o||(r.onchange=async a=>{var c;try{const l=a.target.files[0];if(!l)return;if(l.size>2e6)throw Error("Branch file exceeds 2 MB");const h=JSON.parse(await l.text());if(!Array.isArray(h.units)||h.units.length>500)throw Error("Choose an exported sector or mission JSON with up to 500 ships");this.missionBranches[n]=h,o.textContent=((c=h.mission)==null?void 0:c.name)||l.name}catch(l){this.log("Could not attach branch: "+l.message)}a.target.value=""})};t("victory"),t("defeat"),this.$("addReinforcement").onclick=()=>{if(this.$("missionReinforcementList").children.length>=12){this.log("A mission can have up to twelve reinforcement events");return}this.reinforcementRow()},e.onclick=()=>{if(this.$("missionObjectiveList").querySelectorAll(".objective-editor-row").length>=8){this.log("A mission can have up to eight objectives");return}this.missionRow()},this.$("applyMission").onclick=()=>{const n={name:this.$("missionName").value,description:this.$("missionDescription").value,victoryCondition:this.$("missionVictory").value,enemyTeam:+this.$("missionEnemy").value,surviveSeconds:+this.$("missionSurvive").value,creditsTarget:+this.$("missionCredits").value,branches:this.missionBranches,objectives:[...this.$("missionObjectiveList").querySelectorAll(".objective-editor-row")].map(i=>({text:i.querySelector(".objective-text").value,type:i.querySelector(".objective-type").value,target:+i.querySelector(".objective-target").value,team:+i.querySelector(".objective-team").value,unitId:+i.querySelector(".objective-unit").value,destination:[+i.querySelector(".objective-x").value||0,+i.querySelector(".objective-z").value||0]})),reinforcements:[...this.$("missionReinforcementList").querySelectorAll(".reinforcement-editor-row")].map(i=>({at:+i.querySelector(".reinforce-at").value,type:i.querySelector(".reinforce-type").value,team:+i.querySelector(".reinforce-team").value,count:+i.querySelector(".reinforce-count").value,position:[+i.querySelector(".reinforce-x").value||0,+i.querySelector(".reinforce-z").value||0]}))};this.sim.setMission(n),this.net.send({kind:"command",command:"mission",mission:this.sim.mission}),this.populateMissionEditor(),this.refreshMission(),this.log("Mission rules applied")},this.$("exportMission").onclick=()=>this.downloadJson(this.sim.exportSector(),"armada-mission.json"),this.$("importMission").onclick=()=>this.$("missionFile").click(),this.$("missionFile").onchange=async n=>{try{const i=JSON.parse(await n.target.files[0].text());this.sim.loadSector(i),this.net.send({kind:"command",command:"sector",data:i}),this.missionBranches={...this.sim.mission.branches||{}},this.populateMissionEditor(),this.refresh(),this.refreshMission(),this.log("Mission imported")}catch(i){this.log("Could not import mission: "+i.message)}n.target.value=""},this.populateMissionEditor()}missionEditorSignature(e){return JSON.stringify({name:e.name,description:e.description,victoryCondition:e.victoryCondition,enemyTeam:e.enemyTeam,surviveSeconds:e.surviveSeconds,creditsTarget:e.creditsTarget,objectives:e.objectives.map(t=>({id:t.id,text:t.text,type:t.type,target:t.target,team:t.team,unitId:t.unitId,destination:t.destination})),reinforcements:e.reinforcements.map(t=>({id:t.id,at:t.at,type:t.type,team:t.team,count:t.count,position:t.position})),branches:Object.fromEntries(["victory","defeat"].map(t=>{var n,i,r;return[t,((r=(i=(n=e.branches)==null?void 0:n[t])==null?void 0:i.mission)==null?void 0:r.name)||""]}))})}populateMissionEditor(){var t,n;const e=this.sim.mission;if(this.$("missionName")){this.$("missionName").value=e.name,this.$("missionDescription").value=e.description,this.$("missionVictory").value=e.victoryCondition,this.$("missionEnemy").value=String(e.enemyTeam),this.$("missionSurvive").value=e.surviveSeconds,this.$("missionCredits").value=e.creditsTarget,this.$("missionObjectiveList").innerHTML="";for(const i of e.objectives)this.missionRow(i);this.$("missionReinforcementList").innerHTML="";for(const i of e.reinforcements)this.reinforcementRow(i);this.missionBranches={...e.branches||this.missionBranches||{}};for(const i of["victory","defeat"])this.$("branch"+(i==="victory"?"Victory":"Defeat")+"Name").textContent=((n=(t=this.missionBranches[i])==null?void 0:t.mission)==null?void 0:n.name)||(this.missionBranches[i]?"Attached sector":"No "+i+" branch attached");this.lastMissionEditorSignature=this.missionEditorSignature(e)}}refreshMission(){var c,l,h;const e=this.$("missionStatus");if(!e)return;const t=this.sim.mission;this.missionEditorSignature(t)!==this.lastMissionEditorSignature&&this.populateMissionEditor();const i=Math.floor(t.elapsed),r=t.objectives.map(d=>`${d.complete?"✓":"○"} ${d.text}`).join("<br>"),o=t.reinforcements.filter(d=>!d.done).map(d=>`Reinforcement at ${Math.floor(d.at/60)}:${String(d.at%60).padStart(2,"0")}`).join("<br>");e.innerHTML=`<strong>${t.result==="victory"?"VICTORY":t.result==="defeat"?"DEFEAT":t.name}</strong><br>${t.description}<br><span>Time ${Math.floor(i/60)}:${String(i%60).padStart(2,"0")}</span>${r?"<br>"+r:""}${o?"<br>"+o:""}`,e.classList.toggle("complete",!!t.result),(c=e.querySelector(".campaign-continue"))==null||c.remove();const a=t.result&&((l=t.branches)==null?void 0:l[t.result]);if(a){const d=document.createElement("button");d.className="campaign-continue",d.textContent="Continue campaign · "+(((h=a.mission)==null?void 0:h.name)||"Next mission"),d.onclick=()=>{this.sim.loadSector(a),this.net.send({kind:"command",command:"sector",data:a}),this.populateMissionEditor(),this.refresh(),this.refreshMission(),this.log("Campaign continued")},e.append(document.createElement("br"),d)}}selectedUnit(){return this.sim.getUnit([...this.sim.selected][0])}status(e){this.$("connection").textContent="● "+e,this.$("netnote").textContent=e}refresh(){var p,g,_,m,f,M,E;const e=this.$("factionSummary"),t=J.factions[this.sim.teamFactions[0]],n=J.factions[this.sim.teamFactions[1]],i=`Blue · ${t.label}: ${t.description} Strength: ${t.strength}. Counter: ${t.counterText} Red · ${n.label}: ${n.description} Strength: ${n.strength}. Counter: ${n.counterText}`;e&&e.textContent!==i&&(e.textContent=i),this.lastBuildFaction!==this.sim.teamFactions[0]&&((p=this.renderBuildDock)==null||p.call(this),this.lastBuildFaction=this.sim.teamFactions[0]),document.querySelectorAll("[data-faction]").forEach(v=>{const A=this.sim.teamFactions[+v.dataset.team];A&&v.value!==A&&(v.value=A)}),this.$("res")&&(this.$("res").textContent=`Credits ${Math.floor(this.sim.credits)} · Alloy ${Math.floor(this.sim.alloy)}`);let r=this.sim.units.filter(v=>!v.dead&&v.team===0);const o=r.map(v=>`${v.faction}:${v.id}:${v.hp}:${this.sim.selected.has(v.id)}`).join("|");o!==this.lastRoster&&(this.lastRoster=o,this.$("roster").innerHTML=r.map(v=>{var A;return`<div class="unit ${this.sim.selected.has(v.id)?"selected":""}" data-id="${v.id}"><span>${v.name||((A=v.stats)==null?void 0:A.label)||J.ships[v.type].label}</span><span class="meta">${Math.ceil(v.hp)} / ${v.maxHp}</span></div>`}).join(""),this.$("roster").querySelectorAll(".unit").forEach(v=>v.onclick=()=>this.onSelect(+v.dataset.id,!1)));let a=this.selectedUnit();const c=a?`${a.id}:${a.faction}`:0;if(c!==this.lastSelected&&(this.lastSelected=c,a)){a.stats||(a.stats={...J.ships[a.type]}),this.$("editName").value=a.name||"",this.$("editHp").value=a.maxHp,this.$("editSpeed").value=a.stats.speed,this.$("editRange").value=a.stats.range,this.$("editDamage").value=a.stats.damage,this.$("editWeapon").value=a.weaponMode||"phaser";const v=(g=this.$("editWeapon"))==null?void 0:g.querySelector('[value="torpedo"]');v&&(v.disabled=!this.sim.canResearchWeapon("torpedo",a.type));const A=(_=this.$("editWeapon"))==null?void 0:_.querySelector('[value="ion"]');A&&(A.disabled=!this.sim.canResearchWeapon("ion",a.type))}const l=[...this.sim.selected].map(v=>this.sim.getUnit(v)).filter(Boolean),h=this.$("cloakToggle"),d=l.length>0&&l.every(v=>this.sim.canCloak(v)),u=d&&l.every(v=>v.cloaked);h&&(h.disabled=!d||l.some(v=>!v.cloaked&&this.sim.time<v.cloakCooldownUntil)||l.some(v=>!v.cloaked&&v.cloakEnergy<20)),h&&(h.textContent=u?"Decloak":"Engage cloak"),this.$("cloakStatus")&&(this.$("cloakStatus").textContent=d?`Cloak energy ${Math.floor(Math.min(...l.map(v=>v.cloakEnergy)))}/100`:"Select a scout, frigate, or cruiser to cloak."),this.$("selection")&&(this.$("selection").textContent=a?`${a.name||((m=a.stats)==null?void 0:m.label)||J.ships[a.type].label} · ${Math.ceil(a.hp)} HP`:`${this.sim.selected.size} vessels selected`),this.$("shipstats")&&(this.$("shipstats").textContent=a?`Faction: ${((f=J.factions[a.faction])==null?void 0:f.label)||a.faction} · Class: ${((M=a.stats)==null?void 0:M.label)||J.ships[a.type].label} · Integrity: ${Math.ceil(a.hp)} / ${a.maxHp}
Role: ${((E=a.stats)==null?void 0:E.role)||J.ships[a.type].role}`:"Select a friendly vessel to inspect."),this.refreshQuickControls(a,l)}battleAlert({attacker:e,target:t}){var r,o,a,c,l;const n=this.$("battleAlerts"),i=document.createElement("button");for(i.className="battle-alert",i.type="button",i.textContent=`ENGAGEMENT · ${t.name||((r=t.stats)==null?void 0:r.label)||((o=J.ships[t.type])==null?void 0:o.label)||t.type} under attack by ${e.name||((a=e.stats)==null?void 0:a.label)||((c=J.ships[e.type])==null?void 0:c.label)||e.type} · ZOOM`,i.title="Focus camera on both ships",i.onclick=()=>{var h;return(h=this.onBattleFocus)==null?void 0:h.call(this,e,t)},n.prepend(i);n.querySelectorAll(".battle-alert").length>5;)n.lastElementChild.remove();(l=this.onBattleFocus)==null||l.call(this,e,t),this.log(`Engagement: ${t.type} under attack by ${e.type}`)}log(e){let t=this.$("feed");t&&(t.innerHTML=`<div>▸ ${new Date().toLocaleTimeString()} ${e}</div>`+t.innerHTML)}}const Cl={federation:["01. Federation Ambient Theme.mp3","02. Federation Battle Theme.mp3","03. Federation Battle Theme 2.mp3"],klingon:["04. Klingon Ambient Theme.mp3","05. Klingon Battle Theme.mp3","06. Klingon Battle Theme 2.mp3"],romulan:["07. Romulan Ambient Theme.mp3","08. Romulan Battle Theme.mp3","09. Romulan Battle Theme 2.mp3"],borg:["10. Borg Ambient Theme.mp3","11. Borg Battle Theme.mp3","12. Borg Battle Theme 2.mp3"]};class Tg{constructor(){this.faction="federation",this.index=0,this.enabled=!0,this.unlocked=!1,this.battleActive=!1,this.audio=new Audio,this.audio.preload="auto",this.audio.volume=.28,this.audio.onended=()=>{this.enabled&&(this.index=this.battleActive?this.index===1?2:1:0,this.load(!0))},this.onChange=()=>{},this.load(!1)}get name(){var e;return((e=Cl[this.faction])==null?void 0:e[this.index])||""}get playing(){return!this.audio.paused}setFaction(e){!Cl[e]||e===this.faction||(this.faction=e,this.index=0,this.battleActive=!1,this.load(this.enabled&&this.unlocked))}load(e){this.audio.src="./sounds/"+encodeURIComponent(this.name),this.audio.load(),this.onChange(),e&&this.play()}play(){this.enabled&&(this.audio.play().then(()=>{this.unlocked=!0,this.onChange()}).catch(()=>{}),this.onChange())}enable(){!this.unlocked&&this.enabled&&this.play()}toggle(){this.enabled=!this.enabled,this.enabled?(this.unlocked=!0,this.play()):this.audio.pause(),this.onChange()}step(e){this.index=(this.index+e+3)%3,this.unlocked=!0,this.load(this.enabled)}battle(){this.enabled&&(this.battleActive=!0,this.index=this.index===1?2:1,this.load(this.unlocked))}ambient(){this.battleActive=!1,this.enabled&&(this.index=0,this.load(this.unlocked))}setVolume(e){this.audio.volume=Math.max(0,Math.min(1,+e||0))}}function wg({canvas:s,camera:e,sim:t,ui:n,net:i,controls:r}){const o=s.parentElement,a=document.createElement("div");a.className="selection-marquee",a.hidden=!0,o.append(a);const c=h=>{const d=s.getBoundingClientRect(),u=new Ae((h.clientX-d.left)/d.width*2-1,-((h.clientY-d.top)/d.height)*2+1),p=new fd;return p.setFromCamera(u,e),p};let l=null;return s.addEventListener("pointerdown",h=>{if(h.button===0){if(s.focus({preventScroll:!0}),l={id:h.pointerId,x:h.clientX,y:h.clientY,shift:h.shiftKey,moved:!1,handled:!1},n.placeMode){const d=c(h),u=new an(new T(0,1,0),0),p=new T;if(d.ray.intersectPlane(u,p)){const g=document.querySelector("#mapType").value,_=+document.querySelector("#mapTeam").value;let m="place",f=!0;if(g==="starbase")t.buildBase(_,p,!0);else if(g==="defense"){const M=!!n.deployDefenseMode;f=!!t.buildDefense(_,p,!M),m=M?"defense":"place"}else g.startsWith("hazard:")?t.addHazard(g.slice(7),p,!0):t.spawn(g,_,p);f?i.send({kind:"command",command:m,type:g,team:_,pos:p.toArray()}):n.log("Defense turret requires 320 credits and 180 alloy"),n.deployDefenseMode=!1,n.placeMode=!1,n.refresh()}l.handled=!0;return}if(n.mineMode){const d=c(h).intersectObjects(t.resources.filter(u=>u.obj.visible).map(u=>u.obj),!0);if(d.length){let u=d[0].object;for(;u.parent&&u.userData.resourceIndex===void 0;)u=u.parent;t.orderMine([...t.selected],u.userData.resourceIndex)?(i.send({kind:"command",command:"mine",ids:[...t.selected],index:u.userData.resourceIndex}),n.log("Mining order assigned")):n.log("Select a miner and a resource asteroid")}else n.log("Choose a visible asteroid or wreck");n.mineMode=!1,l.handled=!0;return}s.setPointerCapture(h.pointerId)}}),s.addEventListener("pointermove",h=>{if(!l||l.handled||l.id!==h.pointerId||!l.moved&&Math.hypot(h.clientX-l.x,h.clientY-l.y)<6)return;l.moved=!0;const d=o.getBoundingClientRect(),u=Math.min(l.x,h.clientX)-d.left,p=Math.min(l.y,h.clientY)-d.top;a.hidden=!1,a.style.left=u+"px",a.style.top=p+"px",a.style.width=Math.abs(h.clientX-l.x)+"px",a.style.height=Math.abs(h.clientY-l.y)+"px"}),s.addEventListener("pointerup",h=>{if(!l||l.id!==h.pointerId)return;const d=l;if(l=null,a.hidden=!0,d.handled)return;if(d.moved){const p=s.getBoundingClientRect(),g=Math.min(d.x,h.clientX),_=Math.max(d.x,h.clientX),m=Math.min(d.y,h.clientY),f=Math.max(d.y,h.clientY),M=[];for(const E of t.units){if(E.dead||E.team!==0||!E.obj.visible)continue;const v=E.obj.position.clone().project(e),A=p.left+(v.x+1)*p.width/2,R=p.top+(1-v.y)*p.height/2;A>=g&&A<=_&&R>=m&&R<=f&&M.push(E.id)}d.shift||t.selected.clear();for(const E of M)t.selected.add(E);n.refresh(),M.length&&n.log(`${M.length} ship${M.length===1?"":"s"} selected`);return}const u=c(h).intersectObjects(t.units.filter(p=>!p.dead&&p.team===0&&p.obj.visible).map(p=>p.obj),!0);if(u.length){let p=u[0].object;for(;p.parent&&!p.userData.type;)p=p.parent;const g=t.units.find(_=>_.obj===p);g&&n.onSelect(g.id,h.shiftKey)}else d.shift||(t.selected.clear(),n.refresh())}),s.addEventListener("contextmenu",h=>{h.preventDefault();const d=c(h),u=d.intersectObjects([...t.units.filter(_=>!_.dead&&_.obj.visible).map(_=>_.obj),...t.bases.filter(_=>!_.dead&&_.obj.visible).map(_=>_.obj)],!0);let p=null;if(u.length){let _=u[0].object;for(;_.parent&&!_.userData.type&&!_.userData.base;)_=_.parent;p=t.units.find(m=>m.team===1&&m.obj===_)||t.bases.find(m=>m.team===1&&m.obj===_)}const g=[...t.selected];if(p&&g.length)t.setAttack(g,p.id),i.send({kind:"command",command:"attack",ids:g,target:p.id}),n.log("Attack order issued");else if(g.length){const _=new T;if(d.ray.intersectPlane(new an(new T(0,1,0),0),_)){const m=h.shiftKey;m?t.queueMove(g,_):t.setMove(g,_),i.send({kind:"command",command:m?"queueMove":"move",ids:g,pos:_.toArray()}),n.log(m?"Waypoint added to queue":g.length>1?"Formation move order issued":"Move order issued")}}}),{dispose(){a.remove()}}}const Ag=250;function Rg({camera:s,controls:e,sim:t,ui:n}){const i=new Set,r=new Map,o=["roster","battleAlerts","researchLevels","tradeList","shipstats","mission"];let a=0;const c=m=>{var M;const f=m.target;return(M=f==null?void 0:f.matches)==null?void 0:M.call(f,'input,textarea,select,[contenteditable="true"]')},l=m=>{const f=s.position.clone().sub(e.target),M=Math.max(e.minDistance,Math.min(e.maxDistance,f.length()*m));f.setLength(M),s.position.copy(e.target).add(f)},h=()=>{t.selected.clear();for(const m of t.units)!m.dead&&m.team===0&&m.obj.visible&&t.selected.add(m.id);n.refresh()},d=m=>{const f=t.units.filter(A=>!A.dead&&A.team===0&&A.obj.visible);if(!f.length)return;const M=f.map(A=>A.id),E=M.indexOf([...t.selected][0]),v=(E+m+M.length)%M.length;t.selected.clear(),t.selected.add(M[v]),n.refresh()};function u(m){var M;if(c(m))return;const f=m.key.toLowerCase();if(m.altKey&&/^Digit[1-5]$/.test(m.code)){m.preventDefault();const E=+m.code.slice(-1);if(m.shiftKey)r.set(E,[...t.selected]),n.log(`Control group ${E} assigned`);else{t.selected.clear();for(const v of r.get(E)||[])t.getUnit(v)&&t.selected.add(v);n.refresh()}return}if(m.ctrlKey&&m.shiftKey&&/^Digit[1-6]$/.test(m.code)){m.preventDefault();const E=o[+m.code.slice(-1)-1];(M=n.openPanel)==null||M.call(n,E);return}if(m.ctrlKey&&f==="a"){m.preventDefault(),h();return}if(m.key==="Tab"&&document.activeElement===document.querySelector("#view")){m.preventDefault(),d(m.shiftKey?-1:1);return}if(m.key==="Home"){m.preventDefault(),g();return}if(["+","=","Add"].includes(m.key)){m.preventDefault(),l(.82);return}if(["-","_","Subtract"].includes(m.key)){m.preventDefault(),l(1.22);return}if(m.key==="PageUp"){m.preventDefault(),l(.85);return}if(m.key==="PageDown"){m.preventDefault(),l(1.18);return}i.add(f)}function p(m){i.delete(m.key.toLowerCase())}function g(){const m=[...t.selected].map(E=>t.getUnit(E)).filter(Boolean);if(!m.length)return;const f=m.reduce((E,v)=>E.add(v.obj.position),new T).multiplyScalar(1/m.length),M=s.position.clone().sub(e.target);e.target.copy(f),s.position.copy(f).add(M.setLength(Math.max(200,Math.min(500,m.length>1?m.length*34:260))))}function _(m){const f=Ag*m;(i.has("w")||i.has("arrowup"))&&(e.target.z-=f),(i.has("s")||i.has("arrowdown"))&&(e.target.z+=f),(i.has("a")||i.has("arrowleft"))&&(e.target.x-=f),(i.has("d")||i.has("arrowright"))&&(e.target.x+=f),i.has("q")&&(a+=m),i.has("e")&&(a-=m),a&&(s.position.sub(e.target).applyAxisAngle(new T(0,1,0),a).add(e.target),a=0)}return window.addEventListener("keydown",u),window.addEventListener("keyup",p),window.addEventListener("blur",()=>i.clear()),{update:_,focusSelection:g}}const gc="armada-graphics-v1",Do={performance:{label:"Performance",ratio:1,shadows:!1,shadowSize:512,detail:!1},balanced:{label:"Balanced",ratio:1.5,shadows:!0,shadowSize:1024,detail:!0},high:{label:"High",ratio:2,shadows:!0,shadowSize:2048,detail:!0}};function Cg(){try{const s=JSON.parse(localStorage.getItem(gc)||"{}");return{quality:Do[s.quality]?s.quality:"balanced",profile:!!s.profile}}catch{return{quality:"balanced",profile:!1}}}function Pg(s){try{localStorage.setItem(gc,JSON.stringify(s))}catch{}}function Dg(s,e,t){const n=Do[t.quality]||Do.balanced;s.setPixelRatio(Math.min(devicePixelRatio||1,n.ratio)),s.shadowMap.enabled=n.shadows,s.shadowMap.type=t.quality==="high"?2:1,e.traverse(i=>{var r;if(!(!i.isLight||!i.castShadow||!((r=i.shadow)!=null&&r.mapSize))){if(!s.shadowMap.enabled){i.shadow.map&&(i.shadow.map.dispose(),i.shadow.map=null);return}i.shadow.map&&(i.shadow.mapSize.x!==n.shadowSize||i.shadow.mapSize.y!==n.shadowSize)&&(i.shadow.map.dispose(),i.shadow.map=null),i.shadow.mapSize.set(n.shadowSize,n.shadowSize),i.shadow.needsUpdate=!0}}),s.shadowMap.enabled&&(s.shadowMap.needsUpdate=!0),e.userData.graphicsQuality=t.quality,e.traverse(i=>{var r;((r=i.userData)==null?void 0:r.qualityDetail)!==void 0&&(i.visible=n.detail&&i.userData.qualityDetail)})}class Lg{constructor(){this.elapsed=0,this.frames=0,this.frameSum=0,this.text=""}update(e,t,n){if(!n)return"";if(this.elapsed+=e,this.frames++,this.frameSum+=e,this.elapsed<.5)return this.text;const i=this.frames/this.frameSum,r=t.info;return this.text=`${i.toFixed(0)} FPS · ${(this.frameSum/this.frames*1e3).toFixed(1)} ms · ${r.render.calls} calls · ${r.render.triangles.toLocaleString()} tris · ${r.memory.geometries} geom`,this.elapsed=0,this.frames=0,this.frameSum=0,this.text}}const Ii=document.querySelector("#view"),_c=document.querySelector("#toast"),An=Cg(),Ug=new Lg;let sn;try{sn=new Qm({canvas:Ii,antialias:!0,alpha:!1})}catch(s){throw _c.textContent="3D graphics are unavailable in this browser. Enable hardware acceleration or try a WebGL capable browser.",console.error(s),s}sn.setPixelRatio(Math.min(devicePixelRatio,2));sn.shadowMap.enabled=!0;sn.shadowMap.type=Nl;sn.outputColorSpace=It;sn.toneMapping=Ol;sn.toneMappingExposure=1.18;const es=new Qh,Cn=new $t(52,1,1,4e3);Cn.position.set(0,420,590);const Vt=new tg(Cn,Ii);Vt.target.set(0,0,0);Vt.enableDamping=!0;Vt.dampingFactor=.07;Vt.maxPolarAngle=Math.PI/2.05;Vt.minDistance=130;Vt.maxDistance=1050;Vt.enableRotate=!1;Vt.mouseButtons.RIGHT=On.ROTATE;Vt.mouseButtons.MIDDLE=On.PAN;_c.textContent="";const Ig=gg(es),Zn=[],de=new Sg(es,Zn);de.spawn("cruiser",0,new T(-160,0,0));de.spawn("scout",0,new T(-230,0,80));de.spawn("frigate",0,new T(-240,0,-85));de.spawn("carrier",0,new T(-340,0,10));de.spawn("cruiser",1,new T(180,0,0));de.spawn("frigate",1,new T(250,0,95));const ts=de.spawn("scout",1,new T(270,0,-95));ts.cloaked=!0;ts.obj.userData.cloaked=!0;ts.obj.userData.cloakMesh&&(ts.obj.userData.cloakMesh.visible=!0);de.updateShieldVisual(ts);de.spawn("carrier",1,new T(360,0,15));de.createStrategicMap();let En=!1,Pl=0,Tn=null;function Ng(s,e){if(s.dead||e.dead)return;const t=s.obj.position.clone().add(e.obj.position).multiplyScalar(.5),n=s.obj.position.distanceTo(e.obj.position),i=Ai.clamp(n*1.35+155,270,560),r=new T(0,i*.56,i*.83);Tn={fromPosition:Cn.position.clone(),fromTarget:Vt.target.clone(),toPosition:t.clone().add(r),toTarget:t,start:performance.now(),duration:850}}let ot=null;function Fg(s){if(s.command==="move")de.setMove(s.ids,new T(...s.pos));else if(s.command==="queueMove")de.queueMove(s.ids,new T(...s.pos));else if(s.command==="attack")de.setAttack(s.ids,s.target);else if(s.command==="formation")de.setFormation(s.value);else if(s.command==="stance")de.setStance(s.value);else if(s.command==="build")de.buy(s.type);else if(s.command==="base")de.buildBase(0,new T(...s.pos));else if(s.command==="defense")de.buildDefense(0,new T(...s.pos));else if(s.command==="place")s.type==="starbase"?de.buildBase(s.team,new T(...s.pos),!0):s.type==="defense"?de.buildDefense(s.team,new T(...s.pos),!0):s.type.startsWith("hazard:")?de.addHazard(s.type.slice(7),new T(...s.pos),!0):de.spawn(s.type,s.team,new T(...s.pos));else if(s.command==="mine")de.orderMine(s.ids,s.index);else if(s.command==="mineDeploy")de.deployMinefield(s.ids);else if(s.command==="cloak")de.toggleCloak(s.ids);else if(s.command==="weapon"){const e=de.getUnit(s.id);e&&de.canResearchWeapon(s.value,e.type)&&(e.weaponMode=s.value)}else if(s.command==="research")de.researchUpgrade(s.value);else if(s.command==="shield")de.selectShieldDoctrine(s.value);else if(s.command==="shipShield")de.setUnitShieldDoctrine(s.ids,s.value);else if(s.command==="fog")de.setFog(s.value);else if(s.command==="trade")de.addTradeRoute(s.from,s.to);else if(s.command==="mission")de.setMission(s.mission);else if(s.command==="faction")de.setFaction(s.team,s.faction);else if(s.command==="factionStats")de.updateFactionTable(s.faction,s.type,s.updates);else if(s.command==="factionTech")de.researchFactionTech(s.branch);else if(s.command==="sector")de.loadSector(s.data);else if(s.command==="shipEdit"){const e=de.getUnit(s.id);e&&(e.name=s.name,e.maxHp=s.maxHp,e.hp=Math.min(e.hp,e.maxHp),e.stats={...e.stats,...s.stats})}}const Nt=new bg(s=>{s.kind==="hello"?(En=s.role==="host",Nt.isHost=En,ot&&ot.status(En?"CONNECTED · HOST · "+s.room:"CONNECTED · JOINED · "+s.room)):s.kind==="authority"?(En=s.hostId===Nt.id,Nt.isHost=En,ot&&ot.status(En?"CONNECTED · HOST · "+Nt.room:"CONNECTED · "+Nt.room)):s.kind==="peer"&&s.event==="joined"&&En?Nt.send({kind:"snapshot",state:de.snapshot()}):s.kind==="snapshot"&&s.sender!==Nt.id?(de.applySnapshot(s.state),ot==null||ot.refresh(),ot==null||ot.refreshMission()):s.kind==="command"&&En&&Fg(s)},s=>ot==null?void 0:ot.status(s)),Lo=new Tg;ot=new Eg(de,Nt,Lo);const Uo=document.querySelector("#graphicsQuality"),Io=document.querySelector("#showPerformance"),No=document.querySelector("#performanceStats");Uo.value=An.quality;Io.checked=An.profile;function ia(){Dg(sn,es,An),Pg(An),No.classList.toggle("active",An.profile),No.textContent=An.profile?"Collecting frame statistics…":"Profiler off · settings save on this device"}Uo.onchange=()=>{An.quality=Uo.value,ia()};Io.onchange=()=>{An.profile=Io.checked,ia()};ia();function Og(){const s=document.querySelector("#fogToggle");de.setFog(s.checked),s.onchange=()=>{de.setFog(s.checked),Nt.send({kind:"command",command:"fog",value:s.checked})};const e=document.querySelector("#researchLevels"),t=document.querySelector("#tradeFrom"),n=document.querySelector("#tradeTo"),i=document.querySelector("#tradeList");let r="",o="";const a=document.querySelector("#shieldDoctrine"),c=document.querySelector("#shieldHelp"),l={standard:"Balanced shields regenerate after a short delay.",reflective:"Reflects 20% of phaser damage and reduces phaser hits; photon torpedoes hit 35% harder.",adaptive:"Repeated phaser hits are resisted by up to 45%; torpedoes disrupt the adaptation.",ablative:"Torpedoes deal 38% less shield damage; shields hold 40% more, but phasers hit 20% harder."};a.onchange=()=>{de.selectShieldDoctrine(a.value)?Nt.send({kind:"command",command:"shield",value:a.value}):(ot.log("Research Shields to unlock this doctrine"),h())},document.querySelectorAll("[data-research]").forEach(d=>d.onclick=()=>{const u=de.researchUpgrade(d.dataset.research);u&&Nt.send({kind:"command",command:"research",value:d.dataset.research}),ot.log(u?"Research complete":"Insufficient resources or upgrade already at maximum"),h()}),document.querySelector("#addTrade").onclick=()=>{de.addTradeRoute(+t.value,+n.value)?Nt.send({kind:"command",command:"trade",from:+t.value,to:+n.value}):ot.log("Need two friendly starbases and 180 credits / 90 alloy"),h()};function h(){var E;const d=de.research;e.textContent=`Weapons ${d.weapons}/3 · Shields ${d.shields}/3 · Engines ${d.engines}/3 · Sensors ${d.sensors}/3`,a.value=de.shieldDoctrine,c.textContent=l[de.shieldDoctrine];const u={standard:0,reflective:1,adaptive:2,ablative:3};[...a.options].forEach(v=>v.disabled=d.shields<u[v.value]);const p=(E=ot.selectedUnit())==null?void 0:E.type,g=document.querySelector('#editWeapon option[value="torpedo"]'),_=document.querySelector('#editWeapon option[value="ion"]');g&&(g.disabled=!de.canResearchWeapon("torpedo",p)),_&&(_.disabled=!de.canResearchWeapon("ion",p)),document.querySelectorAll("[data-research]").forEach(v=>v.disabled=d[v.dataset.research]>=3);const m=de.bases.filter(v=>v.team===0&&!v.dead&&v.type==="starbase"),f=m.map(v=>v.id).join(",");if(f!==r){r=f;for(const v of[t,n]){const A=v.value;v.innerHTML=m.map((R,P)=>`<option value="${R.id}">Starbase ${P+1}</option>`).join(""),[...v.options].some(R=>R.value===A)&&(v.value=A)}document.querySelector("#addTrade").disabled=m.length<2}const M=de.tradeRoutes.map(v=>`${v.from}:${v.to}`).join(",");M!==o&&(o=M,i.innerHTML=de.tradeRoutes.map((v,A)=>`<div class="trade-row">Route ${A+1}: Starbase ${m.findIndex(R=>R.id===v.from)+1} ↔ Starbase ${m.findIndex(R=>R.id===v.to)+1} <button data-route="${A}">Cancel</button></div>`).join("")||"No active routes",i.querySelectorAll("[data-route]").forEach(v=>v.onclick=()=>{de.removeTradeRoute(+v.dataset.route),o="",h()}))}return h}const Bg=Og();ot.onBattleFocus=Ng;let Dl=0;de.onBattle=s=>{ot.battleAlert(s),Lo.battle(),clearTimeout(Dl),Dl=setTimeout(()=>Lo.ambient(),24e3)};ot.onSelect=(s,e)=>{let t=de.getUnit(s);t&&(e||de.selected.clear(),t.team===0?e&&de.selected.has(s)?de.selected.delete(s):de.selected.add(s):de.selected.clear(),ot.refresh())};wg({canvas:Ii,camera:Cn,sim:de,ui:ot,net:Nt,controls:Vt});const kg=Rg({camera:Cn,controls:Vt,sim:de,ui:ot});function vc(){const s=Ii.clientWidth,e=Ii.clientHeight;sn.setSize(s,e,!1),Cn.aspect=s/Math.max(e,1),Cn.updateProjectionMatrix()}new ResizeObserver(vc).observe(Ii);vc();let Ll=performance.now(),Ul=0;function xc(s){var t;requestAnimationFrame(xc);let e=Math.min(.04,(s-Ll)/1e3);if(Ll=s,Ul+=e,kg.update(e),Tn){const n=Ai.clamp((s-Tn.start)/Tn.duration,0,1),i=n*n*(3-2*n);Cn.position.lerpVectors(Tn.fromPosition,Tn.toPosition,i),Vt.target.lerpVectors(Tn.fromTarget,Tn.toTarget,i),n>=1&&(Tn=null)}Vt.update(),Ig(e),de.update(e);for(const n of Zn){n.life-=e;const i=1-Math.max(0,n.life)/n.max;n.mesh.scale.setScalar(n.size*(.22+i*1.55));const r=n.mesh.userData.ring;r&&(r.scale.setScalar(.35+i*1.65),r.rotation.z+=e*2.8);const o=n.mesh.userData.sparks,a=n.mesh.userData.directions;if(o&&a){const c=o.geometry.attributes.position;for(let l=0;l<a.length;l++){const h=.7+i*(1.5+l%5*.22);c.setXYZ(l,a[l].x*h,a[l].y*h,a[l].z*h)}c.needsUpdate=!0}n.mesh.traverse(c=>{const l=c.material;l!=null&&l.transparent&&(l.userData.baseOpacity===void 0&&(l.userData.baseOpacity=l.opacity),l.opacity=Math.max(0,l.userData.baseOpacity*(1-i)))})}for(let n=Zn.length-1;n>=0;n--)Zn[n].life<=0&&(Zn[n].mesh.traverse(i=>{var r;(r=i.geometry)==null||r.dispose(),i.material&&(Array.isArray(i.material)?i.material.forEach(o=>o.dispose()):i.material.dispose())}),es.remove(Zn[n].mesh),Zn.splice(n,1));((t=Nt.ws)==null?void 0:t.readyState)===WebSocket.OPEN&&En&&s-Pl>200&&(Pl=s,Nt.send({kind:"snapshot",state:de.snapshot()})),sn.render(es,Cn),An.profile&&(No.textContent=Ug.update(e,sn,!0)),ot.refresh(),ot.refreshMission(),Bg(),document.querySelector("#clock").textContent=new Date(Ul*1e3).toISOString().substring(14,19)}requestAnimationFrame(xc);
