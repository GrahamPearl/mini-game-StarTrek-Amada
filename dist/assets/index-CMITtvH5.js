(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=t(i);fetch(i.href,r)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Wa="180",zn={ROTATE:0,DOLLY:1,PAN:2},Ai={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Uc=0,vo=1,Fc=2,Vl=1,Gl=2,bn=3,Wn=0,kt=1,It=2,Hn=0,Ci=1,xo=2,Mo=3,yo=4,Nc=5,ni=100,Oc=101,kc=102,Bc=103,zc=104,Hc=200,Vc=201,Gc=202,Wc=203,qr=204,Yr=205,jc=206,$c=207,Xc=208,qc=209,Yc=210,Kc=211,Zc=212,Jc=213,Qc=214,Kr=0,Zr=1,Jr=2,Di=3,Qr=4,ea=5,ta=6,na=7,Wl=0,eh=1,th=2,Vn=0,nh=1,ih=2,sh=3,jl=4,rh=5,ah=6,oh=7,$l=300,Li=301,Ii=302,ia=303,sa=304,er=306,Ys=1e3,wn=1001,ra=1002,qt=1003,lh=1004,_s=1005,Xt=1006,ar=1007,An=1008,pn=1009,Xl=1010,ql=1011,es=1012,ja=1013,ri=1014,Rn=1015,cs=1016,$a=1017,Xa=1018,ts=1020,Yl=35902,Kl=35899,Zl=1021,Jl=1022,an=1023,ns=1026,is=1027,Ql=1028,qa=1029,ec=1030,Ya=1031,Ka=1033,Ws=33776,js=33777,$s=33778,Xs=33779,aa=35840,oa=35841,la=35842,ca=35843,ha=36196,da=37492,ua=37496,fa=37808,pa=37809,ma=37810,ga=37811,_a=37812,va=37813,xa=37814,Ma=37815,ya=37816,Sa=37817,ba=37818,Ea=37819,Ta=37820,wa=37821,Aa=36492,Ra=36494,Ca=36495,Pa=36283,Da=36284,La=36285,Ia=36286,ch=3200,hh=3201,tc=0,dh=1,Bn="",Lt="srgb",Ui="srgb-linear",Ks="linear",tt="srgb",di=7680,So=519,uh=512,fh=513,ph=514,nc=515,mh=516,gh=517,_h=518,vh=519,bo=35044,Eo="300 es",dn=2e3,Zs=2001;class li{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const i=n[e];if(i!==void 0){const r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}}const Pt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let To=1234567;const Zi=Math.PI/180,ss=180/Math.PI;function Bi(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Pt[s&255]+Pt[s>>8&255]+Pt[s>>16&255]+Pt[s>>24&255]+"-"+Pt[e&255]+Pt[e>>8&255]+"-"+Pt[e>>16&15|64]+Pt[e>>24&255]+"-"+Pt[t&63|128]+Pt[t>>8&255]+"-"+Pt[t>>16&255]+Pt[t>>24&255]+Pt[n&255]+Pt[n>>8&255]+Pt[n>>16&255]+Pt[n>>24&255]).toLowerCase()}function je(s,e,t){return Math.max(e,Math.min(t,s))}function Za(s,e){return(s%e+e)%e}function xh(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Mh(s,e,t){return s!==e?(t-s)/(e-s):0}function Ji(s,e,t){return(1-t)*s+t*e}function yh(s,e,t,n){return Ji(s,e,1-Math.exp(-t*n))}function Sh(s,e=1){return e-Math.abs(Za(s,e*2)-e)}function bh(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Eh(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Th(s,e){return s+Math.floor(Math.random()*(e-s+1))}function wh(s,e){return s+Math.random()*(e-s)}function Ah(s){return s*(.5-Math.random())}function Rh(s){s!==void 0&&(To=s);let e=To+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Ch(s){return s*Zi}function Ph(s){return s*ss}function Dh(s){return(s&s-1)===0&&s!==0}function Lh(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Ih(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Uh(s,e,t,n,i){const r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),h=a((e+n)/2),d=r((e-n)/2),u=a((e-n)/2),p=r((n-e)/2),g=a((n-e)/2);switch(i){case"XYX":s.set(o*h,c*d,c*u,o*l);break;case"YZY":s.set(c*u,o*h,c*d,o*l);break;case"ZXZ":s.set(c*d,c*u,o*h,o*l);break;case"XZX":s.set(o*h,c*g,c*p,o*l);break;case"YXY":s.set(c*p,o*h,c*g,o*l);break;case"ZYZ":s.set(c*g,c*p,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function wi(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Ft(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const Gn={DEG2RAD:Zi,RAD2DEG:ss,generateUUID:Bi,clamp:je,euclideanModulo:Za,mapLinear:xh,inverseLerp:Mh,lerp:Ji,damp:yh,pingpong:Sh,smoothstep:bh,smootherstep:Eh,randInt:Th,randFloat:wh,randFloatSpread:Ah,seededRandom:Rh,degToRad:Ch,radToDeg:Ph,isPowerOfTwo:Dh,ceilPowerOfTwo:Lh,floorPowerOfTwo:Ih,setQuaternionFromProperEuler:Uh,normalize:Ft,denormalize:wi};class Ie{constructor(e=0,t=0){Ie.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ai{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let c=n[i+0],l=n[i+1],h=n[i+2],d=n[i+3];const u=r[a+0],p=r[a+1],g=r[a+2],_=r[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=d;return}if(o===1){e[t+0]=u,e[t+1]=p,e[t+2]=g,e[t+3]=_;return}if(d!==_||c!==u||l!==p||h!==g){let m=1-o;const f=c*u+l*p+h*g+d*_,x=f>=0?1:-1,b=1-f*f;if(b>Number.EPSILON){const T=Math.sqrt(b),A=Math.atan2(T,f*x);m=Math.sin(m*A)/T,o=Math.sin(o*A)/T}const v=o*x;if(c=c*m+u*v,l=l*m+p*v,h=h*m+g*v,d=d*m+_*v,m===1-o){const T=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=T,l*=T,h*=T,d*=T}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,r,a){const o=n[i],c=n[i+1],l=n[i+2],h=n[i+3],d=r[a],u=r[a+1],p=r[a+2],g=r[a+3];return e[t]=o*g+h*d+c*p-l*u,e[t+1]=c*g+h*u+l*d-o*p,e[t+2]=l*g+h*p+o*u-c*d,e[t+3]=h*g-o*d-c*u-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(i/2),d=o(r/2),u=c(n/2),p=c(i/2),g=c(r/2);switch(a){case"XYZ":this._x=u*h*d+l*p*g,this._y=l*p*d-u*h*g,this._z=l*h*g+u*p*d,this._w=l*h*d-u*p*g;break;case"YXZ":this._x=u*h*d+l*p*g,this._y=l*p*d-u*h*g,this._z=l*h*g-u*p*d,this._w=l*h*d+u*p*g;break;case"ZXY":this._x=u*h*d-l*p*g,this._y=l*p*d+u*h*g,this._z=l*h*g+u*p*d,this._w=l*h*d-u*p*g;break;case"ZYX":this._x=u*h*d-l*p*g,this._y=l*p*d+u*h*g,this._z=l*h*g-u*p*d,this._w=l*h*d+u*p*g;break;case"YZX":this._x=u*h*d+l*p*g,this._y=l*p*d+u*h*g,this._z=l*h*g-u*p*d,this._w=l*h*d-u*p*g;break;case"XZY":this._x=u*h*d-l*p*g,this._y=l*p*d-u*h*g,this._z=l*h*g+u*p*d,this._w=l*h*d+u*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],d=t[10],u=n+o+d;if(u>0){const p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(a-i)*p}else if(n>o&&n>d){const p=2*Math.sqrt(1+n-o-d);this._w=(h-c)/p,this._x=.25*p,this._y=(i+a)/p,this._z=(r+l)/p}else if(o>d){const p=2*Math.sqrt(1+o-n-d);this._w=(r-l)/p,this._x=(i+a)/p,this._y=.25*p,this._z=(c+h)/p}else{const p=2*Math.sqrt(1+d-n-o);this._w=(a-i)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(je(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+i*l-r*c,this._y=i*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-i*o,this._w=a*h-n*o-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,r=this._z,a=this._w;let o=a*e._w+n*e._x+i*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;const c=1-o*o;if(c<=Number.EPSILON){const p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*i+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,o),d=Math.sin((1-t)*h)/l,u=Math.sin(t*h)/l;return this._w=a*d+this._w*u,this._x=n*d+this._x*u,this._y=i*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class w{constructor(e=0,t=0,n=0){w.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(wo.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(wo.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*i-o*n),h=2*(o*t-r*i),d=2*(r*n-a*t);return this.x=t+c*l+a*d-o*h,this.y=n+c*h+o*l-r*d,this.z=i+c*d+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=i*c-r*o,this.y=r*a-n*c,this.z=n*o-i*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return or.copy(this).projectOnVector(e),this.sub(or)}reflect(e){return this.sub(or.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const or=new w,wo=new ai;class Ve{constructor(e,t,n,i,r,a,o,c,l){Ve.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,c,l)}set(e,t,n,i,r,a,o,c,l){const h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],d=n[7],u=n[2],p=n[5],g=n[8],_=i[0],m=i[3],f=i[6],x=i[1],b=i[4],v=i[7],T=i[2],A=i[5],P=i[8];return r[0]=a*_+o*x+c*T,r[3]=a*m+o*b+c*A,r[6]=a*f+o*v+c*P,r[1]=l*_+h*x+d*T,r[4]=l*m+h*b+d*A,r[7]=l*f+h*v+d*P,r[2]=u*_+p*x+g*T,r[5]=u*m+p*b+g*A,r[8]=u*f+p*v+g*P,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+i*r*l-i*a*c}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=h*a-o*l,u=o*c-h*r,p=l*r-a*c,g=t*d+n*u+i*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=d*_,e[1]=(i*l-h*n)*_,e[2]=(o*n-i*a)*_,e[3]=u*_,e[4]=(h*t-i*c)*_,e[5]=(i*r-o*t)*_,e[6]=p*_,e[7]=(n*c-l*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-i*l,i*c,-i*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(lr.makeScale(e,t)),this}rotate(e){return this.premultiply(lr.makeRotation(-e)),this}translate(e,t){return this.premultiply(lr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const lr=new Ve;function ic(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function rs(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Fh(){const s=rs("canvas");return s.style.display="block",s}const Ao={};function as(s){s in Ao||(Ao[s]=!0,console.warn(s))}function Nh(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const Ro=new Ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Co=new Ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Oh(){const s={enabled:!0,workingColorSpace:Ui,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===tt&&(i.r=Pn(i.r),i.g=Pn(i.g),i.b=Pn(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===tt&&(i.r=Pi(i.r),i.g=Pi(i.g),i.b=Pi(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Bn?Ks:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return as("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return as("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Ui]:{primaries:e,whitePoint:n,transfer:Ks,toXYZ:Ro,fromXYZ:Co,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Lt},outputColorSpaceConfig:{drawingBufferColorSpace:Lt}},[Lt]:{primaries:e,whitePoint:n,transfer:tt,toXYZ:Ro,fromXYZ:Co,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Lt}}}),s}const Ke=Oh();function Pn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Pi(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let ui;class kh{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ui===void 0&&(ui=rs("canvas")),ui.width=e.width,ui.height=e.height;const i=ui.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=ui}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=rs("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Pn(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Pn(t[n]/255)*255):t[n]=Pn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Bh=0;class Ja{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Bh++}),this.uuid=Bi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(cr(i[a].image)):r.push(cr(i[a]))}else r=cr(i);n.url=r}return t||(e.images[this.uuid]=n),n}}function cr(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?kh.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let zh=0;const hr=new w;class Rt extends li{constructor(e=Rt.DEFAULT_IMAGE,t=Rt.DEFAULT_MAPPING,n=wn,i=wn,r=Xt,a=An,o=an,c=pn,l=Rt.DEFAULT_ANISOTROPY,h=Bn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zh++}),this.uuid=Bi(),this.name="",this.source=new Ja(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Ie(0,0),this.repeat=new Ie(1,1),this.center=new Ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ve,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(hr).x}get height(){return this.source.getSize(hr).y}get depth(){return this.source.getSize(hr).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==$l)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ys:e.x=e.x-Math.floor(e.x);break;case wn:e.x=e.x<0?0:1;break;case ra:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ys:e.y=e.y-Math.floor(e.y);break;case wn:e.y=e.y<0?0:1;break;case ra:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Rt.DEFAULT_IMAGE=null;Rt.DEFAULT_MAPPING=$l;Rt.DEFAULT_ANISOTROPY=1;class it{constructor(e=0,t=0,n=0,i=1){it.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r;const c=e.elements,l=c[0],h=c[4],d=c[8],u=c[1],p=c[5],g=c[9],_=c[2],m=c[6],f=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const b=(l+1)/2,v=(p+1)/2,T=(f+1)/2,A=(h+u)/4,P=(d+_)/4,C=(g+m)/4;return b>v&&b>T?b<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(b),i=A/n,r=P/n):v>T?v<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(v),n=A/i,r=C/i):T<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(T),n=P/r,i=C/r),this.set(n,i,r,t),this}let x=Math.sqrt((m-g)*(m-g)+(d-_)*(d-_)+(u-h)*(u-h));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(d-_)/x,this.z=(u-h)/x,this.w=Math.acos((l+p+f-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this.w=je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this.w=je(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Hh extends li{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new it(0,0,e,t),this.scissorTest=!1,this.viewport=new it(0,0,e,t);const i={width:e,height:t,depth:n.depth},r=new Rt(i);this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:Xt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const i=Object.assign({},e.textures[t].image);this.textures[t].source=new Ja(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class oi extends Hh{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class sc extends Rt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=qt,this.minFilter=qt,this.wrapR=wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Vh extends Rt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=qt,this.minFilter=qt,this.wrapR=wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class zi{constructor(e=new w(1/0,1/0,1/0),t=new w(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(tn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(tn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=tn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,tn):tn.fromBufferAttribute(r,a),tn.applyMatrix4(e.matrixWorld),this.expandByPoint(tn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),vs.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),vs.copy(n.boundingBox)),vs.applyMatrix4(e.matrixWorld),this.union(vs)}const i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,tn),tn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Gi),xs.subVectors(this.max,Gi),fi.subVectors(e.a,Gi),pi.subVectors(e.b,Gi),mi.subVectors(e.c,Gi),In.subVectors(pi,fi),Un.subVectors(mi,pi),qn.subVectors(fi,mi);let t=[0,-In.z,In.y,0,-Un.z,Un.y,0,-qn.z,qn.y,In.z,0,-In.x,Un.z,0,-Un.x,qn.z,0,-qn.x,-In.y,In.x,0,-Un.y,Un.x,0,-qn.y,qn.x,0];return!dr(t,fi,pi,mi,xs)||(t=[1,0,0,0,1,0,0,0,1],!dr(t,fi,pi,mi,xs))?!1:(Ms.crossVectors(In,Un),t=[Ms.x,Ms.y,Ms.z],dr(t,fi,pi,mi,xs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,tn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(tn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(_n[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),_n[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),_n[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),_n[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),_n[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),_n[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),_n[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),_n[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(_n),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const _n=[new w,new w,new w,new w,new w,new w,new w,new w],tn=new w,vs=new zi,fi=new w,pi=new w,mi=new w,In=new w,Un=new w,qn=new w,Gi=new w,xs=new w,Ms=new w,Yn=new w;function dr(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Yn.fromArray(s,r);const o=i.x*Math.abs(Yn.x)+i.y*Math.abs(Yn.y)+i.z*Math.abs(Yn.z),c=e.dot(Yn),l=t.dot(Yn),h=n.dot(Yn);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}const Gh=new zi,Wi=new w,ur=new w;class hs{constructor(e=new w,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Gh.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Wi.subVectors(e,this.center);const t=Wi.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Wi,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ur.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Wi.copy(e.center).add(ur)),this.expandByPoint(Wi.copy(e.center).sub(ur))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const vn=new w,fr=new w,ys=new w,Fn=new w,pr=new w,Ss=new w,mr=new w;class ds{constructor(e=new w,t=new w(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,vn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=vn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(vn.copy(this.origin).addScaledVector(this.direction,t),vn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){fr.copy(e).add(t).multiplyScalar(.5),ys.copy(t).sub(e).normalize(),Fn.copy(this.origin).sub(fr);const r=e.distanceTo(t)*.5,a=-this.direction.dot(ys),o=Fn.dot(this.direction),c=-Fn.dot(ys),l=Fn.lengthSq(),h=Math.abs(1-a*a);let d,u,p,g;if(h>0)if(d=a*c-o,u=a*o-c,g=r*h,d>=0)if(u>=-g)if(u<=g){const _=1/h;d*=_,u*=_,p=d*(d+a*u+2*o)+u*(a*d+u+2*c)+l}else u=r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*c)+l;else u=-r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*c)+l;else u<=-g?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-c),r),p=-d*d+u*(u+2*c)+l):u<=g?(d=0,u=Math.min(Math.max(-r,-c),r),p=u*(u+2*c)+l):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-c),r),p=-d*d+u*(u+2*c)+l);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(fr).addScaledVector(ys,u),p}intersectSphere(e,t){vn.subVectors(e.center,this.origin);const n=vn.dot(this.direction),i=vn.dot(vn)-n*n,r=e.radius*e.radius;if(i>r)return null;const a=Math.sqrt(r-i),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,c;const l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,i=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,i=(e.min.x-u.x)*l),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),d>=0?(o=(e.min.z-u.z)*d,c=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,c=(e.min.z-u.z)*d),n>c||o>i)||((o>n||n!==n)&&(n=o),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,vn)!==null}intersectTriangle(e,t,n,i,r){pr.subVectors(t,e),Ss.subVectors(n,e),mr.crossVectors(pr,Ss);let a=this.direction.dot(mr),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Fn.subVectors(this.origin,e);const c=o*this.direction.dot(Ss.crossVectors(Fn,Ss));if(c<0)return null;const l=o*this.direction.dot(pr.cross(Fn));if(l<0||c+l>a)return null;const h=-o*Fn.dot(mr);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ht{constructor(e,t,n,i,r,a,o,c,l,h,d,u,p,g,_,m){ht.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,c,l,h,d,u,p,g,_,m)}set(e,t,n,i,r,a,o,c,l,h,d,u,p,g,_,m){const f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=i,f[1]=r,f[5]=a,f[9]=o,f[13]=c,f[2]=l,f[6]=h,f[10]=d,f[14]=u,f[3]=p,f[7]=g,f[11]=_,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ht().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/gi.setFromMatrixColumn(e,0).length(),r=1/gi.setFromMatrixColumn(e,1).length(),a=1/gi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){const u=a*h,p=a*d,g=o*h,_=o*d;t[0]=c*h,t[4]=-c*d,t[8]=l,t[1]=p+g*l,t[5]=u-_*l,t[9]=-o*c,t[2]=_-u*l,t[6]=g+p*l,t[10]=a*c}else if(e.order==="YXZ"){const u=c*h,p=c*d,g=l*h,_=l*d;t[0]=u+_*o,t[4]=g*o-p,t[8]=a*l,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=p*o-g,t[6]=_+u*o,t[10]=a*c}else if(e.order==="ZXY"){const u=c*h,p=c*d,g=l*h,_=l*d;t[0]=u-_*o,t[4]=-a*d,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*h,t[9]=_-u*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){const u=a*h,p=a*d,g=o*h,_=o*d;t[0]=c*h,t[4]=g*l-p,t[8]=u*l+_,t[1]=c*d,t[5]=_*l+u,t[9]=p*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){const u=a*c,p=a*l,g=o*c,_=o*l;t[0]=c*h,t[4]=_-u*d,t[8]=g*d+p,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=p*d+g,t[10]=u-_*d}else if(e.order==="XZY"){const u=a*c,p=a*l,g=o*c,_=o*l;t[0]=c*h,t[4]=-d,t[8]=l*h,t[1]=u*d+_,t[5]=a*h,t[9]=p*d-g,t[2]=g*d-p,t[6]=o*h,t[10]=_*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Wh,e,jh)}lookAt(e,t,n){const i=this.elements;return Wt.subVectors(e,t),Wt.lengthSq()===0&&(Wt.z=1),Wt.normalize(),Nn.crossVectors(n,Wt),Nn.lengthSq()===0&&(Math.abs(n.z)===1?Wt.x+=1e-4:Wt.z+=1e-4,Wt.normalize(),Nn.crossVectors(n,Wt)),Nn.normalize(),bs.crossVectors(Wt,Nn),i[0]=Nn.x,i[4]=bs.x,i[8]=Wt.x,i[1]=Nn.y,i[5]=bs.y,i[9]=Wt.y,i[2]=Nn.z,i[6]=bs.z,i[10]=Wt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],d=n[5],u=n[9],p=n[13],g=n[2],_=n[6],m=n[10],f=n[14],x=n[3],b=n[7],v=n[11],T=n[15],A=i[0],P=i[4],C=i[8],S=i[12],y=i[1],L=i[5],k=i[9],G=i[13],q=i[2],$=i[6],U=i[10],Y=i[14],z=i[3],J=i[7],se=i[11],ae=i[15];return r[0]=a*A+o*y+c*q+l*z,r[4]=a*P+o*L+c*$+l*J,r[8]=a*C+o*k+c*U+l*se,r[12]=a*S+o*G+c*Y+l*ae,r[1]=h*A+d*y+u*q+p*z,r[5]=h*P+d*L+u*$+p*J,r[9]=h*C+d*k+u*U+p*se,r[13]=h*S+d*G+u*Y+p*ae,r[2]=g*A+_*y+m*q+f*z,r[6]=g*P+_*L+m*$+f*J,r[10]=g*C+_*k+m*U+f*se,r[14]=g*S+_*G+m*Y+f*ae,r[3]=x*A+b*y+v*q+T*z,r[7]=x*P+b*L+v*$+T*J,r[11]=x*C+b*k+v*U+T*se,r[15]=x*S+b*G+v*Y+T*ae,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],d=e[6],u=e[10],p=e[14],g=e[3],_=e[7],m=e[11],f=e[15];return g*(+r*c*d-i*l*d-r*o*u+n*l*u+i*o*p-n*c*p)+_*(+t*c*p-t*l*u+r*a*u-i*a*p+i*l*h-r*c*h)+m*(+t*l*d-t*o*p-r*a*d+n*a*p+r*o*h-n*l*h)+f*(-i*o*h-t*c*d+t*o*u+i*a*d-n*a*u+n*c*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=e[9],u=e[10],p=e[11],g=e[12],_=e[13],m=e[14],f=e[15],x=d*m*l-_*u*l+_*c*p-o*m*p-d*c*f+o*u*f,b=g*u*l-h*m*l-g*c*p+a*m*p+h*c*f-a*u*f,v=h*_*l-g*d*l+g*o*p-a*_*p-h*o*f+a*d*f,T=g*d*c-h*_*c-g*o*u+a*_*u+h*o*m-a*d*m,A=t*x+n*b+i*v+r*T;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/A;return e[0]=x*P,e[1]=(_*u*r-d*m*r-_*i*p+n*m*p+d*i*f-n*u*f)*P,e[2]=(o*m*r-_*c*r+_*i*l-n*m*l-o*i*f+n*c*f)*P,e[3]=(d*c*r-o*u*r-d*i*l+n*u*l+o*i*p-n*c*p)*P,e[4]=b*P,e[5]=(h*m*r-g*u*r+g*i*p-t*m*p-h*i*f+t*u*f)*P,e[6]=(g*c*r-a*m*r-g*i*l+t*m*l+a*i*f-t*c*f)*P,e[7]=(a*u*r-h*c*r+h*i*l-t*u*l-a*i*p+t*c*p)*P,e[8]=v*P,e[9]=(g*d*r-h*_*r-g*n*p+t*_*p+h*n*f-t*d*f)*P,e[10]=(a*_*r-g*o*r+g*n*l-t*_*l-a*n*f+t*o*f)*P,e[11]=(h*o*r-a*d*r-h*n*l+t*d*l+a*n*p-t*o*p)*P,e[12]=T*P,e[13]=(h*_*i-g*d*i+g*n*u-t*_*u-h*n*m+t*d*m)*P,e[14]=(g*o*i-a*_*i-g*n*c+t*_*c+a*n*m-t*o*m)*P,e[15]=(a*d*i-h*o*i+h*n*c-t*d*c-a*n*u+t*o*u)*P,this}scale(e){const t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-i*c,l*c+i*o,0,l*o+i*c,h*o+n,h*c-i*a,0,l*c-i*o,h*c+i*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,d=o+o,u=r*l,p=r*h,g=r*d,_=a*h,m=a*d,f=o*d,x=c*l,b=c*h,v=c*d,T=n.x,A=n.y,P=n.z;return i[0]=(1-(_+f))*T,i[1]=(p+v)*T,i[2]=(g-b)*T,i[3]=0,i[4]=(p-v)*A,i[5]=(1-(u+f))*A,i[6]=(m+x)*A,i[7]=0,i[8]=(g+b)*P,i[9]=(m-x)*P,i[10]=(1-(u+_))*P,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let r=gi.set(i[0],i[1],i[2]).length();const a=gi.set(i[4],i[5],i[6]).length(),o=gi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],nn.copy(this);const l=1/r,h=1/a,d=1/o;return nn.elements[0]*=l,nn.elements[1]*=l,nn.elements[2]*=l,nn.elements[4]*=h,nn.elements[5]*=h,nn.elements[6]*=h,nn.elements[8]*=d,nn.elements[9]*=d,nn.elements[10]*=d,t.setFromRotationMatrix(nn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,i,r,a,o=dn,c=!1){const l=this.elements,h=2*r/(t-e),d=2*r/(n-i),u=(t+e)/(t-e),p=(n+i)/(n-i);let g,_;if(c)g=r/(a-r),_=a*r/(a-r);else if(o===dn)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Zs)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=dn,c=!1){const l=this.elements,h=2/(t-e),d=2/(n-i),u=-(t+e)/(t-e),p=-(n+i)/(n-i);let g,_;if(c)g=1/(a-r),_=a/(a-r);else if(o===dn)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===Zs)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=d,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const gi=new w,nn=new ht,Wh=new w(0,0,0),jh=new w(1,1,1),Nn=new w,bs=new w,Wt=new w,Po=new ht,Do=new ai;class mn{constructor(e=0,t=0,n=0,i=mn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,r=i[0],a=i[4],o=i[8],c=i[1],l=i[5],h=i[9],d=i[2],u=i[6],p=i[10];switch(t){case"XYZ":this._y=Math.asin(je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-je(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(je(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-je(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(je(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Po.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Po,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Do.setFromEuler(this),this.setFromQuaternion(Do,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}mn.DEFAULT_ORDER="XYZ";class Qa{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let $h=0;const Lo=new w,_i=new ai,xn=new ht,Es=new w,ji=new w,Xh=new w,qh=new ai,Io=new w(1,0,0),Uo=new w(0,1,0),Fo=new w(0,0,1),No={type:"added"},Yh={type:"removed"},vi={type:"childadded",child:null},gr={type:"childremoved",child:null};class yt extends li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$h++}),this.uuid=Bi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=yt.DEFAULT_UP.clone();const e=new w,t=new mn,n=new ai,i=new w(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ht},normalMatrix:{value:new Ve}}),this.matrix=new ht,this.matrixWorld=new ht,this.matrixAutoUpdate=yt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Qa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return _i.setFromAxisAngle(e,t),this.quaternion.multiply(_i),this}rotateOnWorldAxis(e,t){return _i.setFromAxisAngle(e,t),this.quaternion.premultiply(_i),this}rotateX(e){return this.rotateOnAxis(Io,e)}rotateY(e){return this.rotateOnAxis(Uo,e)}rotateZ(e){return this.rotateOnAxis(Fo,e)}translateOnAxis(e,t){return Lo.copy(e).applyQuaternion(this.quaternion),this.position.add(Lo.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Io,e)}translateY(e){return this.translateOnAxis(Uo,e)}translateZ(e){return this.translateOnAxis(Fo,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(xn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Es.copy(e):Es.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),ji.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xn.lookAt(ji,Es,this.up):xn.lookAt(Es,ji,this.up),this.quaternion.setFromRotationMatrix(xn),i&&(xn.extractRotation(i.matrixWorld),_i.setFromRotationMatrix(xn),this.quaternion.premultiply(_i.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(No),vi.child=e,this.dispatchEvent(vi),vi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Yh),gr.child=e,this.dispatchEvent(gr),gr.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),xn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),xn.multiply(e.parent.matrixWorld)),e.applyMatrix4(xn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(No),vi.child=e,this.dispatchEvent(vi),vi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ji,e,Xh),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ji,qh,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const d=c[l];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];i.animations.push(r(e.animations,c))}}if(t){const o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){const c=[];for(const l in o){const h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}yt.DEFAULT_UP=new w(0,1,0);yt.DEFAULT_MATRIX_AUTO_UPDATE=!0;yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const sn=new w,Mn=new w,_r=new w,yn=new w,xi=new w,Mi=new w,Oo=new w,vr=new w,xr=new w,Mr=new w,yr=new it,Sr=new it,br=new it;class rn{constructor(e=new w,t=new w,n=new w){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),sn.subVectors(e,t),i.cross(sn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){sn.subVectors(i,t),Mn.subVectors(n,t),_r.subVectors(e,t);const a=sn.dot(sn),o=sn.dot(Mn),c=sn.dot(_r),l=Mn.dot(Mn),h=Mn.dot(_r),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;const u=1/d,p=(l*c-o*h)*u,g=(a*h-o*c)*u;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,yn)===null?!1:yn.x>=0&&yn.y>=0&&yn.x+yn.y<=1}static getInterpolation(e,t,n,i,r,a,o,c){return this.getBarycoord(e,t,n,i,yn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,yn.x),c.addScaledVector(a,yn.y),c.addScaledVector(o,yn.z),c)}static getInterpolatedAttribute(e,t,n,i,r,a){return yr.setScalar(0),Sr.setScalar(0),br.setScalar(0),yr.fromBufferAttribute(e,t),Sr.fromBufferAttribute(e,n),br.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(yr,r.x),a.addScaledVector(Sr,r.y),a.addScaledVector(br,r.z),a}static isFrontFacing(e,t,n,i){return sn.subVectors(n,t),Mn.subVectors(e,t),sn.cross(Mn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return sn.subVectors(this.c,this.b),Mn.subVectors(this.a,this.b),sn.cross(Mn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return rn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return rn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return rn.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return rn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return rn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,r=this.c;let a,o;xi.subVectors(i,n),Mi.subVectors(r,n),vr.subVectors(e,n);const c=xi.dot(vr),l=Mi.dot(vr);if(c<=0&&l<=0)return t.copy(n);xr.subVectors(e,i);const h=xi.dot(xr),d=Mi.dot(xr);if(h>=0&&d<=h)return t.copy(i);const u=c*d-h*l;if(u<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(n).addScaledVector(xi,a);Mr.subVectors(e,r);const p=xi.dot(Mr),g=Mi.dot(Mr);if(g>=0&&p<=g)return t.copy(r);const _=p*l-c*g;if(_<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(Mi,o);const m=h*g-p*d;if(m<=0&&d-h>=0&&p-g>=0)return Oo.subVectors(r,i),o=(d-h)/(d-h+(p-g)),t.copy(i).addScaledVector(Oo,o);const f=1/(m+_+u);return a=_*f,o=u*f,t.copy(n).addScaledVector(xi,a).addScaledVector(Mi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const rc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},On={h:0,s:0,l:0},Ts={h:0,s:0,l:0};function Er(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class Ne{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Lt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ke.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=Ke.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ke.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=Ke.workingColorSpace){if(e=Za(e,1),t=je(t,0,1),n=je(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Er(a,r,e+1/3),this.g=Er(a,r,e),this.b=Er(a,r,e-1/3)}return Ke.colorSpaceToWorking(this,i),this}setStyle(e,t=Lt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Lt){const n=rc[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Pn(e.r),this.g=Pn(e.g),this.b=Pn(e.b),this}copyLinearToSRGB(e){return this.r=Pi(e.r),this.g=Pi(e.g),this.b=Pi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Lt){return Ke.workingToColorSpace(Dt.copy(this),e),Math.round(je(Dt.r*255,0,255))*65536+Math.round(je(Dt.g*255,0,255))*256+Math.round(je(Dt.b*255,0,255))}getHexString(e=Lt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ke.workingColorSpace){Ke.workingToColorSpace(Dt.copy(this),t);const n=Dt.r,i=Dt.g,r=Dt.b,a=Math.max(n,i,r),o=Math.min(n,i,r);let c,l;const h=(o+a)/2;if(o===a)c=0,l=0;else{const d=a-o;switch(l=h<=.5?d/(a+o):d/(2-a-o),a){case n:c=(i-r)/d+(i<r?6:0);break;case i:c=(r-n)/d+2;break;case r:c=(n-i)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Ke.workingColorSpace){return Ke.workingToColorSpace(Dt.copy(this),t),e.r=Dt.r,e.g=Dt.g,e.b=Dt.b,e}getStyle(e=Lt){Ke.workingToColorSpace(Dt.copy(this),e);const t=Dt.r,n=Dt.g,i=Dt.b;return e!==Lt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(On),this.setHSL(On.h+e,On.s+t,On.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(On),e.getHSL(Ts);const n=Ji(On.h,Ts.h,t),i=Ji(On.s,Ts.s,t),r=Ji(On.l,Ts.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Dt=new Ne;Ne.NAMES=rc;let Kh=0;class ci extends li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Kh++}),this.uuid=Bi(),this.name="",this.type="Material",this.blending=Ci,this.side=Wn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=qr,this.blendDst=Yr,this.blendEquation=ni,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ne(0,0,0),this.blendAlpha=0,this.depthFunc=Di,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=So,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=di,this.stencilZFail=di,this.stencilZPass=di,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ci&&(n.blending=this.blending),this.side!==Wn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==qr&&(n.blendSrc=this.blendSrc),this.blendDst!==Yr&&(n.blendDst=this.blendDst),this.blendEquation!==ni&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Di&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==So&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==di&&(n.stencilFail=this.stencilFail),this.stencilZFail!==di&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==di&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(t){const r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class mt extends ci{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=Wl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Mt=new w,ws=new Ie;let Zh=0;class un{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Zh++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=bo,this.updateRanges=[],this.gpuType=Rn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ws.fromBufferAttribute(this,t),ws.applyMatrix3(e),this.setXY(t,ws.x,ws.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Mt.fromBufferAttribute(this,t),Mt.applyMatrix3(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Mt.fromBufferAttribute(this,t),Mt.applyMatrix4(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Mt.fromBufferAttribute(this,t),Mt.applyNormalMatrix(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Mt.fromBufferAttribute(this,t),Mt.transformDirection(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=wi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ft(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=wi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ft(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=wi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ft(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=wi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ft(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=wi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ft(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ft(t,this.array),n=Ft(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Ft(t,this.array),n=Ft(n,this.array),i=Ft(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=Ft(t,this.array),n=Ft(n,this.array),i=Ft(i,this.array),r=Ft(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==bo&&(e.usage=this.usage),e}}class ac extends un{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class oc extends un{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Xe extends un{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Jh=0;const Jt=new ht,Tr=new yt,yi=new w,jt=new zi,$i=new zi,wt=new w;class xt extends li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Jh++}),this.uuid=Bi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ic(e)?oc:ac)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Ve().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Jt.makeRotationFromQuaternion(e),this.applyMatrix4(Jt),this}rotateX(e){return Jt.makeRotationX(e),this.applyMatrix4(Jt),this}rotateY(e){return Jt.makeRotationY(e),this.applyMatrix4(Jt),this}rotateZ(e){return Jt.makeRotationZ(e),this.applyMatrix4(Jt),this}translate(e,t,n){return Jt.makeTranslation(e,t,n),this.applyMatrix4(Jt),this}scale(e,t,n){return Jt.makeScale(e,t,n),this.applyMatrix4(Jt),this}lookAt(e){return Tr.lookAt(e),Tr.updateMatrix(),this.applyMatrix4(Tr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(yi).negate(),this.translate(yi.x,yi.y,yi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,r=e.length;i<r;i++){const a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Xe(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new w(-1/0,-1/0,-1/0),new w(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const r=t[n];jt.setFromBufferAttribute(r),this.morphTargetsRelative?(wt.addVectors(this.boundingBox.min,jt.min),this.boundingBox.expandByPoint(wt),wt.addVectors(this.boundingBox.max,jt.max),this.boundingBox.expandByPoint(wt)):(this.boundingBox.expandByPoint(jt.min),this.boundingBox.expandByPoint(jt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new w,1/0);return}if(e){const n=this.boundingSphere.center;if(jt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];$i.setFromBufferAttribute(o),this.morphTargetsRelative?(wt.addVectors(jt.min,$i.min),jt.expandByPoint(wt),wt.addVectors(jt.max,$i.max),jt.expandByPoint(wt)):(jt.expandByPoint($i.min),jt.expandByPoint($i.max))}jt.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)wt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(wt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)wt.fromBufferAttribute(o,l),c&&(yi.fromBufferAttribute(e,l),wt.add(yi)),i=Math.max(i,n.distanceToSquared(wt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new un(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let C=0;C<n.count;C++)o[C]=new w,c[C]=new w;const l=new w,h=new w,d=new w,u=new Ie,p=new Ie,g=new Ie,_=new w,m=new w;function f(C,S,y){l.fromBufferAttribute(n,C),h.fromBufferAttribute(n,S),d.fromBufferAttribute(n,y),u.fromBufferAttribute(r,C),p.fromBufferAttribute(r,S),g.fromBufferAttribute(r,y),h.sub(l),d.sub(l),p.sub(u),g.sub(u);const L=1/(p.x*g.y-g.x*p.y);isFinite(L)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(L),m.copy(d).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(L),o[C].add(_),o[S].add(_),o[y].add(_),c[C].add(m),c[S].add(m),c[y].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let C=0,S=x.length;C<S;++C){const y=x[C],L=y.start,k=y.count;for(let G=L,q=L+k;G<q;G+=3)f(e.getX(G+0),e.getX(G+1),e.getX(G+2))}const b=new w,v=new w,T=new w,A=new w;function P(C){T.fromBufferAttribute(i,C),A.copy(T);const S=o[C];b.copy(S),b.sub(T.multiplyScalar(T.dot(S))).normalize(),v.crossVectors(A,S);const L=v.dot(c[C])<0?-1:1;a.setXYZW(C,b.x,b.y,b.z,L)}for(let C=0,S=x.length;C<S;++C){const y=x[C],L=y.start,k=y.count;for(let G=L,q=L+k;G<q;G+=3)P(e.getX(G+0)),P(e.getX(G+1)),P(e.getX(G+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new un(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);const i=new w,r=new w,a=new w,o=new w,c=new w,l=new w,h=new w,d=new w;if(e)for(let u=0,p=e.count;u<p;u+=3){const g=e.getX(u+0),_=e.getX(u+1),m=e.getX(u+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),h.subVectors(a,r),d.subVectors(i,r),h.cross(d),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,p=t.count;u<p;u+=3)i.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),d.subVectors(i,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)wt.fromBufferAttribute(e,t),wt.normalize(),e.setXYZ(t,wt.x,wt.y,wt.z)}toNonIndexed(){function e(o,c){const l=o.array,h=o.itemSize,d=o.normalized,u=new l.constructor(c.length*h);let p=0,g=0;for(let _=0,m=c.length;_<m;_++){o.isInterleavedBufferAttribute?p=c[_]*o.data.stride+o.offset:p=c[_]*h;for(let f=0;f<h;f++)u[g++]=l[p++]}return new un(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new xt,n=this.index.array,i=this.attributes;for(const o in i){const c=i[o],l=e(c,n);t.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let h=0,d=l.length;h<d;h++){const u=l[h],p=e(u,n);c.push(p)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const i={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){const p=l[d];h.push(p.toJSON(e.data))}h.length>0&&(i[c]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const i=e.attributes;for(const l in i){const h=i[l];this.setAttribute(l,h.clone(t))}const r=e.morphAttributes;for(const l in r){const h=[],d=r[l];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let l=0,h=a.length;l<h;l++){const d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ko=new ht,Kn=new ds,As=new hs,Bo=new w,Rs=new w,Cs=new w,Ps=new w,wr=new w,Ds=new w,zo=new w,Ls=new w;class Le extends yt{constructor(e=new xt,t=new mt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const o=this.morphTargetInfluences;if(r&&o){Ds.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=o[c],d=r[c];h!==0&&(wr.fromBufferAttribute(d,e),a?Ds.addScaledVector(wr,h):Ds.addScaledVector(wr.sub(t),h))}t.add(Ds)}return t}raycast(e,t){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),As.copy(n.boundingSphere),As.applyMatrix4(r),Kn.copy(e.ray).recast(e.near),!(As.containsPoint(Kn.origin)===!1&&(Kn.intersectSphere(As,Bo)===null||Kn.origin.distanceToSquared(Bo)>(e.far-e.near)**2))&&(ko.copy(r).invert(),Kn.copy(e.ray).applyMatrix4(ko),!(n.boundingBox!==null&&Kn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Kn)))}_computeIntersections(e,t,n){let i;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=u.length;g<_;g++){const m=u[g],f=a[m.materialIndex],x=Math.max(m.start,p.start),b=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let v=x,T=b;v<T;v+=3){const A=o.getX(v),P=o.getX(v+1),C=o.getX(v+2);i=Is(this,f,e,n,l,h,d,A,P,C),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const g=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let m=g,f=_;m<f;m+=3){const x=o.getX(m),b=o.getX(m+1),v=o.getX(m+2);i=Is(this,a,e,n,l,h,d,x,b,v),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,_=u.length;g<_;g++){const m=u[g],f=a[m.materialIndex],x=Math.max(m.start,p.start),b=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let v=x,T=b;v<T;v+=3){const A=v,P=v+1,C=v+2;i=Is(this,f,e,n,l,h,d,A,P,C),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const g=Math.max(0,p.start),_=Math.min(c.count,p.start+p.count);for(let m=g,f=_;m<f;m+=3){const x=m,b=m+1,v=m+2;i=Is(this,a,e,n,l,h,d,x,b,v),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}}function Qh(s,e,t,n,i,r,a,o){let c;if(e.side===kt?c=n.intersectTriangle(a,r,i,!0,o):c=n.intersectTriangle(i,r,a,e.side===Wn,o),c===null)return null;Ls.copy(o),Ls.applyMatrix4(s.matrixWorld);const l=t.ray.origin.distanceTo(Ls);return l<t.near||l>t.far?null:{distance:l,point:Ls.clone(),object:s}}function Is(s,e,t,n,i,r,a,o,c,l){s.getVertexPosition(o,Rs),s.getVertexPosition(c,Cs),s.getVertexPosition(l,Ps);const h=Qh(s,e,t,n,Rs,Cs,Ps,zo);if(h){const d=new w;rn.getBarycoord(zo,Rs,Cs,Ps,d),i&&(h.uv=rn.getInterpolatedAttribute(i,o,c,l,d,new Ie)),r&&(h.uv1=rn.getInterpolatedAttribute(r,o,c,l,d,new Ie)),a&&(h.normal=rn.getInterpolatedAttribute(a,o,c,l,d,new w),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:c,c:l,normal:new w,materialIndex:0};rn.getNormal(Rs,Cs,Ps,u.normal),h.face=u,h.barycoord=d}return h}class Qe extends xt{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};const o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],h=[],d=[];let u=0,p=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,i,a,2),g("x","z","y",1,-1,e,n,-t,i,a,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new Xe(l,3)),this.setAttribute("normal",new Xe(h,3)),this.setAttribute("uv",new Xe(d,2));function g(_,m,f,x,b,v,T,A,P,C,S){const y=v/P,L=T/C,k=v/2,G=T/2,q=A/2,$=P+1,U=C+1;let Y=0,z=0;const J=new w;for(let se=0;se<U;se++){const ae=se*L-G;for(let ve=0;ve<$;ve++){const ge=ve*y-k;J[_]=ge*x,J[m]=ae*b,J[f]=q,l.push(J.x,J.y,J.z),J[_]=0,J[m]=0,J[f]=A>0?1:-1,h.push(J.x,J.y,J.z),d.push(ve/P),d.push(1-se/C),Y+=1}}for(let se=0;se<C;se++)for(let ae=0;ae<P;ae++){const ve=u+ae+$*se,ge=u+ae+$*(se+1),pe=u+(ae+1)+$*(se+1),le=u+(ae+1)+$*se;c.push(ve,ge,le),c.push(ge,pe,le),z+=6}o.addGroup(p,z,S),p+=z,u+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qe(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Fi(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Nt(s){const e={};for(let t=0;t<s.length;t++){const n=Fi(s[t]);for(const i in n)e[i]=n[i]}return e}function ed(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function lc(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ke.workingColorSpace}const td={clone:Fi,merge:Nt};var nd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,id=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class jn extends ci{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=nd,this.fragmentShader=id,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Fi(e.uniforms),this.uniformsGroups=ed(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class cc extends yt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ht,this.projectionMatrix=new ht,this.projectionMatrixInverse=new ht,this.coordinateSystem=dn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const kn=new w,Ho=new Ie,Vo=new Ie;class $t extends cc{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ss*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Zi*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ss*2*Math.atan(Math.tan(Zi*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){kn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(kn.x,kn.y).multiplyScalar(-e/kn.z),kn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(kn.x,kn.y).multiplyScalar(-e/kn.z)}getViewSize(e,t){return this.getViewBounds(e,Ho,Vo),t.subVectors(Vo,Ho)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Zi*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*i/c,t-=a.offsetY*n/l,i*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Si=-90,bi=1;class sd extends yt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new $t(Si,bi,e,t);i.layers=this.layers,this.add(i);const r=new $t(Si,bi,e,t);r.layers=this.layers,this.add(r);const a=new $t(Si,bi,e,t);a.layers=this.layers,this.add(a);const o=new $t(Si,bi,e,t);o.layers=this.layers,this.add(o);const c=new $t(Si,bi,e,t);c.layers=this.layers,this.add(c);const l=new $t(Si,bi,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,c]=t;for(const l of t)this.remove(l);if(e===dn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Zs)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(d,u,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class hc extends Rt{constructor(e=[],t=Li,n,i,r,a,o,c,l,h){super(e,t,n,i,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class rd extends oi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new hc(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Qe(5,5,5),r=new jn({name:"CubemapFromEquirect",uniforms:Fi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:kt,blending:Hn});r.uniforms.tEquirect.value=t;const a=new Le(i,r),o=t.minFilter;return t.minFilter===An&&(t.minFilter=Xt),new sd(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}}class vt extends yt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const ad={type:"move"};class Ar{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new w,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new w),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new w,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new w),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(const _ of e.hand.values()){const m=t.getJointPose(_,n),f=this._getHandJoint(l,_);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,g=.005;l.inputState.pinching&&u>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ad)))}return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new vt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class eo{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ne(e),this.density=t}clone(){return new eo(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class od extends yt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mn,this.environmentIntensity=1,this.environmentRotation=new mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class ld extends Rt{constructor(e=null,t=1,n=1,i,r,a,o,c,l=qt,h=qt,d,u){super(null,a,o,c,l,h,i,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Rr=new w,cd=new w,hd=new Ve;class Qt{constructor(e=new w(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=Rr.subVectors(n,t).cross(cd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Rr),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||hd.getNormalMatrix(e),i=this.coplanarPoint(Rr).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Zn=new hs,dd=new Ie(.5,.5),Us=new w;class to{constructor(e=new Qt,t=new Qt,n=new Qt,i=new Qt,r=new Qt,a=new Qt){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=dn,n=!1){const i=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],d=r[5],u=r[6],p=r[7],g=r[8],_=r[9],m=r[10],f=r[11],x=r[12],b=r[13],v=r[14],T=r[15];if(i[0].setComponents(l-a,p-h,f-g,T-x).normalize(),i[1].setComponents(l+a,p+h,f+g,T+x).normalize(),i[2].setComponents(l+o,p+d,f+_,T+b).normalize(),i[3].setComponents(l-o,p-d,f-_,T-b).normalize(),n)i[4].setComponents(c,u,m,v).normalize(),i[5].setComponents(l-c,p-u,f-m,T-v).normalize();else if(i[4].setComponents(l-c,p-u,f-m,T-v).normalize(),t===dn)i[5].setComponents(l+c,p+u,f+m,T+v).normalize();else if(t===Zs)i[5].setComponents(c,u,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Zn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Zn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Zn)}intersectsSprite(e){Zn.center.set(0,0,0);const t=dd.distanceTo(e.center);return Zn.radius=.7071067811865476+t,Zn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Zn)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(Us.x=i.normal.x>0?e.max.x:e.min.x,Us.y=i.normal.y>0?e.max.y:e.min.y,Us.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Us)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class no extends ci{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ne(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Js=new w,Qs=new w,Go=new ht,Xi=new ds,Fs=new hs,Cr=new w,Wo=new w;class dc extends yt{constructor(e=new xt,t=new no){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Js.fromBufferAttribute(t,i-1),Qs.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Js.distanceTo(Qs);e.setAttribute("lineDistance",new Xe(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Fs.copy(n.boundingSphere),Fs.applyMatrix4(i),Fs.radius+=r,e.ray.intersectsSphere(Fs)===!1)return;Go.copy(i).invert(),Xi.copy(e.ray).applyMatrix4(Go);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){const p=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let _=p,m=g-1;_<m;_+=l){const f=h.getX(_),x=h.getX(_+1),b=Ns(this,e,Xi,c,f,x,_);b&&t.push(b)}if(this.isLineLoop){const _=h.getX(g-1),m=h.getX(p),f=Ns(this,e,Xi,c,_,m,g-1);f&&t.push(f)}}else{const p=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let _=p,m=g-1;_<m;_+=l){const f=Ns(this,e,Xi,c,_,_+1,_);f&&t.push(f)}if(this.isLineLoop){const _=Ns(this,e,Xi,c,g-1,p,g-1);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Ns(s,e,t,n,i,r,a){const o=s.geometry.attributes.position;if(Js.fromBufferAttribute(o,i),Qs.fromBufferAttribute(o,r),t.distanceSqToSegment(Js,Qs,Cr,Wo)>n)return;Cr.applyMatrix4(s.matrixWorld);const l=e.ray.origin.distanceTo(Cr);if(!(l<e.near||l>e.far))return{distance:l,point:Wo.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}const jo=new w,$o=new w;class ud extends dc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)jo.fromBufferAttribute(t,i),$o.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+jo.distanceTo($o);e.setAttribute("lineDistance",new Xe(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class io extends ci{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ne(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Xo=new ht,Ua=new ds,Os=new hs,ks=new w;class uc extends yt{constructor(e=new xt,t=new io){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Os.copy(n.boundingSphere),Os.applyMatrix4(i),Os.radius+=r,e.ray.intersectsSphere(Os)===!1)return;Xo.copy(i).invert(),Ua.copy(e.ray).applyMatrix4(Xo);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,d=n.attributes.position;if(l!==null){const u=Math.max(0,a.start),p=Math.min(l.count,a.start+a.count);for(let g=u,_=p;g<_;g++){const m=l.getX(g);ks.fromBufferAttribute(d,m),qo(ks,m,c,i,e,t,this)}}else{const u=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let g=u,_=p;g<_;g++)ks.fromBufferAttribute(d,g),qo(ks,g,c,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function qo(s,e,t,n,i,r,a){const o=Ua.distanceSqToPoint(s);if(o<t){const c=new w;Ua.closestPointToPoint(s,c),c.applyMatrix4(n);const l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class fc extends Rt{constructor(e,t,n,i,r,a,o,c,l){super(e,t,n,i,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class pc extends Rt{constructor(e,t,n=ri,i,r,a,o=qt,c=qt,l,h=ns,d=1){if(h!==ns&&h!==is)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:e,height:t,depth:d};super(u,i,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ja(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class mc extends Rt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class so extends xt{constructor(e=1,t=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:i,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));const a=[],o=[],c=[],l=[],h=t/2,d=Math.PI/2*e,u=t,p=2*d+u,g=n*2+r,_=i+1,m=new w,f=new w;for(let x=0;x<=g;x++){let b=0,v=0,T=0,A=0;if(x<=n){const S=x/n,y=S*Math.PI/2;v=-h-e*Math.cos(y),T=e*Math.sin(y),A=-e*Math.cos(y),b=S*d}else if(x<=n+r){const S=(x-n)/r;v=-h+S*t,T=e,A=0,b=d+S*u}else{const S=(x-n-r)/n,y=S*Math.PI/2;v=h+e*Math.sin(y),T=e*Math.cos(y),A=e*Math.sin(y),b=d+u+S*d}const P=Math.max(0,Math.min(1,b/p));let C=0;x===0?C=.5/i:x===g&&(C=-.5/i);for(let S=0;S<=i;S++){const y=S/i,L=y*Math.PI*2,k=Math.sin(L),G=Math.cos(L);f.x=-T*G,f.y=v,f.z=T*k,o.push(f.x,f.y,f.z),m.set(-T*G,A,T*k),m.normalize(),c.push(m.x,m.y,m.z),l.push(y+C,P)}if(x>0){const S=(x-1)*_;for(let y=0;y<i;y++){const L=S+y,k=S+y+1,G=x*_+y,q=x*_+y+1;a.push(L,k,G),a.push(k,q,G)}}}this.setIndex(a),this.setAttribute("position",new Xe(o,3)),this.setAttribute("normal",new Xe(c,3)),this.setAttribute("uv",new Xe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new so(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class tr extends xt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);const r=[],a=[],o=[],c=[],l=new w,h=new Ie;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){const p=n+d/t*i;l.x=e*Math.cos(p),l.y=e*Math.sin(p),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,c.push(h.x,h.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Xe(a,3)),this.setAttribute("normal",new Xe(o,3)),this.setAttribute("uv",new Xe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new tr(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class At extends xt{constructor(e=1,t=1,n=1,i=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const l=this;i=Math.floor(i),r=Math.floor(r);const h=[],d=[],u=[],p=[];let g=0;const _=[],m=n/2;let f=0;x(),a===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Xe(d,3)),this.setAttribute("normal",new Xe(u,3)),this.setAttribute("uv",new Xe(p,2));function x(){const v=new w,T=new w;let A=0;const P=(t-e)/n;for(let C=0;C<=r;C++){const S=[],y=C/r,L=y*(t-e)+e;for(let k=0;k<=i;k++){const G=k/i,q=G*c+o,$=Math.sin(q),U=Math.cos(q);T.x=L*$,T.y=-y*n+m,T.z=L*U,d.push(T.x,T.y,T.z),v.set($,P,U).normalize(),u.push(v.x,v.y,v.z),p.push(G,1-y),S.push(g++)}_.push(S)}for(let C=0;C<i;C++)for(let S=0;S<r;S++){const y=_[S][C],L=_[S+1][C],k=_[S+1][C+1],G=_[S][C+1];(e>0||S!==0)&&(h.push(y,L,G),A+=3),(t>0||S!==r-1)&&(h.push(L,k,G),A+=3)}l.addGroup(f,A,0),f+=A}function b(v){const T=g,A=new Ie,P=new w;let C=0;const S=v===!0?e:t,y=v===!0?1:-1;for(let k=1;k<=i;k++)d.push(0,m*y,0),u.push(0,y,0),p.push(.5,.5),g++;const L=g;for(let k=0;k<=i;k++){const q=k/i*c+o,$=Math.cos(q),U=Math.sin(q);P.x=S*U,P.y=m*y,P.z=S*$,d.push(P.x,P.y,P.z),u.push(0,y,0),A.x=$*.5+.5,A.y=U*.5*y+.5,p.push(A.x,A.y),g++}for(let k=0;k<i;k++){const G=T+k,q=L+k;v===!0?h.push(q,q+1,G):h.push(q+1,q,G),C+=3}l.addGroup(f,C,v===!0?1:2),f+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new At(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ni extends At{constructor(e=1,t=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new Ni(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class us extends xt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};const r=[],a=[];o(i),l(n),h(),this.setAttribute("position",new Xe(r,3)),this.setAttribute("normal",new Xe(r.slice(),3)),this.setAttribute("uv",new Xe(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(x){const b=new w,v=new w,T=new w;for(let A=0;A<t.length;A+=3)p(t[A+0],b),p(t[A+1],v),p(t[A+2],T),c(b,v,T,x)}function c(x,b,v,T){const A=T+1,P=[];for(let C=0;C<=A;C++){P[C]=[];const S=x.clone().lerp(v,C/A),y=b.clone().lerp(v,C/A),L=A-C;for(let k=0;k<=L;k++)k===0&&C===A?P[C][k]=S:P[C][k]=S.clone().lerp(y,k/L)}for(let C=0;C<A;C++)for(let S=0;S<2*(A-C)-1;S++){const y=Math.floor(S/2);S%2===0?(u(P[C][y+1]),u(P[C+1][y]),u(P[C][y])):(u(P[C][y+1]),u(P[C+1][y+1]),u(P[C+1][y]))}}function l(x){const b=new w;for(let v=0;v<r.length;v+=3)b.x=r[v+0],b.y=r[v+1],b.z=r[v+2],b.normalize().multiplyScalar(x),r[v+0]=b.x,r[v+1]=b.y,r[v+2]=b.z}function h(){const x=new w;for(let b=0;b<r.length;b+=3){x.x=r[b+0],x.y=r[b+1],x.z=r[b+2];const v=m(x)/2/Math.PI+.5,T=f(x)/Math.PI+.5;a.push(v,1-T)}g(),d()}function d(){for(let x=0;x<a.length;x+=6){const b=a[x+0],v=a[x+2],T=a[x+4],A=Math.max(b,v,T),P=Math.min(b,v,T);A>.9&&P<.1&&(b<.2&&(a[x+0]+=1),v<.2&&(a[x+2]+=1),T<.2&&(a[x+4]+=1))}}function u(x){r.push(x.x,x.y,x.z)}function p(x,b){const v=x*3;b.x=e[v+0],b.y=e[v+1],b.z=e[v+2]}function g(){const x=new w,b=new w,v=new w,T=new w,A=new Ie,P=new Ie,C=new Ie;for(let S=0,y=0;S<r.length;S+=9,y+=6){x.set(r[S+0],r[S+1],r[S+2]),b.set(r[S+3],r[S+4],r[S+5]),v.set(r[S+6],r[S+7],r[S+8]),A.set(a[y+0],a[y+1]),P.set(a[y+2],a[y+3]),C.set(a[y+4],a[y+5]),T.copy(x).add(b).add(v).divideScalar(3);const L=m(T);_(A,y+0,x,L),_(P,y+2,b,L),_(C,y+4,v,L)}}function _(x,b,v,T){T<0&&x.x===1&&(a[b]=x.x-1),v.x===0&&v.z===0&&(a[b]=T/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function f(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new us(e.vertices,e.indices,e.radius,e.details)}}class nr extends us{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new nr(e.radius,e.detail)}}class Oi extends us{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Oi(e.radius,e.detail)}}class Dn extends us{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Dn(e.radius,e.detail)}}class fs extends xt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(i),l=o+1,h=c+1,d=e/o,u=t/c,p=[],g=[],_=[],m=[];for(let f=0;f<h;f++){const x=f*u-a;for(let b=0;b<l;b++){const v=b*d-r;g.push(v,-x,0),_.push(0,0,1),m.push(b/o),m.push(1-f/c)}}for(let f=0;f<c;f++)for(let x=0;x<o;x++){const b=x+l*f,v=x+l*(f+1),T=x+1+l*(f+1),A=x+1+l*f;p.push(b,v,A),p.push(v,T,A)}this.setIndex(p),this.setAttribute("position",new Xe(g,3)),this.setAttribute("normal",new Xe(_,3)),this.setAttribute("uv",new Xe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fs(e.width,e.height,e.widthSegments,e.heightSegments)}}class lt extends xt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(a+o,Math.PI);let l=0;const h=[],d=new w,u=new w,p=[],g=[],_=[],m=[];for(let f=0;f<=n;f++){const x=[],b=f/n;let v=0;f===0&&a===0?v=.5/t:f===n&&c===Math.PI&&(v=-.5/t);for(let T=0;T<=t;T++){const A=T/t;d.x=-e*Math.cos(i+A*r)*Math.sin(a+b*o),d.y=e*Math.cos(a+b*o),d.z=e*Math.sin(i+A*r)*Math.sin(a+b*o),g.push(d.x,d.y,d.z),u.copy(d).normalize(),_.push(u.x,u.y,u.z),m.push(A+v,1-b),x.push(l++)}h.push(x)}for(let f=0;f<n;f++)for(let x=0;x<t;x++){const b=h[f][x+1],v=h[f][x],T=h[f+1][x],A=h[f+1][x+1];(f!==0||a>0)&&p.push(b,v,A),(f!==n-1||c<Math.PI)&&p.push(v,T,A)}this.setIndex(p),this.setAttribute("position",new Xe(g,3)),this.setAttribute("normal",new Xe(_,3)),this.setAttribute("uv",new Xe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new lt(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Yt extends xt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const a=[],o=[],c=[],l=[],h=new w,d=new w,u=new w;for(let p=0;p<=n;p++)for(let g=0;g<=i;g++){const _=g/i*r,m=p/n*Math.PI*2;d.x=(e+t*Math.cos(m))*Math.cos(_),d.y=(e+t*Math.cos(m))*Math.sin(_),d.z=t*Math.sin(m),o.push(d.x,d.y,d.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),u.subVectors(d,h).normalize(),c.push(u.x,u.y,u.z),l.push(g/i),l.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=i;g++){const _=(i+1)*p+g-1,m=(i+1)*(p-1)+g-1,f=(i+1)*(p-1)+g,x=(i+1)*p+g;a.push(_,m,x),a.push(m,f,x)}this.setIndex(a),this.setAttribute("position",new Xe(o,3)),this.setAttribute("normal",new Xe(c,3)),this.setAttribute("uv",new Xe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Yt(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class en extends ci{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ne(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=tc,this.normalScale=new Ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class ro extends en{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ie(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return je(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ne(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ne(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ne(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class fd extends ci{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ch,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class pd extends ci{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class md extends no{constructor(e){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}}const Qi={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class gd{constructor(e,t,n){const i=this;let r=!1,a=0,o=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){const d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=l.length;d<u;d+=2){const p=l[d],g=l[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const _d=new gd;class ps{constructor(e){this.manager=e!==void 0?e:_d,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}ps.DEFAULT_MATERIAL_NAME="__DEFAULT";const Sn={};class vd extends Error{constructor(e,t){super(e),this.response=t}}class xd extends ps{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=Qi.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Sn[e]!==void 0){Sn[e].push({onLoad:t,onProgress:n,onError:i});return}Sn[e]=[],Sn[e].push({onLoad:t,onProgress:n,onError:i});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const h=Sn[e],d=l.body.getReader(),u=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),p=u?parseInt(u):0,g=p!==0;let _=0;const m=new ReadableStream({start(f){x();function x(){d.read().then(({done:b,value:v})=>{if(b)f.close();else{_+=v.byteLength;const T=new ProgressEvent("progress",{lengthComputable:g,loaded:_,total:p});for(let A=0,P=h.length;A<P;A++){const C=h[A];C.onProgress&&C.onProgress(T)}f.enqueue(v),x()}},b=>{f.error(b)})}}});return new Response(m)}else throw new vd(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o==="")return l.text();{const d=/charset="?([^;"\s]*)"?/i.exec(o),u=d&&d[1]?d[1].toLowerCase():void 0,p=new TextDecoder(u);return l.arrayBuffer().then(g=>p.decode(g))}}}).then(l=>{Qi.add(`file:${e}`,l);const h=Sn[e];delete Sn[e];for(let d=0,u=h.length;d<u;d++){const p=h[d];p.onLoad&&p.onLoad(l)}}).catch(l=>{const h=Sn[e];if(h===void 0)throw this.manager.itemError(e),l;delete Sn[e];for(let d=0,u=h.length;d<u;d++){const p=h[d];p.onError&&p.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Ei=new WeakMap;class Md extends ps{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=Qi.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let d=Ei.get(a);d===void 0&&(d=[],Ei.set(a,d)),d.push({onLoad:t,onError:i})}return a}const o=rs("img");function c(){h(),t&&t(this);const d=Ei.get(this)||[];for(let u=0;u<d.length;u++){const p=d[u];p.onLoad&&p.onLoad(this)}Ei.delete(this),r.manager.itemEnd(e)}function l(d){h(),i&&i(d),Qi.remove(`image:${e}`);const u=Ei.get(this)||[];for(let p=0;p<u.length;p++){const g=u[p];g.onError&&g.onError(d)}Ei.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Qi.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}}class yd extends ps{constructor(e){super(e)}load(e,t,n,i){const r=this,a=new ld,o=new xd(this.manager);return o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(r.withCredentials),o.load(e,function(c){let l;try{l=r.parse(c)}catch(h){if(i!==void 0)i(h);else{console.error(h);return}}l.image!==void 0?a.image=l.image:l.data!==void 0&&(a.image.width=l.width,a.image.height=l.height,a.image.data=l.data),a.wrapS=l.wrapS!==void 0?l.wrapS:wn,a.wrapT=l.wrapT!==void 0?l.wrapT:wn,a.magFilter=l.magFilter!==void 0?l.magFilter:Xt,a.minFilter=l.minFilter!==void 0?l.minFilter:Xt,a.anisotropy=l.anisotropy!==void 0?l.anisotropy:1,l.colorSpace!==void 0&&(a.colorSpace=l.colorSpace),l.flipY!==void 0&&(a.flipY=l.flipY),l.format!==void 0&&(a.format=l.format),l.type!==void 0&&(a.type=l.type),l.mipmaps!==void 0&&(a.mipmaps=l.mipmaps,a.minFilter=An),l.mipmapCount===1&&(a.minFilter=Xt),l.generateMipmaps!==void 0&&(a.generateMipmaps=l.generateMipmaps),a.needsUpdate=!0,t&&t(a,l)},n,i),a}}class Sd extends ps{constructor(e){super(e)}load(e,t,n,i){const r=new Rt,a=new Md(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}}class ao extends yt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ne(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class bd extends ao{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ne(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Pr=new ht,Yo=new w,Ko=new w;class gc{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ie(512,512),this.mapType=pn,this.map=null,this.mapPass=null,this.matrix=new ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new to,this._frameExtents=new Ie(1,1),this._viewportCount=1,this._viewports=[new it(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Yo.setFromMatrixPosition(e.matrixWorld),t.position.copy(Yo),Ko.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ko),t.updateMatrixWorld(),Pr.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Pr,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Pr)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Zo=new ht,qi=new w,Dr=new w;class Ed extends gc{constructor(){super(new $t(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ie(4,2),this._viewportCount=6,this._viewports=[new it(2,1,1,1),new it(0,1,1,1),new it(3,1,1,1),new it(1,1,1,1),new it(3,0,1,1),new it(1,0,1,1)],this._cubeDirections=[new w(1,0,0),new w(-1,0,0),new w(0,0,1),new w(0,0,-1),new w(0,1,0),new w(0,-1,0)],this._cubeUps=[new w(0,1,0),new w(0,1,0),new w(0,1,0),new w(0,1,0),new w(0,0,1),new w(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),qi.setFromMatrixPosition(e.matrixWorld),n.position.copy(qi),Dr.copy(n.position),Dr.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Dr),n.updateMatrixWorld(),i.makeTranslation(-qi.x,-qi.y,-qi.z),Zo.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Zo,n.coordinateSystem,n.reversedDepth)}}class Td extends ao{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Ed}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class _c extends cc{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=i+t,c=i-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class wd extends gc{constructor(){super(new _c(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ad extends ao{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.target=new yt,this.shadow=new wd}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Rd extends $t{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const Jo=new ht;class Cd{constructor(e,t,n=0,i=1/0){this.ray=new ds(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Qa,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Jo.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Jo),this}intersectObject(e,t=!0,n=[]){return Fa(e,this,n,t),n.sort(Qo),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)Fa(e[i],this,n,t);return n.sort(Qo),n}}function Qo(s,e){return s.distance-e.distance}function Fa(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){const r=s.children;for(let a=0,o=r.length;a<o;a++)Fa(r[a],e,t,!0)}}class el{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=je(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(je(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Pd extends ud{constructor(e=10,t=10,n=4473924,i=8947848){n=new Ne(n),i=new Ne(i);const r=t/2,a=e/t,o=e/2,c=[],l=[];for(let u=0,p=0,g=-o;u<=t;u++,g+=a){c.push(-o,0,g,o,0,g),c.push(g,0,-o,g,0,o);const _=u===r?n:i;_.toArray(l,p),p+=3,_.toArray(l,p),p+=3,_.toArray(l,p),p+=3,_.toArray(l,p),p+=3}const h=new xt;h.setAttribute("position",new Xe(c,3)),h.setAttribute("color",new Xe(l,3));const d=new no({vertexColors:!0,toneMapped:!1});super(h,d),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}class Dd extends li{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function tl(s,e,t,n){const i=Ld(n);switch(t){case Zl:return s*e;case Ql:return s*e/i.components*i.byteLength;case qa:return s*e/i.components*i.byteLength;case ec:return s*e*2/i.components*i.byteLength;case Ya:return s*e*2/i.components*i.byteLength;case Jl:return s*e*3/i.components*i.byteLength;case an:return s*e*4/i.components*i.byteLength;case Ka:return s*e*4/i.components*i.byteLength;case Ws:case js:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case $s:case Xs:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case oa:case ca:return Math.max(s,16)*Math.max(e,8)/4;case aa:case la:return Math.max(s,8)*Math.max(e,8)/2;case ha:case da:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case ua:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case fa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case pa:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case ma:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case ga:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case _a:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case va:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case xa:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Ma:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case ya:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Sa:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case ba:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Ea:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Ta:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case wa:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Aa:case Ra:case Ca:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Pa:case Da:return Math.ceil(s/4)*Math.ceil(e/4)*8;case La:case Ia:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ld(s){switch(s){case pn:case Xl:return{byteLength:1,components:1};case es:case ql:case cs:return{byteLength:2,components:1};case $a:case Xa:return{byteLength:2,components:4};case ri:case ja:case Rn:return{byteLength:4,components:1};case Yl:case Kl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Wa}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Wa);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function vc(){let s=null,e=!1,t=null,n=null;function i(r,a){t(r,a),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Id(s){const e=new WeakMap;function t(o,c){const l=o.array,h=o.usage,d=l.byteLength,u=s.createBuffer();s.bindBuffer(c,u),s.bufferData(c,l,h),o.onUploadCallback();let p;if(l instanceof Float32Array)p=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=s.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=s.HALF_FLOAT:p=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=s.SHORT;else if(l instanceof Uint32Array)p=s.UNSIGNED_INT;else if(l instanceof Int32Array)p=s.INT;else if(l instanceof Int8Array)p=s.BYTE;else if(l instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,c,l){const h=c.array,d=c.updateRanges;if(s.bindBuffer(l,o),d.length===0)s.bufferSubData(l,0,h);else{d.sort((p,g)=>p.start-g.start);let u=0;for(let p=1;p<d.length;p++){const g=d[u],_=d[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++u,d[u]=_)}d.length=u+1;for(let p=0,g=d.length;p<g;p++){const _=d[p];s.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(s.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:i,remove:r,update:a}}var Ud=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Fd=`#ifdef USE_ALPHAHASH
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
#endif`,Nd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Od=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,kd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Bd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zd=`#ifdef USE_AOMAP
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
#endif`,Hd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Vd=`#ifdef USE_BATCHING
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
#endif`,Gd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Wd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,jd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$d=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Xd=`#ifdef USE_IRIDESCENCE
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
#endif`,qd=`#ifdef USE_BUMPMAP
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
#endif`,Yd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Kd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Zd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Jd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Qd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,eu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,tu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,nu=`#if defined( USE_COLOR_ALPHA )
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
#endif`,iu=`#define PI 3.141592653589793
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
} // validated`,su=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ru=`vec3 transformedNormal = objectNormal;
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
#endif`,au=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ou=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,lu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,cu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,hu="gl_FragColor = linearToOutputTexel( gl_FragColor );",du=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,uu=`#ifdef USE_ENVMAP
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
#endif`,fu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,pu=`#ifdef USE_ENVMAP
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
#endif`,mu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,gu=`#ifdef USE_ENVMAP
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
#endif`,_u=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,vu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,xu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Mu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,yu=`#ifdef USE_GRADIENTMAP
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
}`,Su=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,bu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Eu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Tu=`uniform bool receiveShadow;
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
#endif`,wu=`#ifdef USE_ENVMAP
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
#endif`,Au=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ru=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Cu=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Pu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Du=`PhysicalMaterial material;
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
#endif`,Lu=`struct PhysicalMaterial {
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
}`,Iu=`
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
#endif`,Uu=`#if defined( RE_IndirectDiffuse )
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
#endif`,Fu=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Nu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ou=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ku=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bu=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,zu=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Hu=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Vu=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Gu=`#if defined( USE_POINTS_UV )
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
#endif`,Wu=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ju=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$u=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Xu=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,qu=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yu=`#ifdef USE_MORPHTARGETS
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
#endif`,Ku=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zu=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ju=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Qu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ef=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,nf=`#ifdef USE_NORMALMAP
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
#endif`,sf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,rf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,af=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,of=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,lf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,cf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,hf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,df=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,uf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ff=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,pf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,mf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,gf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_f=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,xf=`float getShadowMask() {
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
}`,Mf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,yf=`#ifdef USE_SKINNING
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
#endif`,Sf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,bf=`#ifdef USE_SKINNING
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
#endif`,Ef=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Tf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,wf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Af=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Rf=`#ifdef USE_TRANSMISSION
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
#endif`,Cf=`#ifdef USE_TRANSMISSION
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
#endif`,Pf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Df=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,If=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Uf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ff=`uniform sampler2D t2D;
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
}`,Nf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Of=`#ifdef ENVMAP_TYPE_CUBE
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
}`,kf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zf=`#include <common>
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
}`,Hf=`#if DEPTH_PACKING == 3200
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
}`,Vf=`#define DISTANCE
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
}`,Gf=`#define DISTANCE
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
}`,Wf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,jf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$f=`uniform float scale;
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
}`,Xf=`uniform vec3 diffuse;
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
}`,qf=`#include <common>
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
}`,Yf=`uniform vec3 diffuse;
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
}`,Kf=`#define LAMBERT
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
}`,Zf=`#define LAMBERT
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
}`,Jf=`#define MATCAP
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
}`,Qf=`#define MATCAP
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
}`,ep=`#define NORMAL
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
}`,tp=`#define NORMAL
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
}`,np=`#define PHONG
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
}`,ip=`#define PHONG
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
}`,sp=`#define STANDARD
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
}`,rp=`#define STANDARD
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
}`,ap=`#define TOON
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
}`,op=`#define TOON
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
}`,lp=`uniform float size;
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
}`,cp=`uniform vec3 diffuse;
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
}`,hp=`#include <common>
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
}`,dp=`uniform vec3 color;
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
}`,up=`uniform float rotation;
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
}`,fp=`uniform vec3 diffuse;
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
}`,We={alphahash_fragment:Ud,alphahash_pars_fragment:Fd,alphamap_fragment:Nd,alphamap_pars_fragment:Od,alphatest_fragment:kd,alphatest_pars_fragment:Bd,aomap_fragment:zd,aomap_pars_fragment:Hd,batching_pars_vertex:Vd,batching_vertex:Gd,begin_vertex:Wd,beginnormal_vertex:jd,bsdfs:$d,iridescence_fragment:Xd,bumpmap_pars_fragment:qd,clipping_planes_fragment:Yd,clipping_planes_pars_fragment:Kd,clipping_planes_pars_vertex:Zd,clipping_planes_vertex:Jd,color_fragment:Qd,color_pars_fragment:eu,color_pars_vertex:tu,color_vertex:nu,common:iu,cube_uv_reflection_fragment:su,defaultnormal_vertex:ru,displacementmap_pars_vertex:au,displacementmap_vertex:ou,emissivemap_fragment:lu,emissivemap_pars_fragment:cu,colorspace_fragment:hu,colorspace_pars_fragment:du,envmap_fragment:uu,envmap_common_pars_fragment:fu,envmap_pars_fragment:pu,envmap_pars_vertex:mu,envmap_physical_pars_fragment:wu,envmap_vertex:gu,fog_vertex:_u,fog_pars_vertex:vu,fog_fragment:xu,fog_pars_fragment:Mu,gradientmap_pars_fragment:yu,lightmap_pars_fragment:Su,lights_lambert_fragment:bu,lights_lambert_pars_fragment:Eu,lights_pars_begin:Tu,lights_toon_fragment:Au,lights_toon_pars_fragment:Ru,lights_phong_fragment:Cu,lights_phong_pars_fragment:Pu,lights_physical_fragment:Du,lights_physical_pars_fragment:Lu,lights_fragment_begin:Iu,lights_fragment_maps:Uu,lights_fragment_end:Fu,logdepthbuf_fragment:Nu,logdepthbuf_pars_fragment:Ou,logdepthbuf_pars_vertex:ku,logdepthbuf_vertex:Bu,map_fragment:zu,map_pars_fragment:Hu,map_particle_fragment:Vu,map_particle_pars_fragment:Gu,metalnessmap_fragment:Wu,metalnessmap_pars_fragment:ju,morphinstance_vertex:$u,morphcolor_vertex:Xu,morphnormal_vertex:qu,morphtarget_pars_vertex:Yu,morphtarget_vertex:Ku,normal_fragment_begin:Zu,normal_fragment_maps:Ju,normal_pars_fragment:Qu,normal_pars_vertex:ef,normal_vertex:tf,normalmap_pars_fragment:nf,clearcoat_normal_fragment_begin:sf,clearcoat_normal_fragment_maps:rf,clearcoat_pars_fragment:af,iridescence_pars_fragment:of,opaque_fragment:lf,packing:cf,premultiplied_alpha_fragment:hf,project_vertex:df,dithering_fragment:uf,dithering_pars_fragment:ff,roughnessmap_fragment:pf,roughnessmap_pars_fragment:mf,shadowmap_pars_fragment:gf,shadowmap_pars_vertex:_f,shadowmap_vertex:vf,shadowmask_pars_fragment:xf,skinbase_vertex:Mf,skinning_pars_vertex:yf,skinning_vertex:Sf,skinnormal_vertex:bf,specularmap_fragment:Ef,specularmap_pars_fragment:Tf,tonemapping_fragment:wf,tonemapping_pars_fragment:Af,transmission_fragment:Rf,transmission_pars_fragment:Cf,uv_pars_fragment:Pf,uv_pars_vertex:Df,uv_vertex:Lf,worldpos_vertex:If,background_vert:Uf,background_frag:Ff,backgroundCube_vert:Nf,backgroundCube_frag:Of,cube_vert:kf,cube_frag:Bf,depth_vert:zf,depth_frag:Hf,distanceRGBA_vert:Vf,distanceRGBA_frag:Gf,equirect_vert:Wf,equirect_frag:jf,linedashed_vert:$f,linedashed_frag:Xf,meshbasic_vert:qf,meshbasic_frag:Yf,meshlambert_vert:Kf,meshlambert_frag:Zf,meshmatcap_vert:Jf,meshmatcap_frag:Qf,meshnormal_vert:ep,meshnormal_frag:tp,meshphong_vert:np,meshphong_frag:ip,meshphysical_vert:sp,meshphysical_frag:rp,meshtoon_vert:ap,meshtoon_frag:op,points_vert:lp,points_frag:cp,shadow_vert:hp,shadow_frag:dp,sprite_vert:up,sprite_frag:fp},he={common:{diffuse:{value:new Ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ve}},envmap:{envMap:{value:null},envMapRotation:{value:new Ve},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ve},normalScale:{value:new Ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ne(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0},uvTransform:{value:new Ve}},sprite:{diffuse:{value:new Ne(16777215)},opacity:{value:1},center:{value:new Ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}}},hn={basic:{uniforms:Nt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.fog]),vertexShader:We.meshbasic_vert,fragmentShader:We.meshbasic_frag},lambert:{uniforms:Nt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new Ne(0)}}]),vertexShader:We.meshlambert_vert,fragmentShader:We.meshlambert_frag},phong:{uniforms:Nt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new Ne(0)},specular:{value:new Ne(1118481)},shininess:{value:30}}]),vertexShader:We.meshphong_vert,fragmentShader:We.meshphong_frag},standard:{uniforms:Nt([he.common,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.roughnessmap,he.metalnessmap,he.fog,he.lights,{emissive:{value:new Ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag},toon:{uniforms:Nt([he.common,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.gradientmap,he.fog,he.lights,{emissive:{value:new Ne(0)}}]),vertexShader:We.meshtoon_vert,fragmentShader:We.meshtoon_frag},matcap:{uniforms:Nt([he.common,he.bumpmap,he.normalmap,he.displacementmap,he.fog,{matcap:{value:null}}]),vertexShader:We.meshmatcap_vert,fragmentShader:We.meshmatcap_frag},points:{uniforms:Nt([he.points,he.fog]),vertexShader:We.points_vert,fragmentShader:We.points_frag},dashed:{uniforms:Nt([he.common,he.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:We.linedashed_vert,fragmentShader:We.linedashed_frag},depth:{uniforms:Nt([he.common,he.displacementmap]),vertexShader:We.depth_vert,fragmentShader:We.depth_frag},normal:{uniforms:Nt([he.common,he.bumpmap,he.normalmap,he.displacementmap,{opacity:{value:1}}]),vertexShader:We.meshnormal_vert,fragmentShader:We.meshnormal_frag},sprite:{uniforms:Nt([he.sprite,he.fog]),vertexShader:We.sprite_vert,fragmentShader:We.sprite_frag},background:{uniforms:{uvTransform:{value:new Ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:We.background_vert,fragmentShader:We.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ve}},vertexShader:We.backgroundCube_vert,fragmentShader:We.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:We.cube_vert,fragmentShader:We.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:We.equirect_vert,fragmentShader:We.equirect_frag},distanceRGBA:{uniforms:Nt([he.common,he.displacementmap,{referencePosition:{value:new w},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:We.distanceRGBA_vert,fragmentShader:We.distanceRGBA_frag},shadow:{uniforms:Nt([he.lights,he.fog,{color:{value:new Ne(0)},opacity:{value:1}}]),vertexShader:We.shadow_vert,fragmentShader:We.shadow_frag}};hn.physical={uniforms:Nt([hn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ve},clearcoatNormalScale:{value:new Ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ve},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ve},sheen:{value:0},sheenColor:{value:new Ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ve},transmissionSamplerSize:{value:new Ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ve},attenuationDistance:{value:0},attenuationColor:{value:new Ne(0)},specularColor:{value:new Ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ve},anisotropyVector:{value:new Ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ve}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag};const Bs={r:0,b:0,g:0},Jn=new mn,pp=new ht;function mp(s,e,t,n,i,r,a){const o=new Ne(0);let c=r===!0?0:1,l,h,d=null,u=0,p=null;function g(b){let v=b.isScene===!0?b.background:null;return v&&v.isTexture&&(v=(b.backgroundBlurriness>0?t:e).get(v)),v}function _(b){let v=!1;const T=g(b);T===null?f(o,c):T&&T.isColor&&(f(T,1),v=!0);const A=s.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(b,v){const T=g(v);T&&(T.isCubeTexture||T.mapping===er)?(h===void 0&&(h=new Le(new Qe(1,1,1),new jn({name:"BackgroundCubeMaterial",uniforms:Fi(hn.backgroundCube.uniforms),vertexShader:hn.backgroundCube.vertexShader,fragmentShader:hn.backgroundCube.fragmentShader,side:kt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,P,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Jn.copy(v.backgroundRotation),Jn.x*=-1,Jn.y*=-1,Jn.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Jn.y*=-1,Jn.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(pp.makeRotationFromEuler(Jn)),h.material.toneMapped=Ke.getTransfer(T.colorSpace)!==tt,(d!==T||u!==T.version||p!==s.toneMapping)&&(h.material.needsUpdate=!0,d=T,u=T.version,p=s.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new Le(new fs(2,2),new jn({name:"BackgroundMaterial",uniforms:Fi(hn.background.uniforms),vertexShader:hn.background.vertexShader,fragmentShader:hn.background.fragmentShader,side:Wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=Ke.getTransfer(T.colorSpace)!==tt,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(d!==T||u!==T.version||p!==s.toneMapping)&&(l.material.needsUpdate=!0,d=T,u=T.version,p=s.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function f(b,v){b.getRGB(Bs,lc(s)),n.buffers.color.setClear(Bs.r,Bs.g,Bs.b,v,a)}function x(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(b,v=1){o.set(b),c=v,f(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,f(o,c)},render:_,addToRenderList:m,dispose:x}}function gp(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=u(null);let r=i,a=!1;function o(y,L,k,G,q){let $=!1;const U=d(G,k,L);r!==U&&(r=U,l(r.object)),$=p(y,G,k,q),$&&g(y,G,k,q),q!==null&&e.update(q,s.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,v(y,L,k,G),q!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function c(){return s.createVertexArray()}function l(y){return s.bindVertexArray(y)}function h(y){return s.deleteVertexArray(y)}function d(y,L,k){const G=k.wireframe===!0;let q=n[y.id];q===void 0&&(q={},n[y.id]=q);let $=q[L.id];$===void 0&&($={},q[L.id]=$);let U=$[G];return U===void 0&&(U=u(c()),$[G]=U),U}function u(y){const L=[],k=[],G=[];for(let q=0;q<t;q++)L[q]=0,k[q]=0,G[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:k,attributeDivisors:G,object:y,attributes:{},index:null}}function p(y,L,k,G){const q=r.attributes,$=L.attributes;let U=0;const Y=k.getAttributes();for(const z in Y)if(Y[z].location>=0){const se=q[z];let ae=$[z];if(ae===void 0&&(z==="instanceMatrix"&&y.instanceMatrix&&(ae=y.instanceMatrix),z==="instanceColor"&&y.instanceColor&&(ae=y.instanceColor)),se===void 0||se.attribute!==ae||ae&&se.data!==ae.data)return!0;U++}return r.attributesNum!==U||r.index!==G}function g(y,L,k,G){const q={},$=L.attributes;let U=0;const Y=k.getAttributes();for(const z in Y)if(Y[z].location>=0){let se=$[z];se===void 0&&(z==="instanceMatrix"&&y.instanceMatrix&&(se=y.instanceMatrix),z==="instanceColor"&&y.instanceColor&&(se=y.instanceColor));const ae={};ae.attribute=se,se&&se.data&&(ae.data=se.data),q[z]=ae,U++}r.attributes=q,r.attributesNum=U,r.index=G}function _(){const y=r.newAttributes;for(let L=0,k=y.length;L<k;L++)y[L]=0}function m(y){f(y,0)}function f(y,L){const k=r.newAttributes,G=r.enabledAttributes,q=r.attributeDivisors;k[y]=1,G[y]===0&&(s.enableVertexAttribArray(y),G[y]=1),q[y]!==L&&(s.vertexAttribDivisor(y,L),q[y]=L)}function x(){const y=r.newAttributes,L=r.enabledAttributes;for(let k=0,G=L.length;k<G;k++)L[k]!==y[k]&&(s.disableVertexAttribArray(k),L[k]=0)}function b(y,L,k,G,q,$,U){U===!0?s.vertexAttribIPointer(y,L,k,q,$):s.vertexAttribPointer(y,L,k,G,q,$)}function v(y,L,k,G){_();const q=G.attributes,$=k.getAttributes(),U=L.defaultAttributeValues;for(const Y in $){const z=$[Y];if(z.location>=0){let J=q[Y];if(J===void 0&&(Y==="instanceMatrix"&&y.instanceMatrix&&(J=y.instanceMatrix),Y==="instanceColor"&&y.instanceColor&&(J=y.instanceColor)),J!==void 0){const se=J.normalized,ae=J.itemSize,ve=e.get(J);if(ve===void 0)continue;const ge=ve.buffer,pe=ve.type,le=ve.bytesPerElement,F=pe===s.INT||pe===s.UNSIGNED_INT||J.gpuType===ja;if(J.isInterleavedBufferAttribute){const H=J.data,re=H.stride,Re=J.offset;if(H.isInstancedInterleavedBuffer){for(let ye=0;ye<z.locationSize;ye++)f(z.location+ye,H.meshPerAttribute);y.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let ye=0;ye<z.locationSize;ye++)m(z.location+ye);s.bindBuffer(s.ARRAY_BUFFER,ge);for(let ye=0;ye<z.locationSize;ye++)b(z.location+ye,ae/z.locationSize,pe,se,re*le,(Re+ae/z.locationSize*ye)*le,F)}else{if(J.isInstancedBufferAttribute){for(let H=0;H<z.locationSize;H++)f(z.location+H,J.meshPerAttribute);y.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let H=0;H<z.locationSize;H++)m(z.location+H);s.bindBuffer(s.ARRAY_BUFFER,ge);for(let H=0;H<z.locationSize;H++)b(z.location+H,ae/z.locationSize,pe,se,ae*le,ae/z.locationSize*H*le,F)}}else if(U!==void 0){const se=U[Y];if(se!==void 0)switch(se.length){case 2:s.vertexAttrib2fv(z.location,se);break;case 3:s.vertexAttrib3fv(z.location,se);break;case 4:s.vertexAttrib4fv(z.location,se);break;default:s.vertexAttrib1fv(z.location,se)}}}}x()}function T(){C();for(const y in n){const L=n[y];for(const k in L){const G=L[k];for(const q in G)h(G[q].object),delete G[q];delete L[k]}delete n[y]}}function A(y){if(n[y.id]===void 0)return;const L=n[y.id];for(const k in L){const G=L[k];for(const q in G)h(G[q].object),delete G[q];delete L[k]}delete n[y.id]}function P(y){for(const L in n){const k=n[L];if(k[y.id]===void 0)continue;const G=k[y.id];for(const q in G)h(G[q].object),delete G[q];delete k[y.id]}}function C(){S(),a=!0,r!==i&&(r=i,l(r.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:C,resetDefaultState:S,dispose:T,releaseStatesOfGeometry:A,releaseStatesOfProgram:P,initAttributes:_,enableAttribute:m,disableUnusedAttributes:x}}function _p(s,e,t){let n;function i(l){n=l}function r(l,h){s.drawArrays(n,l,h),t.update(h,n,1)}function a(l,h,d){d!==0&&(s.drawArraysInstanced(n,l,h,d),t.update(h,n,d))}function o(l,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,d);let p=0;for(let g=0;g<d;g++)p+=h[g];t.update(p,n,1)}function c(l,h,d,u){if(d===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)a(l[g],h[g],u[g]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,h,0,u,0,d);let g=0;for(let _=0;_<d;_++)g+=h[_]*u[_];t.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function vp(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const P=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(P){return!(P!==an&&n.convert(P)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(P){const C=P===cs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(P!==pn&&n.convert(P)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==Rn&&!C)}function c(P){if(P==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const d=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),f=s.getParameter(s.MAX_VERTEX_ATTRIBS),x=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),b=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,A=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:x,maxVaryings:b,maxFragmentUniforms:v,vertexTextures:T,maxSamples:A}}function xp(s){const e=this;let t=null,n=0,i=!1,r=!1;const a=new Qt,o=new Ve,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const p=d.length!==0||u||n!==0||i;return i=u,n=d.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,p){const g=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,f=s.get(d);if(!i||g===null||g.length===0||r&&!m)r?h(null):l();else{const x=r?0:n,b=x*4;let v=f.clippingState||null;c.value=v,v=h(g,u,b,p);for(let T=0;T!==b;++T)v[T]=t[T];f.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,p,g){const _=d!==null?d.length:0;let m=null;if(_!==0){if(m=c.value,g!==!0||m===null){const f=p+_*4,x=u.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<f)&&(m=new Float32Array(f));for(let b=0,v=p;b!==_;++b,v+=4)a.copy(d[b]).applyMatrix4(x,o),a.normal.toArray(m,v),m[v+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function Mp(s){let e=new WeakMap;function t(a,o){return o===ia?a.mapping=Li:o===sa&&(a.mapping=Ii),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===ia||o===sa)if(e.has(a)){const c=e.get(a).texture;return t(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new rd(c.height);return l.fromEquirectangularTexture(s,a),e.set(a,l),a.addEventListener("dispose",i),t(l.texture,a.mapping)}else return null}}return a}function i(a){const o=a.target;o.removeEventListener("dispose",i);const c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const Ri=4,nl=[.125,.215,.35,.446,.526,.582],ii=20,Lr=new _c,il=new Ne;let Ir=null,Ur=0,Fr=0,Nr=!1;const ei=(1+Math.sqrt(5))/2,Ti=1/ei,sl=[new w(-ei,Ti,0),new w(ei,Ti,0),new w(-Ti,0,ei),new w(Ti,0,ei),new w(0,ei,-Ti),new w(0,ei,Ti),new w(-1,1,-1),new w(1,1,-1),new w(-1,1,1),new w(1,1,1)],yp=new w;class rl{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,r={}){const{size:a=256,position:o=yp}=r;Ir=this._renderer.getRenderTarget(),Ur=this._renderer.getActiveCubeFace(),Fr=this._renderer.getActiveMipmapLevel(),Nr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,i,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ll(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ol(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ir,Ur,Fr),this._renderer.xr.enabled=Nr,e.scissorTest=!1,zs(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Li||e.mapping===Ii?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ir=this._renderer.getRenderTarget(),Ur=this._renderer.getActiveCubeFace(),Fr=this._renderer.getActiveMipmapLevel(),Nr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Xt,minFilter:Xt,generateMipmaps:!1,type:cs,format:an,colorSpace:Ui,depthBuffer:!1},i=al(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=al(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Sp(r)),this._blurMaterial=bp(r,e,t)}return i}_compileMaterial(e){const t=new Le(this._lodPlanes[0],e);this._renderer.compile(t,Lr)}_sceneToCubeUV(e,t,n,i,r){const c=new $t(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,p=d.toneMapping;d.getClearColor(il),d.toneMapping=Vn,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(i),d.clearDepth(),d.setRenderTarget(null));const _=new mt({name:"PMREM.Background",side:kt,depthWrite:!1,depthTest:!1}),m=new Le(new Qe,_);let f=!1;const x=e.background;x?x.isColor&&(_.color.copy(x),e.background=null,f=!0):(_.color.copy(il),f=!0);for(let b=0;b<6;b++){const v=b%3;v===0?(c.up.set(0,l[b],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[b],r.y,r.z)):v===1?(c.up.set(0,0,l[b]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[b],r.z)):(c.up.set(0,l[b],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[b]));const T=this._cubeSize;zs(i,v*T,b>2?T:0,T,T),d.setRenderTarget(i),f&&d.render(m,c),d.render(e,c)}m.geometry.dispose(),m.material.dispose(),d.toneMapping=p,d.autoClear=u,e.background=x}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===Li||e.mapping===Ii;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=ll()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ol());const r=i?this._cubemapMaterial:this._equirectMaterial,a=new Le(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;const c=this._cubeSize;zs(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,Lr)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=sl[(i-r-1)%sl.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,i,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",r),this._halfBlur(a,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new Le(this._lodPlanes[i],l),u=l.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*ii-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):ii;m>ii&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ii}`);const f=[];let x=0;for(let P=0;P<ii;++P){const C=P/_,S=Math.exp(-C*C/2);f.push(S),P===0?x+=S:P<m&&(x+=2*S)}for(let P=0;P<f.length;P++)f[P]=f[P]/x;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=f,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);const{_lodMax:b}=this;u.dTheta.value=g,u.mipInt.value=b-n;const v=this._sizeLods[i],T=3*v*(i>b-Ri?i-b+Ri:0),A=4*(this._cubeSize-v);zs(t,T,A,3*v,2*v),c.setRenderTarget(t),c.render(d,Lr)}}function Sp(s){const e=[],t=[],n=[];let i=s;const r=s-Ri+1+nl.length;for(let a=0;a<r;a++){const o=Math.pow(2,i);t.push(o);let c=1/o;a>s-Ri?c=nl[a-s+Ri-1]:a===0&&(c=0),n.push(c);const l=1/(o-2),h=-l,d=1+l,u=[h,h,d,h,d,d,h,h,d,d,h,d],p=6,g=6,_=3,m=2,f=1,x=new Float32Array(_*g*p),b=new Float32Array(m*g*p),v=new Float32Array(f*g*p);for(let A=0;A<p;A++){const P=A%3*2/3-1,C=A>2?0:-1,S=[P,C,0,P+2/3,C,0,P+2/3,C+1,0,P,C,0,P+2/3,C+1,0,P,C+1,0];x.set(S,_*g*A),b.set(u,m*g*A);const y=[A,A,A,A,A,A];v.set(y,f*g*A)}const T=new xt;T.setAttribute("position",new un(x,_)),T.setAttribute("uv",new un(b,m)),T.setAttribute("faceIndex",new un(v,f)),e.push(T),i>Ri&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function al(s,e,t){const n=new oi(s,e,t);return n.texture.mapping=er,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function zs(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function bp(s,e,t){const n=new Float32Array(ii),i=new w(0,1,0);return new jn({name:"SphericalGaussianBlur",defines:{n:ii,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:oo(),fragmentShader:`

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
		`,blending:Hn,depthTest:!1,depthWrite:!1})}function ol(){return new jn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:oo(),fragmentShader:`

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
		`,blending:Hn,depthTest:!1,depthWrite:!1})}function ll(){return new jn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:oo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Hn,depthTest:!1,depthWrite:!1})}function oo(){return`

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
	`}function Ep(s){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const c=o.mapping,l=c===ia||c===sa,h=c===Li||c===Ii;if(l||h){let d=e.get(o);const u=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return t===null&&(t=new rl(s)),d=l?t.fromEquirectangular(o,d):t.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),d.texture;if(d!==void 0)return d.texture;{const p=o.image;return l&&p&&p.height>0||h&&p&&i(p)?(t===null&&(t=new rl(s)),d=l?t.fromEquirectangular(o):t.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function i(o){let c=0;const l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){const c=o.target;c.removeEventListener("dispose",r);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Tp(s){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&as("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function wp(s,e,t,n){const i={},r=new WeakMap;function a(d){const u=d.target;u.index!==null&&e.remove(u.index);for(const g in u.attributes)e.remove(u.attributes[g]);u.removeEventListener("dispose",a),delete i[u.id];const p=r.get(u);p&&(e.remove(p),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(d,u){return i[u.id]===!0||(u.addEventListener("dispose",a),i[u.id]=!0,t.memory.geometries++),u}function c(d){const u=d.attributes;for(const p in u)e.update(u[p],s.ARRAY_BUFFER)}function l(d){const u=[],p=d.index,g=d.attributes.position;let _=0;if(p!==null){const x=p.array;_=p.version;for(let b=0,v=x.length;b<v;b+=3){const T=x[b+0],A=x[b+1],P=x[b+2];u.push(T,A,A,P,P,T)}}else if(g!==void 0){const x=g.array;_=g.version;for(let b=0,v=x.length/3-1;b<v;b+=3){const T=b+0,A=b+1,P=b+2;u.push(T,A,A,P,P,T)}}else return;const m=new(ic(u)?oc:ac)(u,1);m.version=_;const f=r.get(d);f&&e.remove(f),r.set(d,m)}function h(d){const u=r.get(d);if(u){const p=d.index;p!==null&&u.version<p.version&&l(d)}else l(d);return r.get(d)}return{get:o,update:c,getWireframeAttribute:h}}function Ap(s,e,t){let n;function i(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,p){s.drawElements(n,p,r,u*a),t.update(p,n,1)}function l(u,p,g){g!==0&&(s.drawElementsInstanced(n,p,r,u*a,g),t.update(p,n,g))}function h(u,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,u,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];t.update(m,n,1)}function d(u,p,g,_){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<u.length;f++)l(u[f]/a,p[f],_[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,u,0,_,0,g);let f=0;for(let x=0;x<g;x++)f+=p[x]*_[x];t.update(f,n,1)}}this.setMode=i,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function Rp(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Cp(s,e,t){const n=new WeakMap,i=new it;function r(a,o,c){const l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0;let u=n.get(o);if(u===void 0||u.count!==d){let y=function(){C.dispose(),n.delete(o),o.removeEventListener("dispose",y)};var p=y;u!==void 0&&u.texture.dispose();const g=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],b=o.morphAttributes.color||[];let v=0;g===!0&&(v=1),_===!0&&(v=2),m===!0&&(v=3);let T=o.attributes.position.count*v,A=1;T>e.maxTextureSize&&(A=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);const P=new Float32Array(T*A*4*d),C=new sc(P,T,A,d);C.type=Rn,C.needsUpdate=!0;const S=v*4;for(let L=0;L<d;L++){const k=f[L],G=x[L],q=b[L],$=T*A*4*L;for(let U=0;U<k.count;U++){const Y=U*S;g===!0&&(i.fromBufferAttribute(k,U),P[$+Y+0]=i.x,P[$+Y+1]=i.y,P[$+Y+2]=i.z,P[$+Y+3]=0),_===!0&&(i.fromBufferAttribute(G,U),P[$+Y+4]=i.x,P[$+Y+5]=i.y,P[$+Y+6]=i.z,P[$+Y+7]=0),m===!0&&(i.fromBufferAttribute(q,U),P[$+Y+8]=i.x,P[$+Y+9]=i.y,P[$+Y+10]=i.z,P[$+Y+11]=q.itemSize===4?i.w:1)}}u={count:d,texture:C,size:new Ie(T,A)},n.set(o,u),o.addEventListener("dispose",y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const _=o.morphTargetsRelative?1:1-g;c.getUniforms().setValue(s,"morphTargetBaseInfluence",_),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function Pp(s,e,t,n){let i=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,d=e.get(c,h);if(i.get(d)!==l&&(e.update(d),i.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),i.get(c)!==l&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){const u=c.skeleton;i.get(u)!==l&&(u.update(),i.set(u,l))}return d}function a(){i=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}const xc=new Rt,cl=new pc(1,1),Mc=new sc,yc=new Vh,Sc=new hc,hl=[],dl=[],ul=new Float32Array(16),fl=new Float32Array(9),pl=new Float32Array(4);function Hi(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let r=hl[i];if(r===void 0&&(r=new Float32Array(i),hl[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function bt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Et(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function ir(s,e){let t=dl[e];t===void 0&&(t=new Int32Array(e),dl[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Dp(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Lp(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bt(t,e))return;s.uniform2fv(this.addr,e),Et(t,e)}}function Ip(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(bt(t,e))return;s.uniform3fv(this.addr,e),Et(t,e)}}function Up(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bt(t,e))return;s.uniform4fv(this.addr,e),Et(t,e)}}function Fp(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(bt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Et(t,e)}else{if(bt(t,n))return;pl.set(n),s.uniformMatrix2fv(this.addr,!1,pl),Et(t,n)}}function Np(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(bt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Et(t,e)}else{if(bt(t,n))return;fl.set(n),s.uniformMatrix3fv(this.addr,!1,fl),Et(t,n)}}function Op(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(bt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Et(t,e)}else{if(bt(t,n))return;ul.set(n),s.uniformMatrix4fv(this.addr,!1,ul),Et(t,n)}}function kp(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Bp(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bt(t,e))return;s.uniform2iv(this.addr,e),Et(t,e)}}function zp(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(bt(t,e))return;s.uniform3iv(this.addr,e),Et(t,e)}}function Hp(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bt(t,e))return;s.uniform4iv(this.addr,e),Et(t,e)}}function Vp(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Gp(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bt(t,e))return;s.uniform2uiv(this.addr,e),Et(t,e)}}function Wp(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(bt(t,e))return;s.uniform3uiv(this.addr,e),Et(t,e)}}function jp(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bt(t,e))return;s.uniform4uiv(this.addr,e),Et(t,e)}}function $p(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(cl.compareFunction=nc,r=cl):r=xc,t.setTexture2D(e||r,i)}function Xp(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||yc,i)}function qp(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Sc,i)}function Yp(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Mc,i)}function Kp(s){switch(s){case 5126:return Dp;case 35664:return Lp;case 35665:return Ip;case 35666:return Up;case 35674:return Fp;case 35675:return Np;case 35676:return Op;case 5124:case 35670:return kp;case 35667:case 35671:return Bp;case 35668:case 35672:return zp;case 35669:case 35673:return Hp;case 5125:return Vp;case 36294:return Gp;case 36295:return Wp;case 36296:return jp;case 35678:case 36198:case 36298:case 36306:case 35682:return $p;case 35679:case 36299:case 36307:return Xp;case 35680:case 36300:case 36308:case 36293:return qp;case 36289:case 36303:case 36311:case 36292:return Yp}}function Zp(s,e){s.uniform1fv(this.addr,e)}function Jp(s,e){const t=Hi(e,this.size,2);s.uniform2fv(this.addr,t)}function Qp(s,e){const t=Hi(e,this.size,3);s.uniform3fv(this.addr,t)}function em(s,e){const t=Hi(e,this.size,4);s.uniform4fv(this.addr,t)}function tm(s,e){const t=Hi(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function nm(s,e){const t=Hi(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function im(s,e){const t=Hi(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function sm(s,e){s.uniform1iv(this.addr,e)}function rm(s,e){s.uniform2iv(this.addr,e)}function am(s,e){s.uniform3iv(this.addr,e)}function om(s,e){s.uniform4iv(this.addr,e)}function lm(s,e){s.uniform1uiv(this.addr,e)}function cm(s,e){s.uniform2uiv(this.addr,e)}function hm(s,e){s.uniform3uiv(this.addr,e)}function dm(s,e){s.uniform4uiv(this.addr,e)}function um(s,e,t){const n=this.cache,i=e.length,r=ir(t,i);bt(n,r)||(s.uniform1iv(this.addr,r),Et(n,r));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||xc,r[a])}function fm(s,e,t){const n=this.cache,i=e.length,r=ir(t,i);bt(n,r)||(s.uniform1iv(this.addr,r),Et(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||yc,r[a])}function pm(s,e,t){const n=this.cache,i=e.length,r=ir(t,i);bt(n,r)||(s.uniform1iv(this.addr,r),Et(n,r));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||Sc,r[a])}function mm(s,e,t){const n=this.cache,i=e.length,r=ir(t,i);bt(n,r)||(s.uniform1iv(this.addr,r),Et(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||Mc,r[a])}function gm(s){switch(s){case 5126:return Zp;case 35664:return Jp;case 35665:return Qp;case 35666:return em;case 35674:return tm;case 35675:return nm;case 35676:return im;case 5124:case 35670:return sm;case 35667:case 35671:return rm;case 35668:case 35672:return am;case 35669:case 35673:return om;case 5125:return lm;case 36294:return cm;case 36295:return hm;case 36296:return dm;case 35678:case 36198:case 36298:case 36306:case 35682:return um;case 35679:case 36299:case 36307:return fm;case 35680:case 36300:case 36308:case 36293:return pm;case 36289:case 36303:case 36311:case 36292:return mm}}class _m{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Kp(t.type)}}class vm{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=gm(t.type)}}class xm{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let r=0,a=i.length;r!==a;++r){const o=i[r];o.setValue(e,t[o.id],n)}}}const Or=/(\w+)(\])?(\[|\.)?/g;function ml(s,e){s.seq.push(e),s.map[e.id]=e}function Mm(s,e,t){const n=s.name,i=n.length;for(Or.lastIndex=0;;){const r=Or.exec(n),a=Or.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===i){ml(t,l===void 0?new _m(o,s,e):new vm(o,s,e));break}else{let d=t.map[o];d===void 0&&(d=new xm(o),ml(t,d)),t=d}}}class qs{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=e.getActiveUniform(t,i),a=e.getUniformLocation(t,r.name);Mm(r,a,this)}}setValue(e,t,n,i){const r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){const o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,r=e.length;i!==r;++i){const a=e[i];a.id in t&&n.push(a)}return n}}function gl(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}const ym=37297;let Sm=0;function bm(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const _l=new Ve;function Em(s){Ke._getMatrix(_l,Ke.workingColorSpace,s);const e=`mat3( ${_l.elements.map(t=>t.toFixed(4))} )`;switch(Ke.getTransfer(s)){case Ks:return[e,"LinearTransferOETF"];case tt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function vl(s,e,t){const n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+bm(s.getShaderSource(e),o)}else return r}function Tm(s,e){const t=Em(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function wm(s,e){let t;switch(e){case nh:t="Linear";break;case ih:t="Reinhard";break;case sh:t="Cineon";break;case jl:t="ACESFilmic";break;case ah:t="AgX";break;case oh:t="Neutral";break;case rh:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Hs=new w;function Am(){Ke.getLuminanceCoefficients(Hs);const s=Hs.x.toFixed(4),e=Hs.y.toFixed(4),t=Hs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Rm(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ki).join(`
`)}function Cm(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Pm(s,e){const t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(e,i),a=r.name;let o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function Ki(s){return s!==""}function xl(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ml(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Dm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Na(s){return s.replace(Dm,Im)}const Lm=new Map;function Im(s,e){let t=We[e];if(t===void 0){const n=Lm.get(e);if(n!==void 0)t=We[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Na(t)}const Um=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yl(s){return s.replace(Um,Fm)}function Fm(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Sl(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function Nm(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Vl?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===Gl?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===bn&&(e="SHADOWMAP_TYPE_VSM"),e}function Om(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Li:case Ii:e="ENVMAP_TYPE_CUBE";break;case er:e="ENVMAP_TYPE_CUBE_UV";break}return e}function km(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Ii:e="ENVMAP_MODE_REFRACTION";break}return e}function Bm(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Wl:e="ENVMAP_BLENDING_MULTIPLY";break;case eh:e="ENVMAP_BLENDING_MIX";break;case th:e="ENVMAP_BLENDING_ADD";break}return e}function zm(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Hm(s,e,t,n){const i=s.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const c=Nm(t),l=Om(t),h=km(t),d=Bm(t),u=zm(t),p=Rm(t),g=Cm(r),_=i.createProgram();let m,f,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ki).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ki).join(`
`),f.length>0&&(f+=`
`)):(m=[Sl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ki).join(`
`),f=[Sl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Vn?"#define TONE_MAPPING":"",t.toneMapping!==Vn?We.tonemapping_pars_fragment:"",t.toneMapping!==Vn?wm("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",We.colorspace_pars_fragment,Tm("linearToOutputTexel",t.outputColorSpace),Am(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ki).join(`
`)),a=Na(a),a=xl(a,t),a=Ml(a,t),o=Na(o),o=xl(o,t),o=Ml(o,t),a=yl(a),o=yl(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===Eo?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Eo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const b=x+m+a,v=x+f+o,T=gl(i,i.VERTEX_SHADER,b),A=gl(i,i.FRAGMENT_SHADER,v);i.attachShader(_,T),i.attachShader(_,A),t.index0AttributeName!==void 0?i.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function P(L){if(s.debug.checkShaderErrors){const k=i.getProgramInfoLog(_)||"",G=i.getShaderInfoLog(T)||"",q=i.getShaderInfoLog(A)||"",$=k.trim(),U=G.trim(),Y=q.trim();let z=!0,J=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(z=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,_,T,A);else{const se=vl(i,T,"vertex"),ae=vl(i,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+$+`
`+se+`
`+ae)}else $!==""?console.warn("THREE.WebGLProgram: Program Info Log:",$):(U===""||Y==="")&&(J=!1);J&&(L.diagnostics={runnable:z,programLog:$,vertexShader:{log:U,prefix:m},fragmentShader:{log:Y,prefix:f}})}i.deleteShader(T),i.deleteShader(A),C=new qs(i,_),S=Pm(i,_)}let C;this.getUniforms=function(){return C===void 0&&P(this),C};let S;this.getAttributes=function(){return S===void 0&&P(this),S};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=i.getProgramParameter(_,ym)),y},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Sm++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=T,this.fragmentShader=A,this}let Vm=0;class Gm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Wm(e),t.set(e,n)),n}}class Wm{constructor(e){this.id=Vm++,this.code=e,this.usedTimes=0}}function jm(s,e,t,n,i,r,a){const o=new Qa,c=new Gm,l=new Set,h=[],d=i.logarithmicDepthBuffer,u=i.vertexTextures;let p=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return l.add(S),S===0?"uv":`uv${S}`}function m(S,y,L,k,G){const q=k.fog,$=G.geometry,U=S.isMeshStandardMaterial?k.environment:null,Y=(S.isMeshStandardMaterial?t:e).get(S.envMap||U),z=Y&&Y.mapping===er?Y.image.height:null,J=g[S.type];S.precision!==null&&(p=i.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));const se=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,ae=se!==void 0?se.length:0;let ve=0;$.morphAttributes.position!==void 0&&(ve=1),$.morphAttributes.normal!==void 0&&(ve=2),$.morphAttributes.color!==void 0&&(ve=3);let ge,pe,le,F;if(J){const Ze=hn[J];ge=Ze.vertexShader,pe=Ze.fragmentShader}else ge=S.vertexShader,pe=S.fragmentShader,c.update(S),le=c.getVertexShaderID(S),F=c.getFragmentShaderID(S);const H=s.getRenderTarget(),re=s.state.buffers.depth.getReversed(),Re=G.isInstancedMesh===!0,ye=G.isBatchedMesh===!0,qe=!!S.map,Ct=!!S.matcap,D=!!Y,dt=!!S.aoMap,ze=!!S.lightMap,Oe=!!S.bumpMap,be=!!S.normalMap,ut=!!S.displacementMap,Ee=!!S.emissiveMap,Ge=!!S.metalnessMap,Tt=!!S.roughnessMap,_t=S.anisotropy>0,R=S.clearcoat>0,M=S.dispersion>0,B=S.iridescence>0,X=S.sheen>0,Q=S.transmission>0,j=_t&&!!S.anisotropyMap,Ce=R&&!!S.clearcoatMap,oe=R&&!!S.clearcoatNormalMap,Te=R&&!!S.clearcoatRoughnessMap,we=B&&!!S.iridescenceMap,ne=B&&!!S.iridescenceThicknessMap,fe=X&&!!S.sheenColorMap,Fe=X&&!!S.sheenRoughnessMap,Ae=!!S.specularMap,de=!!S.specularColorMap,He=!!S.specularIntensityMap,I=Q&&!!S.transmissionMap,ie=Q&&!!S.thicknessMap,ce=!!S.gradientMap,xe=!!S.alphaMap,ee=S.alphaTest>0,K=!!S.alphaHash,Se=!!S.extensions;let Be=Vn;S.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(Be=s.toneMapping);const at={shaderID:J,shaderType:S.type,shaderName:S.name,vertexShader:ge,fragmentShader:pe,defines:S.defines,customVertexShaderID:le,customFragmentShaderID:F,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:ye,batchingColor:ye&&G._colorsTexture!==null,instancing:Re,instancingColor:Re&&G.instanceColor!==null,instancingMorph:Re&&G.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:H===null?s.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:Ui,alphaToCoverage:!!S.alphaToCoverage,map:qe,matcap:Ct,envMap:D,envMapMode:D&&Y.mapping,envMapCubeUVHeight:z,aoMap:dt,lightMap:ze,bumpMap:Oe,normalMap:be,displacementMap:u&&ut,emissiveMap:Ee,normalMapObjectSpace:be&&S.normalMapType===dh,normalMapTangentSpace:be&&S.normalMapType===tc,metalnessMap:Ge,roughnessMap:Tt,anisotropy:_t,anisotropyMap:j,clearcoat:R,clearcoatMap:Ce,clearcoatNormalMap:oe,clearcoatRoughnessMap:Te,dispersion:M,iridescence:B,iridescenceMap:we,iridescenceThicknessMap:ne,sheen:X,sheenColorMap:fe,sheenRoughnessMap:Fe,specularMap:Ae,specularColorMap:de,specularIntensityMap:He,transmission:Q,transmissionMap:I,thicknessMap:ie,gradientMap:ce,opaque:S.transparent===!1&&S.blending===Ci&&S.alphaToCoverage===!1,alphaMap:xe,alphaTest:ee,alphaHash:K,combine:S.combine,mapUv:qe&&_(S.map.channel),aoMapUv:dt&&_(S.aoMap.channel),lightMapUv:ze&&_(S.lightMap.channel),bumpMapUv:Oe&&_(S.bumpMap.channel),normalMapUv:be&&_(S.normalMap.channel),displacementMapUv:ut&&_(S.displacementMap.channel),emissiveMapUv:Ee&&_(S.emissiveMap.channel),metalnessMapUv:Ge&&_(S.metalnessMap.channel),roughnessMapUv:Tt&&_(S.roughnessMap.channel),anisotropyMapUv:j&&_(S.anisotropyMap.channel),clearcoatMapUv:Ce&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:oe&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Te&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:we&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:ne&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:Fe&&_(S.sheenRoughnessMap.channel),specularMapUv:Ae&&_(S.specularMap.channel),specularColorMapUv:de&&_(S.specularColorMap.channel),specularIntensityMapUv:He&&_(S.specularIntensityMap.channel),transmissionMapUv:I&&_(S.transmissionMap.channel),thicknessMapUv:ie&&_(S.thicknessMap.channel),alphaMapUv:xe&&_(S.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(be||_t),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!$.attributes.uv&&(qe||xe),fog:!!q,useFog:S.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:re,skinning:G.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:ae,morphTextureStride:ve,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:s.shadowMap.enabled&&L.length>0,shadowMapType:s.shadowMap.type,toneMapping:Be,decodeVideoTexture:qe&&S.map.isVideoTexture===!0&&Ke.getTransfer(S.map.colorSpace)===tt,decodeVideoTextureEmissive:Ee&&S.emissiveMap.isVideoTexture===!0&&Ke.getTransfer(S.emissiveMap.colorSpace)===tt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===It,flipSided:S.side===kt,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Se&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Se&&S.extensions.multiDraw===!0||ye)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return at.vertexUv1s=l.has(1),at.vertexUv2s=l.has(2),at.vertexUv3s=l.has(3),l.clear(),at}function f(S){const y=[];if(S.shaderID?y.push(S.shaderID):(y.push(S.customVertexShaderID),y.push(S.customFragmentShaderID)),S.defines!==void 0)for(const L in S.defines)y.push(L),y.push(S.defines[L]);return S.isRawShaderMaterial===!1&&(x(y,S),b(y,S),y.push(s.outputColorSpace)),y.push(S.customProgramCacheKey),y.join()}function x(S,y){S.push(y.precision),S.push(y.outputColorSpace),S.push(y.envMapMode),S.push(y.envMapCubeUVHeight),S.push(y.mapUv),S.push(y.alphaMapUv),S.push(y.lightMapUv),S.push(y.aoMapUv),S.push(y.bumpMapUv),S.push(y.normalMapUv),S.push(y.displacementMapUv),S.push(y.emissiveMapUv),S.push(y.metalnessMapUv),S.push(y.roughnessMapUv),S.push(y.anisotropyMapUv),S.push(y.clearcoatMapUv),S.push(y.clearcoatNormalMapUv),S.push(y.clearcoatRoughnessMapUv),S.push(y.iridescenceMapUv),S.push(y.iridescenceThicknessMapUv),S.push(y.sheenColorMapUv),S.push(y.sheenRoughnessMapUv),S.push(y.specularMapUv),S.push(y.specularColorMapUv),S.push(y.specularIntensityMapUv),S.push(y.transmissionMapUv),S.push(y.thicknessMapUv),S.push(y.combine),S.push(y.fogExp2),S.push(y.sizeAttenuation),S.push(y.morphTargetsCount),S.push(y.morphAttributeCount),S.push(y.numDirLights),S.push(y.numPointLights),S.push(y.numSpotLights),S.push(y.numSpotLightMaps),S.push(y.numHemiLights),S.push(y.numRectAreaLights),S.push(y.numDirLightShadows),S.push(y.numPointLightShadows),S.push(y.numSpotLightShadows),S.push(y.numSpotLightShadowsWithMaps),S.push(y.numLightProbes),S.push(y.shadowMapType),S.push(y.toneMapping),S.push(y.numClippingPlanes),S.push(y.numClipIntersection),S.push(y.depthPacking)}function b(S,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),y.gradientMap&&o.enable(22),S.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),S.push(o.mask)}function v(S){const y=g[S.type];let L;if(y){const k=hn[y];L=td.clone(k.uniforms)}else L=S.uniforms;return L}function T(S,y){let L;for(let k=0,G=h.length;k<G;k++){const q=h[k];if(q.cacheKey===y){L=q,++L.usedTimes;break}}return L===void 0&&(L=new Hm(s,y,S,r),h.push(L)),L}function A(S){if(--S.usedTimes===0){const y=h.indexOf(S);h[y]=h[h.length-1],h.pop(),S.destroy()}}function P(S){c.remove(S)}function C(){c.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:v,acquireProgram:T,releaseProgram:A,releaseShaderCache:P,programs:h,dispose:C}}function $m(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,c){s.get(a)[o]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function Xm(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function bl(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function El(){const s=[];let e=0;const t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(d,u,p,g,_,m){let f=s[e];return f===void 0?(f={id:d.id,object:d,geometry:u,material:p,groupOrder:g,renderOrder:d.renderOrder,z:_,group:m},s[e]=f):(f.id=d.id,f.object=d,f.geometry=u,f.material=p,f.groupOrder=g,f.renderOrder=d.renderOrder,f.z=_,f.group=m),e++,f}function o(d,u,p,g,_,m){const f=a(d,u,p,g,_,m);p.transmission>0?n.push(f):p.transparent===!0?i.push(f):t.push(f)}function c(d,u,p,g,_,m){const f=a(d,u,p,g,_,m);p.transmission>0?n.unshift(f):p.transparent===!0?i.unshift(f):t.unshift(f)}function l(d,u){t.length>1&&t.sort(d||Xm),n.length>1&&n.sort(u||bl),i.length>1&&i.sort(u||bl)}function h(){for(let d=e,u=s.length;d<u;d++){const p=s[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:o,unshift:c,finish:h,sort:l}}function qm(){let s=new WeakMap;function e(n,i){const r=s.get(n);let a;return r===void 0?(a=new El,s.set(n,[a])):i>=r.length?(a=new El,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function Ym(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new w,color:new Ne};break;case"SpotLight":t={position:new w,direction:new w,color:new Ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new w,color:new Ne,distance:0,decay:0};break;case"HemisphereLight":t={direction:new w,skyColor:new Ne,groundColor:new Ne};break;case"RectAreaLight":t={color:new Ne,position:new w,halfWidth:new w,halfHeight:new w};break}return s[e.id]=t,t}}}function Km(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let Zm=0;function Jm(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Qm(s){const e=new Ym,t=Km(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new w);const i=new w,r=new ht,a=new ht;function o(l){let h=0,d=0,u=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let p=0,g=0,_=0,m=0,f=0,x=0,b=0,v=0,T=0,A=0,P=0;l.sort(Jm);for(let S=0,y=l.length;S<y;S++){const L=l[S],k=L.color,G=L.intensity,q=L.distance,$=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=k.r*G,d+=k.g*G,u+=k.b*G;else if(L.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(L.sh.coefficients[U],G);P++}else if(L.isDirectionalLight){const U=e.get(L);if(U.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const Y=L.shadow,z=t.get(L);z.shadowIntensity=Y.intensity,z.shadowBias=Y.bias,z.shadowNormalBias=Y.normalBias,z.shadowRadius=Y.radius,z.shadowMapSize=Y.mapSize,n.directionalShadow[p]=z,n.directionalShadowMap[p]=$,n.directionalShadowMatrix[p]=L.shadow.matrix,x++}n.directional[p]=U,p++}else if(L.isSpotLight){const U=e.get(L);U.position.setFromMatrixPosition(L.matrixWorld),U.color.copy(k).multiplyScalar(G),U.distance=q,U.coneCos=Math.cos(L.angle),U.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),U.decay=L.decay,n.spot[_]=U;const Y=L.shadow;if(L.map&&(n.spotLightMap[T]=L.map,T++,Y.updateMatrices(L),L.castShadow&&A++),n.spotLightMatrix[_]=Y.matrix,L.castShadow){const z=t.get(L);z.shadowIntensity=Y.intensity,z.shadowBias=Y.bias,z.shadowNormalBias=Y.normalBias,z.shadowRadius=Y.radius,z.shadowMapSize=Y.mapSize,n.spotShadow[_]=z,n.spotShadowMap[_]=$,v++}_++}else if(L.isRectAreaLight){const U=e.get(L);U.color.copy(k).multiplyScalar(G),U.halfWidth.set(L.width*.5,0,0),U.halfHeight.set(0,L.height*.5,0),n.rectArea[m]=U,m++}else if(L.isPointLight){const U=e.get(L);if(U.color.copy(L.color).multiplyScalar(L.intensity),U.distance=L.distance,U.decay=L.decay,L.castShadow){const Y=L.shadow,z=t.get(L);z.shadowIntensity=Y.intensity,z.shadowBias=Y.bias,z.shadowNormalBias=Y.normalBias,z.shadowRadius=Y.radius,z.shadowMapSize=Y.mapSize,z.shadowCameraNear=Y.camera.near,z.shadowCameraFar=Y.camera.far,n.pointShadow[g]=z,n.pointShadowMap[g]=$,n.pointShadowMatrix[g]=L.shadow.matrix,b++}n.point[g]=U,g++}else if(L.isHemisphereLight){const U=e.get(L);U.skyColor.copy(L.color).multiplyScalar(G),U.groundColor.copy(L.groundColor).multiplyScalar(G),n.hemi[f]=U,f++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=he.LTC_FLOAT_1,n.rectAreaLTC2=he.LTC_FLOAT_2):(n.rectAreaLTC1=he.LTC_HALF_1,n.rectAreaLTC2=he.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;const C=n.hash;(C.directionalLength!==p||C.pointLength!==g||C.spotLength!==_||C.rectAreaLength!==m||C.hemiLength!==f||C.numDirectionalShadows!==x||C.numPointShadows!==b||C.numSpotShadows!==v||C.numSpotMaps!==T||C.numLightProbes!==P)&&(n.directional.length=p,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=v+T-A,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=P,C.directionalLength=p,C.pointLength=g,C.spotLength=_,C.rectAreaLength=m,C.hemiLength=f,C.numDirectionalShadows=x,C.numPointShadows=b,C.numSpotShadows=v,C.numSpotMaps=T,C.numLightProbes=P,n.version=Zm++)}function c(l,h){let d=0,u=0,p=0,g=0,_=0;const m=h.matrixWorldInverse;for(let f=0,x=l.length;f<x;f++){const b=l[f];if(b.isDirectionalLight){const v=n.directional[d];v.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),d++}else if(b.isSpotLight){const v=n.spot[p];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),p++}else if(b.isRectAreaLight){const v=n.rectArea[g];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),a.identity(),r.copy(b.matrixWorld),r.premultiply(m),a.extractRotation(r),v.halfWidth.set(b.width*.5,0,0),v.halfHeight.set(0,b.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),g++}else if(b.isPointLight){const v=n.point[u];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),u++}else if(b.isHemisphereLight){const v=n.hemi[_];v.direction.setFromMatrixPosition(b.matrixWorld),v.direction.transformDirection(m),_++}}}return{setup:o,setupView:c,state:n}}function Tl(s){const e=new Qm(s),t=[],n=[];function i(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function c(h){e.setupView(t,h)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function eg(s){let e=new WeakMap;function t(i,r=0){const a=e.get(i);let o;return a===void 0?(o=new Tl(s),e.set(i,[o])):r>=a.length?(o=new Tl(s),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const tg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ng=`uniform sampler2D shadow_pass;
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
}`;function ig(s,e,t){let n=new to;const i=new Ie,r=new Ie,a=new it,o=new fd({depthPacking:hh}),c=new pd,l={},h=t.maxTextureSize,d={[Wn]:kt,[kt]:Wn,[It]:It},u=new jn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ie},radius:{value:4}},vertexShader:tg,fragmentShader:ng}),p=u.clone();p.defines.HORIZONTAL_PASS=1;const g=new xt;g.setAttribute("position",new un(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Le(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Vl;let f=this.type;this.render=function(A,P,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;const S=s.getRenderTarget(),y=s.getActiveCubeFace(),L=s.getActiveMipmapLevel(),k=s.state;k.setBlending(Hn),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const G=f!==bn&&this.type===bn,q=f===bn&&this.type!==bn;for(let $=0,U=A.length;$<U;$++){const Y=A[$],z=Y.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;i.copy(z.mapSize);const J=z.getFrameExtents();if(i.multiply(J),r.copy(z.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/J.x),i.x=r.x*J.x,z.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/J.y),i.y=r.y*J.y,z.mapSize.y=r.y)),z.map===null||G===!0||q===!0){const ae=this.type!==bn?{minFilter:qt,magFilter:qt}:{};z.map!==null&&z.map.dispose(),z.map=new oi(i.x,i.y,ae),z.map.texture.name=Y.name+".shadowMap",z.camera.updateProjectionMatrix()}s.setRenderTarget(z.map),s.clear();const se=z.getViewportCount();for(let ae=0;ae<se;ae++){const ve=z.getViewport(ae);a.set(r.x*ve.x,r.y*ve.y,r.x*ve.z,r.y*ve.w),k.viewport(a),z.updateMatrices(Y,ae),n=z.getFrustum(),v(P,C,z.camera,Y,this.type)}z.isPointLightShadow!==!0&&this.type===bn&&x(z,C),z.needsUpdate=!1}f=this.type,m.needsUpdate=!1,s.setRenderTarget(S,y,L)};function x(A,P){const C=e.update(_);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new oi(i.x,i.y)),u.uniforms.shadow_pass.value=A.map.texture,u.uniforms.resolution.value=A.mapSize,u.uniforms.radius.value=A.radius,s.setRenderTarget(A.mapPass),s.clear(),s.renderBufferDirect(P,null,C,u,_,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,s.setRenderTarget(A.map),s.clear(),s.renderBufferDirect(P,null,C,p,_,null)}function b(A,P,C,S){let y=null;const L=C.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(L!==void 0)y=L;else if(y=C.isPointLight===!0?c:o,s.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){const k=y.uuid,G=P.uuid;let q=l[k];q===void 0&&(q={},l[k]=q);let $=q[G];$===void 0&&($=y.clone(),q[G]=$,P.addEventListener("dispose",T)),y=$}if(y.visible=P.visible,y.wireframe=P.wireframe,S===bn?y.side=P.shadowSide!==null?P.shadowSide:P.side:y.side=P.shadowSide!==null?P.shadowSide:d[P.side],y.alphaMap=P.alphaMap,y.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,y.map=P.map,y.clipShadows=P.clipShadows,y.clippingPlanes=P.clippingPlanes,y.clipIntersection=P.clipIntersection,y.displacementMap=P.displacementMap,y.displacementScale=P.displacementScale,y.displacementBias=P.displacementBias,y.wireframeLinewidth=P.wireframeLinewidth,y.linewidth=P.linewidth,C.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const k=s.properties.get(y);k.light=C}return y}function v(A,P,C,S,y){if(A.visible===!1)return;if(A.layers.test(P.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&y===bn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,A.matrixWorld);const G=e.update(A),q=A.material;if(Array.isArray(q)){const $=G.groups;for(let U=0,Y=$.length;U<Y;U++){const z=$[U],J=q[z.materialIndex];if(J&&J.visible){const se=b(A,J,S,y);A.onBeforeShadow(s,A,P,C,G,se,z),s.renderBufferDirect(C,null,G,se,A,z),A.onAfterShadow(s,A,P,C,G,se,z)}}}else if(q.visible){const $=b(A,q,S,y);A.onBeforeShadow(s,A,P,C,G,$,null),s.renderBufferDirect(C,null,G,$,A,null),A.onAfterShadow(s,A,P,C,G,$,null)}}const k=A.children;for(let G=0,q=k.length;G<q;G++)v(k[G],P,C,S,y)}function T(A){A.target.removeEventListener("dispose",T);for(const C in l){const S=l[C],y=A.target.uuid;y in S&&(S[y].dispose(),delete S[y])}}}const sg={[Kr]:Zr,[Jr]:ta,[Qr]:na,[Di]:ea,[Zr]:Kr,[ta]:Jr,[na]:Qr,[ea]:Di};function rg(s,e){function t(){let I=!1;const ie=new it;let ce=null;const xe=new it(0,0,0,0);return{setMask:function(ee){ce!==ee&&!I&&(s.colorMask(ee,ee,ee,ee),ce=ee)},setLocked:function(ee){I=ee},setClear:function(ee,K,Se,Be,at){at===!0&&(ee*=Be,K*=Be,Se*=Be),ie.set(ee,K,Se,Be),xe.equals(ie)===!1&&(s.clearColor(ee,K,Se,Be),xe.copy(ie))},reset:function(){I=!1,ce=null,xe.set(-1,0,0,0)}}}function n(){let I=!1,ie=!1,ce=null,xe=null,ee=null;return{setReversed:function(K){if(ie!==K){const Se=e.get("EXT_clip_control");K?Se.clipControlEXT(Se.LOWER_LEFT_EXT,Se.ZERO_TO_ONE_EXT):Se.clipControlEXT(Se.LOWER_LEFT_EXT,Se.NEGATIVE_ONE_TO_ONE_EXT),ie=K;const Be=ee;ee=null,this.setClear(Be)}},getReversed:function(){return ie},setTest:function(K){K?H(s.DEPTH_TEST):re(s.DEPTH_TEST)},setMask:function(K){ce!==K&&!I&&(s.depthMask(K),ce=K)},setFunc:function(K){if(ie&&(K=sg[K]),xe!==K){switch(K){case Kr:s.depthFunc(s.NEVER);break;case Zr:s.depthFunc(s.ALWAYS);break;case Jr:s.depthFunc(s.LESS);break;case Di:s.depthFunc(s.LEQUAL);break;case Qr:s.depthFunc(s.EQUAL);break;case ea:s.depthFunc(s.GEQUAL);break;case ta:s.depthFunc(s.GREATER);break;case na:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}xe=K}},setLocked:function(K){I=K},setClear:function(K){ee!==K&&(ie&&(K=1-K),s.clearDepth(K),ee=K)},reset:function(){I=!1,ce=null,xe=null,ee=null,ie=!1}}}function i(){let I=!1,ie=null,ce=null,xe=null,ee=null,K=null,Se=null,Be=null,at=null;return{setTest:function(Ze){I||(Ze?H(s.STENCIL_TEST):re(s.STENCIL_TEST))},setMask:function(Ze){ie!==Ze&&!I&&(s.stencilMask(Ze),ie=Ze)},setFunc:function(Ze,gn,ln){(ce!==Ze||xe!==gn||ee!==ln)&&(s.stencilFunc(Ze,gn,ln),ce=Ze,xe=gn,ee=ln)},setOp:function(Ze,gn,ln){(K!==Ze||Se!==gn||Be!==ln)&&(s.stencilOp(Ze,gn,ln),K=Ze,Se=gn,Be=ln)},setLocked:function(Ze){I=Ze},setClear:function(Ze){at!==Ze&&(s.clearStencil(Ze),at=Ze)},reset:function(){I=!1,ie=null,ce=null,xe=null,ee=null,K=null,Se=null,Be=null,at=null}}}const r=new t,a=new n,o=new i,c=new WeakMap,l=new WeakMap;let h={},d={},u=new WeakMap,p=[],g=null,_=!1,m=null,f=null,x=null,b=null,v=null,T=null,A=null,P=new Ne(0,0,0),C=0,S=!1,y=null,L=null,k=null,G=null,q=null;const $=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let U=!1,Y=0;const z=s.getParameter(s.VERSION);z.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(z)[1]),U=Y>=1):z.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),U=Y>=2);let J=null,se={};const ae=s.getParameter(s.SCISSOR_BOX),ve=s.getParameter(s.VIEWPORT),ge=new it().fromArray(ae),pe=new it().fromArray(ve);function le(I,ie,ce,xe){const ee=new Uint8Array(4),K=s.createTexture();s.bindTexture(I,K),s.texParameteri(I,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(I,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Se=0;Se<ce;Se++)I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY?s.texImage3D(ie,0,s.RGBA,1,1,xe,0,s.RGBA,s.UNSIGNED_BYTE,ee):s.texImage2D(ie+Se,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ee);return K}const F={};F[s.TEXTURE_2D]=le(s.TEXTURE_2D,s.TEXTURE_2D,1),F[s.TEXTURE_CUBE_MAP]=le(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),F[s.TEXTURE_2D_ARRAY]=le(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),F[s.TEXTURE_3D]=le(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),H(s.DEPTH_TEST),a.setFunc(Di),Oe(!1),be(vo),H(s.CULL_FACE),dt(Hn);function H(I){h[I]!==!0&&(s.enable(I),h[I]=!0)}function re(I){h[I]!==!1&&(s.disable(I),h[I]=!1)}function Re(I,ie){return d[I]!==ie?(s.bindFramebuffer(I,ie),d[I]=ie,I===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=ie),I===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=ie),!0):!1}function ye(I,ie){let ce=p,xe=!1;if(I){ce=u.get(ie),ce===void 0&&(ce=[],u.set(ie,ce));const ee=I.textures;if(ce.length!==ee.length||ce[0]!==s.COLOR_ATTACHMENT0){for(let K=0,Se=ee.length;K<Se;K++)ce[K]=s.COLOR_ATTACHMENT0+K;ce.length=ee.length,xe=!0}}else ce[0]!==s.BACK&&(ce[0]=s.BACK,xe=!0);xe&&s.drawBuffers(ce)}function qe(I){return g!==I?(s.useProgram(I),g=I,!0):!1}const Ct={[ni]:s.FUNC_ADD,[Oc]:s.FUNC_SUBTRACT,[kc]:s.FUNC_REVERSE_SUBTRACT};Ct[Bc]=s.MIN,Ct[zc]=s.MAX;const D={[Hc]:s.ZERO,[Vc]:s.ONE,[Gc]:s.SRC_COLOR,[qr]:s.SRC_ALPHA,[Yc]:s.SRC_ALPHA_SATURATE,[Xc]:s.DST_COLOR,[jc]:s.DST_ALPHA,[Wc]:s.ONE_MINUS_SRC_COLOR,[Yr]:s.ONE_MINUS_SRC_ALPHA,[qc]:s.ONE_MINUS_DST_COLOR,[$c]:s.ONE_MINUS_DST_ALPHA,[Kc]:s.CONSTANT_COLOR,[Zc]:s.ONE_MINUS_CONSTANT_COLOR,[Jc]:s.CONSTANT_ALPHA,[Qc]:s.ONE_MINUS_CONSTANT_ALPHA};function dt(I,ie,ce,xe,ee,K,Se,Be,at,Ze){if(I===Hn){_===!0&&(re(s.BLEND),_=!1);return}if(_===!1&&(H(s.BLEND),_=!0),I!==Nc){if(I!==m||Ze!==S){if((f!==ni||v!==ni)&&(s.blendEquation(s.FUNC_ADD),f=ni,v=ni),Ze)switch(I){case Ci:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case xo:s.blendFunc(s.ONE,s.ONE);break;case Mo:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case yo:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case Ci:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case xo:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Mo:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case yo:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}x=null,b=null,T=null,A=null,P.set(0,0,0),C=0,m=I,S=Ze}return}ee=ee||ie,K=K||ce,Se=Se||xe,(ie!==f||ee!==v)&&(s.blendEquationSeparate(Ct[ie],Ct[ee]),f=ie,v=ee),(ce!==x||xe!==b||K!==T||Se!==A)&&(s.blendFuncSeparate(D[ce],D[xe],D[K],D[Se]),x=ce,b=xe,T=K,A=Se),(Be.equals(P)===!1||at!==C)&&(s.blendColor(Be.r,Be.g,Be.b,at),P.copy(Be),C=at),m=I,S=!1}function ze(I,ie){I.side===It?re(s.CULL_FACE):H(s.CULL_FACE);let ce=I.side===kt;ie&&(ce=!ce),Oe(ce),I.blending===Ci&&I.transparent===!1?dt(Hn):dt(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);const xe=I.stencilWrite;o.setTest(xe),xe&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Ee(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?H(s.SAMPLE_ALPHA_TO_COVERAGE):re(s.SAMPLE_ALPHA_TO_COVERAGE)}function Oe(I){y!==I&&(I?s.frontFace(s.CW):s.frontFace(s.CCW),y=I)}function be(I){I!==Uc?(H(s.CULL_FACE),I!==L&&(I===vo?s.cullFace(s.BACK):I===Fc?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):re(s.CULL_FACE),L=I}function ut(I){I!==k&&(U&&s.lineWidth(I),k=I)}function Ee(I,ie,ce){I?(H(s.POLYGON_OFFSET_FILL),(G!==ie||q!==ce)&&(s.polygonOffset(ie,ce),G=ie,q=ce)):re(s.POLYGON_OFFSET_FILL)}function Ge(I){I?H(s.SCISSOR_TEST):re(s.SCISSOR_TEST)}function Tt(I){I===void 0&&(I=s.TEXTURE0+$-1),J!==I&&(s.activeTexture(I),J=I)}function _t(I,ie,ce){ce===void 0&&(J===null?ce=s.TEXTURE0+$-1:ce=J);let xe=se[ce];xe===void 0&&(xe={type:void 0,texture:void 0},se[ce]=xe),(xe.type!==I||xe.texture!==ie)&&(J!==ce&&(s.activeTexture(ce),J=ce),s.bindTexture(I,ie||F[I]),xe.type=I,xe.texture=ie)}function R(){const I=se[J];I!==void 0&&I.type!==void 0&&(s.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function M(){try{s.compressedTexImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function B(){try{s.compressedTexImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function X(){try{s.texSubImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Q(){try{s.texSubImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function j(){try{s.compressedTexSubImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ce(){try{s.compressedTexSubImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function oe(){try{s.texStorage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Te(){try{s.texStorage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function we(){try{s.texImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ne(){try{s.texImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function fe(I){ge.equals(I)===!1&&(s.scissor(I.x,I.y,I.z,I.w),ge.copy(I))}function Fe(I){pe.equals(I)===!1&&(s.viewport(I.x,I.y,I.z,I.w),pe.copy(I))}function Ae(I,ie){let ce=l.get(ie);ce===void 0&&(ce=new WeakMap,l.set(ie,ce));let xe=ce.get(I);xe===void 0&&(xe=s.getUniformBlockIndex(ie,I.name),ce.set(I,xe))}function de(I,ie){const xe=l.get(ie).get(I);c.get(ie)!==xe&&(s.uniformBlockBinding(ie,xe,I.__bindingPointIndex),c.set(ie,xe))}function He(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},J=null,se={},d={},u=new WeakMap,p=[],g=null,_=!1,m=null,f=null,x=null,b=null,v=null,T=null,A=null,P=new Ne(0,0,0),C=0,S=!1,y=null,L=null,k=null,G=null,q=null,ge.set(0,0,s.canvas.width,s.canvas.height),pe.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:H,disable:re,bindFramebuffer:Re,drawBuffers:ye,useProgram:qe,setBlending:dt,setMaterial:ze,setFlipSided:Oe,setCullFace:be,setLineWidth:ut,setPolygonOffset:Ee,setScissorTest:Ge,activeTexture:Tt,bindTexture:_t,unbindTexture:R,compressedTexImage2D:M,compressedTexImage3D:B,texImage2D:we,texImage3D:ne,updateUBOMapping:Ae,uniformBlockBinding:de,texStorage2D:oe,texStorage3D:Te,texSubImage2D:X,texSubImage3D:Q,compressedTexSubImage2D:j,compressedTexSubImage3D:Ce,scissor:fe,viewport:Fe,reset:He}}function ag(s,e,t,n,i,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ie,h=new WeakMap;let d;const u=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,M){return p?new OffscreenCanvas(R,M):rs("canvas")}function _(R,M,B){let X=1;const Q=_t(R);if((Q.width>B||Q.height>B)&&(X=B/Math.max(Q.width,Q.height)),X<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const j=Math.floor(X*Q.width),Ce=Math.floor(X*Q.height);d===void 0&&(d=g(j,Ce));const oe=M?g(j,Ce):d;return oe.width=j,oe.height=Ce,oe.getContext("2d").drawImage(R,0,0,j,Ce),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+j+"x"+Ce+")."),oe}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),R;return R}function m(R){return R.generateMipmaps}function f(R){s.generateMipmap(R)}function x(R){return R.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?s.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function b(R,M,B,X,Q=!1){if(R!==null){if(s[R]!==void 0)return s[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let j=M;if(M===s.RED&&(B===s.FLOAT&&(j=s.R32F),B===s.HALF_FLOAT&&(j=s.R16F),B===s.UNSIGNED_BYTE&&(j=s.R8)),M===s.RED_INTEGER&&(B===s.UNSIGNED_BYTE&&(j=s.R8UI),B===s.UNSIGNED_SHORT&&(j=s.R16UI),B===s.UNSIGNED_INT&&(j=s.R32UI),B===s.BYTE&&(j=s.R8I),B===s.SHORT&&(j=s.R16I),B===s.INT&&(j=s.R32I)),M===s.RG&&(B===s.FLOAT&&(j=s.RG32F),B===s.HALF_FLOAT&&(j=s.RG16F),B===s.UNSIGNED_BYTE&&(j=s.RG8)),M===s.RG_INTEGER&&(B===s.UNSIGNED_BYTE&&(j=s.RG8UI),B===s.UNSIGNED_SHORT&&(j=s.RG16UI),B===s.UNSIGNED_INT&&(j=s.RG32UI),B===s.BYTE&&(j=s.RG8I),B===s.SHORT&&(j=s.RG16I),B===s.INT&&(j=s.RG32I)),M===s.RGB_INTEGER&&(B===s.UNSIGNED_BYTE&&(j=s.RGB8UI),B===s.UNSIGNED_SHORT&&(j=s.RGB16UI),B===s.UNSIGNED_INT&&(j=s.RGB32UI),B===s.BYTE&&(j=s.RGB8I),B===s.SHORT&&(j=s.RGB16I),B===s.INT&&(j=s.RGB32I)),M===s.RGBA_INTEGER&&(B===s.UNSIGNED_BYTE&&(j=s.RGBA8UI),B===s.UNSIGNED_SHORT&&(j=s.RGBA16UI),B===s.UNSIGNED_INT&&(j=s.RGBA32UI),B===s.BYTE&&(j=s.RGBA8I),B===s.SHORT&&(j=s.RGBA16I),B===s.INT&&(j=s.RGBA32I)),M===s.RGB&&(B===s.UNSIGNED_INT_5_9_9_9_REV&&(j=s.RGB9_E5),B===s.UNSIGNED_INT_10F_11F_11F_REV&&(j=s.R11F_G11F_B10F)),M===s.RGBA){const Ce=Q?Ks:Ke.getTransfer(X);B===s.FLOAT&&(j=s.RGBA32F),B===s.HALF_FLOAT&&(j=s.RGBA16F),B===s.UNSIGNED_BYTE&&(j=Ce===tt?s.SRGB8_ALPHA8:s.RGBA8),B===s.UNSIGNED_SHORT_4_4_4_4&&(j=s.RGBA4),B===s.UNSIGNED_SHORT_5_5_5_1&&(j=s.RGB5_A1)}return(j===s.R16F||j===s.R32F||j===s.RG16F||j===s.RG32F||j===s.RGBA16F||j===s.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function v(R,M){let B;return R?M===null||M===ri||M===ts?B=s.DEPTH24_STENCIL8:M===Rn?B=s.DEPTH32F_STENCIL8:M===es&&(B=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===ri||M===ts?B=s.DEPTH_COMPONENT24:M===Rn?B=s.DEPTH_COMPONENT32F:M===es&&(B=s.DEPTH_COMPONENT16),B}function T(R,M){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==qt&&R.minFilter!==Xt?Math.log2(Math.max(M.width,M.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?M.mipmaps.length:1}function A(R){const M=R.target;M.removeEventListener("dispose",A),C(M),M.isVideoTexture&&h.delete(M)}function P(R){const M=R.target;M.removeEventListener("dispose",P),y(M)}function C(R){const M=n.get(R);if(M.__webglInit===void 0)return;const B=R.source,X=u.get(B);if(X){const Q=X[M.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&S(R),Object.keys(X).length===0&&u.delete(B)}n.remove(R)}function S(R){const M=n.get(R);s.deleteTexture(M.__webglTexture);const B=R.source,X=u.get(B);delete X[M.__cacheKey],a.memory.textures--}function y(R){const M=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(M.__webglFramebuffer[X]))for(let Q=0;Q<M.__webglFramebuffer[X].length;Q++)s.deleteFramebuffer(M.__webglFramebuffer[X][Q]);else s.deleteFramebuffer(M.__webglFramebuffer[X]);M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer[X])}else{if(Array.isArray(M.__webglFramebuffer))for(let X=0;X<M.__webglFramebuffer.length;X++)s.deleteFramebuffer(M.__webglFramebuffer[X]);else s.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&s.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let X=0;X<M.__webglColorRenderbuffer.length;X++)M.__webglColorRenderbuffer[X]&&s.deleteRenderbuffer(M.__webglColorRenderbuffer[X]);M.__webglDepthRenderbuffer&&s.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const B=R.textures;for(let X=0,Q=B.length;X<Q;X++){const j=n.get(B[X]);j.__webglTexture&&(s.deleteTexture(j.__webglTexture),a.memory.textures--),n.remove(B[X])}n.remove(R)}let L=0;function k(){L=0}function G(){const R=L;return R>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+i.maxTextures),L+=1,R}function q(R){const M=[];return M.push(R.wrapS),M.push(R.wrapT),M.push(R.wrapR||0),M.push(R.magFilter),M.push(R.minFilter),M.push(R.anisotropy),M.push(R.internalFormat),M.push(R.format),M.push(R.type),M.push(R.generateMipmaps),M.push(R.premultiplyAlpha),M.push(R.flipY),M.push(R.unpackAlignment),M.push(R.colorSpace),M.join()}function $(R,M){const B=n.get(R);if(R.isVideoTexture&&Ge(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&B.__version!==R.version){const X=R.image;if(X===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(X.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{F(B,R,M);return}}else R.isExternalTexture&&(B.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,B.__webglTexture,s.TEXTURE0+M)}function U(R,M){const B=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&B.__version!==R.version){F(B,R,M);return}t.bindTexture(s.TEXTURE_2D_ARRAY,B.__webglTexture,s.TEXTURE0+M)}function Y(R,M){const B=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&B.__version!==R.version){F(B,R,M);return}t.bindTexture(s.TEXTURE_3D,B.__webglTexture,s.TEXTURE0+M)}function z(R,M){const B=n.get(R);if(R.version>0&&B.__version!==R.version){H(B,R,M);return}t.bindTexture(s.TEXTURE_CUBE_MAP,B.__webglTexture,s.TEXTURE0+M)}const J={[Ys]:s.REPEAT,[wn]:s.CLAMP_TO_EDGE,[ra]:s.MIRRORED_REPEAT},se={[qt]:s.NEAREST,[lh]:s.NEAREST_MIPMAP_NEAREST,[_s]:s.NEAREST_MIPMAP_LINEAR,[Xt]:s.LINEAR,[ar]:s.LINEAR_MIPMAP_NEAREST,[An]:s.LINEAR_MIPMAP_LINEAR},ae={[uh]:s.NEVER,[vh]:s.ALWAYS,[fh]:s.LESS,[nc]:s.LEQUAL,[ph]:s.EQUAL,[_h]:s.GEQUAL,[mh]:s.GREATER,[gh]:s.NOTEQUAL};function ve(R,M){if(M.type===Rn&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===Xt||M.magFilter===ar||M.magFilter===_s||M.magFilter===An||M.minFilter===Xt||M.minFilter===ar||M.minFilter===_s||M.minFilter===An)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(R,s.TEXTURE_WRAP_S,J[M.wrapS]),s.texParameteri(R,s.TEXTURE_WRAP_T,J[M.wrapT]),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,J[M.wrapR]),s.texParameteri(R,s.TEXTURE_MAG_FILTER,se[M.magFilter]),s.texParameteri(R,s.TEXTURE_MIN_FILTER,se[M.minFilter]),M.compareFunction&&(s.texParameteri(R,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(R,s.TEXTURE_COMPARE_FUNC,ae[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===qt||M.minFilter!==_s&&M.minFilter!==An||M.type===Rn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){const B=e.get("EXT_texture_filter_anisotropic");s.texParameterf(R,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,i.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function ge(R,M){let B=!1;R.__webglInit===void 0&&(R.__webglInit=!0,M.addEventListener("dispose",A));const X=M.source;let Q=u.get(X);Q===void 0&&(Q={},u.set(X,Q));const j=q(M);if(j!==R.__cacheKey){Q[j]===void 0&&(Q[j]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,B=!0),Q[j].usedTimes++;const Ce=Q[R.__cacheKey];Ce!==void 0&&(Q[R.__cacheKey].usedTimes--,Ce.usedTimes===0&&S(M)),R.__cacheKey=j,R.__webglTexture=Q[j].texture}return B}function pe(R,M,B){return Math.floor(Math.floor(R/B)/M)}function le(R,M,B,X){const j=R.updateRanges;if(j.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,M.width,M.height,B,X,M.data);else{j.sort((ne,fe)=>ne.start-fe.start);let Ce=0;for(let ne=1;ne<j.length;ne++){const fe=j[Ce],Fe=j[ne],Ae=fe.start+fe.count,de=pe(Fe.start,M.width,4),He=pe(fe.start,M.width,4);Fe.start<=Ae+1&&de===He&&pe(Fe.start+Fe.count-1,M.width,4)===de?fe.count=Math.max(fe.count,Fe.start+Fe.count-fe.start):(++Ce,j[Ce]=Fe)}j.length=Ce+1;const oe=s.getParameter(s.UNPACK_ROW_LENGTH),Te=s.getParameter(s.UNPACK_SKIP_PIXELS),we=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,M.width);for(let ne=0,fe=j.length;ne<fe;ne++){const Fe=j[ne],Ae=Math.floor(Fe.start/4),de=Math.ceil(Fe.count/4),He=Ae%M.width,I=Math.floor(Ae/M.width),ie=de,ce=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,He),s.pixelStorei(s.UNPACK_SKIP_ROWS,I),t.texSubImage2D(s.TEXTURE_2D,0,He,I,ie,ce,B,X,M.data)}R.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,oe),s.pixelStorei(s.UNPACK_SKIP_PIXELS,Te),s.pixelStorei(s.UNPACK_SKIP_ROWS,we)}}function F(R,M,B){let X=s.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(X=s.TEXTURE_2D_ARRAY),M.isData3DTexture&&(X=s.TEXTURE_3D);const Q=ge(R,M),j=M.source;t.bindTexture(X,R.__webglTexture,s.TEXTURE0+B);const Ce=n.get(j);if(j.version!==Ce.__version||Q===!0){t.activeTexture(s.TEXTURE0+B);const oe=Ke.getPrimaries(Ke.workingColorSpace),Te=M.colorSpace===Bn?null:Ke.getPrimaries(M.colorSpace),we=M.colorSpace===Bn||oe===Te?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,we);let ne=_(M.image,!1,i.maxTextureSize);ne=Tt(M,ne);const fe=r.convert(M.format,M.colorSpace),Fe=r.convert(M.type);let Ae=b(M.internalFormat,fe,Fe,M.colorSpace,M.isVideoTexture);ve(X,M);let de;const He=M.mipmaps,I=M.isVideoTexture!==!0,ie=Ce.__version===void 0||Q===!0,ce=j.dataReady,xe=T(M,ne);if(M.isDepthTexture)Ae=v(M.format===is,M.type),ie&&(I?t.texStorage2D(s.TEXTURE_2D,1,Ae,ne.width,ne.height):t.texImage2D(s.TEXTURE_2D,0,Ae,ne.width,ne.height,0,fe,Fe,null));else if(M.isDataTexture)if(He.length>0){I&&ie&&t.texStorage2D(s.TEXTURE_2D,xe,Ae,He[0].width,He[0].height);for(let ee=0,K=He.length;ee<K;ee++)de=He[ee],I?ce&&t.texSubImage2D(s.TEXTURE_2D,ee,0,0,de.width,de.height,fe,Fe,de.data):t.texImage2D(s.TEXTURE_2D,ee,Ae,de.width,de.height,0,fe,Fe,de.data);M.generateMipmaps=!1}else I?(ie&&t.texStorage2D(s.TEXTURE_2D,xe,Ae,ne.width,ne.height),ce&&le(M,ne,fe,Fe)):t.texImage2D(s.TEXTURE_2D,0,Ae,ne.width,ne.height,0,fe,Fe,ne.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){I&&ie&&t.texStorage3D(s.TEXTURE_2D_ARRAY,xe,Ae,He[0].width,He[0].height,ne.depth);for(let ee=0,K=He.length;ee<K;ee++)if(de=He[ee],M.format!==an)if(fe!==null)if(I){if(ce)if(M.layerUpdates.size>0){const Se=tl(de.width,de.height,M.format,M.type);for(const Be of M.layerUpdates){const at=de.data.subarray(Be*Se/de.data.BYTES_PER_ELEMENT,(Be+1)*Se/de.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ee,0,0,Be,de.width,de.height,1,fe,at)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ee,0,0,0,de.width,de.height,ne.depth,fe,de.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ee,Ae,de.width,de.height,ne.depth,0,de.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else I?ce&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,ee,0,0,0,de.width,de.height,ne.depth,fe,Fe,de.data):t.texImage3D(s.TEXTURE_2D_ARRAY,ee,Ae,de.width,de.height,ne.depth,0,fe,Fe,de.data)}else{I&&ie&&t.texStorage2D(s.TEXTURE_2D,xe,Ae,He[0].width,He[0].height);for(let ee=0,K=He.length;ee<K;ee++)de=He[ee],M.format!==an?fe!==null?I?ce&&t.compressedTexSubImage2D(s.TEXTURE_2D,ee,0,0,de.width,de.height,fe,de.data):t.compressedTexImage2D(s.TEXTURE_2D,ee,Ae,de.width,de.height,0,de.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):I?ce&&t.texSubImage2D(s.TEXTURE_2D,ee,0,0,de.width,de.height,fe,Fe,de.data):t.texImage2D(s.TEXTURE_2D,ee,Ae,de.width,de.height,0,fe,Fe,de.data)}else if(M.isDataArrayTexture)if(I){if(ie&&t.texStorage3D(s.TEXTURE_2D_ARRAY,xe,Ae,ne.width,ne.height,ne.depth),ce)if(M.layerUpdates.size>0){const ee=tl(ne.width,ne.height,M.format,M.type);for(const K of M.layerUpdates){const Se=ne.data.subarray(K*ee/ne.data.BYTES_PER_ELEMENT,(K+1)*ee/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,K,ne.width,ne.height,1,fe,Fe,Se)}M.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,fe,Fe,ne.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Ae,ne.width,ne.height,ne.depth,0,fe,Fe,ne.data);else if(M.isData3DTexture)I?(ie&&t.texStorage3D(s.TEXTURE_3D,xe,Ae,ne.width,ne.height,ne.depth),ce&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,fe,Fe,ne.data)):t.texImage3D(s.TEXTURE_3D,0,Ae,ne.width,ne.height,ne.depth,0,fe,Fe,ne.data);else if(M.isFramebufferTexture){if(ie)if(I)t.texStorage2D(s.TEXTURE_2D,xe,Ae,ne.width,ne.height);else{let ee=ne.width,K=ne.height;for(let Se=0;Se<xe;Se++)t.texImage2D(s.TEXTURE_2D,Se,Ae,ee,K,0,fe,Fe,null),ee>>=1,K>>=1}}else if(He.length>0){if(I&&ie){const ee=_t(He[0]);t.texStorage2D(s.TEXTURE_2D,xe,Ae,ee.width,ee.height)}for(let ee=0,K=He.length;ee<K;ee++)de=He[ee],I?ce&&t.texSubImage2D(s.TEXTURE_2D,ee,0,0,fe,Fe,de):t.texImage2D(s.TEXTURE_2D,ee,Ae,fe,Fe,de);M.generateMipmaps=!1}else if(I){if(ie){const ee=_t(ne);t.texStorage2D(s.TEXTURE_2D,xe,Ae,ee.width,ee.height)}ce&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,fe,Fe,ne)}else t.texImage2D(s.TEXTURE_2D,0,Ae,fe,Fe,ne);m(M)&&f(X),Ce.__version=j.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function H(R,M,B){if(M.image.length!==6)return;const X=ge(R,M),Q=M.source;t.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+B);const j=n.get(Q);if(Q.version!==j.__version||X===!0){t.activeTexture(s.TEXTURE0+B);const Ce=Ke.getPrimaries(Ke.workingColorSpace),oe=M.colorSpace===Bn?null:Ke.getPrimaries(M.colorSpace),Te=M.colorSpace===Bn||Ce===oe?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te);const we=M.isCompressedTexture||M.image[0].isCompressedTexture,ne=M.image[0]&&M.image[0].isDataTexture,fe=[];for(let K=0;K<6;K++)!we&&!ne?fe[K]=_(M.image[K],!0,i.maxCubemapSize):fe[K]=ne?M.image[K].image:M.image[K],fe[K]=Tt(M,fe[K]);const Fe=fe[0],Ae=r.convert(M.format,M.colorSpace),de=r.convert(M.type),He=b(M.internalFormat,Ae,de,M.colorSpace),I=M.isVideoTexture!==!0,ie=j.__version===void 0||X===!0,ce=Q.dataReady;let xe=T(M,Fe);ve(s.TEXTURE_CUBE_MAP,M);let ee;if(we){I&&ie&&t.texStorage2D(s.TEXTURE_CUBE_MAP,xe,He,Fe.width,Fe.height);for(let K=0;K<6;K++){ee=fe[K].mipmaps;for(let Se=0;Se<ee.length;Se++){const Be=ee[Se];M.format!==an?Ae!==null?I?ce&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,Se,0,0,Be.width,Be.height,Ae,Be.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,Se,He,Be.width,Be.height,0,Be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):I?ce&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,Se,0,0,Be.width,Be.height,Ae,de,Be.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,Se,He,Be.width,Be.height,0,Ae,de,Be.data)}}}else{if(ee=M.mipmaps,I&&ie){ee.length>0&&xe++;const K=_t(fe[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,xe,He,K.width,K.height)}for(let K=0;K<6;K++)if(ne){I?ce&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,fe[K].width,fe[K].height,Ae,de,fe[K].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,He,fe[K].width,fe[K].height,0,Ae,de,fe[K].data);for(let Se=0;Se<ee.length;Se++){const at=ee[Se].image[K].image;I?ce&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,Se+1,0,0,at.width,at.height,Ae,de,at.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,Se+1,He,at.width,at.height,0,Ae,de,at.data)}}else{I?ce&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Ae,de,fe[K]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,He,Ae,de,fe[K]);for(let Se=0;Se<ee.length;Se++){const Be=ee[Se];I?ce&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,Se+1,0,0,Ae,de,Be.image[K]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,Se+1,He,Ae,de,Be.image[K])}}}m(M)&&f(s.TEXTURE_CUBE_MAP),j.__version=Q.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function re(R,M,B,X,Q,j){const Ce=r.convert(B.format,B.colorSpace),oe=r.convert(B.type),Te=b(B.internalFormat,Ce,oe,B.colorSpace),we=n.get(M),ne=n.get(B);if(ne.__renderTarget=M,!we.__hasExternalTextures){const fe=Math.max(1,M.width>>j),Fe=Math.max(1,M.height>>j);Q===s.TEXTURE_3D||Q===s.TEXTURE_2D_ARRAY?t.texImage3D(Q,j,Te,fe,Fe,M.depth,0,Ce,oe,null):t.texImage2D(Q,j,Te,fe,Fe,0,Ce,oe,null)}t.bindFramebuffer(s.FRAMEBUFFER,R),Ee(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,X,Q,ne.__webglTexture,0,ut(M)):(Q===s.TEXTURE_2D||Q>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,X,Q,ne.__webglTexture,j),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Re(R,M,B){if(s.bindRenderbuffer(s.RENDERBUFFER,R),M.depthBuffer){const X=M.depthTexture,Q=X&&X.isDepthTexture?X.type:null,j=v(M.stencilBuffer,Q),Ce=M.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,oe=ut(M);Ee(M)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,oe,j,M.width,M.height):B?s.renderbufferStorageMultisample(s.RENDERBUFFER,oe,j,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,j,M.width,M.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ce,s.RENDERBUFFER,R)}else{const X=M.textures;for(let Q=0;Q<X.length;Q++){const j=X[Q],Ce=r.convert(j.format,j.colorSpace),oe=r.convert(j.type),Te=b(j.internalFormat,Ce,oe,j.colorSpace),we=ut(M);B&&Ee(M)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,we,Te,M.width,M.height):Ee(M)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,we,Te,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,Te,M.width,M.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ye(R,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,R),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const X=n.get(M.depthTexture);X.__renderTarget=M,(!X.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),$(M.depthTexture,0);const Q=X.__webglTexture,j=ut(M);if(M.depthTexture.format===ns)Ee(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Q,0,j):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Q,0);else if(M.depthTexture.format===is)Ee(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Q,0,j):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function qe(R){const M=n.get(R),B=R.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==R.depthTexture){const X=R.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),X){const Q=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,X.removeEventListener("dispose",Q)};X.addEventListener("dispose",Q),M.__depthDisposeCallback=Q}M.__boundDepthTexture=X}if(R.depthTexture&&!M.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");const X=R.texture.mipmaps;X&&X.length>0?ye(M.__webglFramebuffer[0],R):ye(M.__webglFramebuffer,R)}else if(B){M.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(t.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[X]),M.__webglDepthbuffer[X]===void 0)M.__webglDepthbuffer[X]=s.createRenderbuffer(),Re(M.__webglDepthbuffer[X],R,!1);else{const Q=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,j=M.__webglDepthbuffer[X];s.bindRenderbuffer(s.RENDERBUFFER,j),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,j)}}else{const X=R.texture.mipmaps;if(X&&X.length>0?t.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=s.createRenderbuffer(),Re(M.__webglDepthbuffer,R,!1);else{const Q=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,j=M.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,j),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,j)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ct(R,M,B){const X=n.get(R);M!==void 0&&re(X.__webglFramebuffer,R,R.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),B!==void 0&&qe(R)}function D(R){const M=R.texture,B=n.get(R),X=n.get(M);R.addEventListener("dispose",P);const Q=R.textures,j=R.isWebGLCubeRenderTarget===!0,Ce=Q.length>1;if(Ce||(X.__webglTexture===void 0&&(X.__webglTexture=s.createTexture()),X.__version=M.version,a.memory.textures++),j){B.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(M.mipmaps&&M.mipmaps.length>0){B.__webglFramebuffer[oe]=[];for(let Te=0;Te<M.mipmaps.length;Te++)B.__webglFramebuffer[oe][Te]=s.createFramebuffer()}else B.__webglFramebuffer[oe]=s.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){B.__webglFramebuffer=[];for(let oe=0;oe<M.mipmaps.length;oe++)B.__webglFramebuffer[oe]=s.createFramebuffer()}else B.__webglFramebuffer=s.createFramebuffer();if(Ce)for(let oe=0,Te=Q.length;oe<Te;oe++){const we=n.get(Q[oe]);we.__webglTexture===void 0&&(we.__webglTexture=s.createTexture(),a.memory.textures++)}if(R.samples>0&&Ee(R)===!1){B.__webglMultisampledFramebuffer=s.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let oe=0;oe<Q.length;oe++){const Te=Q[oe];B.__webglColorRenderbuffer[oe]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,B.__webglColorRenderbuffer[oe]);const we=r.convert(Te.format,Te.colorSpace),ne=r.convert(Te.type),fe=b(Te.internalFormat,we,ne,Te.colorSpace,R.isXRRenderTarget===!0),Fe=ut(R);s.renderbufferStorageMultisample(s.RENDERBUFFER,Fe,fe,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+oe,s.RENDERBUFFER,B.__webglColorRenderbuffer[oe])}s.bindRenderbuffer(s.RENDERBUFFER,null),R.depthBuffer&&(B.__webglDepthRenderbuffer=s.createRenderbuffer(),Re(B.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(j){t.bindTexture(s.TEXTURE_CUBE_MAP,X.__webglTexture),ve(s.TEXTURE_CUBE_MAP,M);for(let oe=0;oe<6;oe++)if(M.mipmaps&&M.mipmaps.length>0)for(let Te=0;Te<M.mipmaps.length;Te++)re(B.__webglFramebuffer[oe][Te],R,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Te);else re(B.__webglFramebuffer[oe],R,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);m(M)&&f(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ce){for(let oe=0,Te=Q.length;oe<Te;oe++){const we=Q[oe],ne=n.get(we);let fe=s.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(fe=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(fe,ne.__webglTexture),ve(fe,we),re(B.__webglFramebuffer,R,we,s.COLOR_ATTACHMENT0+oe,fe,0),m(we)&&f(fe)}t.unbindTexture()}else{let oe=s.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(oe=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(oe,X.__webglTexture),ve(oe,M),M.mipmaps&&M.mipmaps.length>0)for(let Te=0;Te<M.mipmaps.length;Te++)re(B.__webglFramebuffer[Te],R,M,s.COLOR_ATTACHMENT0,oe,Te);else re(B.__webglFramebuffer,R,M,s.COLOR_ATTACHMENT0,oe,0);m(M)&&f(oe),t.unbindTexture()}R.depthBuffer&&qe(R)}function dt(R){const M=R.textures;for(let B=0,X=M.length;B<X;B++){const Q=M[B];if(m(Q)){const j=x(R),Ce=n.get(Q).__webglTexture;t.bindTexture(j,Ce),f(j),t.unbindTexture()}}}const ze=[],Oe=[];function be(R){if(R.samples>0){if(Ee(R)===!1){const M=R.textures,B=R.width,X=R.height;let Q=s.COLOR_BUFFER_BIT;const j=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ce=n.get(R),oe=M.length>1;if(oe)for(let we=0;we<M.length;we++)t.bindFramebuffer(s.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+we,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Ce.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+we,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer);const Te=R.texture.mipmaps;Te&&Te.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let we=0;we<M.length;we++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(Q|=s.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(Q|=s.STENCIL_BUFFER_BIT)),oe){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ce.__webglColorRenderbuffer[we]);const ne=n.get(M[we]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ne,0)}s.blitFramebuffer(0,0,B,X,0,0,B,X,Q,s.NEAREST),c===!0&&(ze.length=0,Oe.length=0,ze.push(s.COLOR_ATTACHMENT0+we),R.depthBuffer&&R.resolveDepthBuffer===!1&&(ze.push(j),Oe.push(j),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,Oe)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ze))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),oe)for(let we=0;we<M.length;we++){t.bindFramebuffer(s.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+we,s.RENDERBUFFER,Ce.__webglColorRenderbuffer[we]);const ne=n.get(M[we]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Ce.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+we,s.TEXTURE_2D,ne,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){const M=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[M])}}}function ut(R){return Math.min(i.maxSamples,R.samples)}function Ee(R){const M=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Ge(R){const M=a.render.frame;h.get(R)!==M&&(h.set(R,M),R.update())}function Tt(R,M){const B=R.colorSpace,X=R.format,Q=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||B!==Ui&&B!==Bn&&(Ke.getTransfer(B)===tt?(X!==an||Q!==pn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),M}function _t(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=G,this.resetTextureUnits=k,this.setTexture2D=$,this.setTexture2DArray=U,this.setTexture3D=Y,this.setTextureCube=z,this.rebindTextures=Ct,this.setupRenderTarget=D,this.updateRenderTargetMipmap=dt,this.updateMultisampleRenderTarget=be,this.setupDepthRenderbuffer=qe,this.setupFrameBufferTexture=re,this.useMultisampledRTT=Ee}function og(s,e){function t(n,i=Bn){let r;const a=Ke.getTransfer(i);if(n===pn)return s.UNSIGNED_BYTE;if(n===$a)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Xa)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Yl)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Kl)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Xl)return s.BYTE;if(n===ql)return s.SHORT;if(n===es)return s.UNSIGNED_SHORT;if(n===ja)return s.INT;if(n===ri)return s.UNSIGNED_INT;if(n===Rn)return s.FLOAT;if(n===cs)return s.HALF_FLOAT;if(n===Zl)return s.ALPHA;if(n===Jl)return s.RGB;if(n===an)return s.RGBA;if(n===ns)return s.DEPTH_COMPONENT;if(n===is)return s.DEPTH_STENCIL;if(n===Ql)return s.RED;if(n===qa)return s.RED_INTEGER;if(n===ec)return s.RG;if(n===Ya)return s.RG_INTEGER;if(n===Ka)return s.RGBA_INTEGER;if(n===Ws||n===js||n===$s||n===Xs)if(a===tt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ws)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===js)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===$s)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Xs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ws)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===js)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===$s)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Xs)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===aa||n===oa||n===la||n===ca)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===aa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===oa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===la)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ca)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ha||n===da||n===ua)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ha||n===da)return a===tt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ua)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===fa||n===pa||n===ma||n===ga||n===_a||n===va||n===xa||n===Ma||n===ya||n===Sa||n===ba||n===Ea||n===Ta||n===wa)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===fa)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===pa)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ma)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ga)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===_a)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===va)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===xa)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ma)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ya)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Sa)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ba)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ea)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ta)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===wa)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Aa||n===Ra||n===Ca)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Aa)return a===tt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ra)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ca)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Pa||n===Da||n===La||n===Ia)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Pa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Da)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===La)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ia)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ts?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}const lg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,cg=`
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

}`;class hg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new mc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new jn({vertexShader:lg,fragmentShader:cg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Le(new fs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class dg extends li{constructor(e,t){super();const n=this;let i=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,d=null,u=null,p=null,g=null;const _=typeof XRWebGLBinding<"u",m=new hg,f={},x=t.getContextAttributes();let b=null,v=null;const T=[],A=[],P=new Ie;let C=null;const S=new $t;S.viewport=new it;const y=new $t;y.viewport=new it;const L=[S,y],k=new Rd;let G=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(F){let H=T[F];return H===void 0&&(H=new Ar,T[F]=H),H.getTargetRaySpace()},this.getControllerGrip=function(F){let H=T[F];return H===void 0&&(H=new Ar,T[F]=H),H.getGripSpace()},this.getHand=function(F){let H=T[F];return H===void 0&&(H=new Ar,T[F]=H),H.getHandSpace()};function $(F){const H=A.indexOf(F.inputSource);if(H===-1)return;const re=T[H];re!==void 0&&(re.update(F.inputSource,F.frame,l||a),re.dispatchEvent({type:F.type,data:F.inputSource}))}function U(){i.removeEventListener("select",$),i.removeEventListener("selectstart",$),i.removeEventListener("selectend",$),i.removeEventListener("squeeze",$),i.removeEventListener("squeezestart",$),i.removeEventListener("squeezeend",$),i.removeEventListener("end",U),i.removeEventListener("inputsourceschange",Y);for(let F=0;F<T.length;F++){const H=A[F];H!==null&&(A[F]=null,T[F].disconnect(H))}G=null,q=null,m.reset();for(const F in f)delete f[F];e.setRenderTarget(b),p=null,u=null,d=null,i=null,v=null,le.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(F){r=F,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(F){o=F,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(F){l=F},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(i,t)),d},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(F){if(i=F,i!==null){if(b=e.getRenderTarget(),i.addEventListener("select",$),i.addEventListener("selectstart",$),i.addEventListener("selectend",$),i.addEventListener("squeeze",$),i.addEventListener("squeezestart",$),i.addEventListener("squeezeend",$),i.addEventListener("end",U),i.addEventListener("inputsourceschange",Y),x.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(P),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let re=null,Re=null,ye=null;x.depth&&(ye=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,re=x.stencil?is:ns,Re=x.stencil?ts:ri);const qe={colorFormat:t.RGBA8,depthFormat:ye,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(qe),i.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),v=new oi(u.textureWidth,u.textureHeight,{format:an,type:pn,depthTexture:new pc(u.textureWidth,u.textureHeight,Re,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const re={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(i,t,re),i.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new oi(p.framebufferWidth,p.framebufferHeight,{format:an,type:pn,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await i.requestReferenceSpace(o),le.setContext(i),le.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Y(F){for(let H=0;H<F.removed.length;H++){const re=F.removed[H],Re=A.indexOf(re);Re>=0&&(A[Re]=null,T[Re].disconnect(re))}for(let H=0;H<F.added.length;H++){const re=F.added[H];let Re=A.indexOf(re);if(Re===-1){for(let qe=0;qe<T.length;qe++)if(qe>=A.length){A.push(re),Re=qe;break}else if(A[qe]===null){A[qe]=re,Re=qe;break}if(Re===-1)break}const ye=T[Re];ye&&ye.connect(re)}}const z=new w,J=new w;function se(F,H,re){z.setFromMatrixPosition(H.matrixWorld),J.setFromMatrixPosition(re.matrixWorld);const Re=z.distanceTo(J),ye=H.projectionMatrix.elements,qe=re.projectionMatrix.elements,Ct=ye[14]/(ye[10]-1),D=ye[14]/(ye[10]+1),dt=(ye[9]+1)/ye[5],ze=(ye[9]-1)/ye[5],Oe=(ye[8]-1)/ye[0],be=(qe[8]+1)/qe[0],ut=Ct*Oe,Ee=Ct*be,Ge=Re/(-Oe+be),Tt=Ge*-Oe;if(H.matrixWorld.decompose(F.position,F.quaternion,F.scale),F.translateX(Tt),F.translateZ(Ge),F.matrixWorld.compose(F.position,F.quaternion,F.scale),F.matrixWorldInverse.copy(F.matrixWorld).invert(),ye[10]===-1)F.projectionMatrix.copy(H.projectionMatrix),F.projectionMatrixInverse.copy(H.projectionMatrixInverse);else{const _t=Ct+Ge,R=D+Ge,M=ut-Tt,B=Ee+(Re-Tt),X=dt*D/R*_t,Q=ze*D/R*_t;F.projectionMatrix.makePerspective(M,B,X,Q,_t,R),F.projectionMatrixInverse.copy(F.projectionMatrix).invert()}}function ae(F,H){H===null?F.matrixWorld.copy(F.matrix):F.matrixWorld.multiplyMatrices(H.matrixWorld,F.matrix),F.matrixWorldInverse.copy(F.matrixWorld).invert()}this.updateCamera=function(F){if(i===null)return;let H=F.near,re=F.far;m.texture!==null&&(m.depthNear>0&&(H=m.depthNear),m.depthFar>0&&(re=m.depthFar)),k.near=y.near=S.near=H,k.far=y.far=S.far=re,(G!==k.near||q!==k.far)&&(i.updateRenderState({depthNear:k.near,depthFar:k.far}),G=k.near,q=k.far),k.layers.mask=F.layers.mask|6,S.layers.mask=k.layers.mask&3,y.layers.mask=k.layers.mask&5;const Re=F.parent,ye=k.cameras;ae(k,Re);for(let qe=0;qe<ye.length;qe++)ae(ye[qe],Re);ye.length===2?se(k,S,y):k.projectionMatrix.copy(S.projectionMatrix),ve(F,k,Re)};function ve(F,H,re){re===null?F.matrix.copy(H.matrixWorld):(F.matrix.copy(re.matrixWorld),F.matrix.invert(),F.matrix.multiply(H.matrixWorld)),F.matrix.decompose(F.position,F.quaternion,F.scale),F.updateMatrixWorld(!0),F.projectionMatrix.copy(H.projectionMatrix),F.projectionMatrixInverse.copy(H.projectionMatrixInverse),F.isPerspectiveCamera&&(F.fov=ss*2*Math.atan(1/F.projectionMatrix.elements[5]),F.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(u===null&&p===null))return c},this.setFoveation=function(F){c=F,u!==null&&(u.fixedFoveation=F),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=F)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(k)},this.getCameraTexture=function(F){return f[F]};let ge=null;function pe(F,H){if(h=H.getViewerPose(l||a),g=H,h!==null){const re=h.views;p!==null&&(e.setRenderTargetFramebuffer(v,p.framebuffer),e.setRenderTarget(v));let Re=!1;re.length!==k.cameras.length&&(k.cameras.length=0,Re=!0);for(let D=0;D<re.length;D++){const dt=re[D];let ze=null;if(p!==null)ze=p.getViewport(dt);else{const be=d.getViewSubImage(u,dt);ze=be.viewport,D===0&&(e.setRenderTargetTextures(v,be.colorTexture,be.depthStencilTexture),e.setRenderTarget(v))}let Oe=L[D];Oe===void 0&&(Oe=new $t,Oe.layers.enable(D),Oe.viewport=new it,L[D]=Oe),Oe.matrix.fromArray(dt.transform.matrix),Oe.matrix.decompose(Oe.position,Oe.quaternion,Oe.scale),Oe.projectionMatrix.fromArray(dt.projectionMatrix),Oe.projectionMatrixInverse.copy(Oe.projectionMatrix).invert(),Oe.viewport.set(ze.x,ze.y,ze.width,ze.height),D===0&&(k.matrix.copy(Oe.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),Re===!0&&k.cameras.push(Oe)}const ye=i.enabledFeatures;if(ye&&ye.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){d=n.getBinding();const D=d.getDepthInformation(re[0]);D&&D.isValid&&D.texture&&m.init(D,i.renderState)}if(ye&&ye.includes("camera-access")&&_){e.state.unbindTexture(),d=n.getBinding();for(let D=0;D<re.length;D++){const dt=re[D].camera;if(dt){let ze=f[dt];ze||(ze=new mc,f[dt]=ze);const Oe=d.getCameraImage(dt);ze.sourceTexture=Oe}}}}for(let re=0;re<T.length;re++){const Re=A[re],ye=T[re];Re!==null&&ye!==void 0&&ye.update(Re,H,l||a)}ge&&ge(F,H),H.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:H}),g=null}const le=new vc;le.setAnimationLoop(pe),this.setAnimationLoop=function(F){ge=F},this.dispose=function(){}}}const Qn=new mn,ug=new ht;function fg(s,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,lc(s)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function i(m,f,x,b,v){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),d(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),u(m,f),f.isMeshPhysicalMaterial&&p(m,f,v)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),_(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?c(m,f,x,b):f.isSpriteMaterial?l(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===kt&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===kt&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const x=e.get(f),b=x.envMap,v=x.envMapRotation;b&&(m.envMap.value=b,Qn.copy(v),Qn.x*=-1,Qn.y*=-1,Qn.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Qn.y*=-1,Qn.z*=-1),m.envMapRotation.value.setFromMatrix4(ug.makeRotationFromEuler(Qn)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function c(m,f,x,b){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*x,m.scale.value=b*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function l(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function d(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function u(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,x){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===kt&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function _(m,f){const x=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function pg(s,e,t,n){let i={},r={},a=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,b){const v=b.program;n.uniformBlockBinding(x,v)}function l(x,b){let v=i[x.id];v===void 0&&(g(x),v=h(x),i[x.id]=v,x.addEventListener("dispose",m));const T=b.program;n.updateUBOMapping(x,T);const A=e.render.frame;r[x.id]!==A&&(u(x),r[x.id]=A)}function h(x){const b=d();x.__bindingPointIndex=b;const v=s.createBuffer(),T=x.__size,A=x.usage;return s.bindBuffer(s.UNIFORM_BUFFER,v),s.bufferData(s.UNIFORM_BUFFER,T,A),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,b,v),v}function d(){for(let x=0;x<o;x++)if(a.indexOf(x)===-1)return a.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(x){const b=i[x.id],v=x.uniforms,T=x.__cache;s.bindBuffer(s.UNIFORM_BUFFER,b);for(let A=0,P=v.length;A<P;A++){const C=Array.isArray(v[A])?v[A]:[v[A]];for(let S=0,y=C.length;S<y;S++){const L=C[S];if(p(L,A,S,T)===!0){const k=L.__offset,G=Array.isArray(L.value)?L.value:[L.value];let q=0;for(let $=0;$<G.length;$++){const U=G[$],Y=_(U);typeof U=="number"||typeof U=="boolean"?(L.__data[0]=U,s.bufferSubData(s.UNIFORM_BUFFER,k+q,L.__data)):U.isMatrix3?(L.__data[0]=U.elements[0],L.__data[1]=U.elements[1],L.__data[2]=U.elements[2],L.__data[3]=0,L.__data[4]=U.elements[3],L.__data[5]=U.elements[4],L.__data[6]=U.elements[5],L.__data[7]=0,L.__data[8]=U.elements[6],L.__data[9]=U.elements[7],L.__data[10]=U.elements[8],L.__data[11]=0):(U.toArray(L.__data,q),q+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,k,L.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function p(x,b,v,T){const A=x.value,P=b+"_"+v;if(T[P]===void 0)return typeof A=="number"||typeof A=="boolean"?T[P]=A:T[P]=A.clone(),!0;{const C=T[P];if(typeof A=="number"||typeof A=="boolean"){if(C!==A)return T[P]=A,!0}else if(C.equals(A)===!1)return C.copy(A),!0}return!1}function g(x){const b=x.uniforms;let v=0;const T=16;for(let P=0,C=b.length;P<C;P++){const S=Array.isArray(b[P])?b[P]:[b[P]];for(let y=0,L=S.length;y<L;y++){const k=S[y],G=Array.isArray(k.value)?k.value:[k.value];for(let q=0,$=G.length;q<$;q++){const U=G[q],Y=_(U),z=v%T,J=z%Y.boundary,se=z+J;v+=J,se!==0&&T-se<Y.storage&&(v+=T-se),k.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=v,v+=Y.storage}}}const A=v%T;return A>0&&(v+=T-A),x.__size=v,x.__cache={},this}function _(x){const b={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(b.boundary=4,b.storage=4):x.isVector2?(b.boundary=8,b.storage=8):x.isVector3||x.isColor?(b.boundary=16,b.storage=12):x.isVector4?(b.boundary=16,b.storage=16):x.isMatrix3?(b.boundary=48,b.storage=48):x.isMatrix4?(b.boundary=64,b.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),b}function m(x){const b=x.target;b.removeEventListener("dispose",m);const v=a.indexOf(b.__bindingPointIndex);a.splice(v,1),s.deleteBuffer(i[b.id]),delete i[b.id],delete r[b.id]}function f(){for(const x in i)s.deleteBuffer(i[x]);a=[],i={},r={}}return{bind:c,update:l,dispose:f}}class mg{constructor(e={}){const{canvas:t=Fh(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,f=null;const x=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Vn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let T=!1;this._outputColorSpace=Lt;let A=0,P=0,C=null,S=-1,y=null;const L=new it,k=new it;let G=null;const q=new Ne(0);let $=0,U=t.width,Y=t.height,z=1,J=null,se=null;const ae=new it(0,0,U,Y),ve=new it(0,0,U,Y);let ge=!1;const pe=new to;let le=!1,F=!1;const H=new ht,re=new w,Re=new it,ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let qe=!1;function Ct(){return C===null?z:1}let D=n;function dt(E,N){return t.getContext(E,N)}try{const E={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Wa}`),t.addEventListener("webglcontextlost",ce,!1),t.addEventListener("webglcontextrestored",xe,!1),t.addEventListener("webglcontextcreationerror",ee,!1),D===null){const N="webgl2";if(D=dt(N,E),D===null)throw dt(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let ze,Oe,be,ut,Ee,Ge,Tt,_t,R,M,B,X,Q,j,Ce,oe,Te,we,ne,fe,Fe,Ae,de,He;function I(){ze=new Tp(D),ze.init(),Ae=new og(D,ze),Oe=new vp(D,ze,e,Ae),be=new rg(D,ze),Oe.reversedDepthBuffer&&u&&be.buffers.depth.setReversed(!0),ut=new Rp(D),Ee=new $m,Ge=new ag(D,ze,be,Ee,Oe,Ae,ut),Tt=new Mp(v),_t=new Ep(v),R=new Id(D),de=new gp(D,R),M=new wp(D,R,ut,de),B=new Pp(D,M,R,ut),ne=new Cp(D,Oe,Ge),oe=new xp(Ee),X=new jm(v,Tt,_t,ze,Oe,de,oe),Q=new fg(v,Ee),j=new qm,Ce=new eg(ze),we=new mp(v,Tt,_t,be,B,p,c),Te=new ig(v,B,Oe),He=new pg(D,ut,Oe,be),fe=new _p(D,ze,ut),Fe=new Ap(D,ze,ut),ut.programs=X.programs,v.capabilities=Oe,v.extensions=ze,v.properties=Ee,v.renderLists=j,v.shadowMap=Te,v.state=be,v.info=ut}I();const ie=new dg(v,D);this.xr=ie,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const E=ze.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=ze.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(E){E!==void 0&&(z=E,this.setSize(U,Y,!1))},this.getSize=function(E){return E.set(U,Y)},this.setSize=function(E,N,V=!0){if(ie.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=E,Y=N,t.width=Math.floor(E*z),t.height=Math.floor(N*z),V===!0&&(t.style.width=E+"px",t.style.height=N+"px"),this.setViewport(0,0,E,N)},this.getDrawingBufferSize=function(E){return E.set(U*z,Y*z).floor()},this.setDrawingBufferSize=function(E,N,V){U=E,Y=N,z=V,t.width=Math.floor(E*V),t.height=Math.floor(N*V),this.setViewport(0,0,E,N)},this.getCurrentViewport=function(E){return E.copy(L)},this.getViewport=function(E){return E.copy(ae)},this.setViewport=function(E,N,V,W){E.isVector4?ae.set(E.x,E.y,E.z,E.w):ae.set(E,N,V,W),be.viewport(L.copy(ae).multiplyScalar(z).round())},this.getScissor=function(E){return E.copy(ve)},this.setScissor=function(E,N,V,W){E.isVector4?ve.set(E.x,E.y,E.z,E.w):ve.set(E,N,V,W),be.scissor(k.copy(ve).multiplyScalar(z).round())},this.getScissorTest=function(){return ge},this.setScissorTest=function(E){be.setScissorTest(ge=E)},this.setOpaqueSort=function(E){J=E},this.setTransparentSort=function(E){se=E},this.getClearColor=function(E){return E.copy(we.getClearColor())},this.setClearColor=function(){we.setClearColor(...arguments)},this.getClearAlpha=function(){return we.getClearAlpha()},this.setClearAlpha=function(){we.setClearAlpha(...arguments)},this.clear=function(E=!0,N=!0,V=!0){let W=0;if(E){let O=!1;if(C!==null){const te=C.texture.format;O=te===Ka||te===Ya||te===qa}if(O){const te=C.texture.type,ue=te===pn||te===ri||te===es||te===ts||te===$a||te===Xa,Me=we.getClearColor(),_e=we.getClearAlpha(),Ue=Me.r,ke=Me.g,Pe=Me.b;ue?(g[0]=Ue,g[1]=ke,g[2]=Pe,g[3]=_e,D.clearBufferuiv(D.COLOR,0,g)):(_[0]=Ue,_[1]=ke,_[2]=Pe,_[3]=_e,D.clearBufferiv(D.COLOR,0,_))}else W|=D.COLOR_BUFFER_BIT}N&&(W|=D.DEPTH_BUFFER_BIT),V&&(W|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ce,!1),t.removeEventListener("webglcontextrestored",xe,!1),t.removeEventListener("webglcontextcreationerror",ee,!1),we.dispose(),j.dispose(),Ce.dispose(),Ee.dispose(),Tt.dispose(),_t.dispose(),B.dispose(),de.dispose(),He.dispose(),X.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",ln),ie.removeEventListener("sessionend",uo),$n.stop()};function ce(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function xe(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const E=ut.autoReset,N=Te.enabled,V=Te.autoUpdate,W=Te.needsUpdate,O=Te.type;I(),ut.autoReset=E,Te.enabled=N,Te.autoUpdate=V,Te.needsUpdate=W,Te.type=O}function ee(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function K(E){const N=E.target;N.removeEventListener("dispose",K),Se(N)}function Se(E){Be(E),Ee.remove(E)}function Be(E){const N=Ee.get(E).programs;N!==void 0&&(N.forEach(function(V){X.releaseProgram(V)}),E.isShaderMaterial&&X.releaseShaderCache(E))}this.renderBufferDirect=function(E,N,V,W,O,te){N===null&&(N=ye);const ue=O.isMesh&&O.matrixWorld.determinant()<0,Me=Rc(E,N,V,W,O);be.setMaterial(W,ue);let _e=V.index,Ue=1;if(W.wireframe===!0){if(_e=M.getWireframeAttribute(V),_e===void 0)return;Ue=2}const ke=V.drawRange,Pe=V.attributes.position;let $e=ke.start*Ue,et=(ke.start+ke.count)*Ue;te!==null&&($e=Math.max($e,te.start*Ue),et=Math.min(et,(te.start+te.count)*Ue)),_e!==null?($e=Math.max($e,0),et=Math.min(et,_e.count)):Pe!=null&&($e=Math.max($e,0),et=Math.min(et,Pe.count));const gt=et-$e;if(gt<0||gt===1/0)return;de.setup(O,W,Me,V,_e);let ct,st=fe;if(_e!==null&&(ct=R.get(_e),st=Fe,st.setIndex(ct)),O.isMesh)W.wireframe===!0?(be.setLineWidth(W.wireframeLinewidth*Ct()),st.setMode(D.LINES)):st.setMode(D.TRIANGLES);else if(O.isLine){let De=W.linewidth;De===void 0&&(De=1),be.setLineWidth(De*Ct()),O.isLineSegments?st.setMode(D.LINES):O.isLineLoop?st.setMode(D.LINE_LOOP):st.setMode(D.LINE_STRIP)}else O.isPoints?st.setMode(D.POINTS):O.isSprite&&st.setMode(D.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)as("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),st.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(ze.get("WEBGL_multi_draw"))st.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const De=O._multiDrawStarts,ft=O._multiDrawCounts,Ye=O._multiDrawCount,Vt=_e?R.get(_e).bytesPerElement:1,hi=Ee.get(W).currentProgram.getUniforms();for(let Gt=0;Gt<Ye;Gt++)hi.setValue(D,"_gl_DrawID",Gt),st.render(De[Gt]/Vt,ft[Gt])}else if(O.isInstancedMesh)st.renderInstances($e,gt,O.count);else if(V.isInstancedBufferGeometry){const De=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,ft=Math.min(V.instanceCount,De);st.renderInstances($e,gt,ft)}else st.render($e,gt)};function at(E,N,V){E.transparent===!0&&E.side===It&&E.forceSinglePass===!1?(E.side=kt,E.needsUpdate=!0,gs(E,N,V),E.side=Wn,E.needsUpdate=!0,gs(E,N,V),E.side=It):gs(E,N,V)}this.compile=function(E,N,V=null){V===null&&(V=E),f=Ce.get(V),f.init(N),b.push(f),V.traverseVisible(function(O){O.isLight&&O.layers.test(N.layers)&&(f.pushLight(O),O.castShadow&&f.pushShadow(O))}),E!==V&&E.traverseVisible(function(O){O.isLight&&O.layers.test(N.layers)&&(f.pushLight(O),O.castShadow&&f.pushShadow(O))}),f.setupLights();const W=new Set;return E.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const te=O.material;if(te)if(Array.isArray(te))for(let ue=0;ue<te.length;ue++){const Me=te[ue];at(Me,V,O),W.add(Me)}else at(te,V,O),W.add(te)}),f=b.pop(),W},this.compileAsync=function(E,N,V=null){const W=this.compile(E,N,V);return new Promise(O=>{function te(){if(W.forEach(function(ue){Ee.get(ue).currentProgram.isReady()&&W.delete(ue)}),W.size===0){O(E);return}setTimeout(te,10)}ze.get("KHR_parallel_shader_compile")!==null?te():setTimeout(te,10)})};let Ze=null;function gn(E){Ze&&Ze(E)}function ln(){$n.stop()}function uo(){$n.start()}const $n=new vc;$n.setAnimationLoop(gn),typeof self<"u"&&$n.setContext(self),this.setAnimationLoop=function(E){Ze=E,ie.setAnimationLoop(E),E===null?$n.stop():$n.start()},ie.addEventListener("sessionstart",ln),ie.addEventListener("sessionend",uo),this.render=function(E,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(N),N=ie.getCamera()),E.isScene===!0&&E.onBeforeRender(v,E,N,C),f=Ce.get(E,b.length),f.init(N),b.push(f),H.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),pe.setFromProjectionMatrix(H,dn,N.reversedDepth),F=this.localClippingEnabled,le=oe.init(this.clippingPlanes,F),m=j.get(E,x.length),m.init(),x.push(m),ie.enabled===!0&&ie.isPresenting===!0){const te=v.xr.getDepthSensingMesh();te!==null&&sr(te,N,-1/0,v.sortObjects)}sr(E,N,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(J,se),qe=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,qe&&we.addToRenderList(m,E),this.info.render.frame++,le===!0&&oe.beginShadows();const V=f.state.shadowsArray;Te.render(V,E,N),le===!0&&oe.endShadows(),this.info.autoReset===!0&&this.info.reset();const W=m.opaque,O=m.transmissive;if(f.setupLights(),N.isArrayCamera){const te=N.cameras;if(O.length>0)for(let ue=0,Me=te.length;ue<Me;ue++){const _e=te[ue];po(W,O,E,_e)}qe&&we.render(E);for(let ue=0,Me=te.length;ue<Me;ue++){const _e=te[ue];fo(m,E,_e,_e.viewport)}}else O.length>0&&po(W,O,E,N),qe&&we.render(E),fo(m,E,N);C!==null&&P===0&&(Ge.updateMultisampleRenderTarget(C),Ge.updateRenderTargetMipmap(C)),E.isScene===!0&&E.onAfterRender(v,E,N),de.resetDefaultState(),S=-1,y=null,b.pop(),b.length>0?(f=b[b.length-1],le===!0&&oe.setGlobalState(v.clippingPlanes,f.state.camera)):f=null,x.pop(),x.length>0?m=x[x.length-1]:m=null};function sr(E,N,V,W){if(E.visible===!1)return;if(E.layers.test(N.layers)){if(E.isGroup)V=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(N);else if(E.isLight)f.pushLight(E),E.castShadow&&f.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||pe.intersectsSprite(E)){W&&Re.setFromMatrixPosition(E.matrixWorld).applyMatrix4(H);const ue=B.update(E),Me=E.material;Me.visible&&m.push(E,ue,Me,V,Re.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||pe.intersectsObject(E))){const ue=B.update(E),Me=E.material;if(W&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Re.copy(E.boundingSphere.center)):(ue.boundingSphere===null&&ue.computeBoundingSphere(),Re.copy(ue.boundingSphere.center)),Re.applyMatrix4(E.matrixWorld).applyMatrix4(H)),Array.isArray(Me)){const _e=ue.groups;for(let Ue=0,ke=_e.length;Ue<ke;Ue++){const Pe=_e[Ue],$e=Me[Pe.materialIndex];$e&&$e.visible&&m.push(E,ue,$e,V,Re.z,Pe)}}else Me.visible&&m.push(E,ue,Me,V,Re.z,null)}}const te=E.children;for(let ue=0,Me=te.length;ue<Me;ue++)sr(te[ue],N,V,W)}function fo(E,N,V,W){const O=E.opaque,te=E.transmissive,ue=E.transparent;f.setupLightsView(V),le===!0&&oe.setGlobalState(v.clippingPlanes,V),W&&be.viewport(L.copy(W)),O.length>0&&ms(O,N,V),te.length>0&&ms(te,N,V),ue.length>0&&ms(ue,N,V),be.buffers.depth.setTest(!0),be.buffers.depth.setMask(!0),be.buffers.color.setMask(!0),be.setPolygonOffset(!1)}function po(E,N,V,W){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[W.id]===void 0&&(f.state.transmissionRenderTarget[W.id]=new oi(1,1,{generateMipmaps:!0,type:ze.has("EXT_color_buffer_half_float")||ze.has("EXT_color_buffer_float")?cs:pn,minFilter:An,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ke.workingColorSpace}));const te=f.state.transmissionRenderTarget[W.id],ue=W.viewport||L;te.setSize(ue.z*v.transmissionResolutionScale,ue.w*v.transmissionResolutionScale);const Me=v.getRenderTarget(),_e=v.getActiveCubeFace(),Ue=v.getActiveMipmapLevel();v.setRenderTarget(te),v.getClearColor(q),$=v.getClearAlpha(),$<1&&v.setClearColor(16777215,.5),v.clear(),qe&&we.render(V);const ke=v.toneMapping;v.toneMapping=Vn;const Pe=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),f.setupLightsView(W),le===!0&&oe.setGlobalState(v.clippingPlanes,W),ms(E,V,W),Ge.updateMultisampleRenderTarget(te),Ge.updateRenderTargetMipmap(te),ze.has("WEBGL_multisampled_render_to_texture")===!1){let $e=!1;for(let et=0,gt=N.length;et<gt;et++){const ct=N[et],st=ct.object,De=ct.geometry,ft=ct.material,Ye=ct.group;if(ft.side===It&&st.layers.test(W.layers)){const Vt=ft.side;ft.side=kt,ft.needsUpdate=!0,mo(st,V,W,De,ft,Ye),ft.side=Vt,ft.needsUpdate=!0,$e=!0}}$e===!0&&(Ge.updateMultisampleRenderTarget(te),Ge.updateRenderTargetMipmap(te))}v.setRenderTarget(Me,_e,Ue),v.setClearColor(q,$),Pe!==void 0&&(W.viewport=Pe),v.toneMapping=ke}function ms(E,N,V){const W=N.isScene===!0?N.overrideMaterial:null;for(let O=0,te=E.length;O<te;O++){const ue=E[O],Me=ue.object,_e=ue.geometry,Ue=ue.group;let ke=ue.material;ke.allowOverride===!0&&W!==null&&(ke=W),Me.layers.test(V.layers)&&mo(Me,N,V,_e,ke,Ue)}}function mo(E,N,V,W,O,te){E.onBeforeRender(v,N,V,W,O,te),E.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),O.onBeforeRender(v,N,V,W,E,te),O.transparent===!0&&O.side===It&&O.forceSinglePass===!1?(O.side=kt,O.needsUpdate=!0,v.renderBufferDirect(V,N,W,O,E,te),O.side=Wn,O.needsUpdate=!0,v.renderBufferDirect(V,N,W,O,E,te),O.side=It):v.renderBufferDirect(V,N,W,O,E,te),E.onAfterRender(v,N,V,W,O,te)}function gs(E,N,V){N.isScene!==!0&&(N=ye);const W=Ee.get(E),O=f.state.lights,te=f.state.shadowsArray,ue=O.state.version,Me=X.getParameters(E,O.state,te,N,V),_e=X.getProgramCacheKey(Me);let Ue=W.programs;W.environment=E.isMeshStandardMaterial?N.environment:null,W.fog=N.fog,W.envMap=(E.isMeshStandardMaterial?_t:Tt).get(E.envMap||W.environment),W.envMapRotation=W.environment!==null&&E.envMap===null?N.environmentRotation:E.envMapRotation,Ue===void 0&&(E.addEventListener("dispose",K),Ue=new Map,W.programs=Ue);let ke=Ue.get(_e);if(ke!==void 0){if(W.currentProgram===ke&&W.lightsStateVersion===ue)return _o(E,Me),ke}else Me.uniforms=X.getUniforms(E),E.onBeforeCompile(Me,v),ke=X.acquireProgram(Me,_e),Ue.set(_e,ke),W.uniforms=Me.uniforms;const Pe=W.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Pe.clippingPlanes=oe.uniform),_o(E,Me),W.needsLights=Pc(E),W.lightsStateVersion=ue,W.needsLights&&(Pe.ambientLightColor.value=O.state.ambient,Pe.lightProbe.value=O.state.probe,Pe.directionalLights.value=O.state.directional,Pe.directionalLightShadows.value=O.state.directionalShadow,Pe.spotLights.value=O.state.spot,Pe.spotLightShadows.value=O.state.spotShadow,Pe.rectAreaLights.value=O.state.rectArea,Pe.ltc_1.value=O.state.rectAreaLTC1,Pe.ltc_2.value=O.state.rectAreaLTC2,Pe.pointLights.value=O.state.point,Pe.pointLightShadows.value=O.state.pointShadow,Pe.hemisphereLights.value=O.state.hemi,Pe.directionalShadowMap.value=O.state.directionalShadowMap,Pe.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Pe.spotShadowMap.value=O.state.spotShadowMap,Pe.spotLightMatrix.value=O.state.spotLightMatrix,Pe.spotLightMap.value=O.state.spotLightMap,Pe.pointShadowMap.value=O.state.pointShadowMap,Pe.pointShadowMatrix.value=O.state.pointShadowMatrix),W.currentProgram=ke,W.uniformsList=null,ke}function go(E){if(E.uniformsList===null){const N=E.currentProgram.getUniforms();E.uniformsList=qs.seqWithValue(N.seq,E.uniforms)}return E.uniformsList}function _o(E,N){const V=Ee.get(E);V.outputColorSpace=N.outputColorSpace,V.batching=N.batching,V.batchingColor=N.batchingColor,V.instancing=N.instancing,V.instancingColor=N.instancingColor,V.instancingMorph=N.instancingMorph,V.skinning=N.skinning,V.morphTargets=N.morphTargets,V.morphNormals=N.morphNormals,V.morphColors=N.morphColors,V.morphTargetsCount=N.morphTargetsCount,V.numClippingPlanes=N.numClippingPlanes,V.numIntersection=N.numClipIntersection,V.vertexAlphas=N.vertexAlphas,V.vertexTangents=N.vertexTangents,V.toneMapping=N.toneMapping}function Rc(E,N,V,W,O){N.isScene!==!0&&(N=ye),Ge.resetTextureUnits();const te=N.fog,ue=W.isMeshStandardMaterial?N.environment:null,Me=C===null?v.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Ui,_e=(W.isMeshStandardMaterial?_t:Tt).get(W.envMap||ue),Ue=W.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,ke=!!V.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Pe=!!V.morphAttributes.position,$e=!!V.morphAttributes.normal,et=!!V.morphAttributes.color;let gt=Vn;W.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(gt=v.toneMapping);const ct=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,st=ct!==void 0?ct.length:0,De=Ee.get(W),ft=f.state.lights;if(le===!0&&(F===!0||E!==y)){const Ut=E===y&&W.id===S;oe.setState(W,E,Ut)}let Ye=!1;W.version===De.__version?(De.needsLights&&De.lightsStateVersion!==ft.state.version||De.outputColorSpace!==Me||O.isBatchedMesh&&De.batching===!1||!O.isBatchedMesh&&De.batching===!0||O.isBatchedMesh&&De.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&De.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&De.instancing===!1||!O.isInstancedMesh&&De.instancing===!0||O.isSkinnedMesh&&De.skinning===!1||!O.isSkinnedMesh&&De.skinning===!0||O.isInstancedMesh&&De.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&De.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&De.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&De.instancingMorph===!1&&O.morphTexture!==null||De.envMap!==_e||W.fog===!0&&De.fog!==te||De.numClippingPlanes!==void 0&&(De.numClippingPlanes!==oe.numPlanes||De.numIntersection!==oe.numIntersection)||De.vertexAlphas!==Ue||De.vertexTangents!==ke||De.morphTargets!==Pe||De.morphNormals!==$e||De.morphColors!==et||De.toneMapping!==gt||De.morphTargetsCount!==st)&&(Ye=!0):(Ye=!0,De.__version=W.version);let Vt=De.currentProgram;Ye===!0&&(Vt=gs(W,N,O));let hi=!1,Gt=!1,Vi=!1;const pt=Vt.getUniforms(),Kt=De.uniforms;if(be.useProgram(Vt.program)&&(hi=!0,Gt=!0,Vi=!0),W.id!==S&&(S=W.id,Gt=!0),hi||y!==E){be.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),pt.setValue(D,"projectionMatrix",E.projectionMatrix),pt.setValue(D,"viewMatrix",E.matrixWorldInverse);const Bt=pt.map.cameraPosition;Bt!==void 0&&Bt.setValue(D,re.setFromMatrixPosition(E.matrixWorld)),Oe.logarithmicDepthBuffer&&pt.setValue(D,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&pt.setValue(D,"isOrthographic",E.isOrthographicCamera===!0),y!==E&&(y=E,Gt=!0,Vi=!0)}if(O.isSkinnedMesh){pt.setOptional(D,O,"bindMatrix"),pt.setOptional(D,O,"bindMatrixInverse");const Ut=O.skeleton;Ut&&(Ut.boneTexture===null&&Ut.computeBoneTexture(),pt.setValue(D,"boneTexture",Ut.boneTexture,Ge))}O.isBatchedMesh&&(pt.setOptional(D,O,"batchingTexture"),pt.setValue(D,"batchingTexture",O._matricesTexture,Ge),pt.setOptional(D,O,"batchingIdTexture"),pt.setValue(D,"batchingIdTexture",O._indirectTexture,Ge),pt.setOptional(D,O,"batchingColorTexture"),O._colorsTexture!==null&&pt.setValue(D,"batchingColorTexture",O._colorsTexture,Ge));const Zt=V.morphAttributes;if((Zt.position!==void 0||Zt.normal!==void 0||Zt.color!==void 0)&&ne.update(O,V,Vt),(Gt||De.receiveShadow!==O.receiveShadow)&&(De.receiveShadow=O.receiveShadow,pt.setValue(D,"receiveShadow",O.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(Kt.envMap.value=_e,Kt.flipEnvMap.value=_e.isCubeTexture&&_e.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&N.environment!==null&&(Kt.envMapIntensity.value=N.environmentIntensity),Gt&&(pt.setValue(D,"toneMappingExposure",v.toneMappingExposure),De.needsLights&&Cc(Kt,Vi),te&&W.fog===!0&&Q.refreshFogUniforms(Kt,te),Q.refreshMaterialUniforms(Kt,W,z,Y,f.state.transmissionRenderTarget[E.id]),qs.upload(D,go(De),Kt,Ge)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(qs.upload(D,go(De),Kt,Ge),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&pt.setValue(D,"center",O.center),pt.setValue(D,"modelViewMatrix",O.modelViewMatrix),pt.setValue(D,"normalMatrix",O.normalMatrix),pt.setValue(D,"modelMatrix",O.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){const Ut=W.uniformsGroups;for(let Bt=0,rr=Ut.length;Bt<rr;Bt++){const Xn=Ut[Bt];He.update(Xn,Vt),He.bind(Xn,Vt)}}return Vt}function Cc(E,N){E.ambientLightColor.needsUpdate=N,E.lightProbe.needsUpdate=N,E.directionalLights.needsUpdate=N,E.directionalLightShadows.needsUpdate=N,E.pointLights.needsUpdate=N,E.pointLightShadows.needsUpdate=N,E.spotLights.needsUpdate=N,E.spotLightShadows.needsUpdate=N,E.rectAreaLights.needsUpdate=N,E.hemisphereLights.needsUpdate=N}function Pc(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(E,N,V){const W=Ee.get(E);W.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Ee.get(E.texture).__webglTexture=N,Ee.get(E.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:V,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,N){const V=Ee.get(E);V.__webglFramebuffer=N,V.__useDefaultFramebuffer=N===void 0};const Dc=D.createFramebuffer();this.setRenderTarget=function(E,N=0,V=0){C=E,A=N,P=V;let W=!0,O=null,te=!1,ue=!1;if(E){const _e=Ee.get(E);if(_e.__useDefaultFramebuffer!==void 0)be.bindFramebuffer(D.FRAMEBUFFER,null),W=!1;else if(_e.__webglFramebuffer===void 0)Ge.setupRenderTarget(E);else if(_e.__hasExternalTextures)Ge.rebindTextures(E,Ee.get(E.texture).__webglTexture,Ee.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Pe=E.depthTexture;if(_e.__boundDepthTexture!==Pe){if(Pe!==null&&Ee.has(Pe)&&(E.width!==Pe.image.width||E.height!==Pe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ge.setupDepthRenderbuffer(E)}}const Ue=E.texture;(Ue.isData3DTexture||Ue.isDataArrayTexture||Ue.isCompressedArrayTexture)&&(ue=!0);const ke=Ee.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(ke[N])?O=ke[N][V]:O=ke[N],te=!0):E.samples>0&&Ge.useMultisampledRTT(E)===!1?O=Ee.get(E).__webglMultisampledFramebuffer:Array.isArray(ke)?O=ke[V]:O=ke,L.copy(E.viewport),k.copy(E.scissor),G=E.scissorTest}else L.copy(ae).multiplyScalar(z).floor(),k.copy(ve).multiplyScalar(z).floor(),G=ge;if(V!==0&&(O=Dc),be.bindFramebuffer(D.FRAMEBUFFER,O)&&W&&be.drawBuffers(E,O),be.viewport(L),be.scissor(k),be.setScissorTest(G),te){const _e=Ee.get(E.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+N,_e.__webglTexture,V)}else if(ue){const _e=N;for(let Ue=0;Ue<E.textures.length;Ue++){const ke=Ee.get(E.textures[Ue]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Ue,ke.__webglTexture,V,_e)}}else if(E!==null&&V!==0){const _e=Ee.get(E.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,_e.__webglTexture,V)}S=-1},this.readRenderTargetPixels=function(E,N,V,W,O,te,ue,Me=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _e=Ee.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ue!==void 0&&(_e=_e[ue]),_e){be.bindFramebuffer(D.FRAMEBUFFER,_e);try{const Ue=E.textures[Me],ke=Ue.format,Pe=Ue.type;if(!Oe.textureFormatReadable(ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Oe.textureTypeReadable(Pe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=E.width-W&&V>=0&&V<=E.height-O&&(E.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Me),D.readPixels(N,V,W,O,Ae.convert(ke),Ae.convert(Pe),te))}finally{const Ue=C!==null?Ee.get(C).__webglFramebuffer:null;be.bindFramebuffer(D.FRAMEBUFFER,Ue)}}},this.readRenderTargetPixelsAsync=async function(E,N,V,W,O,te,ue,Me=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _e=Ee.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ue!==void 0&&(_e=_e[ue]),_e)if(N>=0&&N<=E.width-W&&V>=0&&V<=E.height-O){be.bindFramebuffer(D.FRAMEBUFFER,_e);const Ue=E.textures[Me],ke=Ue.format,Pe=Ue.type;if(!Oe.textureFormatReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Oe.textureTypeReadable(Pe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const $e=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,$e),D.bufferData(D.PIXEL_PACK_BUFFER,te.byteLength,D.STREAM_READ),E.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Me),D.readPixels(N,V,W,O,Ae.convert(ke),Ae.convert(Pe),0);const et=C!==null?Ee.get(C).__webglFramebuffer:null;be.bindFramebuffer(D.FRAMEBUFFER,et);const gt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Nh(D,gt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,$e),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,te),D.deleteBuffer($e),D.deleteSync(gt),te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,N=null,V=0){const W=Math.pow(2,-V),O=Math.floor(E.image.width*W),te=Math.floor(E.image.height*W),ue=N!==null?N.x:0,Me=N!==null?N.y:0;Ge.setTexture2D(E,0),D.copyTexSubImage2D(D.TEXTURE_2D,V,0,0,ue,Me,O,te),be.unbindTexture()};const Lc=D.createFramebuffer(),Ic=D.createFramebuffer();this.copyTextureToTexture=function(E,N,V=null,W=null,O=0,te=null){te===null&&(O!==0?(as("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),te=O,O=0):te=0);let ue,Me,_e,Ue,ke,Pe,$e,et,gt;const ct=E.isCompressedTexture?E.mipmaps[te]:E.image;if(V!==null)ue=V.max.x-V.min.x,Me=V.max.y-V.min.y,_e=V.isBox3?V.max.z-V.min.z:1,Ue=V.min.x,ke=V.min.y,Pe=V.isBox3?V.min.z:0;else{const Zt=Math.pow(2,-O);ue=Math.floor(ct.width*Zt),Me=Math.floor(ct.height*Zt),E.isDataArrayTexture?_e=ct.depth:E.isData3DTexture?_e=Math.floor(ct.depth*Zt):_e=1,Ue=0,ke=0,Pe=0}W!==null?($e=W.x,et=W.y,gt=W.z):($e=0,et=0,gt=0);const st=Ae.convert(N.format),De=Ae.convert(N.type);let ft;N.isData3DTexture?(Ge.setTexture3D(N,0),ft=D.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Ge.setTexture2DArray(N,0),ft=D.TEXTURE_2D_ARRAY):(Ge.setTexture2D(N,0),ft=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,N.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,N.unpackAlignment);const Ye=D.getParameter(D.UNPACK_ROW_LENGTH),Vt=D.getParameter(D.UNPACK_IMAGE_HEIGHT),hi=D.getParameter(D.UNPACK_SKIP_PIXELS),Gt=D.getParameter(D.UNPACK_SKIP_ROWS),Vi=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,ct.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ct.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ue),D.pixelStorei(D.UNPACK_SKIP_ROWS,ke),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Pe);const pt=E.isDataArrayTexture||E.isData3DTexture,Kt=N.isDataArrayTexture||N.isData3DTexture;if(E.isDepthTexture){const Zt=Ee.get(E),Ut=Ee.get(N),Bt=Ee.get(Zt.__renderTarget),rr=Ee.get(Ut.__renderTarget);be.bindFramebuffer(D.READ_FRAMEBUFFER,Bt.__webglFramebuffer),be.bindFramebuffer(D.DRAW_FRAMEBUFFER,rr.__webglFramebuffer);for(let Xn=0;Xn<_e;Xn++)pt&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ee.get(E).__webglTexture,O,Pe+Xn),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ee.get(N).__webglTexture,te,gt+Xn)),D.blitFramebuffer(Ue,ke,ue,Me,$e,et,ue,Me,D.DEPTH_BUFFER_BIT,D.NEAREST);be.bindFramebuffer(D.READ_FRAMEBUFFER,null),be.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(O!==0||E.isRenderTargetTexture||Ee.has(E)){const Zt=Ee.get(E),Ut=Ee.get(N);be.bindFramebuffer(D.READ_FRAMEBUFFER,Lc),be.bindFramebuffer(D.DRAW_FRAMEBUFFER,Ic);for(let Bt=0;Bt<_e;Bt++)pt?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Zt.__webglTexture,O,Pe+Bt):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Zt.__webglTexture,O),Kt?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ut.__webglTexture,te,gt+Bt):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Ut.__webglTexture,te),O!==0?D.blitFramebuffer(Ue,ke,ue,Me,$e,et,ue,Me,D.COLOR_BUFFER_BIT,D.NEAREST):Kt?D.copyTexSubImage3D(ft,te,$e,et,gt+Bt,Ue,ke,ue,Me):D.copyTexSubImage2D(ft,te,$e,et,Ue,ke,ue,Me);be.bindFramebuffer(D.READ_FRAMEBUFFER,null),be.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Kt?E.isDataTexture||E.isData3DTexture?D.texSubImage3D(ft,te,$e,et,gt,ue,Me,_e,st,De,ct.data):N.isCompressedArrayTexture?D.compressedTexSubImage3D(ft,te,$e,et,gt,ue,Me,_e,st,ct.data):D.texSubImage3D(ft,te,$e,et,gt,ue,Me,_e,st,De,ct):E.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,te,$e,et,ue,Me,st,De,ct.data):E.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,te,$e,et,ct.width,ct.height,st,ct.data):D.texSubImage2D(D.TEXTURE_2D,te,$e,et,ue,Me,st,De,ct);D.pixelStorei(D.UNPACK_ROW_LENGTH,Ye),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Vt),D.pixelStorei(D.UNPACK_SKIP_PIXELS,hi),D.pixelStorei(D.UNPACK_SKIP_ROWS,Gt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Vi),te===0&&N.generateMipmaps&&D.generateMipmap(ft),be.unbindTexture()},this.initRenderTarget=function(E){Ee.get(E).__webglFramebuffer===void 0&&Ge.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Ge.setTextureCube(E,0):E.isData3DTexture?Ge.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Ge.setTexture2DArray(E,0):Ge.setTexture2D(E,0),be.unbindTexture()},this.resetState=function(){A=0,P=0,C=null,be.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return dn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Ke._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ke._getUnpackColorSpace()}}const wl={type:"change"},lo={type:"start"},bc={type:"end"},Vs=new ds,Al=new Qt,gg=Math.cos(70*Gn.DEG2RAD),St=new w,zt=2*Math.PI,nt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},kr=1e-6;class _g extends Dd{constructor(e,t=null){super(e,t),this.state=nt.NONE,this.target=new w,this.cursor=new w,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:zn.ROTATE,MIDDLE:zn.DOLLY,RIGHT:zn.PAN},this.touches={ONE:Ai.ROTATE,TWO:Ai.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new w,this._lastQuaternion=new ai,this._lastTargetPosition=new w,this._quat=new ai().setFromUnitVectors(e.up,new w(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new el,this._sphericalDelta=new el,this._scale=1,this._panOffset=new w,this._rotateStart=new Ie,this._rotateEnd=new Ie,this._rotateDelta=new Ie,this._panStart=new Ie,this._panEnd=new Ie,this._panDelta=new Ie,this._dollyStart=new Ie,this._dollyEnd=new Ie,this._dollyDelta=new Ie,this._dollyDirection=new w,this._mouse=new Ie,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=xg.bind(this),this._onPointerDown=vg.bind(this),this._onPointerUp=Mg.bind(this),this._onContextMenu=Ag.bind(this),this._onMouseWheel=bg.bind(this),this._onKeyDown=Eg.bind(this),this._onTouchStart=Tg.bind(this),this._onTouchMove=wg.bind(this),this._onMouseDown=yg.bind(this),this._onMouseMove=Sg.bind(this),this._interceptControlDown=Rg.bind(this),this._interceptControlUp=Cg.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(wl),this.update(),this.state=nt.NONE}update(e=null){const t=this.object.position;St.copy(t).sub(this.target),St.applyQuaternion(this._quat),this._spherical.setFromVector3(St),this.autoRotate&&this.state===nt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;isFinite(n)&&isFinite(i)&&(n<-Math.PI?n+=zt:n>Math.PI&&(n-=zt),i<-Math.PI?i+=zt:i>Math.PI&&(i-=zt),n<=i?this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(St.setFromSpherical(this._spherical),St.applyQuaternion(this._quatInverse),t.copy(this.target).add(St),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const o=St.length();a=this._clampDistance(o*this._scale);const c=o-a;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){const o=new w(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;const l=new w(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(o),this.object.updateMatrixWorld(),a=St.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Vs.origin.copy(this.object.position),Vs.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Vs.direction))<gg?this.object.lookAt(this.target):(Al.setFromNormalAndCoplanarPoint(this.object.up,this.target),Vs.intersectPlane(Al,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>kr||8*(1-this._lastQuaternion.dot(this.object.quaternion))>kr||this._lastTargetPosition.distanceToSquared(this.target)>kr?(this.dispatchEvent(wl),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?zt/60*this.autoRotateSpeed*e:zt/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){St.setFromMatrixColumn(t,0),St.multiplyScalar(-e),this._panOffset.add(St)}_panUp(e,t){this.screenSpacePanning===!0?St.setFromMatrixColumn(t,1):(St.setFromMatrixColumn(t,0),St.crossVectors(this.object.up,St)),St.multiplyScalar(e),this._panOffset.add(St)}_pan(e,t){const n=this.domElement;if(this.object.isPerspectiveCamera){const i=this.object.position;St.copy(i).sub(this.target);let r=St.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),i=e-n.left,r=t-n.top,a=n.width,o=n.height;this._mouse.x=i/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(zt*this._rotateDelta.x/t.clientHeight),this._rotateUp(zt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(zt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-zt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(zt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-zt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panStart.set(n,i)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,r=Math.sqrt(n*n+i*i);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(i,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(zt*this._rotateDelta.x/t.clientHeight),this._rotateUp(zt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,r=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Ie,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function vg(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s)))}function xg(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function Mg(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(bc),this.state=nt.NONE;break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function yg(s){let e;switch(s.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case zn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=nt.DOLLY;break;case zn.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=nt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=nt.ROTATE}break;case zn.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=nt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=nt.PAN}break;default:this.state=nt.NONE}this.state!==nt.NONE&&this.dispatchEvent(lo)}function Sg(s){switch(this.state){case nt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case nt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case nt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function bg(s){this.enabled===!1||this.enableZoom===!1||this.state!==nt.NONE||(s.preventDefault(),this.dispatchEvent(lo),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(bc))}function Eg(s){this.enabled!==!1&&this._handleKeyDown(s)}function Tg(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case Ai.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(s),this.state=nt.TOUCH_ROTATE;break;case Ai.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(s),this.state=nt.TOUCH_PAN;break;default:this.state=nt.NONE}break;case 2:switch(this.touches.TWO){case Ai.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=nt.TOUCH_DOLLY_PAN;break;case Ai.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=nt.TOUCH_DOLLY_ROTATE;break;default:this.state=nt.NONE}break;default:this.state=nt.NONE}this.state!==nt.NONE&&this.dispatchEvent(lo)}function wg(s){switch(this._trackPointer(s),this.state){case nt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case nt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case nt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case nt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=nt.NONE}}function Ag(s){this.enabled!==!1&&s.preventDefault()}function Rg(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Cg(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const Z={worldSize:1800,weapons:{phaser:{damage:.74,cooldown:.62,range:1,speed:760,color:5629951},torpedo:{damage:1.85,cooldown:2.15,range:1.12,speed:300,color:16751445},ion:{damage:1.08,cooldown:1.8,range:.92,speed:540,color:11631359,shieldMultiplier:1.8,ionDuration:3.5}},shieldDoctrines:{standard:{label:"Standard",description:"Balanced recharge and protection."},reflective:{label:"Reflective",description:"Reduces phaser damage and reflects some energy; torpedoes deal extra damage."},adaptive:{label:"Adaptive",description:"Repeated phaser hits are increasingly resisted; torpedoes disrupt adaptation."},ablative:{label:"Ablative",description:"Strong torpedo resistance and larger shield capacity; phasers penetrate more."}},defenses:{turret:{credits:320,alloy:180,hp:900,shield:260,range:365,damage:34,fireRate:1.35}},hazards:{nebula:{radius:115},asteroidField:{radius:170},ionStorm:{radius:92,pulse:1.8,damage:9},minefield:{radius:78,pulse:2.8,damage:24}},ships:{scout:{label:"Peregrine Scout",hp:95,speed:115,range:185,damage:13,fireRate:.72,scale:.72,credits:150,alloy:80,role:"Long-range recon sensors",sensorRange:640,cloakSense:400},frigate:{label:"Aegis Frigate",hp:170,speed:78,range:230,damage:20,fireRate:1.05,scale:.92,credits:280,alloy:140,role:"Escort / dual cannon"},cruiser:{label:"Resolute Cruiser",hp:310,speed:52,range:285,damage:34,fireRate:1.35,scale:1.18,credits:420,alloy:210,role:"Line combat / heavy beam"},carrier:{label:"Atlas Carrier",hp:420,speed:35,range:315,damage:15,fireRate:.8,scale:1.35,credits:650,alloy:320,role:"Command / broadside"},miner:{label:"Prospector Miner",hp:125,speed:58,range:0,damage:0,fireRate:1,scale:.78,credits:220,alloy:110,role:"Mining / 24 ore cargo",cargo:24,miningRate:2.2},science:{label:"Meridian Science Vessel",hp:165,speed:68,range:0,damage:0,fireRate:1,scale:.92,credits:380,alloy:210,role:"Advanced cloak detection; nearby allies resist jamming",sensorRange:700,cloakDetectRange:800,jamResistanceRange:220},sensor:{label:"Longwatch Sensor Platform",hp:420,speed:0,range:0,damage:0,fireRate:1,scale:1,credits:320,alloy:180,role:"Stationary deep-space sensor",sensorRange:620},repair:{label:"Aesculapius Repair Ship",hp:210,speed:62,range:0,damage:0,fireRate:1,scale:1,credits:360,alloy:190,role:"Repairs nearby allied hull and shields",repairRange:155,repairRate:20,shieldRepairRate:28,model:"support"},destroyer:{label:"Vanguard Destroyer",hp:245,speed:67,range:330,damage:52,fireRate:2.25,scale:1.08,credits:520,alloy:290,role:"Long-range photon torpedo specialist",defaultWeapon:"torpedo",model:"destroyer"},ewar:{label:"Spectre Electronic Warfare Ship",hp:195,speed:72,range:205,damage:12,fireRate:1.1,scale:.98,credits:480,alloy:250,role:"Jams nearby enemy weapons and sensors",jamRange:245,jamFactor:.68,model:"ewar"},boarding:{label:"Marauder Boarding Transport",hp:260,speed:74,range:115,damage:12,fireRate:1.2,scale:1.04,credits:560,alloy:310,role:"Captures unshielded, critically weakened ships at close range",boardingRange:82,boardingThreshold:.28,boardingCooldown:7,boardingChance:.28,model:"boarding"},heavycarrier:{label:"Leviathan Heavy Carrier",hp:560,speed:29,range:260,damage:22,fireRate:1.25,scale:1.52,credits:900,alloy:480,role:"Deploys fighter escorts to harass nearby hostiles",fighterRange:350,fighterDamage:9,fighterFireRate:1.1,model:"heavycarrier"},fighter:{label:"Carrier Fighter",hp:36,speed:150,range:150,damage:8,fireRate:.9,scale:.34,credits:0,alloy:0,role:"Carrier-deployed interceptor",buildable:!1,model:"fighter"}}},Oa={scout:"scout",frigate:"escort",cruiser:"line",carrier:"carrier",miner:"economy",science:"recon",sensor:"sensor",repair:"support",destroyer:"artillery",ewar:"disruption",boarding:"boarding",heavycarrier:"capital"};Z.roles={scout:{label:"Scout",counter:"Fragile; avoid direct combat"},escort:{label:"Escort",counter:"Outranged by artillery"},line:{label:"Line cruiser",counter:"Vulnerable to focused heavy weapons"},carrier:{label:"Carrier",counter:"Needs escorts against raiders"},economy:{label:"Economy",counter:"Unarmed and vulnerable"},recon:{label:"Recon / science",counter:"Low direct firepower"},sensor:{label:"Sensor platform",counter:"Stationary and easy to siege"},support:{label:"Support",counter:"Protect from enemy focus fire"},artillery:{label:"Artillery",counter:"Slow firing; vulnerable at close range"},disruption:{label:"Disruption",counter:"Depends on nearby fleet support"},boarding:{label:"Boarding",counter:"Needs depleted shields and close range"},capital:{label:"Capital ship",counter:"Expensive and slow to replace"}};Z.shipRoles=Oa;const Gs=(s,e,t,n)=>Object.fromEntries(Object.entries(e).map(([i,r])=>{const a=Z.ships[i];if(!a)return[i,null];const o={...a,label:r,role:Oa[i]||"line"};for(const c of["hp","speed","range","damage","fireRate"])typeof a[c]=="number"&&(o[c]=Math.round(a[c]*(t[c]||1)*100)/100);return o.shields=Math.round(o.hp*.42*(t.shields||1)),[i,{type:i,archetype:i,label:r,role:Oa[i]||"line",stats:o,credits:Math.round(a.credits*n),alloy:Math.round(a.alloy*n),buildable:a.buildable!==!1}]}).filter(([,i])=>i));Z.factions={federation:{id:"federation",label:"United Federation",accent:7920127,description:"Durable ships and strong shields; steady, flexible fleet.",modifiers:{hp:1.06,speed:.97,damage:1,range:1,fireRate:1,shields:1.13},economy:1,roster:Gs("federation",{scout:"Venture Scout",frigate:"Aegis Escort",cruiser:"Galaxy Cruiser",carrier:"Akira Carrier",miner:"Dilithium Freighter",science:"Nebula Science Vessel",sensor:"Sensor Array",repair:"Nebula Repair Vessel",destroyer:"Defiant Destroyer",ewar:"Steamrunner Electronic Warfare",boarding:"Marine Transport",heavycarrier:"Sovereign Heavy Carrier"},{hp:1.06,speed:.97,damage:1,range:1,fireRate:1,shields:1.13},1)},klingon:{id:"klingon",label:"Klingon Empire",accent:16741726,description:"Fast, forceful ships with lower cost and strong close combat.",modifiers:{hp:.93,speed:1.06,damage:1.13,range:.98,fireRate:.97,shields:.9},economy:.92,roster:Gs("klingon",{scout:"NuQ'Duj Scout",frigate:"B'Rel Raider",cruiser:"Vor'cha Cruiser",carrier:"Klingon Flight Tender",miner:"Klingon Resource Hauler",science:"Klingon Intelligence Ship",sensor:"Long Range Sensor Outpost",repair:"Field Repair Cruiser",destroyer:"Negh’Var Destroyer",ewar:"Disruptor Jammer",boarding:"SuQ’jagh Boarding Ship",heavycarrier:"Fek’lhr Battle Carrier"},{hp:.93,speed:1.06,damage:1.13,range:.98,fireRate:.97,shields:.9},.92)},romulan:{id:"romulan",label:"Romulan Star Empire",accent:10412685,description:"Quick, elusive ships built around cloaking, sensors and ambush.",modifiers:{hp:.96,speed:1.09,damage:1.04,range:1.05,fireRate:1.02,shields:.96},economy:1.04,roster:Gs("romulan",{scout:"Talon Scout",frigate:"Shrike Raider",cruiser:"D’deridex Warbird",carrier:"Shadow Carrier",miner:"Romulan Resource Vessel",science:"Covert Science Vessel",sensor:"Tachyon Sensor Platform",repair:"Mobile Repair Vessel",destroyer:"Raptor Artillery Ship",ewar:"Griffin Sensor Jammer",boarding:"Covert Insertion Transport",heavycarrier:"Phoenix Heavy Warbird"},{hp:.96,speed:1.09,damage:1.04,range:1.05,fireRate:1.02,shields:.96},1.04)},borg:{id:"borg",label:"Borg Collective",accent:10347950,description:"Slow, resilient vessels with high material cost and sustained firepower.",modifiers:{hp:1.25,speed:.8,damage:1.1,range:1.08,fireRate:1.04,shields:1.2},economy:1.24,roster:Gs("borg",{scout:"Detector",frigate:"Interceptor",cruiser:"Sphere",carrier:"Diamond",miner:"Resource Assimilator",science:"Sensor Probe",sensor:"Tachyon Node",repair:"Regeneration Sphere",destroyer:"Assimilator",ewar:"Jamming Sphere",boarding:"Assimilation Craft",heavycarrier:"Cube"},{hp:1.25,speed:.8,damage:1.1,range:1.08,fireRate:1.04,shields:1.2},1.24)}};Object.assign(Z.factions.federation,{strength:"Shield lattice and field repairs",weakness:"Slower deployment than raiding fleets",abilities:{shieldRegen:1.14,repairOutput:1.22},strongAgainst:"borg",counterBonus:.12,counterText:"Klingon assault fleets can overwhelm Federation lines."});Object.assign(Z.factions.klingon,{strength:"High aggression, lower fleet cost, and a wounded-ship firing surge",weakness:"Weaker shields and poor range trades",abilities:{lowHullCooldown:.78,boardingBonus:.12},strongAgainst:"federation",counterBonus:.12,counterText:"Romulan cloak and range tactics punish Klingon pursuit."});Object.assign(Z.factions.romulan,{strength:"Broad cloaking access and fast cloak recovery",weakness:"Lower hull and sensor detection can reveal cloaked units",abilities:{cloakDrain:.68,cloakRecovery:1.3},strongAgainst:"klingon",counterBonus:.12,counterText:"Borg sensor networks and regeneration blunt Romulan ambushes."});Object.assign(Z.factions.borg,{strength:"Heavy hulls, shields, and regeneration",weakness:"Slow, expensive ships with vulnerable supply lines",abilities:{shieldRegen:1.32},strongAgainst:"romulan",counterBonus:.12,counterText:"Federation shield doctrine and sustained fire counter Borg fleets."});delete Z.factions.klingon.roster.repair;delete Z.factions.romulan.roster.repair;delete Z.factions.borg.roster.repair;delete Z.factions.borg.roster.carrier;function Br(s,e){const t=Z.factions[s]?s:"federation";return Z.factions[t].roster[e]||null}const co=(s,e="federation")=>{var i,r;const t=((r=(i=Z.factions)==null?void 0:i[e])==null?void 0:r.accent)||7920127,n=new Ne(s?16744551:6613759).lerp(new Ne(t),.34);return{hull:s?4799312:3232614,light:n.getHex(),glow:s?16727100:t}},fn=(s,e=.55,t=.35,n=0,i=.3)=>new en({color:s,metalness:e,roughness:t,emissive:n,emissiveIntensity:i}),rt=(s,e,t,n,i)=>{const r=new Le(e,t);return n&&r.position.set(...n),i&&r.rotation.set(...i),r.castShadow=!0,r.receiveShadow=!0,s.add(r),r};function Rl(s,e,t,n,i){const r=new mt({color:e});for(let a=0;a<t;a++){const o=a*Math.PI*2/t,c=new Le(new Qe(3.2,1.1,1.7),r);c.position.set(Math.cos(o)*n,i,Math.sin(o)*n),c.rotation.y=-o,s.add(c)}}function ka(s,e="federation"){const t=new vt,n=co(s,e),i=fn(n.hull,.76,.28,s?2230288:338747,.38),r=fn(n.light,.64,.24,n.glow,.6),a=new mt({color:n.light});rt(t,new At(22,29,12,32),i,[0,1,0]),rt(t,new At(15,20,9,24),r,[0,8,0]),rt(t,new lt(13,28,20),i,[0,15,0]).scale.set(1.12,.68,1.12),rt(t,new lt(5,20,14),a,[0,22,0]);for(const[l,h,d,u]of[[34,1.5,2,r],[46,1.1,-5,a],[27,.8,10,a]]){const p=rt(t,new Yt(l,h,10,96),u,[0,d,0],[Math.PI/2,0,0]);l===46&&(t.userData.spinRing=p)}for(let l=0;l<8;l++){const h=l*Math.PI/4,d=Math.cos(h),u=Math.sin(h);rt(t,new Qe(24,4,9),i,[d*34,0,u*34],[0,-h,0]).scale.set(1,1,1),rt(t,new Qe(10,2,11),r,[d*44,1,u*44],[0,-h,0]);const g=rt(t,new At(4,7,12,12),i,[d*40,5,u*40]);g.rotation.z=d*.18,g.rotation.x=u*.18,rt(t,new Qe(9,3,14),i,[d*52,-1,u*52],[0,-h,0]),rt(t,new Qe(5,1,2),a,[d*52,1,u*52],[0,-h,0]);const _=rt(t,new At(1.9,2.8,12,12),r,[d*31,11,u*31],[Math.PI/2,0,-h]);_.rotation.z=-h,l%2===0&&rt(t,new Dn(3,1),r,[d*58,0,u*58])}Rl(t,n.light,24,24,4),Rl(t,n.light,16,34,-1);for(let l=0;l<4;l++){const h=l*Math.PI/2,d=rt(t,new Qe(2,2,36),r,[Math.cos(h)*13,2,Math.sin(h)*13],[0,-h,0]);d.material=r}const c=new Le(new lt(65,32,24),new ro({color:5565183,emissive:1478143,transparent:!0,opacity:.1,roughness:.15,metalness:.15,side:It,depthWrite:!1}));return c.visible=!1,t.add(c),t.userData.shieldMesh=c,t.userData.base=!0,t.userData.type="starbase",t.userData.faction=e,t}function Cl(s,e="federation"){const t=new vt,n=co(s,e),i=fn(n.hull,.7,.3),r=fn(n.light,.55,.25,n.glow,1);rt(t,new At(17,24,8,24),i),rt(t,new At(9,12,4,20),r,[0,5,0]),rt(t,new At(2,4,26,12),i,[0,19,0]);const a=rt(t,new lt(13,24,16,0,Math.PI*2,0,Math.PI*.55),r,[0,33,0],[Math.PI,0,0]);return a.rotation.x=Math.PI,rt(t,new Yt(22,1.4,10,64),r,[0,2,0],[Math.PI/2,0,0]),rt(t,new Dn(4,1),new mt({color:n.light}),[0,43,0]),t.userData.type="sensor",t.userData.faction=e,t.userData.sensorPlatform=!0,t}function Pl(s,e="federation"){const t=new vt,n=co(s,e),i=fn(n.hull,.72,.3),r=fn(n.light,.58,.24,n.glow,.8);rt(t,new At(18,24,8,24),i),rt(t,new Yt(25,1.2,8,56),r,[0,-3,0],[Math.PI/2,0,0]),rt(t,new lt(9,18,14),r,[0,9,0]);for(const o of[-1,1])rt(t,new At(2.3,3.1,24,12),r,[o*5,11,14],[Math.PI/2,0,0]);const a=new Le(new lt(33,20,14),new ro({color:5565183,emissive:1478143,transparent:!0,opacity:.09,roughness:.18,side:It,depthWrite:!1}));return a.visible=!1,t.add(a),t.userData={type:"defense",faction:e,base:!0,shieldMesh:a},t}function Dl(s){const e=Math.sin(s*127.1+311.7)*43758.5453;return e-Math.floor(e)}function Ll(s=1,e=1){const t=new vt,n=new Oi(14,2),i=n.getAttribute("position");for(let c=0;c<i.count;c++){const l=i.getX(c),h=i.getY(c),d=i.getZ(c),u=Math.sin(l*2.7+s)*Math.cos(h*3.1-s*.7)*Math.sin(d*2.4+s*.3),p=.84+u*.13+Dl(Math.round((l+h*3+d*7)*997+s))*.15;i.setXYZ(c,l*p,h*p,d*p)}n.computeVertexNormals();const r=[4608865,5857642,5200231,6445651],a=fn(r[Math.floor(Dl(s)*r.length)],.16,.96);rt(t,n,a,[0,0,0]);const o=fn(s%3===0?5622718:s%3===1?6986702:12817248,.72,.25,1800056,.5);for(let c=0;c<3;c++){const l=s*1.31+c*2.094;rt(t,new Dn(2.4+c%2,1),o,[Math.cos(l)*7,4+c%2*2,Math.sin(l)*7],[l*.6,0,l]).scale.set(.62,1.8,.65)}for(let c=0;c<5;c++){const l=s+c*2.4;rt(t,new nr(1.4+c%3*.5,0),fn(2701126,.08,1),[Math.cos(l)*10,Math.sin(s+c)*7,Math.sin(l)*10]).scale.set(1.8,.6,1)}return t.scale.setScalar(e),t.rotation.set(s*.13,s*.47,s*.19),t.userData.type="asteroid",t}function Pg(s=1){const e=new vt;rt(e,new nr(5,1),fn(7365208,.2,.9,3152140,.25)).scale.set(1.4,.75,1);for(let n=0;n<3;n++){const i=new Le(new Ni(2.2-n*.5,13+n*8,8,1,!0),new mt({color:n===0?16753500:6216191,transparent:!0,opacity:.22-n*.045,depthWrite:!1,side:It}));i.rotation.z=Math.PI/2,i.position.x=-9-n*8,e.add(i)}return e.userData.seed=s,e}function Dg(s){const e=new vt;if(s==="asteroidField"){const t=new mt({color:10204616,transparent:!0,opacity:.18,depthWrite:!1}),n=new mt({color:6666448,transparent:!0,opacity:.09,depthWrite:!1}),i=new Le(new tr(.92,64),n);i.rotation.x=-Math.PI/2,e.add(i);for(let r=0;r<3;r++){const a=new Le(new Yt(.55+r*.19,.008,6,100),t);a.rotation.x=Math.PI/2,e.add(a)}for(let r=0;r<26;r++){const a=r*2.399,o=.48+r*37%49/100,c=new Le(new Oi(.025+r%4*.008,1),new en({color:r%3?7964565:5613220,roughness:.92,metalness:.12}));c.position.set(Math.cos(a)*o,.015+r%3*.012,Math.sin(a)*o),c.rotation.set(a*.6,a,.3),c.userData.qualityDetail=!0,e.add(c)}}else if(s==="nebula"){const t=new Le(new lt(1,24,16),new mt({color:7754173,transparent:!0,opacity:.12,depthWrite:!1}));t.scale.set(1,.22,1),e.add(t);const n=new Le(new Yt(1,.012,8,72),new mt({color:12950783,transparent:!0,opacity:.65}));n.rotation.x=Math.PI/2,e.add(n)}else if(s==="ionStorm"){const t=new Le(new lt(1,20,14),new mt({color:4573695,transparent:!0,opacity:.09,wireframe:!0}));t.scale.set(1,.28,1),e.add(t);for(let n=0;n<3;n++){const i=new Le(new Yt(.55+n*.16,.014,6,56),new mt({color:n%2?10257663:7270143,transparent:!0,opacity:.75}));i.rotation.set(Math.PI/2,(n-1)*.45,n*.7),e.add(i)}}else if(s==="minefield"){const t=new en({color:1778725,emissive:1057565,emissiveIntensity:.18,roughness:.94,metalness:.62,transparent:!0,opacity:.22,depthWrite:!1});e.userData.mineNodes=[];for(let n=0;n<18;n++){const i=n*2.399,r=.08+n*37%83/100,a=new vt;a.position.set(Math.cos(i)*r,.22+n%3*.08,Math.sin(i)*r),a.scale.setScalar(1.15+n%4*.12);const o=t.clone();o.opacity=.12+.08*(n%4)/3;const c=new Le(new Oi(.012,0),o);a.add(c);for(let l=0;l<4;l++){const h=new Le(new Ni(.004,.018,5),o);h.position.set(Math.cos(l*Math.PI/2)*.014,.001,Math.sin(l*Math.PI/2)*.014),h.rotation.z=Math.cos(l*Math.PI/2)*Math.PI/2,h.rotation.x=Math.sin(l*Math.PI/2)*Math.PI/2,a.add(h)}e.add(a),e.userData.mineNodes.push(a)}}return e.userData={...e.userData,hazardType:s},e}function Il(s,e=1){const t=document.createElement("canvas");t.width=t.height=512;const n=t.getContext("2d");let i;s==="planet"?(i=n.createLinearGradient(0,0,0,512),i.addColorStop(0,"#9e715e"),i.addColorStop(.48,"#356879"),i.addColorStop(1,"#18384e")):(i=n.createLinearGradient(0,0,512,512),i.addColorStop(0,"#aaa99e"),i.addColorStop(.55,"#777d84"),i.addColorStop(1,"#4a5260")),n.fillStyle=i,n.fillRect(0,0,512,512);let r=e;const a=()=>(r=r*1664525+1013904223>>>0,r/4294967296);for(let c=0;c<950;c++){const l=a()*512,h=a()*512,d=(2+a()*14)*(s==="planet"?1.5:1),u=a()>.5?"rgba(215,221,215,.08)":"rgba(8,16,27,.14)";n.beginPath(),n.arc(l,h,d,0,Math.PI*2),n.fillStyle=u,n.fill(),d>8&&(n.beginPath(),n.arc(l-d*.13,h-d*.16,d*.7,Math.PI,Math.PI*1.8),n.strokeStyle="rgba(240,239,221,.12)",n.lineWidth=1.2,n.stroke())}if(s==="planet")for(let c=0;c<17;c++){const l=a()*512;n.beginPath(),n.ellipse(a()*512,l,15+a()*65,3+a()*8,a()*.18,0,Math.PI*2),n.fillStyle=c%2?"rgba(220,156,102,.2)":"rgba(30,102,117,.26)",n.fill()}const o=new fc(t);return o.colorSpace=Lt,o.anisotropy=4,o}function Lg(s){s.background=new Ne(132625),s.fog=new eo(198932,42e-5),s.add(new bd(10210047,1119781,1.42));const e=new Ad(14807039,2.45);e.position.set(-240,420,180),e.castShadow=!0,e.shadow.mapSize.set(2048,2048),e.shadow.camera.left=-950,e.shadow.camera.right=950,e.shadow.camera.top=950,e.shadow.camera.bottom=-950,s.add(e);const t=new Td(2653183,520,1500);t.position.set(250,100,-300),s.add(t);const n=new Pd(1800,90,2179162,1057333);n.position.y=-15,n.material.transparent=!0,n.material.opacity=.43,s.add(n);const i=new xt,r=[],a=[];for(let _=0;_<2500;_++){r.push((Math.random()-.5)*3e3,Math.random()*1300-260,(Math.random()-.5)*3e3);const m=.58+Math.random()*.42;a.push(.62*m,.76*m,m)}i.setAttribute("position",new Xe(r,3)),i.setAttribute("color",new Xe(a,3)),s.add(new uc(i,new io({size:1.45,sizeAttenuation:!1,vertexColors:!0,transparent:!0,opacity:.82})));const o=new vt,c=new en({map:Il("planet",37),roughness:.92,metalness:.02}),l=new Le(new lt(225,72,56),c);l.castShadow=!0,l.receiveShadow=!0,o.add(l);const h=new Le(new lt(231,64,48),new mt({color:5289957,transparent:!0,opacity:.075,side:kt,depthWrite:!1}));o.add(h);const d=new Le(new lt(227,64,48),new en({color:10801875,transparent:!0,opacity:.12,roughness:1,wireframe:!0,depthWrite:!1}));d.userData.qualityDetail=!0,o.add(d),o.position.set(690,130,-610),s.add(o);const u=new vt;u.position.copy(o.position);const p=new Le(new lt(53,40,32),new en({map:Il("moon",81),roughness:1,metalness:.04}));p.position.set(-315,12,30),p.castShadow=!0,p.receiveShadow=!0,u.add(p),s.add(u),s.userData.celestialBodies=[{name:"Nacre",object:o,radius:231,gravityRadius:342},{name:"Nacre Moon",object:p,radius:53,gravityRadius:106}];for(let _=0;_<9;_++){const m=new Le(new lt(1,20,14),new mt({color:_%2?1194608:1844315,transparent:!0,opacity:.045,depthWrite:!1}));m.position.set((Math.random()-.5)*1600,150+Math.random()*180,(Math.random()-.5)*1600),m.scale.set(100+Math.random()*180,25,100+Math.random()*180),s.add(m)}const g=Array.from({length:3},(_,m)=>{const f=Pg(m+1);return f.position.set(-850+m*530,120+m*65,-450-m*300),f.userData.phase=m*2.1,f.userData.qualityDetail=!0,s.add(f),f});return _=>{o.rotation.y+=_*.006,d.rotation.y-=_*.009,u.rotation.y+=_*.012;for(const[m,f]of g.entries())f.position.x+=_*(32+m*11),f.position.z+=_*(13+m*4),f.rotation.x+=_*.15,f.rotation.z+=_*.24,f.position.x>1e3&&(f.position.x=-1e3,f.position.z=-400-m*300)}}const si={federation:{strategy:"Hold a resilient line, protect allied ships, and win through shields and repair throughput.",branches:[{id:"aegis",name:"Aegis Grid",effect:"shieldRegen",increment:.12,nodes:[["Harmonic Screens","Shield recharge +12%"],["Layered Deflectors","Shield recharge +24%"],["Regenerative Lattice","Shield recharge +36%"]]},{id:"relief",name:"Relief Network",effect:"repairOutput",increment:.18,nodes:[["Field Medics","Repair output +18%"],["Mobile Yards","Repair output +36%"],["Fleet Resilience","Repair output +54%"]]},{id:"phasers",name:"Precision Phasers",effect:"damage",increment:.06,nodes:[["Target Solution","Weapon damage +6%"],["Coordinated Salvo","Weapon damage +12%"],["Array Synchrony","Weapon damage +18%"]]}]},klingon:{strategy:"Close quickly, exploit damaged targets, and commit to decisive boarding and assault.",branches:[{id:"engine",name:"Raptor Engines",effect:"speed",increment:.08,nodes:[["Pursuit Burn","Speed +8%"],["Flanking Vector","Speed +16%"],["Shock Approach","Speed +24%"]]},{id:"disruptor",name:"Disruptor Doctrine",effect:"damage",increment:.07,nodes:[["Hot Emitter","Weapon damage +7%"],["Overload Salvo","Weapon damage +14%"],["Battle Fury","Weapon damage +21%"]]},{id:"boarding",name:"Warrior Raids",effect:"boardingBonus",increment:.1,nodes:[["Grapple Teams","Boarding chance +10%"],["Transport Breach","Boarding chance +20%"],["Honor Guard","Boarding chance +30%"]]}]},romulan:{strategy:"Scout unseen, strike isolated or weakened ships, and disengage before the enemy can focus fire.",branches:[{id:"cloak",name:"Cloaking Field",effect:"cloakEfficiency",increment:.1,nodes:[["Low-Signature Coil","Cloak drain -10%"],["Subspace Veil","Cloak drain -20%"],["Perfect Shroud","Cloak drain -30%"]]},{id:"sensors",name:"Tachyon Intelligence",effect:"sensors",increment:.12,nodes:[["Passive Array","Sensor reach +12%"],["Signal Prediction","Sensor reach +24%"],["Battlefield Foresight","Sensor reach +36%"]]},{id:"ambush",name:"Decisive Ambush",effect:"damage",increment:.08,nodes:[["First Strike","Weapon damage +8%"],["Disruptive Volley","Weapon damage +16%"],["Silent Kill","Weapon damage +24%"]]}]},borg:{strategy:"Concentrate a collective advance, absorb return fire, and overwhelm durable priority targets.",branches:[{id:"adaptation",name:"Adaptive Regeneration",effect:"shieldRegen",increment:.14,nodes:[["Reactive Nodes","Shield recharge +14%"],["Redundant Grid","Shield recharge +28%"],["Collective Repair","Shield recharge +42%"]]},{id:"hull",name:"Living Alloy",effect:"hull",increment:.1,nodes:[["Reinforced Drones","Hull +10%"],["Distributed Mass","Hull +20%"],["Unyielding Cube","Hull +30%"]]},{id:"cutters",name:"Assimilation Cutters",effect:"damage",increment:.07,nodes:[["Beam Modulation","Weapon damage +7%"],["Shield Shear","Weapon damage +14%"],["Nanite Cascade","Weapon damage +21%"]]}]}},cn=s=>String(s).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]);function Ig(s,e={}){const t=si[s]||si.federation,n=[155,400,645],i=[],r=[];t.branches.forEach((o,c)=>{const l=n[c],h=e[o.id]||0;i.push(`<path d="M400 48 C400 76 ${l} 68 ${l} 92" class="tech-link root-link"/>`);for(let d=1;d<=3;d++){const u=92+(d-1)*112,p=d<=h;d>1&&i.push(`<path d="M${l} ${u-18}V${u-2}" class="tech-link ${d<=h?"researched":""}"/>`),r.push(`<g class="tech-node ${p?"researched":""} ${d===h+1?"available":""}" data-tech-branch="${cn(o.id)}" data-tech-tier="${d}" tabindex="0" role="button" aria-label="${cn(o.name)} tier ${d}: ${cn(o.nodes[d-1][0])}"><title>${cn(o.name)} · ${cn(o.nodes[d-1][0])} · ${cn(o.nodes[d-1][1])}${p?" · researched":" · activate to research"}</title><circle cx="${l}" cy="${u}" r="17"/><text x="${l}" y="${u+4}" class="node-tier">${p?"✓":d}</text><text x="${l}" y="${u+32}" class="node-name">${cn(o.nodes[d-1][0])}</text><text x="${l}" y="${u+46}" class="node-effect">${cn(o.nodes[d-1][1])}</text></g>`)}});const a=t.branches.map((o,c)=>`<text class="branch-name" x="${n[c]}" y="74">${cn(o.name)}</text>`).join("");return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 440" role="img" aria-label="${cn(s)} faction technology tree"><style>.tech-link{fill:none;stroke:#37708a;stroke-width:2;stroke-opacity:.72}.tech-link.researched{stroke:#6ee7bd;stroke-opacity:.9}.tech-node{cursor:pointer}.tech-node circle{fill:#0c1a29;stroke:#3a5c72;stroke-width:2}.tech-node.researched circle{fill:#103d3b;stroke:#70e6b8}.tech-node.available circle{fill:#10405b;stroke:#73e5ff;filter:drop-shadow(0 0 6px #45cfff88)}.tech-node:hover circle{stroke:#fff;stroke-width:3}.node-tier{fill:#dffaff;text-anchor:middle;font:700 12px system-ui;pointer-events:none}.node-name{fill:#dbedfa;text-anchor:middle;font:600 11px system-ui;pointer-events:none}.node-effect{fill:#8daac0;text-anchor:middle;font:10px system-ui;pointer-events:none}.branch-name,.tree-core{fill:#83e5ff;text-anchor:middle;font:700 12px system-ui;letter-spacing:1px}.tree-sub{fill:#6b879e;text-anchor:middle;font:8px system-ui;letter-spacing:.8px}</style><defs><linearGradient id="techbg" x2="0" y2="1"><stop stop-color="#10243a"/><stop offset="1" stop-color="#050c17"/></linearGradient><radialGradient id="core"><stop stop-color="#7ceaff" stop-opacity=".38"/><stop offset="1" stop-color="#15334d" stop-opacity=".03"/></radialGradient></defs><rect width="800" height="440" rx="14" fill="url(#techbg)"/><circle cx="400" cy="31" r="60" fill="url(#core)"/><text x="400" y="26" class="tree-core">FACTION DOCTRINE</text><text x="400" y="43" class="tree-sub">CHOOSE A BRANCH · ADVANCE EACH BRANCH IN ORDER</text>${i.join("")}${a}${r.join("")}</svg>`}function zr(s,e,t){const n=e.faction||s.teamFactions[e.team],i=r=>{const a=e.obj.position.distanceTo(r.obj.position),o=r.hp/Math.max(1,r.maxHp),c=r.target&&s.units.some(d=>!d.dead&&d.team===e.team&&d.id===r.target),l=r.type==="miner"?1.5:r.type==="science"||r.type==="sensor"?1.12:r.type==="repair"?.9:1;let h=a*l;return n==="federation"?(c&&(h*=.48),e.type==="repair"&&o<.9&&(h*=.45)):n==="klingon"?(h*=.66+o*.3,o<.55&&(h*=.62)):n==="romulan"?(h*=.48+o*.72,!r.cloaked&&(r.shieldHp||0)<=0&&(h*=.78)):n==="borg"&&(h*=.82,(r.type==="starbase"||r.maxHp>500)&&(h*=.72),r.target&&t.some(d=>d.target===r.id)&&(h*=.72)),h};return t.slice().sort((r,a)=>i(r)-i(a))[0]||null}function Ul(s,e,t){if(e.team!==1||!s.hostileAI)return null;const n=e.faction||s.teamFactions[e.team],i=t?e.obj.position.distanceTo(t.obj.position):1/0;if(n==="romulan"&&s.canCloak(e)){if(e.cloaked&&t&&i<Math.max(260,(e.stats.range||180)*1.15))return"decloak";if(!e.cloaked&&e.cloakEnergy>65&&(!t||i>Math.max(420,(e.stats.range||180)*1.9)))return"cloak"}return n==="klingon"&&e.type==="destroyer"&&s.canResearchWeapon("torpedo",e.type)&&(e.weaponMode="torpedo"),n==="borg"&&e.type==="ewar"&&s.canResearchWeapon("ion",e.type)&&(e.weaponMode="ion"),null}class Ug extends yd{constructor(e){super(e)}parse(e){function t(U){switch(U.image_type){case u:case _:if(U.colormap_length>256||U.colormap_size!==24||U.colormap_type!==1)throw new Error("THREE.TGALoader: Invalid type colormap data for indexed type.");break;case p:case g:case m:case f:if(U.colormap_type)throw new Error("THREE.TGALoader: Invalid type colormap data for colormap type.");break;case d:throw new Error("THREE.TGALoader: No data.");default:throw new Error("THREE.TGALoader: Invalid type "+U.image_type)}if(U.width<=0||U.height<=0)throw new Error("THREE.TGALoader: Invalid image size.");if(U.pixel_size!==8&&U.pixel_size!==16&&U.pixel_size!==24&&U.pixel_size!==32)throw new Error("THREE.TGALoader: Invalid pixel size "+U.pixel_size)}function n(U,Y,z,J,se){let ae,ve;const ge=z.pixel_size>>3,pe=z.width*z.height*ge;if(Y&&(ve=se.subarray(J,J+=z.colormap_length*(z.colormap_size>>3))),U){ae=new Uint8Array(pe);let le,F,H,re=0;const Re=new Uint8Array(ge);for(;re<pe;)if(le=se[J++],F=(le&127)+1,le&128){for(H=0;H<ge;++H)Re[H]=se[J++];for(H=0;H<F;++H)ae.set(Re,re+H*ge);re+=ge*F}else{for(F*=ge,H=0;H<F;++H)ae[re+H]=se[J++];re+=F}}else ae=se.subarray(J,J+=Y?z.width*z.height:pe);return{pixel_data:ae,palettes:ve}}function i(U,Y,z,J,se,ae,ve,ge,pe){const le=pe;let F,H=0,re,Re;const ye=y.width;for(Re=Y;Re!==J;Re+=z)for(re=se;re!==ve;re+=ae,H++)F=ge[H],U[(re+ye*Re)*4+3]=255,U[(re+ye*Re)*4+2]=le[F*3+0],U[(re+ye*Re)*4+1]=le[F*3+1],U[(re+ye*Re)*4+0]=le[F*3+2];return U}function r(U,Y,z,J,se,ae,ve,ge){let pe,le=0,F,H;const re=y.width;for(H=Y;H!==J;H+=z)for(F=se;F!==ve;F+=ae,le+=2)pe=ge[le+0]+(ge[le+1]<<8),U[(F+re*H)*4+0]=(pe&31744)>>7,U[(F+re*H)*4+1]=(pe&992)>>2,U[(F+re*H)*4+2]=(pe&31)<<3,U[(F+re*H)*4+3]=pe&32768?0:255;return U}function a(U,Y,z,J,se,ae,ve,ge){let pe=0,le,F;const H=y.width;for(F=Y;F!==J;F+=z)for(le=se;le!==ve;le+=ae,pe+=3)U[(le+H*F)*4+3]=255,U[(le+H*F)*4+2]=ge[pe+0],U[(le+H*F)*4+1]=ge[pe+1],U[(le+H*F)*4+0]=ge[pe+2];return U}function o(U,Y,z,J,se,ae,ve,ge){let pe=0,le,F;const H=y.width;for(F=Y;F!==J;F+=z)for(le=se;le!==ve;le+=ae,pe+=4)U[(le+H*F)*4+2]=ge[pe+0],U[(le+H*F)*4+1]=ge[pe+1],U[(le+H*F)*4+0]=ge[pe+2],U[(le+H*F)*4+3]=ge[pe+3];return U}function c(U,Y,z,J,se,ae,ve,ge){let pe,le=0,F,H;const re=y.width;for(H=Y;H!==J;H+=z)for(F=se;F!==ve;F+=ae,le++)pe=ge[le],U[(F+re*H)*4+0]=pe,U[(F+re*H)*4+1]=pe,U[(F+re*H)*4+2]=pe,U[(F+re*H)*4+3]=255;return U}function l(U,Y,z,J,se,ae,ve,ge){let pe=0,le,F;const H=y.width;for(F=Y;F!==J;F+=z)for(le=se;le!==ve;le+=ae,pe+=2)U[(le+H*F)*4+0]=ge[pe+0],U[(le+H*F)*4+1]=ge[pe+0],U[(le+H*F)*4+2]=ge[pe+0],U[(le+H*F)*4+3]=ge[pe+1];return U}function h(U,Y,z,J,se){let ae,ve,ge,pe,le,F;switch((y.flags&x)>>b){default:case A:ae=0,ge=1,le=Y,ve=0,pe=1,F=z;break;case v:ae=0,ge=1,le=Y,ve=z-1,pe=-1,F=-1;break;case P:ae=Y-1,ge=-1,le=-1,ve=0,pe=1,F=z;break;case T:ae=Y-1,ge=-1,le=-1,ve=z-1,pe=-1,F=-1;break}if(G)switch(y.pixel_size){case 8:c(U,ve,pe,F,ae,ge,le,J);break;case 16:l(U,ve,pe,F,ae,ge,le,J);break;default:throw new Error("THREE.TGALoader: Format not supported.")}else switch(y.pixel_size){case 8:i(U,ve,pe,F,ae,ge,le,J,se);break;case 16:r(U,ve,pe,F,ae,ge,le,J);break;case 24:a(U,ve,pe,F,ae,ge,le,J);break;case 32:o(U,ve,pe,F,ae,ge,le,J);break;default:throw new Error("THREE.TGALoader: Format not supported.")}return U}const d=0,u=1,p=2,g=3,_=9,m=10,f=11,x=48,b=4,v=0,T=1,A=2,P=3;if(e.length<19)throw new Error("THREE.TGALoader: Not enough data to contain header.");let C=0;const S=new Uint8Array(e),y={id_length:S[C++],colormap_type:S[C++],image_type:S[C++],colormap_index:S[C++]|S[C++]<<8,colormap_length:S[C++]|S[C++]<<8,colormap_size:S[C++],origin:[S[C++]|S[C++]<<8,S[C++]|S[C++]<<8],width:S[C++]|S[C++]<<8,height:S[C++]|S[C++]<<8,pixel_size:S[C++],flags:S[C++]};if(t(y),y.id_length+C>e.length)throw new Error("THREE.TGALoader: No data.");C+=y.id_length;let L=!1,k=!1,G=!1;switch(y.image_type){case _:L=!0,k=!0;break;case u:k=!0;break;case m:L=!0;break;case p:break;case f:L=!0,G=!0;break;case g:G=!0;break}const q=new Uint8Array(y.width*y.height*4),$=n(L,k,y,C,S);return h(q,y.width,y.height,$.pixel_data,$.palettes),{data:q,width:y.width,height:y.height,flipY:!0,generateMipmaps:!0,minFilter:An}}}const Fl="./legacy-models/",Fg=new Ug,Hr=new Map,Vr=new Map,Ng={klingon:{scout:{file:"klingon/kfrigate2.ms3d"},frigate:{file:"klingon/kfrigate2.ms3d"},cruiser:{file:"klingon/kcruise4.ms3d"},carrier:{file:"klingon/kbattle3.ms3d"},destroyer:{file:"klingon/kdestroy2.ms3d"},heavycarrier:{file:"klingon/kcruise5.ms3d"}},romulan:{cruiser:{file:"romulan/rspecial1204.ms3d"}},borg:{frigate:{file:"borg/bbattle1.ms3d"},cruiser:{file:"borg/bbattle2.ms3d"},destroyer:{file:"borg/bbattle3.ms3d"},heavycarrier:{file:"borg/bbattle41701.ms3d"}}};function Yi(s,e,t){const n=new Uint8Array(s.buffer,s.byteOffset+e,t),i=n.indexOf(0);return new TextDecoder("windows-1252").decode(n.subarray(0,i<0?t:i)).trim()}function Og(s){const e=new DataView(s);let t=0;const n=f=>{if(t+f>e.byteLength)throw new Error("Truncated MilkShape model")},i=()=>(n(1),e.getUint8(t++)),r=()=>(n(1),e.getInt8(t++)),a=()=>{n(2);const f=e.getUint16(t,!0);return t+=2,f},o=()=>{n(4);const f=e.getInt32(t,!0);return t+=4,f},c=()=>{n(4);const f=e.getFloat32(t,!0);return t+=4,f};if(Yi(e,0,10)!=="MS3D000000")throw new Error("Unsupported model signature");t=10;const l=o();if(l<3||l>4)throw new Error(`Unsupported MilkShape version ${l}`);const h=a(),d=[];for(let f=0;f<h;f++)i(),d.push([c(),c(),c()]),r(),i();const u=a(),p=[];for(let f=0;f<u;f++){a();const x=[a(),a(),a()],b=[];for(let A=0;A<3;A++)b.push([c(),c(),c()]);const v=[c(),c(),c()],T=[c(),c(),c()];i(),i(),p.push({indices:x,normals:b,s:v,t:T,material:0})}const g=a();for(let f=0;f<g;f++){i(),Yi(e,t,32),t+=32;const x=a(),b=[];for(let T=0;T<x;T++)b.push(a());const v=r();for(const T of b)p[T]&&(p[T].material=v)}const _=a(),m=[];for(let f=0;f<_;f++){const x=Yi(e,t,32);t+=32;for(let C=0;C<4;C++)c();const b=[];for(let C=0;C<4;C++)b.push(c());for(let C=0;C<8;C++)c();const v=c(),T=c();i();const A=Yi(e,t,128);t+=128;const P=Yi(e,t,128);t+=128,m.push({name:x,diffuse:b,shininess:v,transparency:T,texture:A,alpha:P})}if(!d.length||!p.length)throw new Error("Empty MilkShape model");return{vertices:d,triangles:p,materials:m}}function kg(s){return s?(Vr.has(s)||Vr.set(s,new Promise((e,t)=>{const n=i=>{i.colorSpace=Lt,i.anisotropy=4,e(i)};/\.tga(?:$|\?)/i.test(s)?Fg.load(s,n,void 0,t):new Sd().load(s,n,void 0,t)})),Vr.get(s)):Promise.resolve(null)}async function Bg(s){const e=s.file;return Hr.has(e)||Hr.set(e,(async()=>{const t=await fetch(Fl+e);if(!t.ok)throw new Error(`Model unavailable: ${e}`);const n=Og(await t.arrayBuffer()),i=n.materials.map((u,p)=>{var f;const g=(f=s.textures)==null?void 0:f[p],_=(u.texture||"").replaceAll("\\","/").split("/").pop(),m=g||(_?e.slice(0,e.lastIndexOf("/")+1)+_.replace(/\.bmp$/i,".tga"):null);return kg(m?Fl+m:null).then(x=>new en({color:new Ne(u.diffuse[0]||.72,u.diffuse[1]||.76,u.diffuse[2]||.8),map:x,metalness:.48,roughness:.42,emissive:1054752,emissiveIntensity:.12,transparent:u.transparency<.995,opacity:Math.max(.2,u.transparency),side:It}))}),r=await Promise.all(i),a=r.map(()=>({p:[],n:[],uv:[]}));for(const u of n.triangles){const p=Math.max(0,Math.min(a.length-1,u.material)),g=a[p];for(let _=0;_<3;_++){const m=n.vertices[u.indices[_]],f=u.normals[_];g.p.push(m[0],m[1],m[2]),g.n.push(f[0],f[1],f[2]),g.uv.push(u.s[_],1-u.t[_])}}const o=new vt;for(let u=0;u<a.length;u++){const p=a[u];if(!p.p.length)continue;const g=new xt;g.setAttribute("position",new Xe(p.p,3)),g.setAttribute("normal",new Xe(p.n,3)),g.setAttribute("uv",new Xe(p.uv,2)),g.computeBoundingSphere();const _=new Le(g,r[u]);_.castShadow=!0,_.receiveShadow=!0,o.add(_)}const c=new zi().setFromObject(o),l=c.getSize(new w),h=c.getCenter(new w);o.position.sub(h);const d=Math.max(l.x,l.y,l.z)||1;return o.scale.setScalar(3.25/d),o})()),Hr.get(e)}function zg(s,e,t){var i;const n=(i=Ng[e])==null?void 0:i[t];n&&Bg(n).then(r=>{var o;if(!s.parent)return;const a=new Set([...s.userData.weapons.map(c=>c.turret),s.userData.shieldMesh,s.userData.cloakMesh]);for(const c of[...s.children])a.has(c)||(s.remove(c),(o=c.traverse)==null||o.call(c,l=>{var h;if((h=l.geometry)==null||h.dispose(),l.material){const d=Array.isArray(l.material)?l.material:[l.material];for(const u of d)[...r.children].some(p=>p.material===u)||u.dispose()}}));s.add(r)}).catch(r=>console.warn(`Could not load ${e} ${t} legacy model; keeping built-in ship.`,r))}const Gr=new Map;function Hg(s){if(Gr.has(s))return Gr.get(s);const e=document.createElement("canvas");e.width=e.height=256;const t=e.getContext("2d");t.fillStyle="#b8c3c9",t.fillRect(0,0,256,256),t.strokeStyle="#596b76",t.lineWidth=2;for(let i=0;i<256;i+=32){t.beginPath(),t.moveTo(0,i),t.lineTo(256,i),t.stroke();for(let r=i/32%2*16;r<256;r+=64)t.strokeRect(r+1,i+2,60,28),t.fillStyle=(r+i)%3?"rgba(255,255,255,.1)":"rgba(13,36,53,.16)",t.fillRect(r+3,i+4,56,24)}t.fillStyle="#e4eff3";for(let i=0;i<36;i++){const r=i*47%250,a=i*71%250;t.fillRect(r,a,2,2)}const n=new fc(e);return n.colorSpace=Lt,n.wrapS=n.wrapT=Ys,n.repeat.set(1.5,1.5),n.anisotropy=4,Gr.set(s,n),n}function Wr(s,e=.45,t=.32,n=null){return new en({color:s,metalness:e,roughness:t,emissive:s,emissiveIntensity:.12,...n===null?{}:{map:Hg(n)}})}function Je(s,e,t,n,i,r,a=1,o=1,c=1){let l=new Le(e,t);return l.position.set(n,i,r),l.scale.set(a,o,c),l.castShadow=!0,l.receiveShadow=!0,s.add(l),l}function Vg(s,e,t,n,i,r){const a=new w().subVectors(n,t),o=new Le(new At(r,i,a.length(),10),e);return o.position.copy(t).add(n).multiplyScalar(.5),o.quaternion.setFromUnitVectors(new w(0,1,0),a.normalize()),o.castShadow=!0,s.add(o),o}function jr(s,e,t="federation"){var f;const n=Z.ships[s],i=new vt,r=Wr(e?7613228:2379115,.72,.26,e),a=((f=Z.factions[t])==null?void 0:f.accent)||7920127,o=new Ne(e?16747640:9169663).lerp(new Ne(a),.32),c=Wr(o,.55,.2),l=Wr(1055275,.35,.4),h=new en({color:e?16729390:3858431,emissive:e?16725276:43775,emissiveIntensity:2}),d=n.model||s;Je(i,new lt(1,24,16),r,0,0,0,s==="scout"?.48:.72,.22,s==="carrier"?2.2:1.65),Je(i,new Ni(["carrier","heavycarrier","destroyer"].includes(s)?.62:.42,s==="carrier"?2.5:1.8,12),r,0,.02,1.18,1,1,1).rotation.x=Math.PI/2,Je(i,new Qe(s==="carrier"?1.35:.9,.22,s==="carrier"?1.1:.72),c,0,.22,-.18);for(let x=0;x<5;x++){const b=.72-x*.38,v=Math.max(.28,.66-x*.075),T=Je(i,new Qe(v,.035,.23),x%2?l:c,0,.245,b);T.material=x%2?l:c}for(const x of[-1,1])Je(i,new Qe(.045,.035,1.12),c,x*.19,.238,-.05),Je(i,new Qe(.11,.045,.34),l,x*.29,.24,-.62);if(t==="klingon"||t==="romulan"){const x=t==="klingon"?[[.38,0,-.12],[1.28,0,-.8],[1.1,0,.38],[.5,0,.55]]:[[.36,0,-.28],[1.58,0,-1.02],[1.46,0,.72],[.56,0,.5]];for(const b of[-1,1]){const v=new xt,T=[];for(const C of[0,1,2,0,2,3])T.push(x[C][0]*b,x[C][1]+.015,x[C][2]);v.setAttribute("position",new Xe(T,3)),v.computeVertexNormals();const A=new Le(v,t==="klingon"?r:c);A.material.side=It,A.castShadow=!0,i.add(A);const P=Je(i,new Qe(.055,.045,t==="klingon"?1.1:1.45),t==="klingon"?c:h,b*.79,.06,-.08);P.rotation.y=b*(t==="klingon"?.42:.28)}}if(t==="borg"){Je(i,new Qe(1.25,.38,1.26),r,0,.08,-.08),Je(i,new Qe(.88,.18,.9),l,0,.31,-.05);for(const x of[-1,1])Je(i,new Qe(.12,.13,.9),c,x*.42,.27,-.05),Je(i,new Qe(.58,.06,.08),h,x*.06,.42,-.05);Je(i,new Qe(.56,.12,.54),c,0,.43,-.08)}const u=["carrier","heavycarrier"].includes(s)?1.55:s==="scout"?1.02:d==="destroyer"?1.38:1.25;for(const x of[-1,1])Vg(i,r,new w(x*.25,0,-.25),new w(x*u,.03,-.72),.12,.075),Je(i,new so(.12,.85,5,10),l,x*u,.04,-.72,1,1,1).rotation.z=x*.08,Je(i,new Qe(.09,.12,.95),h,x*u,.13,-.72),Je(i,new lt(.14,12,8),c,x*u,.04,-1.2);Je(i,new lt(.2,16,12),h,0,-.15,1.35);for(let x=-1;x<=1;x++)Je(i,new At(.09,.14,.22,12),h,x*.23,-.03,-1.1).rotation.x=Math.PI/2;const p=[];for(const x of[-1,1]){const b=new vt;b.position.set(x*(["carrier","heavycarrier","destroyer"].includes(s)?.62:.42),.22,.35),i.add(b),Je(b,new lt(.13,12,8),c,0,0,0),Je(b,new At(.045,.06,.48,8),l,0,0,.23).rotation.x=Math.PI/2;const v=new yt;v.position.set(0,0,.49),b.add(v),p.push({turret:b,muzzle:v,side:x})}if(d==="support"&&(Je(i,new Yt(.48,.08,8,24),c,0,.42,0),Je(i,new Qe(.12,.12,1.2),h,0,.52,0)),d==="destroyer")for(const x of[-1,1])Je(i,new At(.17,.22,.82,10),c,x*.48,.3,-.52,1,1,1).rotation.x=Math.PI/2;if(d==="ewar"){Je(i,new Yt(.48,.055,8,24),h,0,.48,-.3);for(let x=0;x<3;x++)Je(i,new Dn(.13,0),c,0,.65,-.25-x*.32)}if(d==="boarding"){Je(i,new Qe(.65,.3,.82),l,0,.42,-.15);for(const x of[-1,1])Je(i,new Qe(.12,.08,.85),h,x*.45,.26,-.2)}if(d==="heavycarrier")for(const x of[-1,1])Je(i,new Qe(.45,.12,1.25),c,x*.42,.34,-.5),Je(i,new Qe(.08,.06,.9),h,x*.42,.42,-.5);if(d==="fighter"){Je(i,new Ni(.35,.95,8),c,0,.05,.2).rotation.x=Math.PI/2;for(const x of[-1,1])Je(i,new Qe(.55,.06,.25),r,x*.32,0,-.12)}const g=new ro({color:5565183,emissive:1478143,emissiveIntensity:.5,transparent:!0,opacity:.08,roughness:.16,metalness:.15,side:It,depthWrite:!1}),_=new Le(new lt(2.3,20,14),g);_.visible=!1,i.add(_);const m=new Le(new lt(2.42,18,12),new mt({color:10646783,transparent:!0,opacity:.22,wireframe:!0,depthWrite:!1}));return m.visible=!1,i.add(m),i.scale.setScalar(n.scale*(s==="fighter"?2.6:2.35)),i.userData={type:s,team:e,faction:t,weapons:p,engine:h,shieldMesh:_,cloakMesh:m,teamMaterials:{hull:r,edge:c,glow:h}},zg(i,t,s),i}function Nl(s,e="phaser"){const t=new vt,n=i=>new mt({color:s,transparent:!0,opacity:i,depthWrite:!1});if(e==="torpedo"){const i=new Le(new lt(.11,14,10),n(1));i.scale.set(.9,.9,1.8),t.add(i);const r=new Le(new lt(.18,12,8),n(.25));r.scale.set(1,1,2.2),t.add(r);for(let a=0;a<2;a++){const o=new Le(new Yt(.15,.018,6,20),n(.7));o.position.z=-.12-a*.16,t.add(o)}}else if(e==="ion"){const i=new Le(new Oi(.12,1),n(.95));t.add(i);for(let r=0;r<3;r++){const a=new Le(new Yt(.2+r*.035,.012,5,22),n(.6));a.rotation.set(r*.9,r*1.2,r*.48),t.add(a)}}else{const i=new Le(new At(.035,.085,.95,8),n(.88));i.rotation.x=Math.PI/2,t.add(i);const r=new Le(new lt(.075,12,10),n(1));t.add(r);const a=new Le(new lt(.14,12,10),n(.28));t.add(a)}return t}const Gg=new Set(["eliminate","own_bases","credits","survive","escort"]);function $r(s={}){var r;const e=Array.isArray(s.objectives)?s.objectives.slice(0,8).map((a,o)=>({id:String(a.id||`objective-${o+1}`),text:String(a.text||`Objective ${o+1}`).slice(0,100),type:Gg.has(a.type)?a.type:"eliminate",target:Math.max(1,Number(a.target)||1),team:a.team===0?0:1,unitId:Number(a.unitId)||0,destination:Array.isArray(a.destination)?[Number(a.destination[0])||0,Number(a.destination[1])||0]:[0,0],complete:!!a.complete})):[],t=Array.isArray(s.reinforcements)?s.reinforcements.slice(0,12).map((a,o)=>{var c;return{id:String(a.id||`reinforcement-${o+1}`),at:Math.max(0,Math.min(7200,Number(a.at)||0)),type:((c=Z.ships[a.type])==null?void 0:c.buildable)!==!1&&Z.ships[a.type]?a.type:"frigate",team:a.team===0?0:1,count:Math.max(1,Math.min(12,Math.floor(Number(a.count)||1))),position:Array.isArray(a.position)?[Number(a.position[0])||0,Number(a.position[1])||0]:[0,0],done:!!a.done}}):[],n={victory:null,defeat:null};for(const a of["victory","defeat"]){const o=(r=s.branches)==null?void 0:r[a];if(o&&Array.isArray(o.units)&&o.units.length<=500)try{const c=JSON.stringify(o);c.length<=2e6&&(n[a]=JSON.parse(c))}catch{}}const i=["eliminate","survive","credits","objectives"].includes(s.victoryCondition)?s.victoryCondition:"eliminate";return{name:String(s.name||"Sector Conflict").slice(0,60),description:String(s.description||"Defeat the opposing fleet.").slice(0,240),victoryCondition:i,enemyTeam:s.enemyTeam===0?0:1,surviveSeconds:Math.max(30,Math.min(7200,Number(s.surviveSeconds)||300)),creditsTarget:Math.max(100,Math.min(1e5,Number(s.creditsTarget)||3e3)),objectives:e,reinforcements:t,branches:n,result:["victory","defeat"].includes(s.result)?s.result:null,elapsed:Math.max(0,Number(s.elapsed)||0)}}function Xr(s,e,t){return e.some(n=>!n.dead&&n.team===s)||t.some(n=>!n.dead&&n.team===s)}function Wg(s,{units:e,bases:t,credits:n,dt:i}){if(s.result)return s;s.elapsed+=i;for(const r of s.objectives)if(!r.complete){if(r.type==="eliminate")r.complete=!Xr(r.team,e,t);else if(r.type==="own_bases")r.complete=t.filter(a=>!a.dead&&a.type==="starbase"&&a.team===r.team).length>=r.target;else if(r.type==="credits")r.complete=n>=r.target;else if(r.type==="survive")r.complete=s.elapsed>=r.target;else if(r.type==="escort"){const a=e.find(l=>l.id===r.unitId);if(!a||a.dead)return s.result="defeat",s;const[o,c]=r.destination;r.complete=Math.hypot(a.obj.position.x-o,a.obj.position.z-c)<=34}}return Xr(0,e,t)?((s.victoryCondition==="eliminate"&&!Xr(s.enemyTeam,e,t)||s.victoryCondition==="survive"&&s.elapsed>=s.surviveSeconds||s.victoryCondition==="credits"&&n>=s.creditsTarget||s.victoryCondition==="objectives"&&s.objectives.length&&s.objectives.every(r=>r.complete))&&(s.result="victory"),s):(s.result="defeat",s)}class jg{constructor(e,t){this.scene=e,this.fx=t,this.units=[],this.teamFactions={0:"federation",1:"romulan"},this.factionTables=this.defaultFactionTables(),this.factionTech=Object.fromEntries(Object.keys(si).map(n=>[n,Object.fromEntries(si[n].branches.map(i=>[i.id,0]))])),this.shots=[],this.resources=[],this.bases=[],this.tradeRoutes=[],this.next=1,this.credits=1200,this.alloy=900,this.research={weapons:0,shields:0,engines:0,sensors:0},this.shieldDoctrine="standard",this.sensorTick=0,this.contacts=new Map,this.fog=!0,this.fogCells=[],this.discoveredCells=new Set,this.selected=new Set,this.hostileAI=!0,this.paused=!1,this.time=0,this.onLog=()=>{},this.onBattle=()=>{},this.lastBattle=new Map,this.formation="wedge",this.stance="escort",this.focusTarget=null,this.fighterWings=new Map,this.hazards=[],this.nextHazard=1,this.mission=$r()}defaultFactionTables(){return Object.fromEntries(Object.entries(Z.factions).map(([e,t])=>[e,Object.fromEntries(Object.entries(t.roster).map(([n,i])=>[n,{stats:{...i.stats},credits:i.credits,alloy:i.alloy}]))]))}applyResearch(e,t){if(t!==0)return e;const n=this.research;return e.damage*=1+.15*n.weapons,e.hp*=1+.2*n.shields,typeof e.shields=="number"&&(e.shields*=1+.2*n.shields),e.speed*=1+.12*n.engines,e}factionTechFactor(e,t){var r;const n=si[e];if(!n)return 1;let i=0;for(const a of n.branches)a.effect===t&&(i+=(((r=this.factionTech[e])==null?void 0:r[a.id])||0)*a.increment);return 1+i}applyFactionTech(e,t){const n={...e};return n.hp*=this.factionTechFactor(t,"hull"),n.sensorRange&&(n.sensorRange*=this.factionTechFactor(t,"sensors")),n}researchFactionTech(e){var o,c;const t=this.teamFactions[0],n=(o=si[t])==null?void 0:o.branches.find(l=>l.id===e);if(!n)return!1;const i=((c=this.factionTech[t])==null?void 0:c[e])||0;if(i>=3)return!1;const r=280+i*210,a=180+i*140;if(this.credits<r||this.alloy<a)return!1;this.credits-=r,this.alloy-=a,this.factionTech[t][e]=i+1;for(const l of this.units.filter(h=>!h.dead&&h.faction===t)){const h=l.hp/Math.max(1,l.maxHp),d=l.shieldHp/Math.max(1,l.shieldMax);l.stats=this.applyFactionTech(this.applyResearch({...this.shipSpec(l.type,l.faction)},l.team),l.faction),l.maxHp=l.stats.hp,l.hp=Math.max(1,l.maxHp*h),l.shieldMax=(l.stats.shields??l.maxHp*.42)*(l.shieldDoctrine==="ablative"?1.4:1),l.shieldHp=l.shieldMax*d,this.updateShieldVisual(l)}return this.onLog(`${Z.factions[t].label} technology advanced: ${n.name} ${i+1}/3`),!0}applyFactionTechState(e){var t;for(const[n,i]of Object.entries(this.factionTech))for(const r of Object.keys(i)){const a=Number((t=e==null?void 0:e[n])==null?void 0:t[r]);i[r]=Number.isFinite(a)?Math.max(0,Math.min(3,Math.floor(a))):0}for(const n of this.units.filter(i=>!i.dead)){const i=n.hp/Math.max(1,n.maxHp);n.stats=this.applyFactionTech(this.applyResearch({...this.shipSpec(n.type,n.faction)},n.team),n.faction),n.maxHp=n.stats.hp,n.hp=Math.max(1,n.maxHp*i)}}factionTableSpec(e,t){var n,i;return((i=(n=this.factionTables)==null?void 0:n[e])==null?void 0:i[t])||null}shipSpec(e,t=null){const n=Z.factions[t]?t:"federation",i=this.factionTableSpec(n,e),r=Br(n,e);return i?{...i.stats,label:(r==null?void 0:r.label)||Z.ships[e].label,role:(r==null?void 0:r.role)||Z.shipRoles[e]||"line"}:r?r.stats:Z.ships[e]}availableRoster(e=0){const t=this.teamFactions[e],n=Z.factions[t]||Z.factions.federation;return Object.entries(this.factionTables[t]||{}).filter(([i])=>{var r;return(r=n.roster[i])==null?void 0:r.buildable}).map(([i,r])=>{const a=this.shipSpec(i,t);return[i,{...a,credits:r.credits,alloy:r.alloy}]})}normalizeFactionTables(e){var i,r;const t=this.defaultFactionTables(),n=["hp","shields","speed","range","damage","fireRate"];for(const[a,o]of Object.entries(t))for(const[c,l]of Object.entries(o)){const h=(i=e==null?void 0:e[a])==null?void 0:i[c];if(h){for(const d of n){const u=Number((r=h.stats)==null?void 0:r[d]);Number.isFinite(u)&&(l.stats[d]=Math.max(d==="speed"||d==="range"||d==="damage"?0:.1,Math.min(d==="hp"||d==="shields"?9999:d==="speed"?300:d==="range"?1e3:d==="damage"?500:20,u)))}for(const d of["credits","alloy"]){const u=Number(h[d]);Number.isFinite(u)&&(l[d]=Math.max(0,Math.min(1e5,Math.round(u))))}}}return t}refreshFactionUnits(e=null,t=null){for(const n of this.units.filter(i=>!i.dead&&(!e||i.faction===e)&&(!t||i.type===t))){const i=n.hp/Math.max(1,n.maxHp),r=n.shieldHp/Math.max(1,n.shieldMax);n.stats=this.applyFactionTech(this.applyResearch({...this.shipSpec(n.type,n.faction)},n.team),n.faction),n.maxHp=n.stats.hp,n.hp=Math.max(1,n.maxHp*i),n.shieldMax=(n.stats.shields??n.maxHp*.42)*(n.shieldDoctrine==="ablative"?1.4:1),n.shieldHp=n.shieldMax*r,this.updateShieldVisual(n)}}applyFactionTables(e){const t=this.normalizeFactionTables(e);return JSON.stringify(t)===JSON.stringify(this.factionTables)?!1:(this.factionTables=t,this.refreshFactionUnits(),!0)}updateFactionTable(e,t,n={}){const i=this.factionTableSpec(e,t);if(!i)return!1;for(const r of["hp","shields","speed","range","damage","fireRate"])n[r]!==void 0&&Number.isFinite(+n[r])&&(i.stats[r]=Math.max(r==="speed"||r==="range"||r==="damage"?0:.1,Math.min(r==="hp"||r==="shields"?9999:r==="speed"?300:r==="range"?1e3:r==="damage"?500:20,+n[r])));for(const r of["credits","alloy"])n[r]!==void 0&&Number.isFinite(+n[r])&&(i[r]=Math.max(0,Math.min(1e5,Math.round(+n[r]))));return this.refreshFactionUnits(e,t),this.onLog(`Stat table updated · ${Z.factions[e].label} ${Br(e,t).label}`),!0}factionDamageFactor(e,t){if(!e||!t)return 1;const n=e.faction||this.teamFactions[e.team],i=t.faction||this.teamFactions[t.team],r=Z.factions[n],a=Z.factions[i];return(r==null?void 0:r.strongAgainst)===i?1+(r.counterBonus||.12):(a==null?void 0:a.strongAgainst)===n?1-(a.counterBonus||.12)*.5:1}rebuildUnitModel(e){const t=e.obj.position.clone(),n=e.obj.rotation.clone(),i=e.obj.visible;this.scene.remove(e.obj);const r=e.type==="sensor"?Cl(e.team,e.faction):jr(e.type,e.team,e.faction);r.position.copy(t),r.rotation.copy(n),r.userData.cloaked=!!e.cloaked,r.userData.cloakMesh&&(r.userData.cloakMesh.visible=!!e.cloaked),r.visible=i,this.scene.add(r),e.obj=r,this.updateShieldVisual(e)}setFaction(e,t,n=!0){if(e!==0&&e!==1||!Z.factions[t])return!1;if(this.teamFactions[e]===t)return!0;this.teamFactions[e]=t;for(const i of this.units.filter(r=>r.team===e&&!r.dead)){const r=i.hp/Math.max(1,i.maxHp),a=i.shieldHp/Math.max(1,i.shieldMax);i.faction=t,i.stats=this.applyFactionTech(this.applyResearch({...this.shipSpec(i.type,t)},e),t),i.maxHp=i.stats.hp,i.hp=Math.max(1,i.maxHp*r);const o=i.shieldDoctrine||"standard";i.shieldMax=(i.stats.shields??i.maxHp*.42)*(o==="ablative"?1.4:1),i.shieldHp=i.shieldMax*a,this.rebuildUnitModel(i)}for(const i of this.bases.filter(r=>r.team===e&&!r.dead)){const r=i.obj.position.clone(),a=i.obj.rotation.clone();this.scene.remove(i.obj),i.obj=i.type==="starbase"?ka(e,t):Pl(e,t),i.obj.position.copy(r),i.obj.rotation.copy(a),this.scene.add(i.obj),this.updateShieldVisual(i)}return n&&this.onLog(`Faction selected: ${Z.factions[t].label}`),!0}spawn(e,t,n,i=null){const r=i||this.teamFactions[t]||(t?"romulan":"federation"),a=Z.factions[r]?r:t?"romulan":"federation",o=this.shipSpec(e,a),c=e==="sensor"?Cl(t,a):jr(e,t,a);c.position.copy(n),c.rotation.y=t?Math.PI:0,this.scene.add(c);const l=this.applyFactionTech(this.applyResearch({...o},t),a),h={id:this.next++,type:e,team:t,faction:a,obj:c,hp:l.hp,maxHp:l.hp,order:null,orderQueue:[],target:null,cool:Math.random()*.4,dead:!1,stats:l,cargo:0,cargoCredits:0,cargoAlloy:0,miningTarget:null,returning:!1,weaponMode:l.defaultWeapon||"phaser",mineCooldownUntil:0,shieldDoctrine:t===0?this.shieldDoctrine:"standard",cloaked:!1,cloakEnergy:100,cloakMax:100,cloakCooldownUntil:0,boardingCooldownUntil:0,sensorRange:l.sensorRange||0,shieldMax:(l.shields??l.hp*.42)*(this.shieldDoctrine==="ablative"?1.4:1),shieldHp:(l.shields??l.hp*.42)*(this.shieldDoctrine==="ablative"?1.4:1),shieldHitAt:-99,lastShieldWeapon:null,adaptiveStacks:0};return this.units.push(h),this.updateShieldVisual(h),h}createFogGrid(){const e=Z.worldSize,t=100,n=new mt({color:132625,transparent:!0,opacity:.94,depthWrite:!1});for(let i=-e/2;i<e/2;i+=t)for(let r=-e/2;r<e/2;r+=t){const a=new Le(new fs(t-1,t-1),n);a.rotation.x=-Math.PI/2,a.position.set(i+t/2,-8,r+t/2),a.renderOrder=2,this.scene.add(a),this.fogCells.push({x:i+t/2,z:r+t/2,mesh:a,key:`${i/t+e/(2*t)}:${r/t+e/(2*t)}`})}}canCloak(e){return!!e&&!e.dead&&(["scout","frigate","cruiser"].includes(e.type)||e.faction==="romulan"&&["destroyer","ewar"].includes(e.type))}toggleCloak(e){const t=this.units.filter(i=>e.includes(i.id)&&this.canCloak(i));if(!t.length)return!1;const n=!t.every(i=>i.cloaked);for(const i of t){if(n){if(this.time<i.cloakCooldownUntil||i.cloakEnergy<20)continue;i.cloaked=!0,i.target=null,i.shieldHitAt=this.time,i.obj.userData.cloaked=!0,i.obj.userData.cloakMesh&&(i.obj.userData.cloakMesh.visible=!0)}else i.cloaked=!1,i.cloakCooldownUntil=this.time+8,i.obj.userData.cloaked=!1,i.obj.userData.cloakMesh&&(i.obj.userData.cloakMesh.visible=!1);this.updateShieldVisual(i)}return t.some(i=>i.cloaked===n)}setMission(e){this.mission=$r(e);for(const t of this.mission.objectives.filter(n=>n.type==="escort")){const n=this.units.find(i=>i.id===t.unitId&&i.team===0&&!i.dead);n&&(n.order=new w(t.destination[0],0,t.destination[1]),n.orderQueue=[],n.target=null)}return this.onLog(`Mission loaded: ${this.mission.name}`),this.mission}updateMissionEvents(){for(const e of this.mission.reinforcements)if(!(e.done||this.mission.elapsed<e.at)){e.done=!0;for(let t=0;t<e.count;t++){const n=(t-(e.count-1)/2)*18,i=new w(e.position[0]+n,0,e.position[1]),r=this.spawn(e.type,e.team,i);this.onLog(`Reinforcements arrived: ${r.stats.label||Z.ships[e.type].label} · ${e.team===0?"Blue":"Red"}`)}}}setFog(e){if(this.fog=!!e,!this.fog)for(const t of this.fogCells)t.mesh.visible=!1}sensorSources(e=0){const t=[];for(const n of this.units.filter(i=>!i.dead&&i.team===e&&!i.cloaked)){let i=n.sensorRange||300,r=n.type==="scout"&&Z.ships.scout.cloakSense||0,a=n.type;n.type==="sensor"?(i=620+180*this.research.sensors,r=this.research.sensors?450+170*(this.research.sensors-1):0):n.type==="science"?(i=700,r=800):n.type==="scout"?(i=640,r=Z.ships.scout.cloakSense||400):n.type==="miner"&&(i=210),this.units.some(o=>!o.dead&&o.team!==e&&o.type==="ewar"&&o.obj.position.distanceTo(n.obj.position)<=(o.stats.jamRange||245))&&(i*=.65,r*=.65),t.push({obj:n.obj,range:i,cloakRange:r,kind:a})}for(const n of this.bases.filter(i=>!i.dead&&i.team===e&&i.type==="starbase"))t.push({obj:n.obj,range:420,cloakRange:300,kind:"starbase"});return t}updateSensors(e){if(this.sensorTick-=e,this.sensorTick>0)return;this.sensorTick=.22;for(const i of[0,1]){const r=this.sensorSources(i),a=r.filter(o=>o.cloakRange>0&&(o.kind==="science"||o.kind==="sensor"&&this.research.sensors>0));for(const o of this.units.filter(c=>!c.dead&&c.team!==i&&c.cloaked)){let c=!1;for(const l of a)if(l.obj.position.distanceTo(o.obj.position)<=l.cloakRange){this.contacts.set(i+":"+o.id,this.time+1),c=!0;break}if(!c)for(const l of r.filter(h=>h.kind==="scout"||h.kind==="starbase")){const h=l.obj.position.distanceTo(o.obj.position);if(h>l.cloakRange||l.cloakRange<=0)continue;const d=1-h/l.cloakRange,u=1-Math.exp(-(.02+1.8*Math.pow(d,2.4))*.22);if(Math.random()<u){this.contacts.set(i+":"+o.id,this.time+2.6);break}}}}const t=this.sensorSources(0),n=(i,r)=>{const a=this.terrainSensorScale({x:i,z:r});return t.some(o=>Math.hypot(o.obj.position.x-i,o.obj.position.z-r)<=o.range*a)};for(const i of this.fogCells){const r=n(i.x,i.z);this.fog&&r&&this.discoveredCells.add(i.key),i.mesh.visible=this.fog&&!this.discoveredCells.has(i.key)}for(const i of this.hazards){const r=Math.floor((i.obj.position.x+Z.worldSize/2)/100)+":"+Math.floor((i.obj.position.z+Z.worldSize/2)/100);i.obj.visible=!this.fog||this.discoveredCells.has(r)}for(const i of this.units){if(i.team===0){i.obj.visible=!0;continue}const r=n(i.obj.position.x,i.obj.position.z);i.obj.visible=i.cloaked?(this.contacts.get("0:"+i.id)||0)>this.time:this.fog?r:!0}for(const i of this.bases)i.team!==0&&(i.obj.visible=this.fog?n(i.obj.position.x,i.obj.position.z):!0);for(const i of this.resources){const r=i.obj.position.x,a=i.obj.position.z,o=Math.floor((r+Z.worldSize/2)/100)+":"+Math.floor((a+Z.worldSize/2)/100);i.obj.visible=i.ore>0&&(!this.fog||this.discoveredCells.has(o))}}updateCloak(e){var t,n,i,r;for(const a of this.units){if(a.team===1&&this.hostileAI&&this.canCloak(a)){const o=this.units.filter(h=>!h.dead&&h.team===0&&h.type!=="miner"),c=zr(this,a,o),l=Ul(this,a,c);l==="cloak"&&!a.cloaked&&(a.cloaked=!0,a.order=(c==null?void 0:c.obj.position.clone())||null,a.obj.userData.cloaked=!0,a.obj.userData.cloakMesh&&(a.obj.userData.cloakMesh.visible=!0)),l==="decloak"&&a.cloaked&&(a.cloaked=!1,a.order=null,a.obj.userData.cloaked=!1,a.obj.userData.cloakMesh&&(a.obj.userData.cloakMesh.visible=!1),this.updateShieldVisual(a))}this.canCloak(a)&&(a.cloaked?(a.cloakEnergy=Math.max(0,a.cloakEnergy-7*e*(((n=(t=Z.factions[a.faction])==null?void 0:t.abilities)==null?void 0:n.cloakDrain)||1)*(1-(this.factionTechFactor(a.faction,"cloakEfficiency")-1))),a.cloakEnergy<=0&&(a.cloaked=!1,a.cloakCooldownUntil=this.time+8,a.obj.userData.cloaked=!1,a.obj.userData.cloakMesh&&(a.obj.userData.cloakMesh.visible=!1),this.onLog(`${Z.ships[a.type].label} decloaked: energy exhausted`),this.updateShieldVisual(a))):a.cloakEnergy=Math.min(a.cloakMax,a.cloakEnergy+9*e*(((r=(i=Z.factions[a.faction])==null?void 0:i.abilities)==null?void 0:r.cloakRecovery)||1)*this.factionTechFactor(a.faction,"cloakEfficiency")))}}buildDefense(e,t,n=!1,i=null){const r=Z.defenses.turret;if(!n&&(this.credits<r.credits||this.alloy<r.alloy))return null;n||(this.credits-=r.credits,this.alloy-=r.alloy);const a=Pl(e,this.teamFactions[e]);a.position.copy(t),this.scene.add(a),i&&(this.next=Math.max(this.next,i+1));const o={id:i||this.next++,type:"defense",team:e,obj:a,hp:r.hp,maxHp:r.hp,range:r.range,damage:r.damage,fireRate:r.fireRate,cool:.3,creditsPerSecond:0,dead:!1,target:null,weaponMode:"phaser",shieldDoctrine:"standard",shieldMax:r.shield,shieldHp:r.shield,shieldHitAt:-99,sensorRange:0};return this.bases.push(o),this.updateShieldVisual(o),o}addHazard(e,t,n=!0,i=null,r={}){if(!Z.hazards[e])return null;const a=Dg(e),o=r.radius||Z.hazards[e].radius;a.position.copy(t),a.scale.set(o,1,o),this.scene.add(a);const c={id:i||`hazard-${this.nextHazard++}`,type:e,obj:a,radius:o,team:r.team??null,cooldowns:new Map(r.cooldowns||[])};return this.hazards.push(c),c}deployMinefield(e){const t=this.units.find(r=>e.includes(r.id)&&!r.dead&&r.team===0&&r.type==="ewar");if(!t||this.time<(t.mineCooldownUntil||0)||this.credits<140||this.alloy<80)return!1;this.credits-=140,this.alloy-=80,t.mineCooldownUntil=this.time+24;const n=new w(-Math.sin(t.obj.rotation.y),0,-Math.cos(t.obj.rotation.y)).multiplyScalar(Z.hazards.minefield.radius+34),i=t.obj.position.clone().add(n);return i.x=Gn.clamp(i.x,-1800/2+30,Z.worldSize/2-30),i.z=Gn.clamp(i.z,-1800/2+30,Z.worldSize/2-30),this.addHazard("minefield",i,!0,null,{team:t.team}),this.onLog("Electronic warfare ship deployed a minefield"),!0}inHazard(e,t){return this.hazards.some(n=>(!t||n.type===t)&&Math.hypot(e.x-n.obj.position.x,e.z-n.obj.position.z)<n.radius)}celestialProximity(e){let t=null;for(const n of this.scene.userData.celestialBodies||[]){const i=n.object.getWorldPosition(new w),r=Math.hypot(e.x-i.x,e.z-i.z);r<n.gravityRadius&&(!t||r<t.distance)&&(t={...n,center:i,distance:r})}return t}terrainSensorScale(e){let t=1;this.inHazard(e,"nebula")&&(t*=.46),this.inHazard(e,"asteroidField")&&(t*=.68);const n=this.celestialProximity(e);return n&&(t*=n.name.includes("Moon")?.78:.72),t}terrainCover(e,t){const n=e.obj.position;if(this.inHazard(n,"asteroidField"))return t==="torpedo"?.82:.68;const i=this.celestialProximity(n);if(i)return i.name.includes("Moon")?.82:.76;let r=1/0;for(const a of this.resources){const o=Math.hypot(n.x-a.obj.position.x,n.z-a.obj.position.z);r=Math.min(r,o)}return r<34?t==="torpedo"?.9:.78:1}steerAroundTerrain(e,t,n,i){var l;const r=e.obj.position,a=Math.min(i,Math.max(50,(((l=e.stats)==null?void 0:l.speed)||60)*.8));let o=0;const c=[];for(const h of this.resources)c.push({x:h.obj.position.x,z:h.obj.position.z,r:19*(h.obj.scale.x||1)});for(const h of this.scene.userData.celestialBodies||[]){const d=h.object.getWorldPosition(new w);c.push({x:d.x,z:d.z,r:h.radius+22})}for(let h=0;h<c.length;h++){const d=c[h],u=d.x-r.x,p=d.z-r.z,g=u*n.x+p*n.z;if(g<=0||g>=a+d.r)continue;const _=Math.abs(u*n.z-p*n.x);if(_<d.r+12){const m=u*n.z-p*n.x>=0?-1:1;o+=m*Math.min(.75,(d.r+12-_)/(d.r+12)*.75)}}return o&&n.applyAxisAngle(new w(0,1,0),Gn.clamp(o,-1,1)).normalize(),n}updateHazards(e){for(const t of this.hazards){if(t.obj.rotation.y+=e*(t.type==="ionStorm"?.16:.025),t.type==="nebula"||t.type==="asteroidField")continue;if(t.type==="minefield")for(const[i,r]of(t.obj.userData.mineNodes||[]).entries()){const a=.12+.16*(.5+.5*Math.sin(this.time*1.7+i*2.31));r.traverse(o=>{o.material&&(o.material.opacity=a)}),r.rotation.y+=e*(i%2?-.35:.42)}const n=Z.hazards[t.type].pulse;for(const i of[...this.units.filter(r=>!r.dead),...this.bases.filter(r=>!r.dead)]){if(t.team!==null&&t.team===i.team||Math.hypot(i.obj.position.x-t.obj.position.x,i.obj.position.z-t.obj.position.z)>t.radius)continue;const r=t.cooldowns.get(i.id)||0;this.time<r||(t.cooldowns.set(i.id,this.time+n),t.type==="minefield"&&this.explode(i.obj.position.clone().add(new w(0,2,0)),16756066,.9),this.applyDamage(i,Z.hazards[t.type].damage,t.type==="ionStorm"?"ion":"phaser",null),i.hp<=0&&this.destroy(i))}}}syncHazards(e){const t=new Set(e.map(n=>n.id));for(let n=this.hazards.length-1;n>=0;n--)t.has(this.hazards[n].id)||(this.scene.remove(this.hazards[n].obj),this.hazards.splice(n,1));for(const n of e){let i=this.hazards.find(r=>r.id===n.id);i||(i=this.addHazard(n.type,new w(...n.pos),!0,n.id,{cooldowns:n.cooldowns,team:n.team})),i&&(i.obj.position.fromArray(n.pos),i.radius=n.radius||Z.hazards[i.type].radius,i.team=n.team??null,i.obj.scale.set(i.radius,1,i.radius),i.cooldowns=new Map(n.cooldowns||[]))}}createStrategicMap(){for(let e=0;e<18;e++){const t=e*2.399,n=180+e*137%630,i=Math.cos(t)*n,r=Math.sin(t)*n,a=Ll(e+1,.72+e%5*.13);a.position.set(i,-2,r),a.userData.resourceIndex=e,this.scene.add(a),this.resources.push({obj:a,ore:120,capacity:120,alloyRemaining:120,creditsRemaining:0,id:e,kind:"asteroid"})}for(const[e,t]of[[0,-430],[1,430]])this.buildBase(e,new w(t,0,0),!0);this.addHazard("nebula",new w(-70,0,285)),this.addHazard("asteroidField",new w(-330,0,-260)),this.addHazard("ionStorm",new w(130,0,-295)),this.addHazard("minefield",new w(55,0,65)),this.createFogGrid()}buildBase(e,t,n=!1,i=null){if(!n){if(this.credits<650||this.alloy<420)return null;this.credits-=650,this.alloy-=420}const r=ka(e,this.teamFactions[e]);r.position.copy(t),this.scene.add(r),i&&(this.next=Math.max(this.next,i+1));const a={id:i||this.next++,type:"starbase",team:e,obj:r,hp:6500,maxHp:6500,range:620,damage:88,fireRate:1.15,cool:Math.random(),creditsPerSecond:1.25,dead:!1,target:null,weaponMode:"phaser",shieldDoctrine:"standard",shieldMax:1800,shieldHp:1800,shieldHitAt:-99,lastShieldWeapon:null,adaptiveStacks:0,sensorRange:420};return this.bases.push(a),this.updateShieldVisual(a),a}canResearchWeapon(e,t=null){return e==="phaser"||e==="torpedo"&&(this.research.weapons>=1||t==="destroyer")||e==="ion"&&this.research.weapons>=2}setUnitShieldDoctrine(e,t){const n={standard:0,reflective:1,adaptive:2,ablative:3};if(n[t]===void 0||this.research.shields<n[t])return!1;const i=this.units.filter(r=>e.includes(r.id)&&r.team===0&&!r.dead);for(const r of i){const a=r.shieldMax?r.shieldHp/r.shieldMax:1;r.shieldDoctrine=t,r.shieldMax=(r.stats.shields??r.maxHp*.42)*(t==="ablative"?1.4:1),r.shieldHp=r.shieldMax*a,r.adaptiveStacks=0,this.updateShieldVisual(r)}return i.length>0}selectShieldDoctrine(e){const t={standard:0,reflective:1,adaptive:2,ablative:3};if(t[e]===void 0||this.research.shields<t[e])return!1;this.shieldDoctrine=e;for(const n of this.units.filter(i=>i.team===0&&!i.dead)){const i=n.shieldMax?n.shieldHp/n.shieldMax:1;n.shieldDoctrine=e,n.shieldMax=(n.stats.shields??n.maxHp*.42)*(e==="ablative"?1.4:1),n.shieldHp=n.shieldMax*i,n.adaptiveStacks=0,this.updateShieldVisual(n)}return this.onLog(`Fleet shield doctrine set to ${Z.shieldDoctrines[e].label}`),!0}updateShieldVisual(e){var a,o;const t=(o=(a=e.obj)==null?void 0:a.userData)==null?void 0:o.shieldMesh;if(!t)return;const n=e.shieldDoctrine||"standard",i={standard:5824511,reflective:14916863,adaptive:7405480,ablative:16761711};t.material.color.setHex(i[n]||i.standard),t.material.emissive.setHex(i[n]||i.standard),t.visible=e.shieldHp>0&&!e.cloaked;const r=Math.max(0,Math.min(1,((e.shieldPulseUntil||0)-this.time)/.42));t.material.opacity=t.visible?.07+.17*(e.shieldHp/Math.max(1,e.shieldMax))+.12*r:0,t.material.emissiveIntensity=.5+1.8*r,t.scale.setScalar(1+.065*r)}applyDamage(e,t,n="phaser",i=null){if(i&&(t*=this.terrainCover(e,n)),this.time<(e.ionizedUntil||0)&&n!=="ion"&&(t*=1.12),n==="ion"){const g=t*Z.weapons.ion.shieldMultiplier;(e.shieldHp||0)>0?(e.shieldHp=Math.max(0,e.shieldHp-g),e.hp-=t*.16):e.hp-=t*.72,e.ionizedUntil=this.time+Z.weapons.ion.ionDuration,e.shieldHitAt=this.time,e.shieldPulseUntil=this.time+.42,this.updateShieldVisual(e);return}const r=e.shieldDoctrine||"standard",a=Math.max(0,e.shieldHp||0);let o=1,c=0;a>0&&(r==="reflective"?n==="phaser"?(o=.72,c=Math.min(t,a)*.2):o=1.35:r==="adaptive"?n==="torpedo"?(e.adaptiveStacks=0,e.lastShieldWeapon="torpedo",o=1.25):(e.lastShieldWeapon==="phaser"?e.adaptiveStacks=Math.min(3,(e.adaptiveStacks||0)+1):e.adaptiveStacks=0,e.lastShieldWeapon="phaser",o=1-.15*(e.adaptiveStacks||0)):r==="ablative"&&(o=n==="torpedo"?.62:1.2));const l=Math.min(a,t),h=l*o,d=Math.min(a,h),u=Math.max(0,h-a),p=Math.max(0,t-a);e.shieldHp=Math.max(0,a-d),e.hp-=p+u,e.shieldHitAt=this.time,e.shieldPulseUntil=this.time+.42,this.updateShieldVisual(e),c&&i&&!i.dead&&(i.hp-=c,i.shieldHitAt=this.time,i.hp<=0?this.destroy(i):this.updateShieldVisual(i))}destroy(e){if(e.dead)return;const t=e.obj.position.clone(),n=e.team?16738381:6021119;if(e.hp=0,e.dead=!0,this.scene.remove(e.obj),this.fighterWings.has(e.id)){for(const i of this.fighterWings.get(e.id))this.scene.remove(i.obj);this.fighterWings.delete(e.id)}e.type!=="fighter"&&this.createWreck(e),this.explode(t,n,e.type==="starbase"?5.2:e.type==="fighter"?.7:2.1,.9),e.type==="starbase"?this.onLog("Starbase destroyed"):this.onLog("Vessel destroyed: "+e.type)}researchUpgrade(e){const t=this.research[e];if(t===void 0||t>=3)return!1;const n=250+t*200,i=160+t*130;if(this.credits<n||this.alloy<i)return!1;this.credits-=n,this.alloy-=i,this.research[e]++;for(const r of this.units.filter(a=>a.team===0&&!a.dead)){const a=r.maxHp,o=r.shieldMax;if(r.stats=this.applyFactionTech(this.applyResearch({...this.shipSpec(r.type,r.faction)},r.team),r.faction),r.maxHp=r.stats.hp,e==="shields"){const c=r.maxHp-a;r.hp+=c,r.shieldMax=(r.stats.shields??r.maxHp*.42)*(r.shieldDoctrine==="ablative"?1.4:1),r.shieldHp+=r.shieldMax-o,this.updateShieldVisual(r)}}return this.onLog(`${e[0].toUpperCase()+e.slice(1)} research upgraded to level ${this.research[e]}`),!0}buy(e){const t=this.factionTableSpec(this.teamFactions[0],e),n=Br(this.teamFactions[0],e),i=t&&{...this.shipSpec(e,this.teamFactions[0]),credits:t.credits,alloy:t.alloy,label:n==null?void 0:n.label};if(!i||!t.buildable||this.credits<i.credits||this.alloy<i.alloy)return null;this.credits-=i.credits,this.alloy-=i.alloy;const r=this.bases.find(c=>c.team===0&&!c.dead&&c.type==="starbase")||this.units.find(c=>c.team===0&&c.type==="carrier"),a=r?r.obj.position.clone():new w(-100,0,0);a.x+=(Math.random()-.5)*55,a.z+=(Math.random()-.5)*55;const o=this.spawn(e,0,a);return this.onLog("Commissioned "+i.label),o}getUnit(e){return this.units.find(t=>t.id===e&&!t.dead)}getTarget(e){return this.getUnit(e)||this.bases.find(t=>t.id===e&&!t.dead)}setFormation(e){return["wedge","line","column","diamond"].includes(e)?(this.formation=e,!0):!1}setStance(e){return["escort","hold","focus"].includes(e)?(this.stance=e,this.focusTarget=null,!0):!1}formationTargets(e,t){const n=e.reduce((h,d)=>h.add(d.obj.position),new w).multiplyScalar(1/e.length),i=t.clone().sub(n);i.y=0;const r=i.lengthSq()>.01?Math.atan2(i.x,i.z):0,a=32,o=e.map((h,d)=>{if(this.formation==="line")return new w((d-(e.length-1)/2)*a,0,0);if(this.formation==="column")return new w(0,0,-d*a);if(this.formation==="diamond"){if(d===0)return new w(0,0,0);const g=Math.ceil(d/4),_=(d-1)%4,m=g*a;return[new w(-m,0,0),new w(m,0,0),new w(0,0,-m),new w(0,0,m)][_]}if(d===0)return new w(0,0,0);const u=Math.ceil(d/2),p=(d%2?1:-1)*u*a*.8;return new w(p,0,-u*a)}),c=Math.cos(r),l=Math.sin(r);return o.map(h=>new w(t.x+h.x*c+h.z*l,0,t.z-h.x*l+h.z*c))}setMove(e,t){const n=this.units.filter(r=>e.includes(r.id)&&r.team===0&&!r.dead);if(!n.length)return;const i=this.formationTargets(n,t);n.forEach((r,a)=>{r.target=null,r.miningTarget=null,r.returning=!1,r.order=i[a],r.orderQueue=[]})}queueMove(e,t){const n=this.units.filter(r=>e.includes(r.id)&&r.team===0&&!r.dead);if(!n.length)return;const i=this.formationTargets(n,t);n.forEach((r,a)=>{r.target=null,r.miningTarget=null,r.returning=!1,r.order?r.orderQueue.push(i[a]):r.order=i[a]})}setAttack(e,t){for(const n of this.units.filter(i=>e.includes(i.id)&&i.team===0))n.miningTarget=null,n.returning=!1,n.order=null,n.orderQueue=[],n.target=t}orderMine(e,t){const n=this.resources[t];if(!n||n.ore<=0)return!1;let i=0;for(const r of this.units.filter(a=>e.includes(a.id)&&a.team===0&&a.type==="miner"))r.target=null,r.order=null,r.miningTarget=t,r.returning=!1,i++;return i>0}addTradeRoute(e,t,n=!1){const i=this.bases.find(h=>h.id===e&&!h.dead),r=this.bases.find(h=>h.id===t&&!h.dead);if(!i||!r||i.type!=="starbase"||r.type!=="starbase"||i===r||i.team!==0||r.team!==0||this.tradeRoutes.some(h=>h.from===e&&h.to===t))return!1;if(!n){if(this.credits<180||this.alloy<90)return!1;this.credits-=180,this.alloy-=90}const a=[i.obj.position.clone().add(new w(0,1,0)),r.obj.position.clone().add(new w(0,1,0))],o=new xt().setFromPoints(a),c=new dc(o,new md({color:5363420,dashSize:18,gapSize:10,transparent:!0,opacity:.55}));c.computeLineDistances(),this.scene.add(c);const l=new Le(new Dn(4,0),new mt({color:8781808}));return this.scene.add(l),this.tradeRoutes.push({from:e,to:t,line:c,pod:l,progress:0,seconds:0}),this.onLog("Trade route established between starbases"),!0}removeTradeRoute(e){const t=this.tradeRoutes[e];return t?(this.scene.remove(t.line,t.pod),t.line.geometry.dispose(),t.line.material.dispose(),t.pod.geometry.dispose(),t.pod.material.dispose(),this.tradeRoutes.splice(e,1),!0):!1}createWreck(e){const t=e.obj.position.clone(),n=new vt,i=new en({color:7293757,metalness:.7,roughness:.55}),r=new mt({color:16754015});for(let c=0;c<3;c++){const l=new Le(new Qe(6+c*2,3,4),i);l.position.set((c-1)*5,c%2*2,(c-1)*3),l.rotation.set(c*.4,c*.7,.3),n.add(l)}const a=new Le(new Dn(3,0),r);a.position.y=7,n.add(a),n.position.copy(t),n.userData.resourceIndex=this.resources.length,this.scene.add(n);const o=e.type==="starbase"?{ore:60,alloy:150,credits:220}:{ore:18,alloy:45,credits:75};this.resources.push({obj:n,id:this.resources.length,kind:"wreck",ore:o.ore,capacity:o.ore,alloyRemaining:o.alloy,creditsRemaining:o.credits})}setPaused(e){var n,i,r,a;const t=!!e;if(t!==this.paused&&(this.paused=t,!!t)){for(const o of this.shots)this.scene.remove(o.mesh),(i=(n=o.mesh).traverse)==null||i.call(n,c=>{var l;(l=c.geometry)==null||l.dispose(),c.material&&(Array.isArray(c.material)?c.material.forEach(h=>h.dispose()):c.material.dispose())});this.shots=[];for(const o of this.fx)this.scene.remove(o.mesh),(a=(r=o.mesh).traverse)==null||a.call(r,c=>{var l;(l=c.geometry)==null||l.dispose(),c.material&&(Array.isArray(c.material)?c.material.forEach(h=>h.dispose()):c.material.dispose())});this.fx.length=0}}update(e){var t,n,i,r,a,o,c;if(!(this.paused||this.mission.result)){this.time+=e,this.updateCloak(e),this.updateSensors(e),this.updateHazards(e);for(const l of[...this.units.filter(h=>!h.dead),...this.bases.filter(h=>!h.dead)]){const h=l.shieldDoctrine||"standard",d=h==="ablative"?6:4,u=h==="ablative"?.025:.045;l.shieldHp<l.shieldMax&&this.time-(l.shieldHitAt??-99)>d&&this.time>(l.ionizedUntil||0)?(l.shieldHp=Math.min(l.shieldMax,l.shieldHp+l.shieldMax*u*e*(((n=(t=Z.factions[l.faction||this.teamFactions[l.team]])==null?void 0:t.abilities)==null?void 0:n.shieldRegen)||1)*this.factionTechFactor(l.faction||this.teamFactions[l.team],"shieldRegen")),this.updateShieldVisual(l)):(l.shieldPulseUntil||0)>this.time&&this.updateShieldVisual(l)}for(const l of this.bases)if(!l.dead){l.type==="starbase"&&l.team===0&&(this.credits+=l.creditsPerSecond*e),l.cool-=e*(this.time>(l.ionizedUntil||0)?1:.5);let h=this.getTarget(l.target);(!h||h.team===l.team)&&(h=this.units.filter(u=>!u.dead&&u.team!==l.team&&u.type!=="miner"&&(!u.cloaked||(this.contacts.get(l.team+":"+u.id)||0)>this.time)).sort((u,p)=>u.obj.position.distanceTo(l.obj.position)-p.obj.position.distanceTo(l.obj.position))[0]||null,l.target=(h==null?void 0:h.id)||null),h&&l.obj.position.distanceTo(h.obj.position)<=l.range&&l.cool<=0&&(this.fireBase(l,h),l.cool=l.fireRate)}for(const l of this.tradeRoutes){const h=this.bases.find(u=>u.id===l.from&&!u.dead),d=this.bases.find(u=>u.id===l.to&&!u.dead);!h||!d||(l.progress=(l.progress+e/22)%1,l.pod.position.copy(h.obj.position).lerp(d.obj.position,l.progress),l.pod.position.y=9+Math.sin(this.time*2)*2,l.seconds+=e,l.seconds>=44&&(l.seconds-=44,this.credits+=90,this.alloy+=18,this.onLog("Trade convoy arrived: +90 credits, +18 alloy")))}for(const l of this.units){if(l.dead)continue;if(l.cool-=e*(this.time>(l.ionizedUntil||0)?1:.48),l.type==="miner"){this.updateMiner(l,e);continue}if(l.type==="sensor")continue;if(l.type==="repair"){this.updateRepairShip(l,e);continue}if(l.type==="heavycarrier"&&this.updateFighterWing(l,e),l.type==="science"){l.order&&(l.obj.position.distanceTo(l.order)<5?l.order=((i=l.orderQueue)==null?void 0:i.shift())||null:this.moveToward(l,l.order,e));continue}if(l.cloaked)if(l.team===1&&this.hostileAI){const d=this.units.filter(p=>!p.dead&&p.team===0&&p.type!=="miner"),u=zr(this,l,d);if(u&&Ul(this,l,u)==="decloak")l.cloaked=!1,l.order=null,l.obj.userData.cloaked=!1,l.obj.userData.cloakMesh&&(l.obj.userData.cloakMesh.visible=!1),this.updateShieldVisual(l);else{u?this.moveToward(l,u.obj.position,e):l.order&&this.moveToward(l,l.order,e);continue}}else{l.order&&(l.obj.position.distanceTo(l.order)<5?l.order=((r=l.orderQueue)==null?void 0:r.shift())||null:this.moveToward(l,l.order,e));continue}let h=this.getTarget(l.target);if(h&&(h.team===l.team||h.cloaked&&(this.contacts.get("1:"+h.id)||0)<=this.time)&&(h=null),!h&&l.team===0&&l.type!=="miner"&&this.stance==="focus"){let d=this.getTarget(this.focusTarget);(!d||d.team===0)&&(d=[...this.units.filter(p=>!p.dead&&p.team===1&&(!p.cloaked||(this.contacts.get("0:"+p.id)||0)>this.time)),...this.bases.filter(p=>!p.dead&&p.team===1)].sort((p,g)=>p.obj.position.distanceTo(l.obj.position)-g.obj.position.distanceTo(l.obj.position))[0]||null,this.focusTarget=(d==null?void 0:d.id)||null),d&&(h=d)}if(!h&&l.team===0&&l.type!=="miner"&&this.stance==="escort"&&(h=this.units.filter(u=>!u.dead&&u.team===1&&u.target&&this.units.some(p=>!p.dead&&p.team===0&&p.id===u.target)).sort((u,p)=>u.obj.position.distanceTo(l.obj.position)-p.obj.position.distanceTo(l.obj.position))[0]||null),h&&l.team===0&&this.stance==="hold"&&l.obj.position.distanceTo(h.obj.position)>l.stats.range*Z.weapons[l.weaponMode||"phaser"].range&&(h=null),!h&&l.team===1&&this.hostileAI){const d=[...this.units.filter(u=>!u.dead&&u.team===0&&u.type!=="miner"&&(!u.cloaked||(this.contacts.get("1:"+u.id)||0)>this.time)),...this.bases.filter(u=>!u.dead&&u.team===0)];h=zr(this,l,d),h&&(l.target=h.id)}if(h){if(l.type==="boarding"&&this.tryBoard(l,h)){l.target=null;continue}const d=l.obj.position.distanceTo(h.obj.position),u=l.stats.range*Z.weapons[l.weaponMode||"phaser"].range;d>u*.78?!(l.team===0&&this.stance==="hold")&&!(l.team===0&&this.stance==="escort"&&!l.target)&&this.moveToward(l,h.obj.position,e):l.cool<=0&&(this.fire(l,h),l.cool=l.stats.fireRate*Z.weapons[l.weaponMode||"phaser"].cooldown*(l.hp/l.maxHp<.35&&((o=(a=Z.factions[l.faction])==null?void 0:a.abilities)==null?void 0:o.lowHullCooldown)||1))}else l.order&&(l.obj.position.distanceTo(l.order)<5?l.order=((c=l.orderQueue)==null?void 0:c.shift())||null:this.moveToward(l,l.order,e))}for(const l of this.shots){l.life-=e;const h=l.to.clone().sub(l.mesh.position),d=h.length(),u=l.speed*e;d<=u||d<3?(l.target.dead||(this.applyDamage(l.target,l.damage,l.weaponType,l.attacker),l.target.hp<=0&&this.destroy(l.target)),l.life=0,this.explode(l.mesh.position,l.color)):(l.mesh.position.add(h.normalize().multiplyScalar(u)),l.mesh.lookAt(l.to))}this.shots=this.shots.filter(l=>l.life<=0?(this.scene.remove(l.mesh),!1):!0),Wg(this.mission,{units:this.units,bases:this.bases,credits:this.credits,dt:e}),this.mission.result||this.updateMissionEvents(),this.mission.result&&this.onLog(this.mission.result==="victory"?"MISSION VICTORY · "+this.mission.name:"MISSION DEFEAT · "+this.mission.name)}}updateRepairShip(e,t){var a,o,c,l,h;const n=e.stats.repairRange||155,r=this.units.filter(d=>!d.dead&&d.team===e.team&&d!==e&&d.type!=="fighter"&&(d.hp<d.maxHp||d.shieldHp<d.shieldMax)).sort((d,u)=>d.obj.position.distanceTo(e.obj.position)-u.obj.position.distanceTo(e.obj.position))[0];r&&e.obj.position.distanceTo(r.obj.position)<=n?(r.hp=Math.min(r.maxHp,r.hp+(e.stats.repairRate||20)*(((o=(a=Z.factions[e.faction])==null?void 0:a.abilities)==null?void 0:o.repairOutput)||1)*this.factionTechFactor(e.faction,"repairOutput")*t),r.shieldHp=Math.min(r.shieldMax,r.shieldHp+(e.stats.shieldRepairRate||28)*(((l=(c=Z.factions[e.faction])==null?void 0:c.abilities)==null?void 0:l.repairOutput)||1)*this.factionTechFactor(e.faction,"repairOutput")*t),this.updateShieldVisual(r),e.obj.rotation.y=Math.atan2(r.obj.position.x-e.obj.position.x,r.obj.position.z-e.obj.position.z)):e.order&&(e.obj.position.distanceTo(e.order)<5?e.order=((h=e.orderQueue)==null?void 0:h.shift())||null:this.moveToward(e,e.order,t))}isJammed(e){return this.units.some(t=>!t.dead&&t.team!==e.team&&t.type==="ewar"&&t.obj.position.distanceTo(e.obj.position)<=(t.stats.jamRange||245))}jamFactor(e){const t=this.units.filter(r=>!r.dead&&r.team!==e.team&&r.type==="ewar"&&r.obj.position.distanceTo(e.obj.position)<=(r.stats.jamRange||245)).sort((r,a)=>r.obj.position.distanceTo(e.obj.position)-a.obj.position.distanceTo(e.obj.position))[0],n=(t==null?void 0:t.stats.jamFactor)||.68;return this.units.some(r=>!r.dead&&r.team===e.team&&r.type==="science"&&r.obj.position.distanceTo(e.obj.position)<=(r.stats.jamResistanceRange||220))?1-(1-n)*.5:n}tryBoard(e,t){var n,i,r;return e.type!=="boarding"||t.type==="starbase"||t.type==="fighter"||t.dead||this.time<(e.boardingCooldownUntil||0)||e.obj.position.distanceTo(t.obj.position)>(e.stats.boardingRange||82)||t.hp/t.maxHp>(e.stats.boardingThreshold||.28)||(t.shieldHp||0)>0?!1:(e.boardingCooldownUntil=this.time+(e.stats.boardingCooldown||7),Math.random()<Math.min(.9,(e.stats.boardingChance||.28)+(((i=(n=Z.factions[e.faction])==null?void 0:n.abilities)==null?void 0:i.boardingBonus)||0)+(this.factionTechFactor(e.faction,"boardingBonus")-1))?(t.team=e.team,t.faction=this.teamFactions[e.team],t.stats=this.applyResearch({...this.shipSpec(t.type,t.faction)},e.team),t.maxHp=t.stats.hp,t.hp=Math.max(1,t.maxHp*.35),t.shieldMax=t.maxHp*.42*(((r=Z.factions[t.faction])==null?void 0:r.modifiers.shields)||1)*(t.shieldDoctrine==="ablative"?1.4:1),t.shieldHp=0,this.rebuildUnitModel(t),t.target=null,t.order=null,t.orderQueue=[],t.cloaked=!1,t.obj.userData.team=e.team,t.obj.userData.cloaked=!1,t.obj.userData.cloakMesh&&(t.obj.userData.cloakMesh.visible=!1),this.updateShieldVisual(t),this.onLog(`${Z.ships[e.type].label} captured ${Z.ships[t.type].label}`),!0):(this.onLog("Boarding raid repelled"),!1))}updateFighterWing(e,t){let n=this.fighterWings.get(e.id);n||(n=[-1,1].map((r,a)=>{const o=jr("fighter",e.team);return this.scene.add(o),{obj:o,side:r,target:null,cool:a*.45,phase:a*Math.PI}}),this.fighterWings.set(e.id,n));const i=this.units.filter(r=>!r.dead&&r.team!==e.team&&r.type!=="fighter"&&(!r.cloaked||(this.contacts.get(e.team+":"+r.id)||0)>this.time));for(const r of n){r.cool-=t;let a=r.target&&!r.target.dead&&r.target.team!==e.team?r.target:null;(!a||e.obj.position.distanceTo(a.obj.position)>(e.stats.fighterRange||350))&&(a=i.sort((d,u)=>d.obj.position.distanceTo(e.obj.position)-u.obj.position.distanceTo(e.obj.position))[0]||null),r.target=a;const o=new w(Math.cos(this.time*1.7+r.phase)*24,5,Math.sin(this.time*1.7+r.phase)*24).add(e.obj.position),c=a?a.obj.position:o,l=c.clone().sub(r.obj.position),h=l.length();h>1&&(r.obj.position.addScaledVector(l.normalize(),Math.min(h,(a?145:70)*t)),r.obj.lookAt(c)),a&&h<=(e.stats.fighterRange||350)&&r.cool<=0&&(this.applyDamage(a,(e.stats.fighterDamage||9)*this.factionDamageFactor(e,a),"phaser",e),a.hp<=0&&this.destroy(a),r.cool=e.stats.fighterFireRate||1.1)}}updateMiner(e,t){if(!e.returning&&e.miningTarget===null)return;const n=this.bases.find(o=>o.team===e.team&&!o.dead);if(!n)return;if(e.returning||e.cargo>=e.stats.cargo){e.returning=!0,e.miningTarget=null,e.obj.position.distanceTo(n.obj.position)<52?(e.team===0&&(this.alloy+=e.cargoAlloy,this.credits+=e.cargoCredits),this.onLog(`Miner delivered: ${Math.floor(e.cargoAlloy)} alloy · ${Math.floor(e.cargoCredits)} credits`),e.cargo=0,e.cargoCredits=0,e.cargoAlloy=0,e.returning=!1):this.moveToward(e,n.obj.position,t);return}const i=this.resources[e.miningTarget];if(!i||i.ore<=0){e.returning=!0;return}if(e.obj.position.distanceTo(i.obj.position)>28){this.moveToward(e,i.obj.position,t);return}const r=Math.min(i.ore,e.stats.miningRate*t,e.stats.cargo-e.cargo),a=r/Math.max(i.ore,1e-4);e.cargo+=r,e.cargoCredits+=i.creditsRemaining*a,e.cargoAlloy+=i.alloyRemaining*a,i.ore-=r,i.creditsRemaining*=1-a,i.alloyRemaining*=1-a,i.ore<=0&&(i.obj.visible=!1),(e.cargo>=e.stats.cargo||i.ore<=0)&&(e.returning=!0)}moveToward(e,t,n){const i=t.clone().sub(e.obj.position);i.y=0;const r=i.length();if(r<.01)return;i.normalize(),this.steerAroundTerrain(e,t,i,r);const a=this.celestialProximity(e.obj.position),o=(this.inHazard(e.obj.position,"nebula")?.72:1)*(this.inHazard(e.obj.position,"asteroidField")?.88:1)*(a?a.name.includes("Moon")?.82:.7:1);e.obj.position.addScaledVector(i,Math.min(r,(e.stats||Z.ships[e.type]).speed*n*(e.cloaked?.82:1)*o));const c=Math.atan2(i.x,i.z);let l=Math.atan2(Math.sin(c-e.obj.rotation.y),Math.cos(c-e.obj.rotation.y));e.obj.rotation.y+=l*Math.min(1,n*2.4)}emitBattle(e,t){const n=`${e.id}:${t.id}`,i=this.lastBattle.get(n)??-1/0;this.time-i>15&&(this.lastBattle.set(n,this.time),this.onBattle({attacker:e,target:t,at:this.time}))}fire(e,t){const n=e.stats||Z.ships[e.type],i=e.obj.userData.weapons;if(!(i!=null&&i.length))return;const r=e.weaponMode||"phaser",a=Z.weapons[r],o=i[Math.floor(Math.random()*i.length)],c=o.muzzle.getWorldPosition(new w),l=t.obj.position.clone(),h=a.color,d=Nl(h,r);d.scale.setScalar(r==="torpedo"?2.5:1),d.position.copy(c),this.scene.add(d),this.shots.push({mesh:d,to:l,target:t,attacker:e,weaponType:r,damage:n.damage*a.damage*this.factionDamageFactor(e,t)*this.factionTechFactor(e.faction,"damage")*(this.isJammed(t)?this.jamFactor(t):1),speed:a.speed,life:3.2,color:h}),this.emitBattle(e,t),this.explode(c,h,r==="torpedo"?.32:.15)}fireBase(e,t){const n=e.team?16735826:5892863,i=e.obj.position.clone().add(new w(0,10,0)),r=t.obj.position.clone(),a=Nl(n,"phaser");a.scale.setScalar(2.8),a.position.copy(i),this.scene.add(a),this.shots.push({mesh:a,to:r,target:t,attacker:e,weaponType:"phaser",damage:e.damage*.74*this.factionDamageFactor(e,t)*this.factionTechFactor(e.faction||this.teamFactions[e.team],"damage"),speed:760,life:3,color:n}),this.emitBattle(e,t),this.explode(i,n,.65)}explode(e,t,n=1,i=.2){const r=new vt,a=new Le(new lt(1,16,12),new mt({color:t,transparent:!0,opacity:.68,depthWrite:!1}));a.scale.set(.72,.72,.72),r.add(a);const o=new Le(new Yt(.72,.055,8,32),new mt({color:16770733,transparent:!0,opacity:.86,depthWrite:!1}));o.rotation.x=Math.PI/2,r.add(o);const c=[],l=[];for(let u=0;u<18;u++){const p=new w(Math.random()*2-1,Math.random()*2-1,Math.random()*2-1).normalize();c.push(p.x*.7,p.y*.7,p.z*.7),l.push(p)}const h=new xt;h.setAttribute("position",new Xe(c,3));const d=new uc(h,new io({color:16765322,size:.12,transparent:!0,opacity:.95,depthWrite:!1,sizeAttenuation:!0}));r.add(d),r.position.copy(e),this.scene.add(r),r.userData.ring=o,r.userData.sparks=d,r.userData.directions=l,this.fx.push({mesh:r,life:i,max:i,size:n})}exportSector(){return{format:"armada-sector-v4",teamFactions:{...this.teamFactions},factionTables:this.factionTables,factionTech:this.factionTech,units:this.units.filter(e=>!e.dead).map(e=>({id:e.id,type:e.type,team:e.team,faction:e.faction,name:e.name,pos:e.obj.position.toArray(),rot:e.obj.rotation.y,hp:e.hp,maxHp:e.maxHp,name:e.name,stats:e.stats,weaponMode:e.weaponMode,shieldDoctrine:e.shieldDoctrine,shieldHp:e.shieldHp,shieldMax:e.shieldMax,cloaked:e.cloaked,cloakEnergy:e.cloakEnergy,mineCooldownUntil:e.mineCooldownUntil||0})),bases:this.bases.filter(e=>!e.dead).map(e=>({id:e.id,type:e.type,team:e.team,pos:e.obj.position.toArray(),hp:e.hp,shieldHp:e.shieldHp,shieldMax:e.shieldMax})),mission:{...this.mission,result:null,elapsed:0,objectives:this.mission.objectives.map(e=>({...e,complete:!1})),reinforcements:this.mission.reinforcements.map(e=>({...e,done:!1}))},credits:this.credits,alloy:this.alloy,research:this.research,shieldDoctrine:this.shieldDoctrine,fog:this.fog,hazards:this.hazards.map(e=>({id:e.id,type:e.type,pos:e.obj.position.toArray(),radius:e.radius,team:e.team}))}}loadSector(e){var t;if(!e||!Array.isArray(e.units)||e.units.length>500||!Array.isArray(e.bases||[]))throw Error("Invalid sector file");for(const n of this.fighterWings.values())for(const i of n)this.scene.remove(i.obj);this.fighterWings.clear();for(let n=this.tradeRoutes.length-1;n>=0;n--)this.removeTradeRoute(n);for(const n of this.units)this.scene.remove(n.obj);for(const n of this.bases)this.scene.remove(n.obj);this.units=[],this.bases=[],this.selected.clear(),this.next=1,this.time=0,this.sensorTick=0,this.applyFactionTables(e.factionTables||this.defaultFactionTables()),e.factionTech&&this.applyFactionTechState(e.factionTech);for(const n of[0,1])Z.factions[(t=e.teamFactions)==null?void 0:t[n]]&&(this.teamFactions[n]=e.teamFactions[n]);for(const n of e.units){if(!Z.ships[n.type]||!Array.isArray(n.pos)||n.pos.length!==3)continue;const i=this.spawn(n.type,n.team?1:0,new w(...n.pos),n.faction||this.teamFactions[n.team?1:0]);n.id&&(i.id=n.id,this.next=Math.max(this.next,n.id+1)),i.obj.rotation.y=n.rot||0,i.hp=n.hp??i.maxHp,i.maxHp=n.maxHp||i.maxHp,i.name=n.name,i.stats=n.stats||{...Z.ships[n.type]},i.weaponMode=n.weaponMode||i.weaponMode,i.shieldDoctrine=n.shieldDoctrine||i.shieldDoctrine,i.shieldHp=n.shieldHp??i.shieldHp,i.shieldMax=n.shieldMax??i.shieldMax,i.cloaked=!!n.cloaked,i.cloakEnergy=n.cloakEnergy??i.cloakEnergy,i.obj.userData.cloaked=i.cloaked,i.obj.userData.cloakMesh&&(i.obj.userData.cloakMesh.visible=i.cloaked),this.updateShieldVisual(i)}for(const n of e.bases||[]){if(!Array.isArray(n.pos)||n.pos.length!==3)continue;const i=n.type==="defense"?this.buildDefense(n.team?1:0,new w(...n.pos),!0,n.id||null):this.buildBase(n.team?1:0,new w(...n.pos),!0,n.id||null);i&&(i.hp=n.hp??i.hp,i.shieldHp=n.shieldHp??i.shieldHp,i.shieldMax=n.shieldMax??i.shieldMax,this.updateShieldVisual(i))}return e.credits!==void 0&&(this.credits=e.credits),e.alloy!==void 0&&(this.alloy=e.alloy),e.research&&(this.research={...this.research,...e.research}),e.shieldDoctrine&&this.selectShieldDoctrine(e.shieldDoctrine),e.fog!==void 0&&this.setFog(e.fog),Array.isArray(e.hazards)&&this.syncHazards(e.hazards),e.mission&&this.setMission(e.mission),!0}syncResourceSnapshot(e){for(let t=0;t<e.length;t++){const n=e[t];let i=this.resources[t];if(!i){const r=new vt;if(n.kind==="wreck"){const a=new en({color:7293757,metalness:.7,roughness:.55});for(let c=0;c<3;c++){const l=new Le(new Qe(6+c*2,3,4),a);l.position.set((c-1)*5,c%2*2,(c-1)*3),l.rotation.set(c*.4,c*.7,.3),r.add(l)}const o=new Le(new Dn(3,0),new mt({color:16754015}));o.position.y=7,r.add(o)}else{const a=Ll(t+41,.9);r.add(a)}r.userData.resourceIndex=t,this.scene.add(r),i={obj:r,id:n.id??t,kind:n.kind||"wreck",ore:0,capacity:n.ore||0,alloyRemaining:0,creditsRemaining:0},this.resources.push(i)}n.pos&&i.obj.position.fromArray(n.pos),i.id=n.id??i.id,i.kind=n.kind||i.kind,i.ore=n.ore,i.creditsRemaining=n.creditsRemaining||0,i.alloyRemaining=n.alloyRemaining||0,i.obj.visible=i.ore>0}for(;this.resources.length>e.length;){const t=this.resources.pop();this.scene.remove(t.obj)}}snapshot(){return{paused:this.paused,teamFactions:{...this.teamFactions},factionTables:this.factionTables,factionTech:this.factionTech,time:this.time,fog:this.fog,discoveredCells:[...this.discoveredCells],mission:this.mission,units:this.units.filter(e=>!e.dead).map(e=>{var t;return{id:e.id,type:e.type,team:e.team,faction:e.faction,name:e.name,pos:e.obj.position.toArray(),rot:e.obj.rotation.y,hp:e.hp,maxHp:e.maxHp,weaponMode:e.weaponMode,cloaked:e.cloaked,cloakEnergy:e.cloakEnergy,cloakCooldownUntil:e.cloakCooldownUntil,mineCooldownUntil:e.mineCooldownUntil,boardingCooldownUntil:e.boardingCooldownUntil,ionizedUntil:e.ionizedUntil||0,shieldHp:e.shieldHp,shieldMax:e.shieldMax,shieldDoctrine:e.shieldDoctrine,target:e.target,order:((t=e.order)==null?void 0:t.toArray())||null,orderQueue:(e.orderQueue||[]).map(n=>n.toArray()),cargo:e.cargo,cargoCredits:e.cargoCredits,cargoAlloy:e.cargoAlloy,miningTarget:e.miningTarget,returning:e.returning,stats:e.stats}}),bases:this.bases.filter(e=>!e.dead).map(e=>({id:e.id,type:e.type,team:e.team,pos:e.obj.position.toArray(),hp:e.hp,shieldHp:e.shieldHp,shieldMax:e.shieldMax,shieldDoctrine:e.shieldDoctrine,target:e.target,cool:e.cool,ionizedUntil:e.ionizedUntil||0})),credits:this.credits,alloy:this.alloy,resources:this.resources.map(e=>({id:e.id,kind:e.kind,pos:e.obj.position.toArray(),ore:e.ore,creditsRemaining:e.creditsRemaining||0,alloyRemaining:e.alloyRemaining||0})),ore:this.resources.map(e=>e.ore),research:this.research,shieldDoctrine:this.shieldDoctrine,hazards:this.hazards.map(e=>({id:e.id,type:e.type,pos:e.obj.position.toArray(),radius:e.radius,team:e.team,cooldowns:[...e.cooldowns]})),formation:this.formation,stance:this.stance,focusTarget:this.focusTarget,routes:this.tradeRoutes.map(e=>({from:e.from,to:e.to,progress:e.progress,seconds:e.seconds}))}}applySnapshot(e){var r,a;if(!(e!=null&&e.units))return;e.paused!==void 0&&this.setPaused(e.paused),e.factionTables&&this.applyFactionTables(e.factionTables),e.factionTech&&this.applyFactionTechState(e.factionTech);for(const o of[0,1])(r=e.teamFactions)!=null&&r[o]&&e.teamFactions[o]!==this.teamFactions[o]&&this.setFaction(o,e.teamFactions[o],!1);const t=new Set(e.units.map(o=>o.id));for(const o of this.units)if(!t.has(o.id)&&(o.dead=!0,this.scene.remove(o.obj),this.fighterWings.has(o.id))){for(const c of this.fighterWings.get(o.id))this.scene.remove(c.obj);this.fighterWings.delete(o.id)}this.selected=new Set([...this.selected].filter(o=>t.has(o)));for(const o of e.units){let c=this.getUnit(o.id);if(c||(c=this.spawn(o.type,o.team,new w(...o.pos),o.faction||this.teamFactions[o.team]),c.id=o.id,this.next=Math.max(this.next,o.id+1)),c.obj.position.fromArray(o.pos),c.obj.rotation.y=o.rot,c.team!==o.team){c.team=o.team,c.obj.userData.team=o.team;const l=c.obj.userData.teamMaterials;l&&(l.hull.color.setHex(o.team?7613228:2379115),l.edge.color.setHex(o.team?16747640:9169663),l.glow.color.setHex(o.team?16729390:3858431),l.glow.emissive.setHex(o.team?16725276:43775))}o.faction&&c.faction!==o.faction&&(c.faction=o.faction,this.rebuildUnitModel(c)),c.name=o.name,c.hp=o.hp,c.maxHp=o.maxHp||c.maxHp,c.weaponMode=o.weaponMode||c.weaponMode,c.cloaked=!!o.cloaked,c.cloakEnergy=o.cloakEnergy??c.cloakEnergy,c.cloakCooldownUntil=o.cloakCooldownUntil??c.cloakCooldownUntil,c.mineCooldownUntil=o.mineCooldownUntil??c.mineCooldownUntil,c.boardingCooldownUntil=o.boardingCooldownUntil??c.boardingCooldownUntil,c.ionizedUntil=o.ionizedUntil||0,c.obj.userData.cloaked=c.cloaked,c.obj.userData.cloakMesh&&(c.obj.userData.cloakMesh.visible=c.cloaked),c.shieldHp=o.shieldHp??c.shieldHp,c.shieldMax=o.shieldMax??c.shieldMax,c.shieldDoctrine=o.shieldDoctrine||c.shieldDoctrine,c.target=o.target,this.updateShieldVisual(c),c.order=o.order?new w(...o.order):null,c.orderQueue=(o.orderQueue||[]).map(l=>new w(...l)),c.cargo=o.cargo||0,c.cargoCredits=o.cargoCredits||0,c.cargoAlloy=o.cargoAlloy||0,c.miningTarget=o.miningTarget??null,c.returning=!!o.returning,o.stats&&(c.stats=o.stats)}const n=new Set((e.bases||[]).map(o=>o.id));for(const o of this.bases)n.has(o.id)||(o.dead=!0,this.scene.remove(o.obj));for(const o of e.bases||[]){let c=this.bases.find(l=>l.id===o.id&&!l.dead);c||(c=o.type==="defense"?this.buildDefense(o.team,new w(...o.pos),!0,o.id):this.buildBase(o.team,new w(...o.pos),!0,o.id)),c&&(c.obj.position.fromArray(o.pos),c.hp=o.hp,c.shieldHp=o.shieldHp??c.shieldHp,c.shieldMax=o.shieldMax??c.shieldMax,c.shieldDoctrine=o.shieldDoctrine||c.shieldDoctrine,c.target=o.target,c.cool=o.cool??c.cool,c.ionizedUntil=o.ionizedUntil||0,this.updateShieldVisual(c))}e.hazards&&this.syncHazards(e.hazards),this.credits=e.credits??this.credits,this.alloy=e.alloy??this.alloy,e.research&&(this.research=e.research),e.shieldDoctrine&&(this.shieldDoctrine=e.shieldDoctrine),e.formation&&this.setFormation(e.formation),e.stance&&this.setStance(e.stance),this.focusTarget=e.focusTarget??this.focusTarget,e.resources?this.syncResourceSnapshot(e.resources):(a=e.ore)==null||a.forEach((o,c)=>{const l=this.resources[c];l&&(l.ore=o,l.obj.visible=o>0)}),e.time!==void 0&&(this.time=e.time),e.fog!==void 0&&(this.fog=e.fog),e.discoveredCells&&(this.discoveredCells=new Set(e.discoveredCells)),e.mission&&(this.mission=$r(e.mission));const i=new Set((e.routes||[]).map(o=>`${o.from}:${o.to}`));for(let o=this.tradeRoutes.length-1;o>=0;o--)i.has(`${this.tradeRoutes[o].from}:${this.tradeRoutes[o].to}`)||this.removeTradeRoute(o);for(const o of e.routes||[])if(!this.tradeRoutes.some(c=>c.from===o.from&&c.to===o.to)){this.addTradeRoute(o.from,o.to,!0);const c=this.tradeRoutes.at(-1);c&&(c.progress=o.progress,c.seconds=o.seconds)}}}class $g{constructor(e,t){var n;this.ws=null,this.id=((n=crypto.randomUUID)==null?void 0:n.call(crypto))||Math.random().toString(36).slice(2),this.onMessage=e,this.onStatus=t,this.room="sector-a",this.isHost=!1,this.settings=null,this.retry=null,this.retryDelay=1e3,this.closedByUser=!0}connect(e,t,n){this.close(),this.settings={url:e,name:t,room:n},this.room=n,this.retryDelay=1e3,this.closedByUser=!1,this.open()}open(){if(this.closedByUser||!this.settings)return;let e;try{e=new WebSocket(this.settings.url)}catch{this.scheduleRetry();return}this.ws=e,e.onopen=()=>{this.retryDelay=1e3,this.onStatus("CONNECTED · "+this.room),this.send({kind:"hello",name:this.settings.name,room:this.room})},e.onmessage=t=>{try{this.onMessage(JSON.parse(t.data))}catch(n){console.error("Relay message error",n)}},e.onerror=()=>this.onStatus("Relay error · retrying"),e.onclose=()=>{this.ws===e&&(this.ws=null),this.closedByUser?this.onStatus("Disconnected"):(this.onStatus("Disconnected · reconnecting"),this.scheduleRetry())}}scheduleRetry(){if(this.closedByUser||this.retry)return;const e=this.retryDelay;this.retryDelay=Math.min(15e3,this.retryDelay*2),this.retry=setTimeout(()=>{this.retry=null,this.open()},e)}send(e){var t;((t=this.ws)==null?void 0:t.readyState)===WebSocket.OPEN&&this.ws.send(JSON.stringify({...e,sender:this.id,room:this.room}))}close(){this.closedByUser=!0,this.retry&&(clearTimeout(this.retry),this.retry=null);const e=this.ws;this.ws=null,e&&(e.onclose=null,e.close()),this.isHost=!1,this.onStatus("Offline · local skirmish")}}class Xg{constructor(e,t,n=null){this.sim=e,this.net=t,this.music=n,this.$=i=>document.getElementById(i),this.editorMode=!1,this.editorPlacing=!1,this.starbasePlacement=null,this.onSelect=()=>{},this.bind(),e.onLog=i=>this.log(i),this.lastRoster="",this.lastSelected=""}bind(){const e=this.$("shipBuildControls"),t=()=>{const o=this.sim.teamFactions[0],c=Z.factions[o],l="#"+c.accent.toString(16).padStart(6,"0");e&&(e.innerHTML=this.sim.availableRoster(0).map(([u,p])=>{var _;const g=`Build ${p.label} · ${((_=Z.roles[p.role])==null?void 0:_.label)||p.role} · Hull ${Math.round(p.hp)} · Shields ${Math.round(p.shields||p.hp*.42)} · Speed ${Math.round(p.speed)} · Range ${Math.round(p.range)} · Damage ${Math.round(p.damage)} · ${p.credits} credits / ${p.alloy} alloy`;return`<button class="ship-card" data-build="${u}" title="${g}" aria-label="${g}"><img src="${this.shipIcon(u,l,o)}" alt=""></button>`}).join(""));const h=this.$("deployDefense"),d=this.$("starbase");h&&(h.innerHTML=`<img src="${this.structureIcon("turret",l,o)}" alt="">`,h.title="Deploy faction defense turret · 320 credits · 180 alloy",h.setAttribute("aria-label",h.title)),d&&(d.innerHTML=`<img src="${this.structureIcon("starbase",l,o)}" alt="">`,d.title="Build faction starbase · 650 credits · 420 alloy · heavy long-range defense",d.setAttribute("aria-label",d.title))};t(),e&&(e.onclick=o=>{const c=o.target.closest("[data-build]");if(!c)return;const l=this.sim.buy(c.dataset.build);l?(this.net.send({kind:"command",command:"build",type:l.type}),this.refresh()):this.log("Insufficient credits / alloy")}),document.querySelectorAll("[data-faction]").forEach(o=>{const c=+o.dataset.team;o.value=this.sim.teamFactions[c],o.onchange=()=>{var l;this.sim.setFaction(c,o.value)&&(this.net.send({kind:"command",command:"faction",team:c,faction:o.value}),c===0&&((l=this.music)==null||l.setFaction(o.value),this.cancelStarbasePlacement(!1)),t(),this.lastRoster="",this.lastSelected=-1,this.lastBuildFaction=this.sim.teamFactions[0],this.refresh())}});const n=this.$("connect"),i=this.$("disconnect"),r=this.$("starbase"),a=this.$("deployDefense");a&&(a.onclick=()=>{this.$("mapType").value="defense",this.$("mapTeam").value="0",this.placeMode=!0,this.deployDefenseMode=!0,this.log("Deploy defense turret: click a map location · 320 credits / 180 alloy")}),n&&(n.onclick=()=>{var o,c,l;return this.net.connect((o=this.$("url"))==null?void 0:o.value,(c=this.$("name"))==null?void 0:c.value,(l=this.$("room"))==null?void 0:l.value)}),i&&(i.onclick=()=>this.net.close()),r&&(r.onclick=()=>this.beginStarbasePlacement()),this.bindEditor(),this.bindStarbasePlacement(),this.bindFactionStatEditor(),this.bindTechModal(),this.bindModalPanels(),this.bindMusicControls()}_shipSilhouette(e,t){const n={scout:"M48 6 54 36 89 58 88 66 56 56 54 86 67 93 66 98 49 92 32 98 31 93 44 86 42 56 10 66 9 58 44 36Z",frigate:"M48 5 56 32 94 54 91 65 57 56 54 85 69 94 68 99 49 92 30 99 29 94 44 85 41 56 7 65 4 54 42 32Z",cruiser:"M50 4 60 31 97 48 92 60 59 54 56 84 72 94 70 99 50 92 30 99 28 94 44 84 41 54 8 60 3 48 40 31Z",carrier:"M50 4 66 30 99 42 97 68 62 60 57 84 77 96 73 100 50 91 27 100 23 96 43 84 38 60 3 68 1 42 34 30Z",destroyer:"M50 3 58 34 72 46 97 47 89 59 59 56 55 88 67 96 65 100 50 93 35 100 33 96 45 88 41 56 11 59 3 47 28 46 42 34Z",miner:"M50 8 58 32 91 45 94 59 59 55 54 78 74 88 72 94 50 90 28 94 26 88 46 78 41 55 6 59 9 45 42 32Z",science:"M50 5 56 34 82 42 75 53 57 50 54 82 66 92 64 97 50 91 36 97 34 92 46 82 43 50 25 53 18 42 44 34Z",sensor:"M50 12 57 38 86 51 75 58 57 53 54 85 68 92 65 97 50 91 35 97 32 92 46 85 43 53 25 58 14 51 43 38Z",repair:"M50 6 59 34 93 51 91 63 59 56 54 81 71 92 68 98 50 91 32 98 29 92 46 81 41 56 9 63 7 51 41 34Z",ewar:"M50 4 57 35 93 46 96 58 59 56 54 84 70 94 66 99 50 92 34 99 30 94 46 84 41 56 4 58 7 46 43 35Z",boarding:"M50 4 61 34 96 53 88 65 59 56 54 84 70 95 65 100 50 91 35 100 30 95 46 84 41 56 12 65 4 53 39 34Z",heavycarrier:"M50 2 64 29 100 39 98 70 62 60 57 83 78 94 74 100 50 91 26 100 22 94 43 83 38 60 2 70 0 39 36 29Z"};return"data:image/svg+xml;charset=utf-8,"+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 104"><defs><linearGradient id="h" x2="0" y2="1"><stop stop-color="#effcff"/><stop offset=".48" stop-color="${t}"/><stop offset="1" stop-color="#10283d"/></linearGradient></defs><path d="${n[e]||n.cruiser}" fill="url(#h)" stroke="#ddfaff" stroke-opacity=".8" stroke-width="1.3"/><path d="M48 41h4v35h-4z" fill="#eaffff" opacity=".7"/><circle cx="50" cy="31" r="4" fill="#fff"/><path d="M43 85h14l-7 16z" fill="#67dcff" opacity=".85"/></svg>`)}shipIcon(e,t,n="federation"){const i=this._shipSilhouette(e,t),r=decodeURIComponent(i.slice(i.indexOf(",")+1)),a={federation:'<path d="M85 8v14M78 15h14M80 10l10 10m0-10L80 20" stroke="#fff" stroke-width="1.5"/>',klingon:'<path d="M78 10 85 14 92 10 89 18 85 22 81 18z" fill="#ff8a6e"/>',romulan:'<path d="M77 17q8-13 16-2-8-3-13 7 1-4-3-5z" fill="#b8f5a4"/>',borg:'<path d="M80 10h10v10H80zM83 7v16m-6-10h16" fill="none" stroke="#b4ffc0" stroke-width="1.4"/>'},o='<circle cx="85" cy="15" r="10" fill="#061522" stroke="'+t+'" stroke-width="1.5"/>'+(a[n]||"");return"data:image/svg+xml;charset=utf-8,"+encodeURIComponent(r.replace("</svg>",o+"</svg>"))}factionEmblem(e,t=0){var c;const n={federation:"F",klingon:"K",romulan:"R",borg:"B"}[e]||"?",i="#"+(((c=Z.factions[e])==null?void 0:c.accent)||9300735).toString(16).padStart(6,"0"),r=t===0?"#52dfff":"#ff735e",a='<text x="24" y="28" text-anchor="middle" font-family="Arial,sans-serif" font-size="19" font-weight="700" fill="#effcff">'+n+'</text><path d="M36 30h10v10H36z" fill="'+r+'" stroke="#071521" stroke-width="2"/><text x="41" y="38" text-anchor="middle" font-family="Arial,sans-serif" font-size="7" font-weight="700" fill="#06101b">'+(t===0?"B":"R")+"</text>",o='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 44"><circle cx="24" cy="22" r="19" fill="#071522" stroke="'+i+'" stroke-width="3"/><path d="M10 11a18 18 0 0 1 25-4" fill="none" stroke="'+r+'" stroke-width="2"/> '+a+"</svg>";return"data:image/svg+xml;charset=utf-8,"+encodeURIComponent(o)}refreshFactionSelectors(){document.querySelectorAll("[data-faction]").forEach(e=>{var o;const t=+e.dataset.team,n=e.value||this.sim.teamFactions[t],i=e.closest("label");if(!i)return;i.classList.add("faction-choice");let r=i.querySelector(".faction-choice-badge");r||(r=document.createElement("span"),r.className="faction-choice-badge",e.parentNode.insertBefore(r,e));const a=n+":"+t;r.dataset.signature!==a&&(r.dataset.signature=a,r.innerHTML='<img src="'+this.factionEmblem(n,t)+'" alt=""><span>'+(t===0?"BLUE":"RED")+"</span>",r.title=(t===0?"Blue":"Red")+" team · "+(((o=Z.factions[n])==null?void 0:o.label)||n))})}refreshShipStatus(e){const t=this.$("shipStatusIcons");if(!t)return;if(!e.length){t.innerHTML="",t.hidden=!0;return}t.hidden=!1;const n=Math.min(...e.map(x=>x.hp/Math.max(1,x.maxHp))),i=Math.min(...e.map(x=>(x.shieldHp||0)/Math.max(1,x.shieldMax||1))),r=e.filter(x=>this.sim.canCloak(x)),a=r.length>0&&r.every(x=>x.cloaked),o=r.length>0&&r.every(x=>x.cloaked||this.sim.time>=(x.cloakCooldownUntil||0)&&x.cloakEnergy>=20),c=Math.max(0,...e.filter(x=>{var b;return((b=x.stats)==null?void 0:b.range)>0}).map(x=>x.cool||0)),l=e[0].weaponMode||"phaser",h=n<.3?"critical":n<.68?"damaged":"ready",d=i<.12?"depleted":i<.45?"low":"ready",u=r.length?a?"active":o?"ready":"cooling":"unavailable",p=c>.05?"cooling":"ready",g=[n.toFixed(2),i.toFixed(2),u,Math.ceil(c*5),l,e.length].join(":");if(g===this.statusSignature)return;this.statusSignature=g;const _=(x,b,v,T,A,P)=>'<div class="system-status '+b+'" title="'+P+'" aria-label="'+P+'"><img src="'+this.quickIcon(v,A)+'" alt=""><span><b>'+x+"</b><small>"+T+"</small></span></div>",m=u==="active"?"CLOAKED":u==="ready"?"READY":u==="cooling"?"CHARGING":"—",f=c>.05?c.toFixed(1)+"s":"READY";t.innerHTML=_("HULL",h,"hull",Math.round(n*100)+"%",h==="critical"?"#ff716c":h==="damaged"?"#ffc477":"#94e8ff",Math.round(n*100)+"% hull integrity")+_("SHIELD",d,"shield",Math.round(i*100)+"%",d==="depleted"?"#ff716c":d==="low"?"#ffc477":"#8deaff",Math.round(i*100)+"% shield strength")+_("CLOAK",u,"cloak",m,"#c9a7ff",u==="cooling"?"Cloak charging or on cooldown":u==="unavailable"?"Selected ships cannot cloak":"Cloak status: "+m)+_("WEAPON",p,l,f,"#ffcf83",c>.05?"Weapon ready in "+f:"Weapon system ready")}hazardIcon(e){const n='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><circle cx="32" cy="32" r="29" fill="#091421" stroke="#62bfd5" stroke-width="2"/><g fill="none" stroke="#d8f5ff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+({nebula:'<circle cx="32" cy="32" r="19" fill="#8b6cce" opacity=".25"/><path d="M10 35q7-17 17-6t15-3q7-8 12 3M12 42q8-9 15-2t13-1q6-5 12 0"/>',asteroidField:'<path d="m12 22 8-8 9 5 3 8-6 8-12-2-5-5zM36 35l4-10 11 2 5 9-7 9-10-2z" fill="#8b9ba3"/><circle cx="31" cy="32" r="25" stroke-dasharray="3 4"/>',ionStorm:'<path d="m37 5-19 27h12l-4 27 20-34H34z" fill="#75cfff"/>',minefield:'<circle cx="32" cy="32" r="8"/><path d="M32 8v12m0 24v12M8 32h12m24 0h12M15 15l9 9m16 16 9 9m0-34-9 9m-16 16-9 9"/>'}[e]||"")+"</g></svg>";return"data:image/svg+xml;charset=utf-8,"+encodeURIComponent(n)}renderMapPalette(){var h;const e=this.$("mapPaletteItems"),t=this.$("mapType"),n=+(((h=this.$("mapTeam"))==null?void 0:h.value)||0);if(!e||!t)return;const i=this.sim.teamFactions[n]||"federation",r=Z.factions[i]||Z.factions.federation,a="#"+r.accent.toString(16).padStart(6,"0"),o=Object.entries(Z.ships).filter(([,d])=>d.buildable!==!1).map(([d,u])=>{var g;const p=r.roster[d];return{id:d,label:(p==null?void 0:p.label)||u.label||d,description:(((g=Z.roles[u.role])==null?void 0:g.label)||u.role||"Starship")+" · "+((p==null?void 0:p.credits)??u.credits??0)+" credits"}});o.push({id:"starbase",label:"Starbase",description:"Heavy shields · long-range phasers · 650 credits"},{id:"defense",label:"Defense turret",description:"Automatic phaser defense · 320 credits / 180 alloy"},...Object.entries({nebula:"Sensor-masking nebula",asteroidField:"Asteroid field · cover and sensor obstruction",ionStorm:"Ion storm · shield disruption",minefield:"Low-visibility minefield"}).map(([d,u])=>({id:"hazard:"+d,label:u,description:"Map hazard · "+u})));const c=d=>d.id==="starbase"?this.structureIcon("starbase",a,i):d.id==="defense"?this.structureIcon("turret",a,i):d.id.startsWith("hazard:")?this.hazardIcon(d.id.slice(7)):this.shipIcon(d.id,a,i);e.innerHTML=o.map(d=>'<button type="button" class="map-palette-card '+(t.value===d.id?"active":"")+'" data-map-choice="'+d.id+'" title="'+d.label+" · "+d.description+'" aria-label="'+d.label+'"><img src="'+c(d)+'" alt=""><span>'+d.label+"</span></button>").join(""),e.querySelectorAll("[data-map-choice]").forEach(d=>d.onclick=()=>{t.value=d.dataset.mapChoice,this.renderMapPalette()});const l=o.find(d=>d.id===t.value)||o[0];l&&(this.$("mapPreviewImage").src=c(l),this.$("mapPreviewTitle").textContent=l.label,this.$("mapPreviewDescription").textContent=l.description)}structureIcon(e,t,n="federation"){const i={federation:{turret:'<path d="M12 37h40l-5-12H17zM21 23l5-10h13l5 10M32 12V5m-4 0h8M18 33h28"/>',starbase:'<ellipse cx="32" cy="32" rx="24" ry="11"/><ellipse cx="32" cy="32" rx="8" ry="24"/>'},klingon:{turret:'<path d="M9 38h46l-6-12H18l-9 12zm14-13 9-15 9 15m-9-15V5M15 29l-8-8m43 8 8-8"/>',starbase:'<path d="M32 7 38 25 58 18 45 32 58 46 38 39 32 57 26 39 6 46 19 32 6 18 26 25z"/>'},romulan:{turret:'<path d="M10 39q22-3 44 0l-7-12H18zM20 26q12-21 24 0M32 23 18 9m14 14L46 9"/>',starbase:'<path d="M8 36q4-22 25-29-8 11-8 25 10-5 24-2-14 7-18 20-9-11-23-14z"/>'},borg:{turret:'<path d="M12 39h40V25H12zM20 25V13h24v12M27 13V7h10v6m-22 9h32M25 32h14"/>',starbase:'<path d="M12 12h40v40H12zM20 20h24v24H20zM28 28h8v8h-8zM32 12v8m0 24v8M12 32h8m24 0h8"/>'}},r=(i[n]||i.federation)[e],a='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs><linearGradient id="g" x2="0" y2="1"><stop stop-color="#ecfbff"/><stop offset=".52" stop-color="'+t+'"/><stop offset="1" stop-color="#142331"/></linearGradient></defs><circle cx="32" cy="32" r="29" fill="#071521" stroke="'+t+'" stroke-opacity=".8" stroke-width="1.4"/><g fill="url(#g)" stroke="#e4fbff" stroke-width="1.5" stroke-linejoin="round">'+r+'</g><circle cx="32" cy="32" r="4" fill="'+t+'" stroke="#f2fdff" stroke-width="1"/></svg>';return"data:image/svg+xml;charset=utf-8,"+encodeURIComponent(a)}bindTechModal(){const e=this.$("techModal"),t=this.$("settingsModal"),n=this.$("techFaction"),i=this.$("techTreeImage");if(!e||!n)return;n.innerHTML=Object.entries(Z.factions).map(([a,o])=>`<option value="${a}">${o.label}</option>`).join("");const r=()=>{const a=n.value,o=si[a],c=this.sim.factionTech[a]||{};i.innerHTML=Ig(a,c),this.$("techStrategy").textContent=o.strategy;const l=a===this.sim.teamFactions[0],h=o.branches.map(d=>`${d.name} ${c[d.id]||0}/3`).join(" · ");this.$("techProgress").textContent=(l?`Fleet resources: ${Math.floor(this.sim.credits)} credits · ${Math.floor(this.sim.alloy)} alloy · `:"View only · select this faction for Blue to research · ")+h};n.value=this.sim.teamFactions[0],n.onchange=r,i.onclick=a=>{var u;const o=a.target.closest("[data-tech-branch]");if(!o)return;const c=n.value,l=o.dataset.techBranch,h=+o.dataset.techTier,d=((u=this.sim.factionTech[c])==null?void 0:u[l])||0;if(c!==this.sim.teamFactions[0]){this.log("Select this faction for Blue before researching its tree");return}if(h!==d+1){this.log(h<=d?"Technology already researched":"Research the previous node first");return}this.sim.researchFactionTech(l)?(this.net.send({kind:"command",command:"factionTech",branch:l}),r()):this.log("Insufficient credits / alloy for technology")},i.onkeydown=a=>{(a.key==="Enter"||a.key===" ")&&a.target.matches("[data-tech-branch]")&&(a.preventDefault(),a.target.dispatchEvent(new MouseEvent("click",{bubbles:!0})))},this.$("techOpen").onclick=()=>{n.value=this.sim.teamFactions[0],r(),e.showModal()},this.$("settingsOpen").onclick=()=>t.showModal(),this.$("quickHelp").onclick=()=>t.showModal(),document.querySelectorAll("[data-close-modal]").forEach(a=>a.onclick=()=>this.$(a.dataset.closeModal).close());for(const a of[e,t])a.addEventListener("click",o=>{o.target===a&&a.close()});this.refreshTech=r}bindModalPanels(){var r;const e=document.querySelector("aside"),t=this.$("panelModal"),n=this.$("panelModalNav"),i=this.$("panelModalContent");if(!(!e||!t||!n||!i)){this.panelSections=[...e.querySelectorAll("[data-panel]")];for(const a of this.panelSections){const o=a.dataset.panel,c=((r=a.querySelector("h2"))==null?void 0:r.textContent)||o,l=document.createElement("button");l.type="button",l.dataset.panelOpen=o,l.textContent=c,l.onclick=()=>this.openPanel(o),n.append(l),a.hidden=!0,i.append(a)}e.remove(),this.$("panelsOpen").onclick=()=>this.openPanel(this.currentPanel||"roster"),document.querySelectorAll('[data-close-modal="panelModal"]').forEach(a=>a.onclick=()=>t.close()),t.addEventListener("click",a=>{a.target===t&&t.close()}),this.panelSections.length&&this.openPanel("roster",!1)}}openPanel(e,t=!0){var i,r;const n=(i=this.panelSections)==null?void 0:i.find(a=>a.dataset.panel===e);if(!n)return!1;for(const a of this.panelSections)a.hidden=a!==n;return this.currentPanel=e,this.$("panelModalTitle").textContent=((r=n.querySelector("h2"))==null?void 0:r.textContent)||"Fleet Command",document.querySelectorAll("[data-panel-open]").forEach(a=>a.classList.toggle("active",a.dataset.panelOpen===e)),t&&!this.$("panelModal").open&&this.$("panelModal").showModal(),!0}bindMusicControls(){if(!this.music)return;this.music.setFaction(this.sim.teamFactions[0]);const e=()=>{const t=this.music.name.replace(/^\d+\. /,"").replace(/\.mp3$/,"");this.$("musicTrack").textContent=t,this.$("musicToggle").textContent=this.music.playing?"❚❚":"♪",this.$("musicToggle").title=this.music.playing?"Pause faction music":"Play faction music"};this.music.onChange=e,this.$("musicPrev").onclick=()=>this.music.step(-1),this.$("musicNext").onclick=()=>this.music.step(1),this.$("musicToggle").onclick=()=>this.music.toggle(),this.$("musicVolume").oninput=t=>this.music.setVolume(t.target.value),window.addEventListener("pointerdown",()=>this.music.enable(),{once:!0}),e()}quickIcon(e,t="#8deaff"){const n={phaser:'<path d="M26 3 12 23h9l-3 18 16-23h-9z"/>',torpedo:'<path d="M24 4 31 19 24 36 17 19z"/><path d="M11 16 4 23l10 3M37 16l7 7-10 3"/>',ion:'<circle cx="24" cy="24" r="17"/><path d="M24 7v34M7 24h34M12 12l24 24M36 12 12 36"/>',shield:'<path d="M24 4 39 10v11c0 10-6 16-15 21C15 37 9 31 9 21V10z"/><path d="m16 23 6 6 11-13"/>',hull:'<path d="M7 13h34v22H7zM12 18h24v12H12zM4 10h40v28H4z"/>',mine:'<path d="M24 5v8m0 22v8M5 24h8m22 0h8M11 11l6 6m14 14 6 6m0-26-6 6m-14 14-6 6"/><circle cx="24" cy="24" r="10"/><circle cx="24" cy="24" r="3"/>',raid:'<path d="M7 34 24 10l17 24H7z"/><path d="M24 18v13m-6-7 6-6 6 6"/>',cloak:'<path d="M5 24s7-12 19-12 19 12 19 12-7 12-19 12S5 24 5 24z"/><circle cx="24" cy="24" r="5"/><path d="M10 9 38 39"/>',wedge:'<path d="m24 9 15 25H9z"/><circle cx="24" cy="23" r="2" fill="#06101b"/><circle cx="17" cy="30" r="2" fill="#06101b"/><circle cx="31" cy="30" r="2" fill="#06101b"/>',line:'<path d="M8 24h32"/><circle cx="12" cy="24" r="4"/><circle cx="24" cy="24" r="4"/><circle cx="36" cy="24" r="4"/>',column:'<path d="M24 7v34"/><circle cx="24" cy="12" r="4"/><circle cx="24" cy="24" r="4"/><circle cx="24" cy="36" r="4"/>',diamond:'<path d="m24 7 17 17-17 17L7 24z"/><circle cx="24" cy="12" r="2"/><circle cx="36" cy="24" r="2"/><circle cx="24" cy="36" r="2"/><circle cx="12" cy="24" r="2"/>'};return"data:image/svg+xml;charset=utf-8,"+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none" stroke="${t}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${n[e]||n.phaser}</svg>`)}refreshQuickControls(e,t){const n=this.$("selectionQuickActions");if(!n)return;const i=t.length>1,r=t.map(l=>`${l.id}:${l.weaponMode}:${l.shieldDoctrine}:${l.cloaked}`).join("|")+`/${this.sim.research.weapons}:${this.sim.research.shields}:${this.sim.formation}:${this.sim.stance}`;if(r===this.quickActionSignature)return;this.quickActionSignature=r;const a=[],o=[["phaser","phaser","Phaser array"],["torpedo","torpedo","Photon torpedoes"],["ion","ion","Ion disruptor"]];for(const[l,h,d]of o)if(t.some(p=>p.stats.range>0&&this.sim.canResearchWeapon(l,p.type))||l!=="phaser"){const p=t.some(_=>_.stats.range>0&&this.sim.canResearchWeapon(l,_.type)),g=t.length>0&&t.every(_=>_.weaponMode===l);a.push(`<button class="quick-action ${g?"active":""}" data-quick="weapon" data-value="${l}" ${p?"":"disabled"} title="${d}${p?" · select for chosen ships":" · research required"}" aria-label="${d}"><img src="${this.quickIcon(h)}" alt=""></button>`)}const c=[["standard","Standard shields",0],["reflective","Reflective shields · phaser reflection",1],["adaptive","Adaptive shields · phaser resistance",2],["ablative","Ablative shields · torpedo resistance",3]];for(const[l,h,d]of c)a.push(`<button class="quick-action ${t.length&&t.every(u=>u.shieldDoctrine===l)?"active":""}" data-quick="shield" data-value="${l}" ${this.sim.research.shields>=d?"":"disabled"} title="${h}${this.sim.research.shields>=d?"":" · research required"}" aria-label="${h}"><img src="${this.quickIcon("shield",l==="reflective"?"#e2a6ff":l==="adaptive"?"#80f0ba":l==="ablative"?"#ffc978":"#8deaff")}" alt=""></button>`);if(t.length&&t.every(l=>this.sim.canCloak(l))){const l=t.every(d=>d.cloaked),h=t.every(d=>d.cloaked||this.sim.time>=(d.cloakCooldownUntil||0)&&d.cloakEnergy>=20);a.push(`<button class="quick-action ${l?"active":""}" data-quick="cloak" ${h?"":"disabled"} title="${l?"Decloak selected ships":h?"Engage cloak on selected ships":"Cloak charging or on cooldown"}" aria-label="Toggle cloaking"><img src="${this.quickIcon("cloak","#c9a7ff")}" alt=""></button>`)}if(t.some(l=>l.type==="ewar")&&a.push(`<button class="quick-action" data-quick="mine" title="Lay minefield · 140 credits / 80 alloy · 24 s cooldown" aria-label="Deploy minefield"><img src="${this.quickIcon("mine","#ff8779")}" alt=""></button>`),t.some(l=>l.type==="boarding")&&a.push(`<button class="quick-action" data-quick="raid" title="Teleport boarding raid · select a nearby unshielded target" aria-label="Launch boarding raid"><img src="${this.quickIcon("raid","#ffd27e")}" alt=""></button>`),i){const l=[["wedge","Wedge"],["line","Line"],["column","Column"],["diamond","Diamond"]];a.push('<span class="quick-divider"></span>');for(const[h,d]of l)a.push(`<button class="quick-action formation-action ${this.sim.formation===h?"active":""}" data-quick="formation" data-value="${h}" title="${d} formation" aria-label="${d} formation"><img src="${this.quickIcon(h)}" alt=""></button>`)}n.innerHTML=a.join(""),n.onclick=l=>{const h=l.target.closest("[data-quick]");if(!h)return;const d=t.map(g=>g.id),u=h.dataset.quick,p=h.dataset.value;if(u==="weapon"){for(const g of t)this.sim.canResearchWeapon(p,g.type)&&(g.weaponMode=p);for(const g of t)this.sim.canResearchWeapon(p,g.type)&&this.net.send({kind:"command",command:"weapon",id:g.id,value:p})}else if(u==="shield")this.sim.setUnitShieldDoctrine(d,p)&&this.net.send({kind:"command",command:"shipShield",ids:d,value:p});else if(u==="cloak")this.sim.toggleCloak(d)&&this.net.send({kind:"command",command:"cloak",ids:d});else if(u==="formation")this.sim.setFormation(p),this.net.send({kind:"command",command:"formation",value:p});else if(u==="mine")this.sim.deployMinefield(d)?this.net.send({kind:"command",command:"mineDeploy",ids:d}):this.log("Minefield unavailable: select an EWAR ship or check resources / cooldown");else if(u==="raid"){const g=t.filter(f=>f.type==="boarding"),_=[...this.sim.units.filter(f=>!f.dead&&f.team===1),...this.sim.bases.filter(f=>!f.dead&&f.team===1)],m=_.sort((f,x)=>f.obj.position.distanceTo(e.obj.position)-x.obj.position.distanceTo(e.obj.position))[0];m?(this.sim.setAttack(g.map(f=>f.id),m.id),this.net.send({kind:"command",command:"attack",ids:g.map(f=>f.id),target:m.id})):this.log("No enemy target is visible")}this.quickActionSignature="",this.refresh()}}bindModalPanels(){var r;const e=document.querySelector("aside"),t=this.$("panelModal"),n=this.$("panelModalNav"),i=this.$("panelModalContent");if(!(!e||!t||!n||!i)){this.panelSections=[...e.querySelectorAll("[data-panel]")];for(const a of this.panelSections){const o=a.dataset.panel,c=((r=a.querySelector("h2"))==null?void 0:r.textContent)||o,l=document.createElement("button");l.type="button",l.dataset.panelOpen=o,l.textContent=c,l.onclick=()=>this.openPanel(o),n.append(l),a.hidden=!0,i.append(a)}e.remove(),this.$("panelsOpen").onclick=()=>this.openPanel(this.currentPanel||"roster"),document.querySelectorAll('[data-close-modal="panelModal"]').forEach(a=>a.onclick=()=>t.close()),t.addEventListener("click",a=>{a.target===t&&t.close()}),this.panelSections.length&&this.openPanel("roster",!1)}}openPanel(e,t=!0){var i,r;const n=(i=this.panelSections)==null?void 0:i.find(a=>a.dataset.panel===e);if(!n)return!1;for(const a of this.panelSections)a.hidden=a!==n;return this.currentPanel=e,this.$("panelModalTitle").textContent=((r=n.querySelector("h2"))==null?void 0:r.textContent)||"Fleet Command",document.querySelectorAll("[data-panel-open]").forEach(a=>a.classList.toggle("active",a.dataset.panelOpen===e)),t&&!this.$("panelModal").open&&this.$("panelModal").showModal(),!0}bindMusicControls(){if(!this.music)return;this.music.setFaction(this.sim.teamFactions[0]);const e=()=>{const t=this.music.name.replace(/^\d+\. /,"").replace(/\.mp3$/,"");this.$("musicTrack").textContent=t,this.$("musicToggle").textContent=this.music.playing?"❚❚":"♪",this.$("musicToggle").title=this.music.playing?"Pause faction music":"Play faction music"};this.music.onChange=e,this.$("musicPrev").onclick=()=>this.music.step(-1),this.$("musicNext").onclick=()=>this.music.step(1),this.$("musicToggle").onclick=()=>this.music.toggle(),this.$("musicVolume").oninput=t=>this.music.setVolume(t.target.value),window.addEventListener("pointerdown",()=>this.music.enable(),{once:!0}),e()}bindFactionStatEditor(){const e=this.$("factionStatFaction"),t=this.$("factionStatUnit");if(!e||!t)return;e.innerHTML=Object.entries(Z.factions).map(([a,o])=>`<option value="${a}">${o.label}</option>`).join("");const n=["hp","shields","speed","range","damage","fireRate","credits","alloy"],i=()=>{const a=e.value,o=Z.factions[a].roster;t.innerHTML=Object.keys(this.sim.factionTables[a]||{}).filter(c=>o[c]).map(c=>{var l;return`<option value="${c}">${o[c].label} · ${((l=Z.roles[o[c].role])==null?void 0:l.label)||o[c].role}</option>`}).join(""),r()},r=()=>{var u,p;const a=e.value,o=t.value,c=this.sim.factionTableSpec(a,o),l=(u=Z.factions[a])==null?void 0:u.roster[o];if(!c||!l)return;for(const g of n)this.$("factionStat"+g[0].toUpperCase()+g.slice(1)).value=g==="credits"||g==="alloy"?c[g]:c.stats[g];const h=Z.roles[l.role];this.$("factionStatRole").textContent=`Role baseline: ${(h==null?void 0:h.label)||l.role}. Counterplay: ${(h==null?void 0:h.counter)||"Use combined arms."}`;const d=Z.factions[a];this.$("factionAbilitySummary").textContent=`Strength: ${d.strength}. Weakness: ${d.weakness}. Favored matchup: ${((p=Z.factions[d.strongAgainst])==null?void 0:p.label)||"none"} (+${Math.round((d.counterBonus||0)*100)}% damage). Counterplay: ${d.counterText}`};e.onchange=i,t.onchange=r,this.$("applyFactionStats").onclick=()=>{var l;const a=e.value,o=t.value,c=Object.fromEntries(n.map(h=>[h,+this.$("factionStat"+h[0].toUpperCase()+h.slice(1)).value]));this.sim.updateFactionTable(a,o,c)&&(this.net.send({kind:"command",command:"factionStats",faction:a,type:o,updates:c}),(l=this.renderBuildDock)==null||l.call(this),this.lastRoster="",this.lastSelected="",this.refresh(),r())},e.value=this.sim.teamFactions[0],i()}beginStarbasePlacement(){if(this.sim.credits<650||this.sim.alloy<420){this.log("Starbase requires 650 credits and 420 alloy");return}this.cancelStarbasePlacement(!1);const e=this.sim.teamFactions[0]||"federation",t=new vt,n=ka(0,e),i=[];n.traverse(o=>{if(!o.isMesh||!o.material)return;const c=Array.isArray(o.material)?o.material:[o.material],l=c.map(h=>{var u,p;const d=h.clone();return i.push({material:d,color:(u=d.color)==null?void 0:u.clone(),emissive:(p=d.emissive)==null?void 0:p.clone()}),d.transparent=!0,d.opacity=.42,d.depthWrite=!1,d});o.material=Array.isArray(o.material)?l:l[0]}),t.add(n);const r=new mt({color:6547711,transparent:!0,opacity:.22,depthWrite:!1,side:It}),a=new Le(new tr(78,64),r);a.rotation.x=-Math.PI/2,a.position.y=.2,t.add(a),this.sim.scene.add(t),this.starbasePlacement={ghost:t,model:n,footprint:a,footprintMaterial:r,materials:i,valid:!1,stage:"aim",position:new w},this.placeMode=!1,this.deployDefenseMode=!1,this.log("Move the starbase preview to a location, then click to review the build.")}updateStarbaseGhost(e){const t=this.starbasePlacement;if(!t||t.stage!=="aim"||!(e!=null&&e.ray))return;const n=new Qt(new w(0,1,0),0),i=new w;if(!e.ray.intersectPlane(n,i))return;const r=85,a=Z.worldSize/2-r;i.x=Gn.clamp(i.x,-a,a),i.z=Gn.clamp(i.z,-a,a),t.position.copy(i),t.ghost.position.set(i.x,0,i.z);const o=this.sim.bases.some(l=>!l.dead&&Math.hypot(l.obj.position.x-i.x,l.obj.position.z-i.z)<150);t.valid=!o;const c=t.valid?16777215:16729944;for(const l of t.materials)l.material.color&&l.color&&l.material.color.copy(l.color).lerp(new Ne(c),t.valid?0:.62),l.material.emissive&&l.emissive&&l.material.emissive.copy(l.emissive).lerp(new Ne(c),t.valid?0:.65);t.footprintMaterial.color.setHex(t.valid?6547711:16729944)}confirmStarbaseAt(e){const t=this.starbasePlacement;if(!t||t.stage!=="aim")return!1;const n=e.clone();t.position.copy(n),t.ghost.position.set(n.x,0,n.z),this.updateStarbaseGhost({ray:{intersectPlane:(o,c)=>c.copy(n)}}),t.stage="confirm";const i=this.$("starbaseConfirm"),r=this.$("starbaseConfirmText"),a=this.$("starbaseBuildHere");return r.textContent=t.valid?"Build starbase at X "+Math.round(t.position.x)+", Z "+Math.round(t.position.z)+"? · 650 credits · 420 alloy":"This location is too close to another starbase. Choose another location.",a.disabled=!t.valid||this.sim.credits<650||this.sim.alloy<420,i.hidden=!1,!0}bindStarbasePlacement(){const e=this.$("starbaseConfirm");this.$("starbaseBuildHere").onclick=()=>{const t=this.starbasePlacement;if(!(!t||t.stage!=="confirm"||!t.valid)){if(!this.sim.buildBase(0,t.position.clone())){this.log("Starbase requires 650 credits and 420 alloy");return}this.net.send({kind:"command",command:"base",pos:t.position.toArray()}),this.log("Starbase commissioned at selected location · +1.25 credits/s"),this.cancelStarbasePlacement(!1)}},this.$("starbasePlaceAgain").onclick=()=>{this.starbasePlacement&&(this.starbasePlacement.stage="aim",e.hidden=!0,this.log("Move preview and click to choose another starbase location"))},this.$("starbaseCancel").onclick=()=>{this.cancelStarbasePlacement(!0)}}cancelStarbasePlacement(e=!0){const t=this.starbasePlacement;t&&(t.ghost.parent&&this.sim.scene.remove(t.ghost),t.ghost.traverse(n=>{n!==t.ghost&&n.geometry&&n.geometry.dispose(),n.material&&(Array.isArray(n.material)?n.material.forEach(i=>i.dispose()):n.material.dispose())}),this.$("starbaseConfirm").hidden=!0,this.starbasePlacement=null,e&&this.log("Starbase placement cancelled"))}bindEditor(){const e=this.$("shipEditor");if(!e)return;e.innerHTML='<h3>Selected ship properties</h3><label>Name<input id="editName" maxlength="32" placeholder="Vessel name"></label><label>Hull max<input id="editHp" type="number" min="1" max="9999"></label><label>Speed<input id="editSpeed" type="number" min="1" max="300"></label><label>Weapon range<input id="editRange" type="number" min="1" max="1000"></label><label>Damage<input id="editDamage" type="number" min="1" max="500"></label><label>Weapon system<select id="editWeapon"><option value="phaser">Phasers · rapid energy</option><option value="torpedo">Photon torpedoes · heavy salvo</option><option value="ion">Ion disruptor · shield drain and weapon delay</option></select></label><div class="btnrow"><button id="applyShip">Apply</button><button id="cloakToggle" class="secondary" disabled>Engage cloak</button></div><div id="cloakStatus" class="help"></div><h3>Fleet command</h3><label>Formation<select id="formationPreset"><option value="wedge">Wedge</option><option value="line">Line</option><option value="column">Column</option><option value="diamond">Diamond</option></select></label><label>Combat stance<select id="combatStance"><option value="escort">Escort · protect fleet</option><option value="hold">Hold · defend position</option><option value="focus">Focus fire · shared target</option></select></label><p class="help">Shift + right-click ground queues a waypoint. Right-click without Shift replaces the movement plan.</p><h3>Map editor</h3><div class="btnrow"><button id="mineOrder">Mine selected</button></div><label>Place vessel<select id="mapType">'+Object.entries(Z.ships).filter(([,i])=>i.buildable!==!1).map(([i,r])=>'<option value="'+i+'">'+r.label+"</option>").join("")+'<option value="starbase">Starbase</option><option value="defense">Defense Turret</option><option value="hazard:nebula">Nebula</option><option value="hazard:asteroidField">Asteroid Field</option><option value="hazard:ionStorm">Ion Storm</option><option value="hazard:minefield">Minefield</option></select></label><label>Team<select id="mapTeam"><option value="0">Blue</option><option value="1">Red</option></select></label><div class="btnrow"><button id="placeShip">Place</button><button id="clearMap" class="secondary">Reset</button></div><div class="btnrow"><button id="saveMap">Export map</button><button id="loadMap" class="secondary">Import map</button></div><input id="mapFile" type="file" accept="application/json,.json" hidden><p class="help">Place mode: click the map. Ship edits and maps are saved locally and can be shared as JSON.</p>';const t=[...e.querySelectorAll("h3")].find(i=>i.textContent==="Map editor"),n=this.$("mapEditorContent");if(t&&n){let i=t;for(;i;){const r=i.nextSibling;n.append(i),i=r}}if(n&&!this.$("mapPalette")){const i=document.createElement("section");i.id="mapPalette",i.className="map-palette",i.innerHTML='<div class="map-selection-preview"><img id="mapPreviewImage" alt=""><div><strong id="mapPreviewTitle">Select an item</strong><small id="mapPreviewDescription"></small></div></div><div id="mapPaletteItems" class="map-palette-items" aria-label="Map Editor item palette"></div>',n.insertBefore(i,this.$("mapType").closest("label"))}this.$("mapType").onchange=()=>this.renderMapPalette(),this.$("mapTeam").onchange=()=>this.renderMapPalette(),this.$("applyShip").onclick=()=>{const i=this.selectedUnit();if(i){i.name=this.$("editName").value.trim()||i.name||i.stats.label||Z.ships[i.type].label,i.maxHp=+this.$("editHp").value||i.maxHp,i.hp=Math.min(i.hp,i.maxHp);for(const r of["speed","range","damage"]){let a=+this.$("edit"+r[0].toUpperCase()+r.slice(1)).value;a>0&&(i.stats[r]=a)}this.net.send({kind:"command",command:"shipEdit",id:i.id,name:i.name,maxHp:i.maxHp,stats:{speed:i.stats.speed,range:i.stats.range,damage:i.stats.damage}}),this.refresh()}},this.$("formationPreset").value=this.sim.formation,this.$("combatStance").value=this.sim.stance,this.$("formationPreset").onchange=()=>{this.sim.setFormation(this.$("formationPreset").value),this.net.send({kind:"command",command:"formation",value:this.sim.formation}),this.log("Fleet formation set to "+this.sim.formation)},this.$("combatStance").onchange=()=>{this.sim.setStance(this.$("combatStance").value),this.net.send({kind:"command",command:"stance",value:this.sim.stance}),this.log("Combat stance set to "+this.sim.stance)},this.$("cloakToggle").onclick=()=>{const i=[...this.sim.selected];this.sim.toggleCloak(i)?this.net.send({kind:"command",command:"cloak",ids:i}):this.log("Cloak unavailable: low energy or cooldown")},this.$("editWeapon").onchange=()=>{const i=this.selectedUnit();i&&this.sim.canResearchWeapon(this.$("editWeapon").value,i.type)?(i.weaponMode=this.$("editWeapon").value,this.net.send({kind:"command",command:"weapon",id:i.id,value:i.weaponMode})):this.$("editWeapon").value="phaser"},this.$("mineOrder").onclick=()=>{this.mineMode=!0,this.log("Mining order: select miners, then click an asteroid")},this.$("placeShip").onclick=()=>{this.placeMode=!0,this.deployDefenseMode=!1,this.editorMode&&(this.editorPlacing=!0,this.$("mapEditorModal").close()),this.log("Place mode: click the map to add a vessel or structure")},this.$("clearMap").onclick=()=>{if(!confirm("Clear this sector?"))return;const i={...this.sim.exportSector(),units:[],bases:[]};this.sim.loadSector(i),this.net.send({kind:"command",command:"sector",data:i}),this.refresh(),this.refreshMission()},this.$("saveMap").onclick=()=>this.downloadJson(this.sim.exportSector(),"armada-sector.json"),this.$("loadMap").onclick=()=>this.$("mapFile").click(),this.$("mapFile").onchange=async i=>{try{const r=JSON.parse(await i.target.files[0].text());this.sim.loadSector(r),this.net.send({kind:"command",command:"sector",data:r}),this.refresh(),this.refreshMission(),this.log("Sector loaded")}catch(r){this.log("Could not load sector: "+r.message)}i.target.value=""},this.renderMapPalette(),this.bindMissionEditor(),this.bindMapEditorModal()}bindMapEditorModal(){const e=this.$("mapEditorModal"),t=this.$("mapEditorOpen");if(!e||!t)return;const n=this.$("toast");t.onclick=()=>{e.open||(this.editorMode&&(this.editorPlacing=!1,this.placeMode=!1),this.editorMode||(this.editorMode=!0,this.editorPlacing=!1,this.sim.setPaused(!0),this.net.send({kind:"command",command:"pause",value:!0}),n&&(n.textContent="MAP EDITOR · BATTLE PAUSED")),e.showModal())},this.$("mapEditorModal").querySelector("[data-close-map-editor]").onclick=()=>e.close(),e.addEventListener("click",i=>{i.target===e&&e.close()}),e.addEventListener("close",()=>{this.editorPlacing||this.editorMode&&(this.editorMode=!1,this.sim.setPaused(!1),this.net.send({kind:"command",command:"pause",value:!1}),n&&(n.textContent=""))})}editorPlacementComplete(){if(!this.editorMode)return;this.editorPlacing=!1;const e=this.$("mapEditorModal");e&&!e.open&&e.showModal()}downloadJson(e,t){const n=document.createElement("a");n.href=URL.createObjectURL(new Blob([JSON.stringify(e,null,2)],{type:"application/json"})),n.download=t,n.click(),URL.revokeObjectURL(n.href)}missionRow(e={}){var i,r;const t=document.createElement("div");t.className="objective-editor-row";const n=this.sim.units.filter(a=>a.team===0&&!a.dead&&a.type!=="fighter");t.innerHTML='<input class="objective-text" maxlength="100" placeholder="Objective description"><select class="objective-type"><option value="eliminate">Eliminate team</option><option value="own_bases">Own starbases</option><option value="credits">Reach credits</option><option value="survive">Survive seconds</option><option value="escort">Escort ship</option></select><input class="objective-target" type="number" min="1" value="1" title="Target count / amount"><select class="objective-team"><option value="1">Red team</option><option value="0">Blue team</option></select><button class="secondary objective-remove" type="button">×</button><select class="objective-unit"><option value="0">Select escort ship</option>'+n.map(a=>{var o;return'<option value="'+a.id+'">'+(a.name||((o=a.stats)==null?void 0:o.label)||Z.ships[a.type].label)+" #"+a.id+"</option>"}).join("")+'</select><input class="objective-x" type="number" placeholder="Destination X"><input class="objective-z" type="number" placeholder="Destination Z">',t.querySelector(".objective-text").value=e.text||"",t.querySelector(".objective-type").value=e.type||"eliminate",t.querySelector(".objective-target").value=e.target||1,t.querySelector(".objective-team").value=e.team===0?"0":"1",t.querySelector(".objective-unit").value=String(e.unitId||0),t.querySelector(".objective-x").value=((i=e.destination)==null?void 0:i[0])??0,t.querySelector(".objective-z").value=((r=e.destination)==null?void 0:r[1])??0,t.querySelector(".objective-remove").onclick=()=>t.remove(),t.querySelector(".objective-type").onchange=()=>t.classList.toggle("escort-row",t.querySelector(".objective-type").value==="escort"),t.classList.toggle("escort-row",t.querySelector(".objective-type").value==="escort"),this.$("missionObjectiveList").append(t)}reinforcementRow(e={}){var i,r;const t=document.createElement("div");t.className="reinforcement-editor-row";const n=Object.entries(Z.ships).filter(([,a])=>a.buildable!==!1);t.innerHTML='<input class="reinforce-at" type="number" min="0" max="7200" title="Arrival time in seconds" placeholder="Time (s)"><select class="reinforce-type">'+n.map(([a,o])=>'<option value="'+a+'">'+o.label+"</option>").join("")+'</select><select class="reinforce-team"><option value="1">Red</option><option value="0">Blue</option></select><input class="reinforce-count" type="number" min="1" max="12" title="Ship count"><input class="reinforce-x" type="number" title="Spawn X"><input class="reinforce-z" type="number" title="Spawn Z"><button class="secondary reinforcement-remove" type="button">×</button>',t.querySelector(".reinforce-at").value=e.at??60,t.querySelector(".reinforce-type").value=e.type||"frigate",t.querySelector(".reinforce-team").value=e.team===0?"0":"1",t.querySelector(".reinforce-count").value=e.count??1,t.querySelector(".reinforce-x").value=((i=e.position)==null?void 0:i[0])??0,t.querySelector(".reinforce-z").value=((r=e.position)==null?void 0:r[1])??0,t.querySelector(".reinforcement-remove").onclick=()=>t.remove(),this.$("missionReinforcementList").append(t)}bindMissionEditor(){const e=this.$("addObjective");if(!e)return;this.missionBranches={...this.sim.mission.branches||{}};const t=n=>{const i=n==="victory"?"Victory":"Defeat",r=this.$("branch"+i+"File"),a=this.$("branch"+i+"Name");!r||!a||(r.onchange=async o=>{var c;try{const l=o.target.files[0];if(!l)return;if(l.size>2e6)throw Error("Branch file exceeds 2 MB");const h=JSON.parse(await l.text());if(!Array.isArray(h.units)||h.units.length>500)throw Error("Choose an exported sector or mission JSON with up to 500 ships");this.missionBranches[n]=h,a.textContent=((c=h.mission)==null?void 0:c.name)||l.name}catch(l){this.log("Could not attach branch: "+l.message)}o.target.value=""})};t("victory"),t("defeat"),this.$("addReinforcement").onclick=()=>{if(this.$("missionReinforcementList").children.length>=12){this.log("A mission can have up to twelve reinforcement events");return}this.reinforcementRow()},e.onclick=()=>{if(this.$("missionObjectiveList").querySelectorAll(".objective-editor-row").length>=8){this.log("A mission can have up to eight objectives");return}this.missionRow()},this.$("applyMission").onclick=()=>{const n={name:this.$("missionName").value,description:this.$("missionDescription").value,victoryCondition:this.$("missionVictory").value,enemyTeam:+this.$("missionEnemy").value,surviveSeconds:+this.$("missionSurvive").value,creditsTarget:+this.$("missionCredits").value,branches:this.missionBranches,objectives:[...this.$("missionObjectiveList").querySelectorAll(".objective-editor-row")].map(i=>({text:i.querySelector(".objective-text").value,type:i.querySelector(".objective-type").value,target:+i.querySelector(".objective-target").value,team:+i.querySelector(".objective-team").value,unitId:+i.querySelector(".objective-unit").value,destination:[+i.querySelector(".objective-x").value||0,+i.querySelector(".objective-z").value||0]})),reinforcements:[...this.$("missionReinforcementList").querySelectorAll(".reinforcement-editor-row")].map(i=>({at:+i.querySelector(".reinforce-at").value,type:i.querySelector(".reinforce-type").value,team:+i.querySelector(".reinforce-team").value,count:+i.querySelector(".reinforce-count").value,position:[+i.querySelector(".reinforce-x").value||0,+i.querySelector(".reinforce-z").value||0]}))};this.sim.setMission(n),this.net.send({kind:"command",command:"mission",mission:this.sim.mission}),this.populateMissionEditor(),this.refreshMission(),this.log("Mission rules applied")},this.$("exportMission").onclick=()=>this.downloadJson(this.sim.exportSector(),"armada-mission.json"),this.$("importMission").onclick=()=>this.$("missionFile").click(),this.$("missionFile").onchange=async n=>{try{const i=JSON.parse(await n.target.files[0].text());this.sim.loadSector(i),this.net.send({kind:"command",command:"sector",data:i}),this.missionBranches={...this.sim.mission.branches||{}},this.populateMissionEditor(),this.refresh(),this.refreshMission(),this.log("Mission imported")}catch(i){this.log("Could not import mission: "+i.message)}n.target.value=""},this.populateMissionEditor()}missionEditorSignature(e){return JSON.stringify({name:e.name,description:e.description,victoryCondition:e.victoryCondition,enemyTeam:e.enemyTeam,surviveSeconds:e.surviveSeconds,creditsTarget:e.creditsTarget,objectives:e.objectives.map(t=>({id:t.id,text:t.text,type:t.type,target:t.target,team:t.team,unitId:t.unitId,destination:t.destination})),reinforcements:e.reinforcements.map(t=>({id:t.id,at:t.at,type:t.type,team:t.team,count:t.count,position:t.position})),branches:Object.fromEntries(["victory","defeat"].map(t=>{var n,i,r;return[t,((r=(i=(n=e.branches)==null?void 0:n[t])==null?void 0:i.mission)==null?void 0:r.name)||""]}))})}populateMissionEditor(){var t,n;const e=this.sim.mission;if(this.$("missionName")){this.$("missionName").value=e.name,this.$("missionDescription").value=e.description,this.$("missionVictory").value=e.victoryCondition,this.$("missionEnemy").value=String(e.enemyTeam),this.$("missionSurvive").value=e.surviveSeconds,this.$("missionCredits").value=e.creditsTarget,this.$("missionObjectiveList").innerHTML="";for(const i of e.objectives)this.missionRow(i);this.$("missionReinforcementList").innerHTML="";for(const i of e.reinforcements)this.reinforcementRow(i);this.missionBranches={...e.branches||this.missionBranches||{}};for(const i of["victory","defeat"])this.$("branch"+(i==="victory"?"Victory":"Defeat")+"Name").textContent=((n=(t=this.missionBranches[i])==null?void 0:t.mission)==null?void 0:n.name)||(this.missionBranches[i]?"Attached sector":"No "+i+" branch attached");this.lastMissionEditorSignature=this.missionEditorSignature(e)}}refreshMission(){var c,l,h;const e=this.$("missionStatus");if(!e)return;const t=this.sim.mission;this.missionEditorSignature(t)!==this.lastMissionEditorSignature&&this.populateMissionEditor();const i=Math.floor(t.elapsed),r=t.objectives.map(d=>`${d.complete?"✓":"○"} ${d.text}`).join("<br>"),a=t.reinforcements.filter(d=>!d.done).map(d=>`Reinforcement at ${Math.floor(d.at/60)}:${String(d.at%60).padStart(2,"0")}`).join("<br>");e.innerHTML=`<strong>${t.result==="victory"?"VICTORY":t.result==="defeat"?"DEFEAT":t.name}</strong><br>${t.description}<br><span>Time ${Math.floor(i/60)}:${String(i%60).padStart(2,"0")}</span>${r?"<br>"+r:""}${a?"<br>"+a:""}`,e.classList.toggle("complete",!!t.result),(c=e.querySelector(".campaign-continue"))==null||c.remove();const o=t.result&&((l=t.branches)==null?void 0:l[t.result]);if(o){const d=document.createElement("button");d.className="campaign-continue",d.textContent="Continue campaign · "+(((h=o.mission)==null?void 0:h.name)||"Next mission"),d.onclick=()=>{this.sim.loadSector(o),this.net.send({kind:"command",command:"sector",data:o}),this.populateMissionEditor(),this.refresh(),this.refreshMission(),this.log("Campaign continued")},e.append(document.createElement("br"),d)}}selectedUnit(){return this.sim.getUnit([...this.sim.selected][0])}status(e){this.$("connection").textContent="● "+e,this.$("netnote").textContent=e}refresh(){var p,g,_,m,f,x,b;this.refreshFactionSelectors();const e=this.$("factionSummary"),t=Z.factions[this.sim.teamFactions[0]],n=Z.factions[this.sim.teamFactions[1]],i=`Blue · ${t.label}: ${t.description} Strength: ${t.strength}. Counter: ${t.counterText} Red · ${n.label}: ${n.description} Strength: ${n.strength}. Counter: ${n.counterText}`;e&&e.textContent!==i&&(e.textContent=i),this.lastBuildFaction!==this.sim.teamFactions[0]&&((p=this.renderBuildDock)==null||p.call(this),this.lastBuildFaction=this.sim.teamFactions[0]),document.querySelectorAll("[data-faction]").forEach(v=>{const T=this.sim.teamFactions[+v.dataset.team];T&&v.value!==T&&(v.value=T)}),this.$("res")&&(this.$("res").textContent=`Credits ${Math.floor(this.sim.credits)} · Alloy ${Math.floor(this.sim.alloy)}`);let r=this.sim.units.filter(v=>!v.dead&&v.team===0);const a=r.map(v=>`${v.faction}:${v.id}:${v.hp}:${this.sim.selected.has(v.id)}`).join("|");a!==this.lastRoster&&(this.lastRoster=a,this.$("roster").innerHTML=r.map(v=>{var C;const T=Z.factions[v.faction]||Z.factions.federation,A=Math.max(0,Math.min(1,v.hp/Math.max(1,v.maxHp))),P=v.name||((C=v.stats)==null?void 0:C.label)||Z.ships[v.type].label;return`<div class="unit ${this.sim.selected.has(v.id)?"selected":""}" data-id="${v.id}"><img class="unit-ship-icon" src="${this.shipIcon(v.type,"#"+T.accent.toString(16).padStart(6,"0"),v.faction)}" alt=""><div class="unit-copy"><div class="unit-name"><img class="unit-owner" src="${this.factionEmblem(v.faction,v.team)}" alt=""><span>${P}</span></div><small>${T.label}</small><span class="unit-health"><i class="${A<.3?"critical":A<.68?"damaged":""}" style="width:${A*100}%"></i></span></div><span class="meta">${Math.ceil(v.hp)} / ${Math.ceil(v.maxHp)}</span></div>`}).join(""),this.$("roster").querySelectorAll(".unit").forEach(v=>v.onclick=()=>this.onSelect(+v.dataset.id,!1)));let o=this.selectedUnit();const c=o?`${o.id}:${o.faction}`:0;if(c!==this.lastSelected&&(this.lastSelected=c,o)){o.stats||(o.stats={...Z.ships[o.type]}),this.$("editName").value=o.name||"",this.$("editHp").value=o.maxHp,this.$("editSpeed").value=o.stats.speed,this.$("editRange").value=o.stats.range,this.$("editDamage").value=o.stats.damage,this.$("editWeapon").value=o.weaponMode||"phaser";const v=(g=this.$("editWeapon"))==null?void 0:g.querySelector('[value="torpedo"]');v&&(v.disabled=!this.sim.canResearchWeapon("torpedo",o.type));const T=(_=this.$("editWeapon"))==null?void 0:_.querySelector('[value="ion"]');T&&(T.disabled=!this.sim.canResearchWeapon("ion",o.type))}const l=[...this.sim.selected].map(v=>this.sim.getUnit(v)).filter(Boolean);this.refreshShipStatus(l);const h=this.$("cloakToggle"),d=l.length>0&&l.every(v=>this.sim.canCloak(v)),u=d&&l.every(v=>v.cloaked);h&&(h.disabled=!d||l.some(v=>!v.cloaked&&this.sim.time<v.cloakCooldownUntil)||l.some(v=>!v.cloaked&&v.cloakEnergy<20)),h&&(h.textContent=u?"Decloak":"Engage cloak"),this.$("cloakStatus")&&(this.$("cloakStatus").textContent=d?`Cloak energy ${Math.floor(Math.min(...l.map(v=>v.cloakEnergy)))}/100`:"Select a scout, frigate, or cruiser to cloak."),this.$("selection")&&(this.$("selection").textContent=o?`${o.name||((m=o.stats)==null?void 0:m.label)||Z.ships[o.type].label} · ${Math.ceil(o.hp)} HP`:`${this.sim.selected.size} vessels selected`),this.$("shipstats")&&(this.$("shipstats").textContent=o?`Faction: ${((f=Z.factions[o.faction])==null?void 0:f.label)||o.faction} · Class: ${((x=o.stats)==null?void 0:x.label)||Z.ships[o.type].label} · Integrity: ${Math.ceil(o.hp)} / ${o.maxHp}
Role: ${((b=o.stats)==null?void 0:b.role)||Z.ships[o.type].role}`:"Select a friendly vessel to inspect."),this.refreshQuickControls(o,l)}battleAlert({attacker:e,target:t}){var r,a,o,c,l;const n=this.$("battleAlerts"),i=document.createElement("button");for(i.className="battle-alert",i.type="button",i.textContent=`ENGAGEMENT · ${t.name||((r=t.stats)==null?void 0:r.label)||((a=Z.ships[t.type])==null?void 0:a.label)||t.type} under attack by ${e.name||((o=e.stats)==null?void 0:o.label)||((c=Z.ships[e.type])==null?void 0:c.label)||e.type} · ZOOM`,i.title="Focus camera on both ships",i.onclick=()=>{var h;return(h=this.onBattleFocus)==null?void 0:h.call(this,e,t)},n.prepend(i);n.querySelectorAll(".battle-alert").length>5;)n.lastElementChild.remove();(l=this.onBattleFocus)==null||l.call(this,e,t),this.log(`Engagement: ${t.type} under attack by ${e.type}`)}log(e){let t=this.$("feed");t&&(t.innerHTML=`<div>▸ ${new Date().toLocaleTimeString()} ${e}</div>`+t.innerHTML)}}const Ol={federation:["01. Federation Ambient Theme.mp3","02. Federation Battle Theme.mp3","03. Federation Battle Theme 2.mp3"],klingon:["04. Klingon Ambient Theme.mp3","05. Klingon Battle Theme.mp3","06. Klingon Battle Theme 2.mp3"],romulan:["07. Romulan Ambient Theme.mp3","08. Romulan Battle Theme.mp3","09. Romulan Battle Theme 2.mp3"],borg:["10. Borg Ambient Theme.mp3","11. Borg Battle Theme.mp3","12. Borg Battle Theme 2.mp3"]};class qg{constructor(){this.faction="federation",this.index=0,this.enabled=!0,this.unlocked=!1,this.battleActive=!1,this.audio=new Audio,this.audio.preload="auto",this.audio.volume=.28,this.audio.onended=()=>{this.enabled&&(this.index=this.battleActive?this.index===1?2:1:0,this.load(!0))},this.onChange=()=>{},this.load(!1)}get name(){var e;return((e=Ol[this.faction])==null?void 0:e[this.index])||""}get playing(){return!this.audio.paused}setFaction(e){!Ol[e]||e===this.faction||(this.faction=e,this.index=0,this.battleActive=!1,this.load(this.enabled&&this.unlocked))}load(e){this.audio.src="./sounds/"+encodeURIComponent(this.name),this.audio.load(),this.onChange(),e&&this.play()}play(){this.enabled&&(this.audio.play().then(()=>{this.unlocked=!0,this.onChange()}).catch(()=>{}),this.onChange())}enable(){!this.unlocked&&this.enabled&&this.play()}toggle(){this.enabled=!this.enabled,this.enabled?(this.unlocked=!0,this.play()):this.audio.pause(),this.onChange()}step(e){this.index=(this.index+e+3)%3,this.unlocked=!0,this.load(this.enabled)}battle(){this.enabled&&(this.battleActive=!0,this.index=this.index===1?2:1,this.load(this.unlocked))}ambient(){this.battleActive=!1,this.enabled&&(this.index=0,this.load(this.unlocked))}setVolume(e){this.audio.volume=Math.max(0,Math.min(1,+e||0))}}function Yg({canvas:s,camera:e,sim:t,ui:n,net:i,controls:r}){const a=s.parentElement,o=document.createElement("div");o.className="selection-marquee",o.hidden=!0,a.append(o);const c=h=>{const d=s.getBoundingClientRect(),u=new Ie((h.clientX-d.left)/d.width*2-1,-((h.clientY-d.top)/d.height)*2+1),p=new Cd;return p.setFromCamera(u,e),p};let l=null;return s.addEventListener("pointerdown",h=>{var d,u;if(h.button===0){if(s.focus({preventScroll:!0}),l={id:h.pointerId,x:h.clientX,y:h.clientY,shift:h.shiftKey,moved:!1,handled:!1},((d=n.starbasePlacement)==null?void 0:d.stage)==="aim"){const p=c(h),g=new Qt(new w(0,1,0),0),_=new w;p.ray.intersectPlane(g,_)&&n.confirmStarbaseAt(_),l.handled=!0;return}if(n.placeMode){const p=c(h),g=new Qt(new w(0,1,0),0),_=new w;if(p.ray.intersectPlane(g,_)){const m=document.querySelector("#mapType").value,f=+document.querySelector("#mapTeam").value;let x="place",b=!0;if(m==="starbase")t.buildBase(f,_,!0);else if(m==="defense"){const v=!!n.deployDefenseMode;b=!!t.buildDefense(f,_,!v),x=v?"defense":"place"}else m.startsWith("hazard:")?t.addHazard(m.slice(7),_,!0):t.spawn(m,f,_);b?i.send({kind:"command",command:x,type:m,team:f,pos:_.toArray()}):n.log("Defense turret requires 320 credits and 180 alloy"),n.deployDefenseMode=!1,n.placeMode=!1,n.refresh(),(u=n.editorPlacementComplete)==null||u.call(n)}l.handled=!0;return}if(n.mineMode){const p=c(h).intersectObjects(t.resources.filter(g=>g.obj.visible).map(g=>g.obj),!0);if(p.length){let g=p[0].object;for(;g.parent&&g.userData.resourceIndex===void 0;)g=g.parent;t.orderMine([...t.selected],g.userData.resourceIndex)?(i.send({kind:"command",command:"mine",ids:[...t.selected],index:g.userData.resourceIndex}),n.log("Mining order assigned")):n.log("Select a miner and a resource asteroid")}else n.log("Choose a visible asteroid or wreck");n.mineMode=!1,l.handled=!0;return}s.setPointerCapture(h.pointerId)}}),s.addEventListener("pointermove",h=>{var g;if(((g=n.starbasePlacement)==null?void 0:g.stage)==="aim"&&n.updateStarbaseGhost(c(h)),!l||l.handled||l.id!==h.pointerId||!l.moved&&Math.hypot(h.clientX-l.x,h.clientY-l.y)<6)return;l.moved=!0;const d=a.getBoundingClientRect(),u=Math.min(l.x,h.clientX)-d.left,p=Math.min(l.y,h.clientY)-d.top;o.hidden=!1,o.style.left=u+"px",o.style.top=p+"px",o.style.width=Math.abs(h.clientX-l.x)+"px",o.style.height=Math.abs(h.clientY-l.y)+"px"}),s.addEventListener("pointerup",h=>{if(!l||l.id!==h.pointerId)return;const d=l;if(l=null,o.hidden=!0,d.handled)return;if(d.moved){const p=s.getBoundingClientRect(),g=Math.min(d.x,h.clientX),_=Math.max(d.x,h.clientX),m=Math.min(d.y,h.clientY),f=Math.max(d.y,h.clientY),x=[];for(const b of t.units){if(b.dead||b.team!==0||!b.obj.visible)continue;const v=b.obj.position.clone().project(e),T=p.left+(v.x+1)*p.width/2,A=p.top+(1-v.y)*p.height/2;T>=g&&T<=_&&A>=m&&A<=f&&x.push(b.id)}d.shift||t.selected.clear();for(const b of x)t.selected.add(b);n.refresh(),x.length&&n.log(`${x.length} ship${x.length===1?"":"s"} selected`);return}const u=c(h).intersectObjects(t.units.filter(p=>!p.dead&&p.team===0&&p.obj.visible).map(p=>p.obj),!0);if(u.length){let p=u[0].object;for(;p.parent&&!p.userData.type;)p=p.parent;const g=t.units.find(_=>_.obj===p);g&&n.onSelect(g.id,h.shiftKey)}else d.shift||(t.selected.clear(),n.refresh())}),s.addEventListener("contextmenu",h=>{h.preventDefault();const d=c(h),u=d.intersectObjects([...t.units.filter(_=>!_.dead&&_.obj.visible).map(_=>_.obj),...t.bases.filter(_=>!_.dead&&_.obj.visible).map(_=>_.obj)],!0);let p=null;if(u.length){let _=u[0].object;for(;_.parent&&!_.userData.type&&!_.userData.base;)_=_.parent;p=t.units.find(m=>m.team===1&&m.obj===_)||t.bases.find(m=>m.team===1&&m.obj===_)}const g=[...t.selected];if(p&&g.length)t.setAttack(g,p.id),i.send({kind:"command",command:"attack",ids:g,target:p.id}),n.log("Attack order issued");else if(g.length){const _=new w;if(d.ray.intersectPlane(new Qt(new w(0,1,0),0),_)){const m=h.shiftKey;m?t.queueMove(g,_):t.setMove(g,_),i.send({kind:"command",command:m?"queueMove":"move",ids:g,pos:_.toArray()}),n.log(m?"Waypoint added to queue":g.length>1?"Formation move order issued":"Move order issued")}}}),{dispose(){o.remove()}}}const Kg=250;function Zg({camera:s,controls:e,sim:t,ui:n}){const i=new Set,r=new Map,a=["roster","battleAlerts","researchLevels","tradeList","shipstats","mission"];let o=0;const c=m=>{var x;const f=m.target;return(x=f==null?void 0:f.matches)==null?void 0:x.call(f,'input,textarea,select,[contenteditable="true"]')},l=m=>{const f=s.position.clone().sub(e.target),x=Math.max(e.minDistance,Math.min(e.maxDistance,f.length()*m));f.setLength(x),s.position.copy(e.target).add(f)},h=()=>{t.selected.clear();for(const m of t.units)!m.dead&&m.team===0&&m.obj.visible&&t.selected.add(m.id);n.refresh()},d=m=>{const f=t.units.filter(T=>!T.dead&&T.team===0&&T.obj.visible);if(!f.length)return;const x=f.map(T=>T.id),b=x.indexOf([...t.selected][0]),v=(b+m+x.length)%x.length;t.selected.clear(),t.selected.add(x[v]),n.refresh()};function u(m){var x;if(c(m))return;const f=m.key.toLowerCase();if(m.altKey&&/^Digit[1-5]$/.test(m.code)){m.preventDefault();const b=+m.code.slice(-1);if(m.shiftKey)r.set(b,[...t.selected]),n.log(`Control group ${b} assigned`);else{t.selected.clear();for(const v of r.get(b)||[])t.getUnit(v)&&t.selected.add(v);n.refresh()}return}if(m.ctrlKey&&m.shiftKey&&/^Digit[1-6]$/.test(m.code)){m.preventDefault();const b=a[+m.code.slice(-1)-1];(x=n.openPanel)==null||x.call(n,b);return}if(m.ctrlKey&&f==="a"){m.preventDefault(),h();return}if(m.key==="Tab"&&document.activeElement===document.querySelector("#view")){m.preventDefault(),d(m.shiftKey?-1:1);return}if(m.key==="Home"){m.preventDefault(),g();return}if(["+","=","Add"].includes(m.key)){m.preventDefault(),l(.82);return}if(["-","_","Subtract"].includes(m.key)){m.preventDefault(),l(1.22);return}if(m.key==="PageUp"){m.preventDefault(),l(.85);return}if(m.key==="PageDown"){m.preventDefault(),l(1.18);return}i.add(f)}function p(m){i.delete(m.key.toLowerCase())}function g(){const m=[...t.selected].map(b=>t.getUnit(b)).filter(Boolean);if(!m.length)return;const f=m.reduce((b,v)=>b.add(v.obj.position),new w).multiplyScalar(1/m.length),x=s.position.clone().sub(e.target);e.target.copy(f),s.position.copy(f).add(x.setLength(Math.max(200,Math.min(500,m.length>1?m.length*34:260))))}function _(m){const f=Kg*m;(i.has("w")||i.has("arrowup"))&&(e.target.z-=f),(i.has("s")||i.has("arrowdown"))&&(e.target.z+=f),(i.has("a")||i.has("arrowleft"))&&(e.target.x-=f),(i.has("d")||i.has("arrowright"))&&(e.target.x+=f),i.has("q")&&(o+=m),i.has("e")&&(o-=m),o&&(s.position.sub(e.target).applyAxisAngle(new w(0,1,0),o).add(e.target),o=0)}return window.addEventListener("keydown",u),window.addEventListener("keyup",p),window.addEventListener("blur",()=>i.clear()),{update:_,focusSelection:g}}const Ec="armada-graphics-v1",Ba={performance:{label:"Performance",ratio:1,shadows:!1,shadowSize:512,detail:!1},balanced:{label:"Balanced",ratio:1.5,shadows:!0,shadowSize:1024,detail:!0},high:{label:"High",ratio:2,shadows:!0,shadowSize:2048,detail:!0}};function Jg(){try{const s=JSON.parse(localStorage.getItem(Ec)||"{}");return{quality:Ba[s.quality]?s.quality:"balanced",profile:!!s.profile}}catch{return{quality:"balanced",profile:!1}}}function Qg(s){try{localStorage.setItem(Ec,JSON.stringify(s))}catch{}}function e0(s,e,t){const n=Ba[t.quality]||Ba.balanced;s.setPixelRatio(Math.min(devicePixelRatio||1,n.ratio)),s.shadowMap.enabled=n.shadows,s.shadowMap.type=t.quality==="high"?2:1,e.traverse(i=>{var r;if(!(!i.isLight||!i.castShadow||!((r=i.shadow)!=null&&r.mapSize))){if(!s.shadowMap.enabled){i.shadow.map&&(i.shadow.map.dispose(),i.shadow.map=null);return}i.shadow.map&&(i.shadow.mapSize.x!==n.shadowSize||i.shadow.mapSize.y!==n.shadowSize)&&(i.shadow.map.dispose(),i.shadow.map=null),i.shadow.mapSize.set(n.shadowSize,n.shadowSize),i.shadow.needsUpdate=!0}}),s.shadowMap.enabled&&(s.shadowMap.needsUpdate=!0),e.userData.graphicsQuality=t.quality,e.traverse(i=>{var r;((r=i.userData)==null?void 0:r.qualityDetail)!==void 0&&(i.visible=n.detail&&i.userData.qualityDetail)})}class t0{constructor(){this.elapsed=0,this.frames=0,this.frameSum=0,this.text=""}update(e,t,n){if(!n)return"";if(this.elapsed+=e,this.frames++,this.frameSum+=e,this.elapsed<.5)return this.text;const i=this.frames/this.frameSum,r=t.info;return this.text=`${i.toFixed(0)} FPS · ${(this.frameSum/this.frames*1e3).toFixed(1)} ms · ${r.render.calls} calls · ${r.render.triangles.toLocaleString()} tris · ${r.memory.geometries} geom`,this.elapsed=0,this.frames=0,this.frameSum=0,this.text}}const ki=document.querySelector("#view"),Tc=document.querySelector("#toast"),Cn=Jg(),n0=new t0;let on;try{on=new mg({canvas:ki,antialias:!0,alpha:!1})}catch(s){throw Tc.textContent="3D graphics are unavailable in this browser. Enable hardware acceleration or try a WebGL capable browser.",console.error(s),s}on.setPixelRatio(Math.min(devicePixelRatio,2));on.shadowMap.enabled=!0;on.shadowMap.type=Gl;on.outputColorSpace=Lt;on.toneMapping=jl;on.toneMappingExposure=1.18;const os=new od,Ln=new $t(52,1,1,4e3);Ln.position.set(0,420,590);const Ht=new _g(Ln,ki);Ht.target.set(0,0,0);Ht.enableDamping=!0;Ht.dampingFactor=.07;Ht.maxPolarAngle=Math.PI/2.05;Ht.minDistance=130;Ht.maxDistance=1050;Ht.enableRotate=!1;Ht.mouseButtons.RIGHT=zn.ROTATE;Ht.mouseButtons.MIDDLE=zn.PAN;Tc.textContent="";const i0=Lg(os),ti=[],me=new jg(os,ti);me.spawn("cruiser",0,new w(-160,0,0));me.spawn("scout",0,new w(-230,0,80));me.spawn("frigate",0,new w(-240,0,-85));me.spawn("carrier",0,new w(-340,0,10));me.spawn("cruiser",1,new w(180,0,0));me.spawn("frigate",1,new w(250,0,95));const ls=me.spawn("scout",1,new w(270,0,-95));ls.cloaked=!0;ls.obj.userData.cloaked=!0;ls.obj.userData.cloakMesh&&(ls.obj.userData.cloakMesh.visible=!0);me.updateShieldVisual(ls);me.spawn("carrier",1,new w(360,0,15));me.createStrategicMap();let En=!1,kl=0,Tn=null;function s0(s,e){if(s.dead||e.dead)return;const t=s.obj.position.clone().add(e.obj.position).multiplyScalar(.5),n=s.obj.position.distanceTo(e.obj.position),i=Gn.clamp(n*1.35+155,270,560),r=new w(0,i*.56,i*.83);Tn={fromPosition:Ln.position.clone(),fromTarget:Ht.target.clone(),toPosition:t.clone().add(r),toTarget:t,start:performance.now(),duration:850}}let ot=null;function r0(s){if(s.command==="move")me.setMove(s.ids,new w(...s.pos));else if(s.command==="queueMove")me.queueMove(s.ids,new w(...s.pos));else if(s.command==="attack")me.setAttack(s.ids,s.target);else if(s.command==="formation")me.setFormation(s.value);else if(s.command==="stance")me.setStance(s.value);else if(s.command==="build")me.buy(s.type);else if(s.command==="base")me.buildBase(0,new w(...s.pos));else if(s.command==="defense")me.buildDefense(0,new w(...s.pos));else if(s.command==="place")s.type==="starbase"?me.buildBase(s.team,new w(...s.pos),!0):s.type==="defense"?me.buildDefense(s.team,new w(...s.pos),!0):s.type.startsWith("hazard:")?me.addHazard(s.type.slice(7),new w(...s.pos),!0):me.spawn(s.type,s.team,new w(...s.pos));else if(s.command==="mine")me.orderMine(s.ids,s.index);else if(s.command==="mineDeploy")me.deployMinefield(s.ids);else if(s.command==="cloak")me.toggleCloak(s.ids);else if(s.command==="weapon"){const e=me.getUnit(s.id);e&&me.canResearchWeapon(s.value,e.type)&&(e.weaponMode=s.value)}else if(s.command==="research")me.researchUpgrade(s.value);else if(s.command==="shield")me.selectShieldDoctrine(s.value);else if(s.command==="shipShield")me.setUnitShieldDoctrine(s.ids,s.value);else if(s.command==="fog")me.setFog(s.value);else if(s.command==="pause")me.setPaused(s.value);else if(s.command==="trade")me.addTradeRoute(s.from,s.to);else if(s.command==="mission")me.setMission(s.mission);else if(s.command==="faction")me.setFaction(s.team,s.faction);else if(s.command==="factionStats")me.updateFactionTable(s.faction,s.type,s.updates);else if(s.command==="factionTech")me.researchFactionTech(s.branch);else if(s.command==="sector")me.loadSector(s.data);else if(s.command==="shipEdit"){const e=me.getUnit(s.id);e&&(e.name=s.name,e.maxHp=s.maxHp,e.hp=Math.min(e.hp,e.maxHp),e.stats={...e.stats,...s.stats})}}const Ot=new $g(s=>{s.kind==="hello"?(En=s.role==="host",Ot.isHost=En,ot&&ot.status(En?"CONNECTED · HOST · "+s.room:"CONNECTED · JOINED · "+s.room)):s.kind==="authority"?(En=s.hostId===Ot.id,Ot.isHost=En,ot&&ot.status(En?"CONNECTED · HOST · "+Ot.room:"CONNECTED · "+Ot.room)):s.kind==="peer"&&s.event==="joined"&&En?Ot.send({kind:"snapshot",state:me.snapshot()}):s.kind==="snapshot"&&s.sender!==Ot.id?(me.applySnapshot(s.state),ot==null||ot.refresh(),ot==null||ot.refreshMission()):s.kind==="command"&&En&&r0(s)},s=>ot==null?void 0:ot.status(s)),za=new qg;ot=new Xg(me,Ot,za);const Ha=document.querySelector("#graphicsQuality"),Va=document.querySelector("#showPerformance"),Ga=document.querySelector("#performanceStats");Ha.value=Cn.quality;Va.checked=Cn.profile;function ho(){e0(on,os,Cn),Qg(Cn),Ga.classList.toggle("active",Cn.profile),Ga.textContent=Cn.profile?"Collecting frame statistics…":"Profiler off · settings save on this device"}Ha.onchange=()=>{Cn.quality=Ha.value,ho()};Va.onchange=()=>{Cn.profile=Va.checked,ho()};ho();function a0(){const s=document.querySelector("#fogToggle");me.setFog(s.checked),s.onchange=()=>{me.setFog(s.checked),Ot.send({kind:"command",command:"fog",value:s.checked})};const e=document.querySelector("#researchLevels"),t=document.querySelector("#tradeFrom"),n=document.querySelector("#tradeTo"),i=document.querySelector("#tradeList");let r="",a="";const o=document.querySelector("#shieldDoctrine"),c=document.querySelector("#shieldHelp"),l={standard:"Balanced shields regenerate after a short delay.",reflective:"Reflects 20% of phaser damage and reduces phaser hits; photon torpedoes hit 35% harder.",adaptive:"Repeated phaser hits are resisted by up to 45%; torpedoes disrupt the adaptation.",ablative:"Torpedoes deal 38% less shield damage; shields hold 40% more, but phasers hit 20% harder."};o.onchange=()=>{me.selectShieldDoctrine(o.value)?Ot.send({kind:"command",command:"shield",value:o.value}):(ot.log("Research Shields to unlock this doctrine"),h())},document.querySelectorAll("[data-research]").forEach(d=>d.onclick=()=>{const u=me.researchUpgrade(d.dataset.research);u&&Ot.send({kind:"command",command:"research",value:d.dataset.research}),ot.log(u?"Research complete":"Insufficient resources or upgrade already at maximum"),h()}),document.querySelector("#addTrade").onclick=()=>{me.addTradeRoute(+t.value,+n.value)?Ot.send({kind:"command",command:"trade",from:+t.value,to:+n.value}):ot.log("Need two friendly starbases and 180 credits / 90 alloy"),h()};function h(){var b;const d=me.research;e.textContent=`Weapons ${d.weapons}/3 · Shields ${d.shields}/3 · Engines ${d.engines}/3 · Sensors ${d.sensors}/3`,o.value=me.shieldDoctrine,c.textContent=l[me.shieldDoctrine];const u={standard:0,reflective:1,adaptive:2,ablative:3};[...o.options].forEach(v=>v.disabled=d.shields<u[v.value]);const p=(b=ot.selectedUnit())==null?void 0:b.type,g=document.querySelector('#editWeapon option[value="torpedo"]'),_=document.querySelector('#editWeapon option[value="ion"]');g&&(g.disabled=!me.canResearchWeapon("torpedo",p)),_&&(_.disabled=!me.canResearchWeapon("ion",p)),document.querySelectorAll("[data-research]").forEach(v=>v.disabled=d[v.dataset.research]>=3);const m=me.bases.filter(v=>v.team===0&&!v.dead&&v.type==="starbase"),f=m.map(v=>v.id).join(",");if(f!==r){r=f;for(const v of[t,n]){const T=v.value;v.innerHTML=m.map((A,P)=>`<option value="${A.id}">Starbase ${P+1}</option>`).join(""),[...v.options].some(A=>A.value===T)&&(v.value=T)}document.querySelector("#addTrade").disabled=m.length<2}const x=me.tradeRoutes.map(v=>`${v.from}:${v.to}`).join(",");x!==a&&(a=x,i.innerHTML=me.tradeRoutes.map((v,T)=>`<div class="trade-row">Route ${T+1}: Starbase ${m.findIndex(A=>A.id===v.from)+1} ↔ Starbase ${m.findIndex(A=>A.id===v.to)+1} <button data-route="${T}">Cancel</button></div>`).join("")||"No active routes",i.querySelectorAll("[data-route]").forEach(v=>v.onclick=()=>{me.removeTradeRoute(+v.dataset.route),a="",h()}))}return h}const o0=a0();ot.onBattleFocus=s0;let Bl=0;me.onBattle=s=>{ot.battleAlert(s),za.battle(),clearTimeout(Bl),Bl=setTimeout(()=>za.ambient(),24e3)};ot.onSelect=(s,e)=>{let t=me.getUnit(s);t&&(e||me.selected.clear(),t.team===0?e&&me.selected.has(s)?me.selected.delete(s):me.selected.add(s):me.selected.clear(),ot.refresh())};Yg({canvas:ki,camera:Ln,sim:me,ui:ot,net:Ot,controls:Ht});const l0=Zg({camera:Ln,controls:Ht,sim:me,ui:ot});function wc(){const s=ki.clientWidth,e=ki.clientHeight;on.setSize(s,e,!1),Ln.aspect=s/Math.max(e,1),Ln.updateProjectionMatrix()}new ResizeObserver(wc).observe(ki);wc();let zl=performance.now(),Hl=0;function Ac(s){var t;requestAnimationFrame(Ac);let e=Math.min(.04,(s-zl)/1e3);if(zl=s,me.paused||(Hl+=e),l0.update(e),Tn){const n=Gn.clamp((s-Tn.start)/Tn.duration,0,1),i=n*n*(3-2*n);Ln.position.lerpVectors(Tn.fromPosition,Tn.toPosition,i),Ht.target.lerpVectors(Tn.fromTarget,Tn.toTarget,i),n>=1&&(Tn=null)}Ht.update(),i0(e),me.update(e);for(const n of ti){n.life-=e;const i=1-Math.max(0,n.life)/n.max;n.mesh.scale.setScalar(n.size*(.22+i*1.55));const r=n.mesh.userData.ring;r&&(r.scale.setScalar(.35+i*1.65),r.rotation.z+=e*2.8);const a=n.mesh.userData.sparks,o=n.mesh.userData.directions;if(a&&o){const c=a.geometry.attributes.position;for(let l=0;l<o.length;l++){const h=.7+i*(1.5+l%5*.22);c.setXYZ(l,o[l].x*h,o[l].y*h,o[l].z*h)}c.needsUpdate=!0}n.mesh.traverse(c=>{const l=c.material;l!=null&&l.transparent&&(l.userData.baseOpacity===void 0&&(l.userData.baseOpacity=l.opacity),l.opacity=Math.max(0,l.userData.baseOpacity*(1-i)))})}for(let n=ti.length-1;n>=0;n--)ti[n].life<=0&&(ti[n].mesh.traverse(i=>{var r;(r=i.geometry)==null||r.dispose(),i.material&&(Array.isArray(i.material)?i.material.forEach(a=>a.dispose()):i.material.dispose())}),os.remove(ti[n].mesh),ti.splice(n,1));((t=Ot.ws)==null?void 0:t.readyState)===WebSocket.OPEN&&En&&s-kl>200&&(kl=s,Ot.send({kind:"snapshot",state:me.snapshot()})),on.render(os,Ln),Cn.profile&&(Ga.textContent=n0.update(e,on,!0)),ot.refresh(),ot.refreshMission(),o0(),document.querySelector("#clock").textContent=new Date(Hl*1e3).toISOString().substring(14,19)}requestAnimationFrame(Ac);
