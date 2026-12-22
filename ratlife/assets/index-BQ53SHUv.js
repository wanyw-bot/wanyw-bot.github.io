(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=1e3,t=1001,n=1002,r=1003,i=1004,a=1005,o=1006,s=1007,c=1008,l=1009,u=1010,d=1011,f=1012,p=1013,m=1014,h=1015,g=1016,_=1017,v=1018,y=1020,b=35902,x=35899,S=1021,C=1022,w=1023,T=1026,E=1027,D=1028,O=1029,k=1030,A=1031,j=1033,M=33776,N=33777,P=33778,ee=33779,F=35840,te=35841,ne=35842,re=35843,ie=36196,ae=37492,oe=37496,se=37488,I=37489,ce=37490,le=37491,ue=37808,de=37809,fe=37810,pe=37811,me=37812,he=37813,ge=37814,_e=37815,ve=37816,ye=37817,be=37818,xe=37819,Se=37820,Ce=37821,we=36492,Te=36494,Ee=36495,De=36283,Oe=36284,ke=36285,Ae=36286,je=2300,Me=2301,L=2302,Ne=2303,Pe=2400,Fe=2401,R=2402,Ie=3200,Le=`srgb`,Re=`srgb-linear`,z=`linear`,ze=`srgb`,Be=7680,Ve=35044,He=2e3;function Ue(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function We(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Ge(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function Ke(){let e=Ge(`canvas`);return e.style.display=`block`,e}var qe={};function Je(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Ye(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function B(...e){e=Ye(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function Xe(...e){e=Ye(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Ze(...e){let t=e.join(` `);t in qe||(qe[t]=!0,B(...e))}function Qe(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var $e={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},et=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},tt=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),nt=1234567,rt=Math.PI/180,it=180/Math.PI;function at(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(tt[e&255]+tt[e>>8&255]+tt[e>>16&255]+tt[e>>24&255]+`-`+tt[t&255]+tt[t>>8&255]+`-`+tt[t>>16&15|64]+tt[t>>24&255]+`-`+tt[n&63|128]+tt[n>>8&255]+`-`+tt[n>>16&255]+tt[n>>24&255]+tt[r&255]+tt[r>>8&255]+tt[r>>16&255]+tt[r>>24&255]).toLowerCase()}function ot(e,t,n){return Math.max(t,Math.min(n,e))}function st(e,t){return(e%t+t)%t}function ct(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)}function lt(e,t,n){return e===t?0:(n-e)/(t-e)}function ut(e,t,n){return(1-n)*e+n*t}function dt(e,t,n,r){return ut(e,t,1-Math.exp(-n*r))}function ft(e,t=1){return t-Math.abs(st(e,t*2)-t)}function pt(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function mt(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function ht(e,t){return e+Math.floor(Math.random()*(t-e+1))}function gt(e,t){return e+Math.random()*(t-e)}function _t(e){return e*(.5-Math.random())}function V(e){e!==void 0&&(nt=e);let t=nt+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function vt(e){return e*rt}function yt(e){return e*it}function bt(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function xt(e){return 2**Math.ceil(Math.log(e)/Math.LN2)}function St(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function Ct(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:B(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}}function wt(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Tt(e,t){if(t.constructor===Float32Array)return e;let n=wt(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function Et(e,t){if(t.constructor===Float32Array)return e;let n=wt(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var H={DEG2RAD:rt,RAD2DEG:it,generateUUID:at,clamp:ot,euclideanModulo:st,mapLinear:ct,inverseLerp:lt,lerp:ut,damp:dt,pingpong:ft,smoothstep:pt,smootherstep:mt,randInt:ht,randFloat:gt,randFloatSpread:_t,seededRandom:V,degToRad:vt,radToDeg:yt,isPowerOfTwo:bt,ceilPowerOfTwo:xt,floorPowerOfTwo:St,setQuaternionFromProperEuler:Ct,normalize:Et,denormalize:Tt},U=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Dt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:B(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ot(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(kt.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(kt.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ot.copy(this).projectOnVector(e),this.sub(Ot)}reflect(e){return this.sub(Ot.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ot=new W,kt=new Dt,At=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return Ze(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(jt.makeScale(e,t)),this}rotate(e){return Ze(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(jt.makeRotation(-e)),this}translate(e,t){return Ze(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(jt.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},jt=new At,Mt=new At().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Nt=new At().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Pt(){let e={enabled:!0,workingColorSpace:Re,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=It(e.r),e.g=It(e.g),e.b=It(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Lt(e.r),e.g=Lt(e.g),e.b=Lt(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?z:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[Re]:{primaries:t,whitePoint:r,transfer:z,toXYZ:Mt,fromXYZ:Nt,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Le},outputColorSpaceConfig:{drawingBufferColorSpace:Le}},[Le]:{primaries:t,whitePoint:r,transfer:ze,toXYZ:Mt,fromXYZ:Nt,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Le}}}),e}var Ft=Pt();function It(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Lt(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Rt,zt=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Rt===void 0&&(Rt=Ge(`canvas`)),Rt.width=e.width,Rt.height=e.height;let t=Rt.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Rt}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Ge(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=It(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(It(t[e]/255)*255):t[e]=It(t[e]);return{data:t,width:e.width,height:e.height}}return B(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Bt=0,Vt=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Bt++}),this.uuid=at(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Ht(r[t].image)):e.push(Ht(r[t]))}else e=Ht(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Ht(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?zt.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(B(`Texture: Unable to serialize Texture.`),{})}var Ut=0,Wt=new W,Gt=class r extends et{constructor(e=r.DEFAULT_IMAGE,n=r.DEFAULT_MAPPING,i=t,a=t,s=o,u=c,d=w,f=l,p=r.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ut++}),this.uuid=at(),this.name=``,this.source=new Vt(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=s,this.minFilter=u,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new U(0,0),this.repeat=new U(1,1),this.center=new U(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new At,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Wt).x}get height(){return this.source.getSize(Wt).y}get depth(){return this.source.getSize(Wt).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){B(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?B(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(r){if(this.mapping!==300)return r;if(r.applyMatrix3(this.matrix),r.x<0||r.x>1)switch(this.wrapS){case e:r.x-=Math.floor(r.x);break;case t:r.x=r.x<0?0:1;break;case n:Math.abs(Math.floor(r.x)%2)===1?r.x=Math.ceil(r.x)-r.x:r.x-=Math.floor(r.x)}if(r.y<0||r.y>1)switch(this.wrapT){case e:r.y-=Math.floor(r.y);break;case t:r.y=r.y<0?0:1;break;case n:Math.abs(Math.floor(r.y)%2)===1?r.y=Math.ceil(r.y)-r.y:r.y-=Math.floor(r.y)}return this.flipY&&(r.y=1-r.y),r}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Gt.DEFAULT_IMAGE=null,Gt.DEFAULT_MAPPING=300,Gt.DEFAULT_ANISOTROPY=1;var Kt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this.w=ot(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this.w=ot(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},qt=class extends et{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:o,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Kt(0,0,e,t),this.scissorTest=!1,this.viewport=new Kt(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new Gt({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:o,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Vt(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},Jt=class extends qt{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Yt=class extends Gt{constructor(e=null,n=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Xt=class extends Gt{constructor(e=null,n=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Zt=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Qt.setFromMatrixColumn(e,0).length(),i=1/Qt.setFromMatrixColumn(e,1).length(),a=1/Qt.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(en,e,tn)}lookAt(e,t,n){let r=this.elements;return an.subVectors(e,t),an.lengthSq()===0&&(an.z=1),an.normalize(),nn.crossVectors(n,an),nn.lengthSq()===0&&(Math.abs(n.z)===1?an.x+=1e-4:an.z+=1e-4,an.normalize(),nn.crossVectors(n,an)),nn.normalize(),rn.crossVectors(an,nn),r[0]=nn.x,r[4]=rn.x,r[8]=an.x,r[1]=nn.y,r[5]=rn.y,r[9]=an.y,r[2]=nn.z,r[6]=rn.z,r[10]=an.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],ee=r[11],F=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*ee,i[12]=a*w+o*O+s*M+c*F,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*ee,i[13]=l*w+u*O+d*M+f*F,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*ee,i[14]=p*w+m*O+h*M+g*F,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*ee,i[15]=_*w+v*O+y*M+b*F,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=Qt.set(r[0],r[1],r[2]).length(),o=Qt.set(r[4],r[5],r[6]).length(),s=Qt.set(r[8],r[9],r[10]).length();i<0&&(a=-a),$t.copy(this);let c=1/a,l=1/o,u=1/s;return $t.elements[0]*=c,$t.elements[1]*=c,$t.elements[2]*=c,$t.elements[4]*=l,$t.elements[5]*=l,$t.elements[6]*=l,$t.elements[8]*=u,$t.elements[9]*=u,$t.elements[10]*=u,t.setFromRotationMatrix($t),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=He,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=He,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Qt=new W,$t=new Zt,en=new W(0,0,0),tn=new W(1,1,1),nn=new W,rn=new W,an=new W,on=new Zt,sn=new Dt,cn=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(ot(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-ot(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(ot(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-ot(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(ot(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-ot(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:B(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return on.makeRotationFromQuaternion(e),this.setFromRotationMatrix(on,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return sn.setFromEuler(this),this.setFromQuaternion(sn,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};cn.DEFAULT_ORDER=`XYZ`;var ln=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},un=0,dn=new W,fn=new Dt,pn=new Zt,mn=new W,hn=new W,gn=new W,_n=new Dt,vn=new W(1,0,0),yn=new W(0,1,0),bn=new W(0,0,1),xn={type:`added`},Sn={type:`removed`},Cn={type:`childadded`,child:null},wn={type:`childremoved`,child:null},Tn=class e extends et{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:un++}),this.uuid=at(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new W,n=new cn,r=new Dt,i=new W(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Zt},normalMatrix:{value:new At}}),this.matrix=new Zt,this.matrixWorld=new Zt,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ln,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return fn.setFromAxisAngle(e,t),this.quaternion.multiply(fn),this}rotateOnWorldAxis(e,t){return fn.setFromAxisAngle(e,t),this.quaternion.premultiply(fn),this}rotateX(e){return this.rotateOnAxis(vn,e)}rotateY(e){return this.rotateOnAxis(yn,e)}rotateZ(e){return this.rotateOnAxis(bn,e)}translateOnAxis(e,t){return dn.copy(e).applyQuaternion(this.quaternion),this.position.add(dn.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(vn,e)}translateY(e){return this.translateOnAxis(yn,e)}translateZ(e){return this.translateOnAxis(bn,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(pn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?mn.copy(e):mn.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),hn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pn.lookAt(hn,mn,this.up):pn.lookAt(mn,hn,this.up),this.quaternion.setFromRotationMatrix(pn),r&&(pn.extractRotation(r.matrixWorld),fn.setFromRotationMatrix(pn),this.quaternion.premultiply(fn.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(Xe(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(xn),Cn.child=e,this.dispatchEvent(Cn),Cn.child=null):Xe(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Sn),wn.child=e,this.dispatchEvent(wn),wn.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),pn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),pn.multiply(e.parent.matrixWorld)),e.applyMatrix4(pn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(xn),Cn.child=e,this.dispatchEvent(Cn),Cn.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hn,e,gn),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hn,_n,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};Tn.DEFAULT_UP=new W(0,1,0),Tn.DEFAULT_MATRIX_AUTO_UPDATE=!0,Tn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var G=class extends Tn{constructor(){super(),this.isGroup=!0,this.type=`Group`}},En={type:`move`},Dn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new G,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new G,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new G,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(En)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new G;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},On={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},kn={h:0,s:0,l:0},An={h:0,s:0,l:0};function jn(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var Mn=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Le){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ft.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Ft.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ft.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Ft.workingColorSpace){if(e=st(e,1),t=ot(t,0,1),n=ot(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=jn(i,r,e+1/3),this.g=jn(i,r,e),this.b=jn(i,r,e-1/3)}return Ft.colorSpaceToWorking(this,r),this}setStyle(e,t=Le){function n(t){t!==void 0&&parseFloat(t)<1&&B(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:B(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);B(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Le){let n=On[e.toLowerCase()];return n===void 0?B(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=It(e.r),this.g=It(e.g),this.b=It(e.b),this}copyLinearToSRGB(e){return this.r=Lt(e.r),this.g=Lt(e.g),this.b=Lt(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Le){return Ft.workingToColorSpace(Nn.copy(this),e),Math.round(ot(Nn.r*255,0,255))*65536+Math.round(ot(Nn.g*255,0,255))*256+Math.round(ot(Nn.b*255,0,255))}getHexString(e=Le){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ft.workingColorSpace){Ft.workingToColorSpace(Nn.copy(this),t);let n=Nn.r,r=Nn.g,i=Nn.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Ft.workingColorSpace){return Ft.workingToColorSpace(Nn.copy(this),t),e.r=Nn.r,e.g=Nn.g,e.b=Nn.b,e}getStyle(e=Le){Ft.workingToColorSpace(Nn.copy(this),e);let t=Nn.r,n=Nn.g,r=Nn.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(kn),this.setHSL(kn.h+e,kn.s+t,kn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(kn),e.getHSL(An);let n=ut(kn.h,An.h,t),r=ut(kn.s,An.s,t),i=ut(kn.l,An.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Nn=new Mn;Mn.NAMES=On;var Pn=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new Mn(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},Fn=class extends Tn{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new cn,this.environmentIntensity=1,this.environmentRotation=new cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},In=new W,Ln=new W,Rn=new W,zn=new W,Bn=new W,Vn=new W,Hn=new W,Un=new W,Wn=new W,Gn=new W,Kn=new Kt,qn=new Kt,Jn=new Kt,Yn=class e{constructor(e=new W,t=new W,n=new W){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),In.subVectors(e,t),r.cross(In);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){In.subVectors(r,t),Ln.subVectors(n,t),Rn.subVectors(e,t);let a=In.dot(In),o=In.dot(Ln),s=In.dot(Rn),c=Ln.dot(Ln),l=Ln.dot(Rn),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,zn)!==null&&zn.x>=0&&zn.y>=0&&zn.x+zn.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,zn)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,zn.x),s.addScaledVector(a,zn.y),s.addScaledVector(o,zn.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Kn.setScalar(0),qn.setScalar(0),Jn.setScalar(0),Kn.fromBufferAttribute(e,t),qn.fromBufferAttribute(e,n),Jn.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Kn,i.x),a.addScaledVector(qn,i.y),a.addScaledVector(Jn,i.z),a}static isFrontFacing(e,t,n,r){return In.subVectors(n,t),Ln.subVectors(e,t),In.cross(Ln).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return In.subVectors(this.c,this.b),Ln.subVectors(this.a,this.b),In.cross(Ln).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Bn.subVectors(r,n),Vn.subVectors(i,n),Un.subVectors(e,n);let s=Bn.dot(Un),c=Vn.dot(Un);if(s<=0&&c<=0)return t.copy(n);Wn.subVectors(e,r);let l=Bn.dot(Wn),u=Vn.dot(Wn);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Bn,a);Gn.subVectors(e,i);let f=Bn.dot(Gn),p=Vn.dot(Gn);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Vn,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Hn.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Hn,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Bn,a).addScaledVector(Vn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Xn=class{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Qn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Qn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Qn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,Qn):Qn.fromBufferAttribute(r,t),Qn.applyMatrix4(e.matrixWorld),this.expandByPoint(Qn);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),$n.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),$n.copy(e.boundingBox)),$n.applyMatrix4(e.matrixWorld),this.union($n)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Qn),Qn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(or),sr.subVectors(this.max,or),er.subVectors(e.a,or),tr.subVectors(e.b,or),nr.subVectors(e.c,or),rr.subVectors(tr,er),ir.subVectors(nr,tr),ar.subVectors(er,nr);let t=[0,-rr.z,rr.y,0,-ir.z,ir.y,0,-ar.z,ar.y,rr.z,0,-rr.x,ir.z,0,-ir.x,ar.z,0,-ar.x,-rr.y,rr.x,0,-ir.y,ir.x,0,-ar.y,ar.x,0];return!ur(t,er,tr,nr,sr)||(t=[1,0,0,0,1,0,0,0,1],!ur(t,er,tr,nr,sr))?!1:(cr.crossVectors(rr,ir),t=[cr.x,cr.y,cr.z],ur(t,er,tr,nr,sr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Qn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Qn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Zn)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Zn=[new W,new W,new W,new W,new W,new W,new W,new W],Qn=new W,$n=new Xn,er=new W,tr=new W,nr=new W,rr=new W,ir=new W,ar=new W,or=new W,sr=new W,cr=new W,lr=new W;function ur(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){lr.fromArray(e,a);let o=i.x*Math.abs(lr.x)+i.y*Math.abs(lr.y)+i.z*Math.abs(lr.z),s=t.dot(lr),c=n.dot(lr),l=r.dot(lr);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var dr=new W,fr=new U,pr=0,mr=class extends et{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:pr++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=Ve,this.updateRanges=[],this.gpuType=h,this.version=0,this._normalizationScale=e===void 0?void 0:wt(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)fr.fromBufferAttribute(this,t),fr.applyMatrix3(e),this.setXY(t,fr.x,fr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)dr.fromBufferAttribute(this,t),dr.applyMatrix3(e),this.setXYZ(t,dr.x,dr.y,dr.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)dr.fromBufferAttribute(this,t),dr.applyMatrix4(e),this.setXYZ(t,dr.x,dr.y,dr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)dr.fromBufferAttribute(this,t),dr.applyNormalMatrix(e),this.setXYZ(t,dr.x,dr.y,dr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)dr.fromBufferAttribute(this,t),dr.transformDirection(e),this.setXYZ(t,dr.x,dr.y,dr.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?Tt(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Et(e,this.array):Math.round(e*t)}},hr=class extends mr{constructor(e,t,n){super(new Uint16Array(e),t,n)}},gr=class extends mr{constructor(e,t,n){super(new Uint32Array(e),t,n)}},_r=class extends mr{constructor(e,t,n){super(new Float32Array(e),t,n)}},vr=new Xn,yr=new W,br=new W,xr=class{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?vr.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;yr.subVectors(e,this.center);let t=yr.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(yr,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(br.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(yr.copy(e.center).add(br)),this.expandByPoint(yr.copy(e.center).sub(br))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Sr=0,Cr=new Zt,wr=new Tn,Tr=new W,Er=new Xn,Dr=new Xn,Or=new W,kr=class e extends et{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Sr++}),this.uuid=at(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(Ue(e)?gr:hr)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new At().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Cr.makeRotationFromQuaternion(e),this.applyMatrix4(Cr),this}rotateX(e){return Cr.makeRotationX(e),this.applyMatrix4(Cr),this}rotateY(e){return Cr.makeRotationY(e),this.applyMatrix4(Cr),this}rotateZ(e){return Cr.makeRotationZ(e),this.applyMatrix4(Cr),this}translate(e,t,n){return Cr.makeTranslation(e,t,n),this.applyMatrix4(Cr),this}scale(e,t,n){return Cr.makeScale(e,t,n),this.applyMatrix4(Cr),this}lookAt(e){return wr.lookAt(e),wr.updateMatrix(),this.applyMatrix4(wr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Tr).negate(),this.translate(Tr.x,Tr.y,Tr.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new _r(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&B(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)Xe(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Er.setFromBufferAttribute(n),this.morphTargetsRelative?(Or.addVectors(this.boundingBox.min,Er.min),this.boundingBox.expandByPoint(Or),Or.addVectors(this.boundingBox.max,Er.max),this.boundingBox.expandByPoint(Or)):(this.boundingBox.expandByPoint(Er.min),this.boundingBox.expandByPoint(Er.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Xe(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)Xe(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new W,1/0);else if(e){let n=this.boundingSphere.center;if(Er.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Dr.setFromBufferAttribute(n),this.morphTargetsRelative?(Or.addVectors(Er.min,Dr.min),Er.expandByPoint(Or),Or.addVectors(Er.max,Dr.max),Er.expandByPoint(Or)):(Er.expandByPoint(Dr.min),Er.expandByPoint(Dr.max))}Er.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)Or.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(Or));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)Or.fromBufferAttribute(a,t),o&&(Tr.fromBufferAttribute(e,t),Or.add(Tr)),r=Math.max(r,n.distanceToSquared(Or))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Xe(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Xe(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new mr(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new W,s[e]=new W;let l=new W,u=new W,d=new W,f=new U,p=new U,m=new U,h=new W,g=new W;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new W,b=new W,x=new W,S=new W;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new mr(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new W,i=new W,a=new W,o=new W,s=new W,c=new W,l=new W,u=new W;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Or.fromBufferAttribute(e,t),Or.normalize(),e.setXYZ(t,Or.x,Or.y,Or.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new mr(a,r,i)}if(this.index===null)return B(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},Ar=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=Ve,this.updateRanges=[],this.version=0,this.uuid=at()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=jr(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=jr(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function jr(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=at()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var Mr=new W,Nr=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:wt(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Mr.fromBufferAttribute(this,t),Mr.applyMatrix4(e),this.setXYZ(t,Mr.x,Mr.y,Mr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Mr.fromBufferAttribute(this,t),Mr.applyNormalMatrix(e),this.setXYZ(t,Mr.x,Mr.y,Mr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Mr.fromBufferAttribute(this,t),Mr.transformDirection(e),this.setXYZ(t,Mr.x,Mr.y,Mr.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){Je(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new mr(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Je(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?Tt(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Et(e,this.data.array):Math.round(e*t)}},Pr=new W,Fr=new W,Ir=new At,Lr=class{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Pr.subVectors(n,t).cross(Fr.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Pr),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Ir.getNormalMatrix(e),r=this.coplanarPoint(Pr).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Rr=0,zr=class extends et{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Rr++}),this.uuid=at(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Mn(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Be,this.stencilZFail=Be,this.stencilZPass=Be,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){B(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?B(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Mn().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new Lr().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new U().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new U().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Br=class extends zr{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new Mn(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Vr,Hr=new W,Ur=new W,Wr=new W,Gr=new U,Kr=new U,qr=new Zt,Jr=new W,Yr=new W,Xr=new W,Zr=new U,Qr=new U,$r=new U,ei=class extends Tn{constructor(e=new Br){if(super(),this.isSprite=!0,this.type=`Sprite`,Vr===void 0){Vr=new kr;let e=new Ar(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);Vr.setIndex([0,1,2,0,2,3]),Vr.setAttribute(`position`,new Nr(e,3,0,!1)),Vr.setAttribute(`uv`,new Nr(e,2,3,!1))}this.geometry=Vr,this.material=e,this.center=new U(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Xe(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),Ur.setFromMatrixScale(this.matrixWorld),qr.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Wr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ur.multiplyScalar(-Wr.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;ti(Jr.set(-.5,-.5,0),Wr,a,Ur,r,i),ti(Yr.set(.5,-.5,0),Wr,a,Ur,r,i),ti(Xr.set(.5,.5,0),Wr,a,Ur,r,i),Zr.set(0,0),Qr.set(1,0),$r.set(1,1);let o=e.ray.intersectTriangle(Jr,Yr,Xr,!1,Hr);if(o===null&&(ti(Yr.set(-.5,.5,0),Wr,a,Ur,r,i),Qr.set(0,1),o=e.ray.intersectTriangle(Jr,Xr,Yr,!1,Hr),o===null))return;let s=e.ray.origin.distanceTo(Hr);s<e.near||s>e.far||t.push({distance:s,point:Hr.clone(),uv:Yn.getInterpolation(Hr,Jr,Yr,Xr,Zr,Qr,$r,new U),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function ti(e,t,n,r,i,a){Gr.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?Kr.copy(Gr):(Kr.x=a*Gr.x-i*Gr.y,Kr.y=i*Gr.x+a*Gr.y),e.copy(t),e.x+=Kr.x,e.y+=Kr.y,e.applyMatrix4(qr)}var ni=new W,ri=new W,ii=new W,ai=new W,oi=class{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ni)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ni.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ni.copy(this.origin).addScaledVector(this.direction,t),ni.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ri.copy(e).add(t).multiplyScalar(.5),ii.copy(t).sub(e).normalize(),ai.copy(this.origin).sub(ri);let i=e.distanceTo(t)*.5,a=-this.direction.dot(ii),o=ai.dot(this.direction),s=-ai.dot(ii),c=ai.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(ri).addScaledVector(ii,d),f}intersectSphere(e,t){if(e.radius<0)return null;ni.subVectors(e.center,this.origin);let n=ni.dot(this.direction),r=ni.dot(ni)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ni)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,ee=C/w,F=1/w,te=T-P*D,ne=E-ee*D,re=O-P*A,ie=k-ee*A,ae=j-P*N,oe=M-ee*N,se=ae*ie-oe*re,I=te*oe-ne*ae,ce=re*ne-ie*te;if(r){if(se<0||I<0||ce<0)return null}else if((se<0||I<0||ce<0)&&(se>0||I>0||ce>0))return null;let le=se+I+ce;if(le===0)return null;let ue=F*(se*D+I*A+ce*N);return(le>0?ue<0:ue>0)?null:this.at(ue/le,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},si=class extends zr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new Mn(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ci=new Zt,li=new oi,ui=new xr,di=new W,fi=new W,pi=new W,mi=new W,hi=new W,gi=new W,_i=new W,vi=new W,K=class extends Tn{constructor(e=new kr,t=new si){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){gi.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(hi.fromBufferAttribute(s,e),a?gi.addScaledVector(hi,r):gi.addScaledVector(hi.sub(t),r))}t.add(gi)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ui.copy(n.boundingSphere),ui.applyMatrix4(i),li.copy(e.ray).recast(e.near),ui.containsPoint(li.origin)===!1&&(li.intersectSphere(ui,di)===null||li.origin.distanceToSquared(di)>(e.far-e.near)**2)||(ci.copy(i).invert(),li.copy(e.ray).applyMatrix4(ci),(n.boundingBox===null||li.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,li)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=bi(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=bi(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=bi(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=bi(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function yi(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;vi.copy(s),vi.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(vi);return l<n.near||l>n.far?null:{distance:l,point:vi.clone(),object:e}}function bi(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,fi),e.getVertexPosition(c,pi),e.getVertexPosition(l,mi);let u=yi(e,t,n,r,fi,pi,mi,_i);if(u){let e=new W;Yn.getBarycoord(_i,fi,pi,mi,e),i&&(u.uv=Yn.getInterpolatedAttribute(i,s,c,l,e,new U)),a&&(u.uv1=Yn.getInterpolatedAttribute(a,s,c,l,e,new U)),o&&(u.normal=Yn.getInterpolatedAttribute(o,s,c,l,e,new W),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new W,materialIndex:0};Yn.getNormal(fi,pi,mi,t.normal),u.face=t,u.barycoord=e}return u}var xi=class extends Gt{constructor(e=null,t=1,n=1,i,a,o,s,c,l=r,u=r,d,f){super(null,o,s,c,l,u,i,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Si=new xr,Ci=new U(.5,.5),wi=new W,Ti=class{constructor(e=new Lr,t=new Lr,n=new Lr,r=new Lr,i=new Lr,a=new Lr){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=He,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Si.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Si.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Si)}intersectsSprite(e){return Si.center.set(0,0,0),Si.radius=.7071067811865476+Ci.distanceTo(e.center),Si.applyMatrix4(e.matrixWorld),this.intersectsSphere(Si)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(wi.x=r.normal.x>0?e.max.x:e.min.x,wi.y=r.normal.y>0?e.max.y:e.min.y,wi.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(wi)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ei=new Zt,Di=class e{constructor(){this.coordinateSystem=He,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];Ei.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new Ti),n[e].setFromProjectionMatrix(Ei,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Ti),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},Oi=class extends zr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new Mn(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ki=new W,Ai=new W,ji=new Zt,Mi=new oi,Ni=new xr,Pi=new W,Fi=new W,Ii=class extends Tn{constructor(e=new kr,t=new Oi){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)ki.fromBufferAttribute(t,e-1),Ai.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=ki.distanceTo(Ai);e.setAttribute(`lineDistance`,new _r(n,1))}else B(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ni.copy(n.boundingSphere),Ni.applyMatrix4(r),Ni.radius+=i,e.ray.intersectsSphere(Ni)===!1)return;ji.copy(r).invert(),Mi.copy(e.ray).applyMatrix4(ji);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=Li(this,e,Mi,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=Li(this,e,Mi,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=Li(this,e,Mi,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=Li(this,e,Mi,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Li(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(ki.fromBufferAttribute(s,i),Ai.fromBufferAttribute(s,a),n.distanceSqToSegment(ki,Ai,Pi,Fi)>r)return;Pi.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(Pi);if(!(c<t.near||c>t.far))return{distance:c,point:Fi.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var Ri=new W,zi=new W,Bi=class extends Ii{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)Ri.fromBufferAttribute(t,e),zi.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+Ri.distanceTo(zi);e.setAttribute(`lineDistance`,new _r(n,1))}else B(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},Vi=class extends Gt{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Hi=class extends Gt{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ui=class extends Gt{constructor(e,t,n=m,i,a,o,s=r,c=r,l,u=T,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},i,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Vt(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Wi=class extends Ui{constructor(e,t=m,n=301,i,a,o=r,s=r,c,l=T){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,i,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Gi=class extends Gt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ki=class e extends kr{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new _r(c,3)),this.setAttribute(`normal`,new _r(l,3)),this.setAttribute(`uv`,new _r(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new W;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},qi=class e extends kr{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new W,g=new W;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=.5/r:_===p&&(C=-.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new _r(o,3)),this.setAttribute(`normal`,new _r(s,3)),this.setAttribute(`uv`,new _r(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Ji=class e extends kr{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new W,l=new U;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new _r(a,3)),this.setAttribute(`normal`,new _r(o,3)),this.setAttribute(`uv`,new _r(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Yi=class e extends kr{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new _r(u,3)),this.setAttribute(`normal`,new _r(d,3)),this.setAttribute(`uv`,new _r(f,2));function _(){let a=new W,_=new W,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new U,m=new W,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Xi=class e extends Yi{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Zi=class e extends kr{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),c(n),l(),this.setAttribute(`position`,new _r(i,3)),this.setAttribute(`normal`,new _r(i.slice(),3)),this.setAttribute(`uv`,new _r(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new W,r=new W,i=new W;for(let a=0;a<t.length;a+=3)f(t[a+0],n),f(t[a+1],r),f(t[a+2],i),s(n,r,i,e)}function s(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(d(a[e][n+1]),d(a[e+1][n]),d(a[e][n])):(d(a[e][n+1]),d(a[e+1][n+1]),d(a[e+1][n]))}}function c(e){let t=new W;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function l(){let e=new W;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=h(e)/2/Math.PI+.5,r=g(e)/Math.PI+.5;a.push(n,1-r)}p(),u()}function u(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function d(e){i.push(e.x,e.y,e.z)}function f(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function p(){let e=new W,t=new W,n=new W,r=new W,o=new U,s=new U,c=new U;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let d=h(r);m(o,u+0,e,d),m(s,u+2,t,d),m(c,u+4,n,d)}}function m(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function h(e){return Math.atan2(e.z,-e.x)}function g(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},Qi=class e extends Zi{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,i=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r];super(i,[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type=`DodecahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},$i=new W,ea=new W,ta=new W,na=new Yn,ra=class extends kr{constructor(e=null,t=1){if(super(),this.type=`EdgesGeometry`,this.parameters={geometry:e,thresholdAngle:t},e!==null){let n=1e4,r=Math.cos(rt*t),i=e.getIndex(),a=e.getAttribute(`position`),o=i?i.count:a.count,s=[0,0,0],c=[`a`,`b`,`c`],l=[,,,],u=new Map,d=[];for(let e=0;e<o;e+=3){i?(s[0]=i.getX(e),s[1]=i.getX(e+1),s[2]=i.getX(e+2)):(s[0]=e,s[1]=e+1,s[2]=e+2);let{a:t,b:o,c:f}=na;if(t.fromBufferAttribute(a,s[0]),o.fromBufferAttribute(a,s[1]),f.fromBufferAttribute(a,s[2]),na.getNormal(ta),l[0]=`${Math.round(t.x*n)},${Math.round(t.y*n)},${Math.round(t.z*n)}`,l[1]=`${Math.round(o.x*n)},${Math.round(o.y*n)},${Math.round(o.z*n)}`,l[2]=`${Math.round(f.x*n)},${Math.round(f.y*n)},${Math.round(f.z*n)}`,l[0]!==l[1]&&l[1]!==l[2]&&l[2]!==l[0])for(let e=0;e<3;e++){let t=(e+1)%3,n=l[e],i=l[t],a=na[c[e]],o=na[c[t]],f=`${n}_${i}`,p=`${i}_${n}`,m=u.get(p);m?(ta.dot(m.normal)<=r&&(d.push(a.x,a.y,a.z),d.push(o.x,o.y,o.z)),u.set(p,null)):u.has(f)||u.set(f,{index0:s[e],index1:s[t],normal:ta.clone()})}}for(let e of u.values())if(e){let{index0:t,index1:n}=e;$i.fromBufferAttribute(a,t),ea.fromBufferAttribute(a,n),d.push($i.x,$i.y,$i.z),d.push(ea.x,ea.y,ea.z)}this.setAttribute(`position`,new _r(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},ia=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){B(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new U:new W);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new W,r=[],i=[],a=[],o=new W,s=new Zt;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new W)}i[0]=new W,a[0]=new W;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(ot(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(ot(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},aa=class extends ia{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new U){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},oa=class extends aa{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function sa(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var ca=new W,la=new W,ua=new sa,da=new sa,fa=new sa,pa=class extends ia{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new W){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1);let c,l;this.closed||o>0?c=r[(o-1)%i]:(la.subVectors(r[0],r[1]).add(r[0]),c=la);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(ca.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=ca),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),ua.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),da.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),fa.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(ua.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),da.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),fa.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(ua.calc(s),da.calc(s),fa.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new W().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function ma(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function ha(e,t){let n=1-e;return n*n*t}function ga(e,t){return 2*(1-e)*e*t}function _a(e,t){return e*e*t}function va(e,t,n,r){return ha(e,t)+ga(e,n)+_a(e,r)}function ya(e,t){let n=1-e;return n*n*n*t}function ba(e,t){let n=1-e;return 3*n*n*e*t}function xa(e,t){return 3*(1-e)*e*e*t}function Sa(e,t){return e*e*e*t}function Ca(e,t,n,r,i){return ya(e,t)+ba(e,n)+xa(e,r)+Sa(e,i)}var wa=class extends ia{constructor(e=new U,t=new U,n=new U,r=new U){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new U){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(Ca(e,r.x,i.x,a.x,o.x),Ca(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ta=class extends ia{constructor(e=new W,t=new W,n=new W,r=new W){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new W){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(Ca(e,r.x,i.x,a.x,o.x),Ca(e,r.y,i.y,a.y,o.y),Ca(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ea=class extends ia{constructor(e=new U,t=new U){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Da=class extends ia{constructor(e=new W,t=new W){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new W){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new W){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Oa=class extends ia{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(va(e,r.x,i.x,a.x),va(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ka=class extends ia{constructor(e=new W,t=new W,n=new W){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new W){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(va(e,r.x,i.x,a.x),va(e,r.y,i.y,a.y),va(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Aa=class extends ia{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new U){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(ma(o,s.x,c.x,l.x,u.x),ma(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new U().fromArray(n))}return this}},ja=Object.freeze({__proto__:null,ArcCurve:oa,CatmullRomCurve3:pa,CubicBezierCurve:wa,CubicBezierCurve3:Ta,EllipseCurve:aa,LineCurve:Ea,LineCurve3:Da,QuadraticBezierCurve:Oa,QuadraticBezierCurve3:ka,SplineCurve:Aa}),Ma=class extends ia{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new ja[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new ja[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},Na=class extends Ma{constructor(e){super(),this.type=`Path`,this.currentPoint=new U,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ea(this.currentPoint.clone(),new U(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new Oa(this.currentPoint.clone(),new U(e,t),new U(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new wa(this.currentPoint.clone(),new U(e,t),new U(n,r),new U(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new Aa([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new aa(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Pa=class extends Na{constructor(e){super(e),this.uuid=at(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new Na().fromJSON(n))}return this}};function Fa(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=Ia(e,0,i,n,!0),o=[];if(!a||a.next===a.prev)return o;let s,c,l;if(r&&(a=Ua(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return Ra(a,o,n,s,c,l,0),o}function Ia(e,t,n,r,i){let a;if(i===mo(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=uo(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=uo(i/r|0,e[i],e[i+1],a);return a&&no(a,a.next)&&(fo(a),a=a.next),a}function La(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(no(n,n.next)||to(n.prev,n,n.next)===0)){if(fo(n),n=t=n.prev,n===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function Ra(e,t,n,r,i,a,o){if(!e)return;!o&&a&&Ja(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?Ba(e,r,i,a):za(e))t.push(c.i,e.i,l.i),fo(e),e=l.next,s=l.next;else if(e=l,e===s){o?o===1?(e=Va(La(e),t),Ra(e,t,n,r,i,a,2)):o===2&&Ha(e,t,n,r,i,a):Ra(La(e),t,n,r,i,a,1);break}}}function za(e){let t=e.prev,n=e,r=e.next;if(to(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&$a(i,s,a,c,o,l,m.x,m.y)&&to(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Ba(e,t,n,r){let i=e.prev,a=e,o=e.next;if(to(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=Xa(p,m,t,n,r),v=Xa(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&$a(s,u,c,d,l,f,y.x,y.y)&&to(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&$a(s,u,c,d,l,f,b.x,b.y)&&to(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&$a(s,u,c,d,l,f,y.x,y.y)&&to(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&$a(s,u,c,d,l,f,b.x,b.y)&&to(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Va(e,t){let n=e;do{let r=n.prev,i=n.next.next;!no(r,i)&&ro(r,n,n.next,i)&&so(r,i)&&so(i,r)&&(t.push(r.i,n.i,i.i),fo(n),fo(n.next),n=e=i),n=n.next}while(n!==e);return La(n)}function Ha(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&eo(o,e)){let s=lo(o,e);o=La(o,o.next),s=La(s,s.next),Ra(o,t,n,r,i,a,0),Ra(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function Ua(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=Ia(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(Za(o))}i.sort(Wa);for(let e=0;e<i.length;e++)n=Ga(i[e],n);return n}function Wa(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y,n===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x))),n}function Ga(e,t){let n=Ka(e,t);if(!n)return t;let r=lo(n,e);return La(r,r.next),La(n,n.next)}function Ka(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(no(e,n))return n;do{if(no(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&Qa(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);so(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&qa(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function qa(e,t){return to(e.prev,e,t.prev)<0&&to(t.next,e,e.next)<0}function Ja(e,t,n,r){let i=e;do i.z===0&&(i.z=Xa(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,Ya(i)}function Ya(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ,o);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function Xa(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function Za(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function Qa(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function $a(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&Qa(e,t,n,r,i,a,o,s)}function eo(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!oo(e,t)&&(so(e,t)&&so(t,e)&&co(e,t)&&(to(e.prev,e,t.prev)||to(e,t.prev,t))||no(e,t)&&to(e.prev,e,e.next)>0&&to(t.prev,t,t.next)>0)}function to(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function no(e,t){return e.x===t.x&&e.y===t.y}function ro(e,t,n,r){let i=ao(to(e,t,n)),a=ao(to(e,t,r)),o=ao(to(n,r,e)),s=ao(to(n,r,t));return!!(i!==a&&o!==s||i===0&&io(e,n,t)||a===0&&io(e,r,t)||o===0&&io(n,e,r)||s===0&&io(n,t,r))}function io(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function ao(e){return e>0?1:e<0?-1:0}function oo(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&ro(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function so(e,t){return to(e.prev,e,e.next)<0?to(e,t,e.next)>=0&&to(e,e.prev,t)>=0:to(e,t,e.prev)<0||to(e,e.next,t)<0}function co(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function lo(e,t){let n=po(e.i,e.x,e.y),r=po(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function uo(e,t,n,r){let i=po(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function fo(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function po(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function mo(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var ho=class{static triangulate(e,t,n=2){return Fa(e,t,n)}},go=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];_o(e),vo(n,e);let a=e.length;t.forEach(_o);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,vo(n,t[e]);let o=ho.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function _o(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function vo(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var yo=class e extends kr{constructor(e=new Pa([new U(.5,.5),new U(-.5,.5),new U(-.5,-.5),new U(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new _r(r,3)),this.setAttribute(`uv`,new _r(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?bo:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new W,b=new W,x=new W}l||(p=0,u=0,d=0,f=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;if(!go.isClockWise(C)){C=C.reverse();for(let e=0,t=w.length;e<t;e++){let t=w[e];go.isClockWise(t)&&(w[e]=t.reverse())}}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||Xe(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new U(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new U(r/a,i/a)}let j=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(D[e],D[n],D[r]);let M=[],N,P=j.concat();for(let e=0,t=E;e<t;e++){let t=w[e];N=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),N[e]=A(t[e],t[r],t[i]);M.push(N),P=P.concat(N)}let ee;if(p===0)ee=go.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],j[t],a);ae(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];N=M[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],N[e],a);ae(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}ee=go.triangulateShape(e,t)}let F=ee.length,te=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],P[e],te):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),ae(x.x,x.y,x.z)):ae(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],P[t],te):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),ae(x.x,x.y,x.z)):ae(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],j[e],r);ae(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];N=M[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],N[e],r);_?ae(i.x,i.y+g[s-1].y,g[s-1].x+n):ae(i.x,i.y,c+n)}}}ne(),re();function ne(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<F;e++){let n=ee[e];oe(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<F;e++){let n=ee[e];oe(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<F;e++){let t=ee[e];oe(t[2],t[1],t[0])}for(let e=0;e<F;e++){let t=ee[e];oe(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)}function re(){let e=r.length/3,t=0;ie(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];ie(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}function ie(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);se(t+r+n,t+i+n,t+i+a,t+r+a)}}}function ae(e,t,n){a.push(e),a.push(t),a.push(n)}function oe(e,t,i){I(e),I(t),I(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);ce(o[0]),ce(o[1]),ce(o[2])}function se(e,t,i,a){I(e),I(t),I(a),I(t),I(i),I(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);ce(s[0]),ce(s[1]),ce(s[3]),ce(s[1]),ce(s[2]),ce(s[3])}function I(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function ce(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return xo(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new ja[i.type]().fromJSON(i)),new e(r,t.options)}},bo={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new U(a,o),new U(s,c),new U(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new U(o,1-c),new U(l,1-d),new U(f,1-m),new U(h,1-_)]:[new U(s,1-c),new U(u,1-d),new U(p,1-m),new U(g,1-_)]}};function xo(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var So=class e extends Zi{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Co=class e extends kr{constructor(e=[new U(0,-.5),new U(.5,0),new U(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=ot(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new W,d=new U,f=new W,p=new W,m=new W,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new _r(a,3)),this.setAttribute(`uv`,new _r(o,2)),this.setAttribute(`normal`,new _r(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},wo=class e extends Zi{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},To=class e extends kr{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new _r(p,3)),this.setAttribute(`normal`,new _r(m,3)),this.setAttribute(`uv`,new _r(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},Eo=class e extends kr{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new W,p=new U;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new _r(s,3)),this.setAttribute(`normal`,new _r(c,3)),this.setAttribute(`uv`,new _r(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},q=class e extends kr{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new W,d=new W,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new _r(p,3)),this.setAttribute(`normal`,new _r(m,3)),this.setAttribute(`uv`,new _r(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Do=class e extends kr{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new W,f=new W,p=new W;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new _r(c,3)),this.setAttribute(`normal`,new _r(l,3)),this.setAttribute(`uv`,new _r(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},Oo=class e extends kr{constructor(e=new ka(new W(-1,-1,0),new W(-1,1,0),new W(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new W,s=new W,c=new U,l=new W,u=[],d=[],f=[],p=[];m(),this.setIndex(p),this.setAttribute(`position`,new _r(u,3)),this.setAttribute(`normal`,new _r(d,3)),this.setAttribute(`uv`,new _r(f,2));function m(){for(let e=0;e<t;e++)h(e);h(i===!1?t:0),_(),g()}function h(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}function g(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}function _(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new ja[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function ko(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(jo(i))i.isRenderTargetTexture?(B(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(jo(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function Ao(e){let t={};for(let n=0;n<e.length;n++){let r=ko(e[n]);for(let e in r)t[e]=r[e]}return t}function jo(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Mo(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function No(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ft.workingColorSpace}var Po={clone:ko,merge:Ao},Fo=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Io=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Lo=class extends zr{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Fo,this.fragmentShader=Io,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ko(e.uniforms),this.uniformsGroups=Mo(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new Mn().setHex(r.value);break;case`v2`:this.uniforms[n].value=new U().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new W().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new Kt().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new At().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new Zt().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ro=class extends Lo{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},zo=class extends zr{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:``},this.type=`MeshToonMaterial`,this.color=new Mn(0xffffff),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Mn(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new U(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Bo=class extends zr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Ie,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Vo=class extends zr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ho(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Uo(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Wo=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Go=class extends Wo{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Pe,endingEnd:Pe}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Fe:i=e,o=2*t-n;break;case R:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Fe:a=e,s=2*n-t;break;case R:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Ko=class extends Wo{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},qo=class extends Wo{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Jo=class extends Wo{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=Zo(n,t,g,y,r);i[p]=Yo(x,o,_,b,m)}return i}};function Yo(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function Xo(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function Zo(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=Yo(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=Xo(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Qo=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Ho(t,this.TimeBufferType),this.values=Ho(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ho(e.times,Array),values:Ho(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),Uo(e.settings)&&(n.settings={inTangents:Ho(e.settings.inTangents,Array),outTangents:Ho(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new qo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ko(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Go(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Jo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case je:t=this.InterpolantFactoryMethodDiscrete;break;case Me:t=this.InterpolantFactoryMethodLinear;break;case L:t=this.InterpolantFactoryMethodSmooth;break;case Ne:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return B(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return je;case this.InterpolantFactoryMethodLinear:return Me;case this.InterpolantFactoryMethodSmooth:return L;case this.InterpolantFactoryMethodBezier:return Ne}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Uo(this.settings)&&($o(this.settings.inTangents,e),$o(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Uo(this.settings)&&(es(this.settings.inTangents,e),es(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Xe(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(Xe(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){Xe(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){Xe(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&We(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){Xe(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===L,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,Uo(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function $o(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function es(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Qo.prototype.ValueTypeName=``,Qo.prototype.TimeBufferType=Float32Array,Qo.prototype.ValueBufferType=Float32Array,Qo.prototype.DefaultInterpolation=Me;var ts=class extends Qo{constructor(e,t,n){super(e,t,n)}};ts.prototype.ValueTypeName=`bool`,ts.prototype.ValueBufferType=Array,ts.prototype.DefaultInterpolation=je,ts.prototype.InterpolantFactoryMethodLinear=void 0,ts.prototype.InterpolantFactoryMethodSmooth=void 0;var ns=class extends Qo{constructor(e,t,n,r){super(e,t,n,r)}};ns.prototype.ValueTypeName=`color`;var rs=class extends Qo{constructor(e,t,n,r){super(e,t,n,r)}};rs.prototype.ValueTypeName=`number`;var is=class extends Wo{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)Dt.slerpFlat(i,0,a,c-o,a,c,s);return i}},as=class extends Qo{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new is(this.times,this.values,this.getValueSize(),e)}};as.prototype.ValueTypeName=`quaternion`,as.prototype.InterpolantFactoryMethodSmooth=void 0;var os=class extends Qo{constructor(e,t,n){super(e,t,n)}};os.prototype.ValueTypeName=`string`,os.prototype.ValueBufferType=Array,os.prototype.DefaultInterpolation=je,os.prototype.InterpolantFactoryMethodLinear=void 0,os.prototype.InterpolantFactoryMethodSmooth=void 0;var ss=class extends Qo{constructor(e,t,n,r){super(e,t,n,r)}};ss.prototype.ValueTypeName=`vector`;var cs=class extends Tn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new Mn(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ls=class extends cs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(Tn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Mn(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},us=new Zt,ds=new W,fs=new W,ps=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new U(512,512),this.mapType=l,this.map=null,this.mapPass=null,this.matrix=new Zt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ti,this._frameExtents=new U(1,1),this._viewportCount=1,this._viewports=[new Kt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;ds.setFromMatrixPosition(e.matrixWorld),t.position.copy(ds),fs.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(fs),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){us.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(us,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(us)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ms=new W,hs=new Dt,gs=new W,_s=class extends Tn{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new Zt,this.projectionMatrix=new Zt,this.projectionMatrixInverse=new Zt,this.coordinateSystem=He,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ms,hs,gs),gs.x===1&&gs.y===1&&gs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ms,hs,gs.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(ms,hs,gs),gs.x===1&&gs.y===1&&gs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ms,hs,gs.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},vs=new W,ys=new U,bs=new U,xs=class extends _s{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=it*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(rt*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return it*2*Math.atan(Math.tan(rt*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){vs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(vs.x,vs.y).multiplyScalar(-e/vs.z),vs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(vs.x,vs.y).multiplyScalar(-e/vs.z)}getViewSize(e,t){return this.getViewBounds(e,ys,bs),t.subVectors(bs,ys)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(rt*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ss=class extends ps{constructor(){super(new xs(90,1,.5,500)),this.isPointLightShadow=!0}},Cs=class extends cs{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new Ss}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},ws=class extends _s{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ts=class extends ps{constructor(){super(new ws(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Es=class extends cs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(Tn.DEFAULT_UP),this.updateMatrix(),this.target=new Tn,this.shadow=new Ts}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Ds=-90,Os=1,ks=class extends Tn{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new xs(Ds,Os,e,t);r.layers=this.layers,this.add(r);let i=new xs(Ds,Os,e,t);i.layers=this.layers,this.add(i);let a=new xs(Ds,Os,e,t);a.layers=this.layers,this.add(a);let o=new xs(Ds,Os,e,t);o.layers=this.layers,this.add(o);let s=new xs(Ds,Os,e,t);s.layers=this.layers,this.add(s);let c=new xs(Ds,Os,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},As=class extends xs{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},js=`\\[\\]\\.:\\/`,Ms=RegExp(`[\\[\\]\\.:\\/]`,`g`),Ns=`[^\\[\\]\\.:\\/]`,Ps=`[^`+js.replace(`\\.`,``)+`]`,Fs=`((?:WC+[\\/:])*)`.replace(`WC`,Ns),Is=`(WCOD+)?`.replace(`WCOD`,Ps),Ls=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Ns),Rs=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Ns),zs=RegExp(`^`+Fs+Is+Ls+Rs+`$`),Bs=[`material`,`materials`,`bones`,`map`],Vs=class{constructor(e,t,n){let r=n||Hs.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Hs=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Ms,``)}static parseTrackName(e){let t=zs.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Bs.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){B(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){Xe(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){Xe(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){Xe(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){Xe(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){Xe(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){Xe(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){Xe(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){Xe(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){Xe(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){Xe(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Hs.Composite=Vs,Hs.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Hs.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Hs.prototype.GetterByBindingType=[Hs.prototype._getValue_direct,Hs.prototype._getValue_array,Hs.prototype._getValue_arrayElement,Hs.prototype._getValue_toArray],Hs.prototype.SetterByBindingTypeAndVersioning=[[Hs.prototype._setValue_direct,Hs.prototype._setValue_direct_setNeedsUpdate,Hs.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Hs.prototype._setValue_array,Hs.prototype._setValue_array_setNeedsUpdate,Hs.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Hs.prototype._setValue_arrayElement,Hs.prototype._setValue_arrayElement_setNeedsUpdate,Hs.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Hs.prototype._setValue_fromArray,Hs.prototype._setValue_fromArray_setNeedsUpdate,Hs.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};var Us=class extends et{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function Ws(e,t,n,r){let i=Gs(r);switch(n){case S:return e*t;case D:case O:return e*t/i.components*i.byteLength;case k:case A:return e*t*2/i.components*i.byteLength;case C:return e*t*3/i.components*i.byteLength;case w:case j:return e*t*4/i.components*i.byteLength;case M:case N:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case P:case ee:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case te:case re:return Math.max(e,16)*Math.max(t,8)/4;case F:case ne:return Math.max(e,8)*Math.max(t,8)/2;case ie:case ae:case se:case I:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case oe:case ce:case le:case ue:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case de:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case fe:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case pe:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case me:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case he:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ge:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case _e:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case ve:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case ye:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case be:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case xe:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Se:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Ce:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case we:case Te:case Ee:return Math.ceil(e/4)*Math.ceil(t/4)*16;case De:case Oe:return Math.ceil(e/4)*Math.ceil(t/4)*8;case ke:case Ae:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Gs(e){switch(e){case l:case u:return{byteLength:1,components:1};case f:case d:case g:return{byteLength:2,components:1};case _:case v:return{byteLength:2,components:4};case m:case p:case h:return{byteLength:4,components:1};case b:case x:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?B(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function Ks(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function qs(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var Js={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
}`,lights_fragment_begin:`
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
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
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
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
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},J={common:{diffuse:{value:new Mn(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new At},alphaMap:{value:null},alphaMapTransform:{value:new At},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new At}},envmap:{envMap:{value:null},envMapRotation:{value:new At},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new At}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new At}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new At},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new At},normalScale:{value:new U(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new At},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new At}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new At}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new At}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Mn(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Mn(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new At},alphaTest:{value:0},uvTransform:{value:new At}},sprite:{diffuse:{value:new Mn(0xffffff)},opacity:{value:1},center:{value:new U(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new At},alphaMap:{value:null},alphaMapTransform:{value:new At},alphaTest:{value:0}}},Ys={basic:{uniforms:Ao([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.fog]),vertexShader:Js.meshbasic_vert,fragmentShader:Js.meshbasic_frag},lambert:{uniforms:Ao([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new Mn(0)},envMapIntensity:{value:1}}]),vertexShader:Js.meshlambert_vert,fragmentShader:Js.meshlambert_frag},phong:{uniforms:Ao([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new Mn(0)},specular:{value:new Mn(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Js.meshphong_vert,fragmentShader:Js.meshphong_frag},standard:{uniforms:Ao([J.common,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.roughnessmap,J.metalnessmap,J.fog,J.lights,{emissive:{value:new Mn(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Js.meshphysical_vert,fragmentShader:Js.meshphysical_frag},toon:{uniforms:Ao([J.common,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.gradientmap,J.fog,J.lights,{emissive:{value:new Mn(0)}}]),vertexShader:Js.meshtoon_vert,fragmentShader:Js.meshtoon_frag},matcap:{uniforms:Ao([J.common,J.bumpmap,J.normalmap,J.displacementmap,J.fog,{matcap:{value:null}}]),vertexShader:Js.meshmatcap_vert,fragmentShader:Js.meshmatcap_frag},points:{uniforms:Ao([J.points,J.fog]),vertexShader:Js.points_vert,fragmentShader:Js.points_frag},dashed:{uniforms:Ao([J.common,J.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Js.linedashed_vert,fragmentShader:Js.linedashed_frag},depth:{uniforms:Ao([J.common,J.displacementmap]),vertexShader:Js.depth_vert,fragmentShader:Js.depth_frag},normal:{uniforms:Ao([J.common,J.bumpmap,J.normalmap,J.displacementmap,{opacity:{value:1}}]),vertexShader:Js.meshnormal_vert,fragmentShader:Js.meshnormal_frag},sprite:{uniforms:Ao([J.sprite,J.fog]),vertexShader:Js.sprite_vert,fragmentShader:Js.sprite_frag},background:{uniforms:{uvTransform:{value:new At},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Js.background_vert,fragmentShader:Js.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new At}},vertexShader:Js.backgroundCube_vert,fragmentShader:Js.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Js.cube_vert,fragmentShader:Js.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Js.equirect_vert,fragmentShader:Js.equirect_frag},distance:{uniforms:Ao([J.common,J.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Js.distance_vert,fragmentShader:Js.distance_frag},shadow:{uniforms:Ao([J.lights,J.fog,{color:{value:new Mn(0)},opacity:{value:1}}]),vertexShader:Js.shadow_vert,fragmentShader:Js.shadow_frag}};Ys.physical={uniforms:Ao([Ys.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new At},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new At},clearcoatNormalScale:{value:new U(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new At},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new At},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new At},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new At},sheen:{value:0},sheenColor:{value:new Mn(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new At},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new At},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new At},transmissionSamplerSize:{value:new U},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new At},attenuationDistance:{value:0},attenuationColor:{value:new Mn(0)},specularColor:{value:new Mn(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new At},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new At},anisotropyVector:{value:new U},anisotropyMap:{value:null},anisotropyMapTransform:{value:new At}}]),vertexShader:Js.meshphysical_vert,fragmentShader:Js.meshphysical_frag};var Xs={r:0,b:0,g:0},Zs=new Zt,Qs=new At;Qs.set(-1,0,0,0,1,0,0,0,1);function $s(e,t,n,r,i,a){let o=new Mn(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new K(new Ki(1,1,1),new Lo({name:`BackgroundCubeMaterial`,uniforms:ko(Ys.backgroundCube.uniforms),vertexShader:Ys.backgroundCube.vertexShader,fragmentShader:Ys.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Zs.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Qs),l.material.toneMapped=Ft.getTransfer(i.colorSpace)!==ze,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new K(new To(2,2),new Lo({name:`BackgroundMaterial`,uniforms:ko(Ys.background.uniforms),vertexShader:Ys.background.vertexShader,fragmentShader:Ys.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Ft.getTransfer(i.colorSpace)!==ze,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(Xs,No(e)),n.buffers.color.setClear(Xs.r,Xs.g,Xs.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function ec(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function tc(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function nc(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(B(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&B(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&B(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function rc(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Lr,s=new At,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var ic=class extends Jt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Vi(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ki(5,5,5),i=new Lo({name:`CubemapFromEquirect`,uniforms:ko(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new K(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=o),new ks(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},ac=256,oc=3,sc=20,cc=256,lc=16,uc=3,dc=new W,fc=new Mn,pc=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ks(1,10,null),this._boxMesh=new K(new Ki(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=dc}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(fc));let h=new ks(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ac,St(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?ac:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=mc(e,!1,!1),n=Math.log2(e)-oc;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=mc(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=bc()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=yc()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=gc(),this._integrationMaterial=_c());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/lc);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-uc)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(cc*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=vc());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function mc(e,t,n){return new ic(e,{minFilter:c,generateMipmaps:t,type:g,colorSpace:Re,depthBuffer:n})}function hc(e,t,n){return new Lo({name:e,uniforms:t,vertexShader:Js.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function gc(){return hc(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${cc}u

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
	`)}function _c(){return hc(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:lc}},`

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
	`)}function vc(){return hc(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${sc}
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
	`)}function yc(){return hc(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function bc(){return hc(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function xc(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new ic(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new pc(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new pc(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function Sc(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Ze(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Cc(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?gr:hr)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function wc(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function Tc(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:Xe(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Ec(e,t,n){let r=new WeakMap,i=new Kt;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let g=new Float32Array(p*m*4*u),_=new Yt(g,p,m,u);_.type=h,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new U(p,m)},r.set(o,d);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function Dc(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var Oc={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function kc(e,t,n,r,i,a){let o=new Jt(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new kr;u.setAttribute(`position`,new _r([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new _r([0,2,0,0,2,0],2));let d=new Ro({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new K(u,d),p=new ws(-1,1,1,-1,0,1),m=null,h=null,_=!1,v,b=null,x=[],S=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new Jt(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}),c=new Jt(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new Ui(t,n),a===!0&&(l.format=E,l.type=y)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(_||e.toneMapping===0&&x.length===0)return!1;if(b=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e,t){e.toneMapping=v,_=!0;let n=o,r=s;for(let i=0;i<x.length;i++){let a=x[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},Ft.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=Oc[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(b),e.render(f,p),b=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var Ac=new Gt,jc=new Ui(1,1),Mc=new Wi(1),Nc=new Yt,Pc=new Xt,Fc=new Vi,Ic=[],Lc=[],Rc=new Float32Array(16),zc=new Float32Array(9),Bc=new Float32Array(4);function Vc(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Ic[i];if(a===void 0&&(a=new Float32Array(i),Ic[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Hc(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Uc(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Wc(e,t){let n=Lc[t];n===void 0&&(n=new Int32Array(t),Lc[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Gc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Kc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Hc(n,t))return;e.uniform2fv(this.addr,t),Uc(n,t)}}function qc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Hc(n,t))return;e.uniform3fv(this.addr,t),Uc(n,t)}}function Jc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Hc(n,t))return;e.uniform4fv(this.addr,t),Uc(n,t)}}function Yc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Hc(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Uc(n,t)}else{if(Hc(n,r))return;Bc.set(r),e.uniformMatrix2fv(this.addr,!1,Bc),Uc(n,r)}}function Xc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Hc(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Uc(n,t)}else{if(Hc(n,r))return;zc.set(r),e.uniformMatrix3fv(this.addr,!1,zc),Uc(n,r)}}function Zc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Hc(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Uc(n,t)}else{if(Hc(n,r))return;Rc.set(r),e.uniformMatrix4fv(this.addr,!1,Rc),Uc(n,r)}}function Qc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function $c(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Hc(n,t))return;e.uniform2iv(this.addr,t),Uc(n,t)}}function el(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Hc(n,t))return;e.uniform3iv(this.addr,t),Uc(n,t)}}function tl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Hc(n,t))return;e.uniform4iv(this.addr,t),Uc(n,t)}}function nl(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function rl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Hc(n,t))return;e.uniform2uiv(this.addr,t),Uc(n,t)}}function il(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Hc(n,t))return;e.uniform3uiv(this.addr,t),Uc(n,t)}}function al(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Hc(n,t))return;e.uniform4uiv(this.addr,t),Uc(n,t)}}function ol(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function sl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?ol(jc):Ac,n.setTexture2D(t||a,i)}function cl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Pc,i)}function ll(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?ol(Mc):Fc,n.setTextureCube(t||a,i)}function ul(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Nc,i)}function dl(e){switch(e){case 5126:return Gc;case 35664:return Kc;case 35665:return qc;case 35666:return Jc;case 35674:return Yc;case 35675:return Xc;case 35676:return Zc;case 5124:case 35670:return Qc;case 35667:case 35671:return $c;case 35668:case 35672:return el;case 35669:case 35673:return tl;case 5125:return nl;case 36294:return rl;case 36295:return il;case 36296:return al;case 35678:case 36198:case 36298:case 36306:case 35682:return sl;case 35679:case 36299:case 36307:return cl;case 35680:case 36300:case 36308:case 36293:return ll;case 36289:case 36303:case 36311:case 36292:return ul}}function fl(e,t){e.uniform1fv(this.addr,t)}function pl(e,t){let n=Vc(t,this.size,2);e.uniform2fv(this.addr,n)}function ml(e,t){let n=Vc(t,this.size,3);e.uniform3fv(this.addr,n)}function hl(e,t){let n=Vc(t,this.size,4);e.uniform4fv(this.addr,n)}function gl(e,t){let n=Vc(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function _l(e,t){let n=Vc(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function vl(e,t){let n=Vc(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function yl(e,t){e.uniform1iv(this.addr,t)}function bl(e,t){e.uniform2iv(this.addr,t)}function xl(e,t){e.uniform3iv(this.addr,t)}function Sl(e,t){e.uniform4iv(this.addr,t)}function Cl(e,t){e.uniform1uiv(this.addr,t)}function wl(e,t){e.uniform2uiv(this.addr,t)}function Tl(e,t){e.uniform3uiv(this.addr,t)}function El(e,t){e.uniform4uiv(this.addr,t)}function Dl(e,t,n){let r=this.cache,i=t.length,a=Wc(n,i);Hc(r,a)||(e.uniform1iv(this.addr,a),Uc(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?ol(jc):Ac;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Ol(e,t,n){let r=this.cache,i=t.length,a=Wc(n,i);Hc(r,a)||(e.uniform1iv(this.addr,a),Uc(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Pc,a[e])}function kl(e,t,n){let r=this.cache,i=t.length,a=Wc(n,i);Hc(r,a)||(e.uniform1iv(this.addr,a),Uc(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?ol(Mc):Fc;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function Al(e,t,n){let r=this.cache,i=t.length,a=Wc(n,i);Hc(r,a)||(e.uniform1iv(this.addr,a),Uc(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Nc,a[e])}function jl(e){switch(e){case 5126:return fl;case 35664:return pl;case 35665:return ml;case 35666:return hl;case 35674:return gl;case 35675:return _l;case 35676:return vl;case 5124:case 35670:return yl;case 35667:case 35671:return bl;case 35668:case 35672:return xl;case 35669:case 35673:return Sl;case 5125:return Cl;case 36294:return wl;case 36295:return Tl;case 36296:return El;case 35678:case 36198:case 36298:case 36306:case 35682:return Dl;case 35679:case 36299:case 36307:return Ol;case 35680:case 36300:case 36308:case 36293:return kl;case 36289:case 36303:case 36311:case 36292:return Al}}var Ml=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=dl(t.type)}},Nl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=jl(t.type)}},Pl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Fl=/(\w+)(\])?(\[|\.)?/g;function Il(e,t){e.seq.push(t),e.map[t.id]=t}function Ll(e,t,n){let r=e.name,i=r.length;for(Fl.lastIndex=0;;){let a=Fl.exec(r),o=Fl.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Il(n,l===void 0?new Ml(s,e,t):new Nl(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Pl(s),Il(n,e)),n=e}}}var Rl=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Ll(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function zl(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Bl=37297,Vl=0;function Hl(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Ul=new At;function Wl(e){Ft._getMatrix(Ul,Ft.workingColorSpace,e);let t=`mat3( ${Ul.elements.map(e=>e.toFixed(4))} )`;switch(Ft.getTransfer(e)){case z:return[t,`LinearTransferOETF`];case ze:return[t,`sRGBTransferOETF`];default:return B(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Gl(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Hl(e.getShaderSource(t),r)}return i}function Kl(e,t){let n=Wl(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var ql={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function Jl(e,t){let n=ql[t];return n===void 0?(B(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var Yl=new W;function Xl(){return Ft.getLuminanceCoefficients(Yl),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Yl.x.toFixed(4)}, ${Yl.y.toFixed(4)}, ${Yl.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Zl(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(eu).join(`
`)}function Ql(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function $l(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function eu(e){return e!==``}function tu(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function nu(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ru=/^[ \t]*#include +<([\w\d./]+)>/gm;function iu(e){return e.replace(ru,au)}function au(e,t){let n=Js[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return iu(n)}var ou=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function su(e){return e.replace(ou,cu)}function cu(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function lu(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var uu={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function du(e){return uu[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var fu={302:`ENVMAP_MODE_REFRACTION`};function pu(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:fu[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var mu={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function hu(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:mu[e.combine]||`ENVMAP_BLENDING_NONE`}function gu(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=du(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=pu(n),d=hu(n),f=Zl(n),p=Ql(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(eu).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(eu).join(`
`),g.length>0&&(g+=`
`)):(h=[lu(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(eu).join(`
`),g=[lu(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Js.tonemapping_pars_fragment,n.toneMapping===0?``:Jl(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Js.colorspace_pars_fragment,Kl(`linearToOutputTexel`,n.outputColorSpace),Xl(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(eu).join(`
`)),o=iu(o),o=tu(o,n),o=nu(o,n),s=iu(s),s=tu(s,n),s=nu(s,n),o=su(o),s=su(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=zl(i,i.VERTEX_SHADER,v),x=zl(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=Gl(i,b,`vertex`),n=Gl(i,x,`fragment`);Xe(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):B(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new Rl(i,m),w=$l(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,Bl)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Vl++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var _u=0,vu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new yu(e),t.set(e,n)),n}},yu=class{constructor(e){this.id=_u++,this.code=e,this.usedTimes=0}};function bu(e){return e===1030||e===37490||e===36285}function xu(e,t,n,r,i,a){let o=new ln,s=new vu,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&B(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=Ys[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,N=m.isBatchedMesh===!0,P=!!i.map,ee=!!i.matcap,F=!!b,te=F&&b.isPMREMTexture===!0,ne=!!i.aoMap,re=!!i.lightMap,ie=!!i.bumpMap&&i.wireframe===!1,ae=!!i.normalMap,oe=!!i.displacementMap,se=!!i.emissiveMap,I=!!i.metalnessMap,ce=!!i.roughnessMap,le=i.anisotropy>0,ue=i.clearcoat>0,de=i.diffuseRoughness>0,fe=i.dispersion>0,pe=i.retroreflectivity>0,me=i.iridescence>0,he=i.sheen>0,ge=i.transmission>0,_e=le&&!!i.anisotropyMap,ve=ue&&!!i.clearcoatMap,ye=ue&&!!i.clearcoatNormalMap,be=ue&&!!i.clearcoatRoughnessMap,xe=de&&!!i.diffuseRoughnessMap,Se=me&&!!i.iridescenceMap,Ce=me&&!!i.iridescenceThicknessMap,we=he&&!!i.sheenColorMap,Te=he&&!!i.sheenRoughnessMap,Ee=!!i.specularMap,De=!!i.specularColorMap,Oe=!!i.specularIntensityMap,ke=ge&&!!i.transmissionMap,Ae=ge&&!!i.thicknessMap,je=!!i.gradientMap,Me=!!i.alphaMap,L=i.alphaTest>0,Ne=!!i.alphaHash,Pe=!!i.extensions,Fe=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Fe=e.toneMapping);let R=te?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Ie={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:N,batchingColor:N&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Ft.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:P,matcap:ee,envMap:F,envMapMode:F&&b.mapping,envMapPMREM:te,envMapMaxLod:te?R.length-1:null,envMapSize:te?R[0].width:null,aoMap:ne,lightMap:re,bumpMap:ie,normalMap:ae,displacementMap:oe,emissiveMap:se,normalMapObjectSpace:ae&&i.normalMapType===1,normalMapTangentSpace:ae&&i.normalMapType===0,packedNormalMap:ae&&i.normalMapType===0&&bu(i.normalMap.format),metalnessMap:I,roughnessMap:ce,anisotropy:le,anisotropyMap:_e,clearcoat:ue,clearcoatMap:ve,clearcoatNormalMap:ye,clearcoatRoughnessMap:be,diffuseRoughness:de,diffuseRoughnessMap:xe,dispersion:fe,retroreflection:pe,iridescence:me,iridescenceMap:Se,iridescenceThicknessMap:Ce,sheen:he,sheenColorMap:we,sheenRoughnessMap:Te,specularMap:Ee,specularColorMap:De,specularIntensityMap:Oe,transmission:ge,transmissionMap:ke,thicknessMap:Ae,gradientMap:je,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Me,alphaTest:L,alphaHash:Ne,combine:i.combine,mapUv:P&&p(i.map.channel),aoMapUv:ne&&p(i.aoMap.channel),lightMapUv:re&&p(i.lightMap.channel),bumpMapUv:ie&&p(i.bumpMap.channel),normalMapUv:ae&&p(i.normalMap.channel),displacementMapUv:oe&&p(i.displacementMap.channel),emissiveMapUv:se&&p(i.emissiveMap.channel),metalnessMapUv:I&&p(i.metalnessMap.channel),roughnessMapUv:ce&&p(i.roughnessMap.channel),anisotropyMapUv:_e&&p(i.anisotropyMap.channel),clearcoatMapUv:ve&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:ye&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:be&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:xe&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Se&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Ce&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:we&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Te&&p(i.sheenRoughnessMap.channel),specularMapUv:Ee&&p(i.specularMap.channel),specularColorMapUv:De&&p(i.specularColorMap.channel),specularIntensityMapUv:Oe&&p(i.specularIntensityMap.channel),transmissionMapUv:ke&&p(i.transmissionMap.channel),thicknessMapUv:Ae&&p(i.thicknessMap.channel),alphaMapUv:Me&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(ae||le),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(P||Me),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&ae===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Fe,decodeVideoTexture:P&&i.map.isVideoTexture===!0&&Ft.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:se&&i.emissiveMap.isVideoTexture===!0&&Ft.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Pe&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Pe&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Ie.vertexUv1s=c.has(1),Ie.vertexUv2s=c.has(2),Ie.vertexUv3s=c.has(3),c.clear(),Ie}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=Ys[t];n=Po.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new gu(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function Su(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function Cu(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function wu(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Tu(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||Cu),r.length>1&&r.sort(t||wu),i.length>1&&i.sort(t||wu)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function Eu(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new Tu,e.set(t,[i])):n>=r.length?(i=new Tu,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function Du(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new W,color:new Mn};break;case`SpotLight`:n={position:new W,direction:new W,color:new Mn,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new W,color:new Mn,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new W,skyColor:new Mn,groundColor:new Mn};break;case`RectAreaLight`:n={color:new Mn,position:new W,halfWidth:new W,halfHeight:new W}}return e[t.id]=n,n}}}function Ou(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new U};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new U,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var ku=0;function Au(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function ju(e){let t=new Du,n=Ou(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new W);let i=new W,a=new Zt,o=new Zt;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(Au);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=J.LTC_FLOAT_1,r.rectAreaLTC2=J.LTC_FLOAT_2):(r.rectAreaLTC1=J.LTC_HALF_1,r.rectAreaLTC2=J.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=ku++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function Mu(e){let t=new ju(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function Nu(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Mu(e),t.set(n,[a])):r>=i.length?(a=new Mu(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var Pu=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Fu=`uniform sampler2D shadow_pass;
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
}`,Iu=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],Lu=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],Ru=new Zt,zu=new W,Bu=new W;function Vu(e,t,n){let i=new Ti,a=new U,s=new U,c=new Kt,l=new Bo,u=new Vo,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},_=new Lo({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new U},radius:{value:4}},vertexShader:Pu,fragmentShader:Fu}),v=_.clone();v.defines.HORIZONTAL_PASS=1;let y=new kr;y.setAttribute(`position`,new mr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new K(y,_),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(B(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.state;_.setBlending(0),_.buffers.depth.getReversed()===!0?_.buffers.color.setClear(0,0,0,0):_.buffers.color.setClear(1,1,1,1),_.buffers.depth.setTest(!0),_.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){B(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),s.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(s.x=Math.floor(f/y.x),a.x=s.x*y.x,p.mapSize.x=s.x),a.y>f&&(s.y=Math.floor(f/y.y),a.y=s.y*y.y,p.mapSize.y=s.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){B(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new Jt(a.x,a.y,{format:k,type:g,minFilter:o,magFilter:o,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new Ui(a.x,a.y,h),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=T,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r}else d.isPointLight?(p.map=new ic(a.x),p.map.depthTexture=new Wi(a.x,m)):(p.map=new Jt(a.x,a.y),p.map.depthTexture=new Ui(a.x,a.y,m)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=T,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=o,p.map.depthTexture.magFilter=o):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let r=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),zu.setFromMatrixPosition(d.matrixWorld),e.position.copy(zu),Bu.copy(e.position),Bu.add(Iu[t]),e.up.copy(Lu[t]),e.lookAt(Bu),e.updateMatrixWorld(),n.makeTranslation(-zu.x,-zu.y,-zu.z),Ru.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(Ru,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(s.x*n.x,s.y*n.y,s.x*n.z,s.y*n.w),_.viewport(c)}i=p.getFrustum(t),E(n,l,r,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);_.defines.VSM_SAMPLES!==n.blurSamples&&(_.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,_.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new Jt(a.x,a.y,{format:k,type:g}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),_.uniforms.shadow_pass.value=n.map.depthTexture,_.uniforms.resolution.value.set(n.map.width,n.map.height),_.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,_,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function E(n,r,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(i))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let i=t.update(n),s=n.material;if(Array.isArray(s)){let t=i.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,r,a,i,t,u),e.renderBufferDirect(a,null,i,t,n,u),n.onAfterShadow(e,n,r,a,i,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,r,a,i,t,null),e.renderBufferDirect(a,null,i,t,n,null),n.onAfterShadow(e,n,r,a,i,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)E(l[e],r,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Hu(e,t){function n(){let t=!1,n=new Kt,r=null,i=new Kt(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?I(e.DEPTH_TEST):ce(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=$e[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?I(e.STENCIL_TEST):ce(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new Mn(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,M=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,P=0,ee=e.getParameter(e.VERSION);ee.indexOf(`WebGL`)===-1?ee.indexOf(`OpenGL ES`)!==-1&&(P=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),N=P>=2):(P=parseFloat(/^WebGL (\d)/.exec(ee)[1]),N=P>=1);let F=null,te={},ne=e.getParameter(e.SCISSOR_BOX),re=e.getParameter(e.VIEWPORT),ie=new Kt().fromArray(ne),ae=new Kt().fromArray(re);function oe(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let se={};se[e.TEXTURE_2D]=oe(e.TEXTURE_2D,e.TEXTURE_2D,1),se[e.TEXTURE_CUBE_MAP]=oe(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[e.TEXTURE_2D_ARRAY]=oe(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),se[e.TEXTURE_3D]=oe(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),I(e.DEPTH_TEST),o.setFunc(3),ge(!1),_e(1),I(e.CULL_FACE),me(0);function I(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function ce(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function le(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function ue(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function de(t){return h!==t&&(e.useProgram(t),h=t,!0)}let fe={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};fe[103]=e.MIN,fe[104]=e.MAX;let pe={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function me(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(ce(e.BLEND),g=!1);else if(g===!1&&(I(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Xe(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:Xe(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:Xe(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:Xe(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(fe[n],fe[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(pe[r],pe[i],pe[o],pe[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function he(t,n){t.side===2?ce(e.CULL_FACE):I(e.CULL_FACE);let r=t.side===1;n&&(r=!r),ge(r),t.blending===1&&t.transparent===!1?me(0):me(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ye(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?I(e.SAMPLE_ALPHA_TO_COVERAGE):ce(e.SAMPLE_ALPHA_TO_COVERAGE)}function ge(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function _e(t){t===0?ce(e.CULL_FACE):(I(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function ve(t){t!==k&&(N&&e.lineWidth(t),k=t)}function ye(t,n,r){t?(I(e.POLYGON_OFFSET_FILL),(A!==n||j!==r)&&(A=n,j=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):ce(e.POLYGON_OFFSET_FILL)}function be(t){t?I(e.SCISSOR_TEST):ce(e.SCISSOR_TEST)}function xe(t){t===void 0&&(t=e.TEXTURE0+M-1),F!==t&&(e.activeTexture(t),F=t)}function Se(t,n,r){r===void 0&&(r=F===null?e.TEXTURE0+M-1:F);let i=te[r];i===void 0&&(i={type:void 0,texture:void 0},te[r]=i),(i.type!==t||i.texture!==n)&&(F!==r&&(e.activeTexture(r),F=r),e.bindTexture(t,n||se[t]),i.type=t,i.texture=n)}function Ce(){let t=te[F];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function we(){try{e.compressedTexImage2D(...arguments)}catch(e){Xe(`WebGLState:`,e)}}function Te(){try{e.compressedTexImage3D(...arguments)}catch(e){Xe(`WebGLState:`,e)}}function Ee(){try{e.texSubImage2D(...arguments)}catch(e){Xe(`WebGLState:`,e)}}function De(){try{e.texSubImage3D(...arguments)}catch(e){Xe(`WebGLState:`,e)}}function Oe(){try{e.compressedTexSubImage2D(...arguments)}catch(e){Xe(`WebGLState:`,e)}}function ke(){try{e.compressedTexSubImage3D(...arguments)}catch(e){Xe(`WebGLState:`,e)}}function Ae(){try{e.texStorage2D(...arguments)}catch(e){Xe(`WebGLState:`,e)}}function je(){try{e.texStorage3D(...arguments)}catch(e){Xe(`WebGLState:`,e)}}function Me(){try{e.texImage2D(...arguments)}catch(e){Xe(`WebGLState:`,e)}}function L(){try{e.texImage3D(...arguments)}catch(e){Xe(`WebGLState:`,e)}}function Ne(t){return d[t]===void 0?e.getParameter(t):d[t]}function Pe(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Fe(t){ie.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ie.copy(t))}function R(t){ae.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ae.copy(t))}function Ie(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function Le(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function Re(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},F=null,te={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new Mn(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,ie.set(0,0,e.canvas.width,e.canvas.height),ae.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:I,disable:ce,bindFramebuffer:le,drawBuffers:ue,useProgram:de,setBlending:me,setMaterial:he,setFlipSided:ge,setCullFace:_e,setLineWidth:ve,setPolygonOffset:ye,setScissorTest:be,activeTexture:xe,bindTexture:Se,unbindTexture:Ce,compressedTexImage2D:we,compressedTexImage3D:Te,texImage2D:Me,texImage3D:L,pixelStorei:Pe,getParameter:Ne,updateUBOMapping:Ie,uniformBlockBinding:Le,texStorage2D:Ae,texStorage3D:je,texSubImage2D:Ee,texSubImage3D:De,compressedTexSubImage2D:Oe,compressedTexSubImage3D:ke,scissor:Fe,viewport:R,reset:Re}}function Uu(l,u,d,f,p,m,h){let g=u.has(`WEBGL_multisampled_render_to_texture`)?u.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new U,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function D(e,t){return T?new OffscreenCanvas(e,t):Ge(`canvas`)}function O(e,t,n){let r=1,i=ke(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=D(n,a));let o=t?D(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),B(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&B(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function k(e){return e.generateMipmaps}function A(e){l.generateMipmap(e)}function j(e){return e.isWebGLCubeRenderTarget?l.TEXTURE_CUBE_MAP:e.isWebGL3DRenderTarget?l.TEXTURE_3D:e.isWebGLArrayRenderTarget||e.isCompressedArrayTexture?l.TEXTURE_2D_ARRAY:l.TEXTURE_2D}function M(e,t,n,r,i,a=!1){if(e!==null){if(l[e]!==void 0)return l[e];B(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+e+`'`)}let o;r&&(o=u.get(`EXT_texture_norm16`),o||B(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let s=t;if(t===l.RED&&(n===l.FLOAT&&(s=l.R32F),n===l.HALF_FLOAT&&(s=l.R16F),n===l.UNSIGNED_BYTE&&(s=l.R8),n===l.UNSIGNED_SHORT&&o&&(s=o.R16_EXT),n===l.SHORT&&o&&(s=o.R16_SNORM_EXT)),t===l.RED_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.R8UI),n===l.UNSIGNED_SHORT&&(s=l.R16UI),n===l.UNSIGNED_INT&&(s=l.R32UI),n===l.BYTE&&(s=l.R8I),n===l.SHORT&&(s=l.R16I),n===l.INT&&(s=l.R32I)),t===l.RG&&(n===l.FLOAT&&(s=l.RG32F),n===l.HALF_FLOAT&&(s=l.RG16F),n===l.UNSIGNED_BYTE&&(s=l.RG8),n===l.UNSIGNED_SHORT&&o&&(s=o.RG16_EXT),n===l.SHORT&&o&&(s=o.RG16_SNORM_EXT)),t===l.RG_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RG8UI),n===l.UNSIGNED_SHORT&&(s=l.RG16UI),n===l.UNSIGNED_INT&&(s=l.RG32UI),n===l.BYTE&&(s=l.RG8I),n===l.SHORT&&(s=l.RG16I),n===l.INT&&(s=l.RG32I)),t===l.RGB_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGB8UI),n===l.UNSIGNED_SHORT&&(s=l.RGB16UI),n===l.UNSIGNED_INT&&(s=l.RGB32UI),n===l.BYTE&&(s=l.RGB8I),n===l.SHORT&&(s=l.RGB16I),n===l.INT&&(s=l.RGB32I)),t===l.RGBA_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGBA8UI),n===l.UNSIGNED_SHORT&&(s=l.RGBA16UI),n===l.UNSIGNED_INT&&(s=l.RGBA32UI),n===l.BYTE&&(s=l.RGBA8I),n===l.SHORT&&(s=l.RGBA16I),n===l.INT&&(s=l.RGBA32I)),t===l.RGB&&(n===l.UNSIGNED_SHORT&&o&&(s=o.RGB16_EXT),n===l.SHORT&&o&&(s=o.RGB16_SNORM_EXT),n===l.UNSIGNED_INT_5_9_9_9_REV&&(s=l.RGB9_E5),n===l.UNSIGNED_INT_10F_11F_11F_REV&&(s=l.R11F_G11F_B10F)),t===l.RGBA){let e=a?z:Ft.getTransfer(i);n===l.FLOAT&&(s=l.RGBA32F),n===l.HALF_FLOAT&&(s=l.RGBA16F),n===l.UNSIGNED_BYTE&&(s=e===`srgb`?l.SRGB8_ALPHA8:l.RGBA8),n===l.UNSIGNED_SHORT&&o&&(s=o.RGBA16_EXT),n===l.SHORT&&o&&(s=o.RGBA16_SNORM_EXT),n===l.UNSIGNED_SHORT_4_4_4_4&&(s=l.RGBA4),n===l.UNSIGNED_SHORT_5_5_5_1&&(s=l.RGB5_A1)}return(s===l.R16F||s===l.R32F||s===l.RG16F||s===l.RG32F||s===l.RGBA16F||s===l.RGBA32F)&&u.get(`EXT_color_buffer_float`),s}function N(e,t){let n;return e?t===null||t===1014||t===1020?n=l.DEPTH24_STENCIL8:t===1015?n=l.DEPTH32F_STENCIL8:t===1012&&(n=l.DEPTH24_STENCIL8,B(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):t===null||t===1014||t===1020?n=l.DEPTH_COMPONENT24:t===1015?n=l.DEPTH_COMPONENT32F:t===1012&&(n=l.DEPTH_COMPONENT16),n}function P(e,t){return k(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function ee(e){let t=new WeakRef(e);f.get(e).__ref=t,C.add(t),w.register(e,t,t)}function F(e){let t=f.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function te(e){re(e.target)}function ne(e){ie(e.target)}function re(e){e.removeEventListener(`dispose`,te),F(e),ae(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function ie(e){e.removeEventListener(`dispose`,ne),F(e),se(e)}function ae(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=S.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&oe(e),Object.keys(r).length===0&&S.delete(n)}f.remove(e)}function oe(e){let t=f.get(e);l.deleteTexture(t.__webglTexture);let n=e.source,r=S.get(n);delete r[t.__cacheKey],h.memory.textures--}function se(e){let t=f.get(e);t.__depthDisposeCallback&&t.__depthDisposeCallback();let n=e.depthTexture;if(n&&n.renderTarget===e&&re(n),e.isWebGLCubeRenderTarget)for(let e=0;e<6;e++){if(Array.isArray(t.__webglFramebuffer[e]))for(let n=0;n<t.__webglFramebuffer[e].length;n++)l.deleteFramebuffer(t.__webglFramebuffer[e][n]);else l.deleteFramebuffer(t.__webglFramebuffer[e]);t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer[e])}else{if(Array.isArray(t.__webglFramebuffer))for(let e=0;e<t.__webglFramebuffer.length;e++)l.deleteFramebuffer(t.__webglFramebuffer[e]);else l.deleteFramebuffer(t.__webglFramebuffer);if(t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer),t.__webglMultisampledFramebuffer&&l.deleteFramebuffer(t.__webglMultisampledFramebuffer),t.__webglColorRenderbuffer)for(let e=0;e<t.__webglColorRenderbuffer.length;e++)t.__webglColorRenderbuffer[e]&&l.deleteRenderbuffer(t.__webglColorRenderbuffer[e]);t.__webglDepthRenderbuffer&&l.deleteRenderbuffer(t.__webglDepthRenderbuffer)}let r=e.textures;for(let e=0,t=r.length;e<t;e++){let t=f.get(r[e]);t.__webglTexture&&(l.deleteTexture(t.__webglTexture),h.memory.textures--),f.remove(r[e])}f.remove(e)}let I=0;function ce(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function le(e,t){let n=f.get(e);if(e.isVideoTexture&&De(e),e.isRenderTargetTexture===!1&&e.isExternalTexture!==!0&&e.version>0&&n.__version!==e.version){let r=e.image;if(r===null)B(`WebGLRenderer: Texture marked for update but no image data found.`);else if(r.complete===!1)B(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ve(n,e,t);return}}else e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null);d.bindTexture(l.TEXTURE_2D,n.__webglTexture,l.TEXTURE0+t)}function ue(e,t){let n=f.get(e);e.version>0&&n.__version!==e.version?ye(n,e,t):d.bindTexture(l.TEXTURE_CUBE_MAP,n.__webglTexture,l.TEXTURE0+t)}let de={[e]:l.REPEAT,[t]:l.CLAMP_TO_EDGE,[n]:l.MIRRORED_REPEAT},fe={[r]:l.NEAREST,[i]:l.NEAREST_MIPMAP_NEAREST,[a]:l.NEAREST_MIPMAP_LINEAR,[o]:l.LINEAR,[s]:l.LINEAR_MIPMAP_NEAREST,[c]:l.LINEAR_MIPMAP_LINEAR},pe={512:l.NEVER,519:l.ALWAYS,513:l.LESS,515:l.LEQUAL,514:l.EQUAL,518:l.GEQUAL,516:l.GREATER,517:l.NOTEQUAL};function me(e,t){if(t.type===1015&&u.has(`OES_texture_float_linear`)===!1&&(t.magFilter===1006||t.magFilter===1007||t.magFilter===1005||t.magFilter===1008||t.minFilter===1006||t.minFilter===1007||t.minFilter===1005||t.minFilter===1008)&&B(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),l.texParameteri(e,l.TEXTURE_WRAP_S,de[t.wrapS]),l.texParameteri(e,l.TEXTURE_WRAP_T,de[t.wrapT]),(e===l.TEXTURE_3D||e===l.TEXTURE_2D_ARRAY)&&l.texParameteri(e,l.TEXTURE_WRAP_R,de[t.wrapR]),l.texParameteri(e,l.TEXTURE_MAG_FILTER,fe[t.magFilter]),l.texParameteri(e,l.TEXTURE_MIN_FILTER,fe[t.minFilter]),t.compareFunction&&(l.texParameteri(e,l.TEXTURE_COMPARE_MODE,l.COMPARE_REF_TO_TEXTURE),l.texParameteri(e,l.TEXTURE_COMPARE_FUNC,pe[t.compareFunction])),u.has(`EXT_texture_filter_anisotropic`)===!0){if(t.magFilter===1003||t.minFilter!==1005&&t.minFilter!==1008||t.type===1015&&u.has(`OES_texture_float_linear`)===!1)return;if(t.anisotropy>1||f.get(t).__currentAnisotropy){let n=u.get(`EXT_texture_filter_anisotropic`);l.texParameterf(e,n.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(t.anisotropy,p.getMaxAnisotropy())),f.get(t).__currentAnisotropy=t.anisotropy}}}function he(e,t){let n=!1;e.__webglInit===void 0&&(e.__webglInit=!0,t.addEventListener(`dispose`,te),ee(t));let r=t.source,i=S.get(r);i===void 0&&(i={},S.set(r,i));let a=ce(t);if(a!==e.__cacheKey){i[a]===void 0&&(i[a]={texture:l.createTexture(),usedTimes:0},h.memory.textures++,n=!0),i[a].usedTimes++;let r=i[e.__cacheKey];r!==void 0&&(i[e.__cacheKey].usedTimes--,r.usedTimes===0&&oe(t)),e.__cacheKey=a,e.__webglTexture=i[a].texture}return n}function ge(e,t,n){return Math.floor(Math.floor(e/n)/t)}function _e(e,t,n,r){let i=e.updateRanges;if(i.length===0)d.texSubImage2D(l.TEXTURE_2D,0,0,0,t.width,t.height,n,r,t.data);else{i.sort((e,t)=>e.start-t.start);let a=0;for(let e=1;e<i.length;e++){let n=i[a],r=i[e],o=n.start+n.count,s=ge(r.start,t.width,4),c=ge(n.start,t.width,4);r.start<=o+1&&s===c&&ge(r.start+r.count-1,t.width,4)===s?n.count=Math.max(n.count,r.start+r.count-n.start):(++a,i[a]=r)}i.length=a+1;let o=d.getParameter(l.UNPACK_ROW_LENGTH),s=d.getParameter(l.UNPACK_SKIP_PIXELS),c=d.getParameter(l.UNPACK_SKIP_ROWS);d.pixelStorei(l.UNPACK_ROW_LENGTH,t.width);for(let e=0,a=i.length;e<a;e++){let a=i[e],o=Math.floor(a.start/4),s=Math.ceil(a.count/4),c=o%t.width,u=Math.floor(o/t.width),f=s;d.pixelStorei(l.UNPACK_SKIP_PIXELS,c),d.pixelStorei(l.UNPACK_SKIP_ROWS,u),d.texSubImage2D(l.TEXTURE_2D,0,c,u,f,1,n,r,t.data)}e.clearUpdateRanges(),d.pixelStorei(l.UNPACK_ROW_LENGTH,o),d.pixelStorei(l.UNPACK_SKIP_PIXELS,s),d.pixelStorei(l.UNPACK_SKIP_ROWS,c)}}function ve(e,t,n){let r=l.TEXTURE_2D;(t.isDataArrayTexture||t.isCompressedArrayTexture)&&(r=l.TEXTURE_2D_ARRAY),t.isData3DTexture&&(r=l.TEXTURE_3D);let i=he(e,t),a=t.source;d.bindTexture(r,e.__webglTexture,l.TEXTURE0+n);let o=f.get(a);if(a.version!==o.__version||i===!0){if(d.activeTexture(l.TEXTURE0+n),!(typeof ImageBitmap<`u`&&t.image instanceof ImageBitmap)){let e=Ft.getPrimaries(Ft.workingColorSpace),n=t.colorSpace===``?null:Ft.getPrimaries(t.colorSpace),r=t.colorSpace===``||e===n?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,r)}d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment);let e=O(t.image,!1,p.maxTextureSize);e=Oe(t,e);let s=m.convert(t.format,t.colorSpace),c=m.convert(t.type),u=M(t.internalFormat,s,c,t.normalized,t.colorSpace,t.isVideoTexture);me(r,t);let f,h=t.mipmaps,g=t.isVideoTexture!==!0,_=o.__version===void 0||i===!0,v=a.dataReady,y=P(t,e);if(t.isDepthTexture)u=N(t.format===E,t.type),_&&(g?d.texStorage2D(l.TEXTURE_2D,1,u,e.width,e.height):d.texImage2D(l.TEXTURE_2D,0,u,e.width,e.height,0,s,c,null));else if(t.isDataTexture){if(h.length>0){g&&_&&d.texStorage2D(l.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let e=0,t=h.length;e<t;e++)f=h[e],g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,c,f.data):d.texImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,s,c,f.data);t.generateMipmaps=!1}else g?(_&&d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height),v&&_e(t,e,s,c)):d.texImage2D(l.TEXTURE_2D,0,u,e.width,e.height,0,s,c,e.data)}else if(t.isCompressedTexture){if(t.isCompressedArrayTexture){g&&_&&d.texStorage3D(l.TEXTURE_2D_ARRAY,y,u,h[0].width,h[0].height,e.depth);for(let n=0,r=h.length;n<r;n++)if(f=h[n],t.format!==1023){if(s!==null){if(g){if(v){if(t.layerUpdates.size>0){let e=Ws(f.width,f.height,t.format,t.type);for(let r of t.layerUpdates){let t=f.data.subarray(r*e/f.data.BYTES_PER_ELEMENT,(r+1)*e/f.data.BYTES_PER_ELEMENT);d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,r,f.width,f.height,1,s,t)}}else d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,0,f.width,f.height,e.depth,s,f.data)}}else d.compressedTexImage3D(l.TEXTURE_2D_ARRAY,n,u,f.width,f.height,e.depth,0,f.data,0,0)}else B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else g?v&&d.texSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,0,f.width,f.height,e.depth,s,c,f.data):d.texImage3D(l.TEXTURE_2D_ARRAY,n,u,f.width,f.height,e.depth,0,s,c,f.data);t.layerUpdates.size>0&&t.clearLayerUpdates()}else{g&&_&&d.texStorage2D(l.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let e=0,n=h.length;e<n;e++)f=h[e],t.format===1023?g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,c,f.data):d.texImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,s,c,f.data):s===null?B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?v&&d.compressedTexSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,f.data):d.compressedTexImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,f.data)}}else if(t.isDataArrayTexture){if(g){if(_&&d.texStorage3D(l.TEXTURE_2D_ARRAY,y,u,e.width,e.height,e.depth),v){if(t.layerUpdates.size>0){let n=Ws(e.width,e.height,t.format,t.type);for(let r of t.layerUpdates){let t=e.data.subarray(r*n/e.data.BYTES_PER_ELEMENT,(r+1)*n/e.data.BYTES_PER_ELEMENT);d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,r,e.width,e.height,1,s,c,t)}t.clearLayerUpdates()}else d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,0,e.width,e.height,e.depth,s,c,e.data)}}else d.texImage3D(l.TEXTURE_2D_ARRAY,0,u,e.width,e.height,e.depth,0,s,c,e.data)}else if(t.isData3DTexture)g?(_&&d.texStorage3D(l.TEXTURE_3D,y,u,e.width,e.height,e.depth),v&&d.texSubImage3D(l.TEXTURE_3D,0,0,0,0,e.width,e.height,e.depth,s,c,e.data)):d.texImage3D(l.TEXTURE_3D,0,u,e.width,e.height,e.depth,0,s,c,e.data);else if(t.isFramebufferTexture){if(_){if(g)d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height);else{let t=e.width,n=e.height;for(let e=0;e<y;e++)d.texImage2D(l.TEXTURE_2D,e,u,t,n,0,s,c,null),t>>=1,n>>=1}}}else if(t.isHTMLTexture){if(`texElementImage2D`in l){let n=l.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),e.parentNode!==n){n.appendChild(e),b.add(t),n.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(l.texElementImage2D.length===3)l.texElementImage2D(l.TEXTURE_2D,l.RGBA8,e);else{let t=l.RGBA,n=l.RGBA,r=l.UNSIGNED_BYTE;l.texElementImage2D(l.TEXTURE_2D,0,t,n,r,e)}l.texParameteri(l.TEXTURE_2D,l.TEXTURE_MIN_FILTER,l.LINEAR),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_S,l.CLAMP_TO_EDGE),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_T,l.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&_){let e=ke(h[0]);d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height)}for(let e=0,t=h.length;e<t;e++)f=h[e],g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,s,c,f):d.texImage2D(l.TEXTURE_2D,e,u,s,c,f);t.generateMipmaps=!1}else if(g){if(_){let t=ke(e);d.texStorage2D(l.TEXTURE_2D,y,u,t.width,t.height)}v&&d.texSubImage2D(l.TEXTURE_2D,0,0,0,s,c,e)}else d.texImage2D(l.TEXTURE_2D,0,u,s,c,e);k(t)&&t.mipmapsAutoUpdate===!0&&A(r),o.__version=a.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function ye(e,t,n){if(t.image.length!==6)return;let r=he(e,t),i=t.source;d.bindTexture(l.TEXTURE_CUBE_MAP,e.__webglTexture,l.TEXTURE0+n);let a=f.get(i);if(i.version!==a.__version||r===!0){d.activeTexture(l.TEXTURE0+n);let e=Ft.getPrimaries(Ft.workingColorSpace),o=t.colorSpace===``?null:Ft.getPrimaries(t.colorSpace),s=t.colorSpace===``||e===o?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,s);let c=t.isCompressedTexture||t.image[0].isCompressedTexture,u=t.image[0]&&t.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!c&&!u?f[e]=O(t.image[e],!0,p.maxCubemapSize):f[e]=u?t.image[e].image:t.image[e],f[e]=Oe(t,f[e]);let h=f[0],g=m.convert(t.format,t.colorSpace),_=m.convert(t.type),v=M(t.internalFormat,g,_,t.normalized,t.colorSpace),y=t.isVideoTexture!==!0,b=a.__version===void 0||r===!0,x=i.dataReady,S=P(t,h);me(l.TEXTURE_CUBE_MAP,t);let C;if(t.isDepthTexture){if(v=N(t.format===E,t.type),b){if(y)d.texStorage2D(l.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let e=0;e<6;e++)d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,h.width,h.height,0,g,_,null)}}else if(c){y&&b&&d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let e=0;e<6;e++){C=f[e].mipmaps;for(let n=0;n<C.length;n++){let r=C[n];t.format===1023?y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,_,r.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,g,_,r.data):g===null?B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&d.compressedTexSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,r.data):d.compressedTexImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,r.data)}}}else{if(C=t.mipmaps,y&&b){C.length>0&&S++;let e=ke(f[0]);d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,e.width,e.height)}for(let e=0;e<6;e++)if(u){y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,f[e].width,f[e].height,g,_,f[e].data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,f[e].width,f[e].height,0,g,_,f[e].data);for(let t=0;t<C.length;t++){let n=C[t].image[e].image;y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,n.width,n.height,g,_,n.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,n.width,n.height,0,g,_,n.data)}}else{y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,g,_,f[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,g,_,f[e]);for(let t=0;t<C.length;t++){let n=C[t];y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,g,_,n.image[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,g,_,n.image[e])}}}k(t)&&t.mipmapsAutoUpdate===!0&&A(l.TEXTURE_CUBE_MAP),a.__version=i.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function be(e,t,n,r,i,a){let o=m.convert(n.format,n.colorSpace),s=m.convert(n.type),c=M(n.internalFormat,o,s,n.normalized,n.colorSpace),u=f.get(t),p=f.get(n);if(p.__renderTarget=t,!u.__hasExternalTextures){let e=Math.max(1,t.width>>a),n=Math.max(1,t.height>>a);i===l.TEXTURE_3D||i===l.TEXTURE_2D_ARRAY?d.texImage3D(i,a,c,e,n,t.depth,0,o,s,null):d.texImage2D(i,a,c,e,n,0,o,s,null)}d.bindFramebuffer(l.FRAMEBUFFER,e),Ee(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,r,i,p.__webglTexture,0,Te(t)):(i===l.TEXTURE_2D||i>=l.TEXTURE_CUBE_MAP_POSITIVE_X&&i<=l.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&l.framebufferTexture2D(l.FRAMEBUFFER,r,i,p.__webglTexture,a),d.bindFramebuffer(l.FRAMEBUFFER,null)}function xe(e,t,n){if(l.bindRenderbuffer(l.RENDERBUFFER,e),t.depthBuffer){let r=t.depthTexture,i=r&&r.isDepthTexture?r.type:null,a=N(t.stencilBuffer,i),o=t.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;Ee(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,Te(t),a,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,Te(t),a,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,a,t.width,t.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,o,l.RENDERBUFFER,e)}else{let e=t.textures;for(let r=0;r<e.length;r++){let i=e[r],a=m.convert(i.format,i.colorSpace),o=m.convert(i.type),s=M(i.internalFormat,a,o,i.normalized,i.colorSpace);Ee(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,Te(t),s,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,Te(t),s,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,s,t.width,t.height)}}l.bindRenderbuffer(l.RENDERBUFFER,null)}function Se(e,t,n){let r=t.isWebGLCubeRenderTarget===!0;if(d.bindFramebuffer(l.FRAMEBUFFER,e),!(t.depthTexture&&t.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let i=f.get(t.depthTexture);i.__renderTarget=t;let a=r?t.depthTexture.image[0]:t.depthTexture.image;i.__webglTexture&&a.width===t.width&&a.height===t.height||(a.width=t.width,a.height=t.height,t.depthTexture.needsUpdate=!0),r?ue(t.depthTexture,0):le(t.depthTexture,0);let o=i.__webglTexture,s=Te(t),c=r?l.TEXTURE_CUBE_MAP_POSITIVE_X+n:l.TEXTURE_2D,u=t.depthTexture.format===1027?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;if(t.depthTexture.format===1026)Ee(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,u,c,o,0,s):l.framebufferTexture2D(l.FRAMEBUFFER,u,c,o,0);else if(t.depthTexture.format===1027)Ee(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,u,c,o,0,s):l.framebufferTexture2D(l.FRAMEBUFFER,u,c,o,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Ce(e){let t=f.get(e),n=e.isWebGLCubeRenderTarget===!0;if(t.__boundDepthTexture!==e.depthTexture){let n=e.depthTexture;if(t.__depthDisposeCallback&&t.__depthDisposeCallback(),n){let e=()=>{delete t.__boundDepthTexture,delete t.__depthDisposeCallback,n.removeEventListener(`dispose`,e)};n.addEventListener(`dispose`,e),t.__depthDisposeCallback=e}t.__boundDepthTexture=n}if(e.depthTexture&&!t.__autoAllocateDepthBuffer){if(n)for(let n=0;n<6;n++)Se(t.__webglFramebuffer[n],e,n);else e.texture.mipmaps.length>0?Se(t.__webglFramebuffer[0],e,0):Se(t.__webglFramebuffer,e,0)}else if(n){t.__webglDepthbuffer=[];for(let n=0;n<6;n++)if(d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[n]),t.__webglDepthbuffer[n]===void 0)t.__webglDepthbuffer[n]=l.createRenderbuffer(),xe(t.__webglDepthbuffer[n],e,!1);else{let r=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,i=t.__webglDepthbuffer[n];l.bindRenderbuffer(l.RENDERBUFFER,i),l.framebufferRenderbuffer(l.FRAMEBUFFER,r,l.RENDERBUFFER,i)}}else if(e.texture.mipmaps.length>0?d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[0]):d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer),t.__webglDepthbuffer===void 0)t.__webglDepthbuffer=l.createRenderbuffer(),xe(t.__webglDepthbuffer,e,!1);else{let n=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,r=t.__webglDepthbuffer;l.bindRenderbuffer(l.RENDERBUFFER,r),l.framebufferRenderbuffer(l.FRAMEBUFFER,n,l.RENDERBUFFER,r)}d.bindFramebuffer(l.FRAMEBUFFER,null)}let we=[];function Te(e){return Math.min(p.maxSamples,e.samples)}function Ee(e){let t=f.get(e);return e.samples>0&&u.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function De(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}function Oe(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Ft.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&B(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):Xe(`WebGLTextures: Unsupported texture color space:`,n)),t}function ke(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=I;return e>=p.maxTextures&&B(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+p.maxTextures),I+=1,e},this.resetTextureUnits=function(){I=0},this.getTextureUnits=function(){return I},this.setTextureUnits=function(e){I=e},this.setTexture2D=le,this.setTexture2DArray=function(e,t){let n=f.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?ve(n,e,t):(e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null),d.bindTexture(l.TEXTURE_2D_ARRAY,n.__webglTexture,l.TEXTURE0+t))},this.setTexture3D=function(e,t){let n=f.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?ve(n,e,t):d.bindTexture(l.TEXTURE_3D,n.__webglTexture,l.TEXTURE0+t)},this.setTextureCube=ue,this.rebindTextures=function(e,t,n){let r=f.get(e);t!==void 0&&be(r.__webglFramebuffer,e,e.texture,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,0),n!==void 0&&Ce(e)},this.setupRenderTarget=function(e){let t=e.texture,n=f.get(e),r=f.get(t);e.addEventListener(`dispose`,ne),ee(e);let i=e.textures,a=e.isWebGLCubeRenderTarget===!0,o=i.length>1;if(o||(r.__webglTexture===void 0&&(r.__webglTexture=l.createTexture()),r.__version=t.version,h.memory.textures++),a){n.__webglFramebuffer=[];for(let e=0;e<6;e++)if(t.mipmaps.length>0){n.__webglFramebuffer[e]=[];for(let r=0;r<t.mipmaps.length;r++)n.__webglFramebuffer[e][r]=l.createFramebuffer()}else n.__webglFramebuffer[e]=l.createFramebuffer()}else{if(t.mipmaps.length>0){n.__webglFramebuffer=[];for(let e=0;e<t.mipmaps.length;e++)n.__webglFramebuffer[e]=l.createFramebuffer()}else n.__webglFramebuffer=l.createFramebuffer();if(o)for(let e=0,t=i.length;e<t;e++){let t=f.get(i[e]);t.__webglTexture===void 0&&(t.__webglTexture=l.createTexture(),h.memory.textures++)}if(e.samples>0&&Ee(e)===!1){n.__webglMultisampledFramebuffer=l.createFramebuffer(),n.__webglColorRenderbuffer=[],d.bindFramebuffer(l.FRAMEBUFFER,n.__webglMultisampledFramebuffer);for(let t=0;t<i.length;t++){let r=i[t];n.__webglColorRenderbuffer[t]=l.createRenderbuffer(),l.bindRenderbuffer(l.RENDERBUFFER,n.__webglColorRenderbuffer[t]);let a=m.convert(r.format,r.colorSpace),o=m.convert(r.type),s=M(r.internalFormat,a,o,r.normalized,r.colorSpace,e.isXRRenderTarget===!0),c=Te(e);l.renderbufferStorageMultisample(l.RENDERBUFFER,c,s,e.width,e.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+t,l.RENDERBUFFER,n.__webglColorRenderbuffer[t])}l.bindRenderbuffer(l.RENDERBUFFER,null),e.depthBuffer&&(n.__webglDepthRenderbuffer=l.createRenderbuffer(),xe(n.__webglDepthRenderbuffer,e,!0)),d.bindFramebuffer(l.FRAMEBUFFER,null)}}if(a){d.bindTexture(l.TEXTURE_CUBE_MAP,r.__webglTexture),me(l.TEXTURE_CUBE_MAP,t);for(let r=0;r<6;r++)if(t.mipmaps.length>0)for(let i=0;i<t.mipmaps.length;i++)be(n.__webglFramebuffer[r][i],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,i);else be(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,0);k(t)?A(l.TEXTURE_CUBE_MAP):t.mipmaps.length>0&&l.texParameteri(l.TEXTURE_CUBE_MAP,l.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),d.unbindTexture()}else if(o){for(let t=0,r=i.length;t<r;t++){let r=i[t],a=f.get(r),o=l.TEXTURE_2D;(e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(o=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(o,a.__webglTexture),me(o,r),be(n.__webglFramebuffer,e,r,l.COLOR_ATTACHMENT0+t,o,0),k(r)&&A(o)}d.unbindTexture()}else{let i=l.TEXTURE_2D;if((e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(i=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(i,r.__webglTexture),me(i,t),t.mipmaps.length>0)for(let r=0;r<t.mipmaps.length;r++)be(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,i,r);else be(n.__webglFramebuffer,e,t,l.COLOR_ATTACHMENT0,i,0);k(t)?A(i):t.mipmaps.length>0&&l.texParameteri(i,l.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),d.unbindTexture()}e.depthBuffer&&Ce(e)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(k(r)&&r.mipmapsAutoUpdate===!0){let t=j(e),n=f.get(r).__webglTexture;d.bindTexture(t,n),A(t),d.unbindTexture()}}},this.updateMultisampleRenderTarget=function(e){if(e.samples>0){if(Ee(e)===!1){let t=e.textures,n=e.width,r=e.height,i=l.COLOR_BUFFER_BIT,a=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,o=f.get(e),s=t.length>1;if(s)for(let e=0;e<t.length;e++)d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,null),d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,null,0);d.bindFramebuffer(l.READ_FRAMEBUFFER,o.__webglMultisampledFramebuffer),e.texture.mipmaps.length>0?d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer[0]):d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer);for(let c=0;c<t.length;c++){if(e.resolveDepthBuffer&&(e.depthBuffer&&(i|=l.DEPTH_BUFFER_BIT),e.stencilBuffer&&e.resolveStencilBuffer&&(i|=l.STENCIL_BUFFER_BIT)),s){l.framebufferRenderbuffer(l.READ_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.RENDERBUFFER,o.__webglColorRenderbuffer[c]);let e=f.get(t[c]).__webglTexture;l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,e,0)}l.blitFramebuffer(0,0,n,r,0,0,n,r,i,l.NEAREST),_===!0&&(we.length=0,we.push(l.COLOR_ATTACHMENT0+c),e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&we.push(a),l.invalidateFramebuffer(l.READ_FRAMEBUFFER,we))}if(d.bindFramebuffer(l.READ_FRAMEBUFFER,null),d.bindFramebuffer(l.DRAW_FRAMEBUFFER,null),s)for(let e=0;e<t.length;e++){d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,o.__webglColorRenderbuffer[e]);let n=f.get(t[e]).__webglTexture;d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,n,0)}d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglMultisampledFramebuffer)}else if(e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&_){let t=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;l.invalidateFramebuffer(l.DRAW_FRAMEBUFFER,[t])}}},this.setupDepthRenderbuffer=Ce,this.setupFrameBufferTexture=be,this.useMultisampledRTT=Ee,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ie(t):re(t))}C.clear(),b.clear()}}function Wu(e,t){function n(n,r=``){let i,a=Ft.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var Gu=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ku=`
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

}`,qu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Gi(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Lo({vertexShader:Gu,fragmentShader:Ku,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new K(new To(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ju=class extends et{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,u=null,d=null,f=null,p=null,h=null,g=typeof XRWebGLBinding<`u`,_=new qu,v={},b=t.getContextAttributes(),x=null,S=null,C=[],D=[],O=new U,k=null,A=null,j=new xs;j.viewport=new Kt;let M=new xs;M.viewport=new Kt;let N=[j,M],P=new As,ee=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new Dn,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new Dn,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new Dn,C[e]=t),t.getHandSpace()};function te(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ne(){r.removeEventListener(`select`,te),r.removeEventListener(`selectstart`,te),r.removeEventListener(`selectend`,te),r.removeEventListener(`squeeze`,te),r.removeEventListener(`squeezestart`,te),r.removeEventListener(`squeezeend`,te),r.removeEventListener(`end`,ne),r.removeEventListener(`inputsourceschange`,re);for(let e=0;e<C.length;e++){let t=D[e];t!==null&&(D[e]=null,C[e].disconnect(t))}ee=null,F=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,I.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(O.width,O.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&B(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&B(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(u){if(r=u,r!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,te),r.addEventListener(`selectstart`,te),r.addEventListener(`selectend`,te),r.addEventListener(`squeeze`,te),r.addEventListener(`squeezestart`,te),r.addEventListener(`squeezeend`,te),r.addEventListener(`end`,ne),r.addEventListener(`inputsourceschange`,re),b.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;b.depth&&(o=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=b.stencil?E:T,a=b.stencil?y:m);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new Jt(f.textureWidth,f.textureHeight,{format:w,type:l,depthTexture:new Ui(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new Jt(p.framebufferWidth,p.framebufferHeight,{format:w,type:l,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),I.setContext(r),I.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function re(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function ie(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),P.near=M.near=j.near=t,P.far=M.far=j.far=n,(ee!==P.near||F!==P.far)&&(r.updateRenderState({depthNear:P.near,depthFar:P.far}),ee=P.near,F=P.far),P.layers.mask=e.layers.mask|6,j.layers.mask=P.layers.mask&-5,M.layers.mask=P.layers.mask&-3;let i=e.parent,a=P.cameras;ie(P,i);for(let e=0;e<a.length;e++)ie(a[e],i);P.projectionMatrix.copy(j.projectionMatrix),P.projectionMatrixInverse.copy(j.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),ae(e,P,i)};function ae(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=it*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(P)},this.getCameraTexture=function(e){return v[e]};let oe=null;function se(t,i){if(u=i.getViewerPose(c||a),h=i,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==P.cameras.length&&(P.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=N[n];o===void 0&&(o=new xs,o.layers.enable(n),o.viewport=new Kt,N[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(P.matrix.copy(o.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),i===!0&&P.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new Gi,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=D[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}oe&&oe(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),h=null}let I=new Ks;I.setAnimationLoop(se),this.setAnimationLoop=function(e){oe=e},this.dispose=function(){}}},Yu=new Zt,Xu=new At;Xu.set(-1,0,0,0,1,0,0,0,1);function Zu(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,No(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Yu.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Xu),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Qu(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?B(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):B(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var $u=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ed=null;function td(){return ed===null&&(ed=new xi($u,16,16,k,g),ed.name=`DFG_LUT`,ed.minFilter=o,ed.magFilter=o,ed.wrapS=t,ed.wrapT=t,ed.generateMipmaps=!1,ed.needsUpdate=!0),ed}var nd=class{constructor(e={}){let{canvas:t=Ke(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:u=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:h=!1,outputBufferType:b=l}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);x=n.getContextAttributes().alpha}else x=a;let S=b,C=new Set([j,A,O]),w=new Set([l,m,f,y,_,v]),T=new Uint32Array(4),E=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[]},k=null,M=null,N=[],P=[],ee=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let F=this,te=!1,ne=null,re=null,ie=null,ae=null;this._outputColorSpace=Le;let oe=0,se=0,I=null,ce=-1,le=null,ue=new Kt,de=new Kt,fe=null,pe=new Mn(0),me=0,he=t.width,ge=t.height,_e=1,ve=null,ye=null,be=new Kt(0,0,he,ge),xe=new Kt(0,0,he,ge),Se=!1,Ce=new Ti,we=new Di,Te=!1,Ee=!1,De=new Zt,Oe=new W,ke=new Kt,Ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},je=!1;function Me(){return I===null?_e:1}let L=n;function Ne(e,n){return t.getContext(e,n)}let Pe,Fe,R,Ie,Re,z,ze,Be,Ve,Ue,We,Ge,qe,Ye,Ze,$e,et,tt,nt,rt,it,at,ot;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:p};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,lt,!1),t.addEventListener(`webglcontextrestored`,ut,!1),t.addEventListener(`webglcontextcreationerror`,dt,!1),L===null){let t=`webgl2`;if(L=Ne(t,e),L===null)throw Ne(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}st()}catch(e){throw t.removeEventListener(`webglcontextlost`,lt,!1),t.removeEventListener(`webglcontextrestored`,ut,!1),t.removeEventListener(`webglcontextcreationerror`,dt,!1),Xe(`WebGLRenderer: `+e.message),e}function st(){Pe=new Sc(L),Pe.init(),it=new Wu(L,Pe),Fe=new nc(L,Pe,e,it),R=new Hu(L,Pe),Fe.reversedDepthBuffer&&h&&R.buffers.depth.setReversed(!0),re=L.createFramebuffer(),ie=L.createFramebuffer(),ae=L.createFramebuffer(),Ie=new Tc(L),Re=new Su,z=new Uu(L,Pe,R,Re,Fe,it,Ie),ze=new xc(F),Be=new qs(L),at=new ec(L,Be),Ve=new Cc(L,Be,Ie,at),Ue=new Dc(L,Ve,Be,at,Ie),tt=new Ec(L,Fe,z),Ze=new rc(Re),We=new xu(F,ze,Pe,Fe,at,Ze),Ge=new Zu(F,Re),qe=new Eu,Ye=new Nu(Pe),et=new $s(F,ze,R,Ue,x,s),$e=new Vu(F,Ue,Fe),ot=new Qu(L,Ie,Fe,R),nt=new tc(L,Pe,Ie),rt=new wc(L,Pe,Ie),Ie.programs=We.programs,F.capabilities=Fe,F.extensions=Pe,F.properties=Re,F.renderLists=qe,F.shadowMap=$e,F.state=R,F.info=Ie}S!==1009&&(ee=new kc(S,t.width,t.height,o,r,i));let ct=new Ju(F,L);this.xr=ct,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let e=Pe.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Pe.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(e){e!==void 0&&(_e=e,this.setSize(he,ge,!1))},this.getSize=function(e){return e.set(he,ge)},this.setSize=function(e,n,r=!0){ct.isPresenting?B(`WebGLRenderer: Can't change size while VR device is presenting.`):(he=e,ge=n,t.width=Math.floor(e*_e),t.height=Math.floor(n*_e),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),ee!==null&&ee.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(he*_e,ge*_e).floor()},this.setDrawingBufferSize=function(e,n,r){he=e,ge=n,_e=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(S===1009)Xe(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){B(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ee.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ue)},this.getViewport=function(e){return e.copy(be)},this.setViewport=function(e,t,n,r){e.isVector4?be.set(e.x,e.y,e.z,e.w):be.set(e,t,n,r),R.viewport(ue.copy(be).multiplyScalar(Me()).round())},this.getScissor=function(e){return e.copy(xe)},this.setScissor=function(e,t,n,r){e.isVector4?xe.set(e.x,e.y,e.z,e.w):xe.set(e,t,n,r),R.scissor(de.copy(xe).multiplyScalar(Me()).round())},this.getScissorTest=function(){return Se},this.setScissorTest=function(e){R.setScissorTest(Se=e)},this.setOpaqueSort=function(e){ve=e},this.setTransparentSort=function(e){ye=e},this.getClearColor=function(e){return e.copy(et.getClearColor())},this.setClearColor=function(){et.setClearColor(...arguments)},this.getClearAlpha=function(){return et.getClearAlpha()},this.setClearAlpha=function(){et.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(I!==null){let t=I.texture.format;e=C.has(t)}if(e){let e=I.texture.type,t=w.has(e),n=et.getClearColor(),r=et.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,L.clearBufferuiv(L.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,L.clearBufferiv(L.COLOR,0,E))}else r|=L.COLOR_BUFFER_BIT}t&&(r|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&L.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),ne=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,lt,!1),t.removeEventListener(`webglcontextrestored`,ut,!1),t.removeEventListener(`webglcontextcreationerror`,dt,!1),et.dispose(),qe.dispose(),Ye.dispose(),z.dispose(),Re.dispose(),ze.dispose(),Ue.dispose(),Ve.dispose(),at.dispose(),ot.dispose(),We.dispose(),ct.dispose(),ct.removeEventListener(`sessionstart`,V),ct.removeEventListener(`sessionend`,vt),yt.stop()};function lt(e){e.preventDefault(),Je(`WebGLRenderer: Context Lost.`),te=!0}function ut(){Je(`WebGLRenderer: Context Restored.`),te=!1;let e=Ie.autoReset,t=$e.enabled,n=$e.autoUpdate,r=$e.needsUpdate,i=$e.type;st(),Ie.autoReset=e,$e.enabled=t,$e.autoUpdate=n,$e.needsUpdate=r,$e.type=i}function dt(e){Xe(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function ft(e){let t=e.target;t.removeEventListener(`dispose`,ft),pt(t)}function pt(e){mt(e),Re.remove(e)}function mt(e){let t=Re.get(e).programs;t!==void 0&&(t.forEach(function(e){We.releaseProgram(e)}),e.isShaderMaterial&&We.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Ae);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Ot(e,t,n,r,i);R.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Ve.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;at.setup(i,r,s,n,c);let h,g=nt;if(c!==null&&(h=Be.get(c),g=rt,g.setIndex(h)),i.isMesh)r.wireframe===!0?(R.setLineWidth(r.wireframeLinewidth*Me()),g.setMode(L.LINES)):g.setMode(L.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),R.setLineWidth(e*Me()),i.isLineSegments?g.setMode(L.LINES):i.isLineLoop?g.setMode(L.LINE_LOOP):g.setMode(L.LINE_STRIP)}else i.isPoints?g.setMode(L.POINTS):i.isSprite&&g.setMode(L.TRIANGLES);if(i.isBatchedMesh){if(Pe.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Be.get(c).bytesPerElement:1,o=Re.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(L,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function ht(e,t,n,r){ne!==null&&e.isNodeMaterial&&ne.setObject(r,e),Te===!0&&Ze.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Et(e,t,r),e.side=0,e.needsUpdate=!0,Et(e,t,r),e.side=2):Et(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),ne!==null&&ne.renderStart(e,t,n),M=Ye.get(n),M.init(t),P.push(M),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(M.pushLight(e),e.castShadow&&M.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(M.pushLight(e),e.castShadow&&M.pushShadow(e))}),M.setupLights(),ne!==null&&ne.updateLights(M.state.lightsArray),Ee=this.localClippingEnabled,Te=Ze.init(this.clippingPlanes,Ee),Te===!0&&Ze.setGlobalState(this.clippingPlanes,t),ne!==null&&$e.render(M.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];ht(o,n,t,e),r.add(o)}else ht(i,n,t,e),r.add(i)}}),M=P.pop(),ne!==null&&ne.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=Re.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Pe.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let gt=null;function _t(e){gt&&gt(e)}function V(){yt.stop()}function vt(){yt.start()}let yt=new Ks;yt.setAnimationLoop(_t),typeof self<`u`&&yt.setContext(self),this.setAnimationLoop=function(e){gt=e,ct.setAnimationLoop(e),e===null?yt.stop():yt.start()},ct.addEventListener(`sessionstart`,V),ct.addEventListener(`sessionend`,vt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){Xe(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(te===!0)return;ne!==null&&ne.renderStart(e,t);let n=ct.enabled===!0&&ct.isPresenting===!0,r=ee!==null&&(I===null||n)&&ee.begin(F,I);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(ee===null||ee.isCompositing()===!1)&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(t),t=ct.getCamera()),e.isScene===!0&&e.onBeforeRender(F,e,t,I),M=Ye.get(e,P.length),M.init(t),M.state.textureUnits=z.getTextureUnits(),P.push(M),De.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?we.setFromArrayCamera(t):Ce.setFromProjectionMatrix(De,He,t.reversedDepth),Ee=this.localClippingEnabled,Te=Ze.init(this.clippingPlanes,Ee),k=qe.get(e,N.length),k.init(),N.push(k),this.info.render.frame++,ct.enabled===!0&&ct.isPresenting===!0){let e=F.xr.getDepthSensingMesh();e!==null&&bt(e,t,-1/0,F.sortObjects)}bt(e,t,0,F.sortObjects),k.finish(),ne!==null&&ne.updateLights(M.state.lightsArray),F.sortObjects===!0&&k.sort(ve,ye),je=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,je&&et.addToRenderList(k,e),this.info.autoReset===!0&&this.info.reset(),Te===!0&&Ze.beginShadows();let i=M.state.shadowsArray;if($e.render(i,e,t),Te===!0&&Ze.endShadows(),(r&&ee.hasRenderPass())===!1){let n=k.opaque,r=k.transmissive;if(M.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)St(n,r,e,i[t]);je&&et.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];xt(k,e,n,n.viewport)}}else r.length>0&&St(n,r,e,t),je&&et.render(e),xt(k,e,t)}I!==null&&se===0&&(z.updateMultisampleRenderTarget(I),z.updateRenderTargetMipmap(I)),r&&ee.end(F),e.isScene===!0&&e.onAfterRender(F,e,t),at.resetDefaultState(),ce=-1,le=null,P.pop(),P.length>0?(M=P[P.length-1],z.setTextureUnits(M.state.textureUnits),Te===!0&&Ze.setGlobalState(F.clippingPlanes,M.state.camera)):M=null,N.pop(),k=N.length>0?N[N.length-1]:null,ne!==null&&ne.renderEnd()};function bt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)M.pushLight(e),e.castShadow&&M.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?we:Ce;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&ke.setFromMatrixPosition(e.matrixWorld).applyMatrix4(De);let i=Ue.update(e),a=e.material;a.visible&&k.push(e,i,a,n,ke.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?we:Ce;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Ue.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ke.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ke.copy(e.boundingSphere.center)),ke.applyMatrix4(e.matrixWorld).applyMatrix4(De)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&k.push(e,i,c,n,ke.z,s,t)}}else a.visible&&k.push(e,i,a,n,ke.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)bt(i[e],t,n,r)}function xt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;M.setupLightsView(n),Te===!0&&Ze.setGlobalState(F.clippingPlanes,n),r&&R.viewport(ue.copy(r)),i.length>0&&Ct(i,t,n),a.length>0&&Ct(a,t,n),o.length>0&&Ct(o,t,n),R.buffers.depth.setTest(!0),R.buffers.depth.setMask(!0),R.buffers.color.setMask(!0),R.setPolygonOffset(!1)}function St(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[r.id]===void 0){let e=Pe.has(`EXT_color_buffer_half_float`)||Pe.has(`EXT_color_buffer_float`);M.state.transmissionRenderTarget[r.id]=new Jt(1,1,{generateMipmaps:!0,type:e?g:l,minFilter:c,samples:Math.max(4,Fe.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ft.workingColorSpace})}let a=M.state.transmissionRenderTarget[r.id],o=r.viewport||ue;a.setSize(o.z*F.transmissionResolutionScale,o.w*F.transmissionResolutionScale);let s=F.getRenderTarget(),u=F.getActiveCubeFace(),d=F.getActiveMipmapLevel();F.setRenderTarget(a),F.getClearColor(pe),me=F.getClearAlpha(),me<1&&F.setClearColor(0xffffff,.5),F.clear(),je&&et.render(n);let f=F.toneMapping;F.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),M.setupLightsView(r),Te===!0&&Ze.setGlobalState(F.clippingPlanes,r),Ct(e,n,r),z.updateMultisampleRenderTarget(a),z.updateRenderTargetMipmap(a),Pe.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,wt(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(z.updateMultisampleRenderTarget(a),z.updateRenderTargetMipmap(a))}F.setRenderTarget(s,u,d),F.setClearColor(pe,me),p!==void 0&&(r.viewport=p),F.toneMapping=f}function Ct(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&wt(o,t,n,s,l,c)}}function wt(e,t,n,r,i,a){ne!==null&&i.isNodeMaterial&&ne.setObject(e,i),e.onBeforeRender(F,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(F,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,F.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,F.renderBufferDirect(n,t,r,i,e,a),i.side=2):F.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(F,t,n,r,i,a)}function Tt(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Et(e,t,n){t.isScene!==!0&&(t=Ae);let r=Re.get(e),i=M.state.lights,a=M.state.shadowsArray,o=i.state.version,s=We.getParameters(e,i.state,a,t,n,M.state.lightProbeGridArray),c=We.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ze.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,ft),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Dt(e,s),d}else s.uniforms=We.getUniforms(e),ne!==null&&e.isNodeMaterial&&ne.build(e,n,s),e.onBeforeCompile(s,F),d=We.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Ze.uniform),Dt(e,s),r.needsLights=At(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Tt(M.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function H(e,t,n,r,i){let a=Re.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Et(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function U(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Rl.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Dt(e,t){let n=Re.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Ot(e,t,n,r,i){t.isScene!==!0&&(t=Ae),z.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=I===null?F.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Ft.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=ze.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(h=F.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=Re.get(r),y=M.state.lights;if(Te===!0&&(Ee===!0||e!==le)){let t=e===le&&r.id===ce;Ze.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Ze.numPlanes||v.numIntersection!==Ze.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===Tt(M.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?H(r,t,i,s,h):Et(r,t,i),ne&&r.isNodeMaterial&&ne.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),O=v.uniforms;if(R.useProgram(S.program)&&(C=!0,w=!0,T=!0),r.id!==ce&&(ce=r.id,w=!0),C||le!==e){R.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(L,`projectionMatrix`,e.projectionMatrix),E.setValue(L,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(L,Oe.setFromMatrixPosition(e.matrixWorld)),Fe.logarithmicDepthBuffer&&E.setValue(L,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(L,`isOrthographic`,e.isOrthographicCamera===!0),le!==e&&(le=e,w=!0,T=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(L,`sunShadowMap`,y.state.sunShadowMap,z),y.state.directionalShadowMap.length>0&&E.setValue(L,`directionalShadowMap`,y.state.directionalShadowMap,z),y.state.spotShadowMap.length>0&&E.setValue(L,`spotShadowMap`,y.state.spotShadowMap,z),y.state.pointShadowMap.length>0&&E.setValue(L,`pointShadowMap`,y.state.pointShadowMap,z)),i.isSkinnedMesh){E.setOptional(L,i,`bindMatrix`),E.setOptional(L,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(L,`boneTexture`,e.boneTexture,z))}i.isBatchedMesh&&(E.setOptional(L,i,`batchingTexture`),E.setValue(L,`batchingTexture`,i._matricesTexture,z),E.setOptional(L,i,`batchingIdTexture`),E.setValue(L,`batchingIdTexture`,i._indirectTexture,z),E.setOptional(L,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(L,`batchingColorTexture`,i._colorsTexture,z));let k=n.morphAttributes;if((k.position!==void 0||k.normal!==void 0||k.color!==void 0)&&tt.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(L,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=td()),w){if(E.setValue(L,`toneMappingExposure`,F.toneMappingExposure),v.needsLights&&kt(O,T),a&&r.fog===!0&&Ge.refreshFogUniforms(O,a),Ge.refreshMaterialUniforms(O,r,_e,ge,M.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=D,t=0;for(let n of M.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution}Rl.upload(L,U(v),O,z)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Rl.upload(L,U(v),O,z),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(L,`center`,i.center),E.setValue(L,`modelViewMatrix`,i.modelViewMatrix),E.setValue(L,`normalMatrix`,i.normalMatrix),E.setValue(L,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];ot.update(n,S),ot.bind(n,S)}}return S}function kt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function At(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return oe},this.getActiveMipmapLevel=function(){return se},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(e,t,n){let r=Re.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),Re.get(e.texture).__webglTexture=t,Re.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=Re.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){I=e,oe=t,se=n;let r=null,i=!1,a=!1;if(e){let o=Re.get(e);if(o.__useDefaultFramebuffer!==void 0){R.bindFramebuffer(L.FRAMEBUFFER,o.__webglFramebuffer),ue.copy(e.viewport),de.copy(e.scissor),fe=e.scissorTest,R.viewport(ue),R.scissor(de),R.setScissorTest(fe),ce=-1;return}if(o.__webglFramebuffer===void 0)z.setupRenderTarget(e);else if(o.__hasExternalTextures)z.rebindTextures(e,Re.get(e.texture).__webglTexture,Re.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&Re.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);z.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=Re.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&z.useMultisampledRTT(e)===!1?Re.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ue.copy(e.viewport),de.copy(e.scissor),fe=e.scissorTest}else ue.copy(be).multiplyScalar(_e).floor(),de.copy(xe).multiplyScalar(_e).floor(),fe=Se;if(n!==0&&(r=re),R.bindFramebuffer(L.FRAMEBUFFER,r)&&R.drawBuffers(e,r),R.viewport(ue),R.scissor(de),R.setScissorTest(fe),i){let r=Re.get(e.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=Re.get(e.textures[t]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=Re.get(e.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,t.__webglTexture,n)}ce=-1};function jt(e){let t=Re.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Fe.textureFormatReadable(e.format),t.__typeReadable=Fe.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){Xe(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=Re.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){R.bindFramebuffer(L.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+s);let u=jt(o);if(u.__formatReadable===!1){Xe(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){Xe(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&L.readPixels(t,n,r,i,it.convert(c),it.convert(l),a)}finally{let e=I===null?null:Re.get(I).__webglFramebuffer;R.bindFramebuffer(L.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=Re.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){R.bindFramebuffer(L.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+s);let d=jt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,f),L.bufferData(L.PIXEL_PACK_BUFFER,a.byteLength,L.STREAM_READ),L.readPixels(t,n,r,i,it.convert(l),it.convert(u),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null);let p=I===null?null:Re.get(I).__webglFramebuffer;R.bindFramebuffer(L.FRAMEBUFFER,p);let m=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Qe(L,m,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,f),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,a),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(f),L.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;z.setTexture2D(e,0),L.copyTexSubImage2D(L.TEXTURE_2D,n,0,0,o,s,i,a),R.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=it.convert(t.format),_=it.convert(t.type),v;t.isData3DTexture?(z.setTexture3D(t,0),v=L.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(z.setTexture2DArray(t,0),v=L.TEXTURE_2D_ARRAY):(z.setTexture2D(t,0),v=L.TEXTURE_2D),R.activeTexture(L.TEXTURE0),R.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,t.flipY),R.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),R.pixelStorei(L.UNPACK_ALIGNMENT,t.unpackAlignment);let y=R.getParameter(L.UNPACK_ROW_LENGTH),b=R.getParameter(L.UNPACK_IMAGE_HEIGHT),x=R.getParameter(L.UNPACK_SKIP_PIXELS),S=R.getParameter(L.UNPACK_SKIP_ROWS),C=R.getParameter(L.UNPACK_SKIP_IMAGES);R.pixelStorei(L.UNPACK_ROW_LENGTH,h.width),R.pixelStorei(L.UNPACK_IMAGE_HEIGHT,h.height),R.pixelStorei(L.UNPACK_SKIP_PIXELS,l),R.pixelStorei(L.UNPACK_SKIP_ROWS,u),R.pixelStorei(L.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=Re.get(e),r=Re.get(t),h=Re.get(n.__renderTarget),g=Re.get(r.__renderTarget);R.bindFramebuffer(L.READ_FRAMEBUFFER,h.__webglFramebuffer),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Re.get(e).__webglTexture,i,d+n),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Re.get(t).__webglTexture,a,m+n)),L.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,L.DEPTH_BUFFER_BIT,L.NEAREST);R.bindFramebuffer(L.READ_FRAMEBUFFER,null),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||Re.has(e)){let n=Re.get(e),r=Re.get(t);R.bindFramebuffer(L.READ_FRAMEBUFFER,ie),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,ae);for(let e=0;e<c;e++)w?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,n.__webglTexture,i),T?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,r.__webglTexture,a),i===0?T?L.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):L.copyTexSubImage2D(v,a,f,p,l,u,o,s):L.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,L.COLOR_BUFFER_BIT,L.NEAREST);R.bindFramebuffer(L.READ_FRAMEBUFFER,null),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?L.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?L.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):L.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):L.texSubImage2D(L.TEXTURE_2D,a,f,p,o,s,g,_,h);R.pixelStorei(L.UNPACK_ROW_LENGTH,y),R.pixelStorei(L.UNPACK_IMAGE_HEIGHT,b),R.pixelStorei(L.UNPACK_SKIP_PIXELS,x),R.pixelStorei(L.UNPACK_SKIP_ROWS,S),R.pixelStorei(L.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&L.generateMipmap(v),R.unbindTexture()},this.initRenderTarget=function(e){Re.get(e).__webglFramebuffer===void 0&&z.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?z.setTextureCube(e,0):e.isData3DTexture?z.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?z.setTexture2DArray(e,0):z.setTexture2D(e,0),R.unbindTexture()},this.resetState=function(){oe=0,se=0,I=null,R.reset(),at.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return He}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ft._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ft._getUnpackColorSpace()}},rd=null;function id(){if(rd)return rd;let e=new xi(new Uint8Array([82,78,94,255,152,148,160,255,218,215,218,255,255,255,250,255]),4,1,w);return e.minFilter=r,e.magFilter=r,e.generateMipmaps=!1,e.needsUpdate=!0,rd=e,e}function Y(e,t={}){return new zo({color:e,map:t.map??null,gradientMap:id(),emissive:t.emissive??0,emissiveIntensity:t.emissiveIntensity??0,transparent:t.transparent??!1,opacity:t.opacity??1,side:t.side??0})}var ad=new Map;function od(e){let t=ad.get(e);return t||(t=new Oi({color:new Mn(e),transparent:!0,opacity:.88}),ad.set(e,t)),t}var sd=new Map;function cd(e){let t=sd.get(e);return t||(t=new si({color:new Mn(e),side:1}),sd.set(e,t)),t}function X(e,t=.0045,n=`#231714`){let r=e.geometry.clone();r.attributes.normal||r.computeVertexNormals();let i=r.attributes.position,a=r.attributes.normal,o=new Map,s=e=>`${Math.round(i.getX(e)*1e4)},${Math.round(i.getY(e)*1e4)},${Math.round(i.getZ(e)*1e4)}`;for(let e=0;e<i.count;e++){let t=s(e),n=o.get(t);n||(n=new W,o.set(t,n)),n.x+=a.getX(e),n.y+=a.getY(e),n.z+=a.getZ(e)}for(let e of o.values())e.lengthSq()>1e-8&&e.normalize();let c=Math.max(.25,Math.abs(e.scale.x)),l=Math.max(.25,Math.abs(e.scale.y)),u=Math.max(.25,Math.abs(e.scale.z));for(let e=0;e<i.count;e++){let n=o.get(s(e));i.setXYZ(e,i.getX(e)+n.x*t/c,i.getY(e)+n.y*t/l,i.getZ(e)+n.z*t/u)}i.needsUpdate=!0;let d=new K(r,cd(n));return d.castShadow=!1,d.receiveShadow=!1,e.add(d),d}function ld(e,t=25,n=`#1a1423`){let r=new Bi(new ra(e.geometry,t),od(n));return r.renderOrder=1,e.add(r),r}function ud(e,t,n,r,i){let a=new K(new Ki(e,t,n),Y(r,{emissive:i?.emissive,emissiveIntensity:i?.emissiveIntensity}));return a.castShadow=i?.castShadow??!0,a.receiveShadow=i?.receiveShadow??!0,ld(a,i?.threshold??25,i?.outlineColor??`#1a1423`),a}function Z(e,t,n,r,i=20,a=28){let o=new K(new Yi(e,t,n,i),Y(r));return o.castShadow=!0,o.receiveShadow=!0,ld(o,a),o}function dd(e,t,n=28,r=20){let i=new K(new q(e,n,r),Y(t));return i.castShadow=!0,i.receiveShadow=!0,X(i,Math.max(.0025,e*.045),`#1a1423`),i}function fd(e,t,n,r=.025,i=3){let a=Math.min(e,t,n)*.42,o=Math.max(5e-4,Math.min(r,a)),s=Math.max(1,Math.round(i)),c=o*.5,l=o*.5,u=Math.max(2e-4,e-c*2),d=Math.max(2e-4,t-c*2),f=Math.max(2e-4,n-c*2),p=u/2,m=d/2,h=Math.min(l,p*.9,m*.9),g=new Pa;g.moveTo(-p+h,-m),g.lineTo(p-h,-m),g.quadraticCurveTo(p,-m,p,-m+h),g.lineTo(p,m-h),g.quadraticCurveTo(p,m,p-h,m),g.lineTo(-p+h,m),g.quadraticCurveTo(-p,m,-p,m-h),g.lineTo(-p,-m+h),g.quadraticCurveTo(-p,-m,-p+h,-m);let _=new yo(g,{depth:f,bevelEnabled:!0,bevelThickness:c,bevelSize:c,bevelSegments:s,curveSegments:s});return _.center(),_.computeVertexNormals(),_}function Q(e,t,n,r,i){let a=new K(fd(e,t,n,i?.radius??.025,i?.smoothness??3),Y(r,{map:i?.map,emissive:i?.emissive,emissiveIntensity:i?.emissiveIntensity}));a.castShadow=i?.castShadow??!0,a.receiveShadow=i?.receiveShadow??!0;let o=i?.outlineColor??`#1a1423`;if(i?.smoothOutline){let r=Math.min(e,t,n);X(a,i?.outlineThickness??Math.max(.002,Math.min(.0055,r*.035)),o)}else ld(a,i?.threshold??38,o);return a}function pd(e,t=24,n=`#ffffff`,r=.003,i){let a=new Co(e,Math.max(8,t));a.computeVertexNormals();let o=new K(a,Y(n,{emissive:i?.emissive,emissiveIntensity:i?.emissiveIntensity,side:i?.side??0}));return o.castShadow=i?.castShadow??!0,o.receiveShadow=i?.receiveShadow??!0,X(o,r,i?.outlineColor??`#1a1423`),o}var md=class{root=new G;colliders=[];ramps=[];coverZones=[];holeExits=[];nestInteractables=[];traps=[];hotspots=[];lootVisuals=new Map;auditEntries=[];animatedObjects=[];trapSnapHooks=new Map;trophySlots=[];comfortDecorTiers=[];nestTvChannel=0;nestTvOn=!1;nestTvPowerAnim=0;nestCookingTimer=0;nestPotPeekTimer=0;nestBedSleeping=!1;nestBedSleepBlend=0;nestChairOccupied=!1;nestChairRockAmp=0;nestFridgeOpen=!1;nestFridgeDoorAngle=0;nestWardrobeOpen=!1;nestWardrobeDoorAngle=0;guitarStrumTimer=0;guitarPickedUp=!1;fridgeFoodContainer=null;nestTvLight=null;nestStoveLight=null;hemiLight=null;moonDirLight=null;livingLampLight=null;kitchenLampLight=null;nestMainLight=null;moodInNest=!1;moodChase=0;curNestBlend=0;curChaseBlend=0;yarnBallState;marblePouchState;secretBoxes=[];currentCalendarInfo=null;balconySkyMat=null;balconyMoonMat=null;catSkyMat=null;catMoonMat=null;calendarCanvas=null;calendarTex=null;seasonalParticles=[];seasonalParticleKind=`PETAL`;lightningTimer=7;lightningFlash=0;catLifeSpots={bedPos:new W(-.45,0,-2.55),scratchStandPos:new W(.76,0,-2.02),scratchFaceYaw:Math.PI,sunSpotPos:new W(1.52,0,2.48),toyFishPos:new W(-.35,0,.55),catRoomDoorIn:new W(-4.52,0,-1.12),catRoomDoorOut:new W(-3.42,0,-1.12),catRoomCenter:new W(-5.58,0,-.15),catRoomToyPos:new W(-6.22,0,-.12),catRoomShelfRoute:[new W(-4.55,.24,-2.76),new W(-5.18,.48,-2.76),new W(-5.85,.72,-2.76),new W(-6.58,.96,-2.76)],catRoomShelfExit:new W(-4.62,0,-2.18)};roomBounds={minX:-3.92,maxX:3.92,minZ:-3.12,maxZ:3.12};worldBounds={minX:-7.32,maxX:3.92,minZ:-5.56,maxZ:3.12};build(e){return this.buildLighting(),this.buildRoomShell(),this.buildRatNestRoom(),this.buildCatRoom(),this.buildBaseboardHoles(),this.buildLivingRoom(),this.buildKitchen(),this.buildBalcony(),this.buildLootItems(e),{root:this.root,colliders:this.colliders,ramps:this.ramps,coverZones:this.coverZones,holeExits:this.holeExits,nestInteractables:this.nestInteractables,traps:this.traps,hotspots:this.hotspots,lootVisuals:this.lootVisuals,roomBounds:this.roomBounds,worldBounds:this.worldBounds,auditEntries:this.auditEntries,yarnBall:this.yarnBallState,marblePouch:this.marblePouchState,cycleNestTvChannel:()=>this.cycleNestTvChannelInternal(),toggleNestTvPower:()=>this.toggleNestTvPowerInternal(),isNestTvOn:()=>this.nestTvOn,triggerNestCookingEffect:()=>{this.nestCookingTimer=5,this.nestPotPeekTimer=0},triggerNestPotLidPeek:()=>{this.nestPotPeekTimer=1.35},setBedSleepingVisual:e=>{this.nestBedSleeping=e},setChairOccupied:e=>{this.nestChairOccupied=e},toggleNestFridgeDoor:e=>(this.nestFridgeOpen=e===void 0?!this.nestFridgeOpen:e,this.nestFridgeOpen),isNestFridgeOpen:()=>this.nestFridgeOpen,syncFridgeFoodVisuals:(e,t)=>this.syncFridgeFoodVisualsInternal(e,t),toggleNestWardrobeDoor:e=>(this.nestWardrobeOpen=e===void 0?!this.nestWardrobeOpen:e,this.nestWardrobeOpen),isNestWardrobeOpen:()=>this.nestWardrobeOpen,triggerGuitarStrumVisual:()=>{this.guitarStrumTimer=1.45},setGuitarPickedUp:e=>{this.guitarPickedUp=e},catLifeSpots:this.catLifeSpots,secretBoxes:this.secretBoxes,applyCalendarTheme:(e,t)=>this.applyCalendarThemeInternal(e,t),syncNestTrophies:(e,t)=>this.syncNestTrophiesInternal(e,t),setLightingMood:(e,t)=>{this.moodInNest=e,this.moodChase=H.clamp(t,0,1)},triggerTrapSnapVisual:e=>{this.trapSnapHooks.get(e)?.()},updateAnimations:(e,t)=>{this.nestCookingTimer>0&&(this.nestCookingTimer=Math.max(0,this.nestCookingTimer-t)),this.nestPotPeekTimer>0&&(this.nestPotPeekTimer=Math.max(0,this.nestPotPeekTimer-t)),this.guitarStrumTimer>0&&(this.guitarStrumTimer=Math.max(0,this.guitarStrumTimer-t));let n=+!!this.nestTvOn;this.nestTvPowerAnim+=(n-this.nestTvPowerAnim)*Math.min(1,t*11),this.updateLightingMood(t);for(let n of this.animatedObjects)n(e,t)}}}addAuditBox(e,t,n,r,i,a,o,s,c){this.auditEntries.push({id:e,category:t,box:new Xn(new W(n,r,i),new W(a,o,s)),supportId:c?.supportId,allowOverlapWith:c?.allowOverlapWith})}addBoxCollider(e,t,n,r,i,a,o,s){this.colliders.push({id:e,box:new Xn(new W(t,n,r),new W(i,a,o)),walkableTop:s?.walkableTop??!1,blocksCat:s?.blocksCat??!0,label:s?.label})}getTvChannelMeta(e){let t=[{channelName:`频道 01 · ??? 叽里咕噜剧场`,moodText:`两个巨大人类脑袋对着彼此狂吐问号，灰豆歪着头完全听不懂但看得津津有味！`,color:0xffd166},{channelName:`频道 02 · ??? 抽象飞蛋艺术片`,moodText:`荷包蛋、三角眼和彩色漩涡在屏幕里转圈圈，人类半夜都在看什么奇奇怪怪的东西呀？`,color:0xc77dff},{channelName:`频道 03 · ??? 神秘大猫健美操`,moodText:`屏幕里的剪影大猫正举着哑铃疯狂扭动，灰豆下意识攥紧了瓶盖头盔！`,color:5032432},{channelName:`频道 04 · 深夜彩条 & 滋滋雪花`,moodText:`滋滋滋的黑白雪花夹杂七色彩条，听着倒还挺催眠……`,color:9494767}];return t[(e%t.length+t.length)%t.length]}toggleNestTvPowerInternal(){this.nestTvOn=!this.nestTvOn;let e=this.getTvChannelMeta(this.nestTvChannel);return this.nestTvLight&&this.nestTvLight.color.setHex(e.color),this.nestTvOn?{isOn:!0,channelName:e.channelName,moodText:`啪嗒！小电视开机了——正在播 ${e.channelName}，${e.moodText}`}:{isOn:!1,channelName:`已关机`,moodText:`啪嗒！小电视缩成一个小白点熄灭了，鼠窝安静下来。`}}cycleNestTvChannelInternal(){this.nestTvOn?this.nestTvChannel=(this.nestTvChannel+1)%4:this.nestTvOn=!0;let e=this.getTvChannelMeta(this.nestTvChannel);return this.nestTvLight&&this.nestTvLight.color.setHex(e.color),{channelName:e.channelName,moodText:e.moodText}}syncNestTrophiesInternal(e,t){let n=new Set(e);for(let e of this.trophySlots)e.mesh.visible=n.has(e.lootId);this.comfortDecorTiers.forEach((e,n)=>{e.visible=t>=n+2})}syncFridgeFoodVisualsInternal(e,t){if(!this.fridgeFoodContainer)return;for(;this.fridgeFoodContainer.children.length>0;)this.fridgeFoodContainer.remove(this.fridgeFoodContainer.children[0]);let n=new Map(t.map(e=>[e.id,e])),r=[[2.45,.176,-4.7],[2.45,.176,-4.62],[2.45,.176,-4.54],[2.45,.316,-4.7],[2.45,.316,-4.62],[2.45,.316,-4.54]];e.slice(0,r.length).forEach((e,t)=>{let i=n.get(e);if(!i)return;let[a,o,s]=r[t],c=this.createLootMesh(i.visualType,i.color);c.scale.setScalar(.54);let l=new Xn().setFromObject(c),u=new G;u.add(c),u.position.set(a,o-l.min.y,s),this.fridgeFoodContainer.add(u)})}updateLightingMood(e){let t=Math.min(1,Math.max(.01,e)*4.5),n=+!!this.moodInNest,r=this.moodInNest?0:this.moodChase;if(this.curNestBlend=H.lerp(this.curNestBlend,n,t),this.curChaseBlend=H.lerp(this.curChaseBlend,r,t),this.hemiLight){let e=new Mn(7046363),t=new Mn(0xffd699),n=new Mn(0xb84a6f),r=new Mn(2432568),i=new Mn(6044193),a=new Mn(3806246),o=e.clone().lerp(n,this.curChaseBlend*.75).lerp(t,this.curNestBlend),s=r.clone().lerp(a,this.curChaseBlend*.65).lerp(i,this.curNestBlend);this.hemiLight.color.copy(o),this.hemiLight.groundColor.copy(s),this.hemiLight.intensity=.85+this.curNestBlend*.22+this.curChaseBlend*.12}if(this.moonDirLight){let e=new Mn(9358054),t=new Mn(0xff8fa3);this.moonDirLight.color.copy(e).lerp(t,this.curChaseBlend*.45),this.moonDirLight.intensity=1-this.curNestBlend*.45}if(this.livingLampLight){let e=this.currentCalendarInfo?.theme===`STORM_BLACKOUT`?1.15:0;this.livingLampLight.intensity=Math.max(.85,3-this.curChaseBlend*.55-e+this.lightningFlash*2.1)}if(this.kitchenLampLight){let e=this.currentCalendarInfo?.theme===`STORM_BLACKOUT`?1.05:0;this.kitchenLampLight.intensity=Math.max(.75,2.35-this.curChaseBlend*.35-e+this.lightningFlash*1.8)}if(this.nestMainLight){let e=this.nestBedSleepBlend*1.55;this.nestMainLight.intensity=Math.max(1.15,3+this.curNestBlend*.65-e)}this.currentCalendarInfo?.theme===`STORM_BLACKOUT`&&(this.lightningTimer-=e,this.lightningTimer<=0&&(this.lightningFlash=1,this.lightningTimer=7.5+Math.random()*7)),this.lightningFlash>0&&(this.lightningFlash=Math.max(0,this.lightningFlash-e*3.8))}drawWallCalendar(e){if(!this.calendarCanvas||!this.calendarTex)return;let t=this.calendarCanvas.getContext(`2d`);t.fillStyle=`#fff8e7`,t.fillRect(0,0,256,320),t.fillStyle={SPRING:`#ff8fab`,SUMMER:`#2ec4b6`,AUTUMN:`#f4a261`,WINTER:`#4cc9f0`}[e.season],t.fillRect(0,0,256,86),t.strokeStyle=`#1a1423`,t.lineWidth=8,t.strokeRect(4,4,248,312),t.fillStyle=`#ffffff`,t.font=`900 34px "PingFang SC", sans-serif`,t.textAlign=`center`,t.fillText(`${e.seasonIcon} ${e.seasonName} · 第${e.week}周`,128,56),t.fillStyle=`#1a1423`,t.font=`900 84px "PingFang SC", sans-serif`,t.fillText(`${e.day}`,128,178),t.font=`900 28px "PingFang SC", sans-serif`,t.fillStyle=`#c75f1f`,t.fillText(`${e.weekdayLabel}`,128,224),t.font=`800 22px "PingFang SC", sans-serif`,t.fillStyle=`#3d405b`,t.fillText(`${e.themeIcon} ${e.themeName}`,128,276),this.calendarTex.needsUpdate=!0}applyCalendarThemeInternal(e,t){this.currentCalendarInfo=e,this.seasonalParticleKind=e.particleKind,this.balconySkyMat&&(this.balconySkyMat.color.set(e.skyColor),this.balconySkyMat.emissive.set(e.skyColor)),this.catSkyMat&&(this.catSkyMat.color.set(e.skyColor),this.catSkyMat.emissive.set(e.skyColor)),this.balconyMoonMat&&this.balconyMoonMat.color.set(e.moonColor),this.catMoonMat&&this.catMoonMat.color.set(e.moonColor);for(let t of this.seasonalParticles)t.material.color.set(e.particleColor);this.drawWallCalendar(e);let n=new Set(t);for(let t of this.secretBoxes){let r=t.theme===`ALWAYS`||t.theme===e.theme;t.mesh.visible=r,t.openedTonight=n.has(t.id),t.lidPivot.rotation.x=t.openedTonight?-1.45:0}}buildLighting(){let e=new ls(7046363,2432568,.85);this.root.add(e),this.hemiLight=e;let t=new Es(9358054,1);t.position.set(1.2,4.2,5.5),t.castShadow=!0,t.shadow.mapSize.set(1024,1024),t.shadow.camera.near=.5,t.shadow.camera.far=14,t.shadow.camera.left=-5,t.shadow.camera.right=5,t.shadow.camera.top=5,t.shadow.camera.bottom=-5,this.root.add(t),this.moonDirLight=t;let n=new Cs(0xffb84d,3,7.2,1.45);n.position.set(-3.1,1.38,.72),this.root.add(n),this.livingLampLight=n;let r=new Cs(0xe4f6ff,2.35,6.8,1.35);r.position.set(2.05,1.95,.05),this.root.add(r),this.kitchenLampLight=r;let i=new Cs(0xffc278,3,6.4,1.25);i.position.set(0,.96,-4.45),this.root.add(i),this.nestMainLight=i}buildRoomShell(){let t=document.createElement(`canvas`);t.width=256,t.height=256;let n=t.getContext(`2d`);n.fillStyle=`#c98850`,n.fillRect(0,0,256,256);for(let e=0;e<8;e++){n.fillStyle=e%2==0?`#bd7a44`:`#d4945c`,n.fillRect(0,e*32,256,30),n.fillStyle=`#5e3820`,n.fillRect(0,e*32+30,256,2);let t=e*73%200+28;n.fillRect(t,e*32,2,30)}let i=new Hi(t);i.wrapS=e,i.wrapT=e,i.repeat.set(6,5),i.magFilter=r;let a=new K(new To(4.3,5.1),Y(`#ffffff`,{map:i}));a.rotation.x=-Math.PI/2,a.position.set(-1.85,0,-.65),a.receiveShadow=!0,this.root.add(a),this.addAuditBox(`living_floor`,`STRUCTURE`,-4,-.02,-3.2,.3,0,1.9);let o=document.createElement(`canvas`);o.width=128,o.height=128;let s=o.getContext(`2d`);s.fillStyle=`#f8f9fa`,s.fillRect(0,0,128,128),s.fillStyle=`#72cbb7`,s.fillRect(0,0,64,64),s.fillRect(64,64,64,64),s.strokeStyle=`#2d4a53`,s.lineWidth=3,s.strokeRect(0,0,128,128);let c=new Hi(o);c.wrapS=e,c.wrapT=e,c.repeat.set(7,9),c.magFilter=r;let l=new K(new To(3.7,5.1),Y(`#ffffff`,{map:c}));l.rotation.x=-Math.PI/2,l.position.set(2.15,.001,-.65),l.receiveShadow=!0,this.root.add(l),this.addAuditBox(`kitchen_floor`,`STRUCTURE`,.3,-.02,-3.2,4,.001,1.9);let u=new K(new To(8,1.3),Y(`#7c90a0`));u.rotation.x=-Math.PI/2,u.position.set(0,.002,2.55),u.receiveShadow=!0,this.root.add(u),this.addAuditBox(`balcony_floor`,`STRUCTURE`,-4,-.02,1.9,4,.002,3.2);let d=Y(`#b97d4b`),f=new K(new To(.5,.16),d);f.rotation.x=-Math.PI/2,f.position.set(-1.65,.0015,-3.22),f.receiveShadow=!0,this.root.add(f),this.addAuditBox(`tunnel_bridge_living`,`STRUCTURE`,-1.9,-.002,-3.3,-1.4,.0015,-3.14);let p=new K(new To(.5,.16),d);p.rotation.x=-Math.PI/2,p.position.set(1.85,.0015,-3.22),p.receiveShadow=!0,this.root.add(p),this.addAuditBox(`tunnel_bridge_kitchen`,`STRUCTURE`,1.6,-.002,-3.3,2.1,.0015,-3.14);let m=this.createStripedWallpaperTex(`#f5dca8`,`#ecd093`),h=this.createSubwayTileTex(`#d8f3f8`,`#b5e2ee`),g=2.6,_=new K(new Ki(4.28,2.3600000000000003,.14),Y(`#ffffff`,{map:m}));_.position.set(-1.86,1.4200000000000002,-3.22),ld(_,25),this.root.add(_),this.addAuditBox(`north_upper_living`,`STRUCTURE`,-4,.24,-3.29,.28,g,-3.15);let v=new K(new Ki(3.72,2.3600000000000003,.14),Y(`#ffffff`,{map:h}));v.position.set(2.14,1.4200000000000002,-3.22),ld(v,25),this.root.add(v),this.addAuditBox(`north_upper_kitchen`,`STRUCTURE`,.28,.24,-3.29,4,g,-3.15),[[-4,-1.86,`#704427`],[-1.44,.28,`#704427`],[.28,1.64,`#50727b`],[2.06,4,`#50727b`]].forEach(([e,t,n],r)=>{let i=ud(t-e,.24,.14,n,{castShadow:!1});i.position.set((e+t)/2,.12,-3.22),this.root.add(i),this.addBoxCollider(`north_wall_seg_${r}`,e,0,-3.29,t,2.6,-3.15),this.addAuditBox(`north_wall_seg_${r}`,`STRUCTURE`,e,0,-3.29,t,.24,-3.15)}),this.addBoxCollider(`north_lintel_living`,-1.86,.24,-3.29,-1.44,2.6,-3.15),this.addBoxCollider(`north_lintel_kitchen`,1.64,.24,-3.29,2.06,2.6,-3.15);let y=new K(new Ki(.14,g,1.57),Y(`#ffffff`,{map:m}));y.position.set(-4.07,g/2,-2.505),ld(y,25),this.root.add(y),this.addBoxCollider(`west_wall_north`,-4.14,0,-3.29,-4,g,-1.72,{label:`西墙北段`}),this.addAuditBox(`west_wall_north`,`STRUCTURE`,-4.14,0,-3.29,-4,g,-1.72);let b=new K(new Ki(.14,g,3.72),Y(`#ffffff`,{map:m}));b.position.set(-4.07,g/2,1.34),ld(b,25),this.root.add(b),this.addBoxCollider(`west_wall_south`,-4.14,0,-.52,-4,g,3.2,{label:`西墙南段`}),this.addAuditBox(`west_wall_south`,`STRUCTURE`,-4.14,0,-.52,-4,g,3.2);let x=new K(new Ki(.14,.65,1.2),Y(`#ffffff`,{map:m}));x.position.set(-4.07,2.275,-1.12),ld(x,25),this.root.add(x),this.addBoxCollider(`west_door_lintel`,-4.14,1.95,-1.72,-4,g,-.52),this.addAuditBox(`west_door_lintel`,`STRUCTURE`,-4.14,1.95,-1.72,-4,g,-.52);let S=ud(.05,.13,1.43,`#6b4226`,{castShadow:!1});S.position.set(-3.975,.065,-2.435),this.root.add(S),this.addAuditBox(`west_baseboard_n`,`STRUCTURE`,-4,0,-3.15,-3.95,.13,-1.72);let C=ud(.04,.52,1.43,`#a97142`,{castShadow:!1});C.position.set(-3.98,.39,-2.435),this.root.add(C),this.addAuditBox(`west_wainscot_n`,`STRUCTURE`,-4,.13,-3.15,-3.96,.65,-1.72);let w=ud(.05,.13,2.32,`#6b4226`,{castShadow:!1});w.position.set(-3.975,.065,.64),this.root.add(w),this.addAuditBox(`west_baseboard_s`,`STRUCTURE`,-4,0,-.52,-3.95,.13,1.8);let T=ud(.04,.52,2.32,`#a97142`,{castShadow:!1});T.position.set(-3.98,.39,.64),this.root.add(T),this.addAuditBox(`west_wainscot_s`,`STRUCTURE`,-4,.13,-.52,-3.96,.65,1.8);let E=new K(new Ki(.14,g,6.49),Y(`#ffffff`,{map:h}));E.position.set(4.07,g/2,-.045),ld(E,25),this.root.add(E),this.addBoxCollider(`east_wall`,4,0,-3.29,4.14,g,3.2,{label:`东墙`}),this.addAuditBox(`east_wall`,`STRUCTURE`,4,0,-3.29,4.14,g,3.2);let D=ud(.05,.13,4.95,`#3d5a80`,{castShadow:!1});D.position.set(3.975,.065,-.675),this.root.add(D),this.addAuditBox(`east_baseboard`,`STRUCTURE`,3.95,0,-3.15,4,.13,1.8);let O=new K(new To(8.2,6.5),Y(`#2b2d42`));O.rotation.x=Math.PI/2,O.position.set(0,g,-.04),this.root.add(O);let k=ud(.18,2.6,1.5,`#f2cc8f`,{castShadow:!1});k.position.set(.28,1.3,-2.4),this.root.add(k),this.addBoxCollider(`divider_north`,.19,0,-3.15,.37,2.6,-1.58),this.addAuditBox(`divider_north`,`STRUCTURE`,.19,0,-3.15,.37,2.6,-1.65);let A=ud(.18,2.6,.95,`#f2cc8f`,{castShadow:!1});A.position.set(.28,1.3,1.425),this.root.add(A),this.addBoxCollider(`divider_south`,.19,0,.88,.37,2.6,1.9),this.addAuditBox(`divider_south`,`STRUCTURE`,.19,0,.95,.37,2.6,1.9);let j=ud(.22,.56,2.6,`#e07a5f`,{castShadow:!1});j.position.set(.28,2.32,-.35),this.root.add(j),this.addAuditBox(`divider_top`,`STRUCTURE`,.17,2.04,-1.65,.39,2.6,.95);let M=Q(.24,2.04,.07,`#9c6644`,{radius:.015,castShadow:!1});M.position.set(.28,1.02,-1.615),this.root.add(M),this.addAuditBox(`arch_trim_n`,`STRUCTURE`,.16,0,-1.65,.4,2.04,-1.58);let N=Q(.24,2.04,.07,`#9c6644`,{radius:.015,castShadow:!1});N.position.set(.28,1.02,.915),this.root.add(N),this.addAuditBox(`arch_trim_s`,`STRUCTURE`,.16,0,.88,.4,2.04,.95);let P=Q(.24,2.6,.18,`#3d5a80`,{radius:.018});P.position.set(-3.88,1.3,1.89),this.root.add(P),this.addBoxCollider(`balcony_post_l`,-4,0,1.8,-3.76,2.6,1.98),this.addAuditBox(`balcony_post_l`,`STRUCTURE`,-4,0,1.8,-3.76,2.6,1.98);let ee=Q(.24,2.6,.18,`#3d5a80`,{radius:.018});ee.position.set(3.88,1.3,1.89),this.root.add(ee),this.addBoxCollider(`balcony_post_r`,3.76,0,1.8,4,2.6,1.98),this.addAuditBox(`balcony_post_r`,`STRUCTURE`,3.76,0,1.8,4,2.6,1.98);let F=ud(7.52,.016,.08,`#98c1d9`,{castShadow:!1});F.position.set(0,.008,1.94),this.root.add(F),this.addAuditBox(`balcony_track`,`STRUCTURE`,-3.76,0,1.9,3.76,.016,1.98)}buildRatNestRoom(){let e=new G,t=-2.65,n=2.65,r=-5.62,i=-3.29,a=5.3,o=2.33,s=1.18,c=-4.455,l=new K(new To(a,o),Y(`#dba06a`));l.rotation.x=-Math.PI/2,l.position.set(0,.002,c),l.receiveShadow=!0,e.add(l),this.addAuditBox(`nest_floor`,`STRUCTURE`,t,-.02,r,n,.002,i);let u=this.createStripedWallpaperTex(`#fff0d4`,`#fce0b0`),d=new K(new Ki(a,s,.1),Y(`#ffffff`,{map:u}));d.position.set(0,s/2,-5.67),ld(d,25),e.add(d),this.addBoxCollider(`nest_wall_back`,-2.75,0,-5.74,2.75,s,r),this.addAuditBox(`nest_wall_back`,`STRUCTURE`,t,0,-5.72,n,s,r);let f=2.43,p=-4.505,m=new K(new Ki(.1,s,f),Y(`#ffffff`,{map:u}));m.position.set(-2.6999999999999997,s/2,p),ld(m,25),e.add(m),this.addBoxCollider(`nest_wall_left`,-2.75,0,-5.72,t,s,i),this.addAuditBox(`nest_wall_left`,`STRUCTURE`,-2.75,0,-5.72,t,s,i);let h=new K(new Ki(.1,s,f),Y(`#ffffff`,{map:u}));h.position.set(2.6999999999999997,s/2,p),ld(h,25),e.add(h),this.addBoxCollider(`nest_wall_right`,n,0,-5.72,2.75,s,i),this.addAuditBox(`nest_wall_right`,`STRUCTURE`,n,0,-5.72,2.75,s,i);let g=ud(5.5,.1,f,`#8d5524`,{castShadow:!1});g.position.set(0,1.23,p),e.add(g),this.addBoxCollider(`nest_ceiling`,-2.75,1.18,-5.72,2.75,1.28,i,{label:`鼠窝天花板`}),this.addAuditBox(`nest_ceiling`,`STRUCTURE`,-2.75,1.18,-5.72,2.75,1.28,i);for(let t=-2;t<=2;t+=1){let n=ud(.08,.08,o,`#6b4226`,{castShadow:!1});n.position.set(t,1.14,c),e.add(n)}let _=Z(.008,.008,.14,`#3d2817`,8);_.position.set(0,1.1099999999999999,-4.42),e.add(_);let v=pd([new U(.001,-.075),new U(.065,-.065),new U(.105,-.03),new U(.112,0),new U(.105,.03),new U(.065,.065),new U(.001,.075)],24,`#fff1c9`,.0028,{outlineColor:`#5c3a21`,emissive:`#ffbb55`,emissiveIntensity:.78,castShadow:!1});v.position.set(0,.965,-4.42),e.add(v),[{r:.78,y:.0023,c:`#e76f51`},{r:.56,y:.0027,c:`#ffd166`},{r:.32,y:.0031,c:`#2ec4b6`}].forEach(t=>{let n=new K(new Ji(t.r,32),Y(t.c));n.rotation.x=-Math.PI/2,n.position.set(.02,t.y,-4.35),e.add(n)});let y=-5.32,b=Q(.76,.2,.3,`#b57b4c`,{radius:.018});b.position.set(0,.1,y),e.add(b);let x=Q(.46,.34,.24,`#56cfe1`,{radius:.032});x.position.set(-.04,.37,y),e.add(x),[.39,.32].forEach(t=>{let n=Z(.022,.022,.016,`#ffd166`,14);n.rotation.x=Math.PI/2,n.position.set(.145,t,-5.192),e.add(n)}),[-1,1].forEach(t=>{let n=Z(.005,.005,.18,`#6c757d`,8);n.position.set(-.04+t*.06,.61,y),n.rotation.z=-t*.42,e.add(n)});let S=document.createElement(`canvas`);S.width=256,S.height=176;let C=S.getContext(`2d`),w=new Hi(S),T=new K(new To(.32,.24),new si({map:w}));T.position.set(-.08,.37,-5.198),e.add(T);let E=new Cs(0xffd166,0,1.9);E.position.set(0,.38,-5.0600000000000005),e.add(E),this.nestTvLight=E;let D=new si({color:0xff4d6d}),O=new K(new q(.011,10,8),D);O.position.set(.145,.265,-5.195),e.add(O);let k=pd([new U(.001,0),new U(.036,0),new U(.046,.065),new U(.038,.065),new U(.032,.015),new U(.001,.015)],18,`#e76f51`,.0022);k.position.set(.28,.2,-5.300000000000001),e.add(k);let A=new K(new qi(.028,.052,8,16),Y(`#52b788`));A.position.set(.28,.27,-5.300000000000001),X(A,.0022,`#1a1423`),e.add(A);let j=Q(.11,.022,.065,`#3a86ff`,{radius:.009,smoothOutline:!0});j.position.set(-.29,.211,-5.2700000000000005),j.rotation.y=.25,e.add(j);let M=-1;this.animatedObjects.push(e=>{if(e-M<.065)return;M=e,D.color.setHex(this.nestTvOn?5420936:0xff4d6d),this.nestTvLight&&(this.nestTvLight.intensity=this.nestTvPowerAnim*.92);let t=this.nestTvPowerAnim;if(C.fillStyle=`#141724`,C.fillRect(0,0,256,176),t<.04){C.strokeStyle=`rgba(255,255,255,0.09)`,C.lineWidth=14,C.beginPath(),C.moveTo(24,150),C.lineTo(130,18),C.stroke(),C.fillStyle=`rgba(255, 77, 109, 0.75)`,C.beginPath(),C.arc(234,158,4,0,Math.PI*2),C.fill(),w.needsUpdate=!0;return}C.save();let n=Math.max(.04,t),r=t<.28?t/.28:1;C.translate(128,88),C.scale(r,n),C.translate(-128,-88);let i=this.nestTvChannel;if(i===0){C.fillStyle=`#ffe8a3`,C.fillRect(0,0,256,176),C.fillStyle=`#f4a261`,C.fillRect(0,126,256,50);let t=Math.abs(Math.sin(e*9)),n=Math.abs(Math.cos(e*7.5));C.fillStyle=`#2b2d42`,C.beginPath(),C.arc(62,92,28,.2+t*.4,Math.PI*2-.2-t*.4),C.lineTo(62,92),C.fill(),C.fillStyle=`#5e60ce`,C.beginPath(),C.arc(194,92,28,Math.PI+.2+n*.4,Math.PI*3-.2-n*.4),C.lineTo(194,92),C.fill();let r=[`?`,`!`,`@`,`#`,`%`,`&`,`※`,`§`];C.font=`900 22px monospace`;for(let t=0;t<6;t++){let n=e*3.2+t*1.05,i=128+Math.cos(n)*34,a=64+Math.sin(n*1.4)*24;C.fillStyle=t%2==0?`#e63946`:`#1d3557`,C.fillText(r[(t+Math.floor(e*4))%r.length],i-8,a)}}else if(i===1){C.fillStyle=`#240046`,C.fillRect(0,0,256,176);for(let t=0;t<5;t++){let n=(e*38+t*32)%150+10;C.strokeStyle=t%2==0?`#ff6b6b`:`#4cc9f0`,C.lineWidth=4,C.beginPath(),C.arc(128,88,n,0,Math.PI*2),C.stroke()}let t=74+Math.sin(e*3.1)*26,n=86+Math.cos(e*4.2)*22;C.fillStyle=`#ffffff`,C.beginPath(),C.ellipse(t,n,26,19,Math.sin(e*3)*.4,0,Math.PI*2),C.fill(),C.fillStyle=`#ffbe0b`,C.beginPath(),C.arc(t+3,n,10,0,Math.PI*2),C.fill();let r=180+Math.cos(e*2.5)*18,i=88+Math.sin(e*3.6)*18;C.fillStyle=`#80ed99`,C.beginPath(),C.moveTo(r,i-28),C.lineTo(r-26,i+22),C.lineTo(r+26,i+22),C.closePath(),C.fill(),C.fillStyle=`#ffffff`;let a=Math.sin(e*4.5)>.85?2:9;C.beginPath(),C.ellipse(r,i+4,11,a,0,0,Math.PI*2),C.fill(),C.fillStyle=`#10002b`,C.beginPath(),C.arc(r,i+4,Math.min(4,a),0,Math.PI*2),C.fill()}else if(i===2){C.fillStyle=`#003049`,C.fillRect(0,0,256,176),C.fillStyle=`#fcbf49`,C.fillRect(0,134,256,42);let t=Math.sin(e*8.5),n=128+t*12,r=Math.abs(t)*20;C.fillStyle=`#f77f00`,C.beginPath(),C.ellipse(n,108,28,32,t*.14,0,Math.PI*2),C.fill(),C.beginPath(),C.arc(n,66,20,0,Math.PI*2),C.fill(),C.beginPath(),C.moveTo(n-18,56),C.lineTo(n-12,34),C.lineTo(n-2,50),C.moveTo(n+18,56),C.lineTo(n+12,34),C.lineTo(n+2,50),C.fill();let i=58-r;C.strokeStyle=`#eae2b7`,C.lineWidth=6,C.beginPath(),C.moveTo(n-56,i),C.lineTo(n+56,i),C.stroke(),C.fillStyle=`#d62828`,C.fillRect(n-64,i-12,12,24),C.fillRect(n+52,i-12,12,24),C.fillStyle=`#fff`,C.font=`900 20px monospace`,C.fillText(t>0?`★ ♪`:`♪ ★`,18,42),C.fillText(t>0?`⚡ ✦`:`✦ ⚡`,194,42)}else{let t=[`#f8f9fa`,`#ffd166`,`#4cc9f0`,`#52b788`,`#c77dff`,`#ff595e`,`#3a86ff`],n=256/t.length;t.forEach((e,t)=>{C.fillStyle=e,C.fillRect(t*n,0,n+1,132)}),C.fillStyle=`#1b263b`,C.fillRect(0,132,256,44);for(let t=0;t<65;t++){let n=(Math.sin(e*47+t*19.3)*.5+.5)*256,r=(Math.cos(e*33+t*11.7)*.5+.5)*176;C.fillStyle=t%2==0?`rgba(255,255,255,0.6)`:`rgba(0,0,0,0.45)`,C.fillRect(n,r,5,3)}C.strokeStyle=`#80ed99`,C.lineWidth=3,C.beginPath();for(let t=16;t<=240;t+=8){let n=154+Math.sin(t*.14+e*12)*9;t===16?C.moveTo(t,n):C.lineTo(t,n)}C.stroke()}C.fillStyle=`rgba(0,0,0,0.12)`;for(let e=0;e<176;e+=6)C.fillRect(0,e,256,2);t<.85&&(C.fillStyle=`rgba(255,255,255,${(1-t)*.9})`,C.fillRect(0,80,256,16)),C.restore(),w.needsUpdate=!0}),this.addBoxCollider(`nest_tv_stand`,-.38,0,-5.48,.38,.56,-5.16),this.addAuditBox(`nest_tv_stand`,`FURNITURE`,-.38,0,-5.48,.38,.56,-5.16),this.nestInteractables.push({id:`NEST_TV`,name:`小电视`,position:new W(0,.2,-5.07),radius:.65}),this.buildNestTrophyShelf(e);let N=new G;N.name=`nest_rocking_chair_pivot`;let P=-.1,ee=-4.25;N.position.set(P,.278,ee),N.rotation.y=Math.PI;let F=`#8d4f28`,te=`#b86b35`;[-.13,.13].forEach(e=>{let t=new K(new Do(.26,.016,16,44,Math.PI*.58),Y(F));t.rotation.y=Math.PI/2,t.rotation.z=-Math.PI*.79,t.position.set(e,0,0),X(t,.0026,`#1a1423`),N.add(t)}),[[-.13,-.1],[.13,-.1],[-.13,.1],[.13,.1]].forEach(([e,t])=>{let n=Z(.013,.013,.098,F,12);n.position.set(e,-.191,t),N.add(n)});let ne=Q(.29,.028,.25,te,{radius:.01});ne.position.set(0,-.128,0),N.add(ne);let re=Q(.23,.042,.21,`#ff6b6b`,{radius:.016,smoothOutline:!0});re.position.set(0,-.093,.005),N.add(re),[-.125,.125].forEach(e=>{let t=Z(.015,.015,.3,F,12);t.position.set(e,.036,-.12),t.rotation.x=-.14,N.add(t)});for(let e=-.08;e<=.081;e+=.04){let t=Z(.007,.007,.26,te,8);t.position.set(e,.032,-.12),t.rotation.x=-.14,N.add(t)}let ie=Q(.29,.04,.032,F,{radius:.012});ie.position.set(0,.195,-.142),N.add(ie),[-.135,.135].forEach(e=>{let t=Z(.012,.012,.095,F,10);t.position.set(e,-.066,.095),N.add(t);let n=Q(.032,.024,.22,te,{radius:.009});n.position.set(e,-.008,-.005),N.add(n)});let ae=new K(new q(.062,28,20),Y(`#ffd166`));ae.scale.set(1.35,.9,.52),ae.position.set(0,-.015,-.072),X(ae,.0028,`#1a1423`),N.add(ae),e.add(N),this.animatedObjects.push((e,t)=>{let n=this.nestChairOccupied?.14:0,r=this.nestChairOccupied?4.5:2.2;this.nestChairRockAmp+=(n-this.nestChairRockAmp)*Math.min(1,t*r),this.nestChairRockAmp<.001?(this.nestChairRockAmp=0,N.rotation.x=0):N.rotation.x=Math.sin(e*2.1)*this.nestChairRockAmp}),this.addBoxCollider(`nest_rocking_chair`,-.28,0,-4.47,.07999999999999999,.48,-4.05,{walkableTop:!1,blocksCat:!0}),this.addAuditBox(`nest_rocking_chair`,`FURNITURE`,-.28,.002,-4.47,.07999999999999999,.48,-4.05),this.nestInteractables.push({id:`ROCKING_CHAIR`,name:`坐上摇摇椅看电视小憩（缓慢恢复体力）`,position:new W(P,.14,ee),seatPosition:new W(P,.206,-4.27),radius:.55});let oe=.45,se=-4.28,I=Z(.036,.05,.13,`#8d5524`,14);I.position.set(oe,.065,se),e.add(I);let ce=Z(.16,.17,.028,`#ef233c`,24);ce.position.set(oe,.144,se),e.add(ce);let le=pd([new U(.001,0),new U(.02,0),new U(.026,.044),new U(.022,.044),new U(.017,.006),new U(.001,.006)],18,`#fff1d0`,.002);le.position.set(.405,.158,-4.260000000000001),e.add(le);let ue=Z(.036,.036,.024,`#ffd166`,3);ue.position.set(.5,.17,-4.3),e.add(ue),this.addBoxCollider(`nest_tea_table`,.28,0,-4.45,.62,.16,-4.11,{walkableTop:!0}),this.addAuditBox(`nest_tea_table`,`FURNITURE`,.28,0,-4.45,.62,.18,-4.11);let de=1.85,fe=-5.32,pe=Q(1.34,.115,.38,`#f8f9fa`,{radius:.014});pe.position.set(de,.0575,fe),e.add(pe),[-.4,0,.4].forEach(t=>{let n=Q(.11,.014,.016,`#adb5bd`,{radius:.004});n.position.set(de+t,.072,-5.126),e.add(n)});let me=Q(1.38,.022,.42,`#c68b59`,{radius:.009});me.position.set(de,.126,fe),e.add(me);let he=Q(.36,.044,.18,`#b07d4f`,{radius:.008});he.position.set(1.53,.022,-5),e.add(he),this.addBoxCollider(`nest_kitchen_step`,1.35,0,-5.09,1.71,.044,-4.91,{walkableTop:!0,label:`厨房踩脚小木凳`}),this.addAuditBox(`nest_kitchen_step`,`FURNITURE`,1.35,0,-5.09,1.71,.044,-4.91);let ge=Z(.088,.092,.012,`#2b2d42`,20);ge.position.set(1.51,.143,fe),e.add(ge);let _e=new K(new Do(.068,.009,8,22),Y(`#ff595e`,{emissive:`#ff7b00`,emissiveIntensity:.95}));_e.rotation.x=Math.PI/2,_e.position.set(1.51,.151,fe),_e.visible=!1,e.add(_e);let ve=new Cs(0xff7b00,0,1.6);ve.position.set(1.51,.25,-5.2),e.add(ve),this.nestStoveLight=ve;let ye=pd([new U(.001,0),new U(.072,0),new U(.082,.038),new U(.08,.072),new U(.07,.072),new U(.068,.01),new U(.001,.01)],24,`#e63946`,.0022);ye.position.set(1.51,.149,fe),e.add(ye);let be=.227,xe=Z(.084,.084,.012,`#ffd166`,20);xe.position.set(1.51,be,fe),e.add(xe);let Se=[];for(let t=0;t<5;t++){let t=new K(new q(.026,12,10),Y(`#ffffff`,{transparent:!0,opacity:.78}));t.visible=!1,e.add(t),Se.push(t)}this.animatedObjects.push(e=>{let t=this.nestCookingTimer>0,n=!t&&this.nestPotPeekTimer>0;if(_e.visible=t,this.nestStoveLight&&(this.nestStoveLight.intensity=t?1.65+Math.sin(e*22)*.35:0),t)xe.position.set(1.51,be+Math.abs(Math.sin(e*18))*.011,fe),xe.rotation.set(0,0,0);else if(n){let e=Math.sin(this.nestPotPeekTimer/1.35*Math.PI);xe.position.set(1.51,be+e*.05,fe-e*.025),xe.rotation.set(-e*.58,0,0)}else xe.position.set(1.51,be,fe),xe.rotation.set(0,0,0);Se.forEach((n,r)=>{if(!t){n.visible=!1;return}n.visible=!0;let i=(e*.85+r*.2)%1;n.position.set(1.51+Math.sin(e*3+r*2)*.036,.247+i*.3,fe+Math.cos(e*2.5+r)*.028),n.scale.setScalar(.45+i*1)})});let Ce=Z(.105,.09,.018,`#ced4da`,20);Ce.position.set(2.1100000000000003,.146,fe),e.add(Ce);let we=Z(.01,.013,.095,`#e9ecef`,10);we.position.set(2.1100000000000003,.188,-5.425000000000001),e.add(we);let Te=Q(.02,.016,.072,`#e9ecef`,{radius:.005});Te.position.set(2.1100000000000003,.236,-5.392),e.add(Te);let Ee=Q(.92,.024,.12,`#b07d4f`,{radius:.008});Ee.position.set(1.8,.44,-5.5600000000000005),e.add(Ee),this.addAuditBox(`nest_spice_shelf`,`FURNITURE`,1.34,.428,r,2.2600000000000002,.452,-5.5);let De=[new U(.001,0),new U(.024,0),new U(.026,.048),new U(.019,.054),new U(.021,.066),new U(.001,.066)];[`#ff595e`,`#ffca3a`,`#8ac926`,`#4cc9f0`,`#b565ff`].forEach((t,n)=>{let r=pd(De,16,t,.002);r.position.set(1.4700000000000002+n*.16,.452,-5.5600000000000005),e.add(r)});let Oe=Q(.34,.032,.36,`#ffe66d`,{radius:.01});Oe.position.set(2.47,.464,-4.62),e.add(Oe);let ke=Q(.34,.036,.36,`#ffe66d`,{radius:.01});ke.position.set(2.47,.018,-4.62),e.add(ke);let Ae=Q(.04,.44,.36,`#ffe66d`,{radius:.008});Ae.position.set(2.62,.24,-4.62),e.add(Ae);let je=Q(.34,.44,.032,`#ffe66d`,{radius:.008});je.position.set(2.47,.24,-4.784),e.add(je);let Me=Q(.34,.44,.032,`#ffe66d`,{radius:.008});Me.position.set(2.47,.24,-4.456),e.add(Me);let L=new K(new Ki(.012,.41,.3),Y(`#eef7ff`,{emissive:`#cde8ff`,emissiveIntensity:.22}));L.position.set(2.592,.24,-4.62),e.add(L);let Ne=Y(`#b8e2ff`,{transparent:!0,opacity:.72});[.172,.312].forEach(t=>{let n=new K(new Ki(.27,.01,.295),Ne);n.position.set(2.45,t,-4.62),e.add(n)}),this.fridgeFoodContainer=new G,e.add(this.fridgeFoodContainer);let Pe=new Cs(0xd9f2ff,0,.65);Pe.position.set(2.44,.36,-4.62),e.add(Pe);let Fe=new G;Fe.position.set(2.295,.24,-4.79);let R=Q(.032,.45,.35,`#ffe66d`,{radius:.012});R.position.set(0,0,.17),Fe.add(R);let Ie=Q(.022,.14,.02,`#ffffff`,{radius:.007});Ie.position.set(-.024,.04,.305),Fe.add(Ie);let Re=document.createElement(`canvas`);Re.width=256,Re.height=256;let z=Re.getContext(`2d`);z.fillStyle=`#fff5c2`,z.fillRect(0,0,256,256),z.fillStyle=`rgba(230, 180, 60, 0.25)`,z.fillRect(0,0,256,36),z.strokeStyle=`#d4a373`,z.lineWidth=4,z.strokeRect(8,8,240,240),z.fillStyle=`#e63946`,z.beginPath(),z.arc(128,28,13,0,Math.PI*2),z.fill(),z.fillStyle=`#2b2118`,z.font=`900 30px "PingFang SC", sans-serif`,z.textAlign=`center`,z.fillText(`🧊 冰箱备忘`,128,80),z.textAlign=`left`,z.font=`800 24px "PingFang SC", sans-serif`,z.fillStyle=`#3d2c20`,z.fillText(`• 奶酪剩 1 块`,32,128),z.fillText(`• 小鱼干待补货`,32,168),z.fillStyle=`#d62828`,z.fillText(`记得趁热做饭!`,32,212);let ze=new Hi(Re),Be=new K(new To(.16,.16),new si({map:ze}));Be.position.set(-.0175,.08,.14),Be.rotation.y=-Math.PI/2,Be.rotation.z=.05,Fe.add(Be),[`#ff595e`,`#2ec4b6`,`#3a86ff`].forEach((e,t)=>{let n=Q(.01,.034,.034,e,{radius:.004});n.position.set(-.019,-.11+t*.052,.075+t*.065),Fe.add(n)}),e.add(Fe),this.animatedObjects.push((e,t)=>{let n=this.nestFridgeOpen?-1.82:0;this.nestFridgeDoorAngle+=(n-this.nestFridgeDoorAngle)*Math.min(1,t*8.5),Fe.rotation.y=this.nestFridgeDoorAngle,Pe.intensity=Math.abs(this.nestFridgeDoorAngle)/1.82*.22}),this.addBoxCollider(`nest_kitchen_counter`,1.1500000000000001,0,-5.53,2.55,.28,-5.11),this.addAuditBox(`nest_kitchen_counter`,`FURNITURE`,1.1500000000000001,0,-5.53,2.55,.28,-5.11),this.addBoxCollider(`nest_mini_fridge`,2.28,0,-4.8,2.64,.48,-4.44,{label:`鼠窝迷你冰箱`}),this.addAuditBox(`nest_mini_fridge`,`FURNITURE`,2.28,0,-4.8,2.64,.48,-4.44),this.nestInteractables.push({id:`NEST_KITCHEN`,name:`在小厨房开火做顿热乎宵夜（回血 / 烹饪美食）`,position:new W(1.6,.14,-4.98),radius:.68}),this.nestInteractables.push({id:`NEST_FRIDGE`,name:`打开迷你小冰箱（保鲜存放 / 查看剩余食材）`,position:new W(2.12,.16,-4.62),radius:.62});let Ve=-.78,He=new G;He.position.set(Ve,0,-5.42);let Ue=Q(.42,.56,.026,`#9c6644`,{radius:.008});Ue.position.set(0,.28,-.115),He.add(Ue);let We=Q(.43,.028,.26,`#8d5524`,{radius:.009});We.position.set(0,.546,0),He.add(We);let Ge=Q(.42,.032,.25,`#8d5524`,{radius:.009});Ge.position.set(0,.016,0),He.add(Ge),[-.198,.198].forEach(e=>{let t=Q(.026,.54,.25,`#b07d4f`,{radius:.008});t.position.set(e,.28,0),He.add(t)});let Ke=Z(.007,.007,.37,`#e9ecef`,10);Ke.rotation.z=Math.PI/2,Ke.position.set(0,.455,0),He.add(Ke),[{x:-.12,c:`#e63946`,h:.14},{x:-.04,c:`#72efdd`,h:.16},{x:.04,c:`#b06c3b`,h:.15},{x:.12,c:`#bc6c25`,h:.13}].forEach(e=>{let t=Z(.003,.003,.035,`#ffd166`,6);t.position.set(e.x,.435,0),He.add(t);let n=Q(.056,e.h,.045,e.c,{radius:.012,smoothOutline:!0});n.position.set(e.x,.42-e.h*.5,0),He.add(n)});let qe=Q(.37,.016,.2,`#ddb892`,{radius:.005});qe.position.set(0,.14,0),He.add(qe);let Je=new G;Je.position.set(-.2,.28,.12);let Ye=Q(.195,.5,.022,`#c68b59`,{radius:.008});Ye.position.set(.098,0,0),Je.add(Ye);let B=dd(.012,`#ffd166`);B.position.set(.168,0,.018),Je.add(B),He.add(Je);let Xe=new G;Xe.position.set(.2,.28,.12);let Ze=Q(.195,.5,.022,`#c68b59`,{radius:.008});Ze.position.set(-.098,0,0),Xe.add(Ze);let Qe=dd(.012,`#ffd166`);Qe.position.set(-.168,0,.018),Xe.add(Qe),He.add(Xe),e.add(He),this.animatedObjects.push((e,t)=>{let n=this.nestWardrobeOpen?1.75:0;this.nestWardrobeDoorAngle+=(n-this.nestWardrobeDoorAngle)*Math.min(1,t*8.5),Je.rotation.y=-this.nestWardrobeDoorAngle,Xe.rotation.y=this.nestWardrobeDoorAngle}),this.addBoxCollider(`nest_wardrobe`,-.99,0,-5.55,-.5700000000000001,.56,-5.29,{label:`迷你换装衣柜`}),this.addAuditBox(`nest_wardrobe`,`FURNITURE`,-.99,0,-5.55,-.5700000000000001,.56,-5.29),this.nestInteractables.push({id:`NEST_WARDROBE`,name:`打开小衣柜换装（试穿灰豆的 5 套时尚小衣服）`,position:new W(Ve,.16,-5.12),radius:.62});let $e=-3.94,et=new G;et.position.set(2.4,0,$e),et.rotation.y=-Math.PI*.62,[-.075,.075].forEach(e=>{let t=Z(.009,.011,.22,`#5c3a21`,10);t.position.set(e,.105,-.02),t.rotation.x=.24,et.add(t);let n=Q(.024,.018,.11,`#5c3a21`,{radius:.006});n.position.set(e,.045,.03),et.add(n)});let tt=Z(.008,.01,.22,`#5c3a21`,10);tt.position.set(0,.105,-.075),tt.rotation.x=-.32,et.add(tt);let nt=new G;nt.position.set(0,.06,.015),nt.rotation.x=-.22;let rt=Z(.095,.095,.056,`#f4a261`,26);rt.rotation.x=Math.PI/2,rt.scale.set(1.05,1,.94),rt.position.set(0,.088,0),nt.add(rt);let it=Z(.072,.072,.056,`#f4a261`,24);it.rotation.x=Math.PI/2,it.scale.set(1.04,1,.94),it.position.set(0,.185,0),nt.add(it);let at=new K(new Ji(.028,20),new si({color:1709091}));at.position.set(0,.155,.0295),nt.add(at);let ot=new K(new Eo(.029,.036,22),new si({color:0xfff3b0,side:2}));ot.position.set(0,.155,.0298),nt.add(ot);let st=Q(.068,.014,.01,`#4a2e1b`,{radius:.003});st.position.set(0,.078,.032),nt.add(st);let ct=Q(.028,.185,.016,`#5c3a21`,{radius:.004});ct.position.set(0,.305,.018),nt.add(ct);let lt=Q(.042,.058,.014,`#7f4f24`,{radius:.005});lt.position.set(0,.415,.016),nt.add(lt),[-1,1].forEach(e=>{[.398,.415,.432].forEach(t=>{let n=dd(.0055,`#ffd166`);n.position.set(e*.026,t,.016),nt.add(n)})});let ut=new si({color:0xf1faee});for(let e=0;e<6;e++){let t=-.01+e*.004,n=new K(new Ki(.0014,.32,.0014),ut);n.position.set(t,.238,.032),nt.add(n)}et.add(nt),e.add(et);let dt=(e,t)=>{let n=document.createElement(`canvas`);n.width=96,n.height=96;let r=n.getContext(`2d`);r.font=`900 62px "PingFang SC", "Comic Sans MS", sans-serif`,r.textAlign=`center`,r.textBaseline=`middle`,r.lineWidth=10,r.strokeStyle=`#1a1423`,r.strokeText(e,48,52),r.fillStyle=t,r.fillText(e,48,52);let i=new ei(new Br({map:new Hi(n),transparent:!0,opacity:0,depthWrite:!1}));return i.visible=!1,i},ft=[dt(`♪`,`#ffd166`),dt(`♫`,`#ff758f`),dt(`♪`,`#72efdd`)];ft.forEach(t=>e.add(t)),this.animatedObjects.push(e=>{if(nt.visible=!this.guitarPickedUp,!this.guitarPickedUp&&this.guitarStrumTimer>0){let t=this.guitarStrumTimer/1.45;nt.rotation.z=Math.sin(e*32)*.055*t,ft.forEach((n,r)=>{n.visible=!0;let i=Math.min(1,1-t+r*.14),a=Math.max(0,Math.min(1,i));n.scale.setScalar(.065+a*.05),n.position.set(2.32+Math.sin(e*4+r*2.1)*.07,.24+a*.42+r*.04,$e+Math.cos(e*3.5+r)*.06),n.material.opacity=Math.max(0,Math.sin(a*Math.PI)*.95)})}else nt.rotation.z=0,ft.forEach(e=>{e.visible=!1})}),this.addBoxCollider(`nest_guitar`,2.25,0,-4.1,2.55,.46,-3.78,{label:`原木民谣吉他`}),this.addAuditBox(`nest_guitar`,`FURNITURE`,2.25,0,-4.1,2.55,.46,-3.78),this.nestInteractables.push({id:`NEST_GUITAR`,name:`拨动民谣吉他弹一段温柔和弦（♪ 放松心情）`,position:new W(2.16,.16,$e),radius:.62});let pt=-2.1,mt=-5.29,ht=Q(.92,.11,.62,`#a97142`,{radius:.016});ht.position.set(pt,.055,mt),e.add(ht);let gt=Q(.08,.38,.64,`#8d5524`,{radius:.016});gt.position.set(-2.6,.19,mt),e.add(gt);let _t=document.createElement(`canvas`);_t.width=256,_t.height=200;let V=_t.getContext(`2d`),vt=V.createLinearGradient(0,0,0,200);vt.addColorStop(0,`#ffd6e0`),vt.addColorStop(.65,`#fff0d4`),vt.addColorStop(1,`#ffe5b4`),V.fillStyle=vt,V.fillRect(0,0,256,200),V.strokeStyle=`#ffffff`,V.lineWidth=14,V.strokeRect(7,7,242,186);let yt=(e,t,n,r)=>{V.fillStyle=r,V.beginPath(),V.moveTo(e,t+n*.45),V.bezierCurveTo(e-n*1.1,t-n*.4,e-n*.55,t-n*1.2,e,t-n*.35),V.bezierCurveTo(e+n*.55,t-n*1.2,e+n*1.1,t-n*.4,e,t+n*.45),V.fill()};yt(128,46,16,`#ff5d8f`),yt(54,48,9,`#ff85a1`),yt(202,50,9,`#ff85a1`),V.lineWidth=4,V.strokeStyle=`#221714`,V.fillStyle=`#a9a49d`,V.beginPath(),V.arc(64,84,18,0,Math.PI*2),V.arc(112,82,18,0,Math.PI*2),V.fill(),V.stroke(),V.fillStyle=`#f4b1ab`,V.beginPath(),V.arc(64,84,10,0,Math.PI*2),V.arc(112,82,10,0,Math.PI*2),V.fill(),V.fillStyle=`#a9a49d`,V.beginPath(),V.ellipse(88,152,30,34,0,0,Math.PI*2),V.fill(),V.stroke(),V.beginPath(),V.arc(88,110,28,0,Math.PI*2),V.fill(),V.stroke(),V.fillStyle=`#e63f34`,V.beginPath(),V.ellipse(86,82,17,7,-.1,0,Math.PI*2),V.fill(),V.stroke(),V.strokeStyle=`#221714`,V.lineWidth=3.2,V.beginPath(),V.arc(78,108,5,Math.PI*1.1,Math.PI*1.9),V.stroke(),V.beginPath(),V.arc(98,108,5,Math.PI*1.1,Math.PI*1.9),V.stroke(),V.fillStyle=`rgba(255,133,161,0.55)`,V.beginPath(),V.ellipse(71,117,6,3.5,0,0,Math.PI*2),V.ellipse(105,117,6,3.5,0,0,Math.PI*2),V.fill(),V.fillStyle=`#ef7f8c`,V.beginPath(),V.arc(88,116,4.5,0,Math.PI*2),V.fill(),V.lineWidth=4,V.strokeStyle=`#221714`,V.fillStyle=`#fff5e4`,V.beginPath(),V.arc(144,86,17,0,Math.PI*2),V.arc(192,88,17,0,Math.PI*2),V.fill(),V.stroke(),V.fillStyle=`#ffb3c6`,V.beginPath(),V.arc(144,86,9.5,0,Math.PI*2),V.arc(192,88,9.5,0,Math.PI*2),V.fill(),V.fillStyle=`#ff8fab`,V.beginPath(),V.ellipse(166,155,29,32,0,0,Math.PI*2),V.fill(),V.stroke(),V.fillStyle=`#fff5e4`,V.beginPath(),V.arc(166,113,27,0,Math.PI*2),V.fill(),V.stroke(),V.fillStyle=`#ff4d6d`,V.beginPath(),V.ellipse(180,82,11,7,-.35,0,Math.PI*2),V.ellipse(196,88,11,7,.35,0,Math.PI*2),V.fill(),V.stroke(),V.beginPath(),V.arc(188,85,5,0,Math.PI*2),V.fill(),V.stroke(),V.lineWidth=3.2,V.beginPath(),V.arc(156,111,5,Math.PI*1.1,Math.PI*1.9),V.stroke(),V.beginPath(),V.arc(176,111,5,Math.PI*1.1,Math.PI*1.9),V.stroke(),V.fillStyle=`rgba(255,117,143,0.58)`,V.beginPath(),V.ellipse(149,120,6,3.5,0,0,Math.PI*2),V.ellipse(183,120,6,3.5,0,0,Math.PI*2),V.fill(),V.fillStyle=`#ff758f`,V.beginPath(),V.arc(166,119,4.2,0,Math.PI*2),V.fill(),V.fillStyle=`#6d4c41`,V.font=`bold 16px "Comic Sans MS", "PingFang SC", sans-serif`,V.textAlign=`center`,V.fillText(`灰豆 ♥ 小糯`,128,180);let bt=new Hi(_t),xt=new G;xt.position.set(-2.634,.62,mt);let St=Q(.024,.27,.34,`#8d5524`,{radius:.008,castShadow:!1});xt.add(St);let Ct=new K(new To(.295,.225),new si({map:bt}));Ct.rotation.y=Math.PI/2,Ct.position.set(.0135,0,0),xt.add(Ct),e.add(xt);let wt=Q(.9,.07,.58,`#fff8e7`,{radius:.02,smoothOutline:!0});wt.position.set(pt,.145,mt),e.add(wt);let Tt=new G;Tt.position.set(-2.0100000000000002,.2025,mt);let Et=Q(.4,.045,.58,`#4cc9f0`,{radius:.018,smoothOutline:!0});Tt.add(Et);let Dt=Q(.056,.05,.584,`#fff8e7`,{radius:.018,smoothOutline:!0});Dt.position.set(-.188,.004,0),Tt.add(Dt);let Ot=new K(new q(.128,28,18,0,Math.PI*2,0,Math.PI*.55),Y(`#4cc9f0`));Ot.scale.set(1.26,.62,.92),Ot.position.set(-.015,.015,-.11),Ot.visible=!1,X(Ot,.0024,`#1a1423`),Tt.add(Ot),e.add(Tt);let kt=Q(.17,.048,.59,`#ff6b6b`,{radius:.016,smoothOutline:!0});kt.position.set(-1.725,.204,mt),e.add(kt),[{z:-5.42,c:`#ffd166`},{z:-5.16,c:`#ffb3c6`}].forEach(t=>{let n=Q(.14,.068,.2,t.c,{radius:.028,smoothOutline:!0});n.position.set(-2.39,.214,t.z),e.add(n)});let At=-1.46,jt=-5.49,Mt=Q(.24,.22,.24,`#c68b59`,{radius:.018});Mt.position.set(At,.11,jt),e.add(Mt);let Nt=Z(.02,.026,.08,`#fff8e7`,12);Nt.position.set(At,.26,jt),e.add(Nt);let Pt=new K(new q(.062,28,18,0,Math.PI*2,0,Math.PI*.55),Y(`#ff9f1c`,{emissive:`#ff7b00`,emissiveIntensity:.52}));Pt.position.set(At,.296,jt),X(Pt,.0028,`#1a1423`),e.add(Pt);let Ft=new G,It=Z(.026,.03,.014,`#e63f34`,18);It.position.y=.007,Ft.add(It);let Lt=new K(new Do(.029,.0032,8,18),Y(`#b9281d`));Lt.rotation.x=Math.PI/2,Lt.position.y=.003,Ft.add(Lt),Ft.position.set(-1.525,.22,-5.425),Ft.rotation.y=.45,Ft.visible=!1,e.add(Ft),this.addBoxCollider(`nest_nightstand`,-1.58,0,-5.61,-1.3399999999999999,.36,-5.37,{label:`床头柜`}),this.addAuditBox(`nest_nightstand`,`FURNITURE`,-1.58,0,-5.61,-1.3399999999999999,.36,-5.37);let Rt=pd([new U(.001,0),new U(.07,0),new U(.09,.14),new U(.078,.14),new U(.065,.02),new U(.001,.02)],20,`#e07a5f`,.0026);Rt.position.set(-2.42,0,-4.55),e.add(Rt);let zt=Z(.076,.076,.012,`#4a2e1b`,16);zt.position.set(-2.42,.132,-4.55),e.add(zt);let Bt=new K(new q(.13,24,18),Y(`#52b788`));Bt.position.set(-2.42,.265,-4.55),X(Bt,.0032,`#1a1423`),e.add(Bt),this.addBoxCollider(`nest_plant_pot`,-2.55,0,-4.68,-2.29,.4,-4.42,{label:`鼠窝绿植盆栽`}),this.addAuditBox(`nest_plant_pot`,`FURNITURE`,-2.55,0,-4.68,-2.29,.4,-4.42),this.addBoxCollider(`nest_bed`,-2.64,0,-5.61,-1.6400000000000001,.38,-4.97,{walkableTop:!0}),this.addAuditBox(`nest_bed`,`FURNITURE`,-2.64,0,-5.61,-1.6400000000000001,.38,-4.97);let Vt=e=>{let t=document.createElement(`canvas`);t.width=96,t.height=96;let n=t.getContext(`2d`);n.font=`900 58px "Comic Sans MS", "PingFang SC", sans-serif`,n.textAlign=`center`,n.textBaseline=`middle`,n.lineWidth=10,n.strokeStyle=`#1a1423`,n.strokeText(e,48,52),n.fillStyle=`#fff3b0`,n.fillText(e,48,52);let r=new ei(new Br({map:new Hi(t),transparent:!0,opacity:0,depthWrite:!1}));return r.visible=!1,r},Ht=[Vt(`Z`),Vt(`z`),Vt(`z`)];Ht.forEach(t=>e.add(t));let Ut=new Cs(0xffb347,.18,1.15);Ut.position.set(At,.35,jt),e.add(Ut),this.animatedObjects.push((e,t)=>{let n=this.nestBedSleeping,r=+!!n;this.nestBedSleepBlend+=(r-this.nestBedSleepBlend)*Math.min(1,t*7.5);let i=this.nestBedSleepBlend,a=Math.sin(e*2.1),o=i*.115;Tt.position.set(-2.0100000000000002-o*.5,.2025+i*(.022+a*.003),mt),Et.scale.set(1+o/.4,1,1),Dt.position.set(-.188-o*.5,.004,0),i>.03?(Ot.visible=!0,Ot.scale.set(1.26,H.lerp(.05,.62+a*.04,i),.92)):Ot.visible=!1,Ft.visible=i>.25,Ut.intensity=.18+i*(.36+Math.sin(e*1.8)*.04),Ht.forEach((t,r)=>{if(!n){t.visible=!1;return}t.visible=!0;let i=(e*.42+r*.33)%1,a=(.085+i*.075)*(r===0?1.15:r===1?.92:.76);t.scale.set(a,a,1),t.position.set(-2.3200000000000003+Math.sin(e*2.2+r*1.8)*.05+i*.08,.34+i*.4,-5.39+Math.cos(e*1.9+r)*.03);let o=i<.2?i/.2:i>.72?(1-i)/.28:1;t.material.opacity=Math.max(0,o*.95)})}),this.nestInteractables.push({id:`NEST_BED`,name:`钻进温暖被窝躺下睡觉（3D 盖被 Zzz · 可切视角）`,position:new W(-2,.15,-4.84),bedSleepPosition:new W(-2.25,.214,-5.41),radius:.78});let Wt=-3.92,Gt=Q(.42,.24,.64,`#b87d4b`,{radius:.018});Gt.position.set(-2.32,.12,Wt),e.add(Gt);let Kt=(e,t,n,r,i,a=`PIN`)=>{let o=document.createElement(`canvas`);o.width=256,o.height=256;let s=o.getContext(`2d`);s.fillStyle=e,s.fillRect(0,0,256,256),s.strokeStyle=`rgba(70, 50, 35, 0.10)`,s.lineWidth=2;for(let e=86;e<=228;e+=32)s.beginPath(),s.moveTo(18,e),s.lineTo(238,e),s.stroke();a===`TAPE`?(s.fillStyle=`rgba(255, 255, 255, 0.62)`,s.save(),s.translate(128,20),s.rotate(-.04),s.fillRect(-52,-13,104,24),s.restore()):(s.fillStyle=`rgba(0,0,0,0.22)`,s.beginPath(),s.arc(130,28,12,0,Math.PI*2),s.fill(),s.fillStyle=t,s.beginPath(),s.arc(128,24,12,0,Math.PI*2),s.fill(),s.fillStyle=`rgba(255,255,255,0.55)`,s.beginPath(),s.arc(124,20,4,0,Math.PI*2),s.fill()),s.fillStyle=`#241a15`,s.font=`900 28px "PingFang SC", sans-serif`,s.textAlign=`center`,s.fillText(n,128,70),s.textAlign=`left`,s.font=`800 22px "PingFang SC", sans-serif`,s.fillStyle=`#33241c`,r.forEach((e,t)=>{s.fillText(e,24,114+t*32)}),i&&(s.textAlign=`right`,s.font=`800 18px "PingFang SC", sans-serif`,s.fillStyle=`#a44a3f`,s.fillText(i,236,236)),s.strokeStyle=`rgba(30, 20, 15, 0.24)`,s.lineWidth=4,s.strokeRect(2,2,252,252);let c=new Hi(o);return c.colorSpace=Le,c},qt=Q(.16,.015,.22,`#ced4da`,{radius:.006});qt.position.set(-2.3,.2475,-3.98),e.add(qt);let Jt=document.createElement(`canvas`);Jt.width=192,Jt.height=128;let Yt=Jt.getContext(`2d`);Yt.fillStyle=`#dee2e6`,Yt.fillRect(0,0,192,128),Yt.fillStyle=`#495057`;for(let e=0;e<4;e++)for(let t=0;t<10;t++)Yt.fillRect(14+t*16.5,14+e*18,13,13);Yt.fillStyle=`#adb5bd`,Yt.fillRect(68,92,56,26);let Xt=new K(new To(.18,.13),new si({map:new Hi(Jt)}));Xt.rotation.order=`YXZ`,Xt.rotation.set(-Math.PI/2,Math.PI/2,0),Xt.position.set(-2.3,.256,-3.98),e.add(Xt);let Zt=Q(.015,.14,.22,`#343a40`,{radius:.005});Zt.position.set(-2.38,.32,-3.98),Zt.rotation.z=-.18;let Qt=document.createElement(`canvas`);Qt.width=256,Qt.height=160;let $t=Qt.getContext(`2d`),en=$t.createLinearGradient(0,0,0,160);en.addColorStop(0,`#48cae4`),en.addColorStop(1,`#ade8f4`),$t.fillStyle=en,$t.fillRect(0,0,256,160),$t.fillStyle=`#fffdf7`,$t.fillRect(18,16,220,118),$t.fillStyle=`#ff9f1c`,$t.fillRect(18,16,220,24),$t.fillStyle=`#fff`,$t.font=`900 14px "PingFang SC", sans-serif`,$t.fillText(`● ● ●  灰豆日记 v2.4`,26,33),$t.fillStyle=`#2b2d42`,$t.font=`800 16px "PingFang SC", sans-serif`,$t.fillText(`☑ 偷回厨房奶酪`,30,62),$t.fillText(`☑ 躲过胖橘巡逻`,30,86),$t.fillStyle=`#e76f51`,$t.fillText(`☐ 攒够红瓶盖 ×5`,30,110),$t.fillStyle=`#ff5d8f`,$t.font=`900 15px "PingFang SC", sans-serif`,$t.fillText(`♥ 小糯`,174,110),$t.fillStyle=`#1d3557`,$t.fillRect(0,140,256,20),$t.fillStyle=`#ffd166`,$t.font=`bold 12px monospace`,$t.fillText(`🐭 START   ♪ 晚风   23:45`,8,154);let tn=new Hi(Qt);tn.colorSpace=Le;let nn=new K(new To(.198,.122),new si({map:tn}));nn.position.set(.0085,0,0),nn.rotation.y=Math.PI/2,Zt.add(nn),e.add(Zt);let rn=new G;rn.position.set(-2.28,.251,-3.7399999999999998),rn.rotation.y=.2;let an=Q(.14,.022,.18,`#2ec4b6`,{radius:.007});rn.add(an);let on=document.createElement(`canvas`);on.width=256,on.height=192;let sn=on.getContext(`2d`);sn.fillStyle=`#fff8e7`,sn.fillRect(0,0,256,192),sn.fillStyle=`rgba(130, 100, 70, 0.22)`,sn.fillRect(126,0,4,192),sn.strokeStyle=`rgba(90, 140, 170, 0.25)`,sn.lineWidth=2;for(let e=34;e<180;e+=22)sn.beginPath(),sn.moveTo(12,e),sn.lineTo(118,e),sn.stroke(),sn.beginPath(),sn.moveTo(138,e),sn.lineTo(244,e),sn.stroke();sn.fillStyle=`#264653`,sn.font=`900 18px "PingFang SC", sans-serif`,sn.fillText(`大小事手账`,16,26),sn.font=`800 14px "PingFang SC", sans-serif`,sn.fillText(`12/22 晚`,16,52),sn.fillText(`胖橘打呼噜`,16,74),sn.fillText(`像小拖拉机!`,16,96),sn.fillStyle=`#e76f51`,sn.fillText(`明日计划：`,142,52),sn.fillStyle=`#3d2c20`,sn.fillText(`• 晒太阳午睡`,142,74),sn.fillText(`• 练C/G和弦`,142,96),sn.fillStyle=`#ff5d8f`,sn.font=`900 16px "PingFang SC", sans-serif`,sn.fillText(`♥ 小糯`,142,142),sn.fillStyle=`#e63946`,sn.fillRect(122,128,12,64);let cn=new Hi(on);cn.colorSpace=Le;let ln=new K(new To(.165,.125),new si({map:cn}));ln.rotation.order=`YXZ`,ln.rotation.set(-Math.PI/2,Math.PI/2,0),ln.position.y=.0122,rn.add(ln),e.add(rn);let un=new K(new To(.068,.068),new si({map:Kt(`#ffd166`,`#ff595e`,`今日备忘`,[`少喝冰水`,`早点睡觉`,`Zzz~`],void 0,`TAPE`)}));un.rotation.order=`YXZ`,un.rotation.set(-Math.PI/2,Math.PI/2-.18,0),un.position.set(-2.175,.2412,-4.16),e.add(un);let dn=new K(new To(.064,.064),new si({map:Kt(`#ffccd5`,`#e63946`,`小陈便签`,[`明天交稿`,`猫粮加满`],`别熬夜!`,`TAPE`)}));dn.rotation.order=`YXZ`,dn.rotation.set(-Math.PI/2,Math.PI/2+.24,0),dn.position.set(-2.17,.2412,-3.855),e.add(dn);let fn=Z(.022,.02,.044,`#fff8e7`,14);fn.position.set(-2.44,.262,-3.6999999999999997),e.add(fn);let pn=new K(new Ji(.017,14),new si({color:`#6f4e37`}));pn.rotation.x=-Math.PI/2,pn.position.set(-2.44,.285,-3.6999999999999997),e.add(pn);let mn=Z(.004,.004,.12,`#f4a261`,8);mn.rotation.z=Math.PI/2,mn.rotation.y=.55,mn.position.set(-2.26,.244,-4.17),e.add(mn);let hn=Z(.085,.085,.12,`#4ea8de`,20);hn.position.set(-1.96,.06,Wt),e.add(hn),this.addBoxCollider(`nest_stool`,-2.05,0,-4.01,-1.87,.12,-3.83,{walkableTop:!0,label:`书桌小圆凳`}),this.addAuditBox(`nest_stool`,`FURNITURE`,-2.05,0,-4.01,-1.87,.12,-3.83),this.addBoxCollider(`nest_ledger_desk`,-2.53,0,-4.24,-2.11,.39,-3.6,{walkableTop:!0}),this.addAuditBox(`nest_ledger_desk`,`FURNITURE`,-2.53,0,-4.24,-2.11,.39,-3.6),this.nestInteractables.push({id:`NEST_LEDGER`,name:`翻开《鼠鼠观察手账》· 整理战利品与查看结局`,position:new W(-1.9699999999999998,.15,Wt),radius:.68});let gn=Q(.38,.008,.22,`#ff9f1c`,{radius:.004,castShadow:!1});gn.position.set(-1.65,.006,-3.48),e.add(gn),[-.045,.045].forEach(t=>{let n=Q(.045,.022,.08,`#ff758f`,{radius:.01,smoothOutline:!0});n.position.set(-1.65+t,.021,-3.48),e.add(n)});let _n=Q(.68,.42,.03,`#fff8e7`,{radius:.01,castShadow:!1});_n.position.set(0,.82,-5.605),e.add(_n);let vn=ud(.6,.34,.012,`#ff9f68`,{emissive:`#ff7b54`,emissiveIntensity:.45,castShadow:!1});vn.position.set(0,.82,-5.5840000000000005),e.add(vn);let yn=ud(.022,.34,.018,`#fff8e7`,{castShadow:!1});yn.position.set(0,.82,-5.578),e.add(yn);let bn=ud(.6,.022,.018,`#fff8e7`,{castShadow:!1});bn.position.set(0,.82,-5.578),e.add(bn),[-.36,.36].forEach(t=>{let n=Q(.1,.48,.032,`#ffccd5`,{radius:.012,castShadow:!1});n.position.set(t,.8,-5.595),e.add(n)});let xn=document.createElement(`canvas`);xn.width=256,xn.height=160;let Sn=xn.getContext(`2d`);Sn.fillStyle=`#c88d58`,Sn.fillRect(0,0,256,160);for(let e=0;e<420;e++){let t=(Math.sin(e*12.9898)*.5+.5)*256,n=(Math.sin(e*78.233)*.5+.5)*160;Sn.fillStyle=e%2==0?`rgba(95, 55, 25, 0.22)`:`rgba(245, 210, 165, 0.22)`,Sn.fillRect(t,n,3,2)}Sn.strokeStyle=`rgba(214, 40, 40, 0.55)`,Sn.lineWidth=2.5,Sn.beginPath(),Sn.moveTo(18,28),Sn.quadraticCurveTo(128,48,238,26),Sn.stroke();let Cn=Q(.025,.34,.56,`#c68b59`,{radius:.008,castShadow:!1});Cn.position.set(-2.6374999999999997,.64,-3.92),e.add(Cn);let wn=new K(new To(.52,.3),new si({map:new Hi(xn)}));wn.position.set(-2.6235,.64,-3.92),wn.rotation.y=Math.PI/2,e.add(wn),[{bg:`#ffd166`,pin:`#e63946`,title:`🧀 觅食清单`,lines:[`✓ 客厅芝士`,`• 猫房小鱼干`,`• 避开弹簧夹`],footer:`红瓶盖×5`,rot:-.06,style:`PIN`},{bg:`#90e0ef`,pin:`#1d3557`,title:`⚠ 胖橘作息`,lines:[`午: 阳台晒肚皮`,`晚: 挠猫抓板`,`怕滚球! 按Q`],footer:`别跑步!`,rot:.05,style:`PIN`},{bg:`#ffb3c6`,pin:`#d62828`,title:`💌 小糯约定`,lines:[`等冬天过去后`,`去对面阳台`,`接她来新家♥`],footer:`12/22 记`,rot:-.04,style:`TAPE`},{bg:`#caffbf`,pin:`#2a9d8f`,title:`🎸 练琴&周历`,lines:[`C→G→Am→F`,`周一拆快递箱`,`周三蹲外卖袋`],footer:`周日扫除`,rot:.07,style:`PIN`}].forEach((t,n)=>{let r=new K(new To(.118,.118),new si({map:Kt(t.bg,t.pin,t.title,t.lines,t.footer,t.style)}));r.position.set(-2.618+n%2*.001,.7-n%2*.125,-4.1+n*.12),r.rotation.y=Math.PI/2,r.rotation.z=t.rot,e.add(r)});let Tn=[`#ffd166`,`#ff9f1c`,`#ff6b6b`,`#4cc9f0`,`#b5e48c`];for(let t=0;t<13;t++){let n=t/12,r=-2.25+n*4.5,i=1.04-Math.sin(n*Math.PI)*.14,a=new K(new q(.028,12,10),Y(Tn[t%Tn.length],{emissive:Tn[t%Tn.length],emissiveIntensity:.88}));a.position.set(r,i,-5.565),e.add(a)}this.root.add(e)}buildCatRoom(){let t=new G,n=-7.4,i=-3.1,a=1.3,o=3.4000000000000004,s=4.4,c=2.6,l=-.9,u=new K(new To(o,s),Y(`#f3d8b1`));u.rotation.x=-Math.PI/2,u.position.set(-5.7,0,l),u.receiveShadow=!0,t.add(u),this.addAuditBox(`cat_room_floor`,`STRUCTURE`,n,-.02,i,-4,0,a);let d=new K(new To(.16,1.24),Y(`#e5b982`));d.rotation.x=-Math.PI/2,d.position.set(-4.07,.001,-1.12),d.receiveShadow=!0,t.add(d);let f=document.createElement(`canvas`);f.width=128,f.height=128;let p=f.getContext(`2d`);p.fillStyle=`#fde4cf`,p.fillRect(0,0,128,128),p.fillStyle=`#ffcfd2`,p.fillRect(0,0,64,64),p.fillRect(64,64,64,64);let m=new Hi(f);m.wrapS=e,m.wrapT=e,m.repeat.set(4,4),m.magFilter=r;let h=new K(new Ki(2.05,.006,2.2),Y(`#ffffff`,{map:m}));h.position.set(-5.68,.003,-.92),h.receiveShadow=!0,ld(h,30,`#e07a5f`),t.add(h),this.addAuditBox(`cat_room_rug`,`PROP`,-6.705,0,-2.02,-4.655,.006,.18);let g=this.createStripedWallpaperTex(`#fff1e6`,`#ffe0cc`),_=()=>Y(`#ffffff`,{map:g}),v=new K(new Ki(o,c,.14),_());v.position.set(-5.84,c/2,-3.17),ld(v,25),t.add(v),this.addBoxCollider(`cat_room_wall_n`,-7.54,0,-3.24,-4.14,c,i),this.addAuditBox(`cat_room_wall_n`,`STRUCTURE`,-7.54,0,-3.24,-4.14,c,i);let y=new K(new Ki(o,c,.14),_());y.position.set(-5.84,c/2,1.37),ld(y,25),t.add(y),this.addBoxCollider(`cat_room_wall_s`,-7.54,0,a,-4.14,c,1.44),this.addAuditBox(`cat_room_wall_s`,`STRUCTURE`,-7.54,0,a,-4.14,c,1.44);let b=new K(new Ki(.14,c,s),_());b.position.set(-7.470000000000001,c/2,l),ld(b,25),t.add(b),this.addBoxCollider(`cat_room_wall_w`,-7.54,0,i,n,c,a),this.addAuditBox(`cat_room_wall_w`,`STRUCTURE`,-7.54,0,i,n,c,a);let x=new K(new To(3.5400000000000005,4.54),Y(`#fff8ee`));x.rotation.x=Math.PI/2,x.position.set(-5.7700000000000005,c,l),t.add(x);let S=new Cs(`#ffe0b5`,2.4,7.5);S.position.set(-5.65,2.22,-.85),t.add(S);let C=Z(.008,.008,.42,`#2b2d42`,8);C.position.set(-5.65,2.39,-.85),t.add(C);let w=new K(new q(.16,18,14),Y(`#ffd166`,{emissive:`#ffaa33`,emissiveIntensity:.45}));X(w,.0035,`#1a1423`),w.scale.set(1.2,.65,1.2),w.position.set(-5.65,2.16,-.85),t.add(w),[-1.74,-.5].forEach(e=>{let n=Q(.24,1.98,.08,`#d4a373`,{radius:.012,castShadow:!1});n.position.set(-4.07,.99,e),t.add(n)});let T=Q(.26,.09,1.32,`#d4a373`,{radius:.014,castShadow:!1});T.position.set(-4.07,1.97,-1.12),t.add(T),[-.36,.36].forEach(e=>{let n=new K(new Xi(.11,.2,12),Y(`#f4a261`));n.position.set(-3.98,2.1,-1.12+e),n.rotation.x=e<0?.12:-.12,X(n,.003,`#1a1423`),t.add(n)});let E=document.createElement(`canvas`);E.width=256,E.height=64;let D=E.getContext(`2d`);D.fillStyle=`#fff8e7`,D.fillRect(0,0,256,64),D.strokeStyle=`#1a1423`,D.lineWidth=6,D.strokeRect(3,3,250,58),D.fillStyle=`#c75f1f`,D.font=`900 28px "PingFang SC", sans-serif`,D.textAlign=`center`,D.textBaseline=`middle`,D.fillText(`🐾 胖橘猫猫房`,128,33);let O=new K(new To(.68,.17),new si({map:new Hi(E)}));O.position.set(-3.93,2.16,-1.12),O.rotation.y=Math.PI/2,t.add(O);let k=Q(.05,.92,1.18,`#fff8e7`,{radius:.015,castShadow:!1});k.position.set(-7.375,1.56,-.95),t.add(k);let A=new K(new To(1.04,.78),Y(`#2a4d7a`,{emissive:`#1e3a5f`,emissiveIntensity:.62}));this.catSkyMat=A.material,A.position.set(-7.345000000000001,1.56,-.95),A.rotation.y=Math.PI/2,t.add(A);let j=new K(new Ji(.16,20),new si({color:0xfff3b0}));this.catMoonMat=j.material,j.position.set(-7.340000000000001,1.66,-1.08),j.rotation.y=Math.PI/2,t.add(j);let M=(e,n,r,i,a,o,s,c,l=!1)=>{let u=.05,d=Q(a,u,o,s,{radius:.012});if(d.position.set(n,r-u/2,i),t.add(d),(c===`W`?[-o*.3,o*.3]:[-a*.3,a*.3]).forEach(e=>{let s=Q(c===`W`?.16:.036,.11,c===`W`?.036:.16,`#9c6644`,{radius:.006,castShadow:!1});s.position.set(c===`W`?n-a/2+.08:n+e,r-u-.055,c===`N`?i-o/2+.08:c===`S`?i+o/2-.08:i+e),t.add(s)}),l){let e=Q(a*.78,.032,o*.76,`#ff8fab`,{radius:.014,smoothOutline:!0});e.position.set(n,r+.016,i),t.add(e)}this.addBoxCollider(e,n-a/2,r-u,i-o/2,n+a/2,r,i+o/2,{walkableTop:!0,blocksCat:!1,label:`猫墙跳板`}),this.addAuditBox(e,`FURNITURE`,n-a/2,r-u,i-o/2,n+a/2,r+(l?.032:0),i+o/2)};M(`cat_shelf_n1`,-4.55,.24,-2.78,.44,.4,`#e9c46a`,`N`),M(`cat_shelf_n2`,-5.18,.48,-2.78,.48,.4,`#f4a261`,`N`),M(`cat_shelf_n3`,-5.85,.72,-2.78,.5,.4,`#e9c46a`,`N`),M(`cat_shelf_n4`,-6.58,.96,-2.78,.74,.42,`#f4a261`,`N`,!0);let N=new K(this.createWedgeRampGeometry(.5,.24,.28,1),Y(`#ffd166`));N.castShadow=!0,N.receiveShadow=!0,ld(N,26),N.rotation.y=Math.PI/2,N.position.set(-4.55,0,-2.08),N.updateMatrixWorld(!0),t.add(N),this.ramps.push({id:`cat_mouse_ramp_north`,minX:-4.69,maxX:-4.41,minZ:-2.58,maxZ:-2.06,axis:`z`,startCoord:-2.08,endCoord:-2.58,startY:0,endY:.24}),this.auditEntries.push({id:`cat_mouse_ramp_north`,category:`FURNITURE`,box:new Xn().setFromObject(N)}),M(`cat_shelf_w1`,-7.12,1.18,-1.92,.4,.58,`#e9c46a`,`W`),M(`cat_shelf_w2`,-7.08,.98,-.95,.48,.96,`#ffcb77`,`W`,!0),M(`cat_shelf_w3`,-7.12,.72,.08,.4,.58,`#e9c46a`,`W`),M(`cat_shelf_w4`,-7.12,.46,.78,.4,.48,`#f4a261`,`W`),M(`cat_shelf_s1`,-6.3,.32,1.02,.52,.38,`#f4a261`,`S`),M(`cat_shelf_s2`,-5.45,.58,1.02,.56,.38,`#e9c46a`,`S`),M(`cat_shelf_s3`,-4.62,.84,1.02,.54,.38,`#f4a261`,`S`,!0);let P=Q(.56,.05,.56,`#d4a373`,{radius:.014});P.position.set(-5.58,.025,-.92),t.add(P);let ee=Q(.42,.34,.42,`#ffedd8`,{radius:.02});ee.position.set(-5.58,.22,-.92),t.add(ee);let F=Z(.11,.11,.02,`#4a3525`,16);F.rotation.x=Math.PI/2,F.position.set(-5.58,.2,-.708),t.add(F);let te=Z(.055,.055,.24,`#c68b59`,14);te.position.set(-5.58,.51,-.92),t.add(te);let ne=Z(.22,.2,.05,`#ff8fab`,22);ne.position.set(-5.58,.655,-.92),t.add(ne),this.addBoxCollider(`cat_room_tower`,-5.86,0,-1.2,-5.3,.39,-.64,{walkableTop:!0,blocksCat:!0,label:`猫猫双层小窝塔`}),this.addAuditBox(`cat_room_tower`,`FURNITURE`,-5.86,0,-1.2,-5.3,.68,-.64);let re=Q(.42,.016,.22,`#95d5b2`,{radius:.008,castShadow:!1});re.position.set(-4.68,.008,.46),t.add(re);let ie=[new U(.001,0),new U(.06,0),new U(.075,.055),new U(.065,.055),new U(.052,.012),new U(.001,.012)];[-.1,.1].forEach((e,n)=>{let r=pd(ie,18,n===0?`#ffd166`:`#4cc9f0`,.002);r.position.set(-4.68+e,.016,.46),t.add(r);let i=Z(.058,.058,.008,n===0?`#b07d4f`:`#90e0ef`,14);i.position.set(-4.68+e,.052,.46),t.add(i)}),this.addBoxCollider(`cat_room_bowls`,-4.89,0,.35,-4.47,.072,.57,{walkableTop:!0,blocksCat:!1,label:`胖橘食盆与水碗`}),this.addAuditBox(`cat_room_bowls`,`PROP`,-4.89,0,.35,-4.47,.072,.57);let ae=dd(.065,`#ff5d8f`,18,14);ae.position.set(-6.22,.065,-.12),t.add(ae);let oe=new K(new Do(.066,.008,8,22),Y(`#ffd166`));oe.position.set(-6.22,.065,-.12),t.add(oe),this.animatedObjects.push(e=>{let t=Math.sin(e*2.2)*.04;ae.position.x=-6.22+t,oe.position.x=-6.22+t,oe.rotation.y=e*1.4}),this.addAuditBox(`cat_room_ball`,`PROP`,-6.34,0,-.19,-6.1,.135,-.05);let se=this.createHotspotMarker(`#ff9f1c`);se.position.set(-5.68,.16,-.05),t.add(se),this.hotspots.push({id:`hotspot_cat_room_whisker`,eventId:`cat_room_whisker_heist`,label:`偷摸打盹胖橘的胡须`,zone:`CAT_ROOM`,position:new W(-5.68,.08,-.05),radius:.56,autoTrigger:!1,triggeredTonight:!1,mesh:se});let I=this.createHotspotMarker(`#ff758f`);I.position.set(-7.08,1.12,-.78),t.add(I),this.hotspots.push({id:`hotspot_xiaonuo_letter`,eventId:`xiaonuo_secret_letter`,label:`发现小糯留下的神秘折纸心`,zone:`CAT_ROOM`,position:new W(-7.08,1,-.78),radius:.62,autoTrigger:!1,triggeredTonight:!1,mesh:I}),this.calendarCanvas=document.createElement(`canvas`),this.calendarCanvas.width=256,this.calendarCanvas.height=320,this.calendarTex=new Hi(this.calendarCanvas);let ce=new K(new To(.42,.52),new si({map:this.calendarTex}));ce.position.set(.184,1.48,-2.18),ce.rotation.y=-Math.PI/2,this.root.add(ce);let le=ud(.018,.56,.46,3811869);le.position.set(.194,1.48,-2.18),this.root.add(le);let ue=(e,t,n,r,i,a,o,s,c,l,u,d)=>{let f=new G;f.position.set(r,0,i);let p=Q(.28,.2,.26,a,{radius:.012});p.position.y=.1,f.add(p);let m=new G;m.position.set(0,.2,-.13);let h=Q(.3,.032,.28,o,{radius:.01});h.position.set(0,.016,.13),m.add(h),f.add(m);let g=Q(.06,.04,.27,`#ff5d8f`,{radius:.008});g.position.set(0,.23,0),f.add(g),this.root.add(f),this.addAuditBox(e,`PROP`,r-.15,0,i-.14,r+.15,.25,i+.14),this.secretBoxes.push({id:e,theme:t,label:n,position:new W(r,.1,i),openedTonight:!1,rewardText:u,rewardDecoyType:s,rewardDecoyAmount:c,rewardStamina:l,rewardNote:d,mesh:f,lidPivot:m})};ue(`secret_box_delivery`,`DELIVERY_NIGHT`,`撬开阳台新到的快递盲盒箱`,-1.62,2.52,`#d4a373`,`#e9c46a`,`MARBLE`,2,14,`弹出 +2 颗玻璃小弹珠 & 气泡膜解压 +14 体力！`,`📦 快递拆箱夜：灰豆成功撬开了小陈新买的小包裹，捡到两颗闪亮弹珠！`),ue(`secret_box_takeout`,`TAKEOUT_NIGHT`,`掀开小陈的深夜外卖纸袋`,-3.14,-.38,`#dda15e`,`#f4a261`,`CRUMB`,2,24,`发现温热炸物碎屑：+2 香味奶酪屑 & +24 体力！`,`🍜 外卖夜宵夜：牛皮纸袋里飘出的炸鸡香味太犯规了！`),ue(`secret_box_tidy`,`TIDY_NIGHT`,`翻看猫猫房角落旧物整理盒`,-6.52,.56,`#a8dadc`,`#ffd166`,`BELL`,1,18,`翻出一枚叮咚响铃瓶盖：+1 响铃瓶盖 & +18 体力！`,`🧹 周末整理夜：旧盒子里竟然藏着一枚超清脆的铃铛瓶盖！`),this.root.add(t)}buildNestTrophyShelf(e){let t=new G;t.position.set(.92,0,-5.52);let n=Q(.42,.32,.16,`#8d5524`,{radius:.014});n.position.set(0,.16,0),t.add(n),[-.195,.195].forEach(e=>{let n=Q(.03,.44,.16,`#a97142`,{radius:.008});n.position.set(e,.54,0),t.add(n)});let r=ud(.36,.44,.02,`#6b4226`,{castShadow:!1});r.position.set(0,.54,-.07),t.add(r);let i=Q(.36,.022,.14,`#d4a373`,{radius:.006});i.position.set(0,.331,.01),t.add(i);let a=Q(.36,.022,.14,`#d4a373`,{radius:.006});a.position.set(0,.54,.01),t.add(a);let o=Q(.44,.036,.17,`#8d5524`,{radius:.01});o.position.set(0,.778,0),t.add(o);let s=Z(.026,.026,.012,`#ffd166`,16);s.rotation.x=Math.PI/2,s.position.set(0,.778,.092),s.visible=!1,t.add(s);let c=ud(.34,.012,.015,`#fff3b0`,{emissive:`#ffbb33`,emissiveIntensity:.85,castShadow:!1});c.position.set(0,.75,.05),c.visible=!1,t.add(c);let l=pd([new U(.001,0),new U(.024,0),new U(.012,.02),new U(.03,.052),new U(.024,.052),new U(.001,.022)],18,`#ffd166`,.002);l.position.set(0,.796,0),l.visible=!1,t.add(l);let u=new G;[`#ff595e`,`#ffca3a`,`#8ac926`,`#4cc9f0`,`#9b5de5`].forEach((e,t)=>{let n=new K(new q(.014,10,8),Y(e,{emissive:e,emissiveIntensity:.9}));n.position.set(-.14+t*.07,.73,.088),u.add(n)}),u.visible=!1,t.add(u),this.comfortDecorTiers.push(s,c,l,u),[{id:`loot_cheese_sofa`,visualType:`cheese`,color:`#ffcc29`},{id:`loot_chips_table`,visualType:`chips`,color:`#ff9f1c`},{id:`loot_xiao_chen_key`,visualType:`key`,color:`#38b6ff`},{id:`loot_resign_note`,visualType:`note`,color:`#7bdff2`},{id:`loot_stick_tool`,visualType:`stick`,color:`#c68b59`},{id:`loot_ham_table`,visualType:`ham`,color:`#ff5d73`},{id:`loot_cake_table`,visualType:`cake`,color:`#ff85a1`},{id:`loot_bacon_trap`,visualType:`bacon`,color:`#e63946`},{id:`loot_cheese_fridge`,visualType:`cheese`,color:`#f4d35e`},{id:`loot_cola_cap`,visualType:`cap`,color:`#ef233c`},{id:`loot_shiny_button`,visualType:`button`,color:`#9b5de5`},{id:`loot_headphone_foam`,visualType:`foam`,color:`#7209b7`}].forEach((e,n)=>{let r=Math.floor(n/6),i=-.145+n%6*.058,a=r===0?.342:.551,o=new G,s=this.createLootMesh(e.visualType,e.color);s.scale.setScalar(.45);let c=new Xn().setFromObject(s);o.add(s),o.position.set(i,a-c.min.y,.015),o.visible=!1,t.add(o),this.trophySlots.push({lootId:e.id,mesh:o})}),e.add(t),this.addBoxCollider(`nest_trophy_shelf`,.7100000000000001,0,-5.6,1.1300000000000001,.8,-5.4399999999999995,{label:`战利品陈列架`}),this.addAuditBox(`nest_trophy_shelf`,`FURNITURE`,.7100000000000001,0,-5.6,1.1300000000000001,.8,-5.4399999999999995)}buildBaseboardHoles(){for(let e of[{id:`LIVING_HOLE`,name:`客厅踢脚线鼠洞`,zone:`LIVING_ROOM`,x:-1.65},{id:`KITCHEN_HOLE`,name:`厨房踢脚线鼠洞`,zone:`KITCHEN`,x:1.85}]){let t=new G;t.position.set(e.x,0,-3.15);let n=Q(.05,.24,.05,`#8d5524`,{radius:.01});n.position.set(-.235,.12,.025),t.add(n),this.addBoxCollider(`${e.id}_post_l`,e.x-.26,0,-3.15,e.x-.21,.24,-3.1),this.addAuditBox(`${e.id}_post_l`,`STRUCTURE`,e.x-.26,0,-3.15,e.x-.21,.24,-3.1);let r=Q(.05,.24,.05,`#8d5524`,{radius:.01});r.position.set(.235,.12,.025),t.add(r),this.addBoxCollider(`${e.id}_post_r`,e.x+.21,0,-3.15,e.x+.26,.24,-3.1),this.addAuditBox(`${e.id}_post_r`,`STRUCTURE`,e.x+.21,0,-3.15,e.x+.26,.24,-3.1);let i=Q(.52,.05,.05,`#8d5524`,{radius:.01});i.position.set(0,.265,.025),t.add(i),this.addBoxCollider(`${e.id}_lintel`,e.x-.26,.24,-3.15,e.x+.26,.29,-3.1),this.addAuditBox(`${e.id}_lintel`,`STRUCTURE`,e.x-.26,.24,-3.15,e.x+.26,.29,-3.1);let a=Q(.2,.18,.016,`#b07d4f`,{radius:.006});a.position.set(.32,.09,.11),a.rotation.y=-.85,t.add(a);let o=new K(new q(.028,12,10),Y(`#ffd166`,{emissive:`#ff9f1c`,emissiveIntensity:.9}));o.position.set(0,.325,.045),t.add(o);let s=new Cs(0xffaa33,.85,1.8);s.position.set(0,.14,.14),t.add(s),this.root.add(t),this.holeExits.push({id:e.id,name:e.name,zone:e.zone,position:new W(e.x,0,-3.02),spawnPosition:new W(e.x,0,-2.65),spawnYaw:Math.PI,radius:.56})}}buildLivingRoom(){let e=new G,t=-2.99,n=-.79,r=-1.65,i=-.65,a=2.2,o=-1.8900000000000001;[[-2.91,-1.5699999999999998],[-.87,-1.5699999999999998],[-2.91,-.73],[-.87,-.73]].forEach(([t,n],r)=>{let i=Z(.042,.036,.145,`#5c3a21`,12);i.position.set(t,.0725,n),e.add(i),this.addBoxCollider(`sofa_leg_${r}`,t-.045,0,n-.045,t+.045,.145,n+.045)});let s=Q(a,.215,.9999999999999999,`#2a9d8f`,{radius:.028});s.position.set(o,.2525,-1.15),e.add(s);let c=Q(a,.58,.24,`#21867a`,{radius:.035});c.position.set(o,.36+.29,-1.5299999999999998),e.add(c);let l=Q(.22,.28,.76,`#269486`,{radius:.032});l.position.set(-2.8800000000000003,.5,-1.03),e.add(l);let u=Q(.22,.28,.76,`#269486`,{radius:.032});u.position.set(-.9,.5,-1.03),e.add(u);for(let t=0;t<3;t++){let n=Q(.57,.12,.74,`#40b8a8`,{radius:.038,smoothOutline:!0});n.position.set(-2.475+t*.585,.42,-1.03),e.add(n)}let d=Q(.22,.036,.48,`#f4a261`,{radius:.015,smoothOutline:!0});d.position.set(-.9,.658,-1.02),e.add(d);let f=Q(.034,.24,.48,`#f4a261`,{radius:.014,smoothOutline:!0});f.position.set(-.773,.538,-1.02),e.add(f);let p=Q(.28,.24,.11,`#e76f51`,{radius:.042,smoothOutline:!0});p.position.set(-2.5500000000000003,.608,-1.32),p.rotation.z=.16,p.rotation.x=-.14,e.add(p);let m=Q(.26,.22,.11,`#ffd166`,{radius:.04,smoothOutline:!0});m.position.set(-1.25,.598,-1.32),m.rotation.z=-.16,m.rotation.x=-.12,e.add(m),this.root.add(e),this.addBoxCollider(`sofa_body`,t,.145,r,n,.94,i,{walkableTop:!0,blocksCat:!0,label:`巨型沙发`}),this.addAuditBox(`sofa_body`,`FURNITURE`,t,.145,r,n,.94,i),this.coverZones.push({id:`cover_sofa`,name:`巨型沙发底缝`,box:new Xn(new W(-2.95,0,-1.6099999999999999),new W(-.8300000000000001,.145,-.6900000000000001))});let h=new G,g=Q(.03,1.55,.94,`#704427`,{radius:.008});g.position.set(-3.925,.775,-2.35),h.add(g),[-2.805,-1.895].forEach(e=>{let t=Q(.33,1.55,.03,`#8d5524`,{radius:.008});t.position.set(-3.745,.775,e),h.add(t)}),[.025,.485,.965,1.535].forEach(e=>{let t=Q(.33,.03,.88,`#a97142`,{radius:.008});t.position.set(-3.745,e,-2.35),h.add(t)});let _=[`#e63946`,`#457b9d`,`#ffd166`,`#2a9d8f`,`#9b5de5`,`#f4a261`];[.04,.5,.98].forEach((e,t)=>{for(let n=0;n<5;n++){let r=.24+(t+n)%3*.025,i=Q(.22,r,.075,_[(t*5+n)%_.length],{radius:.012});i.position.set(-3.74,e+r/2,-2.66+n*.14),h.add(i)}});let v=pd([new U(.001,0),new U(.08,0),new U(.11,.16),new U(.095,.16),new U(.076,.02),new U(.001,.02)],20,`#e76f51`,.0026);v.position.set(-3.74,1.55,-2.35),h.add(v);let y=Z(.092,.092,.014,`#5c3a21`,16);y.position.set(-3.74,1.702,-2.35),h.add(y);let b=dd(.165,`#52b788`,24,18);b.position.set(-3.74,1.865,-2.35),h.add(b),this.root.add(h),this.addBoxCollider(`living_bookshelf`,-3.94,0,-2.82,-3.58,1.55,-1.88),this.addAuditBox(`living_bookshelf`,`FURNITURE`,-3.94,0,-2.82,-3.58,2.03,-1.88);let x=Q(.036,.65,.95,`#6b4226`,{radius:.01,castShadow:!1});x.position.set(-3.982,1.55,.35),this.root.add(x);let S=document.createElement(`canvas`);S.width=512,S.height=320;let C=S.getContext(`2d`),w=C.createLinearGradient(0,0,0,320);w.addColorStop(0,`#2b2d5a`),w.addColorStop(.55,`#e07a5f`),w.addColorStop(1,`#f4a261`),C.fillStyle=w,C.fillRect(0,0,512,320),C.fillStyle=`#fff3b0`,C.beginPath(),C.arc(340,108,56,0,Math.PI*2),C.fill(),C.fillStyle=`#26233a`,C.fillRect(0,224,512,96),C.beginPath(),C.moveTo(40,224),C.lineTo(120,165),C.lineTo(200,224),C.fill(),C.fillRect(230,190,90,34),C.fillStyle=`#1d1a2e`,C.beginPath(),C.ellipse(150,210,24,28,0,0,Math.PI*2),C.fill(),C.beginPath(),C.arc(150,178,16,0,Math.PI*2),C.fill(),C.beginPath(),C.moveTo(138,170),C.lineTo(134,152),C.lineTo(148,164),C.fill(),C.beginPath(),C.moveTo(162,170),C.lineTo(166,152),C.lineTo(152,164),C.fill(),C.strokeStyle=`#1d1a2e`,C.lineWidth=8,C.lineCap=`round`,C.beginPath(),C.moveTo(168,220),C.quadraticCurveTo(212,198,204,166),C.stroke(),C.fillStyle=`#fff8e7`,[[90,62],[170,48],[230,86],[420,64],[450,140]].forEach(([e,t])=>{C.beginPath(),C.arc(e,t,4,0,Math.PI*2),C.fill()});let T=new K(new To(.84,.54),new si({map:new Hi(S)}));T.position.set(-3.959,1.55,.35),T.rotation.y=Math.PI/2,this.root.add(T);let E=Z(.22,.22,.045,`#fff8e7`,24);E.rotation.z=Math.PI/2,E.position.set(-3.977,1.85,1.32),this.root.add(E);let D=document.createElement(`canvas`);D.width=256,D.height=256;let O=D.getContext(`2d`);O.fillStyle=`#fff8e7`,O.beginPath(),O.arc(128,128,122,0,Math.PI*2),O.fill(),O.strokeStyle=`#3d2c20`,O.lineWidth=8,O.stroke();for(let e=0;e<12;e++){let t=e/12*Math.PI*2;O.strokeStyle=e%3==0?`#e76f51`:`#3d2c20`,O.lineWidth=e%3==0?6:3,O.beginPath(),O.moveTo(128+Math.sin(t)*94,128-Math.cos(t)*94),O.lineTo(128+Math.sin(t)*110,128-Math.cos(t)*110),O.stroke()}O.fillStyle=`#241a15`,O.font=`900 28px "PingFang SC", sans-serif`,O.textAlign=`center`,O.textBaseline=`middle`,O.fillText(`12`,128,52),O.fillText(`6`,128,204),O.fillText(`9`,52,128),O.fillText(`3`,204,128);let k=new K(new Ji(.195,28),new si({map:new Hi(D)}));k.position.set(-3.952,1.85,1.32),k.rotation.y=Math.PI/2,this.root.add(k);let A=new G;A.position.set(-3.949,1.85,1.32),A.rotation.y=Math.PI/2;let j=new K(new Ki(.012,.088,.004),new si({color:`#1a1423`}));j.position.y=.036,A.add(j),this.root.add(A);let M=new G;M.position.set(-3.947,1.85,1.32),M.rotation.y=Math.PI/2;let N=new K(new Ki(.008,.132,.004),new si({color:`#e63946`}));N.position.y=.056,M.add(N),this.root.add(M),this.animatedObjects.push(e=>{M.rotation.z=-(Math.PI*1.15+e*.025),A.rotation.z=-(Math.PI*1.9+e*.002)});let P=-.45,ee=-2.55,F=new G;F.position.set(P,0,ee);let te=new K(new Do(.31,.075,16,30),Y(`#ffd166`));te.rotation.x=Math.PI/2,te.position.y=.075,te.castShadow=!0,X(te,.004,`#1a1423`),F.add(te);let ne=Z(.29,.31,.055,`#ff8fab`,26);ne.position.y=.028,F.add(ne);let re=Q(.14,.044,.07,`#4cc9f0`,{radius:.02,smoothOutline:!0});re.position.set(.14,.078,-.11),re.rotation.y=-.6,F.add(re),this.root.add(F),this.addBoxCollider(`cat_bed_pad`,-.69,0,-2.79,-.21000000000000002,.056,-2.3099999999999996,{walkableTop:!0,blocksCat:!1,label:`胖橘猫窝软垫`});let ie=.31,ae=.074;for(let e=0;e<16;e++){let t=e/16*Math.PI*2,n=P+Math.cos(t)*ie,r=ee+Math.sin(t)*ie;this.addBoxCollider(`cat_bed_rim_${e}`,n-ae,0,r-ae,n+ae,.148,r+ae,{walkableTop:!0,blocksCat:!1,label:`胖橘猫窝软圈`})}this.addAuditBox(`cat_bed_cozy`,`FURNITURE`,-.835,0,-2.9349999999999996,-.065,.15,-2.165);let oe=new G;oe.position.set(.76,0,-2.72);let se=Q(.44,.045,.44,`#b07d4f`,{radius:.012});se.position.y=.0225,oe.add(se);let I=Z(.08,.082,.66,`#e6ccb2`,22);I.position.set(0,.375,.06),oe.add(I);for(let e=0;e<10;e++){let t=new K(new Do(.083,.009,10,22),Y(`#c68b59`));t.rotation.x=Math.PI/2,t.position.set(0,.085+e*.062,.06),oe.add(t)}let ce=Q(.3,.032,.12,`#ddb892`,{radius:.008});ce.position.set(0,.072,.165),ce.rotation.x=.42,oe.add(ce);let le=Z(.13,.13,.036,`#ff9f1c`,22);le.position.set(0,.723,.06),oe.add(le);let ue=new G;ue.position.set(.115,.705,.02);let de=Z(.004,.004,.17,`#fff8e7`,6);de.position.y=-.085,ue.add(de);let fe=dd(.036,`#ff5d8f`,16,12);fe.position.y=-.18,ue.add(fe),oe.add(ue),this.root.add(oe),this.animatedObjects.push(e=>{ue.rotation.z=Math.sin(e*2.8)*.18,ue.rotation.x=Math.cos(e*2.2)*.12}),this.addBoxCollider(`cat_scratcher`,.54,0,-2.94,.98,.741,-2.5,{walkableTop:!0,blocksCat:!0,label:`胖橘的猫抓板与猫爬柱`}),this.addAuditBox(`cat_scratcher`,`FURNITURE`,.54,0,-2.94,.98,.741,-2.5);let pe=new G;pe.position.set(-.35,.035,.55);let me=new K(new q(.065,18,14),Y(`#48cae4`));me.scale.set(1.45,.55,.78),X(me,.0028,`#1a1423`),pe.add(me);let he=new K(new Xi(.042,.065,8),Y(`#ff9f1c`));he.rotation.z=-Math.PI/2,he.position.set(-.1,0,0),X(he,.0024,`#1a1423`),pe.add(he);let ge=new K(new q(.011,10,8),Y(`#1a1423`));ge.position.set(.055,.016,.032),pe.add(ge),this.root.add(pe),this.animatedObjects.push(e=>{pe.rotation.y=.5+Math.sin(e*1.4)*.08}),this.addAuditBox(`cat_toy_fish`,`PROP`,-.49,0,.48,-.23,.075,.62);let _e=new K(new Ki(2.35,.006,1.52),Y(`#e76f51`));_e.position.set(-1.75,.003,.42),_e.receiveShadow=!0,ld(_e,30,`#9b2226`),this.root.add(_e),this.addAuditBox(`living_rug`,`PROP`,-2.925,0,-.34,-.575,.006,1.18);let ve=new K(new Ki(1.9,.005,1.1),Y(`#f4a261`));ve.position.set(-1.75,.0085,.42),ve.receiveShadow=!0,this.root.add(ve),this.addAuditBox(`living_rug_inner`,`PROP`,-2.7,.006,-.13,-.8,.011,.97,{supportId:`living_rug`});let ye=-2.35,be=-1.15,xe=.1,Se=.82,Ce=.42,we=Q(1.2000000000000002,.05,.72,`#e9c46a`,{radius:.018});we.position.set(-1.75,.39499999999999996,.45999999999999996),this.root.add(we),this.addBoxCollider(`coffee_table_top`,ye,.37,xe,be,Ce,Se,{walkableTop:!0,blocksCat:!0,label:`茶几桌面`}),this.addAuditBox(`coffee_table_top`,`FURNITURE`,ye,.37,xe,be,Ce,Se),[[-2.2800000000000002,.17],[-1.22,.17],[-2.2800000000000002,.75],[-1.22,.75]].forEach(([e,t],n)=>{let r=Q(.06,.359,.06,`#8d5524`,{radius:.01});r.position.set(e,.1905,t),this.root.add(r),this.addBoxCollider(`ct_leg_${n}`,e-.035,0,t-.035,e+.035,.37,t+.035),this.addAuditBox(`ct_leg_${n}`,`FURNITURE`,e-.03,.011,t-.03,e+.03,.37,t+.03,{supportId:`living_rug_inner`})});let Te=pd([new U(.001,0),new U(.042,0),new U(.046,.09),new U(.038,.09),new U(.034,.01),new U(.001,.01)],20,`#ff6b6b`,.0022);Te.position.set(-2.15,Ce,.35),this.root.add(Te);let Ee=Q(.24,.018,.18,`#4cc9f0`,{radius:.006});Ee.position.set(-2.02,.429,.62),Ee.rotation.y=.25,this.root.add(Ee);let De=-2.55,Oe=-1.05,ke=1.32,Ae=1.78,je=.44,Me=Q(1.4999999999999998,je,.45999999999999996,`#457b9d`,{radius:.022});Me.position.set(-1.7999999999999998,je/2,1.55),this.root.add(Me),this.addBoxCollider(`tv_stand`,De,0,ke,Oe,je,Ae,{walkableTop:!0,blocksCat:!0,label:`电视柜`}),this.addAuditBox(`tv_stand`,`FURNITURE`,De,0,ke,Oe,je,Ae);let L=Q(.72,.52,.34,`#2b2d42`,{radius:.032});L.position.set(-1.95,.7,1.56),this.root.add(L);let Ne=new K(new To(.54,.38),Y(`#48cae4`,{emissive:`#0096c7`,emissiveIntensity:.45}));Ne.position.set(-1.95,.72,1.388),Ne.rotation.y=Math.PI,this.root.add(Ne);let Pe=Z(.008,.008,.34,`#adb5bd`,8);Pe.position.set(-2.06,1.09,1.56),Pe.rotation.z=.45,this.root.add(Pe);let Fe=Z(.008,.008,.34,`#adb5bd`,8);Fe.position.set(-1.84,1.09,1.56),Fe.rotation.z=-.45,this.root.add(Fe);let R=new K(this.createWedgeRampGeometry(.79,je,.24,-1),Y(`#ffd166`));R.castShadow=!0,R.receiveShadow=!0,ld(R,26),R.position.set(-1.05,0,1.55),R.updateMatrixWorld(!0),this.root.add(R);let Ie=Math.hypot(.77,.416),Le=Math.atan2(.416,.77),Re=Z(.022,.022,Ie,`#22223b`,10);Re.position.set(-.665,.232+.012,1.55),Re.rotation.z=Math.PI/2-Le,this.root.add(Re),this.ramps.push({id:`cable_ramp_tv`,minX:-1.12,maxX:-.22,minZ:1.38,maxZ:1.72,axis:`x`,startCoord:-.26,endCoord:-1.05,startY:0,endY:je}),this.auditEntries.push({id:`cable_ramp_tv`,category:`FURNITURE`,box:new Xn().setFromObject(R)});let z=Q(.24,.035,.5,`#f77f00`,{radius:.008});z.position.set(-1.32,.4225,1.07),this.root.add(z),this.addBoxCollider(`cable_bridge_ct`,-1.44,.405,.82,-1.2,.44,1.32,{walkableTop:!0,blocksCat:!1,label:`电线飞桥`}),this.addAuditBox(`cable_bridge_ct`,`FURNITURE`,-1.44,.405,.82,-1.2,.44,1.32);let ze=Z(.18,.21,.045,`#2b2d42`,20);ze.position.set(-3.55,.0225,.72),this.root.add(ze);let Be=Z(.022,.025,1.34,`#555b6e`,12);Be.position.set(-3.55,.715,.72),this.root.add(Be);let Ve=pd([new U(.13,.24),new U(.27,0),new U(.255,0),new U(.118,.24)],24,`#ffd166`,.0028,{emissive:`#ffaa33`,emissiveIntensity:.25});Ve.position.set(-3.55,1.36,.72),this.root.add(Ve),this.addBoxCollider(`floor_lamp`,-3.76,0,.52,-3.34,1.6,.92),this.addAuditBox(`floor_lamp`,`FURNITURE`,-3.76,0,.52,-3.34,1.6,.92);let He=new G,Ue=Q(.46,.028,.6,`#c68b59`,{radius:.012});Ue.position.set(-3.61,.226,-.06),He.add(Ue),[[-3.8,-.32],[-3.42,-.32],[-3.8,.2],[-3.42,.2]].forEach(([e,t])=>{let n=Z(.018,.015,.212,`#8d5524`,10);n.position.set(e,.106,t),He.add(n)});let We=Q(.18,.014,.25,`#dee2e6`,{radius:.005});We.position.set(-3.63,.247,-.15),He.add(We);let Ge=document.createElement(`canvas`);Ge.width=128,Ge.height=96;let Ke=Ge.getContext(`2d`);Ke.fillStyle=`#14213d`,Ke.fillRect(0,0,128,96),Ke.fillStyle=`#4cc9f0`,Ke.fillRect(10,14,82,8),Ke.fillStyle=`#ffd166`,Ke.fillRect(10,30,64,7),Ke.fillStyle=`#80ed99`,Ke.fillRect(10,44,96,7),Ke.fillStyle=`#ff6b6b`,Ke.fillRect(10,58,52,7),Ke.fillStyle=`#e5e5e5`,Ke.font=`bold 12px sans-serif`,Ke.fillText(`方案_v5_final`,10,82);let qe=new Hi(Ge),Je=Q(.014,.16,.25,`#adb5bd`,{radius:.004});Je.position.set(-3.72,.326,-.15),Je.rotation.z=-.18,He.add(Je);let Ye=new K(new To(.22,.135),new si({map:qe}));Ye.position.set(-3.711,.326,-.15),Ye.rotation.y=Math.PI/2,Ye.rotation.x=.18,He.add(Ye);let B=pd([new U(.001,0),new U(.044,0),new U(.072,.055),new U(.076,.075),new U(.068,.075),new U(.062,.05),new U(.036,.012),new U(.001,.012)],22,`#e63946`,.0022);B.position.set(-3.55,.24,.12),He.add(B);let Xe=Z(.066,.066,.008,`#f4a261`,18);Xe.position.set(-3.55,.295,.12),He.add(Xe);let Ze=new K(new q(.018,12,10),Y(`#fff8e7`));Ze.scale.set(1.1,.45,.85),Ze.position.set(-3.535,.302,.105),He.add(Ze);let Qe=Z(.004,.003,.16,`#dda15e`,8);Qe.rotation.z=Math.PI/2,Qe.rotation.y=.35,Qe.position.set(-3.55,.318,.12),He.add(Qe);let $e=[];for(let e=0;e<3;e++){let e=new K(new q(.018,10,8),Y(`#ffffff`,{transparent:!0,opacity:.62}));He.add(e),$e.push(e)}this.animatedObjects.push(e=>{$e.forEach((t,n)=>{let r=(e*.55+n*.33)%1;t.position.set(-3.55+Math.sin(e*2.2+n*2)*.022,.32+r*.16,.12+Math.cos(e*1.9+n)*.018),t.scale.setScalar(.55+r*.75)})}),[{color:`#ffd166`,title:`方案V8`,lines:[`明早9点交`,`别忘改封面!`]},{color:`#ff9f1c`,title:`房租18号`,lines:[`顺路买猫粮`,`猫砂剩半袋`]},{color:`#90e0ef`,title:`备用钥匙`,lines:[`掉哪去了?`,`明天找找看`]}].forEach((e,t)=>{let n=document.createElement(`canvas`);n.width=160,n.height=160;let r=n.getContext(`2d`);r.fillStyle=e.color,r.fillRect(0,0,160,160),r.fillStyle=`rgba(0,0,0,0.1)`,r.fillRect(0,0,160,22),r.fillStyle=`#241a15`,r.font=`900 24px "PingFang SC", sans-serif`,r.fillText(e.title,12,54),r.font=`800 20px "PingFang SC", sans-serif`,r.fillText(e.lines[0],12,92),r.fillText(e.lines[1],12,124);let i=new K(new To(.058,.058),new si({map:new Hi(n)}));i.rotation.order=`YXZ`,i.rotation.set(-Math.PI/2,Math.PI/2+(t-1)*.14,0),i.position.set(-3.45,.2422,-.22+t*.075),He.add(i)});let et=Q(.3,.056,.32,`#5e60ce`,{radius:.024,smoothOutline:!0});et.position.set(-3.17,.028,-.06),He.add(et),[.19,.33].forEach((e,t)=>{let n=Q(.24,.022,.1,`#4ea8de`,{radius:.01,smoothOutline:!0});n.position.set(-3.18+t*.02,.011,e),He.add(n);let r=Q(.11,.03,.102,`#90e0ef`,{radius:.012,smoothOutline:!0});r.position.set(-3.16+t*.02,.037,e),He.add(r)}),this.root.add(He),this.addBoxCollider(`xiaochen_corner`,-3.84,0,-.36,-3.38,.42,.24,{label:`小陈深夜矮桌`}),this.addAuditBox(`xiaochen_corner`,`FURNITURE`,-3.84,0,-.36,-3.38,.42,.24),this.addBoxCollider(`xiaochen_cushion`,-3.32,0,-.22,-3.02,.056,.1,{walkableTop:!0,label:`小陈地垫`}),this.addAuditBox(`xiaochen_cushion`,`FURNITURE`,-3.32,0,-.22,-3.02,.056,.1),this.addBoxCollider(`xiaochen_slippers`,-3.3,0,.14,-3.04,.054,.38,{label:`小陈拖鞋`}),this.addAuditBox(`xiaochen_slippers`,`PROP`,-3.3,0,.14,-3.04,.054,.38);let tt=this.createHotspotMarker(`#38b6ff`);tt.position.set(-3.05,.16,.18),this.root.add(tt),this.hotspots.push({id:`hotspot_xiaochen`,eventId:`human_secret_noodles`,label:`偷窥房客小陈的深夜秘密`,zone:`LIVING_ROOM`,position:new W(-3.05,.08,.18),radius:.55,autoTrigger:!1,triggeredTonight:!1,mesh:tt});let nt=new G,rt=new W(-.85,.095,-.55);nt.position.copy(rt);let it=document.createElement(`canvas`);it.width=128,it.height=128;let at=it.getContext(`2d`);at.fillStyle=`#ff6b9d`,at.fillRect(0,0,128,128),at.strokeStyle=`#ff9ebb`,at.lineWidth=4;for(let e=-32;e<160;e+=14)at.beginPath(),at.moveTo(e,0),at.lineTo(e+48,128),at.stroke(),at.beginPath(),at.moveTo(128-e,0),at.lineTo(80-e,128),at.stroke();let ot=new Hi(it),st=new K(new q(.095,24,18),Y(`#ffffff`,{map:ot}));st.castShadow=!0,X(st,.0032,`#1a1423`),nt.add(st);let ct=new K(new Oo(new pa([new W(.06,-.06,.04),new W(.14,-.085,.09),new W(.22,-.088,.04)]),12,.008,6,!1),Y(`#ff6b9d`));nt.add(ct),this.root.add(nt),this.yarnBallState={mesh:nt,position:rt.clone(),velocity:new W,cooldown:0},this.addAuditBox(`prop_yarn_ball`,`PROP`,-.945,0,-.645,-.755,.19,-.455)}buildKitchen(){let e=3.85,t=-2.72,n=-1.78;[[3.02,-2.6500000000000004],[3.7800000000000002,-2.6500000000000004],[3.02,-1.85],[3.7800000000000002,-1.85]].forEach(([e,t],n)=>{let r=Z(.04,.036,.145,`#3d405b`,12);r.position.set(e,.0725,t),this.root.add(r),this.addBoxCollider(`fridge_leg_${n}`,e-.045,0,t-.045,e+.045,.145,t+.045)});let r=Q(.9,1.92,.94,`#95d5b2`,{radius:.032});r.position.set(3.4000000000000004,1.105,-2.25),this.root.add(r);let i=Q(.04,.24,.036,`#f8f9fa`,{radius:.008});i.position.set(2.93,1.55,-1.96),this.root.add(i);let a=Q(.04,.3,.036,`#f8f9fa`,{radius:.008});a.position.set(2.93,.95,-1.96),this.root.add(a),[`#ff595e`,`#ffca3a`,`#1982c4`].forEach((e,t)=>{let n=Q(.014,.08,.08,e,{radius:.004});n.position.set(2.943,1.32+t*.14,-2.4800000000000004+t*.12),this.root.add(n)}),this.addBoxCollider(`fridge_body`,2.95,.145,t,e,2.065,n,{walkableTop:!1,blocksCat:!0,label:`巨型冰箱`}),this.addAuditBox(`fridge_body`,`FURNITURE`,2.91,.145,t,e,2.065,n),this.coverZones.push({id:`cover_fridge`,name:`冰箱底缝掩体`,box:new Xn(new W(2.99,0,-2.68),new W(3.81,.145,-1.82))});let o=Q(.56,.82,1.48,`#f1faee`,{radius:.018});o.position.set(3.66,.41,.88),this.root.add(o);let s=Q(.64,.05,1.52,`#457b9d`,{radius:.012});s.position.set(3.68,.845,.88),this.root.add(s),this.addBoxCollider(`kitchen_counter`,3.36,0,.12,3.94,.87,1.64,{walkableTop:!0}),this.addAuditBox(`kitchen_counter`,`FURNITURE`,3.38,0,.14,3.94,.82,1.62),this.addAuditBox(`kitchen_counter_top`,`FURNITURE`,3.36,.82,.12,4,.87,1.64);let c=Q(.42,.03,.56,`#2b2d42`,{radius:.008});c.position.set(3.66,.885,.46),this.root.add(c);let l=pd([new U(.001,0),new U(.1,0),new U(.112,.125),new U(.098,.125),new U(.09,.015),new U(.001,.015)],20,`#e63946`,.0025);l.position.set(3.66,.9,.34),this.root.add(l);let u=pd([new U(.001,0),new U(.1,0),new U(.12,.04),new U(.11,.04),new U(.094,.01),new U(.001,.01)],20,`#343a40`,.0022);u.position.set(3.66,.9,.62),this.root.add(u);let d=Q(.17,.02,.03,`#22223b`,{radius:.006});d.position.set(3.475,.925,.62),this.root.add(d);let f=Q(.38,.03,.48,`#adb5bd`,{radius:.008});f.position.set(3.66,.885,1.24),this.root.add(f);let p=Z(.018,.022,.24,`#dee2e6`,10);p.position.set(3.86,.99,1.24),this.root.add(p);let m=Q(.14,.024,.024,`#dee2e6`,{radius:.006});m.position.set(3.79,1.1,1.24),this.root.add(m);let h=Q(.36,.54,1.48,`#a8dadc`,{radius:.018,castShadow:!1});h.position.set(3.82,1.92,.88),this.root.add(h),this.addAuditBox(`kitchen_upper_cab`,`FURNITURE`,3.64,1.65,.14,4,2.19,1.62);let g=Q(.2,.024,1.04,`#b07d4f`,{radius:.006,castShadow:!1});g.position.set(3.9,1.42,.78),this.root.add(g),this.addAuditBox(`kitchen_spice_shelf`,`FURNITURE`,3.8,1.408,.26,4,1.432,1.3);let _=[new U(.001,0),new U(.036,0),new U(.038,.068),new U(.028,.075),new U(.031,.09),new U(.001,.09)];[`#ff595e`,`#ffca3a`,`#8ac926`,`#1982c4`].forEach((e,t)=>{let n=pd(_,18,e,.0022);n.position.set(3.88,1.432,.42+t*.24),this.root.add(n)});let v=Z(.01,.01,.56,`#1a1423`,8);v.position.set(2.05,2.32,.05),this.root.add(v);let y=pd([new U(.085,.18),new U(.26,0),new U(.245,0),new U(.075,.18)],24,`#2ec4b6`,.0028);y.position.set(2.05,1.87,.05),this.root.add(y);let b=Z(.22,.18,.56,`#6c757d`,20);b.position.set(3.52,.28,-.35),this.root.add(b);let x=Z(.24,.24,.05,`#495057`,20);x.position.set(3.52,.585,-.35),this.root.add(x),this.addBoxCollider(`trash_can`,3.28,0,-.59,3.76,.61,-.11),this.addAuditBox(`trash_can`,`FURNITURE`,3.28,0,-.59,3.76,.61,-.11),this.createGlueTrap(`trap_glue_1`,`荧光绿粘鼠板（垃圾桶旁）`,2.88,-.35),this.createGlueTrap(`trap_glue_2`,`荧光绿粘鼠板（厨房通道）`,1.15,-1.15),this.createSpringTrap(`trap_spring_bacon`,`弹簧鼠夹（豪华培根诱饵）`,3.15,-.9,`trap_deluxe_bacon`);let S=1.42,C=2.68,w=-.45,T=.55,E=.75,D=Q(1.2600000000000002,.06,1,`#d4a373`,{radius:.018});D.position.set(2.05,.72,.05000000000000002),this.root.add(D),this.addBoxCollider(`dining_table_top`,S,.69,w,C,E,T,{walkableTop:!0,blocksCat:!0,label:`餐桌高空桌面 (0.75m)`}),this.addAuditBox(`dining_table_top`,`FURNITURE`,S,.69,w,C,E,T);let O=ud(1.2600000000000002,.008,.34,`#e63946`,{castShadow:!1});O.position.set(2.05,.754,-.15),this.root.add(O),this.addAuditBox(`dining_runner`,`PROP`,S,E,-.32,C,.758,.02,{supportId:`dining_table_top`});let k=pd([new U(.001,0),new U(.095,0),new U(.13,.014),new U(.122,.016),new U(.09,.01),new U(.001,.01)],24,`#ffffff`,.0018);k.position.set(1.75,.758,-.15),this.root.add(k),this.addAuditBox(`dining_plate`,`PROP`,1.62,.758,-.28,1.88,.768,-.02,{supportId:`dining_runner`}),[[1.49,-.38],[2.6100000000000003,-.38],[1.49,.48000000000000004],[2.6100000000000003,.48000000000000004]].forEach(([e,t],n)=>{let r=Q(.07,.69,.07,`#9c6644`,{radius:.012});r.position.set(e,.345,t),this.root.add(r),this.addBoxCollider(`tbl_leg_${n}`,e-.04,0,t-.04,e+.04,.69,t+.04),this.addAuditBox(`tbl_leg_${n}`,`FURNITURE`,e-.035,0,t-.035,e+.035,.69,t+.035)}),[{id:`chair_west`,x:1.15,z:.05,rotY:Math.PI/2},{id:`chair_south`,x:2.05,z:.8,rotY:Math.PI},{id:`chair_north`,x:2.05,z:-.7,rotY:0},{id:`chair_east`,x:2.92,z:.05,rotY:-Math.PI/2}].forEach(e=>this.buildClimbableChair(e.id,e.x,e.z,e.rotY));let A=new K(this.createWedgeRampGeometry(.38,.22,.26,1),Y(`#e63946`));A.castShadow=!0,A.receiveShadow=!0,ld(A,26),A.rotation.y=Math.PI/2,A.position.set(1.15,0,.92),A.updateMatrixWorld(!0),this.root.add(A),this.ramps.push({id:`chair_book_ramp`,minX:1.02,maxX:1.28,minZ:.54,maxZ:.94,axis:`z`,startCoord:.92,endCoord:.54,startY:0,endY:.22}),this.auditEntries.push({id:`chair_book_ramp`,category:`FURNITURE`,box:new Xn().setFromObject(A)});let j=[`#2a9d8f`,`#f4a261`,`#457b9d`],M=[.075,.075,.07],N=0;M.forEach((e,t)=>{let n=Q(.26,e,.25,j[t],{radius:.01});n.position.set(1.15,N+e/2,.415),this.root.add(n),N+=e}),this.addBoxCollider(`chair_step_books`,1.02,0,.29,1.28,.22,.54,{walkableTop:!0,blocksCat:!0,label:`食谱台阶`}),this.addAuditBox(`chair_step_books`,`FURNITURE`,1.02,0,.29,1.28,.22,.54)}buildClimbableChair(e,t,n,r){let i=new G;i.position.set(t,0,n),i.rotation.y=r;let a=.47;[[-.185,-.185],[.185,-.185],[-.185,.185],[.185,.185]].forEach(([e,t])=>{let n=Q(.045,.42,.045,`#b07d4f`,{radius:.008});n.position.set(e,.21,t),i.add(n)});let o=Q(.32,.04,.32,`#ddb892`,{radius:.008});o.position.set(0,.2,0),i.add(o);let s=Q(.44,.05,.44,`#f4a261`,{radius:.015});s.position.set(0,.44499999999999995,0),i.add(s);let c=Q(.44,.46,.05,`#e76f51`,{radius:.015});c.position.set(0,.7,-.185),i.add(c),this.root.add(i),this.addBoxCollider(`${e}_bar`,t-.21,.18,n-.21,t+.21,.22,n+.21,{walkableTop:!0,blocksCat:!0,label:`椅腿横杠`}),this.addBoxCollider(`${e}_seat`,t-.22,.42,n-.22,t+.22,a,n+.22,{walkableTop:!0,blocksCat:!0,label:`餐椅椅面`}),this.addAuditBox(`${e}_seat`,`FURNITURE`,t-.22,0,n-.22,t+.22,a,n+.22);let l=Math.round(Math.cos(r)),u=Math.round(Math.sin(r)),d=-.185,f=t+d*u,p=n+d*l,m=Math.abs(l)*.22+Math.abs(u)*.025,h=Math.abs(l)*.025+Math.abs(u)*.22;this.addBoxCollider(`${e}_backrest`,f-m,a,p-h,f+m,.9299999999999999,p+h,{walkableTop:!1,blocksCat:!0,label:`餐椅椅背`}),this.addAuditBox(`${e}_backrest`,`FURNITURE`,f-m,a,p-h,f+m,.9299999999999999,p+h)}buildBalcony(){let e=new K(new To(7.8,2.2),Y(`#1d3557`,{emissive:`#102542`,emissiveIntensity:.7}));this.balconySkyMat=e.material,e.position.set(0,1.35,3.22),e.rotation.y=Math.PI,this.root.add(e),this.addBoxCollider(`south_window`,-4,0,3.12,4,2.6,3.28,{label:`阳台落地窗`}),this.addAuditBox(`south_window`,`STRUCTURE`,-4,0,3.12,4,2.6,3.28);let t=new K(new Ji(.32,24),new si({color:0xfff3b0}));this.balconyMoonMat=t.material,t.position.set(1.8,2.05,3.2),t.rotation.y=Math.PI,this.root.add(t);let n=new wo(.032,0);for(let e=0;e<28;e++){let e=new K(n,new si({color:0xffb3c6,transparent:!0,opacity:.85}));e.position.set(-3.4+Math.random()*6.8,.35+Math.random()*2.1,2.85+Math.random()*.25),e.userData={phase:Math.random()*Math.PI*2,speed:.28+Math.random()*.34,baseX:e.position.x},this.root.add(e),this.seasonalParticles.push(e)}this.animatedObjects.push((e,t)=>{for(let n of this.seasonalParticles){let r=n.userData;this.seasonalParticleKind===`FIREFLY`?(n.position.y+=Math.sin(e*2.2+r.phase)*t*.16,n.position.x=r.baseX+Math.cos(e*1.4+r.phase)*.22,n.scale.setScalar(.55+Math.max(0,Math.sin(e*4.5+r.phase))*.65)):(n.position.y-=t*r.speed*(this.seasonalParticleKind===`SNOW`?.65:.9),n.position.x=r.baseX+Math.sin(e*1.3+r.phase)*.18,n.rotation.z+=t*1.5,n.scale.setScalar(1),n.position.y<.26&&(n.position.y=2.45))}});let r=Q(7.9,.22,.14,`#e0fbfc`,{radius:.015});r.position.set(0,.11,3.05),this.root.add(r),this.addBoxCollider(`window_sill`,-3.95,0,2.98,3.95,.22,3.12,{walkableTop:!0,blocksCat:!0,label:`阳台窗台`}),this.addAuditBox(`window_sill`,`STRUCTURE`,-3.95,0,2.98,3.95,.22,3.12);for(let e=-2.4;e<=2.4;e+=2.4){let t=ud(.08,2.5,.06,`#3d5a80`,{castShadow:!1});t.position.set(e,1.35,3.16),this.root.add(t)}let i=Q(.46,.18,.42,`#c68b59`,{radius:.014});i.position.set(-.05,.09,2.58),this.root.add(i),this.addBoxCollider(`balcony_box_1`,-.28,0,2.37,.18,.18,2.79,{walkableTop:!0}),this.addAuditBox(`balcony_box_1`,`FURNITURE`,-.28,0,2.37,.18,.18,2.79);let a=Q(.5,.34,.48,`#d4a373`,{radius:.016});a.position.set(.47,.17,2.58),this.root.add(a),this.addBoxCollider(`balcony_box_2`,.22,0,2.34,.72,.34,2.82,{walkableTop:!0}),this.addAuditBox(`balcony_box_2`,`FURNITURE`,.22,0,2.34,.72,.34,2.82);let o=Q(.44,.26,.44,`#bc6c25`,{radius:.015});o.position.set(-2.95,.13,2.62),this.root.add(o),this.addBoxCollider(`balcony_box_3`,-3.17,0,2.4,-2.73,.26,2.84,{walkableTop:!0}),this.addAuditBox(`balcony_box_3`,`FURNITURE`,-3.17,0,2.4,-2.73,.26,2.84);let s=new G,c=.28;s.position.set(-2.95,c,2.62);let l=Q(.11,.04,.11,`#3a86ff`,{radius:.016,smoothOutline:!0});s.add(l);let u=Z(.025,.036,.02,`#ffd166`,12);u.position.y=.026,s.add(u);let d=new K(new q(.02,16,12),Y(`#4cc9f0`,{emissive:`#4cc9f0`,emissiveIntensity:.55}));d.position.set(.035,.015,.042),X(d,.002,`#1a1423`),s.add(d),this.root.add(s),this.marblePouchState={mesh:s,position:new W(-2.95,c,2.62),collectedTonight:!1},this.addAuditBox(`pickup_marble_pouch`,`PROP`,-3.005,.26,2.565,-2.895,.315,2.675,{supportId:`balcony_box_3`}),this.animatedObjects.push(e=>{!this.marblePouchState.collectedTonight&&s.visible&&(s.rotation.y=e*1.2,s.position.y=c+.5*(1+Math.sin(e*2.8))*.012)});let f=Q(.72,.04,.42,`#adb5bd`,{radius:.01});f.position.set(2.77,.02,2.65),this.root.add(f);let p=Z(.02,.02,1.46,`#ced4da`,10);p.position.set(2.77,.77,2.65),this.root.add(p);let m=Z(.018,.018,1.04,`#ced4da`,10);m.position.set(2.77,1.5,2.65),m.rotation.z=Math.PI/2,this.root.add(m),this.addBoxCollider(`drying_rack`,2.41,0,2.44,3.13,1.52,2.86,{walkableTop:!1,blocksCat:!0,label:`阳台晾衣架`}),this.addAuditBox(`drying_rack`,`FURNITURE`,2.41,0,2.44,3.13,1.52,2.86);let h=new K(new Ji(.38,24),Y(`#48cae4`,{emissive:`#0096c7`,emissiveIntensity:.35,transparent:!0,opacity:.82}));h.rotation.x=-Math.PI/2,h.position.set(-2.15,.008,2.58),this.root.add(h),this.addAuditBox(`balcony_puddle`,`PROP`,-2.53,0,2.2,-1.77,.009,2.96);let g=new K(new Eo(.11,.15,24),new si({color:0xcaf0f8,side:2,transparent:!0,opacity:.9}));g.rotation.x=-Math.PI/2,g.position.set(-2.15,.012,2.58),this.root.add(g),this.animatedObjects.push(e=>{let t=.6+e*1.1%1.4;g.scale.set(t,t,1),g.material.opacity=Math.max(0,1-(t-.6)/1.4)});let _=this.createHotspotMarker(`#9b5de5`);_.position.set(-2.15,.16,2.58),this.root.add(_),this.hotspots.push({id:`hotspot_weather_leak`,eventId:`weather_balcony_leak`,label:`查看暴雨窗台漏水危机`,zone:`BALCONY`,position:new W(-2.15,.08,2.58),radius:.56,autoTrigger:!1,triggeredTonight:!1,mesh:_});let v=Q(.8,.018,.52,`#ffd166`,{radius:.008,castShadow:!1});v.position.set(1.52,.009,2.48),this.root.add(v),[-.22,0,.22].forEach(e=>{let t=new K(new Ki(.09,.004,.48),Y(`#ff8fab`));t.position.set(1.52+e,.02,2.48),this.root.add(t)}),this.addBoxCollider(`balcony_sun_mat`,1.12,0,2.22,1.92,.02,2.74,{walkableTop:!0,blocksCat:!1,label:`阳台暖阳晒太阳软垫`}),this.addAuditBox(`balcony_sun_mat`,`PROP`,1.12,0,2.22,1.92,.022,2.74);let y=new K(new Yi(.32,.56,1.65,20,1,!0),new si({color:0xffe599,transparent:!0,opacity:.13,side:2,depthWrite:!1}));y.position.set(1.52,.78,2.66),y.rotation.x=.26,this.root.add(y);let b=new G;b.position.set(-3.65,0,2.55);let x=Q(.42,.026,.42,`#6c757d`,{radius:.008});x.position.y=.28,b.add(x);let S=Q(.38,.024,.38,`#6c757d`,{radius:.008});S.position.y=.62,b.add(S),[[-.18,-.18],[.18,-.18],[-.18,.18],[.18,.18]].forEach(([e,t])=>{let n=Z(.014,.014,.62,`#343a40`,8);n.position.set(e,.31,t),b.add(n)});let C=Z(.11,.085,.16,`#e76f51`,16);C.position.set(0,.71,0),b.add(C);let w=dd(.16,`#52b788`,18,14);w.position.set(0,.88,0),b.add(w);let T=Z(.068,.078,.12,`#4cc9f0`,14);T.position.set(.02,.355,.02),b.add(T);let E=Z(.012,.02,.12,`#90e0ef`,8);E.position.set(.11,.39,.02),E.rotation.z=-.9,b.add(E),this.root.add(b),this.addBoxCollider(`balcony_plant_stand`,-3.88,0,2.32,-3.42,.64,2.78,{walkableTop:!0,blocksCat:!0,label:`阳台双层花架`}),this.addAuditBox(`balcony_plant_stand`,`FURNITURE`,-3.88,0,2.32,-3.42,1.04,2.78);let D=Z(.26,.27,.24,`#ddb892`,24);D.position.set(3.55,.12,2.52),this.root.add(D);let O=new K(new Do(.265,.018,10,24),Y(`#b07d4f`));O.rotation.x=Math.PI/2,O.position.set(3.55,.12,2.52),this.root.add(O),this.addBoxCollider(`balcony_pouf`,3.28,0,2.26,3.82,.24,2.78,{walkableTop:!0,blocksCat:!0,label:`阳台藤编懒人坐墩`}),this.addAuditBox(`balcony_pouf`,`FURNITURE`,3.28,0,2.26,3.82,.24,2.78)}createWedgeRampGeometry(e,t,n,r){let i=new Pa;r===-1?(i.moveTo(0,0),i.lineTo(e,0),i.lineTo(e,.012),i.lineTo(0,t),i.closePath()):(i.moveTo(0,0),i.lineTo(e,0),i.lineTo(e,t),i.lineTo(0,.012),i.closePath());let a=new yo(i,{depth:n,bevelEnabled:!1});return a.translate(0,0,-n/2),a.computeVertexNormals(),a}createStripedWallpaperTex(t,n){let i=document.createElement(`canvas`);i.width=128,i.height=128;let a=i.getContext(`2d`);a.fillStyle=t,a.fillRect(0,0,128,128),a.fillStyle=n;for(let e=0;e<128;e+=32)a.fillRect(e,0,16,128);let o=new Hi(i);return o.wrapS=e,o.wrapT=e,o.repeat.set(8,2),o.magFilter=r,o}createSubwayTileTex(t,n){let i=document.createElement(`canvas`);i.width=128,i.height=128;let a=i.getContext(`2d`);a.fillStyle=t,a.fillRect(0,0,128,128),a.strokeStyle=n,a.lineWidth=4;for(let e=0;e<4;e++){let t=e*32,n=e%2*32;a.beginPath(),a.moveTo(0,t),a.lineTo(128,t),a.stroke();for(let e=n;e<128;e+=64)a.beginPath(),a.moveTo(e,t),a.lineTo(e,t+32),a.stroke()}let o=new Hi(i);return o.wrapS=e,o.wrapT=e,o.repeat.set(6,4),o.magFilter=r,o}createGlueTrap(e,t,n,r){let i=new G;i.position.set(n,0,r);let a=Q(.32,.012,.24,`#f8f9fa`,{radius:.005});a.position.y=.006,i.add(a);let o=new K(fd(.26,.006,.18,.003,2),Y(`#70e000`,{emissive:`#38b000`,emissiveIntensity:.55}));o.position.y=.015,i.add(o),this.root.add(i),this.addAuditBox(e,`PROP`,n-.16,0,r-.12,n+.16,.018,r+.12),this.traps.push({id:e,type:`GLUE`,name:t,zone:`KITCHEN`,position:new W(n,.01,r),radius:.21,triggered:!1,mesh:i})}createSpringTrap(e,t,n,r,i){let a=new G;a.position.set(n,0,r);let o=Q(.28,.026,.18,`#dda15e`,{radius:.008});o.position.y=.013,a.add(o);let s=Z(.015,.015,.12,`#adb5bd`,10);s.rotation.x=Math.PI/2,s.position.set(-.085,.034,0),a.add(s);let c=new G;c.position.set(-.085,.034,0),c.rotation.z=1.95;let l=Q(.14,.01,.13,`#e63946`,{radius:.004});l.position.set(.07,0,0),c.add(l),a.add(c),this.root.add(a),this.addAuditBox(e,`PROP`,n-.14,0,r-.09,n+.14,.026,r+.09);let u={id:e,type:`SPRING`,name:t,zone:`KITCHEN`,position:new W(n,.02,r),radius:.28,triggered:!1,linkedEventId:i,mesh:a};this.traps.push(u),this.trapSnapHooks.set(e,()=>{u.triggered=!0,c.rotation.z=-.02,l.material.color.set(`#6c757d`)})}createHotspotMarker(e){let t=new G,n=new K(new wo(.055,0),Y(e,{emissive:e,emissiveIntensity:.65}));return ld(n,20),t.add(n),this.animatedObjects.push(e=>{n.rotation.y=e*2.2,t.position.y=.16+Math.sin(e*3.5)*.03}),t}createLootMesh(e,t){switch(e){case`cheese`:{let e=new G,n=new Pa;n.moveTo(-.052,-.04),n.lineTo(.056,-.008),n.quadraticCurveTo(.062,0,.056,.01),n.lineTo(-.042,.044),n.quadraticCurveTo(-.054,.044,-.055,.032),n.lineTo(-.056,-.032),n.quadraticCurveTo(-.056,-.04,-.052,-.04);let r=new yo(n,{depth:.042,bevelEnabled:!0,bevelThickness:.004,bevelSize:.004,bevelSegments:2,curveSegments:4});r.rotateX(-Math.PI/2),r.center(),r.computeVertexNormals();let i=new K(r,Y(t));return i.castShadow=!0,X(i,.0022,`#1a1423`),e.add(i),[[-.015,.023,.01],[.018,.023,-.006],[-.028,.004,.026]].forEach(([t,n,r])=>{let i=new K(new q(.008,10,8),Y(`#e09f1f`));i.scale.set(1,.5,1),i.position.set(t,n,r),e.add(i)}),e}case`chips`:{let e=new G,n=Q(.105,.036,.08,t,{radius:.015,smoothOutline:!0});e.add(n);let r=Q(.06,.037,.082,`#fff3b0`,{radius:.004});return e.add(r),[-.056,.056].forEach(t=>{let n=ud(.012,.008,.076,`#f77f00`);n.position.x=t,e.add(n)}),e}case`bacon`:{let e=new G,t=Q(.14,.014,.054,`#e63946`,{radius:.005,smoothOutline:!0});return t.position.y=-.002,e.add(t),[-.012,.012].forEach(t=>{let n=Q(.132,.007,.012,`#ffd6a5`,{radius:.003});n.position.set(0,.0055,t),e.add(n)}),e}case`ham`:{let e=new G,n=pd([new U(.001,-.022),new U(.05,-.022),new U(.058,0),new U(.05,.022),new U(.001,.022)],22,t,.0022);e.add(n);let r=Z(.012,.012,.046,`#fff8e7`,12);return r.position.set(.014,0,0),e.add(r),e}case`cake`:{let e=new G,t=Q(.09,.048,.09,`#fff1e6`,{radius:.01});t.position.y=-.01,e.add(t);let n=Q(.094,.02,.094,`#ff758f`,{radius:.008,smoothOutline:!0});n.position.y=.024,e.add(n);let r=dd(.014,`#e63946`,14,10);return r.position.set(0,.04,0),e.add(r),e}case`key`:{let e=new G,t=Z(.03,.03,.016,`#38b6ff`,16);e.add(t);let n=new K(new qi(.011,.02,6,12),Y(`#4cc9f0`));n.rotation.z=Math.PI/2,n.position.set(-.036,0,0),X(n,.0016,`#1a1423`),e.add(n);let r=Q(.072,.012,.016,`#ffd166`,{radius:.004});return r.position.x=.046,e.add(r),[.055,.072].forEach(t=>{let n=ud(.01,.01,.014,`#ffd166`);n.position.set(t,0,.014),e.add(n)}),e}case`note`:{let e=new So(.034,1),t=e.attributes.position;for(let e=0;e<t.count;e++){let n=t.getX(e),r=t.getY(e),i=t.getZ(e),a=.88+(Math.sin(n*90+r*70+i*110)+1)*.11;t.setXYZ(e,n*a,r*a,i*a)}e.computeVertexNormals();let n=new K(e,Y(`#f1faee`));return n.castShadow=!0,X(n,.0022,`#1a1423`),n}case`cap`:{let e=new G,t=pd([new U(.001,-.012),new U(.042,-.012),new U(.042,.004),new U(.036,.012),new U(.001,.012)],24,`#ef233c`,.002);e.add(t);for(let t=0;t<18;t++){let n=t/18*Math.PI*2,r=new K(new Yi(.004,.004,.018,6),Y(`#d90429`));r.position.set(Math.cos(n)*.042,-.003,Math.sin(n)*.042),e.add(r)}return e}case`button`:{let e=new G,n=pd([new U(.001,-.008),new U(.038,-.008),new U(.04,0),new U(.037,.008),new U(.031,.008),new U(.028,.003),new U(.001,.003)],24,t,.0018);return e.add(n),[[-.008,-.008],[.008,-.008],[-.008,.008],[.008,.008]].forEach(([t,n])=>{let r=new K(new Yi(.0035,.0035,.004,8),Y(`#1a1423`));r.position.set(t,.0035,n),e.add(r)}),e}case`foam`:{let e=new Do(.03,.016,16,26);e.rotateX(Math.PI/2);let n=new K(e,Y(t));return n.castShadow=!0,X(n,.0022,`#1a1423`),n}case`stick`:{let e=Z(.008,.012,.24,`#c68b59`,12);return e.rotation.z=Math.PI/2,e}}}buildLootItems(e){for(let t of e){let e=new G;e.position.set(t.position.x,t.position.y,t.position.z);let n=this.createLootMesh(t.visualType,t.color);e.add(n),e.visible=!t.isCollected,this.root.add(e);let r=new Xn().setFromObject(n),i=r.min.clone().add(e.position),a=r.max.clone().add(e.position),o;t.id===`loot_chips_table`?o=`coffee_table_top`:t.id===`loot_bacon_trap`?o=`trap_spring_bacon`:t.id===`loot_ham_table`?o=`dining_plate`:t.id===`loot_cake_table`?o=`dining_table_top`:t.id===`loot_shiny_button`?o=`balcony_box_2`:t.id===`loot_tea_cookie`?o=`balcony_box_1`:t.id===`loot_cat_kibble`?o=`cat_room_bowls`:t.id===`loot_dried_fish`?o=`cat_room_rug`:t.id===`loot_cat_bell_charm`?o=`cat_shelf_w2`:t.id===`loot_xiaonuo_letter`&&(o=`cat_shelf_s3`),this.addAuditBox(t.id,`LOOT`,i.x,i.y,i.z,a.x,a.y,a.z,{supportId:o}),e.rotation.y=(t.position.x*3.1+t.position.z*2.3)%(Math.PI*2);let s={data:t,mesh:e,baseY:t.position.y};this.lootVisuals.set(t.id,s)}}},hd=new cn(0,0,0,`YXZ`),gd=new W,_d={type:`change`},vd={type:`lock`},yd={type:`unlock`},bd=.002,xd=Math.PI/2,Sd=class extends Us{constructor(e,t=null){super(e,t),this.isLocked=!1,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.pointerSpeed=1,this._onMouseMove=Cd.bind(this),this._onPointerlockChange=wd.bind(this),this._onPointerlockError=Td.bind(this),this.domElement!==null&&this.connect(this.domElement)}connect(e){super.connect(e),this.domElement.ownerDocument.addEventListener(`mousemove`,this._onMouseMove),this.domElement.ownerDocument.addEventListener(`pointerlockchange`,this._onPointerlockChange),this.domElement.ownerDocument.addEventListener(`pointerlockerror`,this._onPointerlockError)}disconnect(){this.domElement.ownerDocument.removeEventListener(`mousemove`,this._onMouseMove),this.domElement.ownerDocument.removeEventListener(`pointerlockchange`,this._onPointerlockChange),this.domElement.ownerDocument.removeEventListener(`pointerlockerror`,this._onPointerlockError)}dispose(){this.disconnect()}getDirection(e){return e.set(0,0,-1).applyQuaternion(this.object.quaternion)}moveForward(e){if(this.enabled===!1)return;let t=this.object;gd.setFromMatrixColumn(t.matrix,0),gd.crossVectors(t.up,gd),t.position.addScaledVector(gd,e)}moveRight(e){if(this.enabled===!1)return;let t=this.object;gd.setFromMatrixColumn(t.matrix,0),t.position.addScaledVector(gd,e)}lock(e=!1){this.domElement.requestPointerLock({unadjustedMovement:e})}unlock(){this.domElement.ownerDocument.exitPointerLock()}};function Cd(e){if(this.enabled===!1||this.isLocked===!1)return;let t=this.object;hd.setFromQuaternion(t.quaternion),hd.y-=e.movementX*bd*this.pointerSpeed,hd.x-=e.movementY*bd*this.pointerSpeed,hd.x=Math.max(xd-this.maxPolarAngle,Math.min(xd-this.minPolarAngle,hd.x)),t.quaternion.setFromEuler(hd),this.dispatchEvent(_d)}function wd(){this.domElement.ownerDocument.pointerLockElement===this.domElement?(this.dispatchEvent(vd),this.isLocked=!0):(this.dispatchEvent(yd),this.isLocked=!1)}function Td(){console.error(`THREE.PointerLockControls: Unable to use Pointer Lock API`)}var Ed=class{root=new G;squashPivot=new G;hipPivot=new G;chestPivot=new G;headPivot=new G;earLeft=new G;earRight=new G;whiskerLeftGroup=new G;whiskerRightGroup=new G;openEyesGroup=new G;blinkEyesGroup=new G;helmetGroup=new G;outfitScarfGroup=new G;outfitNightcapGroup=new G;outfitPajamaVestGroup=new G;outfitGlassesGroup=new G;outfitJacketGroup=new G;outfitBeretGroup=new G;outfitBowTieGroup=new G;currentOutfit=`DEFAULT`;activeEmote=null;emoteTimer=0;emoteDuration=2.6;emoteSpritePool;heldGuitarGroup=new G;holdingGuitar=!1;guitarStrumAnim=0;guitarNoteSprites=[];frontLeft;frontRight;backLeft;backRight;tailBones=[];carryAnchor=new G;carryVisualMesh=null;carriedLootId=null;runPhase=0;uprightBlend=1;sneakBlend=0;lowClearanceBlend=0;airBlend=0;squashY=1;squashVel=0;wasGrounded=!0;blinkTimer=2.6;blinkDur=0;flickTimer=0;constructor(){this.root.add(this.squashPivot),this.squashPivot.add(this.hipPivot);let e=Y(`#a9a49d`),t=Y(`#bab5ae`),n=Y(`#f8f3ea`),r=Y(`#f4b1ab`),i=Y(`#ef7f8c`),a=new si({color:0xffa6b2,transparent:!0,opacity:.62}),o=Y(`#e63f34`),s=Y(`#b9281d`),c=Y(`#fff4d6`,{emissive:`#ffcf70`,emissiveIntensity:.14}),l=new si({color:2234132}),u=new si({color:3875606}),d=new si({color:0xffffff});this.hipPivot.position.set(0,.042,-.015);let f=new K(new q(.044,34,24),e);f.scale.set(.98,.78,1.15),f.castShadow=!0,X(f,.0021,`#221714`),this.hipPivot.add(f),this.chestPivot.position.set(0,.004,.036),this.hipPivot.add(this.chestPivot);let p=new K(new q(.0355,34,24),e);p.scale.set(.86,.8,1.06),p.position.set(0,0,.016),p.castShadow=!0,X(p,.0018,`#221714`),this.chestPivot.add(p);let m=new K(new q(.0265,26,18),t);m.scale.set(.92,.76,.9),m.position.set(0,.006,.036),this.chestPivot.add(m);let h=new K(new q(.0345,28,20),n);h.scale.set(.8,.66,1.02),h.position.set(0,-.011,.014),this.hipPivot.add(h);let g=new K(new q(.0275,28,20),n);g.scale.set(.78,.68,.96),g.position.set(0,-.01,.019),this.chestPivot.add(g),this.headPivot.position.set(0,.02,.05),this.chestPivot.add(this.headPivot);let _=new K(new q(.039,36,26),e);_.scale.set(1.08,.92,1.04),_.castShadow=!0,X(_,.0021,`#221714`),this.headPivot.add(_),[-1,1].forEach(e=>{let n=new K(new q(.0175,24,18),t);n.scale.set(1.12,.82,.8),n.position.set(e*.03,-.011,.014),X(n,.0011,`#221714`),this.headPivot.add(n);let r=new K(new q(.0092,20,14),a);r.scale.set(1.22,.62,.28),r.position.set(e*.026,-.0055,.033),r.rotation.y=e*.42,this.headPivot.add(r)});let v=new K(new q(.0235,30,22),e);v.scale.set(.98,.8,1.26),v.position.set(0,-.005,.034),X(v,.0018,`#221714`),this.headPivot.add(v),[-1,1].forEach(e=>{let t=new K(new q(.014,24,18),n);t.scale.set(1.12,.88,.96),t.position.set(e*.012,-.012,.044),X(t,.0013,`#221714`),this.headPivot.add(t);let r=new K(new Oo(new pa([new W(0,-.017,.0565),new W(e*.007,-.021,.0545),new W(e*.015,-.016,.0505)]),16,.0013,8,!1),l);this.headPivot.add(r)});let y=new K(new q(.0086,24,18),i);y.scale.set(1.22,.88,.95),y.position.set(0,-.003,.0585),X(y,.0012,`#221714`),this.headPivot.add(y);let b=new K(new q(.0024,12,10),d);b.position.set(.0024,.0012,.0645),this.headPivot.add(b),this.whiskerLeftGroup.position.set(-.018,-.011,.047),this.whiskerRightGroup.position.set(.018,-.011,.047),this.headPivot.add(this.whiskerLeftGroup,this.whiskerRightGroup);let x=(e,t)=>{[new pa([new W(0,.0035,0),new W(e*.019,.0105,.002),new W(e*.041,.0185,-.006)]),new pa([new W(0,.001,0),new W(e*.025,.004,.0028),new W(e*.052,.004,-.007)]),new pa([new W(0,-.0012,0),new W(e*.026,-.003,.002),new W(e*.051,-.0075,-.008)]),new pa([new W(0,-.0032,0),new W(e*.019,-.009,8e-4),new W(e*.039,-.0175,-.009)])].forEach((e,n)=>{let r=new K(new Oo(e,18,n===1||n===2?.00105:85e-5,8,!1),l);t.add(r)})};x(-1,this.whiskerLeftGroup),x(1,this.whiskerRightGroup),[-1,1].forEach(e=>{let t=new G;t.position.set(e*.0195,.01,.0325),t.rotation.y=e*.3;let n=new K(new q(.0118,24,18),d);n.scale.set(.95,1.18,.62),X(n,.0013,`#221714`),t.add(n);let r=new K(new q(.009,24,18),u);r.scale.set(.9,1.14,.56),r.position.set(0,-5e-4,.0042),t.add(r);let i=new K(new q(.0058,20,14),l);i.scale.set(.9,1.1,.5),i.position.set(0,-5e-4,.0072),t.add(i);let a=new K(new q(.0033,12,10),d);a.position.set(e*.0028,.0044,.0092),t.add(a);let o=new K(new q(.0016,10,8),d);o.position.set(-e*.0025,-.0035,.0088),t.add(o),this.openEyesGroup.add(t);let s=new K(new Oo(new pa([new W(e*.011,.025,.034),new W(e*.02,.0285,.0325),new W(e*.028,.023,.0265)]),14,.0013,8,!1),l);this.headPivot.add(s);let c=new K(new Oo(new pa([new W(e*.011,.009,.037),new W(e*.02,.014,.039),new W(e*.028,.008,.033)]),14,.0017,8,!1),l);this.blinkEyesGroup.add(c)}),this.blinkEyesGroup.visible=!1,this.headPivot.add(this.openEyesGroup,this.blinkEyesGroup);let S=new Co([new U(.001,-.006),new U(.014,-.0055),new U(.024,-.002),new U(.029,.002),new U(.028,.0065),new U(.0225,.0072),new U(.015,.0045),new U(.001,.003)],36);S.rotateX(Math.PI/2);let C=t=>{let n=new G;n.position.set(t*.0365,.0295,-.006),n.rotation.y=t*.26,n.rotation.z=-t*.3;let i=new K(S,e);i.scale.set(.96,1,1),X(i,.0018,`#221714`),n.add(i);let a=new K(new q(.0205,28,18),r);return a.scale.set(.96,1,.18),a.position.set(0,-.001,.0048),n.add(a),n};this.earLeft=C(-1),this.earRight=C(1),this.headPivot.add(this.earLeft,this.earRight),this.helmetGroup.position.set(0,.039,.006),this.helmetGroup.rotation.z=-.08,this.helmetGroup.rotation.x=-.06;let w=new K(new Co([new U(.001,.0058),new U(.013,.0056),new U(.0185,.0042),new U(.021,.001),new U(.0216,-.0042),new U(.0185,-.0042),new U(.001,-.0032)],36),o);X(w,.0014,`#221714`),this.helmetGroup.add(w);let T=new Pa;for(let e=0;e<10;e++){let t=e/10*Math.PI*2-Math.PI/2,n=e%2==0?.0076:.0036;e===0?T.moveTo(Math.cos(t)*n,Math.sin(t)*n):T.lineTo(Math.cos(t)*n,Math.sin(t)*n)}T.closePath();let E=new yo(T,{depth:.0014,bevelEnabled:!0,bevelThickness:4e-4,bevelSize:4e-4,bevelSegments:2});E.rotateX(-Math.PI/2);let D=new K(E,c);D.position.set(0,.0052,.001),this.helmetGroup.add(D),[{x:.0095,z:-.006,r:.002},{x:.011,z:.0035,r:.0015},{x:-.0095,z:-.0055,r:.0017}].forEach(e=>{let t=new K(new q(e.r,12,10),d);t.scale.set(1,.4,1),t.position.set(e.x,.0054,e.z),this.helmetGroup.add(t)});let O=new K(new q(.0052,16,12),d);O.scale.set(1.3,.22,.72),O.position.set(-.006,.0059,.0045),this.helmetGroup.add(O);for(let e=0;e<18;e++){let t=e/18*Math.PI*2,n=new K(new qi(.0021,.0052,6,10),s);n.position.set(Math.cos(t)*.021,-5e-4,Math.sin(t)*.021),this.helmetGroup.add(n)}this.headPivot.add(this.helmetGroup);let k=Y(`#e63946`),A=Y(`#fff3b0`),j=new K(new Do(.029,.0075,12,24),k);j.rotation.x=Math.PI/2,j.position.set(0,.009,.036),X(j,.0012,`#221714`),this.outfitScarfGroup.add(j);let M=new K(new qi(.0062,.022,8,12),k);M.position.set(.016,-.006,.056),M.rotation.set(.45,0,-.25),X(M,.001,`#221714`),this.outfitScarfGroup.add(M);let N=new K(new Yi(.0068,.0068,.005,10),A);N.position.set(.018,-.011,.06),N.rotation.set(.45,0,-.25),this.outfitScarfGroup.add(N),this.outfitScarfGroup.visible=!1,this.chestPivot.add(this.outfitScarfGroup);let P=Y(`#72efdd`),ee=new K(new Do(.022,.0055,10,22),c);ee.rotation.x=Math.PI/2,ee.position.set(0,.035,.005),X(ee,.0011,`#221714`),this.outfitNightcapGroup.add(ee);let F=new K(new Xi(.022,.044,18),P);F.position.set(-.008,.055,-.002),F.rotation.set(-.35,0,.42),X(F,.0012,`#221714`),this.outfitNightcapGroup.add(F);let te=new K(new q(.0075,14,12),c);te.position.set(-.02,.072,-.012),X(te,.001,`#221714`),this.outfitNightcapGroup.add(te),this.outfitNightcapGroup.visible=!1,this.headPivot.add(this.outfitNightcapGroup);let ne=new K(new q(.0385,24,18),P);ne.scale.set(1.01,.87,1.08),ne.position.set(0,0,.016),X(ne,.0013,`#221714`),this.outfitPajamaVestGroup.add(ne),this.outfitPajamaVestGroup.visible=!1,this.chestPivot.add(this.outfitPajamaVestGroup);let re=Y(`#1d1e2c`,{emissive:`#3a86ff`,emissiveIntensity:.16});[-1,1].forEach(e=>{let t=new K(new Ki(.018,.011,.0045),re);t.position.set(e*.0185,.0105,.041),t.rotation.y=e*.25,X(t,.001,`#111111`),this.outfitGlassesGroup.add(t);let n=new K(new Ki(.006,.0022,.001),d);n.position.set(e*.0165,.0125,.0438),n.rotation.z=.55,this.outfitGlassesGroup.add(n)});let ie=new K(new Ki(.012,.003,.0035),l);ie.position.set(0,.012,.043),this.outfitGlassesGroup.add(ie),this.outfitGlassesGroup.visible=!1,this.headPivot.add(this.outfitGlassesGroup);let ae=Y(`#b06c3b`),oe=new K(new q(.0388,24,18),ae);oe.scale.set(1.02,.87,1.06),oe.position.set(0,.001,.015),X(oe,.0014,`#221714`),this.outfitJacketGroup.add(oe),this.outfitJacketGroup.visible=!1,this.chestPivot.add(this.outfitJacketGroup);let se=Y(`#bc6c25`),I=new K(new q(.025,24,16),se);I.scale.set(1.12,.42,1.08),I.position.set(-.003,.041,.003),I.rotation.z=.14,X(I,.0013,`#221714`),this.outfitBeretGroup.add(I);let ce=new K(new Yi(.002,.0025,.009,8),l);ce.position.set(-.004,.052,.002),ce.rotation.z=.14,this.outfitBeretGroup.add(ce),this.outfitBeretGroup.visible=!1,this.headPivot.add(this.outfitBeretGroup);let le=Y(`#d90429`);[-1,1].forEach(e=>{let t=new K(new Xi(.0075,.014,10),le);t.rotation.z=Math.PI/2*e,t.position.set(e*.007,-.004,.056),X(t,9e-4,`#221714`),this.outfitBowTieGroup.add(t)});let ue=new K(new q(.0042,10,8),le);ue.position.set(0,-.004,.057),this.outfitBowTieGroup.add(ue),this.outfitBowTieGroup.visible=!1,this.chestPivot.add(this.outfitBowTieGroup);let de=t=>{let n=new G;n.position.set(t*.034,-.006,.026);let i=new K(new qi(.0094,.017,10,18),e);i.position.y=-.011,X(i,.0015,`#221714`),n.add(i);let a=new G;a.position.set(0,-.021,0);let o=new K(new q(.0098,22,16),r);return o.scale.set(.98,.62,1.38),o.position.set(0,-.005,.0075),X(o,.0014,`#221714`),a.add(o),[-.0042,0,.0042].forEach((e,t)=>{let n=new K(new q(.0036,12,10),r);n.position.set(e,-.006,.0175+(t===1?.002:0)),a.add(n)}),n.add(a),this.chestPivot.add(n),{pivot:n,lower:a}};this.frontLeft=de(-1),this.frontRight=de(1);let fe=t=>{let n=new G;n.position.set(t*.036,-.009,-.006);let i=new K(new q(.0145,24,18),e);i.scale.set(.82,1,1.06),i.position.set(0,-.01,.002),n.add(i);let a=new G;a.position.set(0,-.021,.003);let o=new K(new q(.0118,22,16),r);return o.scale.set(.86,.48,1.66),o.position.set(0,-.005,.011),X(o,.0015,`#221714`),a.add(o),[-.0048,0,.0048].forEach((e,t)=>{let n=new K(new q(.0038,12,10),r);n.position.set(e,-.006,.026+(t===1?.002:0)),a.add(n)}),n.add(a),this.hipPivot.add(n),{pivot:n,lower:a}};this.backLeft=fe(-1),this.backRight=fe(1);let pe=this.hipPivot,me=[.032,.032,.03,.028,.024];me.forEach((e,t)=>{let n=new G;t===0?n.position.set(0,-.004,-.043):n.position.set(0,0,-me[t-1]*.9);let i=new K(new qi(.0066-t*.001,e*.72,10,16),r);i.rotation.x=Math.PI/2,i.position.z=-e*.45,X(i,.0013,`#221714`),n.add(i),pe.add(n),pe=n,this.tailBones.push(n)}),this.carryAnchor.position.set(0,-.012,.068),this.headPivot.add(this.carryAnchor);let he=(e,t)=>{let n=document.createElement(`canvas`);n.width=96,n.height=96;let r=n.getContext(`2d`);r.font=`900 62px "PingFang SC", "Comic Sans MS", sans-serif`,r.textAlign=`center`,r.textBaseline=`middle`,r.lineWidth=10,r.strokeStyle=`#1a1423`,r.strokeText(e,48,52),r.fillStyle=t,r.fillText(e,48,52);let i=new ei(new Br({map:new Hi(n),transparent:!0,opacity:0,depthWrite:!1}));return i.visible=!1,this.root.add(i),i};this.emoteSpritePool={CUTE_BEG:[he(`♥`,`#ff5d8f`),he(`♥`,`#ff85a1`),he(`✦`,`#ffd166`)],WILD_FLEX:[he(`⚡`,`#ffd166`),he(`🔥`,`#ff595e`),he(`⚡`,`#ff9f1c`)],WARM_WAVE:[he(`✦`,`#ffd166`),he(`✨`,`#72efdd`),he(`♥`,`#ff9f1c`)],DIZZY:[he(`★`,`#ffd166`),he(`★`,`#ff595e`),he(`★`,`#fff3b0`)]};let ge=Y(`#f4a261`),_e=Y(`#5c3a21`),ve=Y(`#ffd166`),ye=new K(new Yi(.026,.026,.016,20),ge);ye.rotation.x=Math.PI/2,ye.position.set(.018,-.004,0),X(ye,.0012,`#1a1423`),this.heldGuitarGroup.add(ye);let be=new K(new Yi(.02,.02,.016,18),ge);be.rotation.x=Math.PI/2,be.position.set(-.006,.003,0),X(be,.0012,`#1a1423`),this.heldGuitarGroup.add(be);let xe=new K(new Ji(.0085,16),l);xe.position.set(.008,0,.0086),this.heldGuitarGroup.add(xe);let Se=new K(new Ki(.005,.02,.003),_e);Se.position.set(.026,-.004,.009),this.heldGuitarGroup.add(Se);let Ce=new K(new Ki(.056,.009,.005),_e);Ce.position.set(-.044,.012,.005),Ce.rotation.z=-.22,X(Ce,9e-4,`#1a1423`),this.heldGuitarGroup.add(Ce);let we=new K(new Ki(.018,.014,.005),ve);we.position.set(-.076,.019,.005),we.rotation.z=-.22,X(we,9e-4,`#1a1423`),this.heldGuitarGroup.add(we);for(let e=0;e<4;e++){let t=new K(new Ki(.095,8e-4,8e-4),d);t.position.set(-.02,.006+(e-1.5)*.0022,.0096),t.rotation.z=-.22,this.heldGuitarGroup.add(t)}this.heldGuitarGroup.position.set(.002,-.012,.058),this.heldGuitarGroup.rotation.set(.32,.06,-.14),this.heldGuitarGroup.visible=!1,this.chestPivot.add(this.heldGuitarGroup),this.guitarNoteSprites.push(he(`♪`,`#ffd166`),he(`♫`,`#ff758f`),he(`♪`,`#72efdd`))}setCarriedVisual(e){let t=e?.id??null;if(t===this.carriedLootId||(this.carriedLootId=t,this.carryVisualMesh&&=(this.carryAnchor.remove(this.carryVisualMesh),null),!e))return;let n=new G,r=Y(`#d49a1a`);switch(e.visualType){case`cheese`:{let t=new Pa;t.moveTo(-.016,-.012),t.lineTo(.016,-.012),t.lineTo(0,.017),t.closePath();let i=new yo(t,{depth:.013,bevelEnabled:!0,bevelThickness:.0028,bevelSize:.0025,bevelSegments:3});i.center(),i.rotateX(Math.PI/2);let a=new K(i,Y(e.color));X(a,.0016,`#1a1423`),n.add(a);let o=new K(new q(.0036,10,8),r);o.position.set(.004,.006,.002);let s=new K(new q(.0026,10,8),r);s.position.set(-.005,.004,-.003),n.add(o,s);break}case`chips`:{let t=new K(new q(.018,18,14),Y(e.color));t.scale.set(1.28,.52,.92),X(t,.0016,`#1a1423`),n.add(t);break}case`bacon`:{let e=new pa([new W(-.022,0,.002),new W(-.007,.004,-.002),new W(.008,-.003,.002),new W(.022,.002,-.001)]),t=new K(new Oo(e,14,.006,10,!1),Y(`#e63946`));t.scale.set(1,.55,1.35),X(t,.0015,`#1a1423`);let r=new K(new Oo(e,14,.003,8,!1),Y(`#ffd6a5`));r.position.y=.002,n.add(t,r);break}case`ham`:{let t=new K(new qi(.011,.018,10,16),Y(e.color));t.rotation.z=Math.PI/2,X(t,.0016,`#1a1423`),n.add(t);break}case`cake`:{let e=new K(new Yi(.016,.017,.014,16),Y(`#fff1e6`));X(e,.0015,`#1a1423`);let t=new K(new Yi(.0165,.0165,.0055,16),Y(`#ff758f`));t.position.y=.008;let r=new K(new q(.005,12,10),Y(`#e63946`));r.position.y=.0135,n.add(e,t,r);break}case`key`:{let e=new K(new Yi(.011,.011,.005,16),Y(`#38b6ff`));e.rotation.x=Math.PI/2,X(e,.0014,`#1a1423`);let t=new K(new qi(.0032,.02,6,10),Y(`#ffd166`));t.rotation.z=Math.PI/2,t.position.x=.016,X(t,.0012,`#1a1423`),n.add(e,t);break}case`note`:{let e=new K(new Qi(.016,1),Y(`#f1faee`));e.scale.set(1.1,.78,.95),X(e,.0015,`#1a1423`),n.add(e);break}case`cap`:{let e=new K(new Yi(.016,.017,.008,20),Y(`#ef233c`));X(e,.0015,`#1a1423`),n.add(e);break}case`button`:{let t=new K(new Yi(.016,.016,.006,20),Y(e.color));X(t,.0015,`#1a1423`);let r=new K(new Do(.013,.0022,8,20),Y(`#e0aaff`));r.rotation.x=Math.PI/2,r.position.y=.003,n.add(t,r);break}case`foam`:{let t=new K(new Do(.013,.0062,12,20),Y(e.color));t.rotation.x=Math.PI/2,X(t,.0015,`#1a1423`),n.add(t);break}case`stick`:{let t=new K(new qi(.0042,.048,8,12),Y(e.color));t.rotation.z=Math.PI/2,X(t,.0013,`#1a1423`),n.add(t);break}}this.carryVisualMesh=n,this.carryAnchor.add(n)}setOutfit(e){this.currentOutfit=e,this.applyOutfitVisibility(!1)}getOutfit(){return this.currentOutfit}applyOutfitVisibility(e){let t=this.currentOutfit;this.helmetGroup.visible=!e&&(t===`DEFAULT`||t===`SCARF`),this.outfitScarfGroup.visible=t===`SCARF`,this.outfitNightcapGroup.visible=t===`PAJAMAS`,this.outfitPajamaVestGroup.visible=t===`PAJAMAS`,this.outfitGlassesGroup.visible=!e&&t===`COOL`,this.outfitJacketGroup.visible=!e&&t===`COOL`,this.outfitBeretGroup.visible=!e&&t===`BERET`,this.outfitBowTieGroup.visible=!e&&t===`BERET`}setHoldingGuitar(e){this.holdingGuitar=e,this.heldGuitarGroup.visible=e,this.carryAnchor.visible=!e,e||(this.guitarStrumAnim=0,this.guitarNoteSprites.forEach(e=>{e.visible=!1}))}triggerGuitarStrum(){this.guitarStrumAnim=.72,this.squashY=.93,this.squashVel=1.8}triggerEmote(e,t=2.8){this.activeEmote=e,this.emoteDuration=Math.max(.8,t),this.emoteTimer=this.emoteDuration,this.squashY=e===`WILD_FLEX`?1.25:.88,this.squashVel=2.2}getActiveEmote(){return!this.activeEmote||this.emoteTimer<=0?null:{type:this.activeEmote,remaining:this.emoteTimer}}updateEmoteSprites(e,t){this.emoteTimer>0&&(this.emoteTimer=Math.max(0,this.emoteTimer-e),this.emoteTimer<=0&&(this.activeEmote=null)),Object.keys(this.emoteSpritePool).forEach(e=>{let n=this.emoteSpritePool[e],r=this.activeEmote===e&&this.emoteTimer>0;n.forEach((i,a)=>{if(!r)i.visible=!1;else if(i.visible=!0,e===`DIZZY`){let e=t*5.2+a/n.length*Math.PI*2;i.scale.setScalar(.044),i.position.set(Math.cos(e)*.065,.16+Math.sin(t*8+a)*.008,Math.sin(e)*.065),i.material.opacity=Math.min(1,this.emoteTimer*1.5)}else{let e=(t*.95+a*.33)%1;i.scale.setScalar(.045+e*.036),i.position.set(Math.sin(t*3.8+a*2.1)*.065,.14+e*.19,Math.cos(t*3.2+a*1.7)*.045);let n=e<.2?e/.2:e>.72?(1-e)/.28:1;i.material.opacity=Math.max(0,n*Math.min(1,this.emoteTimer*1.4))}})})}triggerFlickPose(){this.flickTimer=.25,this.squashY=.85,this.squashVel=2.6}animate(e,t,n,r,i,a,o,s=!1,c=!1,l=!1){if(l){this.activeEmote=null,this.emoteTimer=0,this.updateEmoteSprites(e,t),this.applyOutfitVisibility(!0),this.openEyesGroup.visible=!1,this.blinkEyesGroup.visible=!0;let n=Math.sin(t*2.1);this.squashPivot.scale.set(1+n*.018,1-n*.01,1+n*.018),this.hipPivot.position.set(0,.022,-.024),this.hipPivot.rotation.set(0,0,0),this.chestPivot.position.set(0,.004-n*.002,.036),this.chestPivot.rotation.set(.06+n*.018,0,0),this.headPivot.position.set(0,-.052,.05),this.headPivot.rotation.set(1.16+n*.025,Math.sin(t*.7)*.05,.04),this.earLeft.rotation.x=-.22,this.earRight.rotation.x=-.22;let r=Math.sin(t*5.5)>.9?Math.sin(t*22)*.035:0;this.whiskerLeftGroup.rotation.y=r,this.whiskerRightGroup.rotation.y=-r,this.frontLeft.pivot.rotation.set(-.65-n*.03,0,-.1),this.frontRight.pivot.rotation.set(-.65-n*.03,0,.1),this.frontLeft.lower.rotation.x=-.2,this.frontRight.lower.rotation.x=-.2,this.backLeft.pivot.rotation.set(.12,0,0),this.backRight.pivot.rotation.set(.12,0,0),this.tailBones.forEach((e,n)=>{e.rotation.y=.06+Math.sin(t*1.4-n*.5)*.025,e.rotation.x=.02});return}if(this.applyOutfitVisibility(!1),this.updateEmoteSprites(e,t),this.holdingGuitar){this.heldGuitarGroup.visible=!0,this.guitarStrumAnim>0&&(this.guitarStrumAnim=Math.max(0,this.guitarStrumAnim-e));let n=this.guitarStrumAnim/.72,r=n>0?Math.sin((1-n)*Math.PI*3.5)*n:0,i=Math.sin(t*3.4);this.openEyesGroup.visible=n<.35,this.blinkEyesGroup.visible=n>=.35,this.squashPivot.scale.set(1+r*.025,1-r*.02,1+r*.025),this.hipPivot.position.set(0,.043,-.004),this.hipPivot.rotation.set(-.16,i*.06,i*.05),this.chestPivot.position.set(0,.036,.008),this.chestPivot.rotation.set(-.52,i*.05,0),this.headPivot.position.set(0,.041,.022),this.headPivot.rotation.set(.64+Math.abs(r)*.08,i*.14,i*.12),this.earLeft.rotation.x=Math.sin(t*5)*.06,this.earRight.rotation.x=-Math.sin(t*5)*.06,this.heldGuitarGroup.position.set(.002,-.022+r*.003,.06),this.heldGuitarGroup.rotation.set(.28,.06,-.14+r*.08),this.frontLeft.pivot.position.set(-.037,-.004,.036),this.frontRight.pivot.position.set(.037,-.004,.036),this.frontLeft.pivot.rotation.set(-1.18,.25,-.18),this.frontLeft.lower.rotation.x=-.35,this.frontRight.pivot.rotation.set(-1.05+r*.55,-.28,.24),this.frontRight.lower.rotation.x=-.25+r*.35,this.backLeft.pivot.rotation.set(.16,0,0),this.backRight.pivot.rotation.set(.16,0,0),this.tailBones.forEach((e,n)=>{e.rotation.y=Math.sin(t*6-n*.5)*.22,e.rotation.x=.26}),this.guitarNoteSprites.forEach((e,r)=>{if(this.guitarStrumAnim<=.01){e.visible=!1;return}e.visible=!0;let i=Math.max(0,Math.min(1,1-n+r*.16));e.scale.setScalar(.042+i*.034),e.position.set(Math.sin(t*4.5+r*2.1)*.06,.14+i*.18,.04+Math.cos(t*3.8+r)*.04),e.material.opacity=Math.max(0,Math.sin(i*Math.PI)*.95)});return}if(this.activeEmote&&this.emoteTimer>0&&!c&&n<.35){let e=this.activeEmote;if(e===`CUTE_BEG`){this.openEyesGroup.visible=Math.sin(t*6.5)>-.25,this.blinkEyesGroup.visible=!this.openEyesGroup.visible;let e=Math.sin(t*6.8),n=Math.abs(Math.sin(t*6.8))*.008;this.squashPivot.scale.set(1+Math.sin(t*13.6)*.035,1-Math.sin(t*13.6)*.03,1+Math.sin(t*13.6)*.035),this.hipPivot.position.set(0,.044+n,-.004),this.hipPivot.rotation.set(-.22,e*.18,e*.14),this.chestPivot.position.set(0,.038,.008),this.chestPivot.rotation.set(-.62,e*.14,e*.1),this.headPivot.position.set(0,.041,.022),this.headPivot.rotation.set(.68,e*.18,e*.28),this.earLeft.rotation.x=Math.sin(t*12)*.14,this.earRight.rotation.x=-Math.sin(t*12)*.14,this.whiskerLeftGroup.rotation.y=Math.sin(t*18)*.12,this.whiskerRightGroup.rotation.y=-Math.sin(t*18)*.12,this.frontLeft.pivot.rotation.set(-1.35+e*.28,0,-.18),this.frontRight.pivot.rotation.set(-1.35-e*.28,0,.18),this.frontLeft.lower.rotation.x=-.55,this.frontRight.lower.rotation.x=-.55,this.backLeft.pivot.rotation.set(.18,0,0),this.backRight.pivot.rotation.set(.18,0,0),this.tailBones.forEach((e,n)=>{e.rotation.y=Math.sin(t*14-n*.55)*.34,e.rotation.x=.28});return}if(e===`WILD_FLEX`){this.openEyesGroup.visible=!0,this.blinkEyesGroup.visible=!1;let e=Math.sin(t*11),n=Math.abs(e)*.032;this.squashPivot.scale.set(1-Math.abs(e)*.05,1+Math.abs(e)*.08,1-Math.abs(e)*.05),this.hipPivot.position.set(0,.044+n,-.004),this.hipPivot.rotation.set(-.24,e*.12,0),this.chestPivot.position.set(0,.039,.008),this.chestPivot.rotation.set(-.66,e*.18,0),this.headPivot.position.set(0,.042,.022),this.headPivot.rotation.set(.55,-e*.12,0),this.earLeft.rotation.x=.12,this.earRight.rotation.x=.12,this.frontLeft.pivot.rotation.set(-1.65+e*.48,0,.16),this.frontRight.pivot.rotation.set(-1.65-e*.48,0,-.16),this.frontLeft.lower.rotation.x=-.35,this.frontRight.lower.rotation.x=-.35,this.tailBones.forEach((e,n)=>{e.rotation.y=Math.sin(t*16-n*.6)*.26,e.rotation.x=.34});return}if(e===`WARM_WAVE`){this.openEyesGroup.visible=!1,this.blinkEyesGroup.visible=!0;let e=Math.sin(t*10.5);this.squashPivot.scale.set(1,1,1),this.hipPivot.position.set(0,.043,-.004),this.hipPivot.rotation.set(-.14,0,e*.06),this.chestPivot.position.set(0,.037,.01),this.chestPivot.rotation.set(-.52,0,0),this.headPivot.position.set(0,.04,.022),this.headPivot.rotation.set(.7,e*.08,-.12),this.earLeft.rotation.x=.05,this.earRight.rotation.x=.05,this.frontLeft.pivot.rotation.set(-.25,0,-.08),this.frontRight.pivot.rotation.set(-2.05,0,-.25+e*.35),this.frontRight.lower.rotation.x=-.25,this.tailBones.forEach((e,n)=>{e.rotation.y=Math.sin(t*15-n*.5)*.36,e.rotation.x=.3});return}if(e===`DIZZY`){this.openEyesGroup.visible=!1,this.blinkEyesGroup.visible=!0;let e=Math.sin(t*9.5);this.squashPivot.scale.set(1.04,.94,1.04),this.hipPivot.position.set(0,.04,-.008),this.hipPivot.rotation.set(-.1,e*.2,e*.15),this.chestPivot.position.set(0,.032,.012),this.chestPivot.rotation.set(-.45,-e*.16,0),this.headPivot.position.set(0,.038,.022),this.headPivot.rotation.set(.65,e*.38,e*.24),this.earLeft.rotation.x=-.65,this.earRight.rotation.x=-.65,this.frontLeft.pivot.rotation.set(-1.15,0,-.16),this.frontRight.pivot.rotation.set(-1.15,0,.16),this.tailBones.forEach(t=>{t.rotation.y=e*.16,t.rotation.x=.12});return}}this.blinkTimer-=e,this.blinkTimer<=0&&(this.blinkDur=.13,this.blinkTimer=2.5+Math.random()*2.8),this.blinkDur>0?(this.blinkDur-=e,this.openEyesGroup.visible=!1,this.blinkEyesGroup.visible=!0):(this.openEyesGroup.visible=!0,this.blinkEyesGroup.visible=!1),this.flickTimer>0&&(this.flickTimer=Math.max(0,this.flickTimer-e)),this.wasGrounded&&!i&&a>.5?(this.squashY=c?1:1.24,this.squashVel=0):!this.wasGrounded&&i&&(this.squashY=.78,this.squashVel=0),this.wasGrounded=i;let u=(1-this.squashY)*145-this.squashVel*14;this.squashVel+=u*e;let d=c?1.01:1.32;this.squashY=H.clamp(this.squashY+this.squashVel*e,.72,d);let f=1/Math.sqrt(this.squashY);this.squashPivot.scale.set(f,this.squashY,f);let p=n>.05,m=s&&!c,h=m||!c&&!p&&!r&&i,g=c?Math.min(1,e*28):Math.min(1,e*8.5);this.uprightBlend+=(+!!h-this.uprightBlend)*g,c&&(this.uprightBlend=0);let _=(r||c)&&!m;this.sneakBlend+=(+!!_-this.sneakBlend)*Math.min(1,e*(c?26:11)),this.lowClearanceBlend+=(+!!c-this.lowClearanceBlend)*Math.min(1,e*28),c&&(this.lowClearanceBlend=Math.max(this.lowClearanceBlend,.92)),this.airBlend+=(+!i-this.airBlend)*Math.min(1,e*12),p&&(this.runPhase+=e*(r?10.5:16.5*Math.max(.7,n)));let v=this.uprightBlend,y=this.sneakBlend,b=this.lowClearanceBlend,x=1-v,S=this.flickTimer>0?1-this.flickTimer/.25:0,C=this.flickTimer>0?Math.sin(S*Math.PI):0,w=p&&i?Math.abs(Math.sin(this.runPhase))*(_?.0025:.012):0,T=H.lerp(.042,.036,Math.max(y,b)),E=H.lerp(T,.042,v)+w;this.hipPivot.position.set(0,E,H.lerp(-.022,-.004,v));let D=p&&i?Math.sin(this.runPhase)*(_?.03:.13):0;this.hipPivot.rotation.x=H.lerp(D*.45,-.18,v),this.hipPivot.rotation.z=H.clamp(-o*.16,-.24,.24);let O=H.lerp(.004,-.0025,Math.max(y,b));this.chestPivot.position.set(0,H.lerp(O,.038,v),H.lerp(.044+y*.006,.006,v)),this.chestPivot.rotation.x=H.lerp(-D*.65,-.58,v)+C*.12,this.chestPivot.rotation.y=C*.22;let k=H.lerp(.016,.0085,Math.max(y,b));this.headPivot.position.set(0,H.lerp(k,.04,v),H.lerp(.048+b*.004,.022,v));let A=!p&&!c?Math.sin(t*6.2)*.045:0,j=c?.12+(p?0:Math.sin(t*4.5)*.02):0;this.headPivot.rotation.x=H.lerp(.04+y*.06,.72,v)+A+j+C*.18,this.headPivot.rotation.y=p?H.clamp(o*.35,-.3,.3):Math.sin(t*1.8)*(c?.1:.14);let M=Math.sin(t*(p?22:9))*(p?.09:.045);this.whiskerLeftGroup.rotation.y=M,this.whiskerRightGroup.rotation.y=-M;let N=Math.max(y,b)*-.98,P=p?Math.sin(this.runPhase*2)*(_?.03:.08):Math.sin(t*3.4)*.025;this.earLeft.rotation.x=N+P,this.earRight.rotation.x=N-P;let ee=p?Math.sin(this.runPhase)*(_?.45:.78):0,F=p?Math.sin(this.runPhase+(_?Math.PI:.7))*(_?.45:.78):0,te=p?Math.sin(this.runPhase+Math.PI)*(_?.42:.82):0,ne=p?Math.sin(this.runPhase+Math.PI+(_?Math.PI:.55))*(_?.42:.82):0,re=this.carriedLootId!==null,ie=H.lerp(.032,.0375,v),ae=H.lerp(-.006,-.004,v),oe=H.lerp(.025,.036,v);this.frontLeft.pivot.position.set(-ie,ae,oe),this.frontRight.pivot.position.set(ie,ae,oe);let se=re?-.95:H.lerp(-.15,-.32,v);this.frontLeft.pivot.rotation.x=H.lerp(se+ee*x,-.45,this.airBlend),this.frontRight.pivot.rotation.x=H.lerp(se+F*x,-.45,this.airBlend)-C*1.15,this.frontRight.lower.rotation.x=H.lerp(0,.34,v)-C*.55,this.frontLeft.lower.rotation.x=H.lerp(0,.34,v),this.frontLeft.pivot.rotation.z=H.lerp(.06,.08,v),this.frontRight.pivot.rotation.z=H.lerp(-.06,-.08,v);let I=m&&!p?-.24:0,ce=H.lerp(.08,.18,v)+I;this.backLeft.pivot.rotation.x=H.lerp(ce+te*x,.55,this.airBlend),this.backRight.pivot.rotation.x=H.lerp(ce+ne*x,.55,this.airBlend);let le=p?10.5:2.8,ue=p?.18:.11,de=m&&!p?.26:0;this.tailBones.forEach((e,n)=>{e.rotation.y=Math.sin(t*le-n*.65)*ue+de*(n<3?1:.4)+C*.22;let r=n===0?.2+y*.06:n===1?.12:n===2?.1:.08,i=n===0?.28:n===1?.16:n===2?.14:.1;e.rotation.x=H.lerp(r,i,v)})}},$=new class{ctx=null;masterGain=null;muted=!1;ambientInitialized=!1;ambientOsc=null;ambientSubOsc=null;ambientFilter=null;ambientGain=null;bellCooldown=0;purrCooldown=0;heartbeatCooldown=0;ensureContext(){if(this.muted)return null;if(!this.ctx&&typeof window<`u`){let e=window.AudioContext||window.webkitAudioContext;e&&(this.ctx=new e)}return this.ctx?(this.ensureMasterGain(this.ctx),this.ctx.state===`suspended`&&this.ctx.resume().catch(()=>{}),this.ctx.state===`running`&&this.ensureAmbientNodes(),this.ctx):null}ensureMasterGain(e){return this.masterGain||(this.masterGain=e.createGain(),this.masterGain.gain.setValueAtTime(+!this.muted,e.currentTime),this.masterGain.connect(e.destination)),this.masterGain}ensureAmbientNodes(){if(this.ambientInitialized||!this.ctx||this.ctx.state!==`running`)return;let e=this.ctx,t=this.ensureMasterGain(e),n=e.createBiquadFilter();n.type=`lowpass`,n.frequency.setValueAtTime(260,e.currentTime),n.Q.setValueAtTime(.8,e.currentTime);let r=e.createGain();r.gain.setValueAtTime(1e-4,e.currentTime);let i=e.createOscillator();i.type=`sine`,i.frequency.setValueAtTime(76,e.currentTime);let a=e.createOscillator();a.type=`triangle`,a.frequency.setValueAtTime(114,e.currentTime);let o=e.createGain();o.gain.setValueAtTime(.28,e.currentTime),i.connect(n),a.connect(o),o.connect(n),n.connect(r),r.connect(t),i.start(e.currentTime),a.start(e.currentTime),this.ambientOsc=i,this.ambientSubOsc=a,this.ambientFilter=n,this.ambientGain=r,this.ambientInitialized=!0}getOutputNode(e){return this.ensureMasterGain(e)}unlock(){this.ensureContext()}setMuted(e){if(this.muted=e,!this.ctx)return;let t=this.ctx.currentTime,n=this.ensureMasterGain(this.ctx);try{n.gain.cancelScheduledValues(t),n.gain.setValueAtTime(+!e,t),this.ambientGain&&(this.ambientGain.gain.cancelScheduledValues(t),this.ambientGain.gain.setTargetAtTime(e?1e-4:.018,t,.03)),e&&this.ctx.state===`running`?this.ctx.suspend().catch(()=>{}):!e&&this.ctx.state===`suspended`&&this.ctx.resume().catch(()=>{})}catch{}}isMuted(){return this.muted}updateAtmosphere(e,t,n,r,i,a){if(!this.ctx||this.ctx.state!==`running`||this.muted)return;this.ensureAmbientNodes();let o=this.ctx.currentTime;if(this.ambientOsc&&this.ambientSubOsc&&this.ambientFilter&&this.ambientGain){let e=t?110:74,n=t?164.81:108,r=t?420:i===`CHASE`?340:210,a=t?.024:.016;this.ambientOsc.frequency.setTargetAtTime(e,o,.25),this.ambientSubOsc.frequency.setTargetAtTime(n,o,.25),this.ambientFilter.frequency.setTargetAtTime(r,o,.25),this.ambientGain.gain.setTargetAtTime(a,o,.25)}if(this.bellCooldown=Math.max(0,this.bellCooldown-e),this.purrCooldown=Math.max(0,this.purrCooldown-e),this.heartbeatCooldown=Math.max(0,this.heartbeatCooldown-e),!t&&r>.25&&n<6&&this.bellCooldown<=0){let e=Math.max(.08,Math.min(1,1-n/6));this.playCatBellJingle(e,i===`CHASE`),this.bellCooldown=i===`CHASE`?.35:.56}if(!t&&(i===`SLEEPING`||i===`PLAY`)&&n<2.2&&this.purrCooldown<=0){let e=Math.max(.15,Math.min(1,1-n/2.2));this.playCatPurr(e),this.purrCooldown=.88}if(!t&&(i===`CHASE`||a>=55&&n<2.8)&&this.heartbeatCooldown<=0){let e=i===`CHASE`?1:Math.min(.85,(a-40)/60);this.playHeartbeat(e),this.heartbeatCooldown=i===`CHASE`?.46:.68}}playCatBellJingle(e,t){let n=this.ctx;if(!n||n.state!==`running`||this.muted)return;let r=n.currentTime,i=this.getOutputNode(n);(t?[1980,2640]:[1680,2240]).forEach((t,a)=>{let o=n.createOscillator(),s=n.createGain();o.type=`sine`;let c=r+a*.035;o.frequency.setValueAtTime(t+Math.random()*55,c),s.gain.setValueAtTime(1e-4,c),s.gain.linearRampToValueAtTime(.055*e,c+.008),s.gain.exponentialRampToValueAtTime(1e-4,c+.16),o.connect(s),s.connect(i),o.start(c),o.stop(c+.18)})}playCatPurr(e){let t=this.ctx;if(!t||t.state!==`running`||this.muted)return;let n=t.currentTime,r=this.getOutputNode(t),i=t.createOscillator(),a=t.createOscillator(),o=t.createGain(),s=t.createGain();i.type=`triangle`,i.frequency.setValueAtTime(62,n),a.type=`sine`,a.frequency.setValueAtTime(24,n),o.gain.setValueAtTime(14,n),a.connect(o),o.connect(i.frequency),s.gain.setValueAtTime(1e-4,n),s.gain.linearRampToValueAtTime(.045*e,n+.12),s.gain.exponentialRampToValueAtTime(1e-4,n+.56),i.connect(s),s.connect(r),i.start(n),a.start(n),i.stop(n+.58),a.stop(n+.58)}playHeartbeat(e){let t=this.ctx;if(!t||t.state!==`running`||this.muted)return;let n=t.currentTime,r=this.getOutputNode(t);[0,.14].forEach((i,a)=>{let o=t.createOscillator(),s=t.createGain(),c=n+i;o.type=`sine`,o.frequency.setValueAtTime(a===0?78:66,c),o.frequency.exponentialRampToValueAtTime(38,c+.11),s.gain.setValueAtTime(1e-4,c),s.gain.linearRampToValueAtTime((a===0?.14:.1)*e,c+.018),s.gain.exponentialRampToValueAtTime(1e-4,c+.13),o.connect(s),s.connect(r),o.start(c),o.stop(c+.15)})}playJump(){let e=this.ensureContext();if(!e)return;let t=e.currentTime,n=this.getOutputNode(e),r=e.createOscillator(),i=e.createOscillator(),a=e.createGain(),o=e.createGain();r.type=`triangle`,r.frequency.setValueAtTime(190,t),r.frequency.exponentialRampToValueAtTime(580,t+.14),r.frequency.exponentialRampToValueAtTime(340,t+.28),i.frequency.setValueAtTime(28,t),a.gain.setValueAtTime(35,t),i.connect(a),a.connect(r.frequency),o.gain.setValueAtTime(.001,t),o.gain.linearRampToValueAtTime(.22,t+.02),o.gain.exponentialRampToValueAtTime(.001,t+.3),r.connect(o),o.connect(n),r.start(t),i.start(t),r.stop(t+.32),i.stop(t+.32)}playLand(){let e=this.ensureContext();if(!e)return;let t=e.currentTime,n=this.getOutputNode(e),r=e.createOscillator(),i=e.createGain();r.type=`sine`,r.frequency.setValueAtTime(155,t),r.frequency.exponentialRampToValueAtTime(68,t+.065),i.gain.setValueAtTime(.08,t),i.gain.exponentialRampToValueAtTime(.001,t+.075),r.connect(i),i.connect(n),r.start(t),r.stop(t+.08)}playCrawl(){let e=this.ensureContext();if(!e)return;let t=e.currentTime,n=this.getOutputNode(e),r=Math.floor(e.sampleRate*.09),i=e.createBuffer(1,r,e.sampleRate),a=i.getChannelData(0);for(let e=0;e<r;e++)a[e]=(Math.random()*2-1)*Math.sin(e/r*Math.PI);let o=e.createBufferSource();o.buffer=i;let s=e.createBiquadFilter();s.type=`bandpass`,s.frequency.setValueAtTime(650+Math.random()*240,t),s.Q.setValueAtTime(1.8,t);let c=e.createGain();c.gain.setValueAtTime(.06,t),c.gain.exponentialRampToValueAtTime(.001,t+.09),o.connect(s),s.connect(c),c.connect(n),o.start(t),o.stop(t+.095)}playDecoyThrow(){let e=this.ensureContext();if(!e)return;let t=e.currentTime,n=this.getOutputNode(e),r=e.createOscillator(),i=e.createGain();r.type=`sine`,r.frequency.setValueAtTime(360,t),r.frequency.exponentialRampToValueAtTime(890,t+.09),i.gain.setValueAtTime(.001,t),i.gain.linearRampToValueAtTime(.14,t+.015),i.gain.exponentialRampToValueAtTime(.001,t+.11),r.connect(i),i.connect(n),r.start(t),r.stop(t+.12)}playDecoyBounce(e,t=2){let n=this.ensureContext();if(!n)return;let r=n.currentTime,i=this.getOutputNode(n),a=Math.max(.35,Math.min(1,t/3.2));if(e===`MARBLE`)[1480,2120].forEach((e,t)=>{let o=n.createOscillator(),s=n.createGain(),c=r+t*.012;o.type=`triangle`,o.frequency.setValueAtTime(e+Math.random()*120,c),o.frequency.exponentialRampToValueAtTime(e*.72,c+.065),s.gain.setValueAtTime(.14*a,c),s.gain.exponentialRampToValueAtTime(.001,c+.075),o.connect(s),s.connect(i),o.start(c),o.stop(c+.08)});else if(e===`CRUMB`){let e=n.createOscillator(),t=n.createGain();e.type=`sine`,e.frequency.setValueAtTime(220,r),e.frequency.exponentialRampToValueAtTime(110,r+.05),t.gain.setValueAtTime(.06*a,r),t.gain.exponentialRampToValueAtTime(.001,r+.06),e.connect(t),t.connect(i),e.start(r),e.stop(r+.065)}else[1320,1980,2760].forEach((e,t)=>{let o=n.createOscillator(),s=n.createGain(),c=r+t*.018;o.type=`sine`,o.frequency.setValueAtTime(e,c),s.gain.setValueAtTime(.12*a,c),s.gain.exponentialRampToValueAtTime(.001,c+.24),o.connect(s),s.connect(i),o.start(c),o.stop(c+.26)})}playCatCurious(){let e=this.ensureContext();if(!e)return;let t=e.currentTime,n=this.getOutputNode(e),r=e.createOscillator(),i=e.createGain();r.type=`triangle`,r.frequency.setValueAtTime(380,t),r.frequency.exponentialRampToValueAtTime(720,t+.14),r.frequency.exponentialRampToValueAtTime(620,t+.22),i.gain.setValueAtTime(.001,t),i.gain.linearRampToValueAtTime(.14,t+.03),i.gain.exponentialRampToValueAtTime(.001,t+.24),r.connect(i),i.connect(n),r.start(t),r.stop(t+.25)}playCoverRelief(){let e=this.ensureContext();if(!e)return;let t=e.currentTime,n=this.getOutputNode(e);[392,493.88].forEach((r,i)=>{let a=e.createOscillator(),o=e.createGain(),s=t+i*.06;a.type=`sine`,a.frequency.setValueAtTime(r,s),o.gain.setValueAtTime(.001,s),o.gain.linearRampToValueAtTime(.09,s+.03),o.gain.exponentialRampToValueAtTime(.001,s+.28),a.connect(o),o.connect(n),a.start(s),a.stop(s+.3)})}playTrapDisarm(){this.playSnap();let e=this.ensureContext();if(!e)return;let t=e.currentTime,n=this.getOutputNode(e);[660,990].forEach((r,i)=>{let a=e.createOscillator(),o=e.createGain(),s=t+.08+i*.055;a.type=`triangle`,a.frequency.setValueAtTime(r,s),o.gain.setValueAtTime(.001,s),o.gain.linearRampToValueAtTime(.14,s+.015),o.gain.exponentialRampToValueAtTime(.001,s+.16),a.connect(o),o.connect(n),a.start(s),a.stop(s+.18)})}playPickup(){let e=this.ensureContext();if(!e)return;let t=e.currentTime,n=this.getOutputNode(e);[520,740,980].forEach((r,i)=>{let a=e.createOscillator(),o=e.createGain();a.type=`sine`;let s=t+i*.055;a.frequency.setValueAtTime(r,s),a.frequency.exponentialRampToValueAtTime(r*1.18,s+.06),o.gain.setValueAtTime(.001,s),o.gain.linearRampToValueAtTime(.16,s+.015),o.gain.exponentialRampToValueAtTime(.001,s+.09),a.connect(o),o.connect(n),a.start(s),a.stop(s+.1)})}playBank(){let e=this.ensureContext();if(!e)return;let t=e.currentTime,n=this.getOutputNode(e);[523.25,659.25,783.99,1046.5].forEach((r,i)=>{let a=e.createOscillator(),o=e.createGain();a.type=`triangle`;let s=t+i*.065;a.frequency.setValueAtTime(r,s),o.gain.setValueAtTime(.001,s),o.gain.linearRampToValueAtTime(.18,s+.015),o.gain.exponentialRampToValueAtTime(.001,s+.22),a.connect(o),o.connect(n),a.start(s),a.stop(s+.24)})}playRadar(){let e=this.ensureContext();if(!e)return;let t=e.currentTime,n=this.getOutputNode(e),r=e.createOscillator(),i=e.createGain();r.type=`sine`,r.frequency.setValueAtTime(280,t),r.frequency.exponentialRampToValueAtTime(860,t+.36),r.frequency.exponentialRampToValueAtTime(420,t+.55),i.gain.setValueAtTime(.001,t),i.gain.linearRampToValueAtTime(.18,t+.06),i.gain.exponentialRampToValueAtTime(.001,t+.58),r.connect(i),i.connect(n),r.start(t),r.stop(t+.6)}playCatAlert(){let e=this.ensureContext();if(!e)return;let t=e.currentTime,n=this.getOutputNode(e),r=e.createOscillator(),i=e.createGain();r.type=`sawtooth`,r.frequency.setValueAtTime(340,t),r.frequency.exponentialRampToValueAtTime(920,t+.12),r.frequency.exponentialRampToValueAtTime(480,t+.34);let a=e.createBiquadFilter();a.type=`bandpass`,a.frequency.setValueAtTime(1100,t),a.Q.setValueAtTime(3.2,t),i.gain.setValueAtTime(.001,t),i.gain.linearRampToValueAtTime(.24,t+.03),i.gain.exponentialRampToValueAtTime(.001,t+.38),r.connect(a),a.connect(i),i.connect(n),r.start(t),r.stop(t+.4);let o=e.createOscillator(),s=e.createGain();o.type=`sine`,o.frequency.setValueAtTime(1760,t+.08),s.gain.setValueAtTime(.001,t+.08),s.gain.linearRampToValueAtTime(.1,t+.1),s.gain.exponentialRampToValueAtTime(.001,t+.32),o.connect(s),s.connect(n),o.start(t+.08),o.stop(t+.35)}playPageFlip(){let e=this.ensureContext();if(!e)return;let t=e.currentTime,n=this.getOutputNode(e),r=Math.floor(e.sampleRate*.22),i=e.createBuffer(1,r,e.sampleRate),a=i.getChannelData(0);for(let e=0;e<r;e++)a[e]=(Math.random()*2-1)*Math.sin(e/r*Math.PI);let o=e.createBufferSource();o.buffer=i;let s=e.createBiquadFilter();s.type=`bandpass`,s.frequency.setValueAtTime(900,t),s.frequency.exponentialRampToValueAtTime(2800,t+.16),s.Q.setValueAtTime(1.5,t);let c=e.createGain();c.gain.setValueAtTime(.22,t),c.gain.exponentialRampToValueAtTime(.001,t+.22),o.connect(s),s.connect(c),c.connect(n),o.start(t),o.stop(t+.23)}playSnap(){let e=this.ensureContext();if(!e)return;let t=e.currentTime,n=this.getOutputNode(e),r=e.createOscillator(),i=e.createGain();r.type=`square`,r.frequency.setValueAtTime(220,t),r.frequency.exponentialRampToValueAtTime(55,t+.1),i.gain.setValueAtTime(.28,t),i.gain.exponentialRampToValueAtTime(.001,t+.12),r.connect(i),i.connect(n),r.start(t),r.stop(t+.13)}playGlue(){let e=this.ensureContext();if(!e)return;let t=e.currentTime,n=this.getOutputNode(e),r=e.createOscillator(),i=e.createGain();r.type=`sawtooth`,r.frequency.setValueAtTime(140,t),r.frequency.linearRampToValueAtTime(95,t+.16),i.gain.setValueAtTime(.14,t),i.gain.exponentialRampToValueAtTime(.001,t+.18),r.connect(i),i.connect(n),r.start(t),r.stop(t+.2)}playFootstep(e){let t=this.ensureContext();if(!t||e)return;let n=t.currentTime,r=this.getOutputNode(t),i=t.createOscillator(),a=t.createGain();i.type=`triangle`,i.frequency.setValueAtTime(210+Math.random()*60,n),i.frequency.exponentialRampToValueAtTime(90,n+.04),a.gain.setValueAtTime(.055,n),a.gain.exponentialRampToValueAtTime(.001,n+.045),i.connect(a),a.connect(r),i.start(n),i.stop(n+.05)}playUpgrade(){let e=this.ensureContext();if(!e)return;let t=e.currentTime,n=this.getOutputNode(e);[440,554.37,659.25,880].forEach((r,i)=>{let a=e.createOscillator(),o=e.createGain();a.type=`triangle`;let s=t+i*.07;a.frequency.setValueAtTime(r,s),o.gain.setValueAtTime(.001,s),o.gain.linearRampToValueAtTime(.16,s+.02),o.gain.exponentialRampToValueAtTime(.001,s+.35),a.connect(o),o.connect(n),a.start(s),a.stop(s+.36)})}playEnding(){let e=this.ensureContext();if(!e)return;let t=e.currentTime,n=this.getOutputNode(e);[523.25,659.25,783.99,1046.5,1318.5].forEach((r,i)=>{let a=e.createOscillator(),o=e.createGain();a.type=`triangle`;let s=t+i*.09;a.frequency.setValueAtTime(r,s),o.gain.setValueAtTime(.001,s),o.gain.linearRampToValueAtTime(.17,s+.025),o.gain.exponentialRampToValueAtTime(.001,s+.55),a.connect(o),o.connect(n),a.start(s),a.stop(s+.58)})}playClick(){let e=this.ensureContext();if(!e)return;let t=e.currentTime,n=this.getOutputNode(e),r=e.createOscillator(),i=e.createGain();r.type=`sine`,r.frequency.setValueAtTime(640,t),r.frequency.exponentialRampToValueAtTime(420,t+.05),i.gain.setValueAtTime(.12,t),i.gain.exponentialRampToValueAtTime(.001,t+.055),r.connect(i),i.connect(n),r.start(t),r.stop(t+.06)}playCook(){let e=this.ensureContext();if(!e)return;let t=e.currentTime,n=this.getOutputNode(e),r=Math.floor(e.sampleRate*.45),i=e.createBuffer(1,r,e.sampleRate),a=i.getChannelData(0);for(let e=0;e<r;e++)a[e]=(Math.random()*2-1)*Math.sin(e/r*Math.PI);let o=e.createBufferSource();o.buffer=i;let s=e.createBiquadFilter();s.type=`highpass`,s.frequency.setValueAtTime(2200,t);let c=e.createGain();c.gain.setValueAtTime(.09,t),c.gain.exponentialRampToValueAtTime(.001,t+.44),o.connect(s),s.connect(c),c.connect(n),o.start(t),o.stop(t+.45),[587.33,880].forEach((r,i)=>{let a=e.createOscillator(),o=e.createGain();a.type=`triangle`;let s=t+.34+i*.09;a.frequency.setValueAtTime(r,s),o.gain.setValueAtTime(.001,s),o.gain.linearRampToValueAtTime(.18,s+.02),o.gain.exponentialRampToValueAtTime(.001,s+.25),a.connect(o),o.connect(n),a.start(s),a.stop(s+.27)})}playTvSwitch(){let e=this.ensureContext();if(!e)return;let t=e.currentTime,n=this.getOutputNode(e),r=e.createOscillator(),i=e.createGain();r.type=`square`,r.frequency.setValueAtTime(920,t),r.frequency.exponentialRampToValueAtTime(260,t+.04),i.gain.setValueAtTime(.14,t),i.gain.exponentialRampToValueAtTime(.001,t+.045),r.connect(i),i.connect(n),r.start(t),r.stop(t+.05),[523.25,659.25].forEach((r,i)=>{let a=e.createOscillator(),o=e.createGain();a.type=`sine`;let s=t+.05+i*.06;a.frequency.setValueAtTime(r,s),o.gain.setValueAtTime(.001,s),o.gain.linearRampToValueAtTime(.11,s+.015),o.gain.exponentialRampToValueAtTime(.001,s+.14),a.connect(o),o.connect(n),a.start(s),a.stop(s+.15)})}playTvPower(e){let t=this.ensureContext();if(!t)return;let n=t.currentTime,r=this.getOutputNode(t),i=t.createOscillator(),a=t.createGain();i.type=`square`,i.frequency.setValueAtTime(e?760:520,n),i.frequency.exponentialRampToValueAtTime(180,n+.038),a.gain.setValueAtTime(.16,n),a.gain.exponentialRampToValueAtTime(.001,n+.045),i.connect(a),a.connect(r),i.start(n),i.stop(n+.05);let o=t.createOscillator(),s=t.createGain();o.type=`sine`,e?(o.frequency.setValueAtTime(220,n+.03),o.frequency.exponentialRampToValueAtTime(1650,n+.24)):(o.frequency.setValueAtTime(1400,n+.02),o.frequency.exponentialRampToValueAtTime(140,n+.22)),s.gain.setValueAtTime(.001,n+.02),s.gain.linearRampToValueAtTime(.08,n+.06),s.gain.exponentialRampToValueAtTime(.001,n+.26),o.connect(s),s.connect(r),o.start(n+.02),o.stop(n+.28)}playPotLidClink(){let e=this.ensureContext();if(!e)return;let t=e.currentTime,n=this.getOutputNode(e);[680,920].forEach((r,i)=>{let a=e.createOscillator(),o=e.createGain();a.type=`triangle`;let s=t+i*.08;a.frequency.setValueAtTime(r,s),a.frequency.exponentialRampToValueAtTime(r*.72,s+.09),o.gain.setValueAtTime(.001,s),o.gain.linearRampToValueAtTime(.11,s+.01),o.gain.exponentialRampToValueAtTime(.001,s+.11),a.connect(o),o.connect(n),a.start(s),a.stop(s+.12)})}playSleepLullaby(){let e=this.ensureContext();if(!e)return;let t=e.currentTime,n=this.getOutputNode(e);[523.25,493.88,392,523.25].forEach((r,i)=>{let a=e.createOscillator(),o=e.createGain();a.type=`sine`;let s=t+i*.14;a.frequency.setValueAtTime(r,s),o.gain.setValueAtTime(.001,s),o.gain.linearRampToValueAtTime(.14,s+.03),o.gain.exponentialRampToValueAtTime(.001,s+.34),a.connect(o),o.connect(n),a.start(s),a.stop(s+.36)})}playGuitarChord(e){let t=[{name:`C 大三和弦`,freqs:[130.81,164.81,196,261.63,329.63,392]},{name:`G 大三和弦`,freqs:[196,246.94,293.66,392,493.88,587.33]},{name:`Am 小三和弦`,freqs:[110,164.81,220,261.63,329.63,440]},{name:`Em 温柔小调`,freqs:[164.81,196,246.94,329.63,392,493.88]},{name:`F 大三和弦`,freqs:[174.61,220,261.63,349.23,440,523.25]},{name:`Dm7 治愈和弦`,freqs:[146.83,220,261.63,349.23,440]},{name:`G7 属七和弦`,freqs:[196,246.94,293.66,349.23,493.88]}],n=t[(e%t.length+t.length)%t.length],r=this.ensureContext();if(!r)return{name:n.name};let i=r.currentTime,a=this.getOutputNode(r);return n.freqs.forEach((e,t)=>{let n=i+t*.024,o=r.createOscillator(),s=r.createOscillator();o.type=`sawtooth`,s.type=`triangle`,o.frequency.setValueAtTime(e,n),s.frequency.setValueAtTime(e*2,n);let c=r.createBiquadFilter();c.type=`lowpass`,c.frequency.setValueAtTime(2400,n),c.frequency.exponentialRampToValueAtTime(520,n+1.15),c.Q.setValueAtTime(1.4,n);let l=r.createGain();l.gain.setValueAtTime(1e-4,n),l.gain.linearRampToValueAtTime(.068,n+.008),l.gain.exponentialRampToValueAtTime(8e-4,n+1.35);let u=r.createGain();u.gain.setValueAtTime(1e-4,n),u.gain.linearRampToValueAtTime(.028,n+.006),u.gain.exponentialRampToValueAtTime(5e-4,n+.55),o.connect(c),s.connect(u),u.connect(c),c.connect(l),l.connect(a),o.start(n),s.start(n),o.stop(n+1.4),s.stop(n+.6)}),{name:n.name}}playFridgeDoor(e){let t=this.ensureContext();if(!t)return;let n=t.currentTime,r=this.getOutputNode(t),i=t.createOscillator(),a=t.createGain();i.type=`sine`,e?(i.frequency.setValueAtTime(160,n),i.frequency.exponentialRampToValueAtTime(340,n+.08)):(i.frequency.setValueAtTime(260,n),i.frequency.exponentialRampToValueAtTime(95,n+.09)),a.gain.setValueAtTime(.001,n),a.gain.linearRampToValueAtTime(.14,n+.015),a.gain.exponentialRampToValueAtTime(.001,n+.12),i.connect(a),a.connect(r),i.start(n),i.stop(n+.13)}playWardrobeDoor(e){let t=this.ensureContext();if(!t)return;let n=t.currentTime,r=this.getOutputNode(t),i=t.createOscillator(),a=t.createGain();i.type=`triangle`,i.frequency.setValueAtTime(e?320:420,n),i.frequency.exponentialRampToValueAtTime(e?480:210,n+.11),a.gain.setValueAtTime(.001,n),a.gain.linearRampToValueAtTime(.1,n+.02),a.gain.exponentialRampToValueAtTime(.001,n+.13),i.connect(a),a.connect(r),i.start(n),i.stop(n+.14)}playCuteSqueak(){let e=this.ensureContext();if(!e)return;let t=e.currentTime,n=this.getOutputNode(e);[0,.13].forEach((r,i)=>{let a=t+r,o=e.createOscillator(),s=e.createGain();o.type=`sine`;let c=i===0?1050:1240;o.frequency.setValueAtTime(c,a),o.frequency.exponentialRampToValueAtTime(c*1.48,a+.075),o.frequency.exponentialRampToValueAtTime(c*1.15,a+.11),s.gain.setValueAtTime(.001,a),s.gain.linearRampToValueAtTime(.13,a+.015),s.gain.exponentialRampToValueAtTime(.001,a+.115),o.connect(s),s.connect(n),o.start(a),o.stop(a+.12)})}playWildSpark(){let e=this.ensureContext();if(!e)return;let t=e.currentTime,n=this.getOutputNode(e);[480,740,1180].forEach((r,i)=>{let a=t+i*.045,o=e.createOscillator(),s=e.createGain();o.type=`sawtooth`,o.frequency.setValueAtTime(r,a),o.frequency.exponentialRampToValueAtTime(r*1.6,a+.09),s.gain.setValueAtTime(.001,a),s.gain.linearRampToValueAtTime(.09,a+.01),s.gain.exponentialRampToValueAtTime(.001,a+.11),o.connect(s),s.connect(n),o.start(a),o.stop(a+.12)})}},Dd=class{camera;controls;ratModel;apartment;callbacks;domElement;keys=new Set;footPosition=new W(-1.65,0,-2.65);velX=0;velZ=0;actualMoveSpeed=0;velocityY=0;isGrounded=!0;modelYaw=0;currentEyeHeight=.1;currentFov=75;currentCamDist=.56;bobPhase=0;stepSoundTimer=0;elapsed=0;viewMode=`FIRST_PERSON`;restingChairPos=null;sleepingBedPos=null;playingGuitar=!1;seatLookYaw=0;seatLookPitch=0;seatOrbitYaw=.65;seatOrbitPitch=.28;carriedItem=null;nestSpeedBonus=0;nestStealthBonus=0;stuckTrapId=null;glueEscapeProgress=0;decoyAiming=!1;aimInputSource=null;wasGroundedPrevFrame=!0;wasInCover=!1;prevCameraYaw=0;currentCamRoll=0;lastSafeCamDist=.56;enabled=!1;fallbackActive=!1;isDraggingLook=!1;lastPointerX=0;lastPointerY=0;isTouchDevice;lookTouchId=null;lastTouchLookX=0;lastTouchLookY=0;virtualMoveX=0;virtualMoveY=0;virtualSneak=!1;lastVirtualGlueMashTime=0;pointerLockFallbackTimer=null;ratRadius=.072;normalEyeHeight=.1;sneakEyeHeight=.05;coverEyeHeight=.055;jumpVelocity=2.75;gravity=10;forwardVec=new W;rightVec=new W;moveVec=new W;camBackDir=new W;camRightVec=new W;camUpVec=new W;constructor(e,t,n,r,i){this.camera=t,this.domElement=n,this.apartment=r,this.callbacks=i,this.isTouchDevice=typeof window<`u`&&(window.matchMedia?.(`(pointer: coarse)`).matches||`ontouchstart`in window||navigator.maxTouchPoints>0||new URLSearchParams(window.location.search).get(`mobile`)===`1`),this.controls=new Sd(t,n),this.ratModel=new Ed,this.ratModel.root.visible=!1,e.add(this.ratModel.root),this.controls.addEventListener(`lock`,()=>{this.pointerLockFallbackTimer!==null&&(window.clearTimeout(this.pointerLockFallbackTimer),this.pointerLockFallbackTimer=null),this.fallbackActive=!1,this.callbacks.onPointerLockChange(!0)}),this.controls.addEventListener(`unlock`,()=>{this.setDecoyAiming(!1),this.fallbackActive||(this.keys.clear(),this.callbacks.onPointerLockChange(!1))}),document.addEventListener(`pointerlockerror`,this.handlePointerLockError),window.addEventListener(`keydown`,this.handleKeyDown),window.addEventListener(`keyup`,this.handleKeyUp),window.addEventListener(`blur`,this.handleWindowBlur),document.addEventListener(`visibilitychange`,this.handleVisibilityChange),this.domElement.addEventListener(`mousedown`,this.handleMouseDown),this.domElement.addEventListener(`contextmenu`,this.handleContextMenu),window.addEventListener(`mousemove`,this.handleMouseMove),window.addEventListener(`mouseup`,this.handleMouseUp),this.domElement.addEventListener(`touchstart`,this.handleTouchStart,{passive:!1}),window.addEventListener(`touchmove`,this.handleTouchMove,{passive:!1}),window.addEventListener(`touchend`,this.handleTouchEnd),window.addEventListener(`touchcancel`,this.handleTouchEnd),this.spawnAt(new W(-1.65,0,-2.65),Math.PI)}dispose(){this.setDecoyAiming(!1),this.pointerLockFallbackTimer!==null&&(window.clearTimeout(this.pointerLockFallbackTimer),this.pointerLockFallbackTimer=null),document.removeEventListener(`pointerlockerror`,this.handlePointerLockError),window.removeEventListener(`keydown`,this.handleKeyDown),window.removeEventListener(`keyup`,this.handleKeyUp),window.removeEventListener(`blur`,this.handleWindowBlur),document.removeEventListener(`visibilitychange`,this.handleVisibilityChange),this.domElement.removeEventListener(`mousedown`,this.handleMouseDown),this.domElement.removeEventListener(`contextmenu`,this.handleContextMenu),window.removeEventListener(`mousemove`,this.handleMouseMove),window.removeEventListener(`mouseup`,this.handleMouseUp),this.domElement.removeEventListener(`touchstart`,this.handleTouchStart),window.removeEventListener(`touchmove`,this.handleTouchMove),window.removeEventListener(`touchend`,this.handleTouchEnd),window.removeEventListener(`touchcancel`,this.handleTouchEnd),this.controls.dispose()}isTouchMode(){return this.isTouchDevice}getViewMode(){return this.viewMode}setViewMode(e){if(this.viewMode!==e){if(this.viewMode=e,e===`THIRD_PERSON`){if(this.restingChairPos){let e=new W(this.restingChairPos.x,this.restingChairPos.y+.12,this.restingChairPos.z),t=new W(.44,.16,.54),n=this.computeSafeCameraDistance(e,t.clone().normalize(),t.length(),0,`nest_rocking_chair`);this.currentCamDist=n,this.lastSafeCamDist=n}else{let e=this.findCurrentCoverZone(),t=this.computeCeilingHeight(this.footPosition.x,this.footPosition.z,this.footPosition.y),n=this.keys.has(`ShiftLeft`)||this.keys.has(`ShiftRight`),r=e!==null||t<.17||n,i=new W(this.footPosition.x,this.footPosition.y+(r?.065:.12),this.footPosition.z);this.camera.getWorldDirection(this.camBackDir),this.camBackDir.negate().normalize();let a=this.computeSafeCameraDistance(i,this.camBackDir,r?.34:.56,r?.01:.11);this.currentCamDist=a,this.lastSafeCamDist=a}this.ratModel.root.visible=this.currentCamDist>=.13}else this.ratModel.root.visible=!1;this.restingChairPos&&e===`FIRST_PERSON`?(this.seatLookYaw=0,this.seatLookPitch=0,this.camera.rotation.order=`YXZ`,this.camera.rotation.set(0,0,0)):this.sleepingBedPos&&e===`FIRST_PERSON`&&(this.seatLookYaw=-Math.PI*.5,this.seatLookPitch=.38,this.camera.rotation.order=`YXZ`,this.camera.rotation.set(this.seatLookPitch,this.seatLookYaw,0)),$.playClick(),this.callbacks.onViewModeChange(e)}}toggleViewMode(){let e=this.viewMode===`FIRST_PERSON`?`THIRD_PERSON`:`FIRST_PERSON`;return this.setViewMode(e),e}isAimingDecoy(){return this.decoyAiming}setDecoyAiming(e){e?!this.enabled||!this.isLocked()||this.restingChairPos!==null||this.sleepingBedPos!==null||this.stuckTrapId!==null||this.footPosition.z<-3.14||this.decoyAiming||(this.decoyAiming=!0,this.callbacks.onDecoyAimChange?.(!0)):(this.aimInputSource=null,this.decoyAiming&&(this.decoyAiming=!1,this.callbacks.onDecoyAimChange?.(!1)))}getDecoyAimPose(){let e=new W;this.camera.getWorldDirection(e),e.lengthSq()<1e-6?e.set(0,0,-1):e.normalize();let t=new W(e.x,0,e.z);return t.lengthSq()>1e-5?t.normalize():t.set(0,0,-1),{origin:new W(this.footPosition.x+t.x*.06,this.footPosition.y+Math.max(.06,this.currentEyeHeight+.01),this.footPosition.z+t.z*.06),forward:e,pitch:this.camera.rotation.x}}triggerDecoyFlick(){this.ratModel.triggerFlickPose?.()}getSafeCameraDistance(){return this.lastSafeCamDist}sitInRockingChair(e){this.setDecoyAiming(!1),this.sleepingBedPos&&(this.sleepingBedPos=null,this.callbacks.onBedWakeUp?.()),this.playingGuitar&&this.exitGuitarMode(),this.restingChairPos=e.clone(),this.apartment.setChairOccupied(!0),this.velX=0,this.velZ=0,this.actualMoveSpeed=0,this.velocityY=0,this.seatLookYaw=0,this.seatLookPitch=.04,this.seatOrbitYaw=.68,this.seatOrbitPitch=.25,this.setViewMode(`THIRD_PERSON`)}lieInBed(e){this.setDecoyAiming(!1),this.restingChairPos&&(this.restingChairPos=null,this.apartment.setChairOccupied(!1)),this.sleepingBedPos=e.clone(),this.velX=0,this.velZ=0,this.actualMoveSpeed=0,this.velocityY=0,this.seatLookYaw=-Math.PI*.5,this.seatLookPitch=.38,this.seatOrbitYaw=.48,this.seatOrbitPitch=.44,this.setViewMode(`THIRD_PERSON`)}wakeUpFromBed(){if(!this.sleepingBedPos)return;let e=this.sleepingBedPos,t=this.apartment.worldBounds,n=[[.12,.58],[.32,.58],[-.12,.58],[.12,.68],[.55,.52]],r=H.clamp(e.x+.12,t.minX+this.ratRadius,t.maxX-this.ratRadius),i=H.clamp(e.z+.6,t.minZ+this.ratRadius,t.maxZ-this.ratRadius);for(let[a,o]of n){let n=H.clamp(e.x+a,t.minX+this.ratRadius,t.maxX-this.ratRadius),s=H.clamp(e.z+o,t.minZ+this.ratRadius,t.maxZ-this.ratRadius);if(!this.collidesHorizontally(n,0,s,.115,.085)){r=n,i=s;break}}this.sleepingBedPos=null,this.footPosition.set(r,0,i),this.ratModel.root.rotation.order=`YXZ`,this.ratModel.root.rotation.set(0,this.modelYaw,0),this.velocityY=.22,this.isGrounded=!1,this.callbacks.onBedWakeUp?.(),$.playClick()}isSleepingInBed(){return this.sleepingBedPos!==null}enterGuitarMode(){this.setDecoyAiming(!1),this.restingChairPos&&(this.restingChairPos=null,this.apartment.setChairOccupied(!1)),this.sleepingBedPos&&(this.sleepingBedPos=null,this.callbacks.onBedWakeUp?.()),this.playingGuitar=!0,this.velX=0,this.velZ=0,this.actualMoveSpeed=0,this.velocityY=0,this.footPosition.set(2.08,0,-3.98),this.modelYaw=-Math.PI*.55,this.ratModel.setHoldingGuitar(!0),this.ratModel.root.visible=!0,this.apartment.setGuitarPickedUp(!0)}exitGuitarMode(){this.playingGuitar&&(this.playingGuitar=!1,this.ratModel.setHoldingGuitar(!1),this.apartment.setGuitarPickedUp(!1),this.ratModel.root.visible=this.viewMode===`THIRD_PERSON`)}isPlayingGuitar(){return this.playingGuitar}standUpFromChair(){if(!this.restingChairPos)return;let e=this.restingChairPos,t=this.apartment.worldBounds,n=[[0,.34],[.34,.24],[-.34,.24],[.38,0],[-.38,0],[0,-.36],[.34,-.28],[-.34,-.28]],r=H.clamp(e.x,t.minX+this.ratRadius,t.maxX-this.ratRadius),i=H.clamp(e.z+.34,t.minZ+this.ratRadius,t.maxZ-this.ratRadius);for(let[a,o]of n){let n=H.clamp(e.x+a,t.minX+this.ratRadius,t.maxX-this.ratRadius),s=H.clamp(e.z+o,t.minZ+this.ratRadius,t.maxZ-this.ratRadius);if(!this.collidesHorizontally(n,0,s,.115,.085)){r=n,i=s;break}}this.footPosition.set(r,0,i),this.restingChairPos=null,this.apartment.setChairOccupied(!1),this.sleepingBedPos&&(this.sleepingBedPos=null,this.callbacks.onBedWakeUp?.()),this.playingGuitar&&this.exitGuitarMode(),this.ratModel.root.rotation.order=`YXZ`,this.ratModel.root.rotation.set(0,this.modelYaw,0),this.velocityY=.45,this.isGrounded=!1,$.playClick()}isRestingInChair(){return this.restingChairPos!==null}setEnabled(e){this.enabled=e,e||(this.keys.clear(),this.isDraggingLook=!1,this.lookTouchId=null,this.virtualMoveX=0,this.virtualMoveY=0,this.setDecoyAiming(!1))}isLocked(){return this.controls.isLocked||this.fallbackActive}activateFallbackControl(){this.pointerLockFallbackTimer!==null&&(window.clearTimeout(this.pointerLockFallbackTimer),this.pointerLockFallbackTimer=null),!this.fallbackActive&&!this.controls.isLocked&&(this.fallbackActive=!0,this.callbacks.onPointerLockChange(!0))}handlePointerLockError=()=>{this.enabled&&this.activateFallbackControl()};lock(){if($.unlock(),this.isTouchDevice||typeof this.domElement.requestPointerLock!=`function`)this.activateFallbackControl();else try{let e=this.domElement.requestPointerLock();e&&typeof e.catch==`function`&&e.catch(()=>{this.activateFallbackControl()}),this.pointerLockFallbackTimer!==null&&window.clearTimeout(this.pointerLockFallbackTimer),this.pointerLockFallbackTimer=window.setTimeout(()=>{this.pointerLockFallbackTimer=null,this.enabled&&!this.controls.isLocked&&!this.fallbackActive&&this.activateFallbackControl()},240)}catch{this.activateFallbackControl()}}unlock(){this.pointerLockFallbackTimer!==null&&(window.clearTimeout(this.pointerLockFallbackTimer),this.pointerLockFallbackTimer=null),this.setDecoyAiming(!1),this.fallbackActive=!1,this.isDraggingLook=!1,this.lookTouchId=null,this.virtualMoveX=0,this.virtualMoveY=0,document.pointerLockElement&&document.exitPointerLock();try{this.controls.unlock()}catch{}}pauseControl(){let e=this.isLocked();this.unlock(),e&&(this.keys.clear(),this.callbacks.onPointerLockChange(!1))}setVirtualMove(e,t){this.virtualMoveX=H.clamp(e,-1,1),this.virtualMoveY=H.clamp(t,-1,1);let n=Math.hypot(this.virtualMoveX,this.virtualMoveY);if(this.enabled&&this.isLocked()&&n>.48){if(this.sleepingBedPos){this.wakeUpFromBed();return}if(this.restingChairPos){this.standUpFromChair();return}this.stuckTrapId&&performance.now()-this.lastVirtualGlueMashTime>260&&(this.lastVirtualGlueMashTime=performance.now(),this.mashGlueEscape())}}setVirtualSneak(e){this.virtualSneak=e}isVirtualSneaking(){return this.virtualSneak}triggerJump(){this.enabled&&this.isLocked()&&(this.sleepingBedPos?this.wakeUpFromBed():this.restingChairPos?this.standUpFromChair():this.stuckTrapId?this.mashGlueEscape():this.isGrounded&&(this.velocityY=this.jumpVelocity,this.isGrounded=!1,$.playJump()))}triggerSmellRadar(){this.enabled&&this.isLocked()&&this.callbacks.onSmellRadar(this.footPosition.clone())}triggerInteract(){this.enabled&&this.isLocked()&&(this.sleepingBedPos?this.wakeUpFromBed():this.callbacks.onInteract())}triggerSecondaryInteract(){this.enabled&&this.isLocked()&&this.callbacks.onSecondaryInteract?.()}triggerBedSleepNextNight(){this.enabled&&this.isLocked()&&this.sleepingBedPos&&this.callbacks.onBedSleepNextNight?.()}startTouchDecoyAim(){this.startDecoyAim(`TOUCH`)}releaseTouchDecoyAim(){this.aimInputSource===`TOUCH`&&this.releaseDecoyAim()}handleWindowBlur=()=>{this.keys.clear(),this.isDraggingLook=!1,this.setDecoyAiming(!1)};handleVisibilityChange=()=>{document.hidden&&(this.keys.clear(),this.isDraggingLook=!1,this.setDecoyAiming(!1))};handleContextMenu=e=>{this.enabled&&e.preventDefault()};startDecoyAim(e){this.enabled&&this.isLocked()&&(this.restingChairPos||this.stuckTrapId||(this.footPosition.z<-3.14?this.callbacks.onDecoyBlockedInNest?.():(this.aimInputSource=e,this.setDecoyAiming(!0))))}releaseDecoyAim(){if(!this.decoyAiming){this.aimInputSource=null;return}if(!this.enabled||!this.isLocked()||this.restingChairPos||this.stuckTrapId){this.setDecoyAiming(!1);return}if(this.footPosition.z<-3.14){this.setDecoyAiming(!1),this.callbacks.onDecoyBlockedInNest?.();return}let{origin:e,forward:t,pitch:n}=this.getDecoyAimPose();this.triggerDecoyFlick(),this.setDecoyAiming(!1),this.callbacks.onDecoyThrowRequest?.(e,t,n)}handleMouseDown=e=>{this.enabled&&(e.button===2&&this.isLocked()?(e.preventDefault(),this.startDecoyAim(`MOUSE_RIGHT`)):this.fallbackActive&&e.button===0&&(this.isDraggingLook=!0,this.lastPointerX=e.clientX,this.lastPointerY=e.clientY))};handleMouseMove=e=>{if(!this.enabled)return;if(this.restingChairPos||this.sleepingBedPos){let t=0,n=0;if(this.controls.isLocked)t=e.movementX,n=e.movementY;else if(this.fallbackActive&&this.isDraggingLook)t=e.clientX-this.lastPointerX,n=e.clientY-this.lastPointerY,this.lastPointerX=e.clientX,this.lastPointerY=e.clientY;else return;let r=this.controls.isLocked?.0024:.0045;this.viewMode===`FIRST_PERSON`?(this.seatLookYaw-=t*r,this.seatLookPitch=H.clamp(this.seatLookPitch-n*r,-.75,1.05)):(this.seatOrbitYaw-=t*r,this.seatOrbitPitch=H.clamp(this.seatOrbitPitch+n*r,-.15,1.15));return}if(!this.fallbackActive||!this.isDraggingLook)return;let t=e.clientX-this.lastPointerX,n=e.clientY-this.lastPointerY;this.lastPointerX=e.clientX,this.lastPointerY=e.clientY,this.camera.rotation.order=`YXZ`,this.camera.rotation.y-=t*.004,this.camera.rotation.x=H.clamp(this.camera.rotation.x-n*.004,-Math.PI/2.2,Math.PI/2.2)};handleMouseUp=e=>{e.button===0?this.isDraggingLook=!1:e.button===2&&this.aimInputSource===`MOUSE_RIGHT`&&this.releaseDecoyAim()};handleTouchStart=e=>{if(!this.enabled||!this.fallbackActive||this.lookTouchId!==null)return;let t=e.changedTouches[0];t&&(this.lookTouchId=t.identifier,this.lastTouchLookX=t.clientX,this.lastTouchLookY=t.clientY,e.preventDefault())};handleTouchMove=e=>{if(!this.enabled||!this.fallbackActive||this.lookTouchId===null)return;let t=null;for(let n=0;n<e.touches.length;n++)if(e.touches[n].identifier===this.lookTouchId){t=e.touches[n];break}if(!t)return;let n=t.clientX-this.lastTouchLookX,r=t.clientY-this.lastTouchLookY;this.lastTouchLookX=t.clientX,this.lastTouchLookY=t.clientY,e.preventDefault();let i=.0052;this.restingChairPos||this.sleepingBedPos?this.viewMode===`FIRST_PERSON`?(this.seatLookYaw-=n*i,this.seatLookPitch=H.clamp(this.seatLookPitch-r*i,-.75,1.05)):(this.seatOrbitYaw-=n*i,this.seatOrbitPitch=H.clamp(this.seatOrbitPitch+r*i,-.15,1.15)):(this.camera.rotation.order=`YXZ`,this.camera.rotation.y-=n*i,this.camera.rotation.x=H.clamp(this.camera.rotation.x-r*i,-Math.PI/2.2,Math.PI/2.2))};handleTouchEnd=e=>{if(this.lookTouchId!==null){for(let t=0;t<e.changedTouches.length;t++)if(e.changedTouches[t].identifier===this.lookTouchId){this.lookTouchId=null;break}}};setNestBonuses(e){this.nestSpeedBonus=Math.min(.28,(e-1)*.07),this.nestStealthBonus=Math.min(.35,(e-1)*.1)}setCarriedItem(e){this.carriedItem=e,this.ratModel.setCarriedVisual(e)}getCarriedItem(){return this.carriedItem}spawnAt(e,t){this.setDecoyAiming(!1),this.footPosition.copy(e),this.velX=0,this.velZ=0,this.actualMoveSpeed=0,this.velocityY=0,this.isGrounded=!0,this.wasGroundedPrevFrame=!0,this.wasInCover=!1,this.restingChairPos&&(this.restingChairPos=null,this.apartment.setChairOccupied(!1)),this.sleepingBedPos&&(this.sleepingBedPos=null,this.callbacks.onBedWakeUp?.()),this.playingGuitar&&this.exitGuitarMode(),this.stuckTrapId=null,this.glueEscapeProgress=0,this.currentEyeHeight=this.normalEyeHeight,this.currentCamRoll=0,this.prevCameraYaw=t,this.modelYaw=t+Math.PI,this.camera.rotation.order=`YXZ`,this.camera.rotation.set(0,t,0),this.camera.position.set(e.x,e.y+this.currentEyeHeight,e.z),this.ratModel.root.position.copy(e),this.ratModel.root.rotation.order=`YXZ`,this.ratModel.root.rotation.set(0,this.modelYaw,0)}knockbackFrom(e,t=.7){this.setDecoyAiming(!1),this.restingChairPos=null,this.sleepingBedPos&&(this.sleepingBedPos=null,this.callbacks.onBedWakeUp?.()),this.playingGuitar&&this.exitGuitarMode(),this.ratModel.root.rotation.order=`YXZ`;let n=new W().subVectors(this.footPosition,e);n.y=0,n.lengthSq()<1e-4?n.set(0,0,-1):n.normalize(),this.tryMoveHorizontal(n.x*t,n.z*t,.11),this.velocityY=1.6,this.isGrounded=!1}stickInGlueTrap(e){this.stuckTrapId!==e&&(this.setDecoyAiming(!1),this.stuckTrapId=e,this.glueEscapeProgress=0,this.velX=0,this.velZ=0,$.playGlue())}handleKeyDown=e=>{if(!this.enabled||!this.isLocked())return;let t=e.code;if(t===`Escape`&&this.fallbackActive)this.setDecoyAiming(!1),this.fallbackActive=!1,this.keys.clear(),this.callbacks.onPointerLockChange(!1);else if(t===`Tab`&&!e.repeat)e.preventDefault(),this.callbacks.onOpenNotebook?.();else if(t===`KeyV`&&!e.repeat)this.toggleViewMode();else if(this.sleepingBedPos){if((t===`Enter`||t===`NumpadEnter`)&&!e.repeat){e.preventDefault(),this.callbacks.onBedSleepNextNight?.();return}if(t===`Space`||t===`KeyW`||t===`KeyA`||t===`KeyS`||t===`KeyD`||t===`KeyF`){e.preventDefault(),this.wakeUpFromBed();return}this.keys.add(t)}else if(this.restingChairPos){if(t===`KeyF`&&!e.repeat){this.callbacks.onInteract();return}if(t===`KeyG`&&!e.repeat){this.callbacks.onSecondaryInteract?.();return}if(t===`Space`||t===`KeyW`||t===`KeyA`||t===`KeyS`||t===`KeyD`){e.preventDefault(),this.standUpFromChair();return}this.keys.add(t)}else{if(t===`KeyQ`&&!e.repeat?this.startDecoyAim(`KEY_Q`):t===`KeyR`&&!e.repeat?this.callbacks.onDecoyCycle?.():t===`KeyG`&&!e.repeat&&this.callbacks.onSecondaryInteract?.(),t===`Space`){if(e.preventDefault(),this.stuckTrapId){this.mashGlueEscape();return}this.isGrounded&&(this.velocityY=this.jumpVelocity,this.isGrounded=!1,$.playJump())}else t===`KeyE`&&!e.repeat?this.callbacks.onSmellRadar(this.footPosition.clone()):t===`KeyF`&&!e.repeat?this.callbacks.onInteract():this.stuckTrapId&&!e.repeat&&(t===`KeyW`||t===`KeyA`||t===`KeyS`||t===`KeyD`)&&this.mashGlueEscape();this.keys.add(t)}};handleKeyUp=e=>{e.code===`KeyQ`&&this.aimInputSource===`KEY_Q`&&this.releaseDecoyAim(),this.keys.delete(e.code)};mashGlueEscape(){if(this.glueEscapeProgress=Math.min(100,this.glueEscapeProgress+22),$.playGlue(),this.glueEscapeProgress>=100&&this.stuckTrapId){let e=this.apartment.traps.find(e=>e.id===this.stuckTrapId);e&&(e.triggered=!0,e.mesh.visible=!1),this.stuckTrapId=null,this.glueEscapeProgress=0,this.velocityY=1.8,this.isGrounded=!1,$.playJump()}}update(e,t){this.elapsed+=e;let n=this.keys.has(`ShiftLeft`)||this.keys.has(`ShiftRight`)||this.virtualSneak;this.decoyAiming&&this.footPosition.z<-3.14&&(this.setDecoyAiming(!1),this.callbacks.onDecoyBlockedInNest?.());let r=this.findCurrentCoverZone(),i=this.computeCeilingHeight(this.footPosition.x,this.footPosition.z,this.footPosition.y),a=r!==null||i<.17,o=.115,s=t?88:n?65:75;this.currentFov+=(s-this.currentFov)*Math.min(1,e*8.5),Math.abs(this.camera.fov-this.currentFov)>.02&&(this.camera.fov=this.currentFov,this.camera.updateProjectionMatrix());let c=n?this.sneakEyeHeight:a?this.coverEyeHeight:this.normalEyeHeight;this.currentEyeHeight+=(c-this.currentEyeHeight)*Math.min(1,e*12);let l=Math.max(.025,i-this.footPosition.y-.03);this.currentEyeHeight>l&&(this.currentEyeHeight=l);let u=0,d=0,f=this.ratModel;if(this.playingGuitar){this.ratModel.root.visible=!0,this.ratModel.root.position.copy(this.footPosition),this.ratModel.root.rotation.order=`YXZ`,this.ratModel.root.rotation.set(0,this.modelYaw,0),f.animate(e,this.elapsed,0,!1,!0,0,0,!0,!1,!1);let t=new W(this.footPosition.x-.36,this.footPosition.y+.19,this.footPosition.z-.12),n=new W(this.footPosition.x,this.footPosition.y+.085,this.footPosition.z);return this.camera.position.lerp(t,Math.min(1,e*8.5)),this.camera.lookAt(n),this.wasGroundedPrevFrame=!0,this.wasInCover=!1,this.prevCameraYaw=this.camera.rotation.y,{position:this.footPosition.clone(),isSneaking:!1,isGrounded:!0,isMoving:!1,speedRatio:0,noiseRadius:0,bobPhase:this.bobPhase,coverZone:null,stuckInGlue:!1,glueEscapeProgress:0,carriedItem:this.carriedItem,viewMode:this.viewMode,isRestingInChair:!1,isSleepingInBed:!1,isPlayingGuitar:!0,justLanded:!1,inTunnel:!1,justEnteredCover:!1,isAimingDecoy:!1}}if(this.sleepingBedPos){let t=Math.sin(this.elapsed*2.1)*.0025;if(this.footPosition.copy(this.sleepingBedPos),this.ratModel.root.position.set(this.sleepingBedPos.x,this.sleepingBedPos.y+t,this.sleepingBedPos.z),this.ratModel.root.rotation.order=`YXZ`,this.ratModel.root.rotation.set(0,-Math.PI*.5,Math.PI-.3),f.animate(e,this.elapsed,0,!1,!0,0,0,!1,!1,!0),this.enabled&&this.isLocked()&&(this.viewMode===`FIRST_PERSON`?(this.keys.has(`ArrowLeft`)&&(this.seatLookYaw+=e*1.8),this.keys.has(`ArrowRight`)&&(this.seatLookYaw-=e*1.8),this.keys.has(`ArrowUp`)&&(this.seatLookPitch=Math.min(1.05,this.seatLookPitch+e*1.4)),this.keys.has(`ArrowDown`)&&(this.seatLookPitch=Math.max(-.55,this.seatLookPitch-e*1.4))):(this.keys.has(`ArrowLeft`)&&(this.seatOrbitYaw+=e*1.8),this.keys.has(`ArrowRight`)&&(this.seatOrbitYaw-=e*1.8))),this.viewMode===`FIRST_PERSON`){let e=this.sleepingBedPos.x-.055,n=this.sleepingBedPos.y+.072+t,r=this.sleepingBedPos.z;this.camera.position.set(e,n,r),this.camera.rotation.order=`YXZ`,this.camera.rotation.set(this.seatLookPitch+t*3.5,this.seatLookYaw,.02),this.ratModel.root.visible=!1}else{let t=new W(this.sleepingBedPos.x+.03,this.sleepingBedPos.y+.04,this.sleepingBedPos.z+.02),n=new W(Math.sin(this.seatOrbitYaw)*Math.cos(this.seatOrbitPitch),Math.sin(this.seatOrbitPitch),Math.cos(this.seatOrbitYaw)*Math.cos(this.seatOrbitPitch)).normalize(),r=this.computeSafeCameraDistance(t,n,.72,0,`nest_bed`);this.lastSafeCamDist=r,this.currentCamDist=r<this.currentCamDist?r:this.currentCamDist+(r-this.currentCamDist)*Math.min(1,e*10);let i=t.clone().addScaledVector(n,this.currentCamDist);i.y=Math.max(.18,Math.min(1.12,i.y)),this.camera.position.lerp(i,Math.min(1,e*12)),this.camera.lookAt(t),this.ratModel.root.visible=this.currentCamDist>=.14}return this.wasGroundedPrevFrame=!0,this.wasInCover=!1,this.prevCameraYaw=this.camera.rotation.y,{position:this.footPosition.clone(),isSneaking:!1,isGrounded:!0,isMoving:!1,speedRatio:0,noiseRadius:0,bobPhase:this.bobPhase,coverZone:null,stuckInGlue:!1,glueEscapeProgress:0,carriedItem:this.carriedItem,viewMode:this.viewMode,isRestingInChair:!1,isSleepingInBed:!0,isPlayingGuitar:!1,justLanded:!1,inTunnel:!1,justEnteredCover:!1,isAimingDecoy:!1}}if(this.restingChairPos){let t=this.apartment.root.getObjectByName(`nest_rocking_chair_pivot`),n=t?t.position.x:this.restingChairPos.x,r=t?t.position.y:.278,i=t?t.position.z:this.restingChairPos.z+.02,a=t?t.rotation.x:Math.sin(this.elapsed*2.1)*.14,o=new W(0,-.072,.02).applyEuler(new cn(a,Math.PI,0,`XYZ`)),s=n+o.x,c=r+o.y,l=i+o.z;if(this.footPosition.copy(this.restingChairPos),this.ratModel.root.position.set(s,c,l),this.ratModel.root.rotation.order=`XYZ`,this.ratModel.root.rotation.set(a,Math.PI,0),f.animate(e,this.elapsed,0,!1,!0,0,0,!0,!1),this.currentCamRoll=0,this.enabled&&this.isLocked()&&(this.viewMode===`FIRST_PERSON`?(this.keys.has(`ArrowLeft`)&&(this.seatLookYaw+=e*1.9),this.keys.has(`ArrowRight`)&&(this.seatLookYaw-=e*1.9),this.keys.has(`ArrowUp`)&&(this.seatLookPitch=Math.min(.9,this.seatLookPitch+e*1.4)),this.keys.has(`ArrowDown`)&&(this.seatLookPitch=Math.max(-.6,this.seatLookPitch-e*1.4))):(this.keys.has(`ArrowLeft`)&&(this.seatOrbitYaw+=e*1.9),this.keys.has(`ArrowRight`)&&(this.seatOrbitYaw-=e*1.9))),this.viewMode===`FIRST_PERSON`){let e=new W(0,.045,.048).applyEuler(new cn(a,Math.PI,0,`XYZ`)),t=n+e.x,o=Math.min(1.14,r+e.y),s=i+e.z;this.camera.position.set(t,o,s);let c=Math.cos(this.seatLookYaw),l=Math.sin(this.seatLookYaw),u=H.clamp(this.seatLookPitch-a*.92*c,-1.15,1.15),d=a*.42*l;this.camera.rotation.order=`YXZ`,this.camera.rotation.set(u,this.seatLookYaw,d),this.ratModel.root.visible=!1}else{let t=new W(s,c+.11,l),n=new W(Math.sin(this.seatOrbitYaw)*Math.cos(this.seatOrbitPitch),Math.sin(this.seatOrbitPitch),Math.cos(this.seatOrbitYaw)*Math.cos(this.seatOrbitPitch)).normalize(),r=this.computeSafeCameraDistance(t,n,.72,0,`nest_rocking_chair`);this.lastSafeCamDist=r,r<this.currentCamDist?this.currentCamDist=r:this.currentCamDist+=(r-this.currentCamDist)*Math.min(1,e*10);let i=t.clone().addScaledVector(n,this.currentCamDist);i.y=Math.max(.12,Math.min(1.13,i.y)),this.camera.position.lerp(i,Math.min(1,e*12)),this.camera.lookAt(t),this.ratModel.root.visible=this.currentCamDist>=.13}return this.wasGroundedPrevFrame=!0,this.wasInCover=!1,this.prevCameraYaw=this.camera.rotation.y,{position:this.footPosition.clone(),isSneaking:!1,isGrounded:!0,isMoving:!1,speedRatio:0,noiseRadius:0,bobPhase:this.bobPhase,coverZone:null,stuckInGlue:!1,glueEscapeProgress:0,carriedItem:this.carriedItem,viewMode:this.viewMode,isRestingInChair:!0,isSleepingInBed:!1,isPlayingGuitar:!1,justLanded:!1,inTunnel:!1,justEnteredCover:!1,isAimingDecoy:!1}}let p=0,m=0;if(this.enabled&&this.isLocked()&&!this.stuckTrapId){this.fallbackActive&&(this.keys.has(`ArrowLeft`)&&(this.camera.rotation.y+=e*2.1),this.keys.has(`ArrowRight`)&&(this.camera.rotation.y-=e*2.1)),this.camera.getWorldDirection(this.forwardVec),this.forwardVec.y=0,this.forwardVec.lengthSq()>1e-4?this.forwardVec.normalize():this.forwardVec.set(0,0,-1),this.rightVec.crossVectors(this.forwardVec,Tn.DEFAULT_UP).normalize(),this.moveVec.set(0,0,0),this.keys.has(`KeyW`)&&this.moveVec.add(this.forwardVec),this.keys.has(`KeyS`)&&this.moveVec.sub(this.forwardVec),this.keys.has(`KeyD`)&&this.moveVec.add(this.rightVec),this.keys.has(`KeyA`)&&this.moveVec.sub(this.rightVec),(Math.abs(this.virtualMoveX)>.04||Math.abs(this.virtualMoveY)>.04)&&(this.moveVec.addScaledVector(this.rightVec,this.virtualMoveX),this.moveVec.addScaledVector(this.forwardVec,this.virtualMoveY));let r=this.moveVec.length();if(r>.001){let e=Math.min(1,r);this.moveVec.divideScalar(r);let i=this.carriedItem?this.carriedItem.weight:0,a=(n?.96:t?2.18+this.nestSpeedBonus:1.9+this.nestSpeedBonus)*(1-i)*e;p=this.moveVec.x*a,m=this.moveVec.z*a}}let h=p!==0||m!==0?15:13;this.velX+=(p-this.velX)*Math.min(1,e*h),this.velZ+=(m-this.velZ)*Math.min(1,e*h),this.resolveOverlapIfStuck(o,.085);let g=this.footPosition.x,_=this.footPosition.z;if(Math.hypot(this.velX,this.velZ)>.01){let{blockedX:t,blockedZ:n}=this.tryMoveHorizontal(this.velX*e,this.velZ*e,o);t&&(this.velX*=.2),n&&(this.velZ*=.2)}let v=Math.hypot(this.footPosition.x-g,this.footPosition.z-_),y=e>1e-4&&v>6e-4?Math.min(3.2,v/e):0;this.actualMoveSpeed+=(y-this.actualMoveSpeed)*Math.min(1,e*(y===0?22:14)),this.actualMoveSpeed<.03&&(this.actualMoveSpeed=0);let b=this.actualMoveSpeed>.08,x=this.actualMoveSpeed/1.9;if(b){n||(u=(t?2.4:1.75)*(1-this.nestStealthBonus));let r=this.footPosition.x-g,i=this.footPosition.z-_,a=(Math.hypot(r,i)>8e-4?Math.atan2(r,i):Math.atan2(this.velX,this.velZ))-this.modelYaw;for(;a>Math.PI;)a-=Math.PI*2;for(;a<-Math.PI;)a+=Math.PI*2;d=a,this.modelYaw+=a*Math.min(1,e*13)}else this.viewMode===`FIRST_PERSON`&&(this.camera.getWorldDirection(this.forwardVec),this.modelYaw=Math.atan2(this.forwardVec.x,this.forwardVec.z));let S=this.footPosition.y;this.velocityY-=this.gravity*e;let C=this.footPosition.y+this.velocityY*e,w=this.computeSupportHeight(this.footPosition.x,this.footPosition.z,S),T=this.computeCeilingHeight(this.footPosition.x,this.footPosition.z,S);if(C+o>T&&(C=Math.max(w,T-o),this.velocityY>0&&(this.velocityY=0)),C<=w)C=w,this.velocityY=0,this.isGrounded=!0;else{let e=this.sampleRampHeight(this.footPosition.x,this.footPosition.z);this.isGrounded&&e!==null&&Math.abs(S-e)<.1&&this.velocityY<=0?(C=e,this.velocityY=0,this.isGrounded=!0):this.isGrounded=!1}this.footPosition.y=C;let E=!this.wasGroundedPrevFrame&&this.isGrounded;E&&this.resolveOverlapIfStuck(o,.085),this.wasGroundedPrevFrame=this.isGrounded,!this.isGrounded&&!n&&(u=Math.max(u,1.35*(1-this.nestStealthBonus)));let D=0;if(b&&this.isGrounded&&!this.stuckTrapId){let r=n?7.5:t?16.5:13;this.bobPhase+=e*r,D=Math.sin(this.bobPhase)*(n?.003:.0085),this.stepSoundTimer-=e,this.stepSoundTimer<=0&&($.playFootstep(n),this.stepSoundTimer=t?.19:.25)}else this.stepSoundTimer=.05;let O=this.findCurrentCoverZone(),k=this.computeCeilingHeight(this.footPosition.x,this.footPosition.z,this.footPosition.y),A=O!==null||k<.17,j=O!==null&&!this.wasInCover;this.wasInCover=O!==null;let M=this.footPosition.z<-3.14&&this.footPosition.z>-3.32;this.ratModel.root.position.copy(this.footPosition),this.ratModel.root.rotation.order=`YXZ`,this.ratModel.root.rotation.set(0,this.modelYaw,0),f.animate(e,this.elapsed,x,n,this.isGrounded,this.velocityY,d,!1,A);let N=this.camera.rotation.y-this.prevCameraYaw;for(;N>Math.PI;)N-=Math.PI*2;for(;N<-Math.PI;)N+=Math.PI*2;this.prevCameraYaw=this.camera.rotation.y;let P=e>.001?N/e:0,ee=t?H.clamp(-P*.012,-.022,.022):0;return this.currentCamRoll+=(ee-this.currentCamRoll)*Math.min(1,e*10),this.camera.rotation.order=`YXZ`,this.camera.rotation.z=this.currentCamRoll,this.updateCameraTransform(e,D,A,n,k),{position:this.footPosition.clone(),isSneaking:n,isGrounded:this.isGrounded,isMoving:b,speedRatio:x,noiseRadius:u,bobPhase:this.bobPhase,coverZone:O,stuckInGlue:this.stuckTrapId!==null,glueEscapeProgress:this.glueEscapeProgress,carriedItem:this.carriedItem,viewMode:this.viewMode,isRestingInChair:!1,isSleepingInBed:!1,isPlayingGuitar:!1,justLanded:E,inTunnel:M,justEnteredCover:j,isAimingDecoy:this.decoyAiming}}updateCameraTransform(e,t,n,r,i){let a=this.apartment.worldBounds;if(this.viewMode===`FIRST_PERSON`){this.ratModel.root.visible=!1;let e=this.footPosition.y+this.currentEyeHeight+t,n=Math.max(this.footPosition.y+.025,Math.min(e,i-.03)),r=H.clamp(this.footPosition.x,a.minX+.05,a.maxX-.05),o=H.clamp(this.footPosition.z,a.minZ+.05,a.maxZ-.05);this.camera.position.set(r,n,o);return}let o=n||r,s=this.footPosition.y+(o?.065:.12),c=new W(this.footPosition.x,s,this.footPosition.z);this.camera.getWorldDirection(this.camBackDir),this.camBackDir.negate().normalize();let l=o?.34:.56,u=o?.01:.11,d=this.computeSafeCameraDistance(c,this.camBackDir,l,u);this.lastSafeCamDist=d,d<this.currentCamDist?this.currentCamDist=d:this.currentCamDist+=(d-this.currentCamDist)*Math.min(1,e*14),this.ratModel.root.visible=this.currentCamDist>=.13;let f=c.x+this.camBackDir.x*this.currentCamDist,p=Math.max(.04,c.y+this.camBackDir.y*this.currentCamDist+u*(this.currentCamDist/l)),m=c.z+this.camBackDir.z*this.currentCamDist;this.camera.position.set(f,p,m)}computeSafeCameraDistance(e,t,n,r,i){let a=.02,o=.045,s=.018,c=this.apartment.worldBounds;this.camRightVec.crossVectors(Tn.DEFAULT_UP,t),this.camRightVec.lengthSq()<1e-5?this.camRightVec.set(1,0,0):this.camRightVec.normalize(),this.camUpVec.crossVectors(t,this.camRightVec).normalize();let l=[[0,0],[o,o],[-.045,o],[o,-.045],[-.045,-.045]];for(let o=1;o<=16;o++){let u=o/16,d=n*u,f=e.x+t.x*d,p=Math.max(.04,e.y+t.y*d+r*u),m=e.z+t.z*d;for(let[e,t]of l){let r=f+this.camRightVec.x*e+this.camUpVec.x*t,l=p+this.camRightVec.y*e+this.camUpVec.y*t,u=m+this.camRightVec.z*e+this.camUpVec.z*t;if(r<c.minX+s||r>c.maxX-s||u<c.minZ+s||u>c.maxZ-s||l<.02||l>2.55||u<-3.28&&l>1.13)return Math.max(a,n*((o-1)/16));for(let e of this.apartment.colliders)if(!(i&&e.id===i)&&r>e.box.min.x-s&&r<e.box.max.x+s&&l>e.box.min.y-s&&l<e.box.max.y+s&&u>e.box.min.z-s&&u<e.box.max.z+s)return Math.max(a,n*((o-1)/16))}}return n}resolveOverlapIfStuck(e,t){if(!this.collidesHorizontally(this.footPosition.x,this.footPosition.y,this.footPosition.z,e,t))return;let n=this.apartment.worldBounds;for(let r of[.03,.06,.1,.16,.24,.34])for(let i=0;i<16;i++){let a=i/16*Math.PI*2,o=H.clamp(this.footPosition.x+Math.cos(a)*r,n.minX+this.ratRadius,n.maxX-this.ratRadius),s=H.clamp(this.footPosition.z+Math.sin(a)*r,n.minZ+this.ratRadius,n.maxZ-this.ratRadius);if(!this.collidesHorizontally(o,this.footPosition.y,s,e,t)){this.footPosition.x=o,this.footPosition.z=s;return}}}tryMoveHorizontal(e,t,n){let r=this.apartment.worldBounds,i=.085,a=Math.max(1,Math.ceil(Math.hypot(e,t)/.025)),o=e/a,s=t/a,c=!1,l=!1;for(let e=0;e<a;e++){let e=!1,t=H.clamp(this.footPosition.x+o,r.minX+this.ratRadius,r.maxX-this.ratRadius);Math.abs(o)>1e-6&&(this.collidesHorizontally(t,this.footPosition.y,this.footPosition.z,n,i)?c=!0:(this.footPosition.x=t,e=!0));let a=H.clamp(this.footPosition.z+s,r.minZ+this.ratRadius,r.maxZ-this.ratRadius);if(Math.abs(s)>1e-6&&(this.collidesHorizontally(this.footPosition.x,this.footPosition.y,a,n,i)?l=!0:(this.footPosition.z=a,e=!0)),!e&&(Math.abs(o)>1e-5||Math.abs(s)>1e-5)){let e=Math.hypot(o,s),t=-s/e*.018,a=o/e*.018;for(let e of[1,-1]){let u=H.clamp(this.footPosition.x+o+t*e,r.minX+this.ratRadius,r.maxX-this.ratRadius),d=H.clamp(this.footPosition.z+s+a*e,r.minZ+this.ratRadius,r.maxZ-this.ratRadius);if(!this.collidesHorizontally(u,this.footPosition.y,d,n,i)){this.footPosition.x=u,this.footPosition.z=d,c=!1,l=!1;break}}}let u=this.sampleRampHeight(this.footPosition.x,this.footPosition.z);u!==null&&u>this.footPosition.y&&u-this.footPosition.y<=.14&&(this.footPosition.y=u)}return{blockedX:c,blockedZ:l}}collidesHorizontally(e,t,n,r,i){let a=this.ratRadius,o=t+.01,s=t+r;for(let r of this.apartment.colliders){let c=r.box;if(!(e+a<=c.min.x||e-a>=c.max.x)&&!(n+a<=c.min.z||n-a>=c.max.z)&&!(s<=c.min.y+.005)&&!(o>=c.max.y-.005)&&!(r.walkableTop&&c.max.y-t<=i))return!0}return!1}sampleRampHeight(e,t){let n=null;for(let r of this.apartment.ramps){if(e<r.minX||e>r.maxX||t<r.minZ||t>r.maxZ)continue;let i=r.axis===`x`?e:t,a=H.clamp((i-r.startCoord)/(r.endCoord-r.startCoord),0,1),o=H.lerp(r.startY,r.endY,a);(n===null||o>n)&&(n=o)}return n}computeSupportHeight(e,t,n){let r=0,i=this.ratRadius*.9,a=this.sampleRampHeight(e,t);a!==null&&a<=n+.14&&(r=Math.max(r,a));for(let a of this.apartment.colliders){if(!a.walkableTop)continue;let o=a.box;e+i<=o.min.x||e-i>=o.max.x||t+i<=o.min.z||t-i>=o.max.z||o.max.y<=n+.1&&(r=Math.max(r,o.max.y))}return r}computeCeilingHeight(e,t,n){let r=2.55;t<-3.28&&(r=Math.min(r,1.18));let i=this.ratRadius*.8;for(let a of this.apartment.colliders){let o=a.box;e+i<=o.min.x||e-i>=o.max.x||t+i<=o.min.z||t-i>=o.max.z||o.min.y>=n+.04&&(r=Math.min(r,o.min.y))}return r}findCurrentCoverZone(){let e=this.footPosition;for(let t of this.apartment.coverZones)if(t.box.containsPoint(new W(e.x,e.y+.05,e.z)))return t;return null}},Od=class{root=new G;bodyRoot=new G;rumpPivot=new G;chestPivot=new G;neckPivot=new G;headPivot=new G;earLeftPivot=new G;earRightPivot=new G;bellPivot=new G;whiskerLeft=new G;whiskerRight=new G;legs=[];tailBones=[];openEyesGroup=new G;closedEyesGroup=new G;pupils=[];fierceBrowLeft;fierceBrowRight;gaitPhase=0;sitBlend=0;stretchBlend=0;stalkBlend=0;gallopBlend=0;sleepBlend=0;investigateBlend=0;playBlend=0;scratchBlend=0;sunbatheBlend=0;affectionBlend=0;currentHeadYaw=0;currentHeadPitch=0;blinkTimer=3.1;blinkDur=0;constructor(){this.root.add(this.bodyRoot),this.bodyRoot.add(this.rumpPivot);let e=Y(`#f19e4a`),t=Y(`#c75f1f`),n=Y(`#fcf3de`),r=Y(`#f39ea4`),i=Y(`#26a68c`),a=Y(`#1c7d69`),o=Y(`#f7c948`,{emissive:`#b57f00`,emissiveIntensity:.22}),s=Y(`#ffe17d`,{emissive:`#d49a00`,emissiveIntensity:.28}),c=new si({color:0xf7ca44}),l=new si({color:2299668}),u=new si({color:0xffffff});this.rumpPivot.position.set(0,.27,-.11);let d=new K(new q(.176,36,26),e);d.scale.set(.98,.84,1.12),d.castShadow=!0,d.receiveShadow=!0,X(d,.0065,`#231714`),this.rumpPivot.add(d),[-.075,.015,.1].forEach((e,n)=>{let r=new K(new Do(.156-n*.004,.014,14,40,Math.PI*.82),t);r.position.set(0,.006,e),r.rotation.z=Math.PI*.09,this.rumpPivot.add(r)});let f=new K(new q(.138,30,22),n);f.scale.set(.84,.65,1),f.position.set(0,-.05,.02),this.rumpPivot.add(f),this.chestPivot.position.set(0,.01,.15),this.rumpPivot.add(this.chestPivot);let p=new K(new q(.164,36,26),e);p.scale.set(.94,.88,1.14),p.position.set(0,0,.09),p.castShadow=!0,p.receiveShadow=!0,X(p,.0062,`#231714`),this.chestPivot.add(p),[.03,.12].forEach(e=>{let n=new K(new Do(.148,.0135,14,40,Math.PI*.8),t);n.position.set(0,.006,e),n.rotation.z=Math.PI*.1,this.chestPivot.add(n)});let m=new K(new q(.132,32,24),n);m.scale.set(.94,.92,.82),m.position.set(0,-.028,.19),X(m,.005,`#231714`),this.chestPivot.add(m);let h=new K(new Do(.124,.022,16,42),i);h.position.set(0,.048,.212),h.rotation.x=Math.PI/2-.52,X(h,.0044,`#1a1423`),this.chestPivot.add(h);let g=new K(new Do(.129,.007,10,40),a);g.position.set(0,.042,.218),g.rotation.x=Math.PI/2-.52,this.chestPivot.add(g),this.bellPivot.position.set(0,-.014,.312);let _=new K(new Do(.015,.004,10,20),s);_.position.set(0,.041,-.002),_.rotation.y=Math.PI/2,this.bellPivot.add(_);let v=new K(new q(.041,28,22),o);X(v,.0038,`#1a1423`),this.bellPivot.add(v);let y=new K(new Do(.0405,.0045,10,30),s);y.rotation.x=Math.PI/2,this.bellPivot.add(y);let b=new K(new q(.012,14,10),u);b.scale.set(1.2,.75,.55),b.position.set(-.014,.018,.032),this.bellPivot.add(b);let x=new K(new q(.0115,14,10),l);x.position.set(0,-.016,.0345),this.bellPivot.add(x);let S=new K(new q(.0095,14,12),s);S.position.set(0,-.036,.012),X(S,.0018,`#1a1423`),this.bellPivot.add(S),this.chestPivot.add(this.bellPivot),this.neckPivot.position.set(0,.086,.228),this.chestPivot.add(this.neckPivot),this.headPivot.position.set(0,.04,.055),this.neckPivot.add(this.headPivot);let C=new K(new q(.16,36,26),e);C.scale.set(1.16,.94,.98),C.castShadow=!0,X(C,.0062,`#231714`),this.headPivot.add(C),[new pa([new W(0,.135,.095),new W(0,.108,.132),new W(0,.075,.146)]),new pa([new W(-.048,.125,.092),new W(-.038,.1,.128),new W(-.028,.075,.142)]),new pa([new W(.048,.125,.092),new W(.038,.1,.128),new W(.028,.075,.142)])].forEach(e=>{let n=new K(new Oo(e,16,.009,10,!1),t);this.headPivot.add(n)}),[-1,1].forEach(n=>{let r=new K(new q(.08,28,20),e);r.scale.set(1.18,.78,.88),r.position.set(n*.128,-.036,.042),X(r,.0046,`#231714`),this.headPivot.add(r),[-.016,-.044].forEach(e=>{let r=new K(new Oo(new pa([new W(n*.144,e+.004,.105),new W(n*.18,e,.072),new W(n*.19,e-.005,.035)]),14,.0075,8,!1),t);this.headPivot.add(r)})}),[-1,1].forEach(e=>{let t=new K(new q(.046,28,20),n);t.scale.set(1.12,.84,.94),t.position.set(e*.038,-.048,.144),X(t,.0036,`#231714`),this.headPivot.add(t);let r=new K(new Oo(new pa([new W(0,-.042,.184),new W(e*.018,-.072,.178),new W(e*.056,-.064,.164),new W(e*.078,-.048,.146)]),20,.0045,10,!1),l);this.headPivot.add(r)});let w=new K(new q(.038,24,18),n);w.scale.set(1.15,.65,.85),w.position.set(0,-.088,.128),X(w,.0034,`#231714`),this.headPivot.add(w);let T=new Pa;T.moveTo(0,-.016),T.quadraticCurveTo(.022,.004,.019,.013),T.quadraticCurveTo(0,.018,-.019,.013),T.quadraticCurveTo(-.022,.004,0,-.016);let E=new yo(T,{depth:.01,bevelEnabled:!0,bevelThickness:.007,bevelSize:.005,bevelSegments:6,curveSegments:16});E.center();let D=new K(E,r);D.position.set(0,-.019,.178),X(D,.0028,`#231714`),this.headPivot.add(D),this.whiskerLeft.position.set(-.068,-.046,.148),this.whiskerRight.position.set(.068,-.046,.148),this.headPivot.add(this.whiskerLeft,this.whiskerRight);let O=(e,t)=>{[new pa([new W(0,.012,0),new W(e*.072,.028,.006),new W(e*.155,.045,-.026)]),new pa([new W(0,0,0),new W(e*.086,.002,.008),new W(e*.175,-.008,-.03)]),new pa([new W(0,-.012,0),new W(e*.07,-.028,.004),new W(e*.145,-.052,-.032)])].forEach(e=>{let n=new K(new Oo(e,20,.0032,8,!1),l);t.add(n)})};O(-1,this.whiskerLeft),O(1,this.whiskerRight);let k=new Pa;k.moveTo(-.062,0),k.quadraticCurveTo(-.064,.078,-.014,.135),k.quadraticCurveTo(0,.152,.014,.135),k.quadraticCurveTo(.064,.078,.062,0),k.quadraticCurveTo(0,-.012,-.062,0);let A=new yo(k,{depth:.018,bevelEnabled:!0,bevelThickness:.016,bevelSize:.012,bevelSegments:8,curveSegments:24});A.translate(0,0,-.009);let j=new Pa;j.moveTo(-.038,.01),j.quadraticCurveTo(-.04,.062,-.008,.105),j.quadraticCurveTo(0,.116,.008,.105),j.quadraticCurveTo(.04,.062,.038,.01),j.quadraticCurveTo(0,.002,-.038,.01);let M=new yo(j,{depth:.006,bevelEnabled:!0,bevelThickness:.005,bevelSize:.004,bevelSegments:5,curveSegments:20}),N=t=>{let i=new G;i.position.set(t*.112,.095,-.006),i.rotation.z=-t*.24,i.rotation.y=t*.14,i.rotation.x=.08;let a=new K(A,e);a.castShadow=!0,X(a,.0045,`#231714`),i.add(a);let o=new K(M,r);o.position.set(0,.002,.018),i.add(o);let s=new K(new q(.022,18,14),n);return s.scale.set(1.2,.72,.52),s.position.set(-t*.016,.022,.028),i.add(s),i};this.earLeftPivot=N(-1),this.earRightPivot=N(1),this.headPivot.add(this.earLeftPivot,this.earRightPivot),[-1,1].forEach(e=>{let t=new G;t.position.set(e*.068,.028,.133),t.rotation.y=e*.24;let n=new K(new q(.038,28,20),c);n.scale.set(1.08,1.14,.52),X(n,.0038,`#231714`),t.add(n);let r=new K(new q(.02,22,16),l);r.scale.set(.54,1.32,.5),r.position.set(0,0,.0145),t.add(r),this.pupils.push(r);let i=new K(new q(.0095,14,10),u);i.position.set(e*.011,.014,.0225),t.add(i);let a=new K(new q(.0045,12,8),u);a.position.set(-e*.009,-.011,.0215),t.add(a),this.openEyesGroup.add(t);let o=new K(new Oo(new pa([new W(e*.034,.025,.155),new W(e*.068,.015,.162),new W(e*.1,.028,.145)]),18,.0052,10,!1),l);this.closedEyesGroup.add(o)}),this.fierceBrowLeft=new K(new qi(.0082,.056,8,14),l),this.fierceBrowLeft.position.set(-.068,.072,.146),this.fierceBrowLeft.rotation.z=Math.PI/2-.34,this.fierceBrowLeft.visible=!1,this.fierceBrowRight=new K(new qi(.0082,.056,8,14),l),this.fierceBrowRight.position.set(.068,.072,.146),this.fierceBrowRight.rotation.z=Math.PI/2+.34,this.fierceBrowRight.visible=!1,this.openEyesGroup.add(this.fierceBrowLeft,this.fierceBrowRight),this.closedEyesGroup.visible=!1,this.headPivot.add(this.openEyesGroup,this.closedEyesGroup);let P=(r,i)=>{let a=new G;r?(a.position.set(i*.108,-.03,.125),this.chestPivot.add(a)):(a.position.set(i*.122,-.025,-.055),this.rumpPivot.add(a));let o=new K(new qi(r?.044:.056,r?.085:.078,12,24),e);o.position.y=-.052,o.castShadow=!0,X(o,.0042,`#231714`),a.add(o);let s=new K(new Do(r?.0435:.0545,.007,10,24),t);s.rotation.x=Math.PI/2,s.position.y=-.055,a.add(s);let c=new G;c.position.set(0,-.105,0);let l=new K(new qi(.035,.07,12,22),e);l.position.y=-.042,l.castShadow=!0,X(l,.0038,`#231714`),c.add(l);let u=new G;u.position.set(0,-.095,.012);let d=new K(new q(.042,26,18),n);return d.scale.set(.95,.62,1.15),X(d,.0036,`#231714`),u.add(d),[-.022,0,.022].forEach((e,t)=>{let r=new K(new q(.017,18,14),n);r.position.set(e,-.006,.038+(t===1?.006:0)),X(r,.0024,`#231714`),u.add(r)}),c.add(u),a.add(c),{hip:a,knee:c,paw:u,isFront:r,side:i}};this.legs.push(P(!0,-1),P(!0,1),P(!1,-1),P(!1,1));let ee=this.rumpPivot,F=[.095,.095,.09,.085,.075];F.forEach((r,i)=>{let a=new G;i===0?(a.position.set(0,.052,-.185),a.rotation.x=-.6):a.position.set(0,F[i-1]*.9,0);let o=.036-i*.003,s=i===F.length-1?n:i%2==1?t:e,c=new K(new qi(o,r*.72,12,22),s);c.position.y=r*.44,c.castShadow=!0,X(c,.0036,`#231714`),a.add(c),ee.add(a),ee=a,this.tailBones.push(a)})}animate(e,t,n,r,i,a,o=0){let s=Math.min(1,e*6.5);this.sitBlend+=(+(n===`SIT`)-this.sitBlend)*s,this.stretchBlend+=(+(n===`STRETCH`)-this.stretchBlend)*Math.min(1,e*4.5),this.stalkBlend+=(+(n===`STALK`)-this.stalkBlend)*Math.min(1,e*7.5),this.gallopBlend+=(+(n===`GALLOP`)-this.gallopBlend)*Math.min(1,e*8),this.sleepBlend+=(+(n===`SLEEP`)-this.sleepBlend)*Math.min(1,e*4.2),this.investigateBlend+=(+(n===`INVESTIGATE`)-this.investigateBlend)*Math.min(1,e*7),this.playBlend+=(+(n===`PLAY`)-this.playBlend)*Math.min(1,e*7.5),this.scratchBlend+=(+(n===`SCRATCH`)-this.scratchBlend)*Math.min(1,e*6.5),this.sunbatheBlend+=(+(n===`SUNBATHE`)-this.sunbatheBlend)*Math.min(1,e*4.2),this.affectionBlend+=(+(n===`AFFECTION`)-this.affectionBlend)*Math.min(1,e*5.2),this.blinkTimer-=e,this.blinkTimer<=0&&(this.blinkDur=.13,this.blinkTimer=2.8+Math.random()*3);let c=this.blinkDur>0;c&&(this.blinkDur-=e);let l=this.sleepBlend>.5||this.sunbatheBlend>.45||this.affectionBlend>.45||this.stretchBlend>.65||c;this.openEyesGroup.visible=!l,this.closedEyesGroup.visible=l,this.fierceBrowLeft.visible=this.gallopBlend>.35,this.fierceBrowRight.visible=this.gallopBlend>.35;let u=Math.max(this.stalkBlend,this.gallopBlend),d=H.lerp(.52,1.08,u),f=H.lerp(1.3,1.18,u);d=H.lerp(d,.88,this.investigateBlend),f=H.lerp(f,1.24,this.investigateBlend),d=H.lerp(d,1.32,Math.max(this.playBlend,this.scratchBlend)),f=H.lerp(f,1.3,Math.max(this.playBlend,this.scratchBlend)),this.pupils.forEach(e=>e.scale.set(d,f,.5));let p=Math.max(0,1-this.sitBlend-this.sleepBlend-this.stretchBlend-this.playBlend-this.scratchBlend-this.sunbatheBlend-this.affectionBlend),m=r*p;this.gaitPhase+=e*(m*(8.5+this.gallopBlend*3.8+this.investigateBlend*2));let h=Math.sin(this.gaitPhase)*Math.min(1,m)*(1-this.gallopBlend),g=Math.sin(this.gaitPhase)*this.gallopBlend,_=Math.max(0,Math.sin(this.gaitPhase-.6))*.075*this.gallopBlend*Math.min(1,m),v=Math.sin(t*14)*.14*this.stalkBlend,y=Math.sin(t*6.5)*.012*this.playBlend,b=Math.max(this.sleepBlend,this.sunbatheBlend,this.affectionBlend),x=Math.sin(t*(b>.5?2.1:3.2))*(b>.5?.016:.008);this.bodyRoot.rotation.z=0,this.bodyRoot.position.y=0;let S=this.sunbatheBlend*(1.52+Math.sin(t*1.1)*.09)+this.affectionBlend*(2.42+Math.sin(t*3.4)*.34),C=.27+_+Math.abs(Math.sin(this.gaitPhase))*(.016+this.investigateBlend*.006)*Math.min(1,m)*(1-this.gallopBlend)-this.sitBlend*.078-this.sleepBlend*.102-this.sunbatheBlend*.098-this.affectionBlend*.096-this.stalkBlend*.045-this.playBlend*.022-this.scratchBlend*.032+this.stretchBlend*.072;this.rumpPivot.position.set(0,C,-.11),this.rumpPivot.rotation.set(-this.sitBlend*.45-this.scratchBlend*.48+this.stretchBlend*.58-this.stalkBlend*.18+this.playBlend*.18+g*.24,h*.1+v+Math.sin(t*4.5)*.08*this.playBlend+Math.sin(t*7.5)*.03*this.scratchBlend,h*.07+H.clamp(-o*.22,-.22,.22)+S);let w=1+this.gallopBlend*.06+x*.5;this.bodyRoot.scale.set(w*(1+b*.07),1-b*.02+x*.35,1-this.sleepBlend*.05),this.chestPivot.position.set(0,.01+this.sitBlend*.052+this.scratchBlend*.095-this.stretchBlend*.082-this.stalkBlend*.05-this.playBlend*.052+y,.15-this.sitBlend*.035+this.stretchBlend*.07+this.playBlend*.02+this.scratchBlend*.035),this.chestPivot.rotation.set(this.sitBlend*.32-this.scratchBlend*.22-this.stretchBlend*.4+this.stalkBlend*.28+this.playBlend*.28-g*.34,-h*.12+H.clamp(i*.22,-.22,.22),-h*.08);let T=H.clamp(i,-.78,.78)*(1-b)+this.sleepBlend*.38+this.sunbatheBlend*(.28+Math.sin(t*.9)*.12)+this.affectionBlend*Math.sin(t*2.8)*.38,E=H.clamp(a,-.32,.42)*(1-b)+this.sleepBlend*.3+this.sunbatheBlend*-.18+this.affectionBlend*-.26+this.sitBlend*.36+this.scratchBlend*.14-this.stretchBlend*.38+this.playBlend*(.22+Math.sin(t*8.2)*.14);this.currentHeadYaw+=(T-this.currentHeadYaw)*Math.min(1,e*8.5),this.currentHeadPitch+=(E-this.currentHeadPitch)*Math.min(1,e*8.5),this.neckPivot.rotation.set(this.currentHeadPitch*.45,this.currentHeadYaw*.45,0);let D=this.investigateBlend*.24+this.playBlend*Math.sin(t*3.8)*.18+this.affectionBlend*Math.sin(t*3.4)*.32;this.headPivot.rotation.set(this.currentHeadPitch*.55,this.currentHeadYaw*.55,D+this.stalkBlend*Math.sin(t*2.4)*.12+this.sitBlend*Math.sin(t*1.4)*.08);let O=this.gallopBlend*.42-(this.investigateBlend+this.playBlend+this.scratchBlend)*.1,k=.08-(this.investigateBlend*.28+this.playBlend*.22+this.scratchBlend*.2),A=Math.sin(t*3.7)>.92?.22:0,j=Math.sin(t*2.9+1.4)>.93?.2:0;this.earLeftPivot.rotation.set(k,.14+A-this.stalkBlend*.18,.24+O),this.earRightPivot.rotation.set(k,-.14-j+this.stalkBlend*.18,-(.24+O));let M=Math.sin(t*(6+u*14+this.playBlend*10+this.scratchBlend*12))*(.04+u*.06+this.playBlend*.04);this.whiskerLeft.rotation.y=M,this.whiskerRight.rotation.y=-M,this.bellPivot.rotation.z=Math.sin(this.gaitPhase)*.34*Math.min(1.3,m)+Math.sin(t*8.5)*.2*this.playBlend+Math.sin(t*16)*.22*this.scratchBlend+Math.sin(t*2.6)*.04,this.bellPivot.rotation.x=this.gallopBlend*.28+this.sitBlend*.45+this.playBlend*.24;for(let e of this.legs){let n=e.isFront?e.side===-1?0:Math.PI:e.side===-1?Math.PI*.55:Math.PI*1.55,r=e.isFront?e.side===-1?0:.28:e.side===-1?Math.PI:Math.PI+.28,i=this.gaitPhase+H.lerp(n,r,this.gallopBlend),a=Math.min(1.25,m)*(.52+this.gallopBlend*.38),o=Math.sin(i)*a,s=Math.max(0,Math.cos(i))*a,c=e.isFront?-s*.95:s*.85,l=e.isFront?s*.45:-s*.35,u=e.isFront?.24:-1.08,d=e.isFront?-.18:1.54,f=e.isFront?-1.25:.2,h=e.isFront?.12:-.15,g=e.isFront?-.35+o*.5:.28+o*.5,_=e.isFront?.65:-.58,v=e.isFront?1.15:-1.25,y=e.isFront?-2.05:2.2,b=Math.max(0,Math.sin(t*9.5+(e.side===-1?0:Math.PI))),x=e.isFront?-.52-b*.48:.22,S=e.isFront?.55+b*.35:-.36,C=Math.sin(t*16+(e.side===-1?0:Math.PI)),w=e.isFront?-1.06+C*.24:.36,T=e.isFront?.14-C*.14:.22,E=e.isFront?-.45+Math.sin(t*1.4)*.08:.32,D=e.isFront?.65:-.42,O=Math.sin(t*7.8+(e.side===-1?0:Math.PI)),k=e.isFront?-.82+O*.34:-.45-O*.22,A=e.isFront?.85-O*.24:.72+O*.2,j=o,M=c;j=H.lerp(j,g,this.stalkBlend),M=H.lerp(M,_,this.stalkBlend),j=H.lerp(j,x,this.playBlend),M=H.lerp(M,S,this.playBlend),j=H.lerp(j,w,this.scratchBlend),M=H.lerp(M,T,this.scratchBlend),j=H.lerp(j,u,this.sitBlend),M=H.lerp(M,d,this.sitBlend),j=H.lerp(j,f,this.stretchBlend),M=H.lerp(M,h,this.stretchBlend),j=H.lerp(j,E,this.sunbatheBlend),M=H.lerp(M,D,this.sunbatheBlend),j=H.lerp(j,k,this.affectionBlend),M=H.lerp(M,A,this.affectionBlend),j=H.lerp(j,v,this.sleepBlend),M=H.lerp(M,y,this.sleepBlend),e.hip.rotation.x=j,e.knee.rotation.x=M,e.paw.rotation.x=l*p+(e.isFront?b*.35*this.playBlend+C*.4*this.scratchBlend+O*.32*this.affectionBlend:0)}let N=2.4+this.stalkBlend*6.2+this.gallopBlend*5+this.playBlend*8.2+this.scratchBlend*6.5+this.affectionBlend*5.2+this.investigateBlend*2.4-this.sunbatheBlend*1.1;this.tailBones.forEach((e,n)=>{let r=(n+1)/this.tailBones.length,i=(.14+this.stalkBlend*.22*r+this.gallopBlend*.12+this.playBlend*.3*r+this.affectionBlend*.28*r+this.sunbatheBlend*.16*r)*(1-this.sleepBlend*.8),a=Math.sin(t*N-n*.7)*i,o=this.sitBlend*(.26+n*.12)+this.sleepBlend*(.38+n*.14);e.rotation.z=a+o;let s=n===0?-.45:n===1?.24:n===2?.26:n===3?.18:-.32,c=n===0?-1.15:n===1?.12:.08,l=n===0?-1.05:n===1?.15:.1,u=n===0?-.1:.06,d=n===0?-.22:.16,f=n===0?-1.35:.16,p=n===0?-.85:.12,m=n===0?-.3:n>=3?.34:.18,h=n===0?-.25:n===1?.18:n===2?.22:n===3?.28:.32,g=n===0?-.35:n===1?.2:n===2?.24:.18,_=s;_=H.lerp(_,h,this.investigateBlend),_=H.lerp(_,g,this.playBlend),_=H.lerp(_,d,this.scratchBlend),_=H.lerp(_,c,this.stalkBlend),_=H.lerp(_,l,this.gallopBlend),_=H.lerp(_,u,this.stretchBlend),_=H.lerp(_,p,this.sunbatheBlend),_=H.lerp(_,m,this.affectionBlend),_=H.lerp(_,f,this.sleepBlend),e.rotation.x=_})}},kd=class{root=new G;catModel;dustPuffs=[];visionMesh;visionOutline;statusSprite;statusCanvas;statusTex;apartment;state=`PATROL`;patrolSub=`WALKING`;patrolSubTimer=0;lifeGoal=`STROLL`;lastLifeGoal=`STROLL`;strollStepsRemaining=2;chaseInterest=.62;moodPhase=Math.random()*Math.PI*2;alertMeter=0;stateTimer=0;currentSpeed=0;actualAnimSpeed=0;lastKnownTarget=new W(.8,0,-1.2);waypointIndex=0;dustTimer=0;lastBadgeText=``;isWindingUpPounce=!1;pounceWindupTimer=0;activeDistraction=null;pendingJustInvestigated=!1;investigateElapsed=0;investigateStuckCount=0;lastRatPos=new W(-1.65,0,-2.65);lastRatInCover=!1;stuckTimer=0;stuckCheckPos=new W(.95,0,-1.4);avoidBiasSide=1;avoidBiasLockTimer=0;nudgeCooldown=0;chaseProgressTimer=0;chaseBestDist=1/0;chaseGiveUpCooldown=0;unreachableStareTimer=0;shelfHopIndex=0;shelfHopProgress=0;shelfHopFrom=new W;shelfHopTo=new W;shelfHopDir=null;bodyRadius=.22;headRadius=.21;headOffset=.22;visionRange=2.65;visionAngleDeg=72;waypoints=[new W(1.15,0,-1.4),new W(2.25,0,-2.05),new W(2.45,0,-1.38),new W(1.05,0,-1.25),new W(.28,0,-.95),new W(-.48,0,-.35),new W(-.52,0,1.05),new W(-.58,0,2.08),new W(-1.45,0,2.22),new W(-.58,0,2.08),new W(-.52,0,1.05),new W(-.55,0,-2.15),new W(-2.15,0,-2.25),new W(-.55,0,-2.15),new W(-.48,0,-1.05),new W(.28,0,-1.05)];constructor(e,t){this.apartment=t,this.catModel=new Od,this.root.add(this.catModel.root);let n=H.degToRad(this.visionAngleDeg/2),r=new Ji(this.visionRange,30,-n,n*2),i=new si({color:0xff3b5c,transparent:!0,opacity:.22,side:2,depthWrite:!1});this.visionMesh=new K(r,i),this.visionMesh.rotation.x=-Math.PI/2,this.visionMesh.rotation.z=-Math.PI/2,this.visionMesh.position.y=.016,this.root.add(this.visionMesh);let a=[new W(0,.02,0)];for(let e=0;e<=24;e++){let t=-n+e/24*(n*2);a.push(new W(Math.sin(t)*this.visionRange,.02,Math.cos(t)*this.visionRange))}a.push(new W(0,.02,0)),this.visionOutline=new Ii(new kr().setFromPoints(a),new Oi({color:0xff1e42,transparent:!0,opacity:.72})),this.root.add(this.visionOutline),this.statusCanvas=document.createElement(`canvas`),this.statusCanvas.width=128,this.statusCanvas.height=128,this.statusTex=new Hi(this.statusCanvas),this.statusSprite=new ei(new Br({map:this.statusTex,transparent:!0,depthTest:!1})),this.statusSprite.position.set(0,.98,.12),this.statusSprite.scale.set(.26,.26,1),this.root.add(this.statusSprite);for(let t=0;t<6;t++){let t=new K(new q(.075,8,6),Y(`#fff8e7`,{transparent:!0,opacity:.85}));t.visible=!1,e.add(t),this.dustPuffs.push(t)}this.resetForNight(),e.add(this.root),this.drawStatusBadge(``)}drawStatusBadge(e,t=`#ff595e`){if(this.lastBadgeText===e)return;this.lastBadgeText=e;let n=this.statusCanvas.getContext(`2d`);n.clearRect(0,0,128,128),e?(this.statusSprite.visible=!0,n.fillStyle=t,n.strokeStyle=`#1a1423`,n.lineWidth=8,n.beginPath(),n.arc(64,64,48,0,Math.PI*2),n.fill(),n.stroke(),n.fillStyle=`#ffffff`,n.font=`900 44px "Comic Sans MS", "PingFang SC", sans-serif`,n.textAlign=`center`,n.textBaseline=`middle`,n.fillText(e,64,66),this.statusTex.needsUpdate=!0):(this.statusSprite.visible=!1,this.statusTex.needsUpdate=!0)}resetForNight(){this.state=`PATROL`,this.patrolSub=`WALKING`,this.patrolSubTimer=0,this.lifeGoal=`GO_SCRATCH`,this.lastLifeGoal=`STROLL`,this.strollStepsRemaining=2,this.chaseInterest=.55,this.alertMeter=0,this.stateTimer=0,this.currentSpeed=0,this.actualAnimSpeed=0,this.waypointIndex=0,this.stuckTimer=0,this.avoidBiasLockTimer=0,this.nudgeCooldown=0,this.chaseProgressTimer=0,this.chaseBestDist=1/0,this.chaseGiveUpCooldown=0,this.unreachableStareTimer=0,this.shelfHopDir=null,this.shelfHopIndex=0,this.shelfHopProgress=0,this.isWindingUpPounce=!1,this.pounceWindupTimer=0,this.activeDistraction=null,this.pendingJustInvestigated=!1,this.investigateElapsed=0,this.investigateStuckCount=0,this.root.position.set(.95,0,-1.4),this.root.rotation.y=Math.PI*.4,this.stuckCheckPos.copy(this.root.position),this.drawStatusBadge(``)}getScratchContactPos(){return new W(this.apartment.catLifeSpots.scratchStandPos.x,0,-2.28)}forceBehaviorForDebug(e){let t=this.apartment.catLifeSpots;if(this.activeDistraction=null,this.isWindingUpPounce=!1,this.pounceWindupTimer=0,this.alertMeter=0,this.currentSpeed=0,this.actualAnimSpeed=0,this.state=e,this.patrolSub=`WALKING`,e===`SLEEPING`)this.root.position.set(t.bedPos.x,0,t.bedPos.z),this.root.rotation.y=.4,this.stateTimer=12,this.lifeGoal=`GO_BED`,this.drawStatusBadge(`Zzz`,`#457b9d`);else if(e===`SCRATCHING`){let e=this.getScratchContactPos();this.root.position.copy(e),this.root.rotation.y=t.scratchFaceYaw,this.stateTimer=10,this.lifeGoal=`GO_SCRATCH`,this.drawStatusBadge(`🐾`,`#f4a261`)}else if(e===`SUNBATHING`||e===`AFFECTION`)this.root.position.set(t.sunSpotPos.x,0,t.sunSpotPos.z),this.root.rotation.y=-.6,this.stateTimer=12,this.lifeGoal=`GO_SUNBATHE`,this.drawStatusBadge(e===`SUNBATHING`?`☀`:`♥`,e===`SUNBATHING`?`#ffb703`:`#ff758f`);else if(e===`STRETCHING`)this.root.position.set(-.55,0,-1.75),this.root.rotation.y=.25,this.stateTimer=8,this.lifeGoal=`STROLL`,this.drawStatusBadge(`~`,`#90be6d`);else if(e===`SHELF_LOUNGE`){let e=t.catRoomShelfRoute[t.catRoomShelfRoute.length-1];this.root.position.set(e.x,e.y+.032,e.z),this.root.rotation.y=.25,this.stateTimer=14,this.lifeGoal=`GO_CAT_ROOM_SHELVES`,this.shelfHopDir=null,this.drawStatusBadge(`Zzz`,`#9b5de5`)}else e===`PLAY`?(this.root.position.set(t.toyFishPos.x-.12,0,t.toyFishPos.z-.34),this.root.rotation.y=Math.atan2(t.toyFishPos.x-this.root.position.x,t.toyFishPos.z-this.root.position.z),this.stateTimer=10,this.lifeGoal=`GO_TOY_FISH`,this.drawStatusBadge(`🐟`,`#ff9f1c`)):(this.stateTimer=4,this.lifeGoal=`STROLL`,this.drawStatusBadge(``));let n={SLEEPING:`SLEEP`,SCRATCHING:`SCRATCH`,SUNBATHING:`SUNBATHE`,AFFECTION:`AFFECTION`,STRETCHING:`STRETCH`,PLAY:`PLAY`,SHELF_LOUNGE:`SLEEP`,ALERT:`STALK`,CHASE:`GALLOP`}[e]??`WALK`;for(let e=0;e<40;e++)this.catModel.animate(.05,1.2+e*.05,n,0,0,0,0);return this.updateVisionConeVisual(2.4),this.stuckCheckPos.copy(this.root.position),this.getStateSnapshot()}isChillLifeState(e){return e===`SLEEPING`||e===`SUNBATHING`||e===`AFFECTION`||e===`SCRATCHING`||e===`STRETCHING`||e===`SHELF_LOUNGE`}pickNextLifeGoal(){let e=[`GO_BED`,`GO_SCRATCH`,`GO_SUNBATHE`,`GO_TOY_FISH`,`GO_CAT_ROOM_PLAY`,`GO_CAT_ROOM_SHELVES`,`STROLL`].filter(e=>e!==this.lastLifeGoal),t=e[Math.floor(Math.random()*e.length)]??`STROLL`;this.lastLifeGoal=t,this.lifeGoal=t,this.strollStepsRemaining=2+Math.floor(Math.random()*2),t===`STROLL`&&this.pickNearestWaypoint()}getLifeGoalTarget(){let e=this.apartment.catLifeSpots;return this.lifeGoal===`GO_BED`?e.bedPos:this.lifeGoal===`GO_SCRATCH`?e.scratchStandPos:this.lifeGoal===`GO_SUNBATHE`?e.sunSpotPos:this.lifeGoal===`GO_TOY_FISH`?e.toyFishPos:this.lifeGoal===`GO_CAT_ROOM_PLAY`?e.catRoomToyPos:this.lifeGoal===`GO_CAT_ROOM_SHELVES`?e.catRoomShelfExit:this.waypoints[this.waypointIndex]}calmAndRetreat(e){this.state=`PATROL`,this.patrolSub=`WALKING`,this.alertMeter=10,this.stateTimer=0,this.currentSpeed=.25,this.stuckTimer=0,this.chaseProgressTimer=0,this.chaseBestDist=1/0,this.chaseGiveUpCooldown=3.5,this.unreachableStareTimer=0,this.isWindingUpPounce=!1,this.pounceWindupTimer=0,this.activeDistraction=null,this.pendingJustInvestigated=!1;let t=this.waypoints[0],n=-1;for(let r=0;r<this.waypoints.length;r++){let i=this.waypoints[r],a=i.distanceTo(e);a>n&&a<3.6&&!this.circleBlockedAt(i.x,i.z,.28)&&(n=a,t=i,this.waypointIndex=(r+1)%this.waypoints.length)}this.root.position.set(t.x,0,t.z);let r=[this.root.rotation.y,0,Math.PI/2,Math.PI,-Math.PI/2];for(let e of r)if(!this.catBlockedAt(t.x,t.z,e)){this.root.rotation.y=e;break}this.stuckCheckPos.copy(this.root.position),this.drawStatusBadge(``)}receiveDistraction(e){let t=this.root.position;if(Math.hypot(e.position.x-t.x,e.position.z-t.z)>e.radius)return!1;let n=Math.hypot(this.lastRatPos.x-t.x,this.lastRatPos.z-t.z),r=this.lastRatInCover||this.lastRatPos.z<-3.14;return n>.75||r||e.decoyType===`BELL`?(this.activeDistraction={...e,position:{...e.position}},this.state=`INVESTIGATE`,this.pendingJustInvestigated=!0,this.investigateElapsed=0,this.investigateStuckCount=0,this.isWindingUpPounce=!1,this.pounceWindupTimer=0,this.alertMeter=Math.min(this.alertMeter,28),this.stuckTimer=0,!0):!1}getStateSnapshot(){return{state:this.state,position:{x:this.root.position.x,y:this.root.position.y,z:this.root.position.z},rotationY:this.root.rotation.y,visionRange:this.visionRange,visionAngleDeg:this.visionAngleDeg,alertMeter:Math.round(this.alertMeter)}}update(e,t,n,r,i){let a=this.state;this.lastRatPos.copy(n),this.lastRatInCover=i,this.nudgeCooldown=Math.max(0,this.nudgeCooldown-e),this.avoidBiasLockTimer=Math.max(0,this.avoidBiasLockTimer-e),this.chaseGiveUpCooldown=Math.max(0,this.chaseGiveUpCooldown-e);let o=n.z<-3.14,s=n.y>.36,c=i||o,l=n.x-this.root.position.x,u=n.z-this.root.position.z,d=Math.hypot(l,u);this.chaseInterest=H.clamp(.52+.42*Math.sin(t*.16+this.moodPhase)+.12*Math.cos(t*.37),.08,.98);let f=this.isChillLifeState(this.state),p=this.state===`INVESTIGATE`||this.state===`PLAY`,m=this.state===`PATROL`&&(this.chaseInterest<.36||this.chaseGiveUpCooldown>0),h=this.state===`SLEEPING`||this.state===`SUNBATHING`?.85:f?1.28:this.state===`PLAY`?1.45:m?1.75:this.visionRange,g=Math.sin(this.root.rotation.y),_=Math.cos(this.root.rotation.y),v=d>.001?l/d:0,y=d>.001?u/d:1,b=g*v+_*y,x=Math.cos(H.degToRad(this.visionAngleDeg/2)),S=!c&&!s&&d<h&&b>x&&n.y<.95&&!this.isViewBlocked(this.root.position,n),C=!o&&!s&&r>0&&d<r+(f?.35:.85);if(this.chaseGiveUpCooldown>0)this.alertMeter=Math.max(0,this.alertMeter-e*45);else if(S){if(f){let t=d<.78?62:10,n=d<.78?100:32;this.alertMeter=Math.min(n,this.alertMeter+e*t)}else if(m){let t=d<.78?85:20,n=d<.78?100:48;this.alertMeter=Math.min(n,this.alertMeter+e*t)}else{let t=p?d<.95?92:34:d<1.3?130:72;this.alertMeter=Math.min(100,this.alertMeter+e*t)}this.lastKnownTarget.copy(n)}else if(C&&(!p||d<.85)){let t=f?d<.75?45:14:p?28:m?24:52,r=f&&d>=.75?34:100;this.alertMeter=Math.min(r,this.alertMeter+e*t),this.lastKnownTarget.copy(n)}else this.alertMeter=Math.max(0,this.alertMeter-e*(c||s||f?34:16));if(this.alertMeter>=95&&!c&&!s&&this.chaseGiveUpCooldown<=0)this.state!==`CHASE`&&(this.isWindingUpPounce?(this.pounceWindupTimer-=e,this.pounceWindupTimer<=0&&(this.state=`CHASE`,this.isWindingUpPounce=!1)):(this.isWindingUpPounce=!0,this.pounceWindupTimer=.35,this.state=`ALERT`,this.activeDistraction=null));else if(this.isWindingUpPounce=!1,this.pounceWindupTimer=0,p||f){if(this.alertMeter>=76&&!c){if(this.state===`SCRATCHING`){let e=this.apartment.catLifeSpots.scratchStandPos;this.root.position.set(e.x,0,e.z)}this.activeDistraction=null,this.state=`ALERT`,this.stateTimer=3}}else this.alertMeter>=38&&this.state!==`CHASE`&&(!m||d<.85)?(this.state=`ALERT`,this.stateTimer=3.2):this.state===`CHASE`&&(this.alertMeter<=18||o)?(this.state=`PATROL`,this.patrolSub=`SITTING_SCAN`,this.patrolSubTimer=2.2,this.pickNextLifeGoal()):this.state===`ALERT`&&this.alertMeter<20&&(this.stateTimer-=e,this.stateTimer<=0&&(this.state=`PATROL`,this.patrolSub=`WALKING`,this.pickNextLifeGoal()));let w=a!==`CHASE`&&this.state===`CHASE`;w&&$.playCatAlert();let T=this.pendingJustInvestigated||a!==`INVESTIGATE`&&this.state===`INVESTIGATE`;this.pendingJustInvestigated=!1;let E=0,D=null,O=`WALK`,k=0,A=0,j=0;if(this.shelfHopDir){let n=this.apartment.catLifeSpots.catRoomShelfRoute;this.shelfHopProgress+=e*1.95;let r=Math.min(1,this.shelfHopProgress),i=Math.sin(r*Math.PI)*.24;return this.root.position.x=H.lerp(this.shelfHopFrom.x,this.shelfHopTo.x,r),this.root.position.z=H.lerp(this.shelfHopFrom.z,this.shelfHopTo.z,r),this.root.position.y=H.lerp(this.shelfHopFrom.y,this.shelfHopTo.y,r)+i,this.root.rotation.y=Math.atan2(this.shelfHopTo.x-this.shelfHopFrom.x,this.shelfHopTo.z-this.shelfHopFrom.z),this.drawStatusBadge(`🐾`,`#f4a261`),r>=1&&(this.shelfHopDir===`UP`?this.shelfHopIndex<n.length-1?(this.shelfHopIndex+=1,this.shelfHopFrom.copy(this.root.position),this.shelfHopTo.copy(n[this.shelfHopIndex]),this.shelfHopIndex===n.length-1&&(this.shelfHopTo.y+=.032),this.shelfHopProgress=0):(this.shelfHopDir=null,this.state=`SHELF_LOUNGE`,this.stateTimer=8.5+Math.random()*4.5,this.root.rotation.y=.25):this.shelfHopIndex>0?(--this.shelfHopIndex,this.shelfHopFrom.copy(this.root.position),this.shelfHopTo.copy(n[this.shelfHopIndex]),this.shelfHopProgress=0):(this.shelfHopDir=null,this.root.position.copy(this.apartment.catLifeSpots.catRoomShelfExit),this.state=`PATROL`,this.patrolSub=`WALKING`,this.pickNextLifeGoal())),this.catModel.animate(e,t,r<.85?`GALLOP`:`SIT`,.9,0,0,0),this.updateVisionConeVisual(t),{entity:this.getStateSnapshot(),caughtRat:!1,corneredRatInCover:!1,justAlerted:!1,justInvestigated:!1,isMoving:!0,actualSpeed:1,distanceToRat:d}}if(this.state===`SHELF_LOUNGE`){if(O=`SLEEP`,this.drawStatusBadge(`Zzz`,`#9b5de5`),E=0,this.stateTimer-=e,this.stateTimer<=0){let e=this.apartment.catLifeSpots.catRoomShelfRoute;this.shelfHopDir=`DOWN`,this.shelfHopIndex=e.length-2,this.shelfHopFrom.copy(this.root.position),this.shelfHopTo.copy(e[this.shelfHopIndex]),this.shelfHopProgress=0}}else if(this.state===`SLEEPING`)O=`SLEEP`,this.stateTimer-=e,this.stateTimer<=0&&(this.state=`STRETCHING`,this.stateTimer=2.7),this.drawStatusBadge(`Zzz`,`#457b9d`),E=0;else if(this.state===`STRETCHING`){if(O=`STRETCH`,this.drawStatusBadge(`~`,`#90be6d`),E=0,this.lifeGoal===`GO_SCRATCH`){let t=this.apartment.catLifeSpots.scratchStandPos;this.root.position.x+=(t.x-this.root.position.x)*Math.min(1,e*8),this.root.position.z+=(t.z-this.root.position.z)*Math.min(1,e*8)}this.stateTimer-=e,this.stateTimer<=0&&(this.state=`PATROL`,this.patrolSub=`WALKING`,this.pickNextLifeGoal())}else if(this.state===`SCRATCHING`){O=`SCRATCH`,this.drawStatusBadge(`🐾`,`#f4a261`),E=0;let t=this.getScratchContactPos();this.root.position.x+=(t.x-this.root.position.x)*Math.min(1,e*8),this.root.position.z+=(t.z-this.root.position.z)*Math.min(1,e*8);let n=this.apartment.catLifeSpots.scratchFaceYaw-this.root.rotation.y;for(;n>Math.PI;)n-=Math.PI*2;for(;n<-Math.PI;)n+=Math.PI*2;this.root.rotation.y+=n*Math.min(1,e*9),this.stateTimer-=e,this.stateTimer<=0&&(this.state=`STRETCHING`,this.stateTimer=2.1)}else if(this.state===`SUNBATHING`)O=`SUNBATHE`,this.drawStatusBadge(`☀`,`#ffb703`),E=0,this.stateTimer-=e,this.stateTimer<=0&&(Math.random()<.68?(this.state=`AFFECTION`,this.stateTimer=4.8+Math.random()*2.2):(this.state=`STRETCHING`,this.stateTimer=2.4));else if(this.state===`AFFECTION`)O=`AFFECTION`,this.drawStatusBadge(`♥`,`#ff758f`),E=0,this.stateTimer-=e,this.stateTimer<=0&&(this.state=`PATROL`,this.patrolSub=`WALKING`,this.pickNextLifeGoal());else if(this.state===`INVESTIGATE`){let t=this.activeDistraction;if(!t)this.state=`PATROL`,this.patrolSub=`WALKING`,this.pickNearestWaypoint();else{O=`INVESTIGATE`;let n=t.decoyType===`BELL`?`♪?`:t.decoyType===`CRUMB`?`🧀?`:`?`;this.drawStatusBadge(n,`#4cc9f0`),D=new W(t.position.x,0,t.position.z),E=1.18,this.investigateElapsed+=e,Math.hypot(t.position.x-this.root.position.x,t.position.z-this.root.position.z)<.55?(this.state=`PLAY`,this.stateTimer=Math.max(.6,t.remaining),this.currentSpeed=0,E=0):this.investigateElapsed>6.5&&(this.activeDistraction=null,this.state=`PATROL`,this.patrolSub=`SITTING_SCAN`,this.patrolSubTimer=1.5,this.pickNearestWaypoint())}}else if(this.state===`PLAY`){let t=this.activeDistraction;O=`PLAY`,this.drawStatusBadge(t?t.decoyType===`CRUMB`?`♥`:`♪`:`🐟`,`#ff9f1c`),E=0,this.stateTimer-=e;let n=t?t.position:this.apartment.catLifeSpots.toyFishPos;t&&(t.remaining=Math.max(0,this.stateTimer));let r=n.x-this.root.position.x,i=n.z-this.root.position.z;if(Math.hypot(r,i)>.05){let t=Math.atan2(r,i),n=t-this.root.rotation.y;for(;n>Math.PI;)n-=Math.PI*2;for(;n<-Math.PI;)n+=Math.PI*2;let a=this.root.rotation.y+n*Math.min(1,e*6);this.catBlockedAt(this.root.position.x,this.root.position.z,a)||(this.root.rotation.y=a);let o=t-this.root.rotation.y;for(;o>Math.PI;)o-=Math.PI*2;for(;o<-Math.PI;)o+=Math.PI*2;k=o,A=.34}this.stateTimer<=0&&(this.activeDistraction=null,!t&&Math.random()<.4?(this.state=`AFFECTION`,this.stateTimer=4.2):(this.state=`PATROL`,this.patrolSub=`SITTING_SCAN`,this.patrolSubTimer=1.5,this.pickNextLifeGoal()))}else if(this.state===`PATROL`){if(this.drawStatusBadge(``),this.patrolSub===`STRETCHING`)O=`STRETCH`,E=0,this.patrolSubTimer-=e,this.patrolSubTimer<=0&&(this.patrolSub=`WALKING`);else if(this.patrolSub===`SITTING_SCAN`)O=`SIT`,E=0,k=Math.sin(t*1.45)*.62,A=-.06,this.patrolSubTimer-=e,this.patrolSubTimer<=0&&(this.patrolSub=`WALKING`);else if(O=`WALK`,D=this.getLifeGoalTarget(),E=m?.72:.88,Math.hypot(D.x-this.root.position.x,D.z-this.root.position.z)<(this.lifeGoal===`GO_TOY_FISH`?.48:this.lifeGoal===`GO_BED`||this.lifeGoal===`GO_SUNBATHE`||this.lifeGoal===`GO_SCRATCH`?.34:.36)){if(this.lifeGoal===`GO_BED`)this.state=`SLEEPING`,this.stateTimer=7.5+Math.random()*3.5,this.currentSpeed=0;else if(this.lifeGoal===`GO_SCRATCH`)this.state=`SCRATCHING`,this.stateTimer=5.2+Math.random()*2.4,this.currentSpeed=0;else if(this.lifeGoal===`GO_SUNBATHE`)this.state=`SUNBATHING`,this.stateTimer=8+Math.random()*4,this.currentSpeed=0;else if(this.lifeGoal===`GO_TOY_FISH`)this.activeDistraction=null,this.state=`PLAY`,this.stateTimer=5+Math.random()*2.2,this.currentSpeed=0;else if(this.lifeGoal===`GO_CAT_ROOM_PLAY`)this.activeDistraction=null,this.state=`PLAY`,this.stateTimer=6+Math.random()*2.5,this.currentSpeed=0;else if(this.lifeGoal===`GO_CAT_ROOM_SHELVES`){let e=this.apartment.catLifeSpots.catRoomShelfRoute;this.shelfHopDir=`UP`,this.shelfHopIndex=0,this.shelfHopFrom.copy(this.root.position),this.shelfHopTo.copy(e[0]),this.shelfHopProgress=0,this.currentSpeed=0}else this.waypointIndex=(this.waypointIndex+1)%this.waypoints.length,--this.strollStepsRemaining,this.strollStepsRemaining<=0?Math.random()<.25?(this.state=`AFFECTION`,this.stateTimer=4.2):this.pickNextLifeGoal():(this.waypointIndex===2||this.waypointIndex===8)&&(this.patrolSub=`SITTING_SCAN`,this.patrolSubTimer=2.4)}}else this.state===`ALERT`?(O=`STALK`,this.drawStatusBadge(this.isWindingUpPounce?`!!`:`?`,this.isWindingUpPounce?`#ff595e`:`#ff9f1c`),D=this.isWindingUpPounce?n:this.lastKnownTarget,E=this.isWindingUpPounce?.06:d>1.35?.58:.14):this.state===`CHASE`&&((c||s)&&d<1.35?(O=`SIT`,this.drawStatusBadge(`?`,`#ff9f1c`),E=0,D=null,this.unreachableStareTimer+=e,this.unreachableStareTimer>1.8&&this.giveUpChaseGracefully()):(this.unreachableStareTimer=0,O=`GALLOP`,this.drawStatusBadge(`!`,`#ff1e42`),D=c?this.lastKnownTarget:n,E=1.62));this.currentSpeed+=(E-this.currentSpeed)*Math.min(1,e*5.2);let M=0;if(D&&(this.currentSpeed>.02||this.state===`ALERT`)){let t=this.resolveArchwayRouting(D),n=t.x-this.root.position.x,r=t.z-this.root.position.z;if(Math.hypot(n,r)>.16){let t=Math.atan2(n,r),i=this.computeObstacleFreeYaw(t,this.state===`CHASE`?.55:.48)-this.root.rotation.y;for(;i>Math.PI;)i-=Math.PI*2;for(;i<-Math.PI;)i+=Math.PI*2;let a=Math.min(1,e*(this.state===`CHASE`?8.2:this.isWindingUpPounce?11:5.2)),o=this.root.rotation.y+i*a;if(!this.catBlockedAt(this.root.position.x,this.root.position.z,o))this.root.rotation.y=o;else{let e=this.root.rotation.y+i*a*.4;this.catBlockedAt(this.root.position.x,this.root.position.z,e)?this.nudgeCooldown<=0&&(this.nudgeAwayFromObstacle(this.root.rotation.y),this.nudgeCooldown=.45):this.root.rotation.y=e}if(j=H.clamp(i,-1,1),k=i*.9,this.currentSpeed>.02){let t=Math.sin(this.root.rotation.y),n=Math.cos(this.root.rotation.y),r=Math.max(.35,Math.cos(i)),a=this.currentSpeed*r*e,o=this.root.position.x,s=this.root.position.z;this.moveCatWithSliding(t*a,n*a,this.root.rotation.y),M=Math.hypot(this.root.position.x-o,this.root.position.z-s)}}}let N=e>1e-4&&M>.0018?Math.min(2.1,M/e):0;if(this.actualAnimSpeed+=(N-this.actualAnimSpeed)*Math.min(1,e*(N===0?18:10)),this.actualAnimSpeed<.04&&(this.actualAnimSpeed=0),(O===`GALLOP`||O===`WALK`)&&this.actualAnimSpeed<.06&&E>.25&&this.stuckTimer>.28&&(O=this.state===`CHASE`?`STALK`:`SIT`),this.state===`CHASE`&&D){let t=Math.hypot(D.x-this.root.position.x,D.z-this.root.position.z);t<this.chaseBestDist-.14?(this.chaseBestDist=t,this.chaseProgressTimer=0):(this.chaseProgressTimer+=e,this.chaseProgressTimer>=1.25&&this.giveUpChaseGracefully())}else this.chaseProgressTimer=0,this.chaseBestDist=1/0;if(E>.25){if(this.stuckTimer+=e,this.stuckTimer>=.65){if(this.root.position.distanceTo(this.stuckCheckPos)<.14){if(this.avoidBiasLockTimer<=0&&(this.avoidBiasSide=this.avoidBiasSide===1?-1:1,this.avoidBiasLockTimer=1.4),this.state===`PATROL`)this.lifeGoal===`STROLL`?this.waypointIndex=(this.waypointIndex+1)%this.waypoints.length:(this.lifeGoal=`STROLL`,this.pickNearestWaypoint());else if(this.state===`INVESTIGATE`){let e=this.activeDistraction,t=e?Math.hypot(e.position.x-this.root.position.x,e.position.z-this.root.position.z):1/0;this.investigateStuckCount+=1,e&&t<1.2?(this.state=`PLAY`,this.stateTimer=Math.max(.8,e.remaining*.75)):this.investigateStuckCount>=2&&(this.activeDistraction=null,this.state=`PATROL`,this.patrolSub=`WALKING`,this.pickNearestWaypoint())}else this.giveUpChaseGracefully();this.nudgeCooldown<=0&&(this.nudgeAwayFromObstacle(this.root.rotation.y),this.nudgeCooldown=.5)}this.stuckTimer=0,this.stuckCheckPos.copy(this.root.position)}}else this.stuckTimer=0,this.stuckCheckPos.copy(this.root.position);if((this.state===`ALERT`||this.state===`CHASE`)&&!o){let e=Math.atan2(l,u)-this.root.rotation.y;for(;e>Math.PI;)e-=Math.PI*2;for(;e<-Math.PI;)e+=Math.PI*2;k=e,A=d<2.2?.28:.12}else if(this.state===`INVESTIGATE`&&this.activeDistraction){let e=Math.atan2(this.activeDistraction.position.x-this.root.position.x,this.activeDistraction.position.z-this.root.position.z)-this.root.rotation.y;for(;e>Math.PI;)e-=Math.PI*2;for(;e<-Math.PI;)e+=Math.PI*2;k=e,A=.16}this.catModel.animate(e,t,O,this.actualAnimSpeed/.95,k,A,j),this.updateDustPuffs(e,this.state===`CHASE`&&this.actualAnimSpeed>.85),this.updateVisionConeVisual(t);let P=this.state===`CHASE`&&!c&&d<.52&&n.y<.42,ee=!o&&(this.state===`CHASE`||this.alertMeter>65)&&i&&d<1.15;return{entity:this.getStateSnapshot(),caughtRat:P,corneredRatInCover:ee,justAlerted:w,justInvestigated:T,isMoving:this.actualAnimSpeed>.08,actualSpeed:this.actualAnimSpeed,distanceToRat:d}}resolveArchwayRouting(e){let t=this.root.position.x,n=this.root.position.z,r=this.apartment.catLifeSpots.catRoomDoorIn,i=this.apartment.catLifeSpots.catRoomDoorOut,a=t>-4.05&&e.x<-4.2,o=t<-4.05&&e.x>-3.9;if(a){if(Math.abs(n- -1.12)>.34)return i.clone();if(t>-4.38)return r.clone()}else if(o){if(Math.abs(n- -1.12)>.34)return r.clone();if(t<-3.55)return i.clone()}return(t<.12&&e.x>.45||t>.45&&e.x<.12)&&!(n>=-1.25&&n<=.6)?new W(.28,0,H.clamp((n+e.z)*.5,-1.05,.32)):t>.2&&e.x>1&&e.z>2.05&&n<1.72?n<1.15&&t<1.35?new W(.68,0,1.45):new W(1.48,0,1.82):t>.9&&n>1.95&&e.z<1?new W(1.48,0,1.78):e}computeObstacleFreeYaw(e,t){if(this.isRayClear(e,t))return e;let n=this.avoidBiasSide,r=[24*n,-24*n,50*n,-50*n,78*n,-78*n,115*n,-115*n];for(let n of r){let r=e+H.degToRad(n);if(this.isRayClear(r,t))return r}for(let t of r){let n=e+H.degToRad(t);if(this.isRayClear(n,.28))return n}return e+Math.PI*.65*n}isRayClear(e,t){let n=Math.sin(e),r=Math.cos(e);for(let i of[.35,.7,1]){let a=this.root.position.x+n*t*i,o=this.root.position.z+r*t*i;if(this.catBlockedAt(a,o,e))return!1}return!0}giveUpChaseGracefully(){this.alertMeter=0,this.isWindingUpPounce=!1,this.pounceWindupTimer=0,this.chaseProgressTimer=0,this.chaseBestDist=1/0,this.unreachableStareTimer=0,this.chaseGiveUpCooldown=5.5,this.currentSpeed=0,this.actualAnimSpeed=0,this.state=`PATROL`,this.patrolSub=`SITTING_SCAN`,this.patrolSubTimer=1.4,this.pickNextLifeGoal()}pickNearestWaypoint(){let e=0,t=1/0;for(let n=0;n<this.waypoints.length;n++){let r=this.waypoints[n].distanceTo(this.root.position);r<t&&(t=r,e=n)}this.waypointIndex=e}nudgeAwayFromObstacle(e){let t=[[1,0],[-1,0],[0,1],[0,-1],[.7,.7],[-.7,.7],[.7,-.7],[-.7,-.7]];for(let[n,r]of t){let t=this.root.position.x+n*.16,i=this.root.position.z+r*.16;if(!this.catBlockedAt(t,i,e)){this.root.position.x=t,this.root.position.z=i;return}}for(let[e,n]of t){let t=this.root.position.x+e*.2,r=this.root.position.z+n*.2;if(!this.circleBlockedAt(t,r,.26)){this.root.position.x=t,this.root.position.z=r;return}}}moveCatWithSliding(e,t,n){let r=this.bodyRadius,i=this.apartment.roomBounds,a=H.clamp(this.root.position.x+e,-7.32+r,i.maxX-r),o=H.clamp(this.root.position.z+t,-3+r,i.maxZ-r);this.catBlockedAt(a,this.root.position.z,n)||(this.root.position.x=a),this.catBlockedAt(this.root.position.x,o,n)||(this.root.position.z=o)}circleBlockedAt(e,t,n){let r=this.apartment.roomBounds,i=e-n>=r.minX&&e+n<=r.maxX&&t-n>=-3&&t+n<=r.maxZ,a=e-n>=-7.32&&e+n<=-4&&t-n>=-3.02&&t+n<=1.22,o=e>=-4.35&&e<=-3.65&&t-n>=-1.68&&t+n<=-.56;if(!i&&!a&&!o)return!0;for(let r of this.apartment.colliders)if(r.blocksCat!==!1&&e+n>r.box.min.x&&e-n<r.box.max.x&&t+n>r.box.min.z&&t-n<r.box.max.z)return!0;for(let r of this.apartment.ramps)if(e+n>r.minX&&e-n<r.maxX&&t+n>r.minZ&&t-n<r.maxZ)return!0;return!1}catBlockedAt(e,t,n){if(this.circleBlockedAt(e,t,this.bodyRadius))return!0;let r=e+Math.sin(n)*this.headOffset,i=t+Math.cos(n)*this.headOffset;return this.circleBlockedAt(r,i,this.headRadius)}isViewBlocked(e,t){let n=Math.hypot(t.x-e.x,t.z-e.z),r=Math.max(11,Math.ceil(n/.25)+1);for(let n=1;n<r;n++){let i=n/r,a=H.lerp(e.x,t.x,i),o=H.lerp(e.z,t.z,i);for(let e of this.apartment.colliders)if(e.blocksCat!==!1&&!(e.box.max.y<.3)&&a>e.box.min.x&&a<e.box.max.x&&o>e.box.min.z&&o<e.box.max.z)return!0}return!1}updateVisionConeVisual(e){let t=this.visionMesh.material,n=this.visionOutline.material;if(this.state===`SLEEPING`||this.state===`SHELF_LOUNGE`){this.visionMesh.scale.setScalar(.32),this.visionOutline.scale.setScalar(.32);let e=this.state===`SHELF_LOUNGE`?0xc77dff:9358054;t.color.setHex(e),t.opacity=.08,n.color.setHex(e),n.opacity=.18}else if(this.state===`SUNBATHING`||this.state===`AFFECTION`){this.visionMesh.scale.setScalar(.34),this.visionOutline.scale.setScalar(.34);let r=this.state===`SUNBATHING`?0xffd166:0xff8fab;t.color.setHex(r),t.opacity=.09+Math.sin(e*2.2)*.02,n.color.setHex(r),n.opacity=.22}else if(this.state===`SCRATCHING`||this.state===`STRETCHING`){this.visionMesh.scale.setScalar(.42),this.visionOutline.scale.setScalar(.42);let e=this.state===`SCRATCHING`?0xf4a261:9485933;t.color.setHex(e),t.opacity=.11,n.color.setHex(e),n.opacity=.28}else if(this.state===`PLAY`)this.visionMesh.scale.setScalar(.5),this.visionOutline.scale.setScalar(.5),t.color.setHex(0xffd166),t.opacity=.16+Math.sin(e*8)*.04,n.color.setHex(0xff9f1c),n.opacity=.45;else if(this.state===`INVESTIGATE`)this.visionMesh.scale.setScalar(.88),this.visionOutline.scale.setScalar(.88),t.color.setHex(5032432),t.opacity=.24+Math.sin(e*6)*.04,n.color.setHex(5032432),n.opacity=.68;else if(this.state===`PATROL`){let e=this.chaseInterest<.36;this.visionMesh.scale.setScalar(e?.68:1),this.visionOutline.scale.setScalar(e?.68:1),t.color.setHex(e?0xffb703:0xff595e),t.opacity=e?.13:.22,n.color.setHex(e?0xffb703:0xff595e),n.opacity=e?.34:.58}else this.state===`ALERT`?(this.visionMesh.scale.setScalar(1.04),this.visionOutline.scale.setScalar(1.04),t.color.setHex(0xff9f1c),t.opacity=.3+Math.sin(e*10)*.06,n.color.setHex(0xffca3a),n.opacity=.85):(this.visionMesh.scale.setScalar(1.08),this.visionOutline.scale.setScalar(1.08),t.color.setHex(0xff1e42),t.opacity=.34+Math.sin(e*18)*.12,n.color.setHex(0xff1e42),n.opacity=.95)}updateDustPuffs(e,t){if(this.dustTimer-=e,t&&this.dustTimer<=0){this.dustTimer=.14;let e=this.dustPuffs.find(e=>!e.visible);e&&(e.visible=!0,e.position.set(this.root.position.x+(Math.random()-.5)*.22,.08,this.root.position.z+(Math.random()-.5)*.22),e.scale.setScalar(.5))}for(let t of this.dustPuffs)t.visible&&(t.position.y+=e*.35,t.scale.addScalar(e*1.8),t.scale.x>1.7&&(t.visible=!1))}},Ad={FOOD:0xffd166,HUMAN_CLUE:3716863,TRINKET:0xb565ff,TRAP_DANGER:0xff3b5c},jd={YARN_BALL:0xff9f1c,MARBLE_POUCH:5032432,HOLE_EXIT:8449433},Md=class{root=new G;pulseRings=[];beacons=[];activeTimer=0;cooldownTimer=0;duration=6.5;cooldown=2;constructor(e){e.add(this.root),[0xffd166,3716863,0xb565ff].forEach(e=>{let t=new K(new Eo(.14,.21,36),new si({color:e,side:2,transparent:!0,opacity:0,depthWrite:!1}));t.rotation.x=-Math.PI/2,t.visible=!1,this.root.add(t),this.pulseRings.push(t)})}bindApartment(e){this.bindTargets(e.lootVisuals,e.traps,e)}bindTargets(e,t,n){for(let e of this.beacons){this.root.remove(e.group),e.pillar.geometry.dispose(),e.pillar.material.dispose();for(let t of e.particles)t.geometry.dispose(),t.material.dispose()}this.beacons=[];for(let t of e.values())this.createBeacon(t.data.category,()=>t.data.isCollected||!t.mesh.visible?null:t.mesh.position);for(let e of t)this.createBeacon(`TRAP_DANGER`,()=>e.triggered?null:e.position);if(n?.yarnBall){let e=n.yarnBall;this.createBeaconWithColor(jd.YARN_BALL,()=>e.cooldown<=0?e.position:null)}if(n?.marblePouch){let e=n.marblePouch;this.createBeaconWithColor(jd.MARBLE_POUCH,()=>!e.collectedTonight&&e.mesh.visible?e.position:null)}if(n?.holeExits)for(let e of n.holeExits)this.createBeaconWithColor(jd.HOLE_EXIT,()=>e.position)}createBeacon(e,t){this.createBeaconWithColor(Ad[e],t)}createBeaconWithColor(e,t){let n=new G;n.visible=!1;let r=new K(new Yi(.032,.065,.65,10,1,!0),new si({color:e,transparent:!0,opacity:.42,side:2,depthTest:!1,depthWrite:!1}));r.position.y=.34,r.renderOrder=10,n.add(r);let i=[];for(let t=0;t<4;t++){let t=new K(new q(.028,8,6),new si({color:e,transparent:!0,opacity:.85,depthTest:!1,depthWrite:!1}));t.renderOrder=11,n.add(t),i.push(t)}this.root.add(n),this.beacons.push({group:n,particles:i,pillar:r,targetPos:t})}trigger(e){return this.cooldownTimer>0?!1:(this.activeTimer=this.duration,this.cooldownTimer=this.cooldown,$.playRadar(),this.pulseRings.forEach(t=>{t.position.set(e.x,.025,e.z),t.scale.set(.3,.3,1),t.visible=!0}),!0)}isActive(){return this.activeTimer>0}getRemainingRatio(){return Math.max(0,this.activeTimer/this.duration)}update(e,t){if(this.cooldownTimer>0&&(this.cooldownTimer=Math.max(0,this.cooldownTimer-e)),this.activeTimer<=0){this.pulseRings.forEach(e=>e.visible=!1),this.beacons.forEach(e=>e.group.visible=!1);return}this.activeTimer=Math.max(0,this.activeTimer-e);let n=1-this.activeTimer/this.duration,r=this.activeTimer<1.2?this.activeTimer/1.2:1;this.pulseRings.forEach((e,t)=>{let r=Math.max(0,n*3.6-t*.22);if(r<=0||r>1.35)e.visible=!1;else{e.visible=!0;let t=.5+r*22;e.scale.set(t,t,1),e.material.opacity=Math.max(0,(1-r/1.35)*.72)}});for(let e of this.beacons){let n=e.targetPos();n?(e.group.visible=!0,e.group.position.copy(n),e.pillar.material.opacity=.36*r,e.pillar.rotation.y=t*1.6,e.particles.forEach((e,n)=>{let i=(t*.9+n*.25)%1,a=t*2.5+n*1.57;e.position.set(Math.cos(a)*.06,.08+i*.62,Math.sin(a)*.06),e.material.opacity=(1-i)*.9*r})):e.group.visible=!1}}dispose(){for(let e of this.pulseRings)e.geometry.dispose(),e.material.dispose();for(let e of this.beacons){e.pillar.geometry.dispose(),e.pillar.material.dispose();for(let t of e.particles)t.geometry.dispose(),t.material.dispose()}this.beacons=[],this.root.parent?.remove(this.root)}},Nd=[`DEFAULT`,`SCARF`,`PAJAMAS`,`COOL`,`BERET`],Pd={DEFAULT:{id:`DEFAULT`,name:`经典瓶盖冒险装`,icon:`🧢`,desc:`灰豆标志性的红可乐瓶盖头盔，轻便又神气！`},SCARF:{id:`SCARF`,name:`暖冬格子围巾装`,icon:`🧣`,desc:`红白条纹针织小围巾，深夜出门觅食再也不怕冷风！`},PAJAMAS:{id:`PAJAMAS`,name:`居家软绵睡衣帽`,icon:`🎀`,desc:`软乎乎的粉蓝毛球小睡帽 + 居家条纹小背心，宅家幸福感拉满！`},COOL:{id:`COOL`,name:`潮流墨镜小夹克`,icon:`🕶️`,desc:`复古黑框酷墨镜 + 焦糖机车小马甲，客厅最靓的鼠仔！`},BERET:{id:`BERET`,name:`复古文艺贝雷帽`,icon:`🎩`,desc:`焦糖画家贝雷帽 + 酒红小领结，弹吉他最有氛围感！`}};function Fd(){return[{id:`loot_cheese_sofa`,name:`切达奶酪碎`,description:`滚落在巨型沙发底缝阴影里锡纸旁边的金黄奶酪块，香味扑鼻。`,category:`FOOD`,zone:`LIVING_ROOM`,position:{x:-2.02,y:.025,z:-1.16},nutritionValue:24,nestScore:4,weight:.08,isCollected:!1,visualType:`cheese`,color:`#ffcc29`},{id:`loot_chips_table`,name:`原味厚切薯片`,description:`掉在茶几马克杯和杂志旁边的脆薯片，顺着电视柜粗电线斜坡就能爬上去拿到！`,category:`FOOD`,zone:`LIVING_ROOM`,position:{x:-1.86,y:.438,z:.36},nutritionValue:30,nestScore:6,weight:.12,isCollected:!1,visualType:`chips`,color:`#ff9f1c`},{id:`loot_xiao_chen_key`,name:`小陈掉落的备用钥匙`,description:`脱鞋时不小心滑落到蓝色拖鞋旁的金属门禁钥匙，挂着蓝色小火箭吊坠。`,category:`HUMAN_CLUE`,zone:`LIVING_ROOM`,position:{x:-2.96,y:.012,z:.25},nutritionValue:0,nestScore:18,weight:.16,isCollected:!1,visualType:`key`,color:`#38b6ff`},{id:`loot_resign_note`,name:`揉皱的辞职信纸团`,description:`掉在小陈矮桌和落地灯脚边的半截稿纸，写着“老板，世界那么大我想去睡觉”。`,category:`HUMAN_CLUE`,zone:`LIVING_ROOM`,position:{x:-3.28,y:.034,z:.48},nutritionValue:0,nestScore:16,weight:.05,isCollected:!1,visualType:`note`,color:`#7bdff2`},{id:`loot_stick_tool`,name:`趁手的小木棍`,description:`滑落到茶几腿边的一截外卖筷子，刚好能用来远程捅开危险的弹簧鼠夹！`,category:`TRINKET`,zone:`LIVING_ROOM`,position:{x:-1.28,y:.012,z:.94},nutritionValue:0,nestScore:10,weight:.06,isCollected:!1,visualType:`stick`,color:`#c68b59`},{id:`loot_guitar_pick`,name:`星空吉他拨片`,description:`小陈以前弹琴掉在矮桌旁的闪亮拨片，灰豆弹吉他也能用上！`,category:`TRINKET`,zone:`LIVING_ROOM`,position:{x:-3.42,y:.015,z:-.44},nutritionValue:0,nestScore:22,weight:.04,isCollected:!1,visualType:`button`,color:`#4cc9f0`},{id:`loot_ham_table`,name:`厚切蜜汁火腿肠`,description:`放在 0.75m 高空餐桌瓷盘里的豪华宵夜！需借椅腿横杠→椅面→桌面完成跑酷。`,category:`FOOD`,zone:`KITCHEN`,position:{x:1.75,y:.79,z:-.15},nutritionValue:45,nestScore:10,weight:.22,isCollected:!1,visualType:`ham`,color:`#ff5d73`},{id:`loot_cake_table`,name:`草莓奶油蛋糕碎`,description:`餐桌另一端的绝世甜点，高热量高满足，但离胖橘巡逻路线很近。`,category:`FOOD`,zone:`KITCHEN`,position:{x:2.35,y:.784,z:.22},nutritionValue:42,nestScore:12,weight:.18,isCollected:!1,visualType:`cake`,color:`#ff85a1`},{id:`loot_bacon_trap`,name:`滋滋冒油的豪华培根`,description:`摆在厨房弹簧鼠夹中央的终极诱惑，拿取时务必小心！`,category:`FOOD`,zone:`KITCHEN`,position:{x:3.15,y:.035,z:-.9},nutritionValue:50,nestScore:14,weight:.2,isCollected:!1,visualType:`bacon`,color:`#e63946`},{id:`loot_cheese_fridge`,name:`冰箱底缝小饼干`,description:`滚进巨型冰箱底缝角落阴影里的苏打饼干，救急绝佳。`,category:`FOOD`,zone:`KITCHEN`,position:{x:3.36,y:.025,z:-2.25},nutritionValue:22,nestScore:5,weight:.06,isCollected:!1,visualType:`cheese`,color:`#f4d35e`},{id:`loot_cola_cap`,name:`亮晶晶红可乐瓶盖`,description:`滚在阳台纸箱脚边的“勇者头盔”原材，戴上它气场翻倍！`,category:`TRINKET`,zone:`BALCONY`,position:{x:-2.62,y:.012,z:2.36},nutritionValue:0,nestScore:28,weight:.1,isCollected:!1,visualType:`cap`,color:`#ef233c`},{id:`loot_shiny_button`,name:`复古珍珠纽扣`,description:`阳台杂物箱顶层的闪亮珍宝，能大幅提升墙洞鼠窝的格调。`,category:`TRINKET`,zone:`BALCONY`,position:{x:.45,y:.348,z:2.58},nutritionValue:0,nestScore:30,weight:.12,isCollected:!1,visualType:`button`,color:`#9b5de5`},{id:`loot_tea_cookie`,name:`忘在纸箱上的黄油曲奇`,description:`小陈收快递拆箱时顺手放在纸箱盖上的曲奇，酥香掉渣！`,category:`FOOD`,zone:`BALCONY`,position:{x:-.05,y:.205,z:2.58},nutritionValue:28,nestScore:7,weight:.07,isCollected:!1,visualType:`cheese`,color:`#f4a261`},{id:`loot_headphone_foam`,name:`静音耳机海绵套`,description:`卡在阳台晾衣架底座旁的软绵海绵，做枕头或静音袜套都超棒。`,category:`TRINKET`,zone:`BALCONY`,position:{x:2.24,y:.016,z:2.48},nutritionValue:0,nestScore:26,weight:.07,isCollected:!1,visualType:`foam`,color:`#7209b7`},{id:`loot_cat_kibble`,name:`胖橘食盆猫粮脆脆`,description:`从陶瓷食盆边缘溢出来的香脆鱼味粮，虎口夺食超刺激！`,category:`FOOD`,zone:`CAT_ROOM`,position:{x:-4.78,y:.082,z:.46},nutritionValue:26,nestScore:6,weight:.06,isCollected:!1,visualType:`chips`,color:`#e09f3e`},{id:`loot_dried_fish`,name:`秘制酥脆小鱼干`,description:`胖橘偷偷藏在猫爬塔软垫边的私房零食，咸香无比！`,category:`FOOD`,zone:`CAT_ROOM`,position:{x:-5.18,y:.015,z:-.68},nutritionValue:34,nestScore:10,weight:.09,isCollected:!1,visualType:`bacon`,color:`#ff9f1c`},{id:`loot_cat_bell_charm`,name:`胖橘藏的旧铃铛`,description:`藏在猫猫房西墙月光窗台软垫上的旧铜铃，摇一摇声音清脆！`,category:`TRINKET`,zone:`CAT_ROOM`,position:{x:-7.08,y:1.03,z:-.95},nutritionValue:0,nestScore:34,weight:.1,isCollected:!1,visualType:`cap`,color:`#ffd166`},{id:`loot_xiaonuo_letter`,name:`小糯留下的折叠纸条`,description:`藏在南墙高跳板粉红软垫上的小纸条，画着两只贴贴的小老鼠和一颗爱心。`,category:`HUMAN_CLUE`,zone:`CAT_ROOM`,position:{x:-4.62,y:.906,z:1.02},nutritionValue:0,nestScore:36,weight:.04,isCollected:!1,visualType:`note`,color:`#ff8fab`}]}var Id={cat_corner_fridge:{eventId:`cat_corner_fridge`,triggerType:`CAT_CORNER`,title:`绝命对峙：胖橘堵住死角！`,comicPanelArt:`cat_corner`,sfxStickerText:`MEOW!!`,speakerName:`胖橘（绿铃铛大猫）`,dialogueBubble:`“咕噜噜……小灰球，这回看你往哪儿钻！脖子上的绿铃铛都为你摇响啦！”`,accentColor:`#ff595e`,choices:[{id:`toss_food_distract`,label:`甩出香喷喷零食滚向墙角，趁胖橘扑球溜走`,staminaCost:10,wildnessDelta:8,humanFavorDelta:2,cutenessDelta:6,injuryRisk:.1,resultText:`零食精准划出抛物线！胖橘本能扑空摔了个四脚朝天，你趁机一溜烟钻回阴影里。`,injuryResultText:`胖橘顺手挥了一爪擦过你的尾巴，好在零食还是把它引开了！`,notebookSecret:`胖橘对滚动的小圆球毫无抵抗力，哪怕正处于追击模式也会瞬间分心。`},{id:`chew_wire_spark`,label:`猛咬旁边电线外皮制造卡通电火花吓跑它！`,staminaCost:15,wildnessDelta:22,humanFavorDelta:-8,cutenessDelta:-4,injuryRisk:.25,resultText:`“滋啦——！”一串炫目火花炸开，胖橘瞬间炸成蒲公英跳上冰箱顶，你成了今晚的街头霸王！`,injuryResultText:`静电把你的胡须电成了爆炸头（体力受损），但胖橘也被吓得落荒而逃！`,notebookSecret:`鼠生格言第一条：只要胆子够大，电火花也能当烟花放。`},{id:`cute_freeze_squeak`,label:`原地抱紧尾巴歪头“吱吱”装无辜小仓鼠`,staminaCost:5,wildnessDelta:-4,humanFavorDelta:6,cutenessDelta:20,injuryRisk:.35,resultText:`你水汪汪的大眼睛让胖橘陷入了长达三秒的猫生思考，趁它打哈欠你丝滑撤离！`,injuryResultText:`胖橘嫌弃地拍了你一巴掌，不过力道轻得像在拍毛线球。`,notebookSecret:`原来胖橘吃饱了其实懒得真咬，它只是喜欢看小东西慌张。`}]},trap_deluxe_bacon:{eventId:`trap_deluxe_bacon`,triggerType:`TRAP_BAIT`,title:`高风险诱饵：弹簧鼠夹上的豪华培根`,comicPanelArt:`trap_bacon`,sfxStickerText:`SNAP!!`,speakerName:`灰豆的内心独白`,dialogueBubble:`“滋滋冒油的烟熏培根就在弹簧踏板正中央……这一口下去能顶三天口粮，可弹簧绷得死紧！”`,accentColor:`#ffca3a`,choices:[{id:`use_stick_trigger`,label:`用【趁手的小木棍】远程捅响夹子，无伤白嫖培根`,requiredItemId:`loot_stick_tool`,consumeItemId:`loot_stick_tool`,staminaCost:5,wildnessDelta:12,humanFavorDelta:4,cutenessDelta:4,injuryRisk:0,rewardLootId:`loot_bacon_trap`,resultText:`“啪嗒！”木棍精准触发弹簧，夹子空咬一口！你优雅地把整片豪华培根收入囊中。`,notebookSecret:`工具鼠的胜利！垃圾桶和客厅边缘常能捡到拆陷阱的好帮手。`},{id:`speed_snatch_bacon`,label:`赌上鼠生极限手速强抢！（50% 受伤风险）`,staminaCost:14,wildnessDelta:24,humanFavorDelta:-2,cutenessDelta:0,injuryRisk:.5,rewardLootId:`loot_bacon_trap`,resultText:`残影闪过！在铁框砸下的前 0.01 秒你把培根抽了出来，心脏狂跳但爽翻了！`,injuryResultText:`“SNAP!”夹子擦着脚背合拢，疼得你原地蹦起半米高，但嘴里死死咬住了培根！`,notebookSecret:`厨房鼠夹的弹簧声能震醒半个客厅，强抢之后最好立刻撤进冰箱底缝。`},{id:`leave_trap_alone`,label:`保持冷静，用小爪爪把培根摆整齐后安全撤退`,staminaCost:2,wildnessDelta:-2,humanFavorDelta:8,cutenessDelta:12,injuryRisk:0,resultText:`生命诚可贵！你克制住了口水，留下一串礼貌的小脚印转身离开。`,notebookSecret:`活得久的老鼠才能笑到最后——虽然那片培根真的太香了。`}]},human_secret_noodles:{eventId:`human_secret_noodles`,triggerType:`HUMAN_SECRET`,title:`深夜偷窥：房客小陈的泡面与秘密`,comicPanelArt:`human_secret`,sfxStickerText:`SIGH...`,speakerName:`房客小陈（熬夜打工人）`,dialogueBubble:`“唉，方案又被打回来了……连出租屋备用钥匙都不知道掉哪去了。这碗红烧牛肉面都泡坨了……”`,accentColor:`#1982c4`,choices:[{id:`push_key_to_slipper`,label:`把掉落的备用钥匙偷偷推到小陈的拖鞋边（报恩线）`,staminaCost:8,wildnessDelta:-4,humanFavorDelta:28,cutenessDelta:10,injuryRisk:0,resultText:`钥匙发出清脆一响！小陈愣住低头捡起钥匙，惊讶地喃喃：“奇怪，刚才明明没看见啊……谢谢啦，好运气！”`,notebookSecret:`小陈虽然经常加班到凌晨，但其实心软得很，他甚至没舍得买强效鼠药。`},{id:`wave_paws_cute`,label:`在暖黄台灯边缘探出半个小脑袋，朝他摇尾巴装乖`,staminaCost:6,wildnessDelta:-6,humanFavorDelta:14,cutenessDelta:26,injuryRisk:.05,resultText:`小陈揉了揉眼睛以为看错了：“哪来这么圆润的小毛球，像走丢的银狐仓鼠……”他嘴角居然微微上扬了！`,injuryResultText:`小陈吓了一跳抖落了筷子，你赶紧滚回沙发底。`,notebookSecret:`只要离他保持一米以上并疯狂眨眼，小陈就会自动把你脑补成可爱仓鼠！`},{id:`sneak_noodle_bite`,label:`趁他低头回微信，闪电偷走桌脚掉落的火腿粒溜走`,staminaCost:10,wildnessDelta:18,humanFavorDelta:-6,cutenessDelta:2,injuryRisk:.15,resultText:`人鼠江湖各凭本事！你美滋滋叼走意外加餐，体力瞬间回满一点点。`,injuryResultText:`拖鞋突然挪动差点踩到胡须，你狼狈逃窜！`,notebookSecret:`小陈最爱吃红烧牛肉面配溏心蛋，每周三和周五凌晨都会加餐。`}]},weather_balcony_leak:{eventId:`weather_balcony_leak`,triggerType:`WEATHER_LEAK`,title:`突发危机：暴雨夜阳台窗台漏水！`,comicPanelArt:`weather_leak`,sfxStickerText:`DRIP! SPLASH!`,speakerName:`出租屋气象播报`,dialogueBubble:`“哗啦啦——！老旧推拉窗缝渗进冰凉雨水，水洼正朝杂物纸箱和你的闪亮战利品蔓延！”`,accentColor:`#6a4c93`,choices:[{id:`rescue_trinkets_dash`,label:`迎着水花冲刺，一口气把亮晶晶奇物顶到高处纸箱！`,staminaCost:14,wildnessDelta:20,humanFavorDelta:4,cutenessDelta:4,injuryRisk:.2,resultText:`湿漉漉的毛发甩出彩虹水珠！你完美保住了阳台宝藏，顺手还摸到一枚闪亮瓶盖。`,injuryResultText:`地板太滑劈了个大叉（消耗额外体力），好在奇物全都抢救上岸了！`,notebookSecret:`暴雨夜阳台风声很大，胖橘反而听不清你的脚步声，是翻箱倒柜的好时机。`},{id:`stuff_cloth_for_human`,label:`叼来碎布头塞进窗缝挡住漏水，帮小陈保住木地板`,staminaCost:12,wildnessDelta:0,humanFavorDelta:24,cutenessDelta:12,injuryRisk:0,resultText:`渗水奇迹般停住了！第二天小陈一定会纳闷是谁这么贴心塞好了旧袜子。`,notebookSecret:`阳台推拉窗左下角总漏雨，小陈贴了三层胶带都没用，反倒被一只老鼠修好了。`},{id:`play_in_puddle_cute`,label:`拿瓶盖当小船在水洼里划两圈，顺便洗个泡泡爪`,staminaCost:6,wildnessDelta:4,humanFavorDelta:6,cutenessDelta:22,injuryRisk:0,resultText:`你踩着红瓶盖在水洼里优雅漂移，像极了复古动画片里的航海家！`,notebookSecret:`瓶盖不仅能当头盔，关键时刻还是绝佳的小船。`}]},cat_room_whisker_heist:{eventId:`cat_room_whisker_heist`,triggerType:`CAT_ROOM_EVENT`,title:`猫猫房奇遇：偷摸打盹胖橘的胡须！`,comicPanelArt:`cat_corner`,sfxStickerText:`PURR~♪`,speakerName:`胖橘（在猫猫房打呼噜）`,dialogueBubble:`“呼噜……呼噜……小鱼干别跑……”胖橘四脚朝天躺在柔软粉白地毯旁，金胡须一抖一抖的！`,accentColor:`#ff9f1c`,choices:[{id:`boop_cat_nose_cute`,label:`踮起脚尖轻轻“啵”一下胖橘的粉鼻头（极高萌度）`,staminaCost:6,wildnessDelta:8,humanFavorDelta:4,cutenessDelta:28,injuryRisk:.15,resultText:`胖橘迷糊地打了个超响的喷嚏，翻个身继续呼呼大睡，灰豆成了全场最勇也最萌的小鼠！`,injuryResultText:`胖橘条件反射挥了下软乎乎的猫爪，差点把灰豆拨进猫窝！`,notebookSecret:`原来胖橘在自己的猫猫房里睡着时，连粉红小肉垫都是暖呼呼的。`},{id:`steal_kibble_dash`,label:`趁它做梦猛掏一口食盆里的酥脆猫粮脆脆！`,staminaCost:8,wildnessDelta:22,humanFavorDelta:0,cutenessDelta:4,injuryRisk:.1,rewardLootId:`loot_cat_kibble`,resultText:`动作快如闪电！几颗超香的鱼味猫粮脆脆稳稳入手，胖橘还在梦里砸吧嘴呢。`,notebookSecret:`猫猫房的食盆在周三和周六晚上总是特别满。`},{id:`leave_tiny_greeting`,label:`把玩具铃铛球轻轻滚到胖橘怀里陪它睡`,staminaCost:4,wildnessDelta:-4,humanFavorDelta:12,cutenessDelta:20,injuryRisk:0,resultText:`胖橘迷迷糊糊搂住玩具球发出满足的呼噜声，屋里的气氛一下子变得像童话一样温柔。`,notebookSecret:`猫猫房其实没那么可怕——只要不发出跑步声，它就是我们共同的游乐场！`}]},xiaonuo_secret_letter:{eventId:`xiaonuo_secret_letter`,triggerType:`ROMANCE_CLUE`,title:`月光窗台的秘密：小糯的折叠情书！`,comicPanelArt:`human_secret`,sfxStickerText:`SPARKLE♥`,speakerName:`小糯（留给灰豆的字条）`,dialogueBubble:`“灰豆呀～我搬去对面阳台的花盆阁楼住啦！窗台软垫下我留了枚星星纸折心，等你季节轮换时记得来看我呀！”`,accentColor:`#ff758f`,choices:[{id:`hug_letter_cute`,label:`把小糯的纸条贴在胸口原地转三个圈圈！`,staminaCost:2,wildnessDelta:-2,humanFavorDelta:10,cutenessDelta:30,injuryRisk:0,rewardLootId:`loot_xiaonuo_letter`,resultText:`灰豆的耳朵都红透啦！带着这份暖烘烘的约定，冬天也不会觉得冷咯～`,notebookSecret:`原来床头那张「灰豆 ♥ 小糯」的拍立得背后，还藏着一段跨阳台的小约定！`},{id:`promise_big_feast`,label:`拍拍胸脯立下誓言：存满一冰箱美食就去接她！`,staminaCost:6,wildnessDelta:18,humanFavorDelta:8,cutenessDelta:14,injuryRisk:0,rewardLootId:`loot_xiaonuo_letter`,resultText:`灰豆斗志满满！接下来每个季节都要更加认真地收集宝藏、把鼠窝装扮成五星级小家。`,notebookSecret:`目标升级：把冰箱塞满美食，给小糯打造最温馨的踢脚线小窝！`}]}},Ld=[{id:`RAT_KING`,title:`自由鼠王线`,subtitle:`高野性 · 出租屋的真正房东`,statKey:`wildness`,targetScore:55,color:`#ff595e`,icon:`👑`,summary:`吃遍高空餐桌美食、戏耍胖橘、咬出电火花，把整间 1 室 1 厅变成你的专属游乐场！`,epilogue:`第七个夜晚降临时，灰豆头戴红瓶盖王冠站在 0.75 米高的餐桌中央。胖橘听到你的口哨声竟然礼貌地让出了一条道——从此这间出租屋里，谁才是老大一目了然！`},{id:`GRATEFUL_SPRITE`,title:`报恩小精灵线`,subtitle:`高人类好感 · 踢脚线下的神秘室友`,statKey:`humanFavor`,targetScore:55,color:`#1982c4`,icon:`✨`,summary:`在深夜默默帮崩溃的打工人小陈找回钥匙、堵住漏水，收获跨越物种的温柔默契。`,epilogue:`这天晚上推开踢脚线木板时，门口赫然摆着一小块无盐奶酪和一张便签：“给神秘的小帮手，谢谢你的钥匙和雨夜急救！”灰豆和小陈开启了最暖心的合租时光。`},{id:`COZY_PET`,title:`躺平宠物鼠线`,subtitle:`高卖萌 · 豪华城堡养老大师`,statKey:`cuteness`,targetScore:55,color:`#ff9f1c`,icon:`🐹`,summary:`保持安全距离歪头卖萌、从不搞破坏，成功让小陈误以为你是走丢的绝世聪明小仓鼠！`,epilogue:`小陈终于买回了一座带静音跑轮和双层别墅的豪华鼠笼，把灰豆当成“天赋异禀的灰色大仓鼠”正式收编！胖橘在玻璃外羡慕得直舔嘴，而你已经盖上棉花被开启躺平养老。`}],Rd=[`MARBLE`,`CRUMB`,`BELL`],zd={MARBLE:{id:`MARBLE`,name:`玻璃小弹珠`,shortName:`玻璃弹珠`,icon:`🔵`,color:`#4cc9f0`,description:`小陈旧抽屉里滚出来的蓝绿色玻璃弹珠。落地清脆“嗒嗒”弹跳两下，能把胖橘引开 4.5 秒，还能远程砸响厨房弹簧鼠夹！`,lureRadius:3.8,lureDuration:4.5,maxBounces:2,disarmsTrap:!0,breaksChase:!1,humanDisturbance:.35,acousticLevel:.78,scentLevel:0,cutenessBonus:0,wildnessBonus:1,craft:{label:`补制 1 颗玻璃弹珠`,stashYield:0,staminaCost:12,minStaminaRequired:30,minComfortLevel:1,staminaYield:1,flavorText:`翻找墙缝收藏的小玻璃珠，消耗 12 体力打磨一颗备用弹珠（每晚自动补齐至少 2 颗）。`}},CRUMB:{id:`CRUMB`,name:`香味奶酪屑`,shortName:`奶酪香屑`,icon:`🧀`,color:`#ffd166`,description:`烤得微焦的奶酪碎团。落地悄无声息，散发 3.2m 浓香吸引胖橘乖乖蹲下来闻嗅舔爪 6.5 秒，每次成功声东击西 +2 卖萌值！`,lureRadius:3.2,lureDuration:6.5,maxBounces:1,disarmsTrap:!1,breaksChase:!1,humanDisturbance:0,acousticLevel:.1,scentLevel:.95,cutenessBonus:2,wildnessBonus:0,craft:{label:`碾制香味奶酪屑`,stashCategory:`FOOD`,stashYield:2,staminaCost:15,minStaminaRequired:35,minComfortLevel:1,staminaYield:1,flavorText:`用 1 份仓库食物揉出 2 团香香奶酪屑；若无余粮也可消耗 15 体力用小窝存粮手搓 1 团！`}},BELL:{id:`BELL`,name:`响铃小瓶盖`,shortName:`响铃瓶盖`,icon:`🔔`,color:`#ff9f1c`,description:`串着小铜铃的锯齿铁瓶盖！清脆响铃声传遍 5.2 米，即使在胖橘追击中也可用铃声抢走它的注意力（7.5 秒），还能远程拆解弹簧鼠夹，+3 野性值！`,lureRadius:5.2,lureDuration:7.5,maxBounces:2,disarmsTrap:!0,breaksChase:!0,humanDisturbance:.65,acousticLevel:1,scentLevel:.1,cutenessBonus:0,wildnessBonus:3,craft:{label:`敲制响铃小瓶盖`,stashCategory:`TRINKET`,stashYield:2,staminaCost:25,minStaminaRequired:40,minComfortLevel:2,staminaYield:1,flavorText:`用 1 件小奇物改造 2 个响铃瓶盖；Lv.2 起亦可消耗 25 体力直接拼装 1 个（绝不耽误 Lv.5 鼠窝升级）。`}}},Bd=[`📌 便签 #1：「明天记得交水电费……别再点凌晨两点的炸鸡了。」`,`📌 便签 #2：「方案第 5 版终于过了！回家买罐啤酒，给胖橘加根猫条。」`,`📌 便签 #3：「奇怪，厨房那块切达奶酪怎么少了一角？难道胖橘学会开冰箱了？」`,`📌 便签 #4：「外头下雨了，阳台窗缝又开始滴水……明天找房东修一下吧。」`,`📌 便签 #5：「深夜一个人加班的时候，总觉得踢脚线那边有小家伙在陪我。」`],Vd={enterCover:[`🛡️ 钻进沙发底缝的阴影里，世界一下子安静下来，能听见自己的小胡须轻轻呼吸。`,`🛡️ 冰箱底座贴地微凉，胖橘那两只巨大的毛茸茸橘爪就在 15cm 外晃过……`,`🛡️ 10cm 贴地隐蔽！木地板的缝隙和灰尘味道居然让人莫名安心。`],returnHome:[`🏡 钻过踢脚线的那一秒，冷蓝夜色被甩在身后，小窝里的纸灯笼正暖烘烘地亮着。`,`🏡 把战利品摆上小木架！虽然墙外是庞大的出租屋，但这里每一寸都属于灰豆。`,`🏡 听见小电风扇和纸灯笼的微光，今天也是平安归来的勇敢打工鼠。`],decoyTactic:[`🎯 “嗒啷！”清脆的响声滚向另一头，胖橘的绿铃铛立刻跟着转了方向！`,`🎯 10cm 的小个子不用硬碰硬，会借声音与气味的鼠才是客厅战术大师！`,`🎯 远处的弹簧鼠夹啪地空咬一口，剩下的只有滋滋香喷喷的战利品了。`],yarnBall:[`🧶 毛线球骨碌碌滚过木地板！胖橘的两只琥珀大眼瞬间变成了“O.O”！`,`🧶 趁大橘猫追着毛线团满屋扑腾，整片走廊都是灰豆的绿色通道！`]},Hd={firstDistract:`🔵 声东击西首胜！一颗弹珠滚出去的清脆回声，让整整十倍体型的胖橘乖乖跟着跑偏了路线。`,firstTrapDisarm:`💥 远程拆招大师！用弹珠从半米外砸响弹簧鼠夹，比用小爪爪硬拿安全一万倍。`,firstYarnBall:`🧶 客厅毛线球奇袭！原来胖橘心里还住着一只看到圆球就走不动道的小奶猫。`},Ud={day:1,stamina:100,maxStamina:100,nestComfortLevel:1,wildness:0,humanFavor:0,cuteness:0,collectedLootIds:[],stashLootIds:[],fridgeFoodIds:[`loot_cheese_fridge`],equippedOutfitId:`DEFAULT`,tonightHaulIds:[],completedGoalIds:[],openedBoxIdsTonight:[],unlockedComicIds:[],notebookNotes:[`🏡 灰豆的第一本观察手账：今晚可以从【客厅洞口】或【厨房洞口】潜出。`,`📅 墙上挂着四季日历！随着天数推移，出租屋会经历春夏秋冬与每周不同主题夜。`,`🐾 客厅西边新开了「胖橘猫猫房」，里面藏着高空猫墙跳板、食盆脆脆与小糯的神秘纸条！`],completedEndings:[],totalTripsCompleted:0,decoyInventory:{MARBLE:2,CRUMB:1,BELL:0},selectedDecoyType:`MARBLE`,catDistractCount:0,trapsDisarmedByDecoy:0},Wd=[`周一`,`周二`,`周三`,`周四`,`周五`,`周六`,`周日`],Gd={SPRING:{name:`春`,icon:`🌸`,skyColor:`#24234a`,moonColor:`#ffe5ec`,particleColor:`#ffb3c6`,particleKind:`PETAL`},SUMMER:{name:`夏`,icon:`🌿`,skyColor:`#13314a`,moonColor:`#e9ffdb`,particleColor:`#d9ed92`,particleKind:`FIREFLY`},AUTUMN:{name:`秋`,icon:`🍁`,skyColor:`#362135`,moonColor:`#ffd6a5`,particleColor:`#f4a261`,particleKind:`LEAF`},WINTER:{name:`冬`,icon:`❄️`,skyColor:`#182b4d`,moonColor:`#caf0f8`,particleColor:`#f0f7ff`,particleKind:`SNOW`}},Kd={DELIVERY_NIGHT:{name:`快递拆箱夜`,icon:`📦`,desc:`阳台与客厅角落新到了未封严的快递纸箱，按 F 撬开有惊喜盲盒！`},TAKEOUT_NIGHT:{name:`外卖夜宵夜`,icon:`🍜`,desc:`小陈点了香喷喷的深夜外卖！矮桌与餐桌旁刷出了牛皮纸夜宵袋！`},STORM_BLACKOUT:{name:`微暗雷雨夜`,icon:`⛈️`,desc:`主灯昏暗、窗外电闪雷鸣，胖橘听觉变弱，正是潜入高危区的好机会！`},TIDY_NIGHT:{name:`周末整理夜`,icon:`🧹`,desc:`小陈整理房间翻出了旧物件纸盒，快去角落寻宝解锁新故事！`}};function qd(e){let t=Math.max(1,Math.floor(e)),n=Math.floor((t-1)/7)+1,r=(t-1)%7,i=Wd[r],a=[`SPRING`,`SUMMER`,`AUTUMN`,`WINTER`][Math.floor((t-1)/3)%4],o=Gd[a],s=[`DELIVERY_NIGHT`,`STORM_BLACKOUT`,`TAKEOUT_NIGHT`,`STORM_BLACKOUT`,`TAKEOUT_NIGHT`,`DELIVERY_NIGHT`,`TIDY_NIGHT`][r],c=Kd[s],l=[{goalId:`goal_box_${t}`,goalText:`找到并撬开今晚的「${c.icon} ${c.name}」秘密盲盒`,goalRewardText:`+1 玻璃弹珠 · +12 体力`},{goalId:`goal_catroom_${t}`,goalText:`潜入客厅西侧「🐾 胖橘猫猫房」带回 1 件宝贝或触发奇遇`,goalRewardText:`+15 卖萌度 · +1 玻璃弹珠`},{goalId:`goal_haul_${t}`,goalText:`今晚成功运回任意 1 件战利品进鼠窝入账`,goalRewardText:`+10 野性 · +1 香味碎屑`}],u=l[(t-1)%l.length];return{day:t,week:n,weekdayIndex:r,weekdayLabel:i,season:a,seasonName:o.name,seasonIcon:o.icon,theme:s,themeName:c.name,themeIcon:c.icon,themeDesc:c.desc,skyColor:o.skyColor,moonColor:o.moonColor,particleColor:o.particleColor,particleKind:o.particleKind,goalId:u.goalId,goalText:u.goalText,goalRewardText:u.goalRewardText}}var Jd=6,Yd=10,Xd=48,Zd=14,Qd=.026,$d=9.8,ef=.52,tf=.38,nf=.42,rf=class{scene;root=new G;projectiles=[];waveRings=[];aimGroup=new G;aimLine;aimLinePositions=new Float32Array(147);aimDots=[];landingRing;landingRingMat;landingCenter;landingCenterMat;previewType=`MARBLE`;pendingThrownType=null;radarBoost=!1;spawnCounter=0;tmpVel=new W;tmpClosest=new W;tmpNormal=new W;simPos=new W;simVel=new W;constructor(e){this.scene=e,this.scene.add(this.root);for(let e=0;e<Jd;e++){let e=this.createPooledProjectile();this.projectiles.push(e),this.root.add(e.group)}for(let e=0;e<Yd;e++){let e=new si({color:5032432,side:2,transparent:!0,opacity:0,depthWrite:!1}),t=new K(new Eo(.84,1,40),e);t.rotation.x=-Math.PI/2,t.visible=!1,this.root.add(t),this.waveRings.push({mesh:t,material:e,active:!1,age:0,duration:.85,maxRadius:1})}let t=new kr;t.setAttribute(`position`,new mr(this.aimLinePositions,3));let n=new Oi({color:5032432,transparent:!0,opacity:.65});this.aimLine=new Ii(t,n),this.aimLine.frustumCulled=!1,this.aimGroup.add(this.aimLine);let r=new q(.014,10,8),i=new si({color:0xffffff,transparent:!0,opacity:.92});for(let e=0;e<Zd;e++){let e=new K(r,i);e.visible=!1,this.aimGroup.add(e),this.aimDots.push(e)}this.landingRingMat=new si({color:5032432,side:2,transparent:!0,opacity:.55,depthWrite:!1}),this.landingRing=new K(new Eo(.95,1,48),this.landingRingMat),this.landingRing.rotation.x=-Math.PI/2,this.aimGroup.add(this.landingRing),this.landingCenterMat=new si({color:0xffffff,side:2,transparent:!0,opacity:.85,depthWrite:!1}),this.landingCenter=new K(new Eo(.03,.085,24),this.landingCenterMat),this.landingCenter.rotation.x=-Math.PI/2,this.aimGroup.add(this.landingCenter),this.aimGroup.visible=!1,this.root.add(this.aimGroup)}createPooledProjectile(){let e=new G;e.visible=!1;let t=new G,n=new K(new q(Qd,20,16),Y(`#4cc9f0`,{emissive:`#1e96fc`,emissiveIntensity:.35}));n.castShadow=!0,X(n,.0022,`#1a1423`);let r=new K(new q(Qd*.46,12,10),new si({color:0xe0fbfc}));r.position.set(.006,.006,.006),t.add(n,r);let i=new G,a=new K(new Yi(.028,.03,.024,3),Y(`#ffd166`,{emissive:`#ff9f1c`,emissiveIntensity:.2}));a.castShadow=!0,X(a,.0022,`#1a1423`);let o=new K(new q(.013,12,10),Y(`#ffb703`));o.position.set(.015,.008,.012),i.add(a,o);let s=new G,c=new K(new q(.026,18,14),Y(`#ff9f1c`,{emissive:`#ff7b00`,emissiveIntensity:.3}));c.scale.set(1.05,.88,1.05),c.castShadow=!0,X(c,.0022,`#1a1423`);let l=new K(new Do(.025,.0055,8,20),Y(`#2ec4b6`));l.rotation.x=Math.PI/2,l.position.y=-.006;let u=new K(new q(.008,10,8),Y(`#ffd166`));return u.position.y=-.018,s.add(c,l,u),e.add(t,i,s),{group:e,visuals:{MARBLE:t,CRUMB:i,BELL:s},state:`IDLE`,type:`MARBLE`,position:new W,velocity:new W,bounces:0,maxBounces:2,flightTime:0,settleAge:0,spawnOrder:0,disarmedTrapIds:[],triggeredYarn:!1}}setPreviewType(e){this.previewType=e}setRadarBoost(e){this.radarBoost=e}isBlockedInNest(e){return e.z<-3.14}launchDecoy(e,t,n,r,i){if(this.isBlockedInNest(t))return!1;if(i){let t=i.decoyInventory[e]??0;if(t<=0)return!1;i.decoyInventory[e]=t-1}let a=this.acquireProjectileSlot(),o=zd[e];return a.state=`FLYING`,a.type=e,a.position.copy(t),a.position.y=Math.max(.036,a.position.y),this.computeLaunchVelocity(n,r,a.velocity),a.bounces=0,a.maxBounces=o.maxBounces,a.flightTime=0,a.settleAge=0,a.spawnOrder=++this.spawnCounter,a.disarmedTrapIds=[],a.triggeredYarn=!1,a.visuals.MARBLE.visible=e===`MARBLE`,a.visuals.CRUMB.visible=e===`CRUMB`,a.visuals.BELL.visible=e===`BELL`,a.group.position.copy(a.position),a.group.scale.setScalar(1),a.group.visible=!0,this.previewType=e,this.pendingThrownType=e,!0}acquireProjectileSlot(){let e=this.projectiles.find(e=>e.state===`IDLE`);if(e)return e;let t=null;for(let e of this.projectiles)e.state===`SETTLED`&&(!t||e.spawnOrder<t.spawnOrder)&&(t=e);if(t)return t;let n=this.projectiles[0];for(let e of this.projectiles)e.spawnOrder<n.spawnOrder&&(n=e);return n}computeLaunchVelocity(e,t,n){n.copy(e),n.lengthSq()<1e-6?n.set(0,0,-1):n.normalize();let r=4.4,i=1.35+Math.max(0,Math.sin(t))*.35;return n.set(n.x*r,H.clamp(n.y*r+i,-2.5,5.4),n.z*r),n}spawnWaveRing(e,t,n,r,i,a=.85){let o=this.waveRings.find(e=>!e.active);o||=this.waveRings.reduce((e,t)=>t.age>e.age?t:e,this.waveRings[0]),o.active=!0,o.age=0,o.duration=a,o.maxRadius=r,o.material.color.set(i),o.material.opacity=this.radarBoost?.95:.78,o.mesh.position.set(e,Math.max(.015,t+.015),n),o.mesh.scale.setScalar(.08),o.mesh.visible=!0}update(e,t,n,r,i,a){a&&(this.previewType=a);let o=this.pendingThrownType;this.pendingThrownType=null;let s=[],c=[];n&&!this.isBlockedInNest(r)?this.updateAimPreview(t,r,i,this.previewType):this.aimGroup.visible=!1;let l=0,u=Math.max(1,Math.ceil(e/.01)),d=e/u;for(let n of this.projectiles){if(n.state===`IDLE`)continue;if(n.state===`SETTLED`){if(n.settleAge+=e,n.settleAge>=2.2)n.state=`IDLE`,n.group.visible=!1;else if(n.settleAge>1.5){let e=Math.max(.05,1-(n.settleAge-1.5)/.7);n.group.scale.setScalar(e)}continue}l+=1,n.flightTime+=e;let r=!1;for(let e=0;e<u;e++)if(n.velocity.y-=$d*d,n.position.addScaledVector(n.velocity,d),this.checkInteractiveHits(n,t),this.resolveBounceCollisions(n.position,n.velocity,t)){n.bounces+=1;let e=n.velocity.length();s.push({type:n.type,position:{x:n.position.x,y:n.position.y,z:n.position.z},speed:e});let i=zd[n.type];if(n.bounces>n.maxBounces||e<.22||n.flightTime>2){this.finalizeImpact(n,t,c),r=!0;break}this.spawnWaveRing(n.position.x,n.position.y,n.position.z,Math.min(1.1,i.lureRadius*.28),i.color,.42)}else if(n.flightTime>2.2){this.finalizeImpact(n,t,c),r=!0;break}r||(n.group.position.copy(n.position),n.group.rotation.x+=n.velocity.z*e*8,n.group.rotation.z-=n.velocity.x*e*8)}for(let t of this.waveRings){if(!t.active)continue;t.age+=e;let n=t.age/t.duration;if(n>=1){t.active=!1,t.mesh.visible=!1;continue}let r=H.lerp(.12,t.maxRadius,1-(1-n)**2);t.mesh.scale.setScalar(r);let i=this.radarBoost?.92:.72;t.material.opacity=Math.max(0,(1-n)*i)}return{thrownType:o,bounces:s,impacts:c,activeCount:l}}checkInteractiveHits(e,t){if(zd[e.type].disarmsTrap)for(let n of t.traps)n.type!==`SPRING`||n.triggered||e.disarmedTrapIds.includes(n.id)||e.position.distanceTo(n.position)<=tf&&(n.triggered=!0,t.triggerTrapSnapVisual?.(n.id),e.disarmedTrapIds.push(n.id),this.spawnWaveRing(n.position.x,n.position.y,n.position.z,.75,`#ff595e`,.6));if(!e.triggeredYarn&&t.yarnBall&&t.yarnBall.cooldown<=0){let n=t.yarnBall;if(e.position.distanceTo(n.position)<=nf){e.triggeredYarn=!0;let t=this.tmpNormal.set(n.position.x-e.position.x,0,n.position.z-e.position.z);t.lengthSq()<1e-4&&t.set(e.velocity.x,0,e.velocity.z),t.lengthSq()<1e-4&&t.set(1,0,0),t.normalize(),n.velocity.set(t.x*2.6,0,t.z*2.6),this.spawnWaveRing(n.position.x,.02,n.position.z,1.15,`#ff9f1c`,.65)}}}finalizeImpact(e,t,n){this.checkInteractiveHits(e,t);let r=zd[e.type];e.state=`SETTLED`,e.settleAge=0,e.velocity.set(0,0,0),e.group.position.copy(e.position);let i=e.position.clone(),a=this.radarBoost?r.lureRadius*1.12:r.lureRadius;this.spawnWaveRing(i.x,i.y,i.z,a,r.color,.95),this.spawnWaveRing(i.x,i.y,i.z,a*.55,`#ffffff`,.65),n.push({position:i,decoyType:e.type,radius:a,duration:r.lureDuration,disarmedTrapIds:[...e.disarmedTrapIds],triggeredYarn:e.triggeredYarn})}resolveBounceCollisions(e,t,n){let r=Qd,i=n.worldBounds,a=!1,o=this.tmpNormal.set(0,0,0);e.y<r&&(e.y=r,t.y<0&&(t.y=-t.y*ef,t.x*=.84,t.z*=.84,o.set(0,1,0),a=!0)),e.x<i.minX+r?(e.x=i.minX+r,t.x<0&&(t.x=-t.x*ef,o.set(1,0,0),a=!0)):e.x>i.maxX-r&&(e.x=i.maxX-r,t.x>0&&(t.x=-t.x*ef,o.set(-1,0,0),a=!0)),e.z<i.minZ+r?(e.z=i.minZ+r,t.z<0&&(t.z=-t.z*ef,o.set(0,0,1),a=!0)):e.z>i.maxZ-r&&(e.z=i.maxZ-r,t.z>0&&(t.z=-t.z*ef,o.set(0,0,-1),a=!0));for(let i of n.colliders){let n=i.box;this.tmpClosest.set(H.clamp(e.x,n.min.x,n.max.x),H.clamp(e.y,n.min.y,n.max.y),H.clamp(e.z,n.min.z,n.max.z));let s=e.x-this.tmpClosest.x,c=e.y-this.tmpClosest.y,l=e.z-this.tmpClosest.z,u=s*s+c*c+l*l;if(!(u>=r*r)){if(u>1e-8){let n=Math.sqrt(u),i=s/n,d=c/n,f=l/n;e.x+=i*(r-n),e.y+=d*(r-n),e.z+=f*(r-n);let p=t.x*i+t.y*d+t.z*f;p<0&&(t.x-=1.52*p*i,t.y-=1.52*p*d,t.z-=1.52*p*f,Math.abs(d)>.7&&(t.x*=.86,t.z*=.86),o.set(i,d,f),a=!0)}else{let i=Math.abs(e.x-n.min.x),s=Math.abs(n.max.x-e.x),c=Math.abs(e.y-n.min.y),l=Math.abs(n.max.y-e.y),u=Math.abs(e.z-n.min.z),d=Math.abs(n.max.z-e.z),f=Math.min(i,s,c,l,u,d),p=0,m=0,h=0;f===l?(e.y=n.max.y+r,m=1):f===c?(e.y=n.min.y-r,m=-1):f===i?(e.x=n.min.x-r,p=-1):f===s?(e.x=n.max.x+r,p=1):f===u?(e.z=n.min.z-r,h=-1):(e.z=n.max.z+r,h=1);let g=t.x*p+t.y*m+t.z*h;g<0&&(t.x-=1.52*g*p,t.y-=1.52*g*m,t.z-=1.52*g*h),o.set(p,m,h),a=!0}}}return a?o:null}updateAimPreview(e,t,n,r){let i=zd[r],a=Math.asin(H.clamp(n.y,-.99,.99));this.simPos.copy(t),this.simPos.y=Math.max(.036,this.simPos.y),this.computeLaunchVelocity(n,a,this.simVel);let o=.025,s=0;this.aimLinePositions[0]=this.simPos.x,this.aimLinePositions[1]=this.simPos.y,this.aimLinePositions[2]=this.simPos.z;for(let t=1;t<=Xd;t++){this.simVel.y-=$d*o,this.simPos.addScaledVector(this.simVel,o);let n=this.resolveBounceCollisions(this.simPos,this.tmpVel.copy(this.simVel),e);if(this.aimLinePositions[t*3]=this.simPos.x,this.aimLinePositions[t*3+1]=this.simPos.y,this.aimLinePositions[t*3+2]=this.simPos.z,s=t,n){for(let e=t+1;e<=Xd;e++)this.aimLinePositions[e*3]=this.simPos.x,this.aimLinePositions[e*3+1]=this.simPos.y,this.aimLinePositions[e*3+2]=this.simPos.z;break}}let c=this.aimLine.geometry.attributes.position;c.needsUpdate=!0,this.aimLine.material.color.set(i.color);for(let e=0;e<Zd;e++){let t=(e+1)/15,n=Math.min(s,Math.max(0,Math.round(t*s))),r=this.aimDots[e];r.position.set(this.aimLinePositions[n*3],this.aimLinePositions[n*3+1],this.aimLinePositions[n*3+2]),r.visible=!0}let l=this.aimLinePositions[s*3],u=this.aimLinePositions[s*3+1],d=this.aimLinePositions[s*3+2],f=this.findSurfaceBelow(l,u,d,e)+.015;this.landingRingMat.color.set(i.color),this.landingRing.position.set(l,f,d),this.landingRing.scale.setScalar(i.lureRadius),this.landingCenterMat.color.set(i.color),this.landingCenter.position.set(l,f+.002,d),this.aimGroup.visible=!0}findSurfaceBelow(e,t,n,r){let i=0;for(let a of r.colliders){let r=a.box;e>=r.min.x&&e<=r.max.x&&n>=r.min.z&&n<=r.max.z&&r.max.y<=t+.04&&r.max.y>i&&(i=r.max.y)}return i}reset(){this.pendingThrownType=null,this.aimGroup.visible=!1;for(let e of this.projectiles)e.state=`IDLE`,e.group.visible=!1,e.disarmedTrapIds=[],e.triggeredYarn=!1;for(let e of this.waveRings)e.active=!1,e.mesh.visible=!1}dispose(){this.reset(),this.scene.remove(this.root),this.root.traverse(e=>{(e instanceof K||e instanceof Ii)&&(e.geometry.dispose(),Array.isArray(e.material)?e.material.forEach(e=>e.dispose()):e.material.dispose())})}},af=class{root;callbacks;chaseVignette;calmVignette;dayBadge;themeBadge;goalChip;zoneBadge;catBadge;staminaFill;staminaText;noiseFill;noiseText;haulText;decoySlotEl;decoyActiveText;decoyChipsRow;coverReliefBadge;radarWrap;radarFill;promptEl;toastEl;alertBanner;glueBar;glueFill;carriedChip;carriedName;snoutHud;whiskersLeft;whiskersRight;pawLeft;pawRight;crosshairEl;lockOverlay;lockSubtitle;sleepFadeEl;sleepFadeText;emoteBurstEl;interactivePanelEl;emoteHudTimer=0;activeHudEmote=null;muteBtn;viewBtn;menuMuteBtn;menuViewBtn;touchControlsEl;touchJoyZone;touchJoyKnob;touchInteractBtn;touchJumpBtn;touchSneakBtn;touchDecoyBtn;touchSleepBtn;touchSecondaryBtn;joyTouchId=null;isTouchMode;toastTimer=null;flavorCooldowns=new Map;lastFlavorMessage=``;lastDecoyKey=``;constructor(e,t){this.root=e,this.callbacks=t,this.isTouchMode=!!t.isTouchMode,this.isTouchMode&&document.body.classList.add(`touch-mode`),this.render()}render(){this.root.innerHTML=`
      <div class="hud-wrapper">
        <div class="chase-vignette" data-ref="vignette"></div>
        <div class="calm-vignette" data-ref="calm-vignette"></div>

        <!-- 左上状态卡片 -->
        <div class="hud-top-left">
          <div class="cartoon-card hud-stats-card">
            <div class="hud-row">
              <span class="hud-pill" data-ref="day-badge">🌸 春 · 第1周 周一</span>
              <span class="hud-pill safe" data-ref="zone-badge">🛋️ 客厅区</span>
            </div>
            <div class="hud-row hud-calendar-row">
              <span class="hud-pill season" data-ref="theme-badge">📦 快递拆箱夜</span>
            </div>
            <div class="hud-row">
              <span>🐭 灰豆体力</span>
              <span data-ref="stamina-text">100 / 100</span>
            </div>
            <div class="bar-track">
              <div class="bar-fill stamina" data-ref="stamina-fill" style="width: 100%"></div>
            </div>
            <div class="hud-row">
              <span>🐾 脚步噪音</span>
              <span data-ref="noise-text">安静潜行</span>
            </div>
            <div class="bar-track">
              <div class="bar-fill noise" data-ref="noise-fill" style="width: 0%"></div>
            </div>
            <div class="hud-row">
              <span>🐱 胖橘动向</span>
              <span class="hud-pill" data-ref="cat-badge">巡逻中</span>
            </div>
          </div>

          <div class="hud-goal-chip" data-ref="goal-chip">
            🎯 今晚小便签：探索出租屋
          </div>

          <div class="hud-cover-badge" data-ref="cover-relief-badge">
            🛡️ 掩体遮蔽 · 胖橘看不见
          </div>
        </div>

        <!-- 右上战利品、诱饵战术槽、视角切换与嗅觉雷达图例 -->
        <div class="hud-top-right">
          <div class="cartoon-card hud-haul-badge">
            <span data-ref="haul-text">🎒 今晚入账：0 件</span>
            <button class="cartoon-btn teal hud-mini-btn" data-ref="view-btn">👁️ 第一人称 (V)</button>
            <button class="cartoon-btn hud-mini-btn" data-ref="mute-btn">🔊 音效开</button>
            <button class="cartoon-btn blue hud-mini-btn touch-only-btn" data-ref="touch-notebook-btn">📖 手账</button>
            <button class="cartoon-btn hud-mini-btn touch-only-btn" data-ref="touch-menu-btn">☰ 菜单</button>
          </div>

          <div class="cartoon-card hud-decoy-slot" data-ref="decoy-slot">
            <div class="hud-decoy-main">
              <span data-ref="decoy-active-text">🔵 玻璃弹珠 ×2</span>
              <span class="hud-decoy-keys">[Q投掷 / R切换]</span>
            </div>
            <div class="hud-decoy-chips" data-ref="decoy-chips-row"></div>
          </div>

          <div class="hud-radar-legend" data-ref="radar-wrap" style="display:none;flex-direction:column;gap:5px;width:275px">
            <div style="display:flex;justify-content:space-between;gap:6px">
              <span>👃 嗅觉雷达透视中</span>
              <span>金食/蓝线索/紫奇物/红陷阱</span>
            </div>
            <div class="bar-track" style="height:8px">
              <div class="bar-fill radar" data-ref="radar-fill" style="width:100%"></div>
            </div>
          </div>
        </div>

        <!-- 中心准星与动态提示 -->
        <div class="hud-crosshair" data-ref="crosshair"></div>
        <div class="hud-alert-banner" data-ref="alert-banner">⚠️ MEOW! 胖橘发现你了！快钻沙发底或冰箱底！</div>
        <div class="hud-toast" data-ref="toast"></div>
        <div class="hud-prompt" data-ref="prompt"></div>

        <!-- 粘鼠板挣脱条 -->
        <div class="hud-glue-bar" data-ref="glue-bar">
          <div>🟩 踩中荧光粘鼠板！疯狂连按 Space / WASD 挣脱！</div>
          <div class="bar-track" style="margin-top:6px">
            <div class="bar-fill stamina" data-ref="glue-fill" style="width:0%"></div>
          </div>
        </div>

        <!-- 嘴里叼着的物品 -->
        <div class="hud-carried-chip" data-ref="carried-chip">
          <span>🧀 嘴里叼着：</span>
          <span data-ref="carried-name"></span>
          <span style="color:#d62828">（带回踢脚线洞口或走进鼠窝自动入账）</span>
        </div>

        <!-- 第一人称自然余光胡须 -->
        <div class="rat-snout-hud" data-ref="snout-hud">
          <svg class="rat-snout-svg" viewBox="0 0 1200 160" preserveAspectRatio="xMidYMax slice" fill="none">
            <defs>
              <linearGradient id="whiskerFadeL" x1="420" y1="150" x2="90" y2="85" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stop-color="#fff8ee" stop-opacity="0.72"/>
                <stop offset="70%" stop-color="#fff8ee" stop-opacity="0.52"/>
                <stop offset="100%" stop-color="#fff8ee" stop-opacity="0"/>
              </linearGradient>
              <linearGradient id="whiskerFadeR" x1="780" y1="150" x2="1110" y2="85" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stop-color="#fff8ee" stop-opacity="0.72"/>
                <stop offset="70%" stop-color="#fff8ee" stop-opacity="0.52"/>
                <stop offset="100%" stop-color="#fff8ee" stop-opacity="0"/>
              </linearGradient>
              <linearGradient id="whiskerInkL" x1="420" y1="150" x2="90" y2="85" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stop-color="#221714" stop-opacity="0.58"/>
                <stop offset="72%" stop-color="#221714" stop-opacity="0.35"/>
                <stop offset="100%" stop-color="#221714" stop-opacity="0"/>
              </linearGradient>
              <linearGradient id="whiskerInkR" x1="780" y1="150" x2="1110" y2="85" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stop-color="#221714" stop-opacity="0.58"/>
                <stop offset="72%" stop-color="#221714" stop-opacity="0.35"/>
                <stop offset="100%" stop-color="#221714" stop-opacity="0"/>
              </linearGradient>
            </defs>

            <g class="rat-whisker-group-left" data-ref="whiskers-left">
              <path d="M420 165 Q295 112 125 84" stroke="url(#whiskerInkL)" stroke-width="3.6" stroke-linecap="round"/>
              <path d="M420 165 Q295 112 125 84" stroke="url(#whiskerFadeL)" stroke-width="1.6" stroke-linecap="round"/>
              <path d="M405 168 Q272 132 95 118" stroke="url(#whiskerInkL)" stroke-width="3.4" stroke-linecap="round"/>
              <path d="M405 168 Q272 132 95 118" stroke="url(#whiskerFadeL)" stroke-width="1.5" stroke-linecap="round"/>
              <path d="M392 172 Q265 152 120 148" stroke="url(#whiskerInkL)" stroke-width="3.0" stroke-linecap="round"/>
              <path d="M392 172 Q265 152 120 148" stroke="url(#whiskerFadeL)" stroke-width="1.3" stroke-linecap="round"/>
            </g>

            <g class="rat-whisker-group-right" data-ref="whiskers-right">
              <path d="M780 165 Q905 112 1075 84" stroke="url(#whiskerInkR)" stroke-width="3.6" stroke-linecap="round"/>
              <path d="M780 165 Q905 112 1075 84" stroke="url(#whiskerFadeR)" stroke-width="1.6" stroke-linecap="round"/>
              <path d="M795 168 Q928 132 1105 118" stroke="url(#whiskerInkR)" stroke-width="3.4" stroke-linecap="round"/>
              <path d="M795 168 Q928 132 1105 118" stroke="url(#whiskerFadeR)" stroke-width="1.5" stroke-linecap="round"/>
              <path d="M808 172 Q935 152 1080 148" stroke="url(#whiskerInkR)" stroke-width="3.0" stroke-linecap="round"/>
              <path d="M808 172 Q935 152 1080 148" stroke="url(#whiskerFadeR)" stroke-width="1.3" stroke-linecap="round"/>
            </g>
          </svg>
        </div>

        <!-- 软萌灰豆小爪爪 (仅第一人称显示) -->
        <svg class="rat-paw-left" data-ref="paw-left" viewBox="0 0 150 130" fill="none">
          <path d="M26 132 C28 88 46 66 74 62 C102 58 122 82 122 132 Z" fill="#a6a39c" stroke="#221714" stroke-width="4.5"/>
          <ellipse cx="50" cy="64" rx="11" ry="17" transform="rotate(-18 50 64)" fill="#f3b0ac" stroke="#221714" stroke-width="4"/>
          <ellipse cx="72" cy="54" rx="11" ry="18" fill="#f3b0ac" stroke="#221714" stroke-width="4"/>
          <ellipse cx="95" cy="60" rx="10.5" ry="17" transform="rotate(16 95 60)" fill="#f3b0ac" stroke="#221714" stroke-width="4"/>
          <ellipse cx="111" cy="76" rx="9" ry="14" transform="rotate(34 111 76)" fill="#f3b0ac" stroke="#221714" stroke-width="3.8"/>
          <ellipse cx="75" cy="92" rx="22" ry="15" fill="#f9d4d1" stroke="#221714" stroke-width="3.2"/>
        </svg>

        <svg class="rat-paw-right" data-ref="paw-right" viewBox="0 0 150 130" fill="none">
          <path d="M28 132 C28 82 48 58 76 62 C104 66 122 88 124 132 Z" fill="#a6a39c" stroke="#221714" stroke-width="4.5"/>
          <ellipse cx="39" cy="76" rx="9" ry="14" transform="rotate(-34 39 76)" fill="#f3b0ac" stroke="#221714" stroke-width="3.8"/>
          <ellipse cx="55" cy="60" rx="10.5" ry="17" transform="rotate(-16 55 60)" fill="#f3b0ac" stroke="#221714" stroke-width="4"/>
          <ellipse cx="78" cy="54" rx="11" ry="18" fill="#f3b0ac" stroke="#221714" stroke-width="4"/>
          <ellipse cx="100" cy="64" rx="11" ry="17" transform="rotate(18 100 64)" fill="#f3b0ac" stroke="#221714" stroke-width="4"/>
          <ellipse cx="75" cy="92" rx="22" ry="15" fill="#f9d4d1" stroke="#221714" stroke-width="3.2"/>
        </svg>

        <!-- 底部简洁操作指引（桌面端） -->
        <div class="hud-controls-bar">
          <span><kbd>WASD</kbd>移动</span>
          <span><kbd>Shift</kbd>潜行</span>
          <span><kbd>Space</kbd>弹跳</span>
          <span><kbd>Q</kbd>抛弹珠</span>
          <span><kbd>R</kbd>切诱饵</span>
          <span><kbd>V</kbd>切视角</span>
          <span><kbd>E</kbd>嗅觉雷达</span>
          <span><kbd>F</kbd>互动</span>
          <span><kbd>Tab</kbd>手账本</span>
          <span><kbd>ESC</kbd>菜单</span>
        </div>

        <!-- 移动端双指触控操作层（左摇杆 + 右动作键 + 滑动画面转视角） -->
        <div class="touch-controls-layer" data-ref="touch-controls">
          <div class="touch-joystick-zone" data-ref="touch-joy-zone">
            <div class="touch-joystick-base">
              <div class="touch-joystick-knob" data-ref="touch-joy-knob">🐾</div>
            </div>
          </div>

          <div class="touch-action-pad">
            <div class="touch-context-row">
              <button class="touch-btn sleep-night" data-ref="touch-sleep-btn" style="display:none">🌙 睡到明晚</button>
              <button class="touch-btn secondary" data-ref="touch-secondary-btn" style="display:none">🔌 关电视</button>
            </div>
            <div class="touch-sub-row">
              <button class="touch-btn sneak" data-ref="touch-sneak-btn">🤫 潜行</button>
              <button class="touch-btn radar" data-ref="touch-radar-btn">👃 嗅觉</button>
              <button class="touch-btn decoy" data-ref="touch-decoy-btn">🎯 抛饵</button>
            </div>
            <div class="touch-main-row">
              <button class="touch-btn interact" data-ref="touch-interact-btn">✨ 互动</button>
              <button class="touch-btn jump" data-ref="touch-jump-btn">⬆️ 跳</button>
            </div>
          </div>
        </div>

        <!-- 睡到明晚柔和渐暗过渡幕 -->
        <div class="sleep-fade-overlay" data-ref="sleep-fade">
          <div class="sleep-fade-text" data-ref="sleep-fade-text">🌙 晚安好梦…</div>
        </div>
        <div class="hud-emote-burst" data-ref="emote-burst"></div>
        <!-- 冰箱存取面板 / 民谣吉他和弦演奏台 -->
        <div class="nest-interactive-layer" data-ref="interactive-panel"></div>

        <!-- 清爽紧凑的暂停 / 启动菜单（不再堆满说明墙） -->
        <div class="lock-overlay" data-ref="lock-overlay">
          <div class="lock-card compact-menu">
            <div class="lock-badge">🐭 踢脚线下的鼠鼠 · Baseboard Whiskers</div>
            <h1 class="lock-title" style="font-size:24px">出租屋大冒险</h1>
            <p class="lock-subtitle" data-ref="lock-subtitle">
              10cm 贴地潜行 · 声波小弹珠 · 温馨 3D 鼠窝小家
            </p>
            <div class="menu-stack">
              <button class="cartoon-btn primary" data-ref="btn-start-3d">▶ 继续游玩（原地恢复）</button>
              <button class="cartoon-btn blue" data-ref="btn-open-nest">📖 打开《鼠鼠手账本》（储物 / 工坊 / 结局）</button>
              <button class="cartoon-btn teal" data-ref="btn-walk-nest">🏡 回到温馨 3D 鼠窝小房间</button>
            </div>
            <div class="menu-utils-row">
              <button class="cartoon-btn" style="padding:6px 12px;font-size:12px" data-ref="menu-view-btn">👁️ 切换第一/第三人称</button>
              <button class="cartoon-btn" style="padding:6px 12px;font-size:12px" data-ref="menu-mute-btn">🔊 音效开</button>
              <button class="cartoon-btn" style="padding:6px 12px;font-size:12px;background:#e9ecef" data-ref="menu-reset-btn">🔄 重置存档</button>
            </div>
          </div>
        </div>
      </div>
    `;let e=e=>this.root.querySelector(`[data-ref="${e}"]`);this.chaseVignette=e(`vignette`),this.calmVignette=e(`calm-vignette`),this.dayBadge=e(`day-badge`),this.themeBadge=e(`theme-badge`),this.goalChip=e(`goal-chip`),this.zoneBadge=e(`zone-badge`),this.catBadge=e(`cat-badge`),this.staminaFill=e(`stamina-fill`),this.staminaText=e(`stamina-text`),this.noiseFill=e(`noise-fill`),this.noiseText=e(`noise-text`),this.haulText=e(`haul-text`),this.decoySlotEl=e(`decoy-slot`),this.decoyActiveText=e(`decoy-active-text`),this.decoyChipsRow=e(`decoy-chips-row`),this.coverReliefBadge=e(`cover-relief-badge`),this.radarWrap=e(`radar-wrap`),this.radarFill=e(`radar-fill`),this.promptEl=e(`prompt`),this.toastEl=e(`toast`),this.alertBanner=e(`alert-banner`),this.glueBar=e(`glue-bar`),this.glueFill=e(`glue-fill`),this.carriedChip=e(`carried-chip`),this.carriedName=e(`carried-name`),this.snoutHud=e(`snout-hud`),this.whiskersLeft=this.root.querySelector(`[data-ref="whiskers-left"]`),this.whiskersRight=this.root.querySelector(`[data-ref="whiskers-right"]`),this.pawLeft=e(`paw-left`),this.pawRight=e(`paw-right`),this.crosshairEl=e(`crosshair`),this.lockOverlay=e(`lock-overlay`),this.lockSubtitle=e(`lock-subtitle`),this.sleepFadeEl=e(`sleep-fade`),this.sleepFadeText=e(`sleep-fade-text`),this.emoteBurstEl=e(`emote-burst`),this.interactivePanelEl=e(`interactive-panel`),this.muteBtn=e(`mute-btn`),this.viewBtn=e(`view-btn`),this.menuMuteBtn=e(`menu-mute-btn`),this.menuViewBtn=e(`menu-view-btn`),this.touchControlsEl=e(`touch-controls`),this.touchJoyZone=e(`touch-joy-zone`),this.touchJoyKnob=e(`touch-joy-knob`),this.touchInteractBtn=e(`touch-interact-btn`),this.touchJumpBtn=e(`touch-jump-btn`),this.touchSneakBtn=e(`touch-sneak-btn`),this.touchDecoyBtn=e(`touch-decoy-btn`),this.touchSleepBtn=e(`touch-sleep-btn`),this.touchSecondaryBtn=e(`touch-secondary-btn`),e(`btn-start-3d`).addEventListener(`click`,()=>this.callbacks.onClickStart3D()),e(`btn-walk-nest`).addEventListener(`click`,()=>this.callbacks.onWalkInNestRoom()),e(`btn-open-nest`).addEventListener(`click`,()=>this.callbacks.onOpenNestDay());let t=()=>{let e=this.callbacks.onToggleViewMode();this.syncViewModeUI(e)},n=()=>{let e=this.callbacks.onToggleMute()?`🔇 音效关`:`🔊 音效开`;this.muteBtn.textContent=e,this.menuMuteBtn.textContent=e};this.viewBtn.addEventListener(`click`,t),this.menuViewBtn.addEventListener(`click`,t),this.muteBtn.addEventListener(`click`,n),this.menuMuteBtn.addEventListener(`click`,n),e(`touch-notebook-btn`).addEventListener(`click`,()=>this.callbacks.onOpenNestDay()),e(`touch-menu-btn`).addEventListener(`click`,()=>this.callbacks.onTouchPauseMenu?.()),this.decoySlotEl.addEventListener(`click`,()=>{this.isTouchMode&&this.callbacks.onTouchDecoyCycle?.()}),this.promptEl.addEventListener(`click`,()=>{this.isTouchMode&&this.callbacks.onTouchInteract?.()}),e(`menu-reset-btn`).addEventListener(`click`,()=>{window.confirm(`确定清空本地存档，从第 1 晚重新开始吗？`)&&this.callbacks.onResetSave?.()}),this.bindTouchControls()}bindTouchControls(){let e=(e,t)=>{let n=this.touchJoyZone.getBoundingClientRect(),r=n.left+n.width/2,i=n.top+n.height/2,a=Math.max(32,n.width*.36),o=e-r,s=t-i,c=Math.hypot(o,s);c>a&&(o=o/c*a,s=s/c*a),this.touchJoyKnob.style.transform=`translate(${o}px, ${s}px)`,this.callbacks.onTouchMove?.(o/a,-s/a)},t=()=>{this.joyTouchId=null,this.touchJoyKnob.style.transform=`translate(0px, 0px)`,this.callbacks.onTouchMove?.(0,0)};this.touchJoyZone.addEventListener(`touchstart`,t=>{if(t.preventDefault(),t.stopPropagation(),this.joyTouchId!==null)return;let n=t.changedTouches[0];n&&(this.joyTouchId=n.identifier,e(n.clientX,n.clientY))},{passive:!1}),this.touchJoyZone.addEventListener(`touchmove`,t=>{if(this.joyTouchId!==null){t.preventDefault(),t.stopPropagation();for(let n=0;n<t.touches.length;n++)if(t.touches[n].identifier===this.joyTouchId){e(t.touches[n].clientX,t.touches[n].clientY);break}}},{passive:!1});let n=e=>{if(this.joyTouchId!==null){for(let n=0;n<e.changedTouches.length;n++)if(e.changedTouches[n].identifier===this.joyTouchId){e.preventDefault(),e.stopPropagation(),t();break}}};this.touchJoyZone.addEventListener(`touchend`,n,{passive:!1}),this.touchJoyZone.addEventListener(`touchcancel`,n,{passive:!1});let r=(e,t)=>{e.addEventListener(`touchstart`,n=>{n.preventDefault(),n.stopPropagation(),e.classList.add(`pressed`),t()},{passive:!1});let n=t=>{t.stopPropagation(),e.classList.remove(`pressed`)};e.addEventListener(`touchend`,n),e.addEventListener(`touchcancel`,n),e.addEventListener(`click`,e=>{this.isTouchMode||(e.stopPropagation(),t())})};r(this.touchJumpBtn,()=>this.callbacks.onTouchJump?.()),r(this.touchInteractBtn,()=>this.callbacks.onTouchInteract?.()),r(this.touchSecondaryBtn,()=>this.callbacks.onTouchSecondaryInteract?.()),r(this.touchSleepBtn,()=>this.callbacks.onTouchSleepNextNight?.()),r(this.root.querySelector(`[data-ref="touch-radar-btn"]`),()=>this.callbacks.onTouchSmellRadar?.()),r(this.touchSneakBtn,()=>{let e=this.callbacks.onTouchToggleSneak?.()??!1;this.touchSneakBtn.classList.toggle(`active`,e)}),this.touchDecoyBtn.addEventListener(`touchstart`,e=>{e.preventDefault(),e.stopPropagation(),this.touchDecoyBtn.classList.add(`pressed`),this.callbacks.onTouchDecoyAimStart?.()},{passive:!1});let i=e=>{e.preventDefault(),e.stopPropagation(),this.touchDecoyBtn.classList.remove(`pressed`),this.callbacks.onTouchDecoyAimRelease?.()};this.touchDecoyBtn.addEventListener(`touchend`,i,{passive:!1}),this.touchDecoyBtn.addEventListener(`touchcancel`,i,{passive:!1})}setTouchControlsVisible(e){this.touchControlsEl.classList.toggle(`hidden-layer`,!e),!e&&this.joyTouchId!==null&&(this.joyTouchId=null,this.touchJoyKnob.style.transform=`translate(0px, 0px)`,this.callbacks.onTouchMove?.(0,0))}syncViewModeUI(e){let t=e===`FIRST_PERSON`;this.viewBtn.textContent=t?`👁️ 第一人称 (V)`:`🐭 第三人称 (V)`,this.menuViewBtn.textContent=t?`👁️ 当前：第一人称`:`🐭 当前：第三人称`,this.snoutHud.style.display=t?`block`:`none`,this.pawLeft.style.display=t?`block`:`none`,this.pawRight.style.display=t?`block`:`none`,this.crosshairEl.style.opacity=t?`1`:`0.45`}hideInteractivePanel(){this.interactivePanelEl.innerHTML=``}showGuitarChordDeck(e){let t=[{idx:0,key:`1`,name:`C`,sub:`明朗大调`},{idx:1,key:`2`,name:`G`,sub:`温暖民谣`},{idx:2,key:`3`,name:`Am`,sub:`温柔晚风`},{idx:3,key:`4`,name:`Em`,sub:`深夜思念`},{idx:4,key:`5`,name:`F`,sub:`治愈过渡`},{idx:5,key:`6`,name:`Dm7`,sub:`慵懒爵士`},{idx:6,key:`7`,name:`G7`,sub:`收尾余韵`}];this.interactivePanelEl.innerHTML=`
      <div class="guitar-chord-deck" data-ref="guitar-deck">
        <div class="deck-header">
          <span>🎸 灰豆的民谣吉他演奏台 · 点击和弦或按键盘 <kbd>1</kbd>~<kbd>7</kbd> 拨弦！</span>
          <div style="display:flex;gap:8px;align-items:center">
            <button class="cartoon-btn yellow" style="padding:5px 12px;font-size:12px" data-ref="btn-guitar-auto">🎵 自动弹一段卡农</button>
            <button class="cartoon-btn" style="padding:5px 12px;font-size:12px;background:#e9ecef" data-ref="btn-guitar-close">✕ 放下吉他 (ESC)</button>
          </div>
        </div>
        <div class="chord-keys-row">
          ${t.map(e=>`
              <button class="cartoon-btn chord-btn" data-chord-idx="${e.idx}" data-chord-name="${e.name}">
                <span class="chord-kbd">${e.key}</span>
                <span class="chord-title">${e.name}</span>
                <span class="chord-sub">${e.sub}</span>
              </button>
            `).join(``)}
        </div>
      </div>
    `,this.interactivePanelEl.querySelectorAll(`[data-chord-idx]`).forEach(t=>{t.addEventListener(`click`,()=>{let n=Number(t.dataset.chordIdx),r=t.dataset.chordName??`C`;this.flashChordButton(n),e.onPlayChord(n,r)})}),this.interactivePanelEl.querySelector(`[data-ref="btn-guitar-auto"]`)?.addEventListener(`click`,()=>{e.onAutoSong()}),this.interactivePanelEl.querySelector(`[data-ref="btn-guitar-close"]`)?.addEventListener(`click`,()=>{e.onClose()})}flashChordButton(e){let t=this.interactivePanelEl.querySelector(`[data-chord-idx="${e}"]`);t&&(t.classList.remove(`strumming`),t.offsetWidth,t.classList.add(`strumming`),window.setTimeout(()=>t.classList.remove(`strumming`),260))}showFridgePanel(e,t,n,r){this.interactivePanelEl.innerHTML=`
      <div class="fridge-side-panel" data-ref="fridge-panel">
        <div class="fridge-panel-head">
          <div>
            <div style="font-size:17px;font-weight:900">🧊 鹅黄迷你小冰箱</div>
            <div style="font-size:11.5px;font-weight:700;opacity:0.82">保鲜食材 ${e.length} / 6 份 · 取出后即可端去厨房下锅！</div>
          </div>
          <button class="cartoon-btn" style="padding:5px 10px;font-size:12px;background:#fff" data-ref="btn-fridge-close">🚪 关门</button>
        </div>

        <div class="fridge-section">
          <div class="fridge-sec-title">❄️ 冰箱保鲜架上（点击取出）</div>
          ${e.length===0?`<div class="fridge-empty">玻璃隔板空空如也～快把找来的食物放进来保鲜吧！</div>`:e.map(e=>`
                  <div class="fridge-row">
                    <div>
                      <div class="fridge-item-name">🍽️ ${e.name}</div>
                      <div class="fridge-item-sub">营养 +${e.nutritionValue} · 下锅回满体力 + 上限 +8</div>
                    </div>
                    <button class="cartoon-btn teal" style="padding:5px 10px;font-size:12px" data-fridge-take="${e.id}">📤 取出</button>
                  </div>
                `).join(``)}
        </div>

        <div class="fridge-section">
          <div class="fridge-sec-title">🎒 随身可存入食材${n?`（嘴里叼着：${n}）`:``}</div>
          ${t.length===0?`<div class="fridge-empty">身上暂无可冷藏的新食物，出门搜寻奶酪/火腿/培根带回来吧！</div>`:t.map(({source:e,item:t})=>`
                  <div class="fridge-row">
                    <div>
                      <div class="fridge-item-name">${e===`CARRIED`?`🐭 嘴里：`:`📦 储物：`}${t.name}</div>
                      <div class="fridge-item-sub">放进冰箱可在玻璃架上保鲜保存</div>
                    </div>
                    <button class="cartoon-btn primary" style="padding:5px 10px;font-size:12px" data-fridge-store="${t.id}" data-fridge-source="${e}">📥 存入</button>
                  </div>
                `).join(``)}
        </div>
      </div>
    `,this.interactivePanelEl.querySelectorAll(`[data-fridge-take]`).forEach(e=>{e.addEventListener(`click`,()=>r.onTakeOut(e.dataset.fridgeTake))}),this.interactivePanelEl.querySelectorAll(`[data-fridge-store]`).forEach(e=>{e.addEventListener(`click`,()=>r.onStoreIn(e.dataset.fridgeStore,e.dataset.fridgeSource??`STASH`))}),this.interactivePanelEl.querySelector(`[data-ref="btn-fridge-close"]`)?.addEventListener(`click`,()=>{r.onClose()})}showSleepTransition(e,t=1500){this.sleepFadeText.textContent=e,this.sleepFadeEl.classList.add(`visible`),window.setTimeout(()=>{this.sleepFadeEl.classList.remove(`visible`)},t)}triggerEmoteReaction(e){this.activeHudEmote=e,this.emoteHudTimer=2.6;let t=e===`CUTE_BEG`?[`♥`,`♥`,`✦`,`♥`,`✨`]:e===`WILD_FLEX`?[`⚡`,`🔥`,`⚡`,`💥`,`⚡`]:e===`DIZZY`?[`★`,`💫`,`★`,`★`]:[`✦`,`✨`,`♥`,`✨`,`✦`],n=e===`CUTE_BEG`?[`#ff5d8f`,`#ff85a1`,`#ffd166`]:e===`WILD_FLEX`?[`#ffd166`,`#ff595e`,`#ff9f1c`]:e===`DIZZY`?[`#ffd166`,`#fff3b0`]:[`#ffd166`,`#72efdd`,`#ff9f1c`];this.emoteBurstEl.innerHTML=``,t.forEach((e,t)=>{let r=document.createElement(`span`);r.className=`hud-emote-particle`,r.textContent=e,r.style.left=`${22+t*14+(Math.random()*6-3)}%`,r.style.color=n[t%n.length],r.style.animationDelay=`${t*.14}s`,this.emoteBurstEl.appendChild(r)}),window.setTimeout(()=>{this.emoteBurstEl.innerHTML=``},2400)}setVisible(e){this.root.style.display=e?`block`:`none`}setLockOverlayVisible(e,t){this.lockOverlay.classList.toggle(`hidden`,!e),t&&(this.lockSubtitle.textContent=t)}showToast(e,t=2600){this.toastEl.textContent=e,this.toastEl.classList.add(`visible`),this.toastTimer!==null&&window.clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>{this.toastEl.classList.remove(`visible`)},t)}showFlavorToast(e,t,n=14e3,r=3100){let i=performance.now();return i<(this.flavorCooldowns.get(e)??0)||this.lastFlavorMessage===t?!1:(this.flavorCooldowns.set(e,i+n),this.lastFlavorMessage=t,this.showToast(t,r),!0)}update(e,t,n,r,i,a,o=!1,s){if(s){this.dayBadge.textContent=`${s.seasonIcon} ${s.seasonName} · 第${s.week}周 ${s.weekdayLabel}`,this.themeBadge.textContent=`${s.themeIcon} ${s.themeName}`,this.themeBadge.title=s.themeDesc;let t=e.completedGoalIds.includes(s.goalId);this.goalChip.classList.toggle(`done`,t),this.goalChip.textContent=t?`✅ 已完成：${s.goalText}`:`🎯 ${s.goalText}`}else this.dayBadge.textContent=`🌙 第 ${e.day} 晚`;let c=Math.max(0,Math.min(100,e.stamina/e.maxStamina*100));this.staminaFill.style.width=`${c.toFixed(0)}%`,this.staminaText.textContent=`${Math.round(e.stamina)} / ${e.maxStamina}`,this.haulText.textContent=`🎒 今晚入账：${e.tonightHaulIds.length} 件`;let l=t.position.z<-3.14,u=t.coverZone!==null;t.isSleepingInBed?(this.zoneBadge.textContent=`🛏️ 盖被安睡中 Zzz (+体力)`,this.zoneBadge.className=`hud-pill safe`):t.isRestingInChair?(this.zoneBadge.textContent=`🪑 摇摇椅小憩中 (+体力)`,this.zoneBadge.className=`hud-pill safe`):t.position.x<-4.02?(this.zoneBadge.textContent=`🐾 胖橘猫猫房`,this.zoneBadge.className=`hud-pill warn`):l?(this.zoneBadge.textContent=`🏡 温馨墙洞小窝 (安全)`,this.zoneBadge.className=`hud-pill safe`):t.coverZone?(this.zoneBadge.textContent=`🛡️ ${t.coverZone.name}`,this.zoneBadge.className=`hud-pill safe`):t.position.z>1.9?(this.zoneBadge.textContent=`🌙 阳台窗台`,this.zoneBadge.className=`hud-pill warn`):t.position.x>.28?(this.zoneBadge.textContent=`🍳 薄荷厨房 (高危)`,this.zoneBadge.className=`hud-pill danger`):(this.zoneBadge.textContent=`🛋️ 复古客厅`,this.zoneBadge.className=`hud-pill`),u&&!l?(this.coverReliefBadge.textContent=`🛡️ 掩体遮蔽 (${t.coverZone.name}) · 胖橘看不见`,this.coverReliefBadge.classList.add(`visible`)):this.coverReliefBadge.classList.remove(`visible`);let d=Math.min(100,t.noiseRadius/2.4*100);this.noiseFill.style.width=`${d.toFixed(0)}%`,this.noiseText.textContent=t.isSneaking?`🤫 贴地潜行 (0.05m · 零噪音)`:d>60?`🔊 奔跑声响较大！`:d>5?`🐾 轻微脚步声`:`🤫 静止无声`;let f=n.state===`CHASE`,p=!l&&!u&&(f||n.state===`ALERT`&&n.alertMeter>=45);this.chaseVignette.classList.toggle(`active`,f),this.chaseVignette.classList.toggle(`warn`,!f&&p),this.calmVignette.classList.toggle(`active`,u||l),this.calmVignette.classList.toggle(`nest`,l),this.alertBanner.classList.toggle(`visible`,f),n.state===`SLEEPING`?(this.catBadge.textContent=`💤 猫窝里呼呼大睡`,this.catBadge.className=`hud-pill safe`):n.state===`SHELF_LOUNGE`?(this.catBadge.textContent=`😺 猫墙高跳板上打盹`,this.catBadge.className=`hud-pill safe`):n.state===`SUNBATHING`?(this.catBadge.textContent=`☀️ 阳台翻肚皮晒太阳`,this.catBadge.className=`hud-pill safe`):n.state===`STRETCHING`?(this.catBadge.textContent=`🧘 正在大伸懒腰`,this.catBadge.className=`hud-pill safe`):n.state===`SCRATCHING`?(this.catBadge.textContent=`🪵 忘情挠猫抓板中`,this.catBadge.className=`hud-pill safe`):n.state===`AFFECTION`?(this.catBadge.textContent=`🥰 翻肚皮撒娇踩奶`,this.catBadge.className=`hud-pill safe`):n.state===`INVESTIGATE`?(this.catBadge.textContent=`🔍 好奇凑近查看`,this.catBadge.className=`hud-pill`):n.state===`PLAY`?(this.catBadge.textContent=`🐟 扑腾玩玩具中`,this.catBadge.className=`hud-pill safe`):n.state===`PATROL`?(this.catBadge.textContent=`🐾 悠闲溜达中`,this.catBadge.className=`hud-pill`):n.state===`ALERT`?(this.catBadge.textContent=`❓ 起疑 ${n.alertMeter}%`,this.catBadge.className=`hud-pill warn`):(this.catBadge.textContent=`🚨 兴致来了！追击中!!`,this.catBadge.className=`hud-pill danger`),this.updateDecoySlot(e,t.isAimingDecoy,l),r>0?(this.radarWrap.style.display=`flex`,this.radarFill.style.width=`${(r*100).toFixed(0)}%`):this.radarWrap.style.display=`none`;let m=t.isSleepingInBed?this.isTouchMode?`🛏️ 已盖被安睡 Zzz · 滑动屏幕环视 · 点右侧「睡到明晚」或「起床」`:`🛏️ 已钻进被窝盖好被子安睡 Zzz · 鼠标自由环视 · [V] 切躺平视角 · [Enter] 一觉睡到明晚 · [Space/WASD] 起床`:t.isRestingInChair?this.isTouchMode?o?`🪑 正在摇摇椅看电视 · 滑动屏幕环视 · 点右侧换台/关电视 · 推摇杆起身`:`🪑 正在摇摇椅发呆 · 滑动屏幕环视 · 点右侧打开小电视 · 推摇杆起身`:o?`🪑 正在摇摇椅上悠闲看电视 · 鼠标自由转视角 · [V] 切视角 · [F] 遥控换台 · [G] 关电视 · [Space/WASD] 起身`:`🪑 正在摇摇椅上悠闲发呆 · 鼠标自由转视角 · [V] 切视角 · [F] 遥控打开小电视 · [Space/WASD] 起身`:i;if(m?(this.promptEl.textContent=m,this.promptEl.classList.add(`visible`)):this.promptEl.classList.remove(`visible`),this.isTouchMode){let e=!!(i||t.isSleepingInBed||t.isRestingInChair);this.touchInteractBtn.classList.toggle(`highlight`,e),this.touchInteractBtn.textContent=t.isSleepingInBed?`🌅 起床`:t.isRestingInChair?o?`📺 换台`:`📺 开电视`:i?`✨ 互动`:`🐾 互动`,this.touchJumpBtn.textContent=t.stuckInGlue?`🟩 挣脱!`:t.isRestingInChair||t.isSleepingInBed?`🚶 起身`:`⬆️ 跳`,this.touchSleepBtn.style.display=t.isSleepingInBed?`inline-flex`:`none`,this.touchSecondaryBtn.style.display=t.isRestingInChair&&o?`inline-flex`:`none`,this.touchDecoyBtn.classList.toggle(`dimmed`,l||t.isSleepingInBed||t.isRestingInChair),this.touchSneakBtn.classList.toggle(`active`,t.isSneaking)}this.glueBar.classList.toggle(`visible`,t.stuckInGlue),t.stuckInGlue&&(this.glueFill.style.width=`${t.glueEscapeProgress}%`),this.updateCarriedUI(t.carriedItem);let h=t.viewMode===`FIRST_PERSON`&&!t.isSleepingInBed&&!t.isPlayingGuitar;if(this.snoutHud.style.display=h?`block`:`none`,this.pawLeft.style.display=h?`block`:`none`,this.pawRight.style.display=h?`block`:`none`,this.crosshairEl.style.display=t.viewMode===`FIRST_PERSON`&&!t.isSleepingInBed&&!t.isRestingInChair&&!t.isPlayingGuitar?`block`:`none`,this.emoteHudTimer>0&&(this.emoteHudTimer=Math.max(0,this.emoteHudTimer-.016),this.emoteHudTimer<=0&&(this.activeHudEmote=null)),h){let e=t.isMoving?t.isSneaking?1.6:4.2:1,n=Math.sin(a*(f?30:16))*e,r=t.isSneaking?14:0,i=t.isMoving?Math.sin(t.bobPhase*2)*3.5:Math.sin(a*4.5)*1.2;this.snoutHud.style.transform=`translateY(${r+i}px)`,this.whiskersLeft.style.transform=`rotate(${-n}deg)`,this.whiskersRight.style.transform=`rotate(${n}deg)`;let o=t.isMoving?Math.sin(t.bobPhase)*12:Math.sin(a*2.2)*2,s=t.isMoving?Math.sin(t.bobPhase+Math.PI)*12:Math.sin(a*2.2+.5)*2,c=t.carriedItem?-12:0;this.activeHudEmote===`CUTE_BEG`?(o=-32+Math.sin(a*12)*12,s=-32-Math.sin(a*12)*12):this.activeHudEmote===`WILD_FLEX`?(o=-26+Math.abs(Math.sin(a*16))*-18,s=-26+Math.abs(Math.cos(a*16))*-18):this.activeHudEmote===`WARM_WAVE`&&(s=-42+Math.sin(a*14)*14),this.pawLeft.style.transform=`translateY(${o+r+c}px)`,this.pawRight.style.transform=`translateY(${s+r+c}px)`}}updateDecoySlot(e,t,n){let r=e.selectedDecoyType,i=e.decoyInventory,a=`${r}:${i.MARBLE}:${i.CRUMB}:${i.BELL}:${+!!t}:${+!!n}`;if(a===this.lastDecoyKey)return;this.lastDecoyKey=a;let o=zd[r],s=i[r]??0;this.decoyActiveText.textContent=`${o.icon} ${o.shortName} ×${s}`,this.decoySlotEl.classList.toggle(`aiming`,t),this.decoySlotEl.classList.toggle(`empty`,s<=0),this.decoySlotEl.classList.toggle(`in-nest`,n),this.decoyChipsRow.innerHTML=Rd.map(e=>{let t=zd[e],n=i[e]??0;return`<span class="decoy-mini-chip ${e===r?`active`:``} ${n<=0?`empty`:``}">${t.icon}${n}</span>`}).join(``)}updateCarriedUI(e){e?(this.carriedChip.classList.add(`visible`),this.carriedName.textContent=e.name):this.carriedChip.classList.remove(`visible`)}},of={CAT_CORNER:[`🐾 10cm 视角随笔：在巨型出租屋里，“以柔克刚”永远比正面硬碰硬聪明得多——哪怕胖橘有十倍体重，它也赢不过一颗会拐弯的小脑袋。`,`🐾 合租观察：其实胖橘也只是这间屋子里另一个怕寂寞的小家伙，只不过它的“打招呼方式”稍微重了一点。`],TRAP_BAIT:[`🧀 10cm 视角随笔：食物诱惑再大，也没有安全钻回踢脚线小窝重要。聪明的打工鼠，懂得先拆招再享用美味！`,`🧀 合租观察：幸好这只夹子只是摆在角落的老古董，小陈也只是嘴硬心软地想吓唬一下偷偷跑出来的室友。`],HUMAN_SECRET:[`☕ 打工人共鸣：深夜三点亮着的电脑屏幕和泡坨了的面，是都市出租屋里最熟悉的温柔——原来人和小老鼠都在各自努力熬过这一天。`,`☕ 合租观察：跨越十倍身高差的默默善意，有时候就藏在一把被推到拖鞋边的备用钥匙里。`],WEATHER_LEAK:[`🌧️ 雨夜随笔：推拉窗外哗啦啦下着大雨，墙洞里面的纸灯笼却暖融融地亮着——帮屋子堵住漏水，也是守护自己的家。`,`🌧️ 10cm 视角随笔：在风声雨声掩护下穿梭阳台，每颗雨滴都在给灰豆打节拍。`],CAT_ROOM_EVENT:[`🐾 猫猫房探秘：在猫猫的领地里偷偷摸胡须，是每个小小冒险家都会写进手账本的高光时刻！`,`🐾 10cm 视角随笔：原来胖橘呼噜声近听像一台温暖的小拖拉机，一点也不凶巴巴。`],ROMANCE_CLUE:[`💌 跨阳台的小约定：季节会从春走到冬，但藏在软垫底下的小小折心，会把两个踢脚线小窝悄悄连在一起。`,`💌 合租观察：连床头拍立得上笑眯眯的小糯，都在等灰豆把冰箱塞满美食呀。`]},sf=class{root;isOpen=!1;keydownHandler=null;constructor(e){this.root=e}isVisible(){return this.isOpen}open(e,t,n,r,i){this.detachKeyHandler(),this.isOpen=!0,$.playPageFlip();let a=new Set([...t.stashLootIds,...t.collectedLootIds,...n?[n]:[]]);this.root.innerHTML=`
      <div class="comic-backdrop">
        <div class="comic-page" role="dialog" aria-modal="true" style="border-top: 10px solid ${e.accentColor}">
          <div class="comic-header">
            <h2 class="comic-title">${e.title}</h2>
            <span class="comic-issue-tag">BASEBOARD COMICS · #${t.day}</span>
          </div>

          <div class="comic-panel-frame" data-ref="comic-panel-frame">
            ${this.renderComicArt(e.comicPanelArt)}
            <div class="comic-sfx-sticker" data-ref="comic-sfx-sticker">${e.sfxStickerText}</div>
          </div>

          <div class="comic-bubble">
            <div class="comic-speaker" data-ref="comic-speaker">💬 ${e.speakerName}</div>
            <p class="comic-dialogue" data-ref="comic-dialogue">${e.dialogueBubble}</p>
          </div>

          <div class="comic-choices" data-ref="choices-container">
            ${e.choices.map((e,t)=>{let n=e.requiredItemId&&!a.has(e.requiredItemId);return`
                  <button
                    class="cartoon-btn comic-choice-btn"
                    data-choice-idx="${t}"
                    ${n?`disabled`:``}
                  >
                    <div style="font-size:15px">👉 ${e.label}</div>
                    <div class="comic-choice-meta">
                      <span class="meta-chip">⚡ 体力 -${e.staminaCost}</span>
                      ${e.wildnessDelta===0?``:`<span class="meta-chip delta">🔥 野性 ${e.wildnessDelta>0?`+`:``}${e.wildnessDelta}</span>`}
                      ${e.humanFavorDelta===0?``:`<span class="meta-chip delta">💙 好感 ${e.humanFavorDelta>0?`+`:``}${e.humanFavorDelta}</span>`}
                      ${e.cutenessDelta===0?``:`<span class="meta-chip delta">🌟 卖萌 ${e.cutenessDelta>0?`+`:``}${e.cutenessDelta}</span>`}
                      ${e.injuryRisk>0?`<span class="meta-chip risk">🩹 受伤风险 ${Math.round(e.injuryRisk*100)}%</span>`:`<span class="meta-chip delta">🛡️ 零受伤风险</span>`}
                      ${e.requiredItemId?`<span class="meta-chip req">${n?`🔒 需先捡到【趁手的小木棍】`:`✅ 已持有关键道具`}</span>`:``}
                    </div>
                  </button>
                `}).join(``)}
          </div>
        </div>
      </div>
    `;let o=this.root.querySelector(`[data-ref="choices-container"]`);o.querySelector(`button[data-choice-idx]:not(:disabled)`)?.focus(),o.querySelectorAll(`button[data-choice-idx]`).forEach(n=>{n.addEventListener(`click`,()=>{let a=Number(n.dataset.choiceIdx),s=e.choices[a];if(!s)return;$.playClick();let c=Math.random()<s.injuryRisk,l=c?14:0,u=-(s.staminaCost+l),d=c?`DIZZY`:s.cutenessDelta>=Math.max(s.wildnessDelta,s.humanFavorDelta)&&s.cutenessDelta>0?`CUTE_BEG`:s.wildnessDelta>=s.humanFavorDelta&&s.wildnessDelta>0?`WILD_FLEX`:`WARM_WAVE`;c?$.playSnap():d===`CUTE_BEG`?$.playCuteSqueak():d===`WILD_FLEX`?$.playWildSpark():$.playBank(),r({eventId:e.eventId,choice:s,injured:c,staminaDelta:u,emote:d});let f=this.root.querySelector(`[data-ref="comic-panel-frame"]`),p=this.root.querySelector(`[data-ref="comic-speaker"]`),m=this.root.querySelector(`[data-ref="comic-dialogue"]`),h=this.getReactionPresentation(e,s,d);f&&(f.classList.remove(`comic-shake`,`comic-pop`),f.offsetWidth,f.classList.add(c?`comic-shake`:`comic-pop`),f.innerHTML=`
            ${this.renderChoiceActionArt(e,s,d)}
            <div class="comic-sfx-sticker comic-sfx-pop" data-ref="comic-sfx-sticker">${h.sfx}</div>
          `),p&&(p.textContent=h.speaker),m&&(m.textContent=h.line);let g=c&&s.injuryResultText?s.injuryResultText:s.resultText,_=of[e.triggerType]??Bd,v=_[(t.day+a)%_.length],y=Bd[t.day%Bd.length];o.innerHTML=`
          <div class="comic-result-box">
            <div style="font-size:13px;font-weight:900;color:${c?`#d62828`:`#2b9348`};margin-bottom:6px">
              ${c?`💥 惊险擦伤！但灰豆顶住了！`:`✨ 精彩操作！漫画格完美收官！`}
            </div>
            <p class="comic-result-text">${g}</p>
            <div class="comic-choice-meta" style="margin-bottom:12px">
              <span class="meta-chip ${c?`risk`:``}">⚡ 体力 ${u}</span>
              ${s.wildnessDelta===0?``:`<span class="meta-chip delta">🔥 野性 ${s.wildnessDelta>0?`+`:``}${s.wildnessDelta}</span>`}
              ${s.humanFavorDelta===0?``:`<span class="meta-chip delta">💙 好感 ${s.humanFavorDelta>0?`+`:``}${s.humanFavorDelta}</span>`}
              ${s.cutenessDelta===0?``:`<span class="meta-chip delta">🌟 卖萌 ${s.cutenessDelta>0?`+`:``}${s.cutenessDelta}</span>`}
              ${s.rewardLootId?`<span class="meta-chip req">🎁 获得战利品入账！</span>`:``}
              ${s.notebookSecret?`<span class="meta-chip req">📖 解锁《鼠鼠观察手账》新条目</span>`:``}
            </div>
            <div class="comic-empathy-ribbon">
              <div class="comic-empathy-title">💭 灰豆与小陈的合租心理随笔</div>
              <div class="comic-empathy-body">${v}</div>
              <div class="comic-empathy-sticky">${y}</div>
            </div>
            <button class="cartoon-btn primary comic-continue-btn" style="width:100%" data-ref="comic-continue-btn">
              ▶ 合上漫画 · 无缝恢复 3D 夜探 (ESC)
            </button>
          </div>
        `;let b=o.querySelector(`[data-ref="comic-continue-btn"]`),x=()=>{$.playPageFlip(),this.close(),i()};b?.addEventListener(`click`,x),b?.focus(),this.detachKeyHandler(),this.keydownHandler=e=>{(e.code===`Escape`||e.code===`Enter`)&&(e.preventDefault(),x())},window.addEventListener(`keydown`,this.keydownHandler)})})}close(){this.detachKeyHandler(),this.isOpen=!1,this.root.innerHTML=``}detachKeyHandler(){this.keydownHandler&&=(window.removeEventListener(`keydown`,this.keydownHandler),null)}getReactionPresentation(e,t,n){return n===`DIZZY`?{sfx:`OUCH!!`,speaker:`💫 灰豆（捂头转圈中）`,line:`“呜哇——好险好险！胡须都差点吓卷了，先溜为敬！”`}:n===`CUTE_BEG`?t.id===`play_in_puddle_cute`?{sfx:`SPLISH~♪`,speaker:`⛵ 灰豆（瓶盖小船漂移卖萌）`,line:`“吱吱~♪ 戴着瓶盖当帆船，顺便搓搓粉红小爪爪，超治愈！”`}:e.triggerType===`CAT_CORNER`?{sfx:`SQUEAK~♥`,speaker:`🥺 灰豆（双手捧脸疯狂卖萌）`,line:`“吱吱~♥ 大橘哥你仔细看，我只是一只圆滚滚的无辜小仓鼠呀~”`}:{sfx:`CUTE!♥`,speaker:`🥰 灰豆（歪头眨眼摇尾巴）`,line:`“吱吱~♥ 歪头眨巴星星眼，可爱就是出租屋里的最强通行证！”`}:n===`WILD_FLEX`?{sfx:t.id===`chew_wire_spark`?`ZAP!!⚡`:t.id===`rescue_trinkets_dash`?`SPLASH!!`:`WHOOSH!!`,speaker:`🔥 灰豆（疾风鼠王模式）`,line:`“哼哼！看我 10cm 闪电身法——这间出租屋谁也别想拦住我！”`}:{sfx:t.id===`use_stick_trigger`?`BONK!✨`:`CLINK!✨`,speaker:`💛 灰豆（优雅挥爪致意）`,line:`“嘿嘿，小事一桩！深藏功与名，挥挥小爪爪继续出发~”`}}renderChoiceActionArt(e,t,n){if(n===`CUTE_BEG`){let n=e.triggerType===`CAT_CORNER`,r=t.id===`play_in_puddle_cute`;return`
        <svg viewBox="0 0 700 220" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <radialGradient id="gCute" cx="50%" cy="50%" r="65%">
              <stop offset="0%" stop-color="#fff0f5"/>
              <stop offset="60%" stop-color="#ffc8dd"/>
              <stop offset="100%" stop-color="#ffafcc"/>
            </radialGradient>
          </defs>
          <rect width="700" height="220" fill="url(#gCute)"/>
          ${r?`<ellipse cx="350" cy="192" rx="220" ry="26" fill="#72efdd" stroke="#1a1423" stroke-width="5"/>`:``}
          <!-- 漂浮跳动粉色爱心与闪耀星芒 -->
          <g class="comic-anim-float">
            <text x="140" y="72" font-size="38" fill="#ff4d6d" stroke="#1a1423" stroke-width="2">♥</text>
            <text x="530" y="68" font-size="34" fill="#ff5d8f" stroke="#1a1423" stroke-width="2">♥</text>
            <text x="215" y="128" font-size="26" fill="#ffd166" stroke="#1a1423" stroke-width="1.5">✦</text>
            <text x="475" y="135" font-size="28" fill="#ffd166" stroke="#1a1423" stroke-width="1.5">✦</text>
            <text x="175" y="176" font-size="24" fill="#ff758f">♥</text>
          </g>
          <!-- 卖萌歪头捧脸摇晃的灰豆主角！ -->
          <g class="comic-anim-cute" transform-origin="${n?`250 155`:`350 155`}">
            <g transform="translate(${n?250:350}, 126)">
              ${r?`<ellipse cx="0" cy="54" rx="68" ry="18" fill="#ef233c" stroke="#1a1423" stroke-width="5"/>`:``}
              <!-- 欢快摇动小尾巴 -->
              <path d="M 38 42 Q 82 28 74 -2" fill="none" stroke="#f4b1ab" stroke-width="12" stroke-linecap="round"/>
              <path d="M 38 42 Q 82 28 74 -2" fill="none" stroke="#1a1423" stroke-width="3.5" stroke-linecap="round"/>
              <!-- 圆滚滚灰身子与白肚皮 -->
              <ellipse cx="0" cy="40" rx="46" ry="38" fill="#a9a49d" stroke="#1a1423" stroke-width="5"/>
              <ellipse cx="0" cy="44" rx="28" ry="26" fill="#fff8e7"/>
              <!-- 两只大圆耳 -->
              <circle cx="-42" cy="-38" r="22" fill="#a9a49d" stroke="#1a1423" stroke-width="5"/>
              <circle cx="-42" cy="-38" r="12" fill="#ffb3c6"/>
              <circle cx="42" cy="-38" r="22" fill="#a9a49d" stroke="#1a1423" stroke-width="5"/>
              <circle cx="42" cy="-38" r="12" fill="#ffb3c6"/>
              <!-- 圆脑袋 -->
              <circle cx="0" cy="-12" r="42" fill="#a9a49d" stroke="#1a1423" stroke-width="5"/>
              <!-- 红瓶盖小帽 -->
              <path d="M -24 -44 Q 0 -64 24 -44 Z" fill="#e63f34" stroke="#1a1423" stroke-width="4.5"/>
              <!-- 超大水汪汪星星卖萌眼！ -->
              <ellipse cx="-16" cy="-16" rx="11" ry="14" fill="#1a1423"/>
              <ellipse cx="16" cy="-16" rx="11" ry="14" fill="#1a1423"/>
              <circle cx="-12" cy="-21" r="5" fill="#ffffff"/>
              <circle cx="20" cy="-21" r="5" fill="#ffffff"/>
              <circle cx="-19" cy="-10" r="2.6" fill="#ffd166"/>
              <circle cx="13" cy="-10" r="2.6" fill="#ffd166"/>
              <!-- 粉嫩大腮红 + 娇俏小粉鼻 + w 卖萌猫嘴 -->
              <ellipse cx="-29" cy="-2" rx="9" ry="5" fill="#ff758f" opacity="0.72"/>
              <ellipse cx="29" cy="-2" rx="9" ry="5" fill="#ff758f" opacity="0.72"/>
              <ellipse cx="0" cy="-4" rx="6" ry="4.5" fill="#ef7f8c" stroke="#1a1423" stroke-width="2.5"/>
              <path d="M -9 4 Q -4 11 0 5 Q 4 11 9 4" fill="none" stroke="#1a1423" stroke-width="3.2" stroke-linecap="round"/>
              <!-- 两只粉嫩小爪爪害羞捧脸！！ -->
              <ellipse cx="-28" cy="14" rx="13" ry="10" transform="rotate(-24 -28 14)" fill="#f4b1ab" stroke="#1a1423" stroke-width="4"/>
              <ellipse cx="28" cy="14" rx="13" ry="10" transform="rotate(24 28 14)" fill="#f4b1ab" stroke="#1a1423" stroke-width="4"/>
            </g>
          </g>
          ${n?`
                <!-- 右侧被萌晕陷入猫生思考的胖橘 -->
                <g transform="translate(525, 132)">
                  <ellipse cx="0" cy="10" rx="84" ry="70" fill="#ff9f1c" stroke="#1a1423" stroke-width="6"/>
                  <polygon points="-68,-34 -52,-78 -20,-48" fill="#ff9f1c" stroke="#1a1423" stroke-width="5"/>
                  <polygon points="68,-34 52,-78 20,-48" fill="#ff9f1c" stroke="#1a1423" stroke-width="5"/>
                  <circle cx="-26" cy="-4" r="14" fill="#fff" stroke="#1a1423" stroke-width="4"/>
                  <circle cx="26" cy="-4" r="14" fill="#fff" stroke="#1a1423" stroke-width="4"/>
                  <circle cx="-26" cy="-4" r="4" fill="#1a1423"/>
                  <circle cx="26" cy="-4" r="4" fill="#1a1423"/>
                  <ellipse cx="-46" cy="16" rx="12" ry="7" fill="#ff595e" opacity="0.55"/>
                  <ellipse cx="46" cy="16" rx="12" ry="7" fill="#ff595e" opacity="0.55"/>
                  <path d="M -10 22 Q 0 14 10 22" fill="none" stroke="#1a1423" stroke-width="4" stroke-linecap="round"/>
                  <text x="-20" y="-76" font-size="34" font-weight="900" fill="#ff595e" stroke="#1a1423" stroke-width="2">? ? ?</text>
                </g>
              `:``}
        </svg>
      `}return n===`WILD_FLEX`?`
        <svg viewBox="0 0 700 220" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <radialGradient id="gWild" cx="50%" cy="50%" r="70%">
              <stop offset="0%" stop-color="#fff3b0"/>
              <stop offset="55%" stop-color="#ff9f1c"/>
              <stop offset="100%" stop-color="#e63946"/>
            </radialGradient>
          </defs>
          <rect width="700" height="220" fill="url(#gWild)"/>
          <!-- 燃系漫画速度线 -->
          <g stroke="#1a1423" stroke-width="4" opacity="0.28">
            <line x1="0" y1="20" x2="290" y2="110"/><line x1="0" y1="110" x2="260" y2="110"/>
            <line x1="0" y1="200" x2="290" y2="110"/><line x1="700" y1="20" x2="410" y2="110"/>
            <line x1="700" y1="110" x2="440" y2="110"/><line x1="700" y1="200" x2="410" y2="110"/>
          </g>
          <!-- 闪耀金色电火花 -->
          <g class="comic-anim-float">
            <polygon points="150,34 126,88 152,88 134,136 186,74 156,74" fill="#ffd166" stroke="#1a1423" stroke-width="4"/>
            <polygon points="545,28 522,82 548,82 530,130 582,68 552,68" fill="#ffd166" stroke="#1a1423" stroke-width="4"/>
          </g>
          <!-- 疾风腾跃挥拳的酷炫灰豆 -->
          <g class="comic-anim-wild" transform-origin="350 120">
            <g transform="translate(350, 124)">
              <ellipse cx="0" cy="36" rx="44" ry="34" fill="#8d99ae" stroke="#1a1423" stroke-width="5"/>
              <circle cx="-38" cy="-38" r="20" fill="#8d99ae" stroke="#1a1423" stroke-width="5"/>
              <circle cx="38" cy="-38" r="20" fill="#8d99ae" stroke="#1a1423" stroke-width="5"/>
              <circle cx="0" cy="-12" r="40" fill="#8d99ae" stroke="#1a1423" stroke-width="5"/>
              <path d="M -26 -42 Q 0 -64 26 -42 Z" fill="#ef233c" stroke="#1a1423" stroke-width="5"/>
              <!-- 自信斜眉锐利大眼 + 露齿得意笑 -->
              <path d="M -26 -28 L -6 -20 M 26 -28 L 6 -20" stroke="#1a1423" stroke-width="5" stroke-linecap="round"/>
              <circle cx="-15" cy="-14" r="7" fill="#fff" stroke="#1a1423" stroke-width="3"/>
              <circle cx="15" cy="-14" r="7" fill="#fff" stroke="#1a1423" stroke-width="3"/>
              <circle cx="-13" cy="-14" r="3.5" fill="#1a1423"/>
              <circle cx="17" cy="-14" r="3.5" fill="#1a1423"/>
              <path d="M -14 4 Q 0 18 16 4 Z" fill="#ffffff" stroke="#1a1423" stroke-width="3.5"/>
              <!-- 双爪高举炫耀挥拳 -->
              <circle cx="-48" cy="4" r="14" fill="#f4b1ab" stroke="#1a1423" stroke-width="4.5"/>
              <circle cx="48" cy="-12" r="14" fill="#f4b1ab" stroke="#1a1423" stroke-width="4.5"/>
            </g>
          </g>
        </svg>
      `:n===`DIZZY`?`
        <svg viewBox="0 0 700 220" xmlns="http://www.w3.org/2000/svg">
          <rect width="700" height="220" fill="#2b2d42"/>
          <circle cx="350" cy="115" r="120" fill="#ef233c" opacity="0.28"/>
          <!-- 头顶旋转卡通金星 -->
          <g class="comic-anim-float">
            <text x="245" y="64" font-size="34" fill="#ffd166" stroke="#1a1423" stroke-width="2">★</text>
            <text x="336" y="42" font-size="40" fill="#ff9f1c" stroke="#1a1423" stroke-width="2">★</text>
            <text x="424" y="66" font-size="34" fill="#ffd166" stroke="#1a1423" stroke-width="2">★</text>
          </g>
          <g class="comic-anim-cute" transform-origin="350 130">
            <g transform="translate(350, 134)">
              <ellipse cx="0" cy="34" rx="44" ry="32" fill="#8d99ae" stroke="#1a1423" stroke-width="5"/>
              <circle cx="-42" cy="-26" r="18" fill="#8d99ae" stroke="#1a1423" stroke-width="5"/>
              <circle cx="42" cy="-26" r="18" fill="#8d99ae" stroke="#1a1423" stroke-width="5"/>
              <circle cx="0" cy="-10" r="38" fill="#8d99ae" stroke="#1a1423" stroke-width="5"/>
              <!-- 蚊香圈圈眩晕眼 -->
              <text x="-24" y="-6" font-size="22" font-weight="900" fill="#1a1423">@</text>
              <text x="8" y="-6" font-size="22" font-weight="900" fill="#1a1423">@</text>
              <path d="M -12 10 Q 0 2 12 10" fill="none" stroke="#1a1423" stroke-width="4" stroke-linecap="round"/>
              <!-- 小爪捂头 -->
              <circle cx="-30" cy="-32" r="12" fill="#f4b1ab" stroke="#1a1423" stroke-width="4"/>
              <circle cx="30" cy="-32" r="12" fill="#f4b1ab" stroke="#1a1423" stroke-width="4"/>
            </g>
          </g>
        </svg>
      `:`
      <svg viewBox="0 0 700 220" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="gWarm" cx="50%" cy="50%" r="65%">
            <stop offset="0%" stop-color="#fff8e7"/>
            <stop offset="60%" stop-color="#ffe5b4"/>
            <stop offset="100%" stop-color="#80ed99"/>
          </radialGradient>
        </defs>
        <rect width="700" height="220" fill="url(#gWarm)"/>
        <g class="comic-anim-float">
          <text x="155" y="76" font-size="36" fill="#ffd166" stroke="#1a1423" stroke-width="2">✦</text>
          <text x="520" y="72" font-size="38" fill="#2ec4b6" stroke="#1a1423" stroke-width="2">✨</text>
          <text x="210" y="168" font-size="28" fill="#ff9f1c">✦</text>
          <text x="485" y="166" font-size="28" fill="#ff5d8f">♥</text>
        </g>
        <g class="comic-anim-cute" transform-origin="350 135">
          <g transform="translate(350, 128)">
            <ellipse cx="0" cy="38" rx="45" ry="36" fill="#a9a49d" stroke="#1a1423" stroke-width="5"/>
            <ellipse cx="0" cy="42" rx="27" ry="24" fill="#fff8e7"/>
            <circle cx="-40" cy="-38" r="21" fill="#a9a49d" stroke="#1a1423" stroke-width="5"/>
            <circle cx="-40" cy="-38" r="11" fill="#ffb3c6"/>
            <circle cx="40" cy="-38" r="21" fill="#a9a49d" stroke="#1a1423" stroke-width="5"/>
            <circle cx="40" cy="-38" r="11" fill="#ffb3c6"/>
            <circle cx="0" cy="-12" r="41" fill="#a9a49d" stroke="#1a1423" stroke-width="5"/>
            <path d="M -24 -44 Q 0 -64 24 -44 Z" fill="#e63f34" stroke="#1a1423" stroke-width="4.5"/>
            <!-- 弯弯温柔笑眼 + 灿烂笑容 -->
            <path d="M -24 -16 Q -16 -26 -8 -16" fill="none" stroke="#1a1423" stroke-width="4.5" stroke-linecap="round"/>
            <path d="M 8 -16 Q 16 -26 24 -16" fill="none" stroke="#1a1423" stroke-width="4.5" stroke-linecap="round"/>
            <ellipse cx="-28" cy="-4" rx="8" ry="4.5" fill="#ff85a1" opacity="0.65"/>
            <ellipse cx="28" cy="-4" rx="8" ry="4.5" fill="#ff85a1" opacity="0.65"/>
            <path d="M -10 2 Q 0 12 10 2" fill="none" stroke="#1a1423" stroke-width="3.5" stroke-linecap="round"/>
            <!-- 高举挥手小粉爪 -->
            <circle cx="52" cy="-22" r="14" fill="#f4b1ab" stroke="#1a1423" stroke-width="4.5"/>
            <path d="M 68 -36 Q 78 -26 70 -14" fill="none" stroke="#1a1423" stroke-width="3.5" stroke-linecap="round"/>
          </g>
        </g>
      </svg>
    `}renderComicArt(e){return e===`cat_corner`?`
        <svg viewBox="0 0 700 220" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <radialGradient id="gCat" cx="65%" cy="45%" r="65%">
              <stop offset="0%" stop-color="#ffd166"/>
              <stop offset="100%" stop-color="#e63946"/>
            </radialGradient>
          </defs>
          <rect width="700" height="220" fill="url(#gCat)"/>
          <g stroke="#1a1423" stroke-width="3" opacity="0.22">
            <line x1="0" y1="0" x2="320" y2="110"/><line x1="0" y1="70" x2="320" y2="110"/>
            <line x1="0" y1="220" x2="320" y2="110"/><line x1="700" y1="0" x2="380" y2="110"/>
            <line x1="700" y1="220" x2="380" y2="110"/>
          </g>
          <rect x="0" y="0" width="230" height="82" fill="#95d5b2" stroke="#1a1423" stroke-width="6"/>
          <circle cx="122" cy="158" r="34" fill="#8d99ae" stroke="#1a1423" stroke-width="5"/>
          <circle cx="96" cy="128" r="16" fill="#8d99ae" stroke="#1a1423" stroke-width="5"/>
          <circle cx="96" cy="128" r="8" fill="#ffb3c6"/>
          <circle cx="144" cy="128" r="16" fill="#8d99ae" stroke="#1a1423" stroke-width="5"/>
          <circle cx="144" cy="128" r="8" fill="#ffb3c6"/>
          <path d="M98 134 Q122 108 146 134 Z" fill="#ef233c" stroke="#1a1423" stroke-width="4"/>
          <circle cx="114" cy="154" r="6" fill="#fff" stroke="#1a1423" stroke-width="2.5"/>
          <circle cx="134" cy="154" r="6" fill="#fff" stroke="#1a1423" stroke-width="2.5"/>
          <circle cx="116" cy="154" r="2.5" fill="#1a1423"/>
          <circle cx="136" cy="154" r="2.5" fill="#1a1423"/>
          <ellipse cx="470" cy="125" rx="115" ry="92" fill="#ff9f1c" stroke="#1a1423" stroke-width="7"/>
          <polygon points="375,65 395,8 440,46" fill="#ff9f1c" stroke="#1a1423" stroke-width="6"/>
          <polygon points="565,65 545,8 500,46" fill="#ff9f1c" stroke="#1a1423" stroke-width="6"/>
          <path d="M440 42 L456 76 M470 36 L470 74 M500 42 L484 76" stroke="#c85a00" stroke-width="9" stroke-linecap="round"/>
          <path d="M372 184 Q470 226 568 184" fill="none" stroke="#2ec4b6" stroke-width="18" stroke-linecap="round"/>
          <path d="M372 184 Q470 226 568 184" fill="none" stroke="#1a1423" stroke-width="4"/>
          <circle cx="470" cy="204" r="18" fill="#ffd166" stroke="#1a1423" stroke-width="5"/>
          <ellipse cx="430" cy="118" rx="22" ry="26" fill="#ffe66d" stroke="#1a1423" stroke-width="5"/>
          <ellipse cx="510" cy="118" rx="22" ry="26" fill="#ffe66d" stroke="#1a1423" stroke-width="5"/>
          <ellipse cx="430" cy="120" rx="6" ry="18" fill="#1a1423"/>
          <ellipse cx="510" cy="120" rx="6" ry="18" fill="#1a1423"/>
          <polygon points="460,145 480,145 470,158" fill="#ff595e" stroke="#1a1423" stroke-width="4"/>
        </svg>
      `:e===`trap_bacon`?`
        <svg viewBox="0 0 700 220" xmlns="http://www.w3.org/2000/svg">
          <rect width="700" height="220" fill="#2b2d42"/>
          <polygon points="350,0 160,220 540,220" fill="#ffd166" opacity="0.28"/>
          <rect x="195" y="135" width="310" height="58" rx="10" fill="#dda15e" stroke="#1a1423" stroke-width="6"/>
          <rect x="332" y="122" width="36" height="82" rx="6" fill="#adb5bd" stroke="#1a1423" stroke-width="5"/>
          <path d="M218 164 L218 82 L338 82" fill="none" stroke="#e63946" stroke-width="9" stroke-linecap="round"/>
          <path d="M360 120 Q400 92 440 116 Q470 135 495 110 L490 144 Q465 166 435 148 Q398 124 360 150 Z" fill="#e63946" stroke="#1a1423" stroke-width="5"/>
          <path d="M366 132 Q400 108 438 130 Q468 148 492 126" fill="none" stroke="#ffd6a5" stroke-width="8" stroke-linecap="round"/>
          <g stroke="#ffca3a" stroke-width="5" fill="none" stroke-linecap="round">
            <path d="M395 88 Q380 65 400 44"/>
            <path d="M435 84 Q420 58 442 36"/>
            <path d="M472 90 Q458 66 476 46"/>
          </g>
          <circle cx="110" cy="152" r="36" fill="#8d99ae" stroke="#1a1423" stroke-width="5"/>
          <circle cx="92" cy="116" r="16" fill="#8d99ae" stroke="#1a1423" stroke-width="5"/>
          <circle cx="128" cy="144" r="6" fill="#1a1423"/>
          <path d="M134 166 Q142 182 134 190" stroke="#48cae4" stroke-width="6" stroke-linecap="round"/>
        </svg>
      `:e===`human_secret`?`
        <svg viewBox="0 0 700 220" xmlns="http://www.w3.org/2000/svg">
          <rect width="700" height="220" fill="#1d3557"/>
          <circle cx="480" cy="90" r="145" fill="#ffd166" opacity="0.25"/>
          <rect x="0" y="168" width="700" height="52" fill="#be7c47" stroke="#1a1423" stroke-width="5"/>
          <circle cx="450" cy="76" r="34" fill="#ffcdb2" stroke="#1a1423" stroke-width="5"/>
          <path d="M416 74 Q424 34 468 42 Q492 50 482 78 Z" fill="#2b2d42" stroke="#1a1423" stroke-width="4"/>
          <path d="M402 170 C404 115 496 115 498 170 Z" fill="#5e60ce" stroke="#1a1423" stroke-width="5"/>
          <polygon points="315,126 375,126 365,176 325,176" fill="#ef233c" stroke="#1a1423" stroke-width="5"/>
          <path d="M332 118 Q325 98 340 86 M355 118 Q348 96 362 84" stroke="#fff8e7" stroke-width="4" fill="none" stroke-linecap="round"/>
          <circle cx="235" cy="186" r="12" fill="#38b6ff" stroke="#1a1423" stroke-width="4"/>
          <rect x="247" y="182" width="32" height="8" fill="#ffd166" stroke="#1a1423" stroke-width="3"/>
          <rect x="0" y="20" width="128" height="148" fill="#2a9d8f" stroke="#1a1423" stroke-width="6"/>
          <circle cx="145" cy="170" r="26" fill="#8d99ae" stroke="#1a1423" stroke-width="5"/>
          <circle cx="132" cy="146" r="12" fill="#8d99ae" stroke="#1a1423" stroke-width="4"/>
          <circle cx="156" cy="166" r="4.5" fill="#1a1423"/>
        </svg>
      `:`
      <svg viewBox="0 0 700 220" xmlns="http://www.w3.org/2000/svg">
        <rect width="700" height="220" fill="#14213d"/>
        <g stroke="#90e0ef" stroke-width="4" opacity="0.65" stroke-linecap="round">
          <line x1="90" y1="10" x2="55" y2="95"/><line x1="190" y1="15" x2="155" y2="105"/>
          <line x1="310" y1="10" x2="270" y2="110"/><line x1="450" y1="20" x2="415" y2="110"/>
          <line x1="580" y1="15" x2="545" y2="105"/>
        </g>
        <polygon points="520,10 485,78 518,78 492,135 556,62 522,62" fill="#ffd166" stroke="#1a1423" stroke-width="4"/>
        <rect x="0" y="146" width="700" height="74" fill="#6c757d" stroke="#1a1423" stroke-width="5"/>
        <ellipse cx="340" cy="186" rx="230" ry="26" fill="#48cae4" stroke="#1a1423" stroke-width="5"/>
        <rect x="460" y="106" width="120" height="72" fill="#d4a373" stroke="#1a1423" stroke-width="5"/>
        <circle cx="295" cy="184" r="18" fill="#ef233c" stroke="#1a1423" stroke-width="4"/>
        <circle cx="215" cy="165" r="28" fill="#8d99ae" stroke="#1a1423" stroke-width="5"/>
        <circle cx="202" cy="140" r="12" fill="#8d99ae" stroke="#1a1423" stroke-width="4"/>
        <circle cx="228" cy="160" r="4.5" fill="#1a1423"/>
      </svg>
    `}},cf=class{root;callbacks;visible=!1;activeTab=`STASH`;lastSave=null;lastCatalog=[];constructor(e,t){this.root=e,this.callbacks=t,window.addEventListener(`keydown`,this.handleKeyDown)}handleKeyDown=e=>{this.visible&&(e.code===`Escape`||e.code===`Tab`)&&(e.preventDefault(),$.playPageFlip(),this.callbacks.onCloseResume())};isVisible(){return this.visible}show(e,t,n){this.visible=!0,n&&(this.activeTab=n),this.render(e,t)}hide(){this.visible=!1,this.root.innerHTML=``}render(e,t){if(this.lastSave=e,this.lastCatalog=t,!this.visible)return;let n=new Map(t.map(e=>[e.id,e])),r=e.stashLootIds.map(e=>n.get(e)).filter(e=>!!e),i=r.filter(e=>e.nutritionValue>0).length,a=Math.max(0,5-e.nestComfortLevel),o=this.findReadyEnding(e),s=[`Lv.1 破旧墙洞 · 夜间保底 2 颗弹珠`,`Lv.2 碎布软床 · 移速 +7%，解锁响铃手搓`,`Lv.3 瓶盖头盔架 · 移速 +14%，保底 3 颗弹珠`,`Lv.4 糖纸套房 · 移速 +21%，潜行更安静`,`Lv.5 踢脚线豪宅 · 满级迅捷与静音大师！`],c=s[Math.min(e.nestComfortLevel-1,s.length-1)],l=Bd[(e.day-1)%Bd.length],u=this.activeTab===`STASH`?this.renderStashTab(e,r,i,c,n):this.activeTab===`WORKBENCH`?this.renderWorkbenchTab(e,r,a):this.renderJournalTab(e,l,o);this.root.innerHTML=`
      <div class="nest-backdrop">
        <div class="notebook-modal">
          <!-- 顶部紧凑信息栏 -->
          <div class="notebook-header">
            <div>
              <div class="notebook-title-row">
                <h2>📖 灰豆的手账本</h2>
                <span class="hud-pill">🌙 第 ${e.day} 晚</span>
                <span class="hud-pill safe">⚡ ${Math.round(e.stamina)}/${e.maxStamina}</span>
                <span class="hud-pill" style="background:#bde0fe">🏡 Lv.${e.nestComfortLevel}</span>
              </div>
              <div class="notebook-sub">${c} · 累计收集 ${e.collectedLootIds.length}/${t.length}</div>
            </div>
            <button class="cartoon-btn primary" data-ref="btn-close-resume">✕ 关上手账 · 回到原地</button>
          </div>

          <!-- 3 页签清晰切换（一次只专注一件事） -->
          <div class="notebook-tabs">
            <button class="notebook-tab ${this.activeTab===`STASH`?`active`:``}" data-tab="STASH">
              🎒 储物与装修 <span class="tab-count">${r.length}</span>
            </button>
            <button class="notebook-tab ${this.activeTab===`WORKBENCH`?`active`:``}" data-tab="WORKBENCH">
              🔵 弹珠工坊 <span class="tab-count">${(e.decoyInventory.MARBLE??0)+(e.decoyInventory.CRUMB??0)+(e.decoyInventory.BELL??0)}</span>
            </button>
            <button class="notebook-tab ${this.activeTab===`JOURNAL`?`active`:``}" data-tab="JOURNAL">
              📖 观察手账 & 结局 ${o?`<span class="tab-count" style="background:#ff595e;color:#fff">!</span>`:``}
            </button>
          </div>

          <!-- 页签主内容区 -->
          <div class="notebook-body">
            ${u}
          </div>

          <!-- 精简底栏（不再强制选洞口传送！） -->
          <div class="notebook-footer">
            <span class="notebook-hint">💡 想出门直接从鼠窝双踢脚线洞口走出去 · 上床按 <kbd>Enter</kbd> 可一觉睡到明晚</span>
            <div style="display:flex;gap:8px;align-items:center">
              <button class="cartoon-btn" style="background:#e9ecef;padding:6px 12px;font-size:12px" data-ref="btn-reset-save">🔄 重置存档</button>
              <button class="cartoon-btn teal" style="padding:7px 14px;font-size:13px" data-ref="btn-close-footer">▶ 继续游玩</button>
            </div>
          </div>
        </div>
      </div>
    `,this.root.querySelectorAll(`[data-tab]`).forEach(e=>{e.addEventListener(`click`,()=>{$.playPageFlip(),this.activeTab=e.dataset.tab,this.lastSave&&this.render(this.lastSave,this.lastCatalog)})});let d=()=>{$.playPageFlip(),this.callbacks.onCloseResume()};this.root.querySelector(`[data-ref="btn-close-resume"]`)?.addEventListener(`click`,d),this.root.querySelector(`[data-ref="btn-close-footer"]`)?.addEventListener(`click`,d),this.root.querySelectorAll(`[data-eat-id]`).forEach(e=>{e.addEventListener(`click`,()=>{$.playPickup(),this.callbacks.onConsumeFood(e.dataset.eatId)})}),this.root.querySelectorAll(`[data-nest-id]`).forEach(e=>{e.addEventListener(`click`,()=>{$.playUpgrade(),this.callbacks.onUpgradeNestWithItem(e.dataset.nestId)})}),this.root.querySelectorAll(`[data-craft-decoy]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.craftDecoy,n=e.dataset.craftMode??`STAMINA`;$.playUpgrade(),this.callbacks.onCraftDecoy(t,n)})}),this.root.querySelectorAll(`[data-select-decoy]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.selectDecoy;$.playClick(),this.callbacks.onSelectDecoy(t)})}),this.root.querySelector(`[data-ref="btn-reset-save"]`)?.addEventListener(`click`,()=>{window.confirm(`确定清空本地存档，从第 1 晚重新开始灰豆的出租屋大冒险吗？`)&&this.callbacks.onResetSave()}),this.root.querySelector(`[data-ref="btn-trigger-ending"]`)?.addEventListener(`click`,()=>{o&&($.playEnding(),this.callbacks.onTriggerEnding(o))})}renderStashTab(e,t,n,r,i){return`
      <div class="notebook-tip-strip">
        ${n>0?`🍳 家里现有 <strong>${n} 份食材</strong>，去鼠窝东北角<strong>小厨房按 F</strong>可以开火做热乎料理（比干吃更补且涨上限 +8）！`:`🧺 家里目前<strong>没有食材</strong>，去小厨房只能掀开空锅看看～快从踢脚线洞口出去找点奶酪或火腿吧！`}
        ${e.tonightHaulIds.length>0?`<div style="margin-top:4px;color:#1b4332">🎉 今晚新带回：${e.tonightHaulIds.map(e=>i.get(e)?.name??e).join(`、`)}</div>`:``}
      </div>

      <div class="stash-list">
        ${t.length===0?`<div style="padding:36px 20px;text-align:center;color:#6c757d;font-weight:800">
                仓库空空如也～<br/>按 <kbd>E</kbd> 开嗅觉雷达寻宝，叼回鼠窝就会自动入账并摆上陈列架！
              </div>`:t.map(t=>{let n=t.nutritionValue>0;return`
                    <div class="stash-item">
                      <div>
                        <div style="font-weight:900;font-size:14px">
                          <span style="display:inline-block;width:10px;height:10px;border-radius:50%;background:${t.color};border:2px solid #1a1423;margin-right:6px"></span>
                          ${t.name}
                          ${n?`<span class="hud-pill" style="margin-left:6px;font-size:10px;background:#ffe5b4">🍳 可下厨</span>`:``}
                        </div>
                        <div style="font-size:12px;color:#555;margin-top:2px">${t.description}</div>
                      </div>
                      <div style="display:flex;gap:6px;flex-shrink:0">
                        ${n?`<button class="cartoon-btn primary" style="padding:6px 10px;font-size:12px" data-eat-id="${t.id}">🍽️ 干吃 +${t.nutritionValue}</button>`:``}
                        <button class="cartoon-btn teal" style="padding:6px 10px;font-size:12px" data-nest-id="${t.id}" ${e.nestComfortLevel>=5?`disabled`:``}>
                          ${e.nestComfortLevel>=5?`🏡 已满级`:`🏡 筑巢升级`}
                        </button>
                      </div>
                    </div>
                  `}).join(``)}
      </div>
    `}renderWorkbenchTab(e,t,n){return`
      <div class="notebook-tip-strip">
        🎯 夜晚按住 <kbd>Q</kbd>（或右键）瞄准抛射声波诱饵、按 <kbd>R</kbd> 切换。已诱敌 <strong>${e.catDistractCount}</strong> 次 · 远程拆夹 <strong>${e.trapsDisarmedByDecoy}</strong> 次。
      </div>
      <div class="workbench-grid">
        ${Rd.map(r=>{let i=zd[r],a=i.craft,o=e.decoyInventory[r]??0,s=e.selectedDecoyType===r,c=a.stashCategory?t.filter(e=>e.category===a.stashCategory):[],l=!!a.stashCategory&&c.length>0&&(e.nestComfortLevel>=5||t.length>n),u=e.stamina>=a.minStaminaRequired&&e.nestComfortLevel>=a.minComfortLevel,d=e.nestComfortLevel<a.minComfortLevel?`需鼠窝 Lv.${a.minComfortLevel}`:e.stamina<a.minStaminaRequired?`需体力 ≥${a.minStaminaRequired}`:``;return`
            <div class="decoy-craft-card ${s?`selected`:``}">
              <div class="decoy-craft-top">
                <div>
                  <span style="font-size:15px;font-weight:900">${i.icon} ${i.name}</span>
                  ${s?`<span class="hud-pill safe" style="margin-left:6px;font-size:11px">当前装备</span>`:``}
                </div>
                <div style="display:flex;align-items:center;gap:6px">
                  <span class="hud-pill" style="background:#fff">×${o}</span>
                  ${s?``:`<button class="cartoon-btn" style="padding:3px 8px;font-size:11px" data-select-decoy="${r}">装备</button>`}
                </div>
              </div>
              <div class="decoy-craft-desc">${i.description}</div>
              <div class="decoy-craft-actions">
                ${a.stashCategory?`<button class="cartoon-btn teal" style="padding:5px 10px;font-size:12px" data-craft-decoy="${r}" data-craft-mode="STASH" ${l?``:`disabled`}>
                        ${l?`🧺 用 1 件${a.stashCategory===`FOOD`?`余粮`:`奇物`}制 +${a.stashYield}`:c.length>0?`🔒 保留供筑巢升级`:`需${a.stashCategory===`FOOD`?`食物`:`奇物`}`}
                      </button>`:``}
                <button class="cartoon-btn primary" style="padding:5px 10px;font-size:12px" data-craft-decoy="${r}" data-craft-mode="STAMINA" ${u?``:`disabled`}>
                  ${u?`⚡ 体力 -${a.staminaCost} 制作 +${a.staminaYield}`:`🔒 ${d}`}
                </button>
              </div>
            </div>
          `}).join(``)}
      </div>
    `}renderJournalTab(e,t,n){return`
      <div class="cozy-home-card" style="margin-bottom:12px">
        <div style="font-size:12px;font-weight:900;color:#9c4221;margin-bottom:4px">
          🕯️ 小陈与灰豆的合租便签
        </div>
        <div style="font-size:13px;font-weight:700;line-height:1.55;color:#3d2817">${t}</div>
      </div>

      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px">
        <strong style="font-size:14px">🏆 三大鼠生结局进度</strong>
        ${n?`<button class="cartoon-btn danger" style="padding:5px 12px;font-size:12px" data-ref="btn-trigger-ending">🎬 触发结局！</button>`:``}
      </div>

      <div class="journal-endings-grid">
        ${Ld.map(t=>{let n=e[t.statKey],r=Math.min(100,Math.max(0,n/t.targetScore*100)),i=e.completedEndings.includes(t.id);return`
            <div class="ending-card" style="margin-bottom:0">
              <div class="hud-row" style="margin-bottom:4px">
                <span>${t.icon} ${t.title} ${i?`🏆`:``}</span>
                <span style="color:${t.color}">${n}/${t.targetScore}</span>
              </div>
              <div class="bar-track" style="height:9px;margin-bottom:4px">
                <div class="bar-fill" style="width:${r.toFixed(0)}%;background:${t.color}"></div>
              </div>
              <div style="font-size:11px;color:#555;font-weight:700">${t.subtitle}</div>
            </div>
          `}).join(``)}
      </div>

      <div style="margin-top:12px;font-weight:900;font-size:13px;margin-bottom:6px">
        📝 观察手账记录（${e.notebookNotes.length} 条）
      </div>
      <ul class="notebook-list">
        ${e.notebookNotes.map(e=>`<li>${e}</li>`).join(``)}
      </ul>
    `}showEndingModal(e,t){let n=document.createElement(`div`);n.className=`ending-modal`,n.innerHTML=`
      <div class="ending-modal-card" style="border-top: 12px solid ${e.color}">
        <div style="font-size:54px;margin-bottom:6px">${e.icon}</div>
        <div class="hud-pill" style="margin-bottom:10px;background:${e.color};color:#fff">🏆 达成鼠生结局</div>
        <h2 style="margin:0 0 6px;font-size:28px;font-weight:900">${e.title}</h2>
        <div style="font-size:13px;font-weight:800;color:#555;margin-bottom:14px">${e.subtitle}</div>
        <div style="background:#fff;border:3px solid #1a1423;border-radius:14px;padding:16px;text-align:left;font-size:15px;font-weight:700;line-height:1.7;margin-bottom:18px">
          ${e.epilogue}
        </div>
        <button class="cartoon-btn primary" style="width:100%" data-ref="close-ending-btn">
          ✨ 收藏进《鼠鼠手账本》并继续游玩
        </button>
      </div>
    `,n.querySelector(`[data-ref="close-ending-btn"]`)?.addEventListener(`click`,()=>{$.playClick(),n.remove(),t()}),this.root.appendChild(n)}findReadyEnding(e){return Ld.find(t=>e[t.statKey]>=t.targetScore)||(e.day>=7?[...Ld].sort((t,n)=>e[n.statKey]-e[t.statKey])[0]:null)}},lf=`baseboard_whiskers_save_v1`,uf=new Set([`MARBLE`,`CRUMB`,`BELL`]),df=new Set(Nd);function ff(e,t){return typeof e!=`number`||!Number.isFinite(e)?t:Math.max(0,Math.floor(e))}function pf(e,t=[]){return Array.isArray(e)?e.filter(e=>typeof e==`string`):[...t]}function mf(e){let t=Ud.decoyInventory;if(!e||typeof e!=`object`)return{...t};let n=e;return{MARBLE:ff(n.MARBLE,t.MARBLE),CRUMB:ff(n.CRUMB,t.CRUMB),BELL:ff(n.BELL,t.BELL)}}function hf(e){return typeof e==`string`&&uf.has(e)?e:Ud.selectedDecoyType}function gf(e){return typeof e==`string`&&df.has(e)?e:Ud.equippedOutfitId}var _f=class{static load(){try{let e=window.localStorage.getItem(lf);if(!e)return structuredClone(Ud);let t=JSON.parse(e);if(!t||typeof t!=`object`)return structuredClone(Ud);let n=structuredClone(Ud),r=Math.max(60,ff(t.maxStamina,n.maxStamina)),i=typeof t.stamina==`number`&&Number.isFinite(t.stamina)?t.stamina:n.stamina,a=Math.max(0,Math.min(r,i)),o=pf(t.notebookNotes);return{...n,day:Math.max(1,ff(t.day,n.day)),stamina:a,maxStamina:r,nestComfortLevel:Math.max(1,Math.min(5,ff(t.nestComfortLevel,n.nestComfortLevel))),wildness:ff(t.wildness,n.wildness),humanFavor:ff(t.humanFavor,n.humanFavor),cuteness:ff(t.cuteness,n.cuteness),collectedLootIds:pf(t.collectedLootIds),stashLootIds:pf(t.stashLootIds),fridgeFoodIds:pf(t.fridgeFoodIds),equippedOutfitId:gf(t.equippedOutfitId),tonightHaulIds:pf(t.tonightHaulIds),completedGoalIds:pf(t.completedGoalIds),openedBoxIdsTonight:pf(t.openedBoxIdsTonight),unlockedComicIds:pf(t.unlockedComicIds),notebookNotes:o.length>0?o:[...n.notebookNotes],completedEndings:pf(t.completedEndings),totalTripsCompleted:ff(t.totalTripsCompleted,n.totalTripsCompleted),decoyInventory:mf(t.decoyInventory),selectedDecoyType:hf(t.selectedDecoyType),catDistractCount:ff(t.catDistractCount,n.catDistractCount),trapsDisarmedByDecoy:ff(t.trapsDisarmedByDecoy,n.trapsDisarmedByDecoy)}}catch{return structuredClone(Ud)}}static save(e){try{window.localStorage.setItem(lf,JSON.stringify(e))}catch{}}static replenishNightlyDecoys(e){e.decoyInventory=mf(e.decoyInventory);let t=e.nestComfortLevel>=3?3:2;e.decoyInventory.MARBLE<t&&(e.decoyInventory.MARBLE=t)}static startNextNight(e){return e.day=Math.max(1,ff(e.day,1))+1,e.tonightHaulIds=[],e.openedBoxIdsTonight=[],e.stamina=Math.min(e.maxStamina,Math.max(45,e.stamina+20)),this.replenishNightlyDecoys(e),this.save(e),e}static reset(){let e=structuredClone(Ud);return this.save(e),e}};new class{canvasContainer;renderer;scene;camera;apartment;lootCatalog;ratController;catAI;smellRadar;decoySystem;hud;comicOverlay;nestDayView;saveData;calendarInfo;mode=`EXPLORE_3D`;lastTime=performance.now();elapsed=0;catEventCooldown=0;swatInvulnTimer=0;crawlSoundCooldown=0;wasInNest=!1;isSleepTransitioning=!1;lastBedSaveTime=0;watchedTvTonight=!1;playedGuitarTonight=!1;activeSubPanel=`NONE`;guitarAutoTimers=[];pendingComicEmote=null;currentInteraction=null;lastRatSnap=null;constructor(){this.canvasContainer=document.getElementById(`canvas-container`);let e=document.getElementById(`hud-root`),t=document.getElementById(`comic-root`),n=document.getElementById(`nest-root`);this.saveData=_f.load(),this.calendarInfo=qd(this.saveData.day),this.lootCatalog=Fd(),this.syncLootCollectedFromSave(),this.scene=new Fn,this.scene.background=new Mn(`#181a2f`),this.scene.fog=new Pn(`#181a2f`,.042),this.camera=new xs(75,window.innerWidth/window.innerHeight,.02,30),this.renderer=new nd({antialias:!0}),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=2,this.canvasContainer.appendChild(this.renderer.domElement);let r=new md;this.apartment=r.build(this.lootCatalog),this.apartment.syncNestTrophies(this.saveData.collectedLootIds,this.saveData.nestComfortLevel),this.apartment.syncFridgeFoodVisuals(this.saveData.fridgeFoodIds,this.lootCatalog),this.applyCurrentCalendarTheme(),this.scene.add(this.apartment.root),this.smellRadar=new Md(this.scene),this.smellRadar.bindApartment(this.apartment),this.decoySystem=new rf(this.scene),this.decoySystem.setPreviewType(this.saveData.selectedDecoyType),this.catAI=new kd(this.scene,this.apartment),this.ratController=new Dd(this.scene,this.camera,this.renderer.domElement,this.apartment,{onSmellRadar:e=>{this.smellRadar.trigger(e)&&this.hud.showToast(`👃 嗅觉雷达已释放！金色食物 · 蓝色线索 · 紫色奇物 · 红色陷阱 · 弹珠补给`)},onInteract:()=>this.handleInteractPress(),onSecondaryInteract:()=>this.handleSecondaryInteractPress(),onOpenNotebook:()=>this.openNotebookInPlace(),onBedSleepNextNight:()=>this.sleepThroughToNextNight(),onBedWakeUp:()=>{this.apartment.setBedSleepingVisual(!1),_f.save(this.saveData)},onPointerLockChange:e=>this.handlePointerLockChange(e),onViewModeChange:e=>{this.hud.syncViewModeUI(e),this.ratController.isSleepingInBed()?this.hud.showToast(e===`THIRD_PERSON`?`🛏️ 已切回第三人称床边观赏视角！(按 V 切躺平被窝视角)`:`🛏️ 已切换为躺平被窝第一人称视角！(按 V 切回第三人称)`):this.ratController.isRestingInChair()?this.hud.showToast(e===`THIRD_PERSON`?`🪑 已切回第三人称摇摇椅视角！(按 V 切第一人称晃悠)`:`🪑 已切换为摇摇椅第一人称晃悠视角！(按 V 切回第三人称)`):this.hud.showToast(e===`THIRD_PERSON`?`🐭 已切换为第三人称萌鼠视角！(按 V 切回第一人称)`:`👁️ 已切换为 10cm 贴地第一人称视角！(按 V 切第三人称)`)},onDecoyAimChange:e=>{if(e){let e=this.saveData.selectedDecoyType;(this.saveData.decoyInventory[e]??0)<=0&&this.hud.showFlavorToast(`decoy_empty`,`😅 【${zd[e].name}】用完啦！按 R 切换其他诱饵，或去阳台拾取弹珠补给袋`,4500)}},onDecoyThrowRequest:(e,t,n)=>{let r=this.saveData.selectedDecoyType;this.decoySystem.launchDecoy(r,e,t,n,this.saveData)?_f.save(this.saveData):(this.saveData.decoyInventory[r]??0)<=0&&this.hud.showFlavorToast(`decoy_empty`,`😅 【${zd[r].name}】库存不足！按 R 切换或回鼠窝工坊制作`,4e3)},onDecoyCycle:()=>this.handleDecoyCycle(),onDecoyBlockedInNest:()=>{this.hud.showFlavorToast(`nest_decoy_block`,`🏡 在温馨小窝里不用丢弹珠啦，留着对付胖橘吧！`,4e3)}}),this.ratController.setNestBonuses(this.saveData.nestComfortLevel),this.ratController.ratModel.setOutfit(this.saveData.equippedOutfitId);let i=this.ratController.isTouchMode();this.hud=new af(e,{isTouchMode:i,onClickStart3D:()=>{this.mode===`EXPLORE_3D`&&(this.ratController.setEnabled(!0),this.ratController.lock())},onWalkInNestRoom:()=>this.enterNestRoomWalk3D(),onOpenNestDay:()=>this.openNotebookInPlace(),onToggleViewMode:()=>this.ratController.toggleViewMode(),onToggleMute:()=>{let e=!$.isMuted();return $.setMuted(e),e},onResetSave:()=>{this.handleResetSave(),this.hud.showToast(`🗑️ 存档已重置，重新开启第 1 晚出租屋大冒险！`)},onTouchMove:(e,t)=>this.ratController.setVirtualMove(e,t),onTouchJump:()=>this.ratController.triggerJump(),onTouchToggleSneak:()=>{let e=!this.ratController.isVirtualSneaking();return this.ratController.setVirtualSneak(e),e},onTouchInteract:()=>this.ratController.triggerInteract(),onTouchSecondaryInteract:()=>this.ratController.triggerSecondaryInteract(),onTouchSmellRadar:()=>this.ratController.triggerSmellRadar(),onTouchDecoyAimStart:()=>this.ratController.startTouchDecoyAim(),onTouchDecoyAimRelease:()=>this.ratController.releaseTouchDecoyAim(),onTouchDecoyCycle:()=>this.handleDecoyCycle(),onTouchSleepNextNight:()=>this.ratController.triggerBedSleepNextNight(),onTouchPauseMenu:()=>this.ratController.pauseControl()}),this.hud.setTouchControlsVisible(!1),this.comicOverlay=new sf(t),this.nestDayView=new cf(n,{onConsumeFood:e=>this.handleConsumeFood(e),onUpgradeNestWithItem:e=>this.handleUpgradeNest(e),onCraftDecoy:(e,t)=>this.handleCraftDecoy(e,t),onSelectDecoy:e=>{this.saveData.selectedDecoyType=e,this.decoySystem.setPreviewType(e),_f.save(this.saveData),this.nestDayView.render(this.saveData,this.lootCatalog)},onCloseResume:()=>this.closeNotebookInPlace(),onWalkInsideNest3D:()=>this.enterNestRoomWalk3D(),onStartNextNight:e=>this.startNextNight(e),onTriggerEnding:e=>{this.saveData.completedEndings.includes(e.id)||(this.saveData.completedEndings.push(e.id),this.addNotebookNote(`🏆 达成结局【${e.title}】：${e.summary}`),_f.save(this.saveData)),this.nestDayView.showEndingModal(e,()=>{this.nestDayView.render(this.saveData,this.lootCatalog)})},onResetSave:()=>this.handleResetSave()}),window.addEventListener(`resize`,this.handleResize),window.addEventListener(`keydown`,this.handleSubPanelKeyDown),this.registerDebugAPI(),this.animate(performance.now())}handleResize=()=>{this.camera.aspect=window.innerWidth/window.innerHeight,this.camera.updateProjectionMatrix(),this.renderer.setSize(window.innerWidth,window.innerHeight)};handleSubPanelKeyDown=e=>{if(this.activeSubPanel!==`NONE`){if(e.code===`Escape`)e.preventDefault(),this.activeSubPanel===`GUITAR`?this.closeGuitarDeck():this.activeSubPanel===`FRIDGE`&&this.closeFridgePanel();else if(this.activeSubPanel===`GUITAR`&&!e.repeat){let t={Digit1:{idx:0,name:`C`},Digit2:{idx:1,name:`G`},Digit3:{idx:2,name:`Am`},Digit4:{idx:3,name:`Em`},Digit5:{idx:4,name:`F`},Digit6:{idx:5,name:`Dm7`},Digit7:{idx:6,name:`G7`}}[e.code];t&&(e.preventDefault(),this.hud.flashChordButton(t.idx),this.playGuitarChordAction(t.idx,t.name))}}};handlePointerLockChange(e){if(this.mode===`EXPLORE_3D`){if(this.activeSubPanel!==`NONE`){this.ratController.setEnabled(!1),this.hud.setLockOverlayVisible(!1),this.hud.setTouchControlsVisible(!1);return}this.ratController.setEnabled(e),this.hud.setTouchControlsVisible(e);let t=this.ratController.isTouchMode();this.hud.setLockOverlayVisible(!e,e?void 0:t?`第 ${this.saveData.day} 晚潜行已暂停 · 左手摇杆移动 · 滑动画面转视角`:`第 ${this.saveData.day} 晚潜行已暂停 · 按 V 切视角 · Q 抛弹珠诱饵 · R 切诱饵`)}else this.hud.setTouchControlsVisible(!1)}handleDecoyCycle(){let e=Rd.indexOf(this.saveData.selectedDecoyType),t=Rd[(e+1)%Rd.length];for(let n=1;n<=Rd.length;n++){let r=Rd[(e+n)%Rd.length];if((this.saveData.decoyInventory[r]??0)>0){t=r;break}}this.saveData.selectedDecoyType=t,this.decoySystem.setPreviewType(t),_f.save(this.saveData),$.playClick();let n=this.saveData.decoyInventory[t]??0;Rd.reduce((e,t)=>e+(this.saveData.decoyInventory[t]??0),0)<=0?this.hud.showToast(`😅 所有声波诱饵都已用光！阳台纸箱上有补给袋，或回鼠窝工坊制作`):this.hud.showToast(`🎯 切换诱饵：${zd[t].icon} ${zd[t].name}（剩余 ${n}）`)}syncLootCollectedFromSave(){let e=new Set(this.saveData.collectedLootIds);for(let t of this.lootCatalog)t.isCollected=e.has(t.id)}addNotebookNote(e){this.saveData.notebookNotes.includes(e)||this.saveData.notebookNotes.unshift(e)}enterNestRoomWalk3D(){this.nestDayView.hide(),this.hud.setVisible(!0),this.mode=`EXPLORE_3D`,this.hud.setLockOverlayVisible(!1),this.ratController.spawnAt(new W(0,0,-3.55),0),this.ratController.setViewMode(`THIRD_PERSON`),this.ratController.setEnabled(!0),this.ratController.lock(),this.hud.showToast(`🏡 欢迎回到灰豆的温馨小出租屋！可做饭、看电视、坐摇摇椅、欣赏战利品陈列架！`)}findAvailableCookingFood(){let e=this.ratController.getCarriedItem();if(e&&e.nutritionValue>0)return{source:`CARRIED`,item:e};let t=this.saveData.stashLootIds.find(e=>{let t=this.lootCatalog.find(t=>t.id===e);return!!(t&&t.nutritionValue>0)});if(t){let e=this.lootCatalog.find(e=>e.id===t);if(e)return{source:`STASH`,item:e}}return null}listStorableFoodsForFridge(){let e=[],t=this.ratController.getCarriedItem();t&&t.nutritionValue>0&&e.push({source:`CARRIED`,item:t});for(let n of this.saveData.stashLootIds){let r=this.lootCatalog.find(e=>e.id===n);r&&r.nutritionValue>0&&r.id!==t?.id&&e.push({source:`STASH`,item:r})}return e}getDishNameForFood(e){switch(e.visualType){case`cheese`:return`拉丝芝士焗饭`;case`ham`:return`焦香煎火腿排`;case`bacon`:return`滋滋烟熏培根餐`;case`cake`:return`暖心奶油甜点餐`;case`chips`:return`酥脆薯片热宵夜`;default:return`热乎鼠窝私房菜`}}computeInteractionCandidate(e){if(this.ratController.isRestingInChair()||this.ratController.isSleepingInBed()||this.activeSubPanel!==`NONE`)return null;let t=this.ratController.getCarriedItem();if(e.z<-3.1){let t=1/0,n=null;for(let r of this.apartment.nestInteractables){let i=Math.hypot(e.x-r.position.x,e.z-r.position.z);if(i<=r.radius&&i<t){if(t=i,r.id===`ROCKING_CHAIR`&&r.seatPosition)n={kind:`NEST_CHAIR`,seatPos:r.seatPosition,prompt:`[F] 坐上温馨摇摇椅晃悠看电视（支持鼠标自由转视角）`};else if(r.id===`NEST_KITCHEN`){let e=this.findAvailableCookingFood(),t=this.saveData.fridgeFoodIds.length;n={kind:`NEST_KITCHEN`,prompt:e?`[F] 用【${e.item.name}】开火做【${this.getDishNameForFood(e.item)}】（消耗 1 份食材 · 体力回满 + 上限 +8）`:t>0?`[F] 掀开锅盖看看（冰箱里存有 ${t} 份食材，先去打开冰箱取出食材再下锅！）`:`[F] 掀开锅盖看看（手里和冰箱都没有食材，先出门寻找食物吧）`}}else if(r.id===`NEST_FRIDGE`)n={kind:`NEST_FRIDGE`,prompt:`[F] 打开鹅黄迷你冰箱（存入 / 取出保鲜食材 · 当前 ${this.saveData.fridgeFoodIds.length} 份）`};else if(r.id===`NEST_WARDROBE`){let e=this.apartment.isNestWardrobeOpen(),t=Pd[this.saveData.equippedOutfitId];n={kind:`NEST_WARDROBE`,prompt:e?`[F] 试穿下一套衣服（当前：${t.icon} ${t.name}） · [G] 关衣柜门`:`[F] 打开迷你衣柜换装（当前穿搭：${t.icon} ${t.name}）`}}else r.id===`NEST_GUITAR`?n={kind:`NEST_GUITAR`,prompt:`[F] 抱起原木民谣吉他演奏（弹出和弦演奏台 · 支持点击或按 1-7 弹奏！）`}:r.id===`NEST_TV`?n={kind:`NEST_TV`,prompt:this.apartment.isNestTvOn()?`[F] 切换怪诞鼠视角频道 · [G] 关闭小电视`:`[F] 打开复古小电视`}:r.id===`NEST_BED`?n={kind:`NEST_BED`,bedSleepPos:r.bedSleepPosition,prompt:`[F] 钻进温暖被窝躺下睡觉（3D 盖被 Zzz · 可切换视角）`}:r.id===`NEST_LEDGER`&&(n={kind:`NEST_LEDGER`,prompt:`[F] 打开《鼠鼠手账本》（储物装修 · 弹珠工坊 · 观察手账）`})}}if(n)return n}for(let n of this.apartment.holeExits)if(Math.hypot(e.x-n.position.x,e.z-n.position.z)<=n.radius&&e.y<.25)return t?{kind:`HOLE`,holeId:n.id,prompt:`[F] 把【${t.name}】运进${n.name}入账！（直接走入鼠窝亦可自动入账）`}:{kind:`HOLE`,holeId:n.id,prompt:`[F] 翻开《鼠鼠手账本》（直接向前走进踢脚线洞口即可自由进出小窝）`};for(let t of this.apartment.traps)if(t.type===`SPRING`&&!t.triggered&&t.linkedEventId&&e.distanceTo(t.position)<=.62)return{kind:`SPRING_TRAP`,trapId:t.id,eventId:t.linkedEventId,prompt:`[F] 试探弹簧鼠夹上的豪华培根（或退后按 Q 用弹珠远程拆夹！）`};for(let t of this.apartment.hotspots)if(!t.triggeredTonight&&Math.hypot(e.x-t.position.x,e.z-t.position.z)<=t.radius)return{kind:`HOTSPOT`,hotspotId:t.id,eventId:t.eventId,prompt:`[F] ${t.label}（触发漫画分镜）`};for(let t of this.apartment.secretBoxes)if(t.mesh.visible&&!t.openedTonight&&Math.hypot(e.x-t.position.x,e.z-t.position.z)<=.68&&e.y<.35)return{kind:`SECRET_BOX`,boxId:t.id,prompt:`[F] 撬开${t.label}（今晚主题惊喜盲盒！）`};let n=this.apartment.marblePouch;if(!n.collectedTonight&&n.mesh.visible&&e.distanceTo(n.position)<=.55)return{kind:`MARBLE_POUCH`,prompt:`[F] 拾取【深夜弹珠补给袋】（玻璃弹珠 +2）`};let r=this.apartment.yarnBall;if(r.cooldown<=0&&Math.hypot(e.x-r.position.x,e.z-r.position.z)<=.55&&e.y<.25)return{kind:`YARN_BALL`,prompt:`[F] 推滚客厅毛线球（吸引胖橘扑腾 6 秒）`};let i=null,a=.58;for(let t of this.apartment.lootVisuals.values()){if(t.data.isCollected||!t.mesh.visible)continue;if(t.data.id===`loot_bacon_trap`){let e=this.apartment.traps.find(e=>e.id===`trap_spring_bacon`);if(e&&!e.triggered)continue}let n=e.distanceTo(t.mesh.position);n<a&&(a=n,i=t.data)}return i?t?{kind:`DROP_LOOT`,prompt:`[F] 嘴里已叼着【${t.name}】 · 按 F 放回脚边后再叼取其他物品`}:{kind:`LOOT`,loot:i,prompt:`[F] 叼起【${i.name}】（重量惩罚 -${Math.round(i.weight*100)}%）`}:null}grantTvRelaxBonusOnce(){return!this.watchedTvTonight&&(this.watchedTvTonight=!0,this.saveData.stamina=Math.min(this.saveData.maxStamina,this.saveData.stamina+10),this.saveData.cuteness+=1,_f.save(this.saveData),!0)}depositCarriedIfAny(){let e=this.ratController.getCarriedItem();e&&(this.bankLootItem(e),this.ratController.setCarriedItem(null),$.playBank())}handleSecondaryInteractPress(){if(this.mode===`EXPLORE_3D`){if(this.ratController.isRestingInChair()||this.currentInteraction?.kind===`NEST_TV`){let e=this.apartment.toggleNestTvPower();if($.playTvPower(e.isOn),e.isOn){let t=this.grantTvRelaxBonusOnce();this.hud.showToast(`📺 咔哒开机！${e.channelName} · ${e.moodText}${t?`（放松 +10 体力）`:``}`,3400)}else this.hud.showToast(`📺 咔哒！小电视已关闭（红色待机灯亮起）`,2600)}else if(this.currentInteraction?.kind===`NEST_FRIDGE`){let e=this.apartment.toggleNestFridgeDoor();$.playFridgeDoor(e),this.hud.showToast(e?`🧊 啵哒！打开小冰箱，冷白灯光亮起（当前保鲜 ${this.saveData.fridgeFoodIds.length} 份食材）`:`🧊 啪嗒！关好小冰箱门保鲜省电～`,2600)}else if(this.currentInteraction?.kind===`NEST_WARDROBE`){let e=this.apartment.toggleNestWardrobeDoor();$.playWardrobeDoor(e),this.hud.showToast(e?`🚪 拉开小衣柜门，挑套今天的穿搭吧！`:`🚪 轻轻合上小衣柜门。`,2400)}}}handleInteractPress(){if(this.ratController.isRestingInChair()){if(this.apartment.isNestTvOn()){$.playTvSwitch();let{channelName:e,moodText:t}=this.apartment.cycleNestTvChannel();this.grantTvRelaxBonusOnce(),this.hud.showToast(`📺 遥控换台 → ${e} · ${t}`,3400)}else{let e=this.apartment.toggleNestTvPower();$.playTvPower(!0);let t=this.grantTvRelaxBonusOnce();this.hud.showToast(`📺 躺椅遥控开机！${e.channelName} · ${e.moodText}${t?`（放松 +10 体力）`:``}`,3400)}return}let e=this.currentInteraction;if(e){if(e.kind===`NEST_CHAIR`)this.depositCarriedIfAny(),this.ratController.sitInRockingChair(e.seatPos),$.playPickup(),this.hud.showToast(this.apartment.isNestTvOn()?`🪑 灰豆坐上摇摇椅轻轻晃悠着看电视！鼠标自由环顾 · F 换台 · V 切第一人称晃悠`:`🪑 灰豆坐上摇摇椅轻轻晃悠起来啦！鼠标自由环顾 · F 遥控开电视 · V 切第一人称晃悠`,3800);else if(e.kind===`NEST_KITCHEN`){let e=this.findAvailableCookingFood();if(e){this.apartment.triggerNestCookingEffect(),$.playCook();let t=e.item,n=this.getDishNameForFood(t);e.source===`CARRIED`&&(t.isCollected||this.bankLootItem(t),this.ratController.setCarriedItem(null)),this.saveData.stashLootIds=this.saveData.stashLootIds.filter(e=>e!==t.id),this.saveData.maxStamina=Math.min(180,this.saveData.maxStamina+8),this.saveData.stamina=this.saveData.maxStamina,this.saveData.cuteness+=4,this.addNotebookNote(`🍳 在小厨房用【${t.name}】做了顿【${n}】，热气腾腾幸福感爆棚！`),_f.save(this.saveData),this.hud.showToast(`🍳 滋滋开火！用【${t.name}】做了顿【${n}】，体力 100% 回满且上限 +8！`,3800)}else if(this.apartment.triggerNestPotLidPeek(),$.playPotLidClink(),this.saveData.fridgeFoodIds.length>0){let e=this.lootCatalog.find(e=>e.id===this.saveData.fridgeFoodIds[0]);this.hud.showToast(`🥘 锅里空空如也！冰箱里还冰着【${e?.name??`美食`}】，先去打开冰箱把它取出来再下锅吧～`,3800)}else this.hud.showToast(`🥘 掀开锅盖一看…空空如也！巧妇难为无米之炊，先出门搜寻食材放进冰箱吧～`,3800)}else if(e.kind===`NEST_FRIDGE`)this.openFridgePanel();else if(e.kind===`NEST_WARDROBE`){this.apartment.isNestWardrobeOpen()?$.playClick():(this.apartment.toggleNestWardrobeDoor(!0),$.playWardrobeDoor(!0));let e=Nd[(Nd.indexOf(this.saveData.equippedOutfitId)+1)%Nd.length];this.saveData.equippedOutfitId=e,this.ratController.ratModel.setOutfit(e),_f.save(this.saveData);let t=Pd[e];this.hud.showToast(`👔 换上【${t.icon} ${t.name}】！${t.desc}${this.ratController.getViewMode()===`FIRST_PERSON`?`（按 V 切第三人称照镜子）`:``}`,3800)}else if(e.kind===`NEST_GUITAR`)this.openGuitarDeck();else if(e.kind===`NEST_TV`){if(this.apartment.isNestTvOn()){$.playTvSwitch();let{channelName:e,moodText:t}=this.apartment.cycleNestTvChannel();this.grantTvRelaxBonusOnce(),this.hud.showToast(`📺 切换至 ${e} · ${t}（按 G 关机）`,3400)}else{let e=this.apartment.toggleNestTvPower();$.playTvPower(!0);let t=this.grantTvRelaxBonusOnce();this.hud.showToast(`📺 咔哒开机！${e.channelName} · ${e.moodText}${t?`（放松 +10 体力）`:``}（按 G 关机）`,3600)}}else if(e.kind===`NEST_BED`){this.depositCarriedIfAny();let t=e.bedSleepPos??new W(-2.02,.23,-5.22);this.ratController.lieInBed(t),this.apartment.setBedSleepingVisual(!0),$.playSleepLullaby(),this.hud.showToast(`🛏️ 灰豆摘下瓶盖头盔放在床头柜，钻进暖烘烘的被窝盖好被子睡着了 Zzz…`,4e3)}else if(e.kind===`NEST_LEDGER`)this.openNotebookInPlace();else if(e.kind===`HOLE`){let e=this.ratController.getCarriedItem();e?(this.bankLootItem(e),this.ratController.setCarriedItem(null),$.playBank(),this.hud.showToast(`🎉 【${e.name}】已安全入账并摆上鼠窝陈列架！`)):this.openNotebookInPlace()}else if(e.kind===`MARBLE_POUCH`){let e=this.apartment.marblePouch;e.collectedTonight=!0,e.mesh.visible=!1,this.saveData.decoyInventory.MARBLE=(this.saveData.decoyInventory.MARBLE??0)+2,$.playPickup(),_f.save(this.saveData),this.hud.showToast(`🔵 拾取【深夜弹珠补给袋】！玻璃小弹珠 +2！（按 Q 抛射）`)}else if(e.kind===`YARN_BALL`)this.triggerYarnBallRoll(this.ratController.footPosition);else if(e.kind===`SPRING_TRAP`){let t=this.apartment.traps.find(t=>t.id===e.trapId);t&&!t.triggered&&(t.triggered=!0,this.apartment.triggerTrapSnapVisual(t.id),this.triggerComicEvent(e.eventId))}else if(e.kind===`HOTSPOT`){let t=this.apartment.hotspots.find(t=>t.id===e.hotspotId);t&&!t.triggeredTonight&&(t.triggeredTonight=!0,t.mesh.visible=!1,this.triggerComicEvent(e.eventId))}else if(e.kind===`SECRET_BOX`){let t=this.apartment.secretBoxes.find(t=>t.id===e.boxId);t&&!t.openedTonight&&(t.openedTonight=!0,t.lidPivot.rotation.x=-1.45,this.saveData.openedBoxIdsTonight.includes(t.id)||this.saveData.openedBoxIdsTonight.push(t.id),this.saveData.decoyInventory[t.rewardDecoyType]=(this.saveData.decoyInventory[t.rewardDecoyType]??0)+t.rewardDecoyAmount,this.saveData.stamina=Math.min(this.saveData.maxStamina,this.saveData.stamina+t.rewardStamina),this.saveData.cuteness+=5,this.addNotebookNote(`🎁 ${t.rewardNote}`),_f.save(this.saveData),$.playUpgrade(),this.hud.showToast(`🎉 打开${t.label}！获得 ${t.rewardText}`,3800),this.checkDailyGoalProgress(`BOX`))}else if(e.kind===`LOOT`){let t=this.apartment.lootVisuals.get(e.loot.id);t&&t.mesh.visible&&(t.mesh.visible=!1,this.ratController.setCarriedItem(e.loot),$.playPickup(),this.hud.showToast(`🐭 叼起了【${e.loot.name}】！快运回北墙踢脚线洞口！`))}else if(e.kind===`DROP_LOOT`){let e=this.ratController.getCarriedItem();if(e){let t=this.apartment.lootVisuals.get(e.id);if(t){let e=this.ratController.footPosition;t.mesh.position.set(e.x,e.y+.03,e.z),t.baseY=e.y+.03,t.mesh.visible=!0}this.ratController.setCarriedItem(null),$.playClick(),this.hud.showToast(`已把【${e.name}】轻放在脚边`)}}}}triggerYarnBallRoll(e){let t=this.apartment.yarnBall;if(t.cooldown>0)return;if(t.cooldown=18,e){let n=new W(t.position.x-e.x,0,t.position.z-e.z);n.lengthSq()<.001&&n.set(1,0,.35),n.normalize(),t.velocity.set(n.x*2.8,0,n.z*2.8)}else t.velocity.lengthSq()<.1&&t.velocity.set(2.2,0,1.4);$.playPickup();let n={id:`yarn_${Date.now()}`,position:{x:t.position.x,y:t.position.y,z:t.position.z},radius:4.2,duration:6,decoyType:`YARN`,remaining:6};this.catAI.receiveDistraction(n)&&(this.saveData.catDistractCount+=1,this.saveData.cuteness+=2,this.addNotebookNote(Hd.firstYarnBall),_f.save(this.saveData)),this.hud.showFlavorToast(`yarn_roll`,Vd.yarnBall[this.saveData.catDistractCount%Vd.yarnBall.length],5e3)}updateYarnBallPhysics(e){let t=this.apartment.yarnBall;if(t.cooldown>0&&(t.cooldown=Math.max(0,t.cooldown-e)),t.velocity.lengthSq()<=1e-4)return;let n=.095,r=this.apartment.roomBounds;t.position.addScaledVector(t.velocity,e),t.position.x<r.minX+n?(t.position.x=r.minX+n,t.velocity.x=Math.abs(t.velocity.x)*.72):t.position.x>r.maxX-n&&(t.position.x=r.maxX-n,t.velocity.x=-Math.abs(t.velocity.x)*.72),t.position.z<r.minZ+n?(t.position.z=r.minZ+n,t.velocity.z=Math.abs(t.velocity.z)*.72):t.position.z>r.maxZ-n&&(t.position.z=r.maxZ-n,t.velocity.z=-Math.abs(t.velocity.z)*.72);for(let e of this.apartment.colliders)if(!(e.blocksCat===!1||e.box.min.y>.16)&&t.position.x+n>e.box.min.x&&t.position.x-n<e.box.max.x&&t.position.z+n>e.box.min.z&&t.position.z-n<e.box.max.z){let r=Math.abs(t.position.x-e.box.min.x),i=Math.abs(e.box.max.x-t.position.x),a=Math.abs(t.position.z-e.box.min.z),o=Math.abs(e.box.max.z-t.position.z),s=Math.min(r,i,a,o);s===r?(t.position.x=e.box.min.x-n,t.velocity.x=-Math.abs(t.velocity.x)*.7):s===i?(t.position.x=e.box.max.x+n,t.velocity.x=Math.abs(t.velocity.x)*.7):s===a?(t.position.z=e.box.min.z-n,t.velocity.z=-Math.abs(t.velocity.z)*.7):(t.position.z=e.box.max.z+n,t.velocity.z=Math.abs(t.velocity.z)*.7)}t.position.y=.095,t.velocity.multiplyScalar(Math.max(0,1-e*2.1)),t.velocity.lengthSq()<.002&&t.velocity.set(0,0,0),t.mesh.position.copy(t.position),t.mesh.rotation.x+=t.velocity.z*e*8,t.mesh.rotation.z-=t.velocity.x*e*8}bankLootItem(e){e.isCollected=!0;let t=this.apartment.lootVisuals.get(e.id);t&&(t.mesh.visible=!1),this.saveData.collectedLootIds.includes(e.id)||this.saveData.collectedLootIds.push(e.id),this.saveData.stashLootIds.includes(e.id)||this.saveData.stashLootIds.push(e.id),this.saveData.tonightHaulIds.includes(e.id)||this.saveData.tonightHaulIds.push(e.id),e.position.y>.6?(this.saveData.wildness+=8,this.addNotebookNote(`🧗 灰豆翻越椅子爬上 0.75m 巨型餐桌，成功偷走【${e.name}】！`)):e.category===`HUMAN_CLUE`?(this.saveData.humanFavor+=6,this.addNotebookNote(`🔍 捡到房客线索【${e.name}】：${e.description}`)):e.category===`TRINKET`&&(this.saveData.cuteness+=4),this.saveData.totalTripsCompleted+=1,this.apartment.syncNestTrophies(this.saveData.collectedLootIds,this.saveData.nestComfortLevel),_f.save(this.saveData),this.checkDailyGoalProgress(e.zone===`CAT_ROOM`?`CAT_ROOM_LOOT`:`HAUL`)}applyCurrentCalendarTheme(){this.calendarInfo=qd(this.saveData.day),this.apartment.applyCalendarTheme(this.calendarInfo,this.saveData.openedBoxIdsTonight)}checkDailyGoalProgress(e){let t=this.calendarInfo;if(this.saveData.completedGoalIds.includes(t.goalId))return;let n=t.goalId.startsWith(`goal_box_`),r=t.goalId.startsWith(`goal_catroom_`),i=t.goalId.startsWith(`goal_haul_`);(n&&e===`BOX`||r&&e===`CAT_ROOM_LOOT`||i&&(e===`HAUL`||e===`CAT_ROOM_LOOT`))&&(this.saveData.completedGoalIds.push(t.goalId),n?(this.saveData.decoyInventory.MARBLE=(this.saveData.decoyInventory.MARBLE??0)+1,this.saveData.stamina=Math.min(this.saveData.maxStamina,this.saveData.stamina+12)):r?(this.saveData.cuteness+=15,this.saveData.decoyInventory.MARBLE=(this.saveData.decoyInventory.MARBLE??0)+1):i&&(this.saveData.wildness+=10,this.saveData.decoyInventory.CRUMB=(this.saveData.decoyInventory.CRUMB??0)+1),this.addNotebookNote(`🎯 完成「${t.seasonName}·第${t.week}周 ${t.weekdayLabel}」小便签：${t.goalText}（奖励 ${t.goalRewardText}）`),_f.save(this.saveData),$.playBank(),this.hud.showToast(`🎯 今晚小便签达成！获得 ${t.goalRewardText}`,4e3))}triggerComicEvent(e){let t=Id[e];if(!t||this.mode!==`EXPLORE_3D`)return;this.mode=`COMIC_RPG`,this.ratController.setEnabled(!1),this.ratController.unlock(),this.hud.setLockOverlayVisible(!1),this.hud.setTouchControlsVisible(!1);let n=this.ratController.getCarriedItem()?.id??null;this.comicOverlay.open(t,this.saveData,n,e=>{this.pendingComicEmote=e.emote,this.applyComicResolution(e)},()=>{t.triggerType===`CAT_CORNER`?(this.catAI.calmAndRetreat(this.ratController.footPosition),this.catEventCooldown=22):t.triggerType===`CAT_ROOM_EVENT`&&this.checkDailyGoalProgress(`CAT_ROOM_LOOT`);let e=this.pendingComicEmote;this.pendingComicEmote=null,this.saveData.stamina<=0?(this.saveData.stamina=35,_f.save(this.saveData),this.ratController.spawnAt(new W(0,0,-3.55),0),this.openNotebookInPlace()):(this.mode=`EXPLORE_3D`,this.ratController.setEnabled(!0),this.ratController.lock(),e&&(this.ratController.ratModel.triggerEmote(e,2.8),this.hud.triggerEmoteReaction(e),e===`CUTE_BEG`?($.playCuteSqueak(),this.hud.showToast(`🥰 灰豆歪头捧脸卖了个萌！粉红爱心飘满屋～`,2800)):e===`WILD_FLEX`?this.hud.showToast(`🔥 灰豆得意地蹦跳挥爪炫耀！鼠王气场拉满！`,2800):e===`WARM_WAVE`?this.hud.showToast(`💛 灰豆微笑着挥了挥小粉爪，暖心满满～`,2800):this.hud.showToast(`💫 灰豆晕乎乎地甩了甩小脑袋，快找掩体缓一缓！`,2800)))})}applyComicResolution(e){let{choice:t,staminaDelta:n}=e;if(this.saveData.stamina=Math.max(0,Math.min(this.saveData.maxStamina,this.saveData.stamina+n)),this.saveData.wildness=Math.max(0,this.saveData.wildness+t.wildnessDelta),this.saveData.humanFavor=Math.max(0,this.saveData.humanFavor+t.humanFavorDelta),this.saveData.cuteness=Math.max(0,this.saveData.cuteness+t.cutenessDelta),this.saveData.unlockedComicIds.includes(e.eventId)||this.saveData.unlockedComicIds.push(e.eventId),t.consumeItemId&&(this.saveData.stashLootIds=this.saveData.stashLootIds.filter(e=>e!==t.consumeItemId),this.ratController.getCarriedItem()?.id===t.consumeItemId&&this.ratController.setCarriedItem(null)),t.rewardLootId){let e=this.lootCatalog.find(e=>e.id===t.rewardLootId);e&&this.bankLootItem(e)}t.notebookSecret&&this.addNotebookNote(`📖 ${t.notebookSecret}`),_f.save(this.saveData)}openGuitarDeck(){this.clearGuitarAutoTimers(),this.activeSubPanel=`GUITAR`,this.ratController.setEnabled(!1),this.ratController.unlock(),this.hud.setLockOverlayVisible(!1),this.hud.setTouchControlsVisible(!1),this.ratController.enterGuitarMode(),$.playPickup(),this.hud.showGuitarChordDeck({onPlayChord:(e,t)=>this.playGuitarChordAction(e,t),onAutoSong:()=>this.startGuitarAutoSong(),onClose:()=>this.closeGuitarDeck()}),this.hud.showToast(`🎸 灰豆抱起了原木民谣吉他！点击下方和弦或按数字键 1~7 自由演奏！`,3400)}clearGuitarAutoTimers(){this.guitarAutoTimers.forEach(e=>window.clearTimeout(e)),this.guitarAutoTimers=[]}playGuitarChordAction(e,t){let{name:n}=$.playGuitarChord(e);this.ratController.ratModel.triggerGuitarStrum();let r=``;this.playedGuitarTonight||(this.playedGuitarTonight=!0,this.saveData.stamina=Math.min(this.saveData.maxStamina,this.saveData.stamina+6),this.saveData.cuteness+=1,this.addNotebookNote(`🎸 深夜在墙洞小窝怀抱民谣吉他弹了一曲温暖和弦，治愈感满满！`),_f.save(this.saveData),r=`（心情治愈 +6 体力）`),this.hud.showToast(`🎸 铮——扫响 [${t}] ${n}！${r}`,2200)}startGuitarAutoSong(){this.clearGuitarAutoTimers(),[{idx:0,label:`C`},{idx:1,label:`G`},{idx:2,label:`Am`},{idx:3,label:`Em`},{idx:4,label:`F`},{idx:0,label:`C`},{idx:5,label:`Dm7`},{idx:6,label:`G7`}].forEach((e,t)=>{let n=window.setTimeout(()=>{this.activeSubPanel===`GUITAR`&&(this.hud.flashChordButton(e.idx),this.playGuitarChordAction(e.idx,e.label))},t*540);this.guitarAutoTimers.push(n)})}closeGuitarDeck(){this.clearGuitarAutoTimers(),this.activeSubPanel=`NONE`,this.hud.hideInteractivePanel(),this.ratController.exitGuitarMode(),$.playClick(),this.ratController.setEnabled(!0),this.ratController.lock(),this.hud.showToast(`🎸 已把民谣吉他放回木架上。`,2e3)}openFridgePanel(){this.activeSubPanel=`FRIDGE`,this.apartment.toggleNestFridgeDoor(!0),$.playFridgeDoor(!0),this.ratController.setEnabled(!1),this.ratController.unlock(),this.hud.setLockOverlayVisible(!1),this.hud.setTouchControlsVisible(!1),this.refreshFridgePanel()}refreshFridgePanel(){let e=new Map(this.lootCatalog.map(e=>[e.id,e])),t=this.saveData.fridgeFoodIds.map(t=>e.get(t)).filter(e=>!!e),n=this.listStorableFoodsForFridge(),r=this.ratController.getCarriedItem()?.name??null;this.hud.showFridgePanel(t,n,r,{onTakeOut:t=>{let n=this.saveData.fridgeFoodIds.indexOf(t);if(n===-1)return;let r=e.get(t);r&&(this.saveData.fridgeFoodIds.splice(n,1),this.apartment.syncFridgeFoodVisuals(this.saveData.fridgeFoodIds,this.lootCatalog),this.ratController.getCarriedItem()?(this.saveData.stashLootIds.push(r.id),this.hud.showToast(`📤 已从冰箱取出【${r.name}】放进随身袋（嘴里已有物品），去厨房即可下锅！`,3400)):(this.ratController.setCarriedItem(r),this.hud.showToast(`📤 已从冰箱取出【${r.name}】叼在嘴里！快端去旁边低矮小厨房开火做饭吧！`,3400)),$.playPickup(),_f.save(this.saveData),this.refreshFridgePanel())},onStoreIn:(t,n)=>{if(this.saveData.fridgeFoodIds.length>=6){this.hud.showToast(`🧊 小冰箱 6 格保鲜架已经装满啦，先取出做顿宵夜吧！`,3e3);return}let r=e.get(t);r&&(n===`CARRIED`&&(r.isCollected||this.bankLootItem(r),this.ratController.setCarriedItem(null)),this.saveData.stashLootIds=this.saveData.stashLootIds.filter(e=>e!==t),this.saveData.fridgeFoodIds.push(t),this.apartment.syncFridgeFoodVisuals(this.saveData.fridgeFoodIds,this.lootCatalog),$.playBank(),_f.save(this.saveData),this.hud.showToast(`📥 已把【${r.name}】摆上冰箱玻璃架保鲜！（现存 ${this.saveData.fridgeFoodIds.length} 份）`,3e3),this.refreshFridgePanel())},onClose:()=>this.closeFridgePanel()})}closeFridgePanel(){this.activeSubPanel=`NONE`,this.hud.hideInteractivePanel(),this.apartment.toggleNestFridgeDoor(!1),$.playFridgeDoor(!1),this.ratController.setEnabled(!0),this.ratController.lock(),this.hud.showToast(`🧊 啪嗒！关好小冰箱门保鲜省电～`,2200)}openNotebookInPlace(){this.mode!==`COMIC_RPG`&&(this.mode=`NEST_DAY`,this.ratController.setEnabled(!1),this.ratController.unlock(),this.hud.setTouchControlsVisible(!1),this.hud.setVisible(!1),this.apartment.syncNestTrophies(this.saveData.collectedLootIds,this.saveData.nestComfortLevel),this.nestDayView.show(this.saveData,this.lootCatalog))}closeNotebookInPlace(){this.nestDayView.hide(),this.hud.setVisible(!0),this.mode=`EXPLORE_3D`,this.hud.setLockOverlayVisible(!1),this.ratController.ratModel.root.visible=this.ratController.getViewMode()===`THIRD_PERSON`,this.ratController.setEnabled(!0),this.ratController.lock()}enterNestDayMode(){this.openNotebookInPlace()}sleepThroughToNextNight(){if(this.isSleepTransitioning)return;this.isSleepTransitioning=!0,$.playSleepLullaby();let e=this.saveData.day+1;this.hud.showSleepTransition(`🌙 灰豆在温暖被窝里呼呼大睡，一觉睡到了第 ${e} 晚…`,1750),window.setTimeout(()=>{_f.startNextNight(this.saveData),this.saveData.stamina=this.saveData.maxStamina,this.addNotebookNote(`🛏️ 第 ${this.saveData.day-1} 晚在温暖小床一觉睡到次日傍晚，精力充沛！`),_f.save(this.saveData),this.decoySystem.reset(),this.decoySystem.setPreviewType(this.saveData.selectedDecoyType),this.apartment.marblePouch.collectedTonight=!1,this.apartment.marblePouch.mesh.visible=!0,this.apartment.yarnBall.cooldown=0,this.apartment.yarnBall.velocity.set(0,0,0);for(let e of this.apartment.traps)e.type===`GLUE`&&(e.triggered=!1,e.mesh.visible=!0);for(let e of this.apartment.hotspots)e.triggeredTonight=!1,e.mesh.visible=!0;this.catAI.resetForNight(),this.catEventCooldown=6,this.watchedTvTonight=!1,this.playedGuitarTonight=!1,this.applyCurrentCalendarTheme(),this.ratController.wakeUpFromBed(),this.apartment.setBedSleepingVisual(!1)},620),window.setTimeout(()=>{this.isSleepTransitioning=!1;let e=this.calendarInfo;this.hud.showToast(`${e.seasonIcon} ${e.seasonName} · 第${e.week}周 ${e.weekdayLabel} · ${e.themeIcon}${e.themeName}！体力已回满`,4200)},1820)}handleConsumeFood(e){let t=this.lootCatalog.find(t=>t.id===e);t&&(this.saveData.stashLootIds=this.saveData.stashLootIds.filter(t=>t!==e),this.saveData.maxStamina=Math.min(180,this.saveData.maxStamina+4),this.saveData.stamina=Math.min(this.saveData.maxStamina,this.saveData.stamina+t.nutritionValue),_f.save(this.saveData),this.nestDayView.render(this.saveData,this.lootCatalog))}handleUpgradeNest(e){let t=this.lootCatalog.find(t=>t.id===e);t&&(this.saveData.stashLootIds=this.saveData.stashLootIds.filter(t=>t!==e),this.saveData.nestComfortLevel=Math.min(5,this.saveData.nestComfortLevel+1),this.saveData.cuteness+=Math.round(t.nestScore/4),this.saveData.decoyInventory.MARBLE=(this.saveData.decoyInventory.MARBLE??0)+1,this.ratController.setNestBonuses(this.saveData.nestComfortLevel),this.ratController.ratModel.setOutfit(this.saveData.equippedOutfitId),this.apartment.syncNestTrophies(this.saveData.collectedLootIds,this.saveData.nestComfortLevel),this.addNotebookNote(`🏡 用【${t.name}】装点了墙洞小窝，鼠窝升级到 Lv.${this.saveData.nestComfortLevel}！（附赠 +1 玻璃弹珠）`),_f.save(this.saveData),this.nestDayView.render(this.saveData,this.lootCatalog))}handleCraftDecoy(e,t){let n=zd[e].craft,r=Math.max(0,5-this.saveData.nestComfortLevel);if(t===`STASH`&&n.stashCategory){if(!(this.saveData.nestComfortLevel>=5||this.saveData.stashLootIds.length>r))return;let t=this.saveData.stashLootIds.findIndex(e=>this.lootCatalog.find(t=>t.id===e)?.category===n.stashCategory);if(t===-1)return;this.saveData.stashLootIds.splice(t,1),this.saveData.decoyInventory[e]=(this.saveData.decoyInventory[e]??0)+n.stashYield}else{if(this.saveData.stamina<n.minStaminaRequired||this.saveData.nestComfortLevel<n.minComfortLevel)return;this.saveData.stamina=Math.max(1,this.saveData.stamina-n.staminaCost),this.saveData.decoyInventory[e]=(this.saveData.decoyInventory[e]??0)+n.staminaYield}this.saveData.selectedDecoyType=e,this.decoySystem.setPreviewType(e),_f.save(this.saveData),this.nestDayView.render(this.saveData,this.lootCatalog)}startNextNight(e){_f.startNextNight(this.saveData),this.decoySystem.reset(),this.decoySystem.setPreviewType(this.saveData.selectedDecoyType),this.apartment.marblePouch.collectedTonight=!1,this.apartment.marblePouch.mesh.visible=!0,this.apartment.yarnBall.cooldown=0,this.apartment.yarnBall.velocity.set(0,0,0);for(let e of this.apartment.traps)e.type===`GLUE`&&(e.triggered=!1,e.mesh.visible=!0);for(let e of this.apartment.hotspots)e.triggeredTonight=!1,e.mesh.visible=!0;let t=this.ratController.getCarriedItem();if(t){let e=this.apartment.lootVisuals.get(t.id);e&&!t.isCollected&&(e.mesh.position.set(t.position.x,t.position.y,t.position.z),e.baseY=t.position.y,e.mesh.visible=!0),this.ratController.setCarriedItem(null)}let n=this.apartment.holeExits.find(t=>t.id===e)??this.apartment.holeExits[0];this.ratController.spawnAt(n.spawnPosition,n.spawnYaw),this.ratController.ratModel.root.visible=this.ratController.getViewMode()===`THIRD_PERSON`,this.catAI.resetForNight(),this.catEventCooldown=6,this.wasInNest=!1,this.watchedTvTonight=!1,this.playedGuitarTonight=!1,this.applyCurrentCalendarTheme(),this.nestDayView.hide(),this.hud.setVisible(!0),this.mode=`EXPLORE_3D`,this.hud.setLockOverlayVisible(!1),this.ratController.setEnabled(!0),this.ratController.lock();let r=this.calendarInfo;this.hud.showToast(`${r.seasonIcon} 第 ${r.day} 晚 · ${r.themeIcon} ${r.themeName}！已从${n.name}潜出！`,3800)}handleResetSave(){this.saveData=_f.reset(),this.syncLootCollectedFromSave(),this.decoySystem.reset(),this.decoySystem.setPreviewType(this.saveData.selectedDecoyType);for(let e of this.apartment.lootVisuals.values())e.mesh.position.set(e.data.position.x,e.data.position.y,e.data.position.z),e.baseY=e.data.position.y,e.mesh.visible=!0;this.apartment.marblePouch.collectedTonight=!1,this.apartment.marblePouch.mesh.visible=!0,this.apartment.yarnBall.cooldown=0,this.apartment.yarnBall.velocity.set(0,0,0);for(let e of this.apartment.traps)e.triggered=!1,e.mesh.visible=!0;for(let e of this.apartment.hotspots)e.triggeredTonight=!1,e.mesh.visible=!0;this.apartment.syncNestTrophies(this.saveData.collectedLootIds,this.saveData.nestComfortLevel),this.apartment.syncFridgeFoodVisuals(this.saveData.fridgeFoodIds,this.lootCatalog),this.apartment.toggleNestFridgeDoor(!1),this.apartment.toggleNestWardrobeDoor(!1),this.ratController.setCarriedItem(null),this.ratController.setNestBonuses(1),this.ratController.ratModel.setOutfit(this.saveData.equippedOutfitId),this.ratController.spawnAt(this.apartment.holeExits[0].spawnPosition,this.apartment.holeExits[0].spawnYaw),this.watchedTvTonight=!1,this.playedGuitarTonight=!1,this.applyCurrentCalendarTheme(),this.catAI.resetForNight(),this.nestDayView.render(this.saveData,this.lootCatalog)}checkTrapCollisions(e){if(!(e.y>.08))for(let t of this.apartment.traps)t.triggered||Math.hypot(e.x-t.position.x,e.z-t.position.z)<=t.radius&&(t.type===`GLUE`?this.ratController.stickInGlueTrap(t.id):t.type===`SPRING`&&t.linkedEventId&&(t.triggered=!0,this.apartment.triggerTrapSnapVisual(t.id),this.triggerComicEvent(t.linkedEventId)))}handleDecoyFrame(e,t){this.decoySystem.setRadarBoost(this.smellRadar.isActive());let n=this.ratController.getDecoyAimPose(),r=(this.saveData.decoyInventory[this.saveData.selectedDecoyType]??0)>0,i=this.decoySystem.update(e,this.apartment,t.isAimingDecoy&&r,n.origin,n.forward,this.saveData.selectedDecoyType);i.thrownType&&$.playDecoyThrow();for(let e of i.bounces)$.playDecoyBounce(e.type,e.speed);for(let e of i.impacts){let t=zd[e.decoyType],n={id:`decoy_${Date.now()}_${Math.random().toString(36).slice(2,6)}`,position:{x:e.position.x,y:e.position.y,z:e.position.z},radius:e.radius,duration:e.duration,decoyType:e.decoyType,remaining:e.duration};if(this.catAI.receiveDistraction(n)&&(this.saveData.catDistractCount+=1,this.saveData.cuteness+=t.cutenessBonus,this.saveData.wildness+=t.wildnessBonus,this.saveData.catDistractCount===1&&this.addNotebookNote(Hd.firstDistract),_f.save(this.saveData),this.hud.showFlavorToast(`decoy_lure`,Vd.decoyTactic[this.saveData.catDistractCount%2],4500)),e.disarmedTrapIds.length>0){for(let t of e.disarmedTrapIds)this.saveData.trapsDisarmedByDecoy+=1,this.saveData.wildness+=6,$.playTrapDisarm(),this.saveData.trapsDisarmedByDecoy===1&&this.addNotebookNote(Hd.firstTrapDisarm);_f.save(this.saveData),this.hud.showToast(`💥 啪嗒！弹珠远程砸响弹簧鼠夹，豪华培根现可安全拿走！(+6 野性)`)}e.triggeredYarn&&this.triggerYarnBallRoll(e.position)}}animate=e=>{requestAnimationFrame(this.animate);let t=Math.min(.05,(e-this.lastTime)/1e3);if(this.lastTime=e,this.mode===`EXPLORE_3D`){this.elapsed+=t,this.catEventCooldown=Math.max(0,this.catEventCooldown-t),this.swatInvulnTimer=Math.max(0,this.swatInvulnTimer-t),this.crawlSoundCooldown=Math.max(0,this.crawlSoundCooldown-t);let e=this.catAI.getStateSnapshot(),n=this.ratController.update(t,e.state===`CHASE`);this.lastRatSnap=n;let r=n.position.z<-3.14,i=n.position.z<-3.28;if(n.justLanded&&$.playLand(),n.justEnteredCover){$.playCoverRelief();let e=Vd.enterCover[Math.floor(Math.random()*Vd.enterCover.length)];this.hud.showFlavorToast(`cover_relief`,e,16e3)}if(n.inTunnel&&n.isMoving&&this.crawlSoundCooldown<=0&&($.playCrawl(),this.crawlSoundCooldown=.28),i){let e=this.ratController.getCarriedItem();if(e&&!e.isCollected){this.bankLootItem(e),this.ratController.setCarriedItem(null),$.playBank();let t=Vd.returnHome[this.saveData.totalTripsCompleted%Vd.returnHome.length];this.hud.showToast(`🎉 【${e.name}】随灰豆入窝自动入账！${t}`,3600)}else if(!this.wasInNest){let e=Bd[this.saveData.day%Bd.length];this.hud.showFlavorToast(`nest_welcome`,`${Vd.returnHome[0]} ${e}`,18e3,3400)}}if(this.wasInNest=i,n.isRestingInChair)this.saveData.stamina=Math.min(this.saveData.maxStamina,this.saveData.stamina+t*7.5);else if(n.isSleepingInBed){let e=this.saveData.stamina;this.saveData.stamina=Math.min(this.saveData.maxStamina,this.saveData.stamina+t*15),this.elapsed-this.lastBedSaveTime>2.5&&this.saveData.stamina!==e&&(this.lastBedSaveTime=this.elapsed,_f.save(this.saveData))}if(this.handleDecoyFrame(t,n),this.updateYarnBallPhysics(t),this.ratController.isLocked()){this.apartment.updateAnimations(this.elapsed,t),this.smellRadar.update(t,this.elapsed);let e=this.catAI.update(t,this.elapsed,n.position,n.noiseRadius,n.coverZone!==null);e.justInvestigated&&$.playCatCurious();let i=e.entity.state===`CHASE`?1:e.entity.state===`ALERT`?e.entity.alertMeter/100:0;this.apartment.setLightingMood(r,i),$.updateAtmosphere(t,r,e.distanceToRat,e.actualSpeed,e.entity.state,e.entity.alertMeter),n.isMoving&&!n.isSneaking&&!r&&(this.saveData.stamina=Math.max(1,this.saveData.stamina-t*.45)),this.checkTrapCollisions(n.position),e.corneredRatInCover&&this.catEventCooldown<=0?this.triggerComicEvent(`cat_corner_fridge`):e.caughtRat&&this.swatInvulnTimer<=0&&(this.catEventCooldown<=0?this.triggerComicEvent(`cat_corner_fridge`):(this.swatInvulnTimer=2.6,this.saveData.stamina=Math.max(0,this.saveData.stamina-16),$.playCatAlert(),this.ratController.knockbackFrom(this.catAI.root.position,.85),this.hud.showToast(`💥 被胖橘拍了一爪！体力 -16，快钻沙发底或冰箱底！`),this.saveData.stamina<=0&&(this.saveData.stamina=35,_f.save(this.saveData),this.hud.showToast(`😵 体力见底！灰豆顺着踢脚线紧急逃回墙洞鼠窝！`),this.ratController.spawnAt(new W(0,0,-3.55),0),this.openNotebookInPlace())))}else this.activeSubPanel!==`NONE`&&this.apartment.updateAnimations(this.elapsed,t),this.apartment.setLightingMood(r,0);this.currentInteraction=this.computeInteractionCandidate(n.position),this.hud.update(this.saveData,n,this.catAI.getStateSnapshot(),this.smellRadar.getRemainingRatio(),this.currentInteraction?.prompt??null,this.elapsed,this.apartment.isNestTvOn(),this.calendarInfo)}else this.mode===`NEST_DAY`&&(this.elapsed+=t,this.apartment.updateAnimations(this.elapsed,t),$.updateAtmosphere(t,!0,10,0,`SLEEPING`,0));this.renderer.render(this.scene,this.camera)};getRatDebugPose(){let e=this.ratController.footPosition,t=this.lastRatSnap,n=e.z<-3.14&&e.z>-3.32,r=t?.coverZone!==null&&t?.coverZone!==void 0||this.apartment.coverZones.some(t=>t.box.containsPoint(new W(e.x,e.y+.05,e.z)));return{x:Number(e.x.toFixed(4)),y:Number(e.y.toFixed(4)),z:Number(e.z.toFixed(4)),yaw:Number(this.camera.rotation.y.toFixed(4)),viewMode:this.ratController.getViewMode(),isGrounded:t?.isGrounded??!0,inCover:r,inTunnel:n,carriedLootId:this.ratController.getCarriedItem()?.id??null}}getCameraDebugState(){return{position:{x:Number(this.camera.position.x.toFixed(4)),y:Number(this.camera.position.y.toFixed(4)),z:Number(this.camera.position.z.toFixed(4))},fov:Number(this.camera.fov.toFixed(2)),viewMode:this.ratController.getViewMode(),safeDist:Number(this.ratController.getSafeCameraDistance().toFixed(4))}}getCollidersDebugInfo(){return this.apartment.colliders.map(e=>({id:e.id,label:e.label,min:[e.box.min.x,e.box.min.y,e.box.min.z],max:[e.box.max.x,e.box.max.y,e.box.max.z],walkableTop:!!e.walkableTop,blocksCat:e.blocksCat!==!1}))}runAABBAudit(){let e=[],t=this.apartment.auditEntries,n=new Map(t.map(e=>[e.id,e])),r=0;for(let n=0;n<t.length;n++){let i=t[n];for(let a=n+1;a<t.length;a++){let n=t[a];if(r+=1,i.allowOverlapWith?.includes(n.id)||n.allowOverlapWith?.includes(i.id)||i.supportId===n.id||n.supportId===i.id)continue;let o=Math.min(i.box.max.x,n.box.max.x)-Math.max(i.box.min.x,n.box.min.x),s=Math.min(i.box.max.y,n.box.max.y)-Math.max(i.box.min.y,n.box.min.y),c=Math.min(i.box.max.z,n.box.max.z)-Math.max(i.box.min.z,n.box.min.z);o>.008&&s>.008&&c>.008&&e.push({type:`PENETRATION`,idA:i.id,idB:n.id,detail:`Overlap (${o.toFixed(4)}m, ${s.toFixed(4)}m, ${c.toFixed(4)}m)`})}}let i=this.apartment.worldBounds;for(let t of this.apartment.lootVisuals.values()){if(t.data.isCollected)continue;r+=1;let a=t.data;(a.position.x<i.minX||a.position.x>i.maxX||a.position.z<i.minZ||a.position.z>i.maxZ)&&e.push({type:`OUT_OF_BOUNDS`,idA:a.id,detail:`Loot out of worldBounds (${a.position.x}, ${a.position.z})`});let o=n.get(a.id);if(!o)continue;let s=o.box,c=s.min.y<=.015&&s.min.y>=-.005;if(!c&&o.supportId){let e=n.get(o.supportId);if(e){let t=Math.abs(s.min.y-e.box.max.y),n=Math.min(s.max.x,e.box.max.x)>Math.max(s.min.x,e.box.min.x)&&Math.min(s.max.z,e.box.max.z)>Math.max(s.min.z,e.box.min.z);t<=.015&&n&&(c=!0)}}if(!c)for(let e of this.apartment.colliders){if(!e.walkableTop)continue;let t=Math.abs(s.min.y-e.box.max.y),n=Math.min(s.max.x,e.box.max.x)>Math.max(s.min.x,e.box.min.x)&&Math.min(s.max.z,e.box.max.z)>Math.max(s.min.z,e.box.min.z);if(t<=.015&&n){c=!0;break}}c||e.push({type:`FLOATING`,idA:a.id,detail:`Loot bottom minY=${s.min.y.toFixed(4)}m has no floor/support within 0.015m`});for(let t of this.apartment.colliders){if(t.id===o.supportId)continue;let n=Math.min(s.max.x,t.box.max.x)-Math.max(s.min.x,t.box.min.x),r=Math.min(s.max.y,t.box.max.y)-Math.max(s.min.y,t.box.min.y),i=Math.min(s.max.z,t.box.max.z)-Math.max(s.min.z,t.box.min.z);n>.008&&r>.008&&i>.008&&e.push({type:`PENETRATION`,idA:a.id,idB:t.id,detail:`Loot intersects collider (${n.toFixed(4)}m, ${r.toFixed(4)}m, ${i.toFixed(4)}m)`})}}for(let t of[{holeId:`LIVING_HOLE`,bridgeId:`tunnel_bridge_living`,centerX:-1.65},{holeId:`KITCHEN_HOLE`,bridgeId:`tunnel_bridge_kitchen`,centerX:1.85}]){r+=1;let i=n.get(t.bridgeId);(!i||i.box.min.z>-3.299||i.box.max.z<-3.141||i.box.min.x>t.centerX-.21||i.box.max.x<t.centerX+.21)&&e.push({type:`TUNNEL_BLOCKED`,idA:t.holeId,detail:`Missing continuous floor bridge across Z in [-3.30, -3.14] for ${t.holeId}`});let a=new Xn(new W(t.centerX-.21+.002,.002,-3.29),new W(t.centerX+.21-.002,.238,-3.15));for(let n of this.apartment.colliders){let r=Math.min(a.max.x,n.box.max.x)-Math.max(a.min.x,n.box.min.x),i=Math.min(a.max.y,n.box.max.y)-Math.max(a.min.y,n.box.min.y),o=Math.min(a.max.z,n.box.max.z)-Math.max(a.min.z,n.box.min.z);r>.001&&i>.001&&o>.001&&e.push({type:`TUNNEL_BLOCKED`,idA:t.holeId,idB:n.id,detail:`Collider ${n.id} obstructs 0.42m x 0.24m tunnel clearance`})}}return{passed:e.length===0,checkedCount:r,violations:e}}registerDebugAPI(){window.__RATLIFE_DEBUG__={getState:()=>({mode:this.mode,save:structuredClone(this.saveData),cat:this.catAI.getStateSnapshot(),rat:this.getRatDebugPose()}),getRatPose:()=>this.getRatDebugPose(),getCatState:()=>this.catAI.getStateSnapshot(),getCameraState:()=>this.getCameraDebugState(),getColliders:()=>this.getCollidersDebugInfo(),getLoot:()=>this.lootCatalog.map(e=>({...e,position:{...e.position}})),setRatPose:(e,t,n,r)=>(this.ratController.spawnAt(new W(e,t,n),r??this.camera.rotation.y),this.getRatDebugPose()),setViewMode:e=>(this.ratController.setViewMode(e),this.hud.syncViewModeUI(e),this.ratController.getViewMode()),throwDecoy:e=>{let t=e??this.saveData.selectedDecoyType;this.saveData.selectedDecoyType=t,this.decoySystem.setPreviewType(t);let{origin:n,forward:r,pitch:i}=this.ratController.getDecoyAimPose(),a=this.decoySystem.launchDecoy(t,n,r,i,this.saveData);return a&&_f.save(this.saveData),a},openNestDay:()=>{this.enterNestDayMode()},startNextNight:e=>{this.startNextNight(e)},setDayForDebug:e=>(this.saveData.day=Math.max(1,Math.floor(e)),this.saveData.openedBoxIdsTonight=[],this.applyCurrentCalendarTheme(),_f.save(this.saveData),this.calendarInfo),forceCatBehavior:e=>this.catAI.forceBehaviorForDebug(e),runAABBAudit:()=>this.runAABBAudit()}}};