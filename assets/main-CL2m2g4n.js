import{i as e,t}from"./index-DVFUUyvC.js";import{n,t as r}from"./kumanda-R804wnfu.js";var i={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},a={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},o=`attached`,s=1e3,c=1001,l=1002,u=1003,d=1004,f=1005,p=1006,m=1007,h=1008,g=1009,_=1010,v=1011,y=1012,b=1013,x=1014,S=1015,C=1016,w=1017,T=1018,E=1020,D=35902,O=35899,k=1021,A=1022,j=1023,M=1026,N=1027,P=1028,ee=1029,F=1030,te=1031,ne=1033,re=33776,ie=33777,ae=33778,oe=33779,se=35840,I=35841,ce=35842,le=35843,ue=36196,de=37492,fe=37496,pe=37488,me=37489,he=37490,ge=37491,_e=37808,ve=37809,ye=37810,be=37811,xe=37812,Se=37813,Ce=37814,we=37815,Te=37816,Ee=37817,De=37818,Oe=37819,ke=37820,Ae=37821,je=36492,Me=36494,L=36495,Ne=36283,Pe=36284,Fe=36285,R=36286,Ie=2300,z=2301,Le=2302,Re=2303,ze=2400,Be=2401,Ve=2402,He=2500,Ue=3200,We=`srgb`,Ge=`srgb-linear`,Ke=`linear`,qe=`srgb`,Je=7680,Ye=35044,Xe=2e3;function Ze(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Qe(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function $e(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function et(){let e=$e(`canvas`);return e.style.display=`block`,e}var tt={};function nt(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function rt(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function B(...e){e=rt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function it(...e){e=rt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function at(...e){let t=e.join(` `);t in tt||(tt[t]=!0,B(...e))}function ot(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var st={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},ct=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},lt=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),ut=1234567,dt=Math.PI/180,ft=180/Math.PI;function pt(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(lt[e&255]+lt[e>>8&255]+lt[e>>16&255]+lt[e>>24&255]+`-`+lt[t&255]+lt[t>>8&255]+`-`+lt[t>>16&15|64]+lt[t>>24&255]+`-`+lt[n&63|128]+lt[n>>8&255]+`-`+lt[n>>16&255]+lt[n>>24&255]+lt[r&255]+lt[r>>8&255]+lt[r>>16&255]+lt[r>>24&255]).toLowerCase()}function mt(e,t,n){return Math.max(t,Math.min(n,e))}function ht(e,t){return(e%t+t)%t}function gt(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)}function _t(e,t,n){return e===t?0:(n-e)/(t-e)}function vt(e,t,n){return(1-n)*e+n*t}function yt(e,t,n,r){return vt(e,t,1-Math.exp(-n*r))}function bt(e,t=1){return t-Math.abs(ht(e,t*2)-t)}function xt(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function St(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function Ct(e,t){return e+Math.floor(Math.random()*(t-e+1))}function wt(e,t){return e+Math.random()*(t-e)}function Tt(e){return e*(.5-Math.random())}function Et(e){e!==void 0&&(ut=e);let t=ut+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Dt(e){return e*dt}function Ot(e){return e*ft}function kt(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function At(e){return 2**Math.ceil(Math.log(e)/Math.LN2)}function jt(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function Mt(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:B(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}}function Nt(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Pt(e,t){if(t.constructor===Float32Array)return e;let n=Nt(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function Ft(e,t){if(t.constructor===Float32Array)return e;let n=Nt(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var It={DEG2RAD:dt,RAD2DEG:ft,generateUUID:pt,clamp:mt,euclideanModulo:ht,mapLinear:gt,inverseLerp:_t,lerp:vt,damp:yt,pingpong:bt,smoothstep:xt,smootherstep:St,randInt:Ct,randFloat:wt,randFloatSpread:Tt,seededRandom:Et,degToRad:Dt,radToDeg:Ot,isPowerOfTwo:kt,ceilPowerOfTwo:At,floorPowerOfTwo:jt,setQuaternionFromProperEuler:Mt,normalize:Ft,denormalize:Pt},V=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Lt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:B(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(mt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(zt.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(zt.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this.z=mt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this.z=mt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Rt.copy(this).projectOnVector(e),this.sub(Rt)}reflect(e){return this.sub(Rt.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Rt=new H,zt=new Lt,Bt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return at(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Vt.makeScale(e,t)),this}rotate(e){return at(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Vt.makeRotation(-e)),this}translate(e,t){return at(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Vt.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Vt=new Bt,Ht=new Bt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ut=new Bt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Wt(){let e={enabled:!0,workingColorSpace:Ge,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Kt(e.r),e.g=Kt(e.g),e.b=Kt(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=qt(e.r),e.g=qt(e.g),e.b=qt(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Ke:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[Ge]:{primaries:t,whitePoint:r,transfer:Ke,toXYZ:Ht,fromXYZ:Ut,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:We},outputColorSpaceConfig:{drawingBufferColorSpace:We}},[We]:{primaries:t,whitePoint:r,transfer:qe,toXYZ:Ht,fromXYZ:Ut,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:We}}}),e}var Gt=Wt();function Kt(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function qt(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Jt,Yt=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Jt===void 0&&(Jt=$e(`canvas`)),Jt.width=e.width,Jt.height=e.height;let t=Jt.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Jt}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=$e(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Kt(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Kt(t[e]/255)*255):t[e]=Kt(t[e]);return{data:t,width:e.width,height:e.height}}return B(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Xt=0,Zt=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Xt++}),this.uuid=pt(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Qt(r[t].image)):e.push(Qt(r[t]))}else e=Qt(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Qt(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Yt.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(B(`Texture: Unable to serialize Texture.`),{})}var $t=0,en=new H,tn=class e extends ct{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=c,i=c,a=p,o=h,s=j,l=g,u=e.DEFAULT_ANISOTROPY,d=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$t++}),this.uuid=pt(),this.name=``,this.source=new Zt(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=u,this.format=s,this.internalFormat=null,this.type=l,this.offset=new V(0,0),this.repeat=new V(1,1),this.center=new V(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Bt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(en).x}get height(){return this.source.getSize(en).y}get depth(){return this.source.getSize(en).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){B(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?B(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case s:e.x-=Math.floor(e.x);break;case c:e.x=e.x<0?0:1;break;case l:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case s:e.y-=Math.floor(e.y);break;case c:e.y=e.y<0?0:1;break;case l:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};tn.DEFAULT_IMAGE=null,tn.DEFAULT_MAPPING=300,tn.DEFAULT_ANISOTROPY=1;var nn=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this.z=mt(this.z,e.z,t.z),this.w=mt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this.z=mt(this.z,e,t),this.w=mt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},rn=class extends ct{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:p,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new nn(0,0,e,t),this.scissorTest=!1,this.viewport=new nn(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new tn({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:p,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Zt(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},an=class extends rn{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},on=class extends tn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=u,this.minFilter=u,this.wrapR=c,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},sn=class extends tn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=u,this.minFilter=u,this.wrapR=c,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},cn=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/ln.setFromMatrixColumn(e,0).length(),i=1/ln.setFromMatrixColumn(e,1).length(),a=1/ln.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(dn,e,fn)}lookAt(e,t,n){let r=this.elements;return hn.subVectors(e,t),hn.lengthSq()===0&&(hn.z=1),hn.normalize(),pn.crossVectors(n,hn),pn.lengthSq()===0&&(Math.abs(n.z)===1?hn.x+=1e-4:hn.z+=1e-4,hn.normalize(),pn.crossVectors(n,hn)),pn.normalize(),mn.crossVectors(hn,pn),r[0]=pn.x,r[4]=mn.x,r[8]=hn.x,r[1]=pn.y,r[5]=mn.y,r[9]=hn.y,r[2]=pn.z,r[6]=mn.z,r[10]=hn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],ee=r[11],F=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*ee,i[12]=a*w+o*O+s*M+c*F,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*ee,i[13]=l*w+u*O+d*M+f*F,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*ee,i[14]=p*w+m*O+h*M+g*F,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*ee,i[15]=_*w+v*O+y*M+b*F,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=ln.set(r[0],r[1],r[2]).length(),o=ln.set(r[4],r[5],r[6]).length(),s=ln.set(r[8],r[9],r[10]).length();i<0&&(a=-a),un.copy(this);let c=1/a,l=1/o,u=1/s;return un.elements[0]*=c,un.elements[1]*=c,un.elements[2]*=c,un.elements[4]*=l,un.elements[5]*=l,un.elements[6]*=l,un.elements[8]*=u,un.elements[9]*=u,un.elements[10]*=u,t.setFromRotationMatrix(un),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=Xe,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Xe,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ln=new H,un=new cn,dn=new H(0,0,0),fn=new H(1,1,1),pn=new H,mn=new H,hn=new H,gn=new cn,_n=new Lt,vn=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(mt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-mt(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(mt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-mt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(mt(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-mt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:B(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return gn.makeRotationFromQuaternion(e),this.setFromRotationMatrix(gn,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return _n.setFromEuler(this),this.setFromQuaternion(_n,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vn.DEFAULT_ORDER=`XYZ`;var yn=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},bn=0,xn=new H,Sn=new Lt,Cn=new cn,wn=new H,Tn=new H,En=new H,Dn=new Lt,On=new H(1,0,0),kn=new H(0,1,0),An=new H(0,0,1),jn={type:`added`},Mn={type:`removed`},Nn={type:`childadded`,child:null},Pn={type:`childremoved`,child:null},Fn=class e extends ct{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:bn++}),this.uuid=pt(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new H,n=new vn,r=new Lt,i=new H(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new cn},normalMatrix:{value:new Bt}}),this.matrix=new cn,this.matrixWorld=new cn,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new yn,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Sn.setFromAxisAngle(e,t),this.quaternion.multiply(Sn),this}rotateOnWorldAxis(e,t){return Sn.setFromAxisAngle(e,t),this.quaternion.premultiply(Sn),this}rotateX(e){return this.rotateOnAxis(On,e)}rotateY(e){return this.rotateOnAxis(kn,e)}rotateZ(e){return this.rotateOnAxis(An,e)}translateOnAxis(e,t){return xn.copy(e).applyQuaternion(this.quaternion),this.position.add(xn.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(On,e)}translateY(e){return this.translateOnAxis(kn,e)}translateZ(e){return this.translateOnAxis(An,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Cn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?wn.copy(e):wn.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Tn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Cn.lookAt(Tn,wn,this.up):Cn.lookAt(wn,Tn,this.up),this.quaternion.setFromRotationMatrix(Cn),r&&(Cn.extractRotation(r.matrixWorld),Sn.setFromRotationMatrix(Cn),this.quaternion.premultiply(Sn.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(it(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(jn),Nn.child=e,this.dispatchEvent(Nn),Nn.child=null):it(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Mn),Pn.child=e,this.dispatchEvent(Pn),Pn.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Cn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Cn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Cn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(jn),Nn.child=e,this.dispatchEvent(Nn),Nn.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tn,e,En),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tn,Dn,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};Fn.DEFAULT_UP=new H(0,1,0),Fn.DEFAULT_MATRIX_AUTO_UPDATE=!0,Fn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var U=class extends Fn{constructor(){super(),this.isGroup=!0,this.type=`Group`}},In={type:`move`},Ln=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new U,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new U,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new U,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(In)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new U;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Rn={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zn={h:0,s:0,l:0},Bn={h:0,s:0,l:0};function Vn(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var W=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=We){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Gt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Gt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Gt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Gt.workingColorSpace){if(e=ht(e,1),t=mt(t,0,1),n=mt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Vn(i,r,e+1/3),this.g=Vn(i,r,e),this.b=Vn(i,r,e-1/3)}return Gt.colorSpaceToWorking(this,r),this}setStyle(e,t=We){function n(t){t!==void 0&&parseFloat(t)<1&&B(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:B(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);B(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=We){let n=Rn[e.toLowerCase()];return n===void 0?B(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Kt(e.r),this.g=Kt(e.g),this.b=Kt(e.b),this}copyLinearToSRGB(e){return this.r=qt(e.r),this.g=qt(e.g),this.b=qt(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=We){return Gt.workingToColorSpace(Hn.copy(this),e),Math.round(mt(Hn.r*255,0,255))*65536+Math.round(mt(Hn.g*255,0,255))*256+Math.round(mt(Hn.b*255,0,255))}getHexString(e=We){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Gt.workingColorSpace){Gt.workingToColorSpace(Hn.copy(this),t);let n=Hn.r,r=Hn.g,i=Hn.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Gt.workingColorSpace){return Gt.workingToColorSpace(Hn.copy(this),t),e.r=Hn.r,e.g=Hn.g,e.b=Hn.b,e}getStyle(e=We){Gt.workingToColorSpace(Hn.copy(this),e);let t=Hn.r,n=Hn.g,r=Hn.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(zn),this.setHSL(zn.h+e,zn.s+t,zn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(zn),e.getHSL(Bn);let n=vt(zn.h,Bn.h,t),r=vt(zn.s,Bn.s,t),i=vt(zn.l,Bn.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Hn=new W;W.NAMES=Rn;var Un=class extends Fn{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vn,this.environmentIntensity=1,this.environmentRotation=new vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Wn=new H,Gn=new H,Kn=new H,qn=new H,Jn=new H,Yn=new H,Xn=new H,Zn=new H,Qn=new H,$n=new H,er=new nn,tr=new nn,nr=new nn,rr=class e{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Wn.subVectors(e,t),r.cross(Wn);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Wn.subVectors(r,t),Gn.subVectors(n,t),Kn.subVectors(e,t);let a=Wn.dot(Wn),o=Wn.dot(Gn),s=Wn.dot(Kn),c=Gn.dot(Gn),l=Gn.dot(Kn),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,qn)!==null&&qn.x>=0&&qn.y>=0&&qn.x+qn.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,qn)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,qn.x),s.addScaledVector(a,qn.y),s.addScaledVector(o,qn.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return er.setScalar(0),tr.setScalar(0),nr.setScalar(0),er.fromBufferAttribute(e,t),tr.fromBufferAttribute(e,n),nr.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(er,i.x),a.addScaledVector(tr,i.y),a.addScaledVector(nr,i.z),a}static isFrontFacing(e,t,n,r){return Wn.subVectors(n,t),Gn.subVectors(e,t),Wn.cross(Gn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Wn.subVectors(this.c,this.b),Gn.subVectors(this.a,this.b),Wn.cross(Gn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Jn.subVectors(r,n),Yn.subVectors(i,n),Zn.subVectors(e,n);let s=Jn.dot(Zn),c=Yn.dot(Zn);if(s<=0&&c<=0)return t.copy(n);Qn.subVectors(e,r);let l=Jn.dot(Qn),u=Yn.dot(Qn);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Jn,a);$n.subVectors(e,i);let f=Jn.dot($n),p=Yn.dot($n);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Yn,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Xn.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Xn,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Jn,a).addScaledVector(Yn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ir=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(or.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(or.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=or.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,or):or.fromBufferAttribute(r,t),or.applyMatrix4(e.matrixWorld),this.expandByPoint(or);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),sr.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),sr.copy(e.boundingBox)),sr.applyMatrix4(e.matrixWorld),this.union(sr)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,or),or.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(mr),hr.subVectors(this.max,mr),cr.subVectors(e.a,mr),lr.subVectors(e.b,mr),ur.subVectors(e.c,mr),dr.subVectors(lr,cr),fr.subVectors(ur,lr),pr.subVectors(cr,ur);let t=[0,-dr.z,dr.y,0,-fr.z,fr.y,0,-pr.z,pr.y,dr.z,0,-dr.x,fr.z,0,-fr.x,pr.z,0,-pr.x,-dr.y,dr.x,0,-fr.y,fr.x,0,-pr.y,pr.x,0];return!vr(t,cr,lr,ur,hr)||(t=[1,0,0,0,1,0,0,0,1],!vr(t,cr,lr,ur,hr))?!1:(gr.crossVectors(dr,fr),t=[gr.x,gr.y,gr.z],vr(t,cr,lr,ur,hr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,or).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(or).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ar[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ar[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ar[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ar[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ar[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ar[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ar[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ar[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ar)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ar=[new H,new H,new H,new H,new H,new H,new H,new H],or=new H,sr=new ir,cr=new H,lr=new H,ur=new H,dr=new H,fr=new H,pr=new H,mr=new H,hr=new H,gr=new H,_r=new H;function vr(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){_r.fromArray(e,a);let o=i.x*Math.abs(_r.x)+i.y*Math.abs(_r.y)+i.z*Math.abs(_r.z),s=t.dot(_r),c=n.dot(_r),l=r.dot(_r);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var yr=new H,br=new V,xr=0,Sr=class extends ct{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:xr++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=Ye,this.updateRanges=[],this.gpuType=S,this.version=0,this._normalizationScale=e===void 0?void 0:Nt(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)br.fromBufferAttribute(this,t),br.applyMatrix3(e),this.setXY(t,br.x,br.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)yr.fromBufferAttribute(this,t),yr.applyMatrix3(e),this.setXYZ(t,yr.x,yr.y,yr.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)yr.fromBufferAttribute(this,t),yr.applyMatrix4(e),this.setXYZ(t,yr.x,yr.y,yr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)yr.fromBufferAttribute(this,t),yr.applyNormalMatrix(e),this.setXYZ(t,yr.x,yr.y,yr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)yr.fromBufferAttribute(this,t),yr.transformDirection(e),this.setXYZ(t,yr.x,yr.y,yr.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?Pt(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Ft(e,this.array):Math.round(e*t)}},Cr=class extends Sr{constructor(e,t,n){super(new Uint16Array(e),t,n)}},wr=class extends Sr{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Tr=class extends Sr{constructor(e,t,n){super(new Float32Array(e),t,n)}},Er=new ir,Dr=new H,Or=new H,kr=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?Er.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Dr.subVectors(e,this.center);let t=Dr.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(Dr,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Or.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Dr.copy(e.center).add(Or)),this.expandByPoint(Dr.copy(e.center).sub(Or))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ar=0,jr=new cn,Mr=new Fn,Nr=new H,Pr=new ir,Fr=new ir,Ir=new H,Lr=class e extends ct{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ar++}),this.uuid=pt(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(Ze(e)?wr:Cr)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new Bt().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return jr.makeRotationFromQuaternion(e),this.applyMatrix4(jr),this}rotateX(e){return jr.makeRotationX(e),this.applyMatrix4(jr),this}rotateY(e){return jr.makeRotationY(e),this.applyMatrix4(jr),this}rotateZ(e){return jr.makeRotationZ(e),this.applyMatrix4(jr),this}translate(e,t,n){return jr.makeTranslation(e,t,n),this.applyMatrix4(jr),this}scale(e,t,n){return jr.makeScale(e,t,n),this.applyMatrix4(jr),this}lookAt(e){return Mr.lookAt(e),Mr.updateMatrix(),this.applyMatrix4(Mr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Nr).negate(),this.translate(Nr.x,Nr.y,Nr.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new Tr(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&B(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ir);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)it(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Pr.setFromBufferAttribute(n),this.morphTargetsRelative?(Ir.addVectors(this.boundingBox.min,Pr.min),this.boundingBox.expandByPoint(Ir),Ir.addVectors(this.boundingBox.max,Pr.max),this.boundingBox.expandByPoint(Ir)):(this.boundingBox.expandByPoint(Pr.min),this.boundingBox.expandByPoint(Pr.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&it(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new kr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)it(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new H,1/0);else if(e){let n=this.boundingSphere.center;if(Pr.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Fr.setFromBufferAttribute(n),this.morphTargetsRelative?(Ir.addVectors(Pr.min,Fr.min),Pr.expandByPoint(Ir),Ir.addVectors(Pr.max,Fr.max),Pr.expandByPoint(Ir)):(Pr.expandByPoint(Fr.min),Pr.expandByPoint(Fr.max))}Pr.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)Ir.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(Ir));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)Ir.fromBufferAttribute(a,t),o&&(Nr.fromBufferAttribute(e,t),Ir.add(Nr)),r=Math.max(r,n.distanceToSquared(Ir))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&it(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){it(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new Sr(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new H,s[e]=new H;let l=new H,u=new H,d=new H,f=new V,p=new V,m=new V,h=new H,g=new H;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new H,b=new H,x=new H,S=new H;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Sr(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new H,i=new H,a=new H,o=new H,s=new H,c=new H,l=new H,u=new H;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ir.fromBufferAttribute(e,t),Ir.normalize(),e.setXYZ(t,Ir.x,Ir.y,Ir.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Sr(a,r,i)}if(this.index===null)return B(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=i[e],o=t(a,r);n.setAttribute(e,o)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=o[e],a=t(n,r);i.push(a)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},Rr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=Ye,this.updateRanges=[],this.version=0,this.uuid=pt()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=zr(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=zr(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function zr(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=pt()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var Br=new H,Vr=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:Nt(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Br.fromBufferAttribute(this,t),Br.applyMatrix4(e),this.setXYZ(t,Br.x,Br.y,Br.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Br.fromBufferAttribute(this,t),Br.applyNormalMatrix(e),this.setXYZ(t,Br.x,Br.y,Br.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Br.fromBufferAttribute(this,t),Br.transformDirection(e),this.setXYZ(t,Br.x,Br.y,Br.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){nt(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new Sr(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){nt(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?Pt(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Ft(e,this.data.array):Math.round(e*t)}},Hr=new H,Ur=new H,Wr=new Bt,Gr=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Hr.subVectors(n,t).cross(Ur.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Hr),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Wr.getNormalMatrix(e),r=this.coplanarPoint(Hr).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Kr=0,qr=class extends ct{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Kr++}),this.uuid=pt(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new W(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Je,this.stencilZFail=Je,this.stencilZPass=Je,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){B(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?B(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new W().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new Gr().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new V().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new V().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Jr=new H,Yr=new H,Xr=new H,Zr=new H,Qr=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Jr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Jr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Jr.copy(this.origin).addScaledVector(this.direction,t),Jr.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Yr.copy(e).add(t).multiplyScalar(.5),Xr.copy(t).sub(e).normalize(),Zr.copy(this.origin).sub(Yr);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Xr),o=Zr.dot(this.direction),s=-Zr.dot(Xr),c=Zr.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Yr).addScaledVector(Xr,d),f}intersectSphere(e,t){if(e.radius<0)return null;Jr.subVectors(e.center,this.origin);let n=Jr.dot(this.direction),r=Jr.dot(Jr)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Jr)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,ee=C/w,F=1/w,te=T-P*D,ne=E-ee*D,re=O-P*A,ie=k-ee*A,ae=j-P*N,oe=M-ee*N,se=ae*ie-oe*re,I=te*oe-ne*ae,ce=re*ne-ie*te;if(r){if(se<0||I<0||ce<0)return null}else if((se<0||I<0||ce<0)&&(se>0||I>0||ce>0))return null;let le=se+I+ce;if(le===0)return null;let ue=F*(se*D+I*A+ce*N);return(le>0?ue<0:ue>0)?null:this.at(ue/le,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},$r=class extends qr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new W(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ei=new cn,ti=new Qr,ni=new kr,ri=new H,ii=new H,ai=new H,oi=new H,si=new H,ci=new H,li=new H,ui=new H,G=class extends Fn{constructor(e=new Lr,t=new $r){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){ci.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(si.fromBufferAttribute(s,e),a?ci.addScaledVector(si,r):ci.addScaledVector(si.sub(t),r))}t.add(ci)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ni.copy(n.boundingSphere),ni.applyMatrix4(i),ti.copy(e.ray).recast(e.near),ni.containsPoint(ti.origin)===!1&&(ti.intersectSphere(ni,ri)===null||ti.origin.distanceToSquared(ri)>(e.far-e.near)**2)||(ei.copy(i).invert(),ti.copy(e.ray).applyMatrix4(ei),(n.boundingBox===null||ti.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,ti)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=fi(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=fi(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=fi(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=fi(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function di(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;ui.copy(s),ui.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(ui);return l<n.near||l>n.far?null:{distance:l,point:ui.clone(),object:e}}function fi(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,ii),e.getVertexPosition(c,ai),e.getVertexPosition(l,oi);let u=di(e,t,n,r,ii,ai,oi,li);if(u){let e=new H;rr.getBarycoord(li,ii,ai,oi,e),i&&(u.uv=rr.getInterpolatedAttribute(i,s,c,l,e,new V)),a&&(u.uv1=rr.getInterpolatedAttribute(a,s,c,l,e,new V)),o&&(u.normal=rr.getInterpolatedAttribute(o,s,c,l,e,new H),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new H,materialIndex:0};rr.getNormal(ii,ai,oi,t.normal),u.face=t,u.barycoord=e}return u}var pi=new nn,mi=new nn,hi=new nn,gi=new nn,_i=new cn,vi=new H,yi=new kr,bi=new cn,xi=new Qr,Si=class extends G{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=o,this.bindMatrix=new cn,this.bindMatrixInverse=new cn,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ir),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,vi),this.boundingBox.expandByPoint(vi)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new kr),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,vi),this.boundingSphere.expandByPoint(vi)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),yi.copy(this.boundingSphere),yi.applyMatrix4(r),e.ray.intersectsSphere(yi)!==!1&&(bi.copy(r).invert(),xi.copy(e.ray).applyMatrix4(bi),(this.boundingBox===null||xi.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,xi)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new nn,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():B(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;mi.fromBufferAttribute(r.attributes.skinIndex,e),hi.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(pi.copy(t),t.set(0,0,0,0)):(pi.set(t.x,t.y,t.z,1),t.set(0,0,0)),pi.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=hi.getComponent(e);if(r!==0){let i=mi.getComponent(e);_i.multiplyMatrices(n.bones[i].matrixWorld,n.boneInverses[i]),t.addScaledVector(gi.copy(pi).applyMatrix4(_i),r)}}return t.isVector4&&(t.w=pi.w),t.applyMatrix4(this.bindMatrixInverse)}},Ci=class extends Fn{constructor(){super(),this.isBone=!0,this.type=`Bone`}},wi=class extends tn{constructor(e=null,t=1,n=1,r,i,a,o,s,c=u,l=u,d,f){super(null,a,o,s,c,l,r,i,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ti=new cn,Ei=new cn,Di=class e{constructor(e=[],t=[]){this.uuid=pt(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){B(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new cn)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new cn;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:Ei;Ti.multiplyMatrices(i,t[r]),Ti.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new wi(t,e,e,j,S);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(B(`Skeleton: No bone found with UUID:`,r),i=new Ci),this.bones.push(i),this.boneInverses.push(new cn().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},Oi=class extends Sr{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ki=new cn,Ai=new cn,ji=[],Mi=new ir,Ni=new cn,Pi=new G,Fi=new kr,Ii=class extends G{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Oi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,Ni)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ir),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ki),Mi.copy(e.boundingBox).applyMatrix4(ki),this.boundingBox.union(Mi)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new kr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ki),Fi.copy(e.boundingSphere).applyMatrix4(ki),this.boundingSphere.union(Fi)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Pi.geometry=this.geometry,Pi.material=this.material,Pi.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fi.copy(this.boundingSphere),Fi.applyMatrix4(n),e.ray.intersectsSphere(Fi)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,ki),Ai.multiplyMatrices(n,ki),Pi.matrixWorld=Ai,Pi.raycast(e,ji);for(let e=0,n=ji.length;e<n;e++){let n=ji[e];n.instanceId=i,n.object=this,t.push(n)}ji.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Oi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new wi(new Float32Array(r*this.count),r,this.count,P,S));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Li=new kr,Ri=new V(.5,.5),zi=new H,Bi=class{constructor(e=new Gr,t=new Gr,n=new Gr,r=new Gr,i=new Gr,a=new Gr){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Xe,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Li.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Li.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Li)}intersectsSprite(e){return Li.center.set(0,0,0),Li.radius=.7071067811865476+Ri.distanceTo(e.center),Li.applyMatrix4(e.matrixWorld),this.intersectsSphere(Li)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(zi.x=r.normal.x>0?e.max.x:e.min.x,zi.y=r.normal.y>0?e.max.y:e.min.y,zi.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(zi)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Vi=new cn,Hi=class e{constructor(){this.coordinateSystem=Xe,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];Vi.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new Bi),n[e].setFromProjectionMatrix(Vi,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Bi),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},Ui=class extends qr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new W(16777215),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Wi=new H,Gi=new H,Ki=new cn,qi=new Qr,Ji=new kr,Yi=new H,Xi=new H,Zi=class extends Fn{constructor(e=new Lr,t=new Ui){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)Wi.fromBufferAttribute(t,e-1),Gi.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=Wi.distanceTo(Gi);e.setAttribute(`lineDistance`,new Tr(n,1))}else B(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ji.copy(n.boundingSphere),Ji.applyMatrix4(r),Ji.radius+=i,e.ray.intersectsSphere(Ji)===!1)return;Ki.copy(r).invert(),qi.copy(e.ray).applyMatrix4(Ki);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=Qi(this,e,qi,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=Qi(this,e,qi,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=Qi(this,e,qi,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=Qi(this,e,qi,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Qi(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(Wi.fromBufferAttribute(s,i),Gi.fromBufferAttribute(s,a),n.distanceSqToSegment(Wi,Gi,Yi,Xi)>r)return;Yi.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(Yi);if(!(c<t.near||c>t.far))return{distance:c,point:Xi.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var $i=new H,ea=new H,ta=class extends Zi{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)$i.fromBufferAttribute(t,e),ea.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+$i.distanceTo(ea);e.setAttribute(`lineDistance`,new Tr(n,1))}else B(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},na=class extends Zi{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type=`LineLoop`}},ra=class extends qr{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new W(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ia=new cn,aa=new Qr,oa=new kr,sa=new H,ca=class extends Fn{constructor(e=new Lr,t=new ra){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),oa.copy(n.boundingSphere),oa.applyMatrix4(r),oa.radius+=i,e.ray.intersectsSphere(oa)===!1)return;ia.copy(r).invert(),aa.copy(e.ray).applyMatrix4(ia);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);sa.fromBufferAttribute(l,n),la(sa,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)sa.fromBufferAttribute(l,a),la(sa,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function la(e,t,n,r,i,a,o){let s=aa.distanceSqToPoint(e);if(s<n){let n=new H;aa.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var ua=class extends tn{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},da=class extends tn{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},fa=class extends tn{constructor(e,t,n=x,r,i,a,o=u,s=u,c,l=M,d=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Zt(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},pa=class extends fa{constructor(e,t=x,n=301,r,i,a=u,o=u,s,c=M){let l={width:e,height:e,depth:1},d=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ma=class extends tn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ha=class e extends Lr{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new Tr(c,3)),this.setAttribute(`normal`,new Tr(l,3)),this.setAttribute(`uv`,new Tr(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new H;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ga=class e extends Lr{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new H,l=new V;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new Tr(a,3)),this.setAttribute(`normal`,new Tr(o,3)),this.setAttribute(`uv`,new Tr(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},_a=class e extends Lr{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new Tr(u,3)),this.setAttribute(`normal`,new Tr(d,3)),this.setAttribute(`uv`,new Tr(f,2));function _(){let a=new H,_=new H,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new V,m=new H,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},va=class e extends Lr{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),c(n),l(),this.setAttribute(`position`,new Tr(i,3)),this.setAttribute(`normal`,new Tr(i.slice(),3)),this.setAttribute(`uv`,new Tr(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new H,r=new H,i=new H;for(let a=0;a<t.length;a+=3)f(t[a+0],n),f(t[a+1],r),f(t[a+2],i),s(n,r,i,e)}function s(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(d(a[e][n+1]),d(a[e+1][n]),d(a[e][n])):(d(a[e][n+1]),d(a[e+1][n+1]),d(a[e+1][n]))}}function c(e){let t=new H;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function l(){let e=new H;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=h(e)/2/Math.PI+.5,r=g(e)/Math.PI+.5;a.push(n,1-r)}p(),u()}function u(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function d(e){i.push(e.x,e.y,e.z)}function f(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function p(){let e=new H,t=new H,n=new H,r=new H,o=new V,s=new V,c=new V;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let d=h(r);m(o,u+0,e,d),m(s,u+2,t,d),m(c,u+4,n,d)}}function m(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function h(e){return Math.atan2(e.z,-e.x)}function g(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},ya=new H,ba=new H,xa=new H,Sa=new rr,Ca=class extends Lr{constructor(e=null,t=1){if(super(),this.type=`EdgesGeometry`,this.parameters={geometry:e,thresholdAngle:t},e!==null){let n=1e4,r=Math.cos(dt*t),i=e.getIndex(),a=e.getAttribute(`position`),o=i?i.count:a.count,s=[0,0,0],c=[`a`,`b`,`c`],l=[,,,],u=new Map,d=[];for(let e=0;e<o;e+=3){i?(s[0]=i.getX(e),s[1]=i.getX(e+1),s[2]=i.getX(e+2)):(s[0]=e,s[1]=e+1,s[2]=e+2);let{a:t,b:o,c:f}=Sa;if(t.fromBufferAttribute(a,s[0]),o.fromBufferAttribute(a,s[1]),f.fromBufferAttribute(a,s[2]),Sa.getNormal(xa),l[0]=`${Math.round(t.x*n)},${Math.round(t.y*n)},${Math.round(t.z*n)}`,l[1]=`${Math.round(o.x*n)},${Math.round(o.y*n)},${Math.round(o.z*n)}`,l[2]=`${Math.round(f.x*n)},${Math.round(f.y*n)},${Math.round(f.z*n)}`,l[0]!==l[1]&&l[1]!==l[2]&&l[2]!==l[0])for(let e=0;e<3;e++){let t=(e+1)%3,n=l[e],i=l[t],a=Sa[c[e]],o=Sa[c[t]],f=`${n}_${i}`,p=`${i}_${n}`,m=u.get(p);m?(xa.dot(m.normal)<=r&&(d.push(a.x,a.y,a.z),d.push(o.x,o.y,o.z)),u.set(p,null)):u.has(f)||u.set(f,{index0:s[e],index1:s[t],normal:xa.clone()})}}for(let e of u.values())if(e){let{index0:t,index1:n}=e;ya.fromBufferAttribute(a,t),ba.fromBufferAttribute(a,n),d.push(ya.x,ya.y,ya.z),d.push(ba.x,ba.y,ba.z)}this.setAttribute(`position`,new Tr(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},wa=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){B(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new V:new H);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new H,r=[],i=[],a=[],o=new H,s=new cn;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new H)}i[0]=new H,a[0]=new H;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(mt(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(mt(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Ta=class extends wa{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new V){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ea=class extends Ta{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function Da(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var Oa=new H,ka=new H,Aa=new Da,ja=new Da,Ma=new Da,Na=class extends wa{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new H){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1);let c,l;this.closed||o>0?c=r[(o-1)%i]:(ka.subVectors(r[0],r[1]).add(r[0]),c=ka);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(Oa.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=Oa),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),Aa.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),ja.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),Ma.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(Aa.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),ja.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),Ma.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(Aa.calc(s),ja.calc(s),Ma.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new H().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Pa(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function Fa(e,t){let n=1-e;return n*n*t}function Ia(e,t){return 2*(1-e)*e*t}function La(e,t){return e*e*t}function Ra(e,t,n,r){return Fa(e,t)+Ia(e,n)+La(e,r)}function za(e,t){let n=1-e;return n*n*n*t}function Ba(e,t){let n=1-e;return 3*n*n*e*t}function Va(e,t){return 3*(1-e)*e*e*t}function Ha(e,t){return e*e*e*t}function Ua(e,t,n,r,i){return za(e,t)+Ba(e,n)+Va(e,r)+Ha(e,i)}var Wa=class extends wa{constructor(e=new V,t=new V,n=new V,r=new V){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new V){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(Ua(e,r.x,i.x,a.x,o.x),Ua(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ga=class extends wa{constructor(e=new H,t=new H,n=new H,r=new H){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new H){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(Ua(e,r.x,i.x,a.x,o.x),Ua(e,r.y,i.y,a.y,o.y),Ua(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ka=class extends wa{constructor(e=new V,t=new V){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new V){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},qa=class extends wa{constructor(e=new H,t=new H){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new H){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ja=class extends wa{constructor(e=new V,t=new V,n=new V){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new V){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(Ra(e,r.x,i.x,a.x),Ra(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ya=class extends wa{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(Ra(e,r.x,i.x,a.x),Ra(e,r.y,i.y,a.y),Ra(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xa=class extends wa{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new V){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(Pa(o,s.x,c.x,l.x,u.x),Pa(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new V().fromArray(n))}return this}},Za=Object.freeze({__proto__:null,ArcCurve:Ea,CatmullRomCurve3:Na,CubicBezierCurve:Wa,CubicBezierCurve3:Ga,EllipseCurve:Ta,LineCurve:Ka,LineCurve3:qa,QuadraticBezierCurve:Ja,QuadraticBezierCurve3:Ya,SplineCurve:Xa}),Qa=class e extends va{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},$a=class e extends Lr{constructor(e=[new V(0,-.5),new V(.5,0),new V(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=mt(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new H,d=new V,f=new H,p=new H,m=new H,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=g*1,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=g*1,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new Tr(a,3)),this.setAttribute(`uv`,new Tr(o,2)),this.setAttribute(`normal`,new Tr(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},eo=class e extends Lr{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new Tr(p,3)),this.setAttribute(`normal`,new Tr(m,3)),this.setAttribute(`uv`,new Tr(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},to=class e extends Lr{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new H,d=new H,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new Tr(p,3)),this.setAttribute(`normal`,new Tr(m,3)),this.setAttribute(`uv`,new Tr(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},no=class e extends Lr{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new H,f=new H,p=new H;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new Tr(c,3)),this.setAttribute(`normal`,new Tr(l,3)),this.setAttribute(`uv`,new Tr(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},ro=class e extends Lr{constructor(e=new Ya(new H(-1,-1,0),new H(-1,1,0),new H(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new H,s=new H,c=new V,l=new H,u=[],d=[],f=[],p=[];m(),this.setIndex(p),this.setAttribute(`position`,new Tr(u,3)),this.setAttribute(`normal`,new Tr(d,3)),this.setAttribute(`uv`,new Tr(f,2));function m(){for(let e=0;e<t;e++)h(e);h(i===!1?t:0),_(),g()}function h(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}function g(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}function _(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new Za[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function io(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(oo(i))i.isRenderTargetTexture?(B(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(oo(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function ao(e){let t={};for(let n=0;n<e.length;n++){let r=io(e[n]);for(let e in r)t[e]=r[e]}return t}function oo(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function so(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function co(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Gt.workingColorSpace}var lo={clone:io,merge:ao},uo=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fo=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,po=class extends qr{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=uo,this.fragmentShader=fo,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=io(e.uniforms),this.uniformsGroups=so(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new W().setHex(r.value);break;case`v2`:this.uniforms[n].value=new V().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new H().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new nn().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new Bt().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new cn().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},mo=class extends po{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},K=class extends qr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new W(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new W(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new V(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ho=class extends K{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new V(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return mt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new W(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new W(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new W(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return at(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){at(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},go=class extends qr{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type=`MeshNormalMaterial`,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new V(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}},_o=class extends qr{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new W(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new W(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new V(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},vo=class extends qr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Ue,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},yo=class extends qr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},bo=class extends Ui{constructor(e){super(),this.isLineDashedMaterial=!0,this.type=`LineDashedMaterial`,this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}};function xo(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function So(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function Co(e){function t(t,n){return e[t]-e[n]}let n=e.length,r=Array(n);for(let e=0;e!==n;++e)r[e]=e;return r.sort(t),r}function wo(e,t,n){let r=e.length,i=new e.constructor(r);for(let a=0,o=0;o!==r;++a){let r=n[a]*t;for(let n=0;n!==t;++n)i[o++]=e[r+n]}return i}function To(e,t,n,r){let i=1,a=e[0];for(;a!==void 0&&a[r]===void 0;)a=e[i++];if(a===void 0)return;let o=a[r];if(o!==void 0){if(Array.isArray(o))do o=a[r],o!==void 0&&(t.push(a.time),n.push(...o)),a=e[i++];while(a!==void 0);else if(o.toArray!==void 0)do o=a[r],o!==void 0&&(t.push(a.time),o.toArray(n,n.length)),a=e[i++];while(a!==void 0);else do o=a[r],o!==void 0&&(t.push(a.time),n.push(o)),a=e[i++];while(a!==void 0)}}var Eo=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];validate_interval:{seek:{let a;linear_scan:{forward_scan:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break forward_scan;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break seek}a=t.length;break linear_scan}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break seek}a=n,n=0;break linear_scan}break validate_interval}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Do=class extends Eo{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ze,endingEnd:ze}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Be:i=e,o=2*t-n;break;case Ve:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Be:a=e,s=2*n-t;break;case Ve:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Oo=class extends Eo{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},ko=class extends Eo{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Ao=class extends Eo{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=No(n,t,g,y,r);i[p]=jo(x,o,_,b,m)}return i}};function jo(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function Mo(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function No(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=jo(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=Mo(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Po=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=xo(t,this.TimeBufferType),this.values=xo(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:xo(e.times,Array),values:xo(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),So(e.settings)&&(n.settings={inTangents:xo(e.settings.inTangents,Array),outTangents:xo(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ko(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Oo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Do(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ao(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ie:t=this.InterpolantFactoryMethodDiscrete;break;case z:t=this.InterpolantFactoryMethodLinear;break;case Le:t=this.InterpolantFactoryMethodSmooth;break;case Re:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return B(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ie;case this.InterpolantFactoryMethodLinear:return z;case this.InterpolantFactoryMethodSmooth:return Le;case this.InterpolantFactoryMethodBezier:return Re}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;So(this.settings)&&(Fo(this.settings.inTangents,e),Fo(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;So(this.settings)&&(Io(this.settings.inTangents,e),Io(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(it(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(it(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){it(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){it(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&Qe(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){it(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Le,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,So(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function Fo(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function Io(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Po.prototype.ValueTypeName=``,Po.prototype.TimeBufferType=Float32Array,Po.prototype.ValueBufferType=Float32Array,Po.prototype.DefaultInterpolation=z;var Lo=class extends Po{constructor(e,t,n){super(e,t,n)}};Lo.prototype.ValueTypeName=`bool`,Lo.prototype.ValueBufferType=Array,Lo.prototype.DefaultInterpolation=Ie,Lo.prototype.InterpolantFactoryMethodLinear=void 0,Lo.prototype.InterpolantFactoryMethodSmooth=void 0;var Ro=class extends Po{constructor(e,t,n,r){super(e,t,n,r)}};Ro.prototype.ValueTypeName=`color`;var zo=class extends Po{constructor(e,t,n,r){super(e,t,n,r)}};zo.prototype.ValueTypeName=`number`;var Bo=class extends Eo{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)Lt.slerpFlat(i,0,a,c-o,a,c,s);return i}},Vo=class extends Po{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Bo(this.times,this.values,this.getValueSize(),e)}};Vo.prototype.ValueTypeName=`quaternion`,Vo.prototype.InterpolantFactoryMethodSmooth=void 0;var Ho=class extends Po{constructor(e,t,n){super(e,t,n)}};Ho.prototype.ValueTypeName=`string`,Ho.prototype.ValueBufferType=Array,Ho.prototype.DefaultInterpolation=Ie,Ho.prototype.InterpolantFactoryMethodLinear=void 0,Ho.prototype.InterpolantFactoryMethodSmooth=void 0;var Uo=class extends Po{constructor(e,t,n,r){super(e,t,n,r)}};Uo.prototype.ValueTypeName=`vector`;var Wo=class{constructor(e=``,t=-1,n=[],r=He){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=pt(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let e=0,i=n.length;e!==i;++e)t.push(Ko(n[e]).scale(r));let i=new this(e.name,e.duration,t,e.blendMode);return i.uuid=e.uuid,i.userData=JSON.parse(e.userData||`{}`),i}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let e=0,r=n.length;e!==r;++e)t.push(Po.toJSON(n[e]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let i=t.length,a=[];for(let e=0;e<i;e++){let o=[],s=[];o.push((e+i-1)%i,e,(e+1)%i),s.push(0,1,0);let c=Co(o);o=wo(o,1,c),s=wo(s,1,c),!r&&o[0]===0&&(o.push(i),s.push(s[0])),a.push(new zo(`.morphTargetInfluences[`+t[e].name+`]`,o,s).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let t=e;n=t.geometry&&t.geometry.animations||t.animations}for(let e=0;e<n.length;e++)if(n[e].name===t)return n[e];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},i=/^([\w-]*?)([\d]+)$/;for(let t=0,n=e.length;t<n;t++){let n=e[t],a=n.name.match(i);if(a&&a.length>1){let e=a[1],t=r[e];t||(r[e]=t=[]),t.push(n)}}let a=[];for(let e in r)a.push(this.CreateFromMorphTargetSequence(e,r[e],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let e=this.tracks[n];t=Math.max(t,e.times[e.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e&&=this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Go(e){switch(e.toLowerCase()){case`scalar`:case`double`:case`float`:case`number`:case`integer`:return zo;case`vector`:case`vector2`:case`vector3`:case`vector4`:return Uo;case`color`:return Ro;case`quaternion`:return Vo;case`bool`:case`boolean`:return Lo;case`string`:return Ho}throw Error(`THREE.KeyframeTrack: Unsupported typeName: `+e)}function Ko(e){if(e.type===void 0)throw Error(`THREE.KeyframeTrack: track type undefined, can not parse`);let t=Go(e.type);if(e.times===void 0){let t=[],n=[];To(e.keys,t,n,`value`),e.times=t,e.values=n}let n;return n=t.parse===void 0?new t(e.name,e.times,e.values,e.interpolation):t.parse(e),So(e.settings)&&(n.settings={inTangents:xo(e.settings.inTangents,Float32Array),outTangents:xo(e.settings.outTangents,Float32Array)}),n}var qo={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(Jo(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!Jo(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function Jo(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var Yo=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},Xo=class{constructor(e){this.manager=e===void 0?Yo:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Xo.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var Zo={},Qo=class extends Error{constructor(e,t){super(e),this.response=t}},$o=class extends Xo{constructor(e){super(e),this.mimeType=``,this.responseType=``,this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=qo.get(`file:${e}`);if(i!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(i),this.manager.itemEnd(e)},0);return}if(Zo[e]!==void 0){Zo[e].push({onLoad:t,onProgress:n,onError:r});return}Zo[e]=[],Zo[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?`include`:`same-origin`,priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,s=this.responseType;fetch(a).then(t=>{if(t.status===200||t.status===0){if(t.status===0&&B(`FileLoader: HTTP Status 0 received.`),typeof ReadableStream>`u`||t.body===void 0||t.body.getReader===void 0)return t;let n=Zo[e],r=t.body.getReader(),i=t.headers.get(`X-File-Size`)||t.headers.get(`Content-Length`),a=i?parseInt(i):0,o=a!==0,s=0,c=new ReadableStream({start(e){t();function t(){r.read().then(({done:r,value:i})=>{if(r)e.close();else{s+=i.byteLength;let r=new ProgressEvent(`progress`,{lengthComputable:o,loaded:s,total:a});for(let e=0,t=n.length;e<t;e++){let t=n[e];t.onProgress&&t.onProgress(r)}e.enqueue(i),t()}},t=>{e.error(t)})}}});return new Response(c)}throw new Qo(`fetch for "${t.url}" responded with ${t.status}: ${t.statusText}`,t)}).then(e=>{switch(s){case`arraybuffer`:return e.arrayBuffer();case`blob`:return e.blob();case`document`:return e.text().then(e=>new DOMParser().parseFromString(e,o));case`json`:return e.json();default:if(o===``)return e.text();{let t=/charset="?([^;"\s]*)"?/i.exec(o),n=t&&t[1]?t[1].toLowerCase():void 0,r=new TextDecoder(n);return e.arrayBuffer().then(e=>r.decode(e))}}}).then(t=>{qo.add(`file:${e}`,t);let n=Zo[e];delete Zo[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onLoad&&r.onLoad(t)}}).catch(t=>{let n=Zo[e];if(n===void 0)throw this.manager.itemError(e),t;delete Zo[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onError&&r.onError(t)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},es=new WeakMap,ts=class extends Xo{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=qo.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=es.get(a);e===void 0&&(e=[],es.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=$e(`img`);function s(){l(),t&&t(this);let n=es.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}es.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),qo.remove(`image:${e}`);let n=es.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}es.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),qo.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},ns=class extends Xo{constructor(e){super(e)}load(e,t,n,r){let i=new tn,a=new ts(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},rs=class extends Fn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new W(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},is=class extends rs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(Fn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new W(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},as=new cn,os=new H,ss=new H,cs=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new V(512,512),this.mapType=g,this.map=null,this.mapPass=null,this.matrix=new cn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Bi,this._frameExtents=new V(1,1),this._viewportCount=1,this._viewports=[new nn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;os.setFromMatrixPosition(e.matrixWorld),t.position.copy(os),ss.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ss),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){as.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(as,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(as)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ls=new H,us=new Lt,ds=new H,fs=class extends Fn{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new cn,this.projectionMatrix=new cn,this.projectionMatrixInverse=new cn,this.coordinateSystem=Xe,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ls,us,ds),ds.x===1&&ds.y===1&&ds.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ls,us,ds.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(ls,us,ds),ds.x===1&&ds.y===1&&ds.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ls,us,ds.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ps=new H,ms=new V,hs=new V,gs=class extends fs{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ft*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(dt*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ft*2*Math.atan(Math.tan(dt*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ps.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ps.x,ps.y).multiplyScalar(-e/ps.z),ps.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ps.x,ps.y).multiplyScalar(-e/ps.z)}getViewSize(e,t){return this.getViewBounds(e,ms,hs),t.subVectors(hs,ms)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(dt*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},_s=class extends cs{constructor(){super(new gs(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=ft*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},vs=class extends rs{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(Fn.DEFAULT_UP),this.updateMatrix(),this.target=new Fn,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new _s}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},ys=class extends cs{constructor(){super(new gs(90,1,.5,500)),this.isPointLightShadow=!0}},bs=class extends rs{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new ys}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},xs=class extends fs{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ss=class extends cs{constructor(){super(new xs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Cs=class extends rs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(Fn.DEFAULT_UP),this.updateMatrix(),this.target=new Fn,this.shadow=new Ss}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},ws=class extends rs{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type=`AmbientLight`}},Ts=class{static extractUrlBase(e){let t=e.lastIndexOf(`/`);return t===-1?`./`:e.slice(0,t+1)}static resolveURL(e,t){return typeof e!=`string`||e===``?``:(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,`$1`)),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Es=new WeakMap,Ds=class extends Xo{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>`u`&&B(`ImageBitmapLoader: createImageBitmap() not supported.`),typeof fetch>`u`&&B(`ImageBitmapLoader: fetch() not supported.`),this.options={premultiplyAlpha:`none`},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=qo.get(`image-bitmap:${e}`);if(a!==void 0){if(i.manager.itemStart(e),a.then){a.then(n=>{Es.has(a)===!0?(r&&r(Es.get(a)),i.manager.itemError(e),i.manager.itemEnd(e)):(t&&t(n),i.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!==`anonymous`?`include`:`same-origin`,o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let s=fetch(e,o).then(function(e){return e.blob()}).then(function(e){return createImageBitmap(e,Object.assign({},i.options,{colorSpaceConversion:`none`}))}).then(function(n){return qo.add(`image-bitmap:${e}`,n),t&&t(n),i.manager.itemEnd(e),n}).catch(function(t){r&&r(t),Es.set(s,t),qo.remove(`image-bitmap:${e}`),i.manager.itemError(e),i.manager.itemEnd(e)});qo.add(`image-bitmap:${e}`,s),i.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Os=-90,ks=1,As=class extends Fn{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new gs(Os,ks,e,t);r.layers=this.layers,this.add(r);let i=new gs(Os,ks,e,t);i.layers=this.layers,this.add(i);let a=new gs(Os,ks,e,t);a.layers=this.layers,this.add(a);let o=new gs(Os,ks,e,t);o.layers=this.layers,this.add(o);let s=new gs(Os,ks,e,t);s.layers=this.layers,this.add(s);let c=new gs(Os,ks,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},js=class extends gs{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Ms=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Ns.bind(this),e.addEventListener(`visibilitychange`,this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener(`visibilitychange`,this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e===void 0?performance.now():e)-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Ns(){this._document.hidden===!1&&this.reset()}var Ps=`\\[\\]\\.:\\/`,Fs=RegExp(`[\\[\\]\\.:\\/]`,`g`),Is=`[^\\[\\]\\.:\\/]`,Ls=`[^`+Ps.replace(`\\.`,``)+`]`,Rs=`((?:WC+[\\/:])*)`.replace(`WC`,Is),zs=`(WCOD+)?`.replace(`WCOD`,Ls),Bs=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Is),Vs=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Is),Hs=RegExp(`^`+Rs+zs+Bs+Vs+`$`),Us=[`material`,`materials`,`bones`,`map`],Ws=class{constructor(e,t,n){let r=n||Gs.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Gs=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Fs,``)}static parseTrackName(e){let t=Hs.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Us.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){B(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){it(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){it(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){it(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){it(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){it(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){it(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){it(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){let e=n.nodeName;it(`PropertyBinding: Trying to update property for track: `+e+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){it(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){it(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Gs.Composite=Ws,Gs.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Gs.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Gs.prototype.GetterByBindingType=[Gs.prototype._getValue_direct,Gs.prototype._getValue_array,Gs.prototype._getValue_arrayElement,Gs.prototype._getValue_toArray],Gs.prototype.SetterByBindingTypeAndVersioning=[[Gs.prototype._setValue_direct,Gs.prototype._setValue_direct_setNeedsUpdate,Gs.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Gs.prototype._setValue_array,Gs.prototype._setValue_array_setNeedsUpdate,Gs.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Gs.prototype._setValue_arrayElement,Gs.prototype._setValue_arrayElement_setNeedsUpdate,Gs.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Gs.prototype._setValue_fromArray,Gs.prototype._setValue_fromArray_setNeedsUpdate,Gs.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ks=new cn,qs=class{constructor(e,t,n=0,r=1/0){this.ray=new Qr(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new yn,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):it(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return Ks.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ks),this}intersectObject(e,t=!0,n=[]){return Ys(e,this,n,t),n.sort(Js),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)Ys(e[r],this,n,t);return n.sort(Js),n}};function Js(e,t){return e.distance-t.distance}function Ys(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)Ys(r[e],t,n,!0)}}var Xs=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,B(`Clock: This module has been deprecated. Please use THREE.Timer instead.`)}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}},Zs=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){let e=1e-6;return this.phi=mt(this.phi,e,Math.PI-e),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(mt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});var Qs=class extends ct{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function $s(e,t,n,r){let i=ec(r);switch(n){case k:return e*t;case P:return e*t/i.components*i.byteLength;case ee:return e*t/i.components*i.byteLength;case F:return e*t*2/i.components*i.byteLength;case te:return e*t*2/i.components*i.byteLength;case A:return e*t*3/i.components*i.byteLength;case j:return e*t*4/i.components*i.byteLength;case ne:return e*t*4/i.components*i.byteLength;case re:case ie:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ae:case oe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case I:case le:return Math.max(e,16)*Math.max(t,8)/4;case se:case ce:return Math.max(e,8)*Math.max(t,8)/2;case ue:case de:case pe:case me:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case fe:case he:case ge:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case _e:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ve:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case ye:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case be:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case xe:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Se:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Ce:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case we:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Te:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Ee:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case De:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Oe:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case ke:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Ae:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case je:case Me:case L:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Ne:case Pe:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Fe:case R:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function ec(e){switch(e){case g:case _:return{byteLength:1,components:1};case y:case v:case C:return{byteLength:2,components:1};case w:case T:return{byteLength:2,components:4};case x:case b:case S:return{byteLength:4,components:1};case D:case O:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?B(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function tc(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function nc(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var rc={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},q={common:{diffuse:{value:new W(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Bt}},envmap:{envMap:{value:null},envMapRotation:{value:new Bt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Bt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Bt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Bt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Bt},normalScale:{value:new V(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Bt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Bt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Bt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Bt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new W(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new W(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0},uvTransform:{value:new Bt}},sprite:{diffuse:{value:new W(16777215)},opacity:{value:1},center:{value:new V(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}}},ic={basic:{uniforms:ao([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.fog]),vertexShader:rc.meshbasic_vert,fragmentShader:rc.meshbasic_frag},lambert:{uniforms:ao([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new W(0)},envMapIntensity:{value:1}}]),vertexShader:rc.meshlambert_vert,fragmentShader:rc.meshlambert_frag},phong:{uniforms:ao([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new W(0)},specular:{value:new W(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:rc.meshphong_vert,fragmentShader:rc.meshphong_frag},standard:{uniforms:ao([q.common,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.roughnessmap,q.metalnessmap,q.fog,q.lights,{emissive:{value:new W(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rc.meshphysical_vert,fragmentShader:rc.meshphysical_frag},toon:{uniforms:ao([q.common,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.gradientmap,q.fog,q.lights,{emissive:{value:new W(0)}}]),vertexShader:rc.meshtoon_vert,fragmentShader:rc.meshtoon_frag},matcap:{uniforms:ao([q.common,q.bumpmap,q.normalmap,q.displacementmap,q.fog,{matcap:{value:null}}]),vertexShader:rc.meshmatcap_vert,fragmentShader:rc.meshmatcap_frag},points:{uniforms:ao([q.points,q.fog]),vertexShader:rc.points_vert,fragmentShader:rc.points_frag},dashed:{uniforms:ao([q.common,q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rc.linedashed_vert,fragmentShader:rc.linedashed_frag},depth:{uniforms:ao([q.common,q.displacementmap]),vertexShader:rc.depth_vert,fragmentShader:rc.depth_frag},normal:{uniforms:ao([q.common,q.bumpmap,q.normalmap,q.displacementmap,{opacity:{value:1}}]),vertexShader:rc.meshnormal_vert,fragmentShader:rc.meshnormal_frag},sprite:{uniforms:ao([q.sprite,q.fog]),vertexShader:rc.sprite_vert,fragmentShader:rc.sprite_frag},background:{uniforms:{uvTransform:{value:new Bt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rc.background_vert,fragmentShader:rc.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Bt}},vertexShader:rc.backgroundCube_vert,fragmentShader:rc.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rc.cube_vert,fragmentShader:rc.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rc.equirect_vert,fragmentShader:rc.equirect_frag},distance:{uniforms:ao([q.common,q.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rc.distance_vert,fragmentShader:rc.distance_frag},shadow:{uniforms:ao([q.lights,q.fog,{color:{value:new W(0)},opacity:{value:1}}]),vertexShader:rc.shadow_vert,fragmentShader:rc.shadow_frag}};ic.physical={uniforms:ao([ic.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Bt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Bt},clearcoatNormalScale:{value:new V(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Bt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Bt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Bt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Bt},sheen:{value:0},sheenColor:{value:new W(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Bt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Bt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Bt},transmissionSamplerSize:{value:new V},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Bt},attenuationDistance:{value:0},attenuationColor:{value:new W(0)},specularColor:{value:new W(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Bt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Bt},anisotropyVector:{value:new V},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Bt}}]),vertexShader:rc.meshphysical_vert,fragmentShader:rc.meshphysical_frag};var ac={r:0,b:0,g:0},oc=new cn,sc=new Bt;sc.set(-1,0,0,0,1,0,0,0,1);function cc(e,t,n,r,i,a){let o=new W(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new G(new ha(1,1,1),new po({name:`BackgroundCubeMaterial`,uniforms:io(ic.backgroundCube.uniforms),vertexShader:ic.backgroundCube.vertexShader,fragmentShader:ic.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(oc.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(sc),l.material.toneMapped=Gt.getTransfer(i.colorSpace)!==qe,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new G(new eo(2,2),new po({name:`BackgroundMaterial`,uniforms:io(ic.background.uniforms),vertexShader:ic.background.vertexShader,fragmentShader:ic.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Gt.getTransfer(i.colorSpace)!==qe,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(ac,co(e)),n.buffers.color.setClear(ac.r,ac.g,ac.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function lc(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function uc(e,t,n){let r;function i(e){r=e}function a(t,i){e.drawArrays(r,t,i),n.update(i,r,1)}function o(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}function s(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}this.setMode=i,this.render=a,this.renderInstances=o,this.renderMultiDraw=s}function dc(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(B(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&B(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&B(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function fc(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Gr,s=new Bt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var pc=class extends an{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ua(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ha(5,5,5),i=new po({name:`CubemapFromEquirect`,uniforms:io(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new G(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=p),new As(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},mc=256,hc=3,gc=20,_c=256,vc=16,yc=3,bc=new H,xc=new W,Sc=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new As(1,10,null),this._boxMesh=new G(new ha(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=bc}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(xc));let h=new As(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=kc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Oc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(mc,jt(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?mc:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Cc(e,!1,!1),n=Math.log2(e)-hc;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Cc(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=kc()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Oc()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Tc(),this._integrationMaterial=Ec());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/vc);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-yc)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(_c*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Dc());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function Cc(e,t,n){return new pc(e,{minFilter:h,generateMipmaps:t,type:C,colorSpace:Ge,depthBuffer:n})}function wc(e,t,n){return new po({name:e,uniforms:t,vertexShader:rc.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Tc(){return wc(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${_c}u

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
	`)}function Ec(){return wc(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:vc}},`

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
	`)}function Dc(){return wc(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${gc}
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
	`)}function Oc(){return wc(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function kc(){return wc(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Ac(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n)){let e=t.get(n).texture;return s(e,n.mapping)}{let r=n.image;if(r&&r.height>0){let i=new pc(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new Sc(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new Sc(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function jc(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&at(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Mc(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?wr:Cr)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function Nc(e,t,n){let r;function i(e){r=e}let a,o;function s(e){a=e.type,o=e.bytesPerElement}function c(t,i){e.drawElements(r,i,a,t*o),n.update(i,r,1)}function l(t,i,s){s!==0&&(e.drawElementsInstanced(r,i,a,t*o,s),n.update(i,r,s))}function u(e,i,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,i,0,a,e,0,o);let s=0;for(let e=0;e<o;e++)s+=i[e];n.update(s,r,1)}this.setMode=i,this.setIndex=s,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function Pc(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:it(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Fc(e,t,n){let r=new WeakMap,i=new nn;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new on(h,p,m,u);g.type=S,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new V(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function Ic(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var Lc={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Rc(e,t,n,r,i,a){let o=new an(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new Lr;u.setAttribute(`position`,new Tr([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new Tr([0,2,0,0,2,0],2));let d=new mo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new G(u,d),p=new xs(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new an(t,n,{type:C,depthBuffer:!1,stencilBuffer:!1}),c=new an(t,n,{type:C,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new fa(t,n),a===!0&&(l.format=N,l.type=E)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},Gt.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=Lc[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var zc=new tn,Bc=new fa(1,1),Vc=new pa(1),Hc=new on,Uc=new sn,Wc=new ua,Gc=[],Kc=[],qc=new Float32Array(16),Jc=new Float32Array(9),Yc=new Float32Array(4);function Xc(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Gc[i];if(a===void 0&&(a=new Float32Array(i),Gc[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Zc(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Qc(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function $c(e,t){let n=Kc[t];n===void 0&&(n=new Int32Array(t),Kc[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function el(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function tl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Zc(n,t))return;e.uniform2fv(this.addr,t),Qc(n,t)}}function nl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Zc(n,t))return;e.uniform3fv(this.addr,t),Qc(n,t)}}function rl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Zc(n,t))return;e.uniform4fv(this.addr,t),Qc(n,t)}}function il(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Zc(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Qc(n,t)}else{if(Zc(n,r))return;Yc.set(r),e.uniformMatrix2fv(this.addr,!1,Yc),Qc(n,r)}}function al(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Zc(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Qc(n,t)}else{if(Zc(n,r))return;Jc.set(r),e.uniformMatrix3fv(this.addr,!1,Jc),Qc(n,r)}}function ol(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Zc(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Qc(n,t)}else{if(Zc(n,r))return;qc.set(r),e.uniformMatrix4fv(this.addr,!1,qc),Qc(n,r)}}function sl(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function cl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Zc(n,t))return;e.uniform2iv(this.addr,t),Qc(n,t)}}function ll(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Zc(n,t))return;e.uniform3iv(this.addr,t),Qc(n,t)}}function ul(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Zc(n,t))return;e.uniform4iv(this.addr,t),Qc(n,t)}}function dl(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function fl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Zc(n,t))return;e.uniform2uiv(this.addr,t),Qc(n,t)}}function pl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Zc(n,t))return;e.uniform3uiv(this.addr,t),Qc(n,t)}}function ml(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Zc(n,t))return;e.uniform4uiv(this.addr,t),Qc(n,t)}}function hl(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function gl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?hl(Bc):zc,n.setTexture2D(t||a,i)}function _l(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Uc,i)}function vl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?hl(Vc):Wc,n.setTextureCube(t||a,i)}function yl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Hc,i)}function bl(e){switch(e){case 5126:return el;case 35664:return tl;case 35665:return nl;case 35666:return rl;case 35674:return il;case 35675:return al;case 35676:return ol;case 5124:case 35670:return sl;case 35667:case 35671:return cl;case 35668:case 35672:return ll;case 35669:case 35673:return ul;case 5125:return dl;case 36294:return fl;case 36295:return pl;case 36296:return ml;case 35678:case 36198:case 36298:case 36306:case 35682:return gl;case 35679:case 36299:case 36307:return _l;case 35680:case 36300:case 36308:case 36293:return vl;case 36289:case 36303:case 36311:case 36292:return yl}}function xl(e,t){e.uniform1fv(this.addr,t)}function Sl(e,t){let n=Xc(t,this.size,2);e.uniform2fv(this.addr,n)}function Cl(e,t){let n=Xc(t,this.size,3);e.uniform3fv(this.addr,n)}function wl(e,t){let n=Xc(t,this.size,4);e.uniform4fv(this.addr,n)}function Tl(e,t){let n=Xc(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function El(e,t){let n=Xc(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Dl(e,t){let n=Xc(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Ol(e,t){e.uniform1iv(this.addr,t)}function kl(e,t){e.uniform2iv(this.addr,t)}function Al(e,t){e.uniform3iv(this.addr,t)}function jl(e,t){e.uniform4iv(this.addr,t)}function Ml(e,t){e.uniform1uiv(this.addr,t)}function Nl(e,t){e.uniform2uiv(this.addr,t)}function Pl(e,t){e.uniform3uiv(this.addr,t)}function Fl(e,t){e.uniform4uiv(this.addr,t)}function Il(e,t,n){let r=this.cache,i=t.length,a=$c(n,i);Zc(r,a)||(e.uniform1iv(this.addr,a),Qc(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?hl(Bc):zc;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Ll(e,t,n){let r=this.cache,i=t.length,a=$c(n,i);Zc(r,a)||(e.uniform1iv(this.addr,a),Qc(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Uc,a[e])}function Rl(e,t,n){let r=this.cache,i=t.length,a=$c(n,i);Zc(r,a)||(e.uniform1iv(this.addr,a),Qc(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?hl(Vc):Wc;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function zl(e,t,n){let r=this.cache,i=t.length,a=$c(n,i);Zc(r,a)||(e.uniform1iv(this.addr,a),Qc(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Hc,a[e])}function Bl(e){switch(e){case 5126:return xl;case 35664:return Sl;case 35665:return Cl;case 35666:return wl;case 35674:return Tl;case 35675:return El;case 35676:return Dl;case 5124:case 35670:return Ol;case 35667:case 35671:return kl;case 35668:case 35672:return Al;case 35669:case 35673:return jl;case 5125:return Ml;case 36294:return Nl;case 36295:return Pl;case 36296:return Fl;case 35678:case 36198:case 36298:case 36306:case 35682:return Il;case 35679:case 36299:case 36307:return Ll;case 35680:case 36300:case 36308:case 36293:return Rl;case 36289:case 36303:case 36311:case 36292:return zl}}var Vl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=bl(t.type)}},Hl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Bl(t.type)}},Ul=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Wl=/(\w+)(\])?(\[|\.)?/g;function Gl(e,t){e.seq.push(t),e.map[t.id]=t}function Kl(e,t,n){let r=e.name,i=r.length;for(Wl.lastIndex=0;;){let a=Wl.exec(r),o=Wl.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Gl(n,l===void 0?new Vl(s,e,t):new Hl(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Ul(s),Gl(n,e)),n=e}}}var ql=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Kl(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Jl(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Yl=37297,Xl=0;function Zl(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Ql=new Bt;function $l(e){Gt._getMatrix(Ql,Gt.workingColorSpace,e);let t=`mat3( ${Ql.elements.map(e=>e.toFixed(4))} )`;switch(Gt.getTransfer(e)){case Ke:return[t,`LinearTransferOETF`];case qe:return[t,`sRGBTransferOETF`];default:return B(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function eu(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Zl(e.getShaderSource(t),r)}return i}function tu(e,t){let n=$l(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var nu={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function ru(e,t){let n=nu[t];return n===void 0?(B(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var iu=new H;function au(){return Gt.getLuminanceCoefficients(iu),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${iu.x.toFixed(4)}, ${iu.y.toFixed(4)}, ${iu.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function ou(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(lu).join(`
`)}function su(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function cu(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function lu(e){return e!==``}function uu(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function du(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var fu=/^[ \t]*#include +<([\w\d./]+)>/gm;function pu(e){return e.replace(fu,mu)}function mu(e,t){let n=rc[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return pu(n)}var hu=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gu(e){return e.replace(hu,_u)}function _u(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function vu(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var yu={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function bu(e){return yu[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var xu={302:`ENVMAP_MODE_REFRACTION`};function Su(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:xu[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var Cu={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function wu(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:Cu[e.combine]||`ENVMAP_BLENDING_NONE`}function Tu(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=bu(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=Su(n),d=wu(n),f=ou(n),p=su(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(lu).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(lu).join(`
`),g.length>0&&(g+=`
`)):(h=[vu(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(lu).join(`
`),g=[vu(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:rc.tonemapping_pars_fragment,n.toneMapping===0?``:ru(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,rc.colorspace_pars_fragment,tu(`linearToOutputTexel`,n.outputColorSpace),au(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(lu).join(`
`)),o=pu(o),o=uu(o,n),o=du(o,n),s=pu(s),s=uu(s,n),s=du(s,n),o=gu(o),s=gu(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=Jl(i,i.VERTEX_SHADER,v),x=Jl(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=eu(i,b,`vertex`),n=eu(i,x,`fragment`);it(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):B(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new ql(i,m),w=cu(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,Yl)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Xl++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var Eu=0,Du=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ou(e),t.set(e,n)),n}},Ou=class{constructor(e){this.id=Eu++,this.code=e,this.usedTimes=0}};function ku(e){return e===1030||e===37490||e===36285}function Au(e,t,n,r,i,a){let o=new yn,s=new Du,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&B(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=ic[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,N=m.isBatchedMesh===!0,P=!!i.map,ee=!!i.matcap,F=!!b,te=F&&b.isPMREMTexture===!0,ne=!!i.aoMap,re=!!i.lightMap,ie=!!i.bumpMap&&i.wireframe===!1,ae=!!i.normalMap,oe=!!i.displacementMap,se=!!i.emissiveMap,I=!!i.metalnessMap,ce=!!i.roughnessMap,le=i.anisotropy>0,ue=i.clearcoat>0,de=i.diffuseRoughness>0,fe=i.dispersion>0,pe=i.retroreflectivity>0,me=i.iridescence>0,he=i.sheen>0,ge=i.transmission>0,_e=le&&!!i.anisotropyMap,ve=ue&&!!i.clearcoatMap,ye=ue&&!!i.clearcoatNormalMap,be=ue&&!!i.clearcoatRoughnessMap,xe=de&&!!i.diffuseRoughnessMap,Se=me&&!!i.iridescenceMap,Ce=me&&!!i.iridescenceThicknessMap,we=he&&!!i.sheenColorMap,Te=he&&!!i.sheenRoughnessMap,Ee=!!i.specularMap,De=!!i.specularColorMap,Oe=!!i.specularIntensityMap,ke=ge&&!!i.transmissionMap,Ae=ge&&!!i.thicknessMap,je=!!i.gradientMap,Me=!!i.alphaMap,L=i.alphaTest>0,Ne=!!i.alphaHash,Pe=!!i.extensions,Fe=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Fe=e.toneMapping);let R=te?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Ie={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:N,batchingColor:N&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Gt.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:P,matcap:ee,envMap:F,envMapMode:F&&b.mapping,envMapPMREM:te,envMapMaxLod:te?R.length-1:null,envMapSize:te?R[0].width:null,aoMap:ne,lightMap:re,bumpMap:ie,normalMap:ae,displacementMap:oe,emissiveMap:se,normalMapObjectSpace:ae&&i.normalMapType===1,normalMapTangentSpace:ae&&i.normalMapType===0,packedNormalMap:ae&&i.normalMapType===0&&ku(i.normalMap.format),metalnessMap:I,roughnessMap:ce,anisotropy:le,anisotropyMap:_e,clearcoat:ue,clearcoatMap:ve,clearcoatNormalMap:ye,clearcoatRoughnessMap:be,diffuseRoughness:de,diffuseRoughnessMap:xe,dispersion:fe,retroreflection:pe,iridescence:me,iridescenceMap:Se,iridescenceThicknessMap:Ce,sheen:he,sheenColorMap:we,sheenRoughnessMap:Te,specularMap:Ee,specularColorMap:De,specularIntensityMap:Oe,transmission:ge,transmissionMap:ke,thicknessMap:Ae,gradientMap:je,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Me,alphaTest:L,alphaHash:Ne,combine:i.combine,mapUv:P&&p(i.map.channel),aoMapUv:ne&&p(i.aoMap.channel),lightMapUv:re&&p(i.lightMap.channel),bumpMapUv:ie&&p(i.bumpMap.channel),normalMapUv:ae&&p(i.normalMap.channel),displacementMapUv:oe&&p(i.displacementMap.channel),emissiveMapUv:se&&p(i.emissiveMap.channel),metalnessMapUv:I&&p(i.metalnessMap.channel),roughnessMapUv:ce&&p(i.roughnessMap.channel),anisotropyMapUv:_e&&p(i.anisotropyMap.channel),clearcoatMapUv:ve&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:ye&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:be&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:xe&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Se&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Ce&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:we&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Te&&p(i.sheenRoughnessMap.channel),specularMapUv:Ee&&p(i.specularMap.channel),specularColorMapUv:De&&p(i.specularColorMap.channel),specularIntensityMapUv:Oe&&p(i.specularIntensityMap.channel),transmissionMapUv:ke&&p(i.transmissionMap.channel),thicknessMapUv:Ae&&p(i.thicknessMap.channel),alphaMapUv:Me&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(ae||le),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(P||Me),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&ae===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Fe,decodeVideoTexture:P&&i.map.isVideoTexture===!0&&Gt.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:se&&i.emissiveMap.isVideoTexture===!0&&Gt.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Pe&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Pe&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Ie.vertexUv1s=c.has(1),Ie.vertexUv2s=c.has(2),Ie.vertexUv3s=c.has(3),c.clear(),Ie}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=ic[t];n=lo.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new Tu(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function ju(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function Mu(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Nu(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Pu(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||Mu),r.length>1&&r.sort(t||Nu),i.length>1&&i.sort(t||Nu)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function Fu(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new Pu,e.set(t,[i])):n>=r.length?(i=new Pu,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function Iu(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new H,color:new W};break;case`SpotLight`:n={position:new H,direction:new H,color:new W,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new H,color:new W,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new H,skyColor:new W,groundColor:new W};break;case`RectAreaLight`:n={color:new W,position:new H,halfWidth:new H,halfHeight:new H}}return e[t.id]=n,n}}}function Lu(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V};break;case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var Ru=0;function zu(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Bu(e){let t=new Iu,n=Lu(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new H);let i=new H,a=new cn,o=new cn;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(zu);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=q.LTC_FLOAT_1,r.rectAreaLTC2=q.LTC_FLOAT_2):(r.rectAreaLTC1=q.LTC_HALF_1,r.rectAreaLTC2=q.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=Ru++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function Vu(e){let t=new Bu(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function Hu(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Vu(e),t.set(n,[a])):r>=i.length?(a=new Vu(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var Uu=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Wu=`uniform sampler2D shadow_pass;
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
}`,Gu=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],Ku=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],qu=new cn,Ju=new H,Yu=new H;function Xu(e,t,n){let r=new Bi,i=new V,a=new V,o=new nn,s=new vo,c=new yo,l={},d=n.maxTextureSize,f={0:1,1:0,2:2},m=new po({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new V},radius:{value:4}},vertexShader:Uu,fragmentShader:Wu}),h=m.clone();h.defines.HORIZONTAL_PASS=1;let g=new Lr;g.setAttribute(`position`,new Sr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new G(g,m),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let y=this.type;this.render=function(t,n,s){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||t.length===0)return;this.type===2&&(B(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let h=y!==this.type;h&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],f=l.shadow;if(f===void 0){B(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(f.autoUpdate===!1&&f.needsUpdate===!1)continue;i.copy(f.mapSize);let g=f.getFrameExtents();i.multiply(g),a.copy(f.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(a.x=Math.floor(d/g.x),i.x=a.x*g.x,f.mapSize.x=a.x),i.y>d&&(a.y=Math.floor(d/g.y),i.y=a.y*g.y,f.mapSize.y=a.y));let _=e.state.buffers.depth.getReversed();if(f.camera._reversedDepth=_,f.map===null||h===!0){if(f.map!==null&&(f.map.depthTexture!==null&&(f.map.depthTexture.dispose(),f.map.depthTexture=null),f.map.dispose()),this.type===3){if(l.isPointLight){B(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}f.map=new an(i.x,i.y,{format:F,type:C,minFilter:p,magFilter:p,generateMipmaps:!1}),f.map.texture.name=l.name+`.shadowMap`,f.map.depthTexture=new fa(i.x,i.y,S),f.map.depthTexture.name=l.name+`.shadowMapDepth`,f.map.depthTexture.format=M,f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=u,f.map.depthTexture.magFilter=u}else l.isPointLight?(f.map=new pc(i.x),f.map.depthTexture=new pa(i.x,x)):(f.map=new an(i.x,i.y),f.map.depthTexture=new fa(i.x,i.y,x)),f.map.depthTexture.name=l.name+`.shadowMap`,f.map.depthTexture.format=M,this.type===1?(f.map.depthTexture.compareFunction=_?518:515,f.map.depthTexture.minFilter=p,f.map.depthTexture.magFilter=p):(f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=u,f.map.depthTexture.magFilter=u);f.camera.updateProjectionMatrix()}f.map.isWebGLCubeRenderTarget!==!0&&(f.map.width!==i.x||f.map.height!==i.y)&&f.map.setSize(i.x,i.y);let v=f.map.isWebGLCubeRenderTarget?6:f.getViewportCount();l.isPointLight!==!0&&f.updateMatrices(l,s);let y=f.camera.layers.mask&4294967294?f.camera.layers:s.layers;for(let t=0;t<v;t++){let i=f.getCamera(t);if(l.isPointLight){let e=f.camera,n=f.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Ju.setFromMatrixPosition(l.matrixWorld),e.position.copy(Ju),Yu.copy(e.position),Yu.add(Gu[t]),e.up.copy(Ku[t]),e.lookAt(Yu),e.updateMatrixWorld(),n.makeTranslation(-Ju.x,-Ju.y,-Ju.z),qu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),f._frustum.setFromProjectionMatrix(qu,e.coordinateSystem,e.reversedDepth)}if(f.map.isWebGLCubeRenderTarget)e.setRenderTarget(f.map,t),e.clear();else{t===0&&(e.setRenderTarget(f.map),e.clear());let n=f.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),m.viewport(o)}r=f.getFrustum(t),T(n,s,i,l,y,this.type)}f.isPointLightShadow!==!0&&this.type===3&&b(f,s),f.needsUpdate=!1}y=this.type,v.needsUpdate=!1,e.setRenderTarget(c,l,f)};function b(n,r){let a=t.update(_);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,h.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,h.needsUpdate=!0),n.mapPass===null?n.mapPass=new an(i.x,i.y,{format:F,type:C}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,m,_,null),h.uniforms.shadow_pass.value=n.mapPass.texture,h.uniforms.resolution.value.set(n.map.width,n.map.height),h.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,h,_,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?f[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)T(l[e],i,a,o,s,c)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Zu(e,t){function n(){let t=!1,n=new nn,r=null,i=new nn(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?I(e.DEPTH_TEST):ce(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=st[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?I(e.STENCIL_TEST):ce(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new W(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,M=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,P=0,ee=e.getParameter(e.VERSION);ee.indexOf(`WebGL`)===-1?ee.indexOf(`OpenGL ES`)!==-1&&(P=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),N=P>=2):(P=parseFloat(/^WebGL (\d)/.exec(ee)[1]),N=P>=1);let F=null,te={},ne=e.getParameter(e.SCISSOR_BOX),re=e.getParameter(e.VIEWPORT),ie=new nn().fromArray(ne),ae=new nn().fromArray(re);function oe(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let se={};se[e.TEXTURE_2D]=oe(e.TEXTURE_2D,e.TEXTURE_2D,1),se[e.TEXTURE_CUBE_MAP]=oe(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[e.TEXTURE_2D_ARRAY]=oe(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),se[e.TEXTURE_3D]=oe(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),I(e.DEPTH_TEST),o.setFunc(3),ge(!1),_e(1),I(e.CULL_FACE),me(0);function I(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function ce(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function le(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function ue(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function de(t){return h!==t&&(e.useProgram(t),h=t,!0)}let fe={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};fe[103]=e.MIN,fe[104]=e.MAX;let pe={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function me(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(ce(e.BLEND),g=!1);else if(g===!1&&(I(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:it(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:it(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:it(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:it(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(fe[n],fe[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(pe[r],pe[i],pe[o],pe[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function he(t,n){t.side===2?ce(e.CULL_FACE):I(e.CULL_FACE);let r=t.side===1;n&&(r=!r),ge(r),t.blending===1&&t.transparent===!1?me(0):me(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ye(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?I(e.SAMPLE_ALPHA_TO_COVERAGE):ce(e.SAMPLE_ALPHA_TO_COVERAGE)}function ge(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function _e(t){t===0?ce(e.CULL_FACE):(I(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function ve(t){t!==k&&(N&&e.lineWidth(t),k=t)}function ye(t,n,r){t?(I(e.POLYGON_OFFSET_FILL),(A!==n||j!==r)&&(A=n,j=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):ce(e.POLYGON_OFFSET_FILL)}function be(t){t?I(e.SCISSOR_TEST):ce(e.SCISSOR_TEST)}function xe(t){t===void 0&&(t=e.TEXTURE0+M-1),F!==t&&(e.activeTexture(t),F=t)}function Se(t,n,r){r===void 0&&(r=F===null?e.TEXTURE0+M-1:F);let i=te[r];i===void 0&&(i={type:void 0,texture:void 0},te[r]=i),(i.type!==t||i.texture!==n)&&(F!==r&&(e.activeTexture(r),F=r),e.bindTexture(t,n||se[t]),i.type=t,i.texture=n)}function Ce(){let t=te[F];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function we(){try{e.compressedTexImage2D(...arguments)}catch(e){it(`WebGLState:`,e)}}function Te(){try{e.compressedTexImage3D(...arguments)}catch(e){it(`WebGLState:`,e)}}function Ee(){try{e.texSubImage2D(...arguments)}catch(e){it(`WebGLState:`,e)}}function De(){try{e.texSubImage3D(...arguments)}catch(e){it(`WebGLState:`,e)}}function Oe(){try{e.compressedTexSubImage2D(...arguments)}catch(e){it(`WebGLState:`,e)}}function ke(){try{e.compressedTexSubImage3D(...arguments)}catch(e){it(`WebGLState:`,e)}}function Ae(){try{e.texStorage2D(...arguments)}catch(e){it(`WebGLState:`,e)}}function je(){try{e.texStorage3D(...arguments)}catch(e){it(`WebGLState:`,e)}}function Me(){try{e.texImage2D(...arguments)}catch(e){it(`WebGLState:`,e)}}function L(){try{e.texImage3D(...arguments)}catch(e){it(`WebGLState:`,e)}}function Ne(t){return d[t]===void 0?e.getParameter(t):d[t]}function Pe(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Fe(t){ie.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ie.copy(t))}function R(t){ae.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ae.copy(t))}function Ie(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function z(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function Le(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},F=null,te={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new W(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,ie.set(0,0,e.canvas.width,e.canvas.height),ae.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:I,disable:ce,bindFramebuffer:le,drawBuffers:ue,useProgram:de,setBlending:me,setMaterial:he,setFlipSided:ge,setCullFace:_e,setLineWidth:ve,setPolygonOffset:ye,setScissorTest:be,activeTexture:xe,bindTexture:Se,unbindTexture:Ce,compressedTexImage2D:we,compressedTexImage3D:Te,texImage2D:Me,texImage3D:L,pixelStorei:Pe,getParameter:Ne,updateUBOMapping:Ie,uniformBlockBinding:z,texStorage2D:Ae,texStorage3D:je,texSubImage2D:Ee,texSubImage3D:De,compressedTexSubImage2D:Oe,compressedTexSubImage3D:ke,scissor:Fe,viewport:R,reset:Le}}function Qu(e,t,n,r,i,a,o){let g=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new V,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function E(e,t){return T?new OffscreenCanvas(e,t):$e(`canvas`)}function D(e,t,n){let r=1,i=Le(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=E(n,a));let o=t?E(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),B(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&B(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function O(e){return e.generateMipmaps}function k(t){e.generateMipmap(t)}function A(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function j(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];B(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||B(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?Ke:Gt.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function M(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,B(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function P(e,t){return O(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function ee(e){let t=new WeakRef(e);r.get(e).__ref=t,C.add(t),w.register(e,t,t)}function F(e){let t=r.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function te(e){re(e.target)}function ne(e){ie(e.target)}function re(e){e.removeEventListener(`dispose`,te),F(e),oe(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function ie(e){e.removeEventListener(`dispose`,ne),F(e),I(e)}function ae(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ie(t):re(t))}C.clear(),b.clear()}function oe(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=S.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&se(e),Object.keys(i).length===0&&S.delete(n)}r.remove(e)}function se(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=S.get(i);delete a[n.__cacheKey],o.memory.textures--}function I(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&re(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let ce=0;function le(){ce=0}function ue(){return ce}function de(e){ce=e}function fe(){let e=ce;return e>=i.maxTextures&&B(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),ce+=1,e}function pe(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function me(t,i){let a=r.get(t);if(t.isVideoTexture&&Ie(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)B(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)B(`WebGLRenderer: Texture marked for update but image is incomplete`);else{Te(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function he(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?Te(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))}function ge(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?Te(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)}function _e(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?Ee(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let ve={[s]:e.REPEAT,[c]:e.CLAMP_TO_EDGE,[l]:e.MIRRORED_REPEAT},ye={[u]:e.NEAREST,[d]:e.NEAREST_MIPMAP_NEAREST,[f]:e.NEAREST_MIPMAP_LINEAR,[p]:e.LINEAR,[m]:e.LINEAR_MIPMAP_NEAREST,[h]:e.LINEAR_MIPMAP_LINEAR},be={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function xe(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&B(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,ve[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ve[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ve[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ye[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ye[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,be[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function Se(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,te),ee(n));let i=n.source,a=S.get(i);a===void 0&&(a={},S.set(i,a));let s=pe(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&se(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function Ce(e,t,n){return Math.floor(Math.floor(e/n)/t)}function we(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=Ce(n.start,r.width,4),c=Ce(t.start,r.width,4);n.start<=i+1&&a===c&&Ce(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function Te(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=Se(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let d=r.get(u);if(u.version!==d.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=Gt.getPrimaries(Gt.workingColorSpace),r=o.colorSpace===``?null:Gt.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=D(o.image,!1,i.maxTextureSize);t=z(o,t);let r=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=j(o.internalFormat,r,f,o.normalized,o.colorSpace,o.isVideoTexture);xe(c,o);let m,h=o.mipmaps,g=o.isVideoTexture!==!0,_=d.__version===void 0||l===!0,v=u.dataReady,y=P(o,t);if(o.isDepthTexture)p=M(o.format===N,o.type),_&&(g?n.texStorage2D(e.TEXTURE_2D,1,p,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,p,t.width,t.height,0,r,f,null));else if(o.isDataTexture){if(h.length>0){g&&_&&n.texStorage2D(e.TEXTURE_2D,y,p,h[0].width,h[0].height);for(let t=0,i=h.length;t<i;t++)m=h[t],g?v&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,f,m.data):n.texImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,r,f,m.data);o.generateMipmaps=!1}else g?(_&&n.texStorage2D(e.TEXTURE_2D,y,p,t.width,t.height),v&&we(o,t,r,f)):n.texImage2D(e.TEXTURE_2D,0,p,t.width,t.height,0,r,f,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){g&&_&&n.texStorage3D(e.TEXTURE_2D_ARRAY,y,p,h[0].width,h[0].height,t.depth);for(let i=0,a=h.length;i<a;i++)if(m=h[i],o.format!==1023){if(r!==null){if(g){if(v){if(o.layerUpdates.size>0){let t=$s(m.width,m.height,o.format,o.type);for(let a of o.layerUpdates){let o=m.data.subarray(a*t/m.data.BYTES_PER_ELEMENT,(a+1)*t/m.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,m.width,m.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,m.width,m.height,t.depth,r,m.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,p,m.width,m.height,t.depth,0,m.data,0,0)}else B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else g?v&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,m.width,m.height,t.depth,r,f,m.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,p,m.width,m.height,t.depth,0,r,f,m.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{g&&_&&n.texStorage2D(e.TEXTURE_2D,y,p,h[0].width,h[0].height);for(let t=0,i=h.length;t<i;t++)m=h[t],o.format===1023?g?v&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,f,m.data):n.texImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,r,f,m.data):r===null?B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?v&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,m.data):n.compressedTexImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,m.data)}}else if(o.isDataArrayTexture){if(g){if(_&&n.texStorage3D(e.TEXTURE_2D_ARRAY,y,p,t.width,t.height,t.depth),v){if(o.layerUpdates.size>0){let i=$s(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,f,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,f,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,p,t.width,t.height,t.depth,0,r,f,t.data)}else if(o.isData3DTexture)g?(_&&n.texStorage3D(e.TEXTURE_3D,y,p,t.width,t.height,t.depth),v&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,f,t.data)):n.texImage3D(e.TEXTURE_3D,0,p,t.width,t.height,t.depth,0,r,f,t.data);else if(o.isFramebufferTexture){if(_){if(g)n.texStorage2D(e.TEXTURE_2D,y,p,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<y;t++)n.texImage2D(e.TEXTURE_2D,t,p,i,a,0,r,f,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),b.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&_){let t=Le(h[0]);n.texStorage2D(e.TEXTURE_2D,y,p,t.width,t.height)}for(let t=0,i=h.length;t<i;t++)m=h[t],g?v&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,f,m):n.texImage2D(e.TEXTURE_2D,t,p,r,f,m);o.generateMipmaps=!1}else if(g){if(_){let r=Le(t);n.texStorage2D(e.TEXTURE_2D,y,p,r.width,r.height)}v&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,f,t)}else n.texImage2D(e.TEXTURE_2D,0,p,r,f,t);O(o)&&o.mipmapsAutoUpdate===!0&&k(c),d.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function Ee(t,o,s){if(o.image.length!==6)return;let c=Se(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=Gt.getPrimaries(Gt.workingColorSpace),r=o.colorSpace===``?null:Gt.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=D(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=z(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),v=j(o.internalFormat,g,_,o.normalized,o.colorSpace),y=o.isVideoTexture!==!0,b=u.__version===void 0||c===!0,x=l.dataReady,S=P(o,h);xe(e.TEXTURE_CUBE_MAP,o);let C;if(o.isDepthTexture){if(v=M(o.format===N,o.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=m[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];o.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=o.mipmaps,y&&b){C.length>0&&S++;let t=Le(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}O(o)&&o.mipmapsAutoUpdate===!0&&k(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function De(t,i,o,s,c,l){let u=a.convert(o.format,o.colorSpace),d=a.convert(o.type),f=j(o.internalFormat,u,d,o.normalized,o.colorSpace),p=r.get(i),m=r.get(o);if(m.__renderTarget=i,!p.__hasExternalTextures){let t=Math.max(1,i.width>>l),r=Math.max(1,i.height>>l);c===e.TEXTURE_3D||c===e.TEXTURE_2D_ARRAY?n.texImage3D(c,l,f,t,r,i.depth,0,u,d,null):n.texImage2D(c,l,f,t,r,0,u,d,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),R(i)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,s,c,m.__webglTexture,0,Fe(i)):(c===e.TEXTURE_2D||c>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&c<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,s,c,m.__webglTexture,l),n.bindFramebuffer(e.FRAMEBUFFER,null)}function Oe(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=M(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;R(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Fe(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Fe(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],s=a.convert(o.format,o.colorSpace),c=a.convert(o.type),l=j(o.internalFormat,s,c,o.normalized,o.colorSpace);R(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Fe(n),l,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Fe(n),l,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,l,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ke(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let c=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&c.width===i.width&&c.height===i.height||(c.width=i.width,c.height=i.height,i.depthTexture.needsUpdate=!0),o?_e(i.depthTexture,0):me(i.depthTexture,0);let l=s.__webglTexture,u=Fe(i),d=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,f=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)R(i)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else if(i.depthTexture.format===1027)R(i)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Ae(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ke(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ke(i.__webglFramebuffer[0],t,0):ke(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),Oe(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),Oe(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}function je(t,n,i){let a=r.get(t);n!==void 0&&De(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&Ae(t)}function Me(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,ne),ee(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&R(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=j(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=Fe(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),Oe(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),xe(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)De(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else De(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);O(i)?k(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),xe(c,a),De(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),O(a)&&k(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),xe(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)De(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else De(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);O(i)?k(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&Ae(t)}function L(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(O(a)&&a.mipmapsAutoUpdate===!0){let t=A(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),k(t),n.unbindTexture()}}}let Ne=[];function Pe(t){if(t.samples>0){if(R(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),_===!0&&(Ne.length=0,Ne.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&Ne.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Ne))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&_){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}}function Fe(e){return Math.min(i.maxSamples,e.samples)}function R(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Ie(e){let t=o.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}function z(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Gt.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&B(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):it(`WebGLTextures: Unsupported texture color space:`,n)),t}function Le(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=fe,this.resetTextureUnits=le,this.getTextureUnits=ue,this.setTextureUnits=de,this.setTexture2D=me,this.setTexture2DArray=he,this.setTexture3D=ge,this.setTextureCube=_e,this.rebindTextures=je,this.setupRenderTarget=Me,this.updateRenderTargetMipmap=L,this.updateMultisampleRenderTarget=Pe,this.setupDepthRenderbuffer=Ae,this.setupFrameBufferTexture=De,this.useMultisampledRTT=R,this.dispose=ae}function $u(e,t){function n(n,r=``){let i,a=Gt.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var ed=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,td=`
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

}`,nd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ma(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new po({vertexShader:ed,fragmentShader:td,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new G(new eo(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},rd=class extends ct{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new nd,_={},v=t.getContextAttributes(),y=null,b=null,S=[],C=[],w=new V,T=null,D=null,O=new gs;O.viewport=new nn;let k=new gs;k.viewport=new nn;let A=[O,k],P=new js,ee=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=S[e];return t===void 0&&(t=new Ln,S[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=S[e];return t===void 0&&(t=new Ln,S[e]=t),t.getGripSpace()},this.getHand=function(e){let t=S[e];return t===void 0&&(t=new Ln,S[e]=t),t.getHandSpace()};function te(e){let t=C.indexOf(e.inputSource);if(t===-1)return;let n=S[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ne(){r.removeEventListener(`select`,te),r.removeEventListener(`selectstart`,te),r.removeEventListener(`selectend`,te),r.removeEventListener(`squeeze`,te),r.removeEventListener(`squeezestart`,te),r.removeEventListener(`squeezeend`,te),r.removeEventListener(`end`,ne),r.removeEventListener(`inputsourceschange`,re);for(let e=0;e<S.length;e++){let t=C[e];t!==null&&(C[e]=null,S[e].disconnect(t))}ee=null,F=null,h.reset();for(let e in _)delete _[e];if(e.setRenderTarget(y),f=null,d=null,u=null,r=null,b=null,I.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(w.width,w.height,!1),D!==null){let e=D.camera;e.fov=D.fov,e.zoom=D.zoom,e.updateProjectionMatrix(),D=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&B(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&B(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(y=e.getRenderTarget(),r.addEventListener(`select`,te),r.addEventListener(`selectstart`,te),r.addEventListener(`selectend`,te),r.addEventListener(`squeeze`,te),r.addEventListener(`squeezestart`,te),r.addEventListener(`squeezeend`,te),r.addEventListener(`end`,ne),r.addEventListener(`inputsourceschange`,re),v.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(w),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;v.depth&&(o=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=v.stencil?N:M,a=v.stencil?E:x);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new an(d.textureWidth,d.textureHeight,{format:j,type:g,depthTexture:new fa(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new an(f.framebufferWidth,f.framebufferHeight,{format:j,type:g,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),I.setContext(r),I.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function re(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=C.indexOf(n);r>=0&&(C[r]=null,S[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=C.indexOf(n);if(r===-1){for(let e=0;e<S.length;e++)if(e>=C.length){C.push(n),r=e;break}else if(C[e]===null){C[e]=n,r=e;break}if(r===-1)break}let i=S[r];i&&i.connect(n)}}function ie(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),P.near=k.near=O.near=t,P.far=k.far=O.far=n,(ee!==P.near||F!==P.far)&&(r.updateRenderState({depthNear:P.near,depthFar:P.far}),ee=P.near,F=P.far),P.layers.mask=e.layers.mask|6,O.layers.mask=P.layers.mask&-5,k.layers.mask=P.layers.mask&-3;let i=e.parent,a=P.cameras;ie(P,i);for(let e=0;e<a.length;e++)ie(a[e],i);P.projectionMatrix.copy(O.projectionMatrix),P.projectionMatrixInverse.copy(O.projectionMatrixInverse),D===null&&e.isPerspectiveCamera&&(D={camera:e,fov:e.fov,zoom:e.zoom}),ae(e,P,i)};function ae(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=ft*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(P)},this.getCameraTexture=function(e){return _[e]};let oe=null;function se(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let i=!1;t.length!==P.cameras.length&&(P.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(b,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(b))}let o=A[n];o===void 0&&(o=new gs,o.layers.enable(n),o.viewport=new nn,A[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(P.matrix.copy(o.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),i===!0&&P.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=_[n];e||(e=new ma,_[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<S.length;e++){let t=C[e],n=S[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}oe&&oe(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}let I=new tc;I.setAnimationLoop(se),this.setAnimationLoop=function(e){oe=e},this.dispose=function(){}}},id=new cn,ad=new Bt;ad.set(-1,0,0,0,1,0,0,0,1);function od(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,co(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(id.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(ad),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function sd(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=o[e],r=h(t,s),i=n%16,a=i%r.boundary,l=i+a;n+=a,l!==0&&16-l<r.storage&&(n+=16-l),e===0&&(c=n),n+=r.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?B(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):B(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var cd=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ld=null;function ud(){return ld===null&&(ld=new wi(cd,16,16,F,C),ld.name=`DFG_LUT`,ld.minFilter=p,ld.magFilter=p,ld.wrapS=c,ld.wrapT=c,ld.generateMipmaps=!1,ld.needsUpdate=!0),ld}var dd=class{constructor(e={}){let{canvas:t=et(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=g}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,_=new Set([ne,te,ee]),v=new Set([g,x,y,E,w,T]),b=new Uint32Array(4),S=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[]},O=null,k=null,A=[],j=[],M=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,P=!1,F=null,re=null,ie=null,ae=null;this._outputColorSpace=We;let oe=0,se=0,I=null,ce=-1,le=null,ue=new nn,de=new nn,fe=null,pe=new W(0),me=0,he=t.width,ge=t.height,_e=1,ve=null,ye=null,be=new nn(0,0,he,ge),xe=new nn(0,0,he,ge),Se=!1,Ce=new Bi,we=new Hi,Te=!1,Ee=!1,De=new cn,Oe=new H,ke=new nn,Ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},je=!1;function Me(){return I===null?_e:1}let L=n;function Ne(e,n){return t.getContext(e,n)}let Pe,Fe,R,Ie,z,Le,Re,ze,Be,Ve,He,Ue,Ge,Ke,qe,Je,Ye,Ze,Qe,$e,tt,rt,at;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,lt,!1),t.addEventListener(`webglcontextrestored`,ut,!1),t.addEventListener(`webglcontextcreationerror`,dt,!1),L===null){let t=`webgl2`;if(L=Ne(t,e),L===null)throw Ne(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}st()}catch(e){throw t.removeEventListener(`webglcontextlost`,lt,!1),t.removeEventListener(`webglcontextrestored`,ut,!1),t.removeEventListener(`webglcontextcreationerror`,dt,!1),it(`WebGLRenderer: `+e.message),e}function st(){Pe=new jc(L),Pe.init(),tt=new $u(L,Pe),Fe=new dc(L,Pe,e,tt),R=new Zu(L,Pe),Fe.reversedDepthBuffer&&d&&R.buffers.depth.setReversed(!0),re=L.createFramebuffer(),ie=L.createFramebuffer(),ae=L.createFramebuffer(),Ie=new Pc(L),z=new ju,Le=new Qu(L,Pe,R,z,Fe,tt,Ie),Re=new Ac(N),ze=new nc(L),rt=new lc(L,ze),Be=new Mc(L,ze,Ie,rt),Ve=new Ic(L,Be,ze,rt,Ie),Ze=new Fc(L,Fe,Le),qe=new fc(z),He=new Au(N,Re,Pe,Fe,rt,qe),Ue=new od(N,z),Ge=new Fu,Ke=new Hu(Pe),Ye=new cc(N,Re,R,Ve,p,s),Je=new Xu(N,Ve,Fe),at=new sd(L,Ie,Fe,R),Qe=new uc(L,Pe,Ie),$e=new Nc(L,Pe,Ie),Ie.programs=He.programs,N.capabilities=Fe,N.extensions=Pe,N.properties=z,N.renderLists=Ge,N.shadowMap=Je,N.state=R,N.info=Ie}m!==1009&&(M=new Rc(m,t.width,t.height,o,r,i));let ct=new rd(N,L);this.xr=ct,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let e=Pe.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Pe.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(e){e!==void 0&&(_e=e,this.setSize(he,ge,!1))},this.getSize=function(e){return e.set(he,ge)},this.setSize=function(e,n,r=!0){ct.isPresenting?B(`WebGLRenderer: Can't change size while VR device is presenting.`):(he=e,ge=n,t.width=Math.floor(e*_e),t.height=Math.floor(n*_e),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),M!==null&&M.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(he*_e,ge*_e).floor()},this.setDrawingBufferSize=function(e,n,r){he=e,ge=n,_e=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)it(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){B(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}M.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ue)},this.getViewport=function(e){return e.copy(be)},this.setViewport=function(e,t,n,r){e.isVector4?be.set(e.x,e.y,e.z,e.w):be.set(e,t,n,r),R.viewport(ue.copy(be).multiplyScalar(Me()).round())},this.getScissor=function(e){return e.copy(xe)},this.setScissor=function(e,t,n,r){e.isVector4?xe.set(e.x,e.y,e.z,e.w):xe.set(e,t,n,r),R.scissor(de.copy(xe).multiplyScalar(Me()).round())},this.getScissorTest=function(){return Se},this.setScissorTest=function(e){R.setScissorTest(Se=e)},this.setOpaqueSort=function(e){ve=e},this.setTransparentSort=function(e){ye=e},this.getClearColor=function(e){return e.copy(Ye.getClearColor())},this.setClearColor=function(){Ye.setClearColor(...arguments)},this.getClearAlpha=function(){return Ye.getClearAlpha()},this.setClearAlpha=function(){Ye.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(I!==null){let t=I.texture.format;e=_.has(t)}if(e){let e=I.texture.type,t=v.has(e),n=Ye.getClearColor(),r=Ye.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(b[0]=i,b[1]=a,b[2]=o,b[3]=r,L.clearBufferuiv(L.COLOR,0,b)):(S[0]=i,S[1]=a,S[2]=o,S[3]=r,L.clearBufferiv(L.COLOR,0,S))}else r|=L.COLOR_BUFFER_BIT}t&&(r|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),r!==0&&L.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),F=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,lt,!1),t.removeEventListener(`webglcontextrestored`,ut,!1),t.removeEventListener(`webglcontextcreationerror`,dt,!1),Ye.dispose(),Ge.dispose(),Ke.dispose(),Le.dispose(),z.dispose(),Re.dispose(),Ve.dispose(),Be.dispose(),rt.dispose(),at.dispose(),He.dispose(),ct.dispose(),ct.removeEventListener(`sessionstart`,vt),ct.removeEventListener(`sessionend`,yt),bt.stop()};function lt(e){e.preventDefault(),nt(`WebGLRenderer: Context Lost.`),P=!0}function ut(){nt(`WebGLRenderer: Context Restored.`),P=!1;let e=Ie.autoReset,t=Je.enabled,n=Je.autoUpdate,r=Je.needsUpdate,i=Je.type;st(),Ie.autoReset=e,Je.enabled=t,Je.autoUpdate=n,Je.needsUpdate=r,Je.type=i}function dt(e){it(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function ft(e){let t=e.target;t.removeEventListener(`dispose`,ft),pt(t)}function pt(e){mt(e),z.remove(e)}function mt(e){let t=z.get(e).programs;t!==void 0&&(t.forEach(function(e){He.releaseProgram(e)}),e.isShaderMaterial&&He.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Ae);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=jt(e,t,n,r,i);R.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Be.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;rt.setup(i,r,s,n,c);let h,g=Qe;if(c!==null&&(h=ze.get(c),g=$e,g.setIndex(h)),i.isMesh)r.wireframe===!0?(R.setLineWidth(r.wireframeLinewidth*Me()),g.setMode(L.LINES)):g.setMode(L.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),R.setLineWidth(e*Me()),i.isLineSegments?g.setMode(L.LINES):i.isLineLoop?g.setMode(L.LINE_LOOP):g.setMode(L.LINE_STRIP)}else i.isPoints?g.setMode(L.POINTS):i.isSprite&&g.setMode(L.TRIANGLES);if(i.isBatchedMesh){if(Pe.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?ze.get(c).bytesPerElement:1,o=z.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(L,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function ht(e,t,n,r){F!==null&&e.isNodeMaterial&&F.setObject(r,e),Te===!0&&qe.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Dt(e,t,r),e.side=0,e.needsUpdate=!0,Dt(e,t,r),e.side=2):Dt(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),F!==null&&F.renderStart(e,t,n),k=Ke.get(n),k.init(t),j.push(k),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),k.setupLights(),F!==null&&F.updateLights(k.state.lightsArray),Ee=this.localClippingEnabled,Te=qe.init(this.clippingPlanes,Ee),Te===!0&&qe.setGlobalState(this.clippingPlanes,t),F!==null&&Je.render(k.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];ht(o,n,t,e),r.add(o)}else ht(i,n,t,e),r.add(i)}}),k=j.pop(),F!==null&&F.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=z.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Pe.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let gt=null;function _t(e){gt&&gt(e)}function vt(){bt.stop()}function yt(){bt.start()}let bt=new tc;bt.setAnimationLoop(_t),typeof self<`u`&&bt.setContext(self),this.setAnimationLoop=function(e){gt=e,ct.setAnimationLoop(e),e===null?bt.stop():bt.start()},ct.addEventListener(`sessionstart`,vt),ct.addEventListener(`sessionend`,yt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){it(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(P===!0)return;F!==null&&F.renderStart(e,t);let n=ct.enabled===!0&&ct.isPresenting===!0,r=M!==null&&(I===null||n)&&M.begin(N,I);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(M===null||M.isCompositing()===!1)&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(t),t=ct.getCamera()),e.isScene===!0&&e.onBeforeRender(N,e,t,I),k=Ke.get(e,j.length),k.init(t),k.state.textureUnits=Le.getTextureUnits(),j.push(k),De.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?we.setFromArrayCamera(t):Ce.setFromProjectionMatrix(De,Xe,t.reversedDepth),Ee=this.localClippingEnabled,Te=qe.init(this.clippingPlanes,Ee),O=Ge.get(e,A.length),O.init(),A.push(O),this.info.render.frame++,ct.enabled===!0&&ct.isPresenting===!0){let e=N.xr.getDepthSensingMesh();e!==null&&xt(e,t,-1/0,N.sortObjects)}xt(e,t,0,N.sortObjects),O.finish(),F!==null&&F.updateLights(k.state.lightsArray),N.sortObjects===!0&&O.sort(ve,ye),je=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,je&&Ye.addToRenderList(O,e),this.info.autoReset===!0&&this.info.reset(),Te===!0&&qe.beginShadows();let i=k.state.shadowsArray;if(Je.render(i,e,t),Te===!0&&qe.endShadows(),(r&&M.hasRenderPass())===!1){let n=O.opaque,r=O.transmissive;if(k.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++){let a=i[t];Ct(n,r,e,a)}je&&Ye.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];St(O,e,n,n.viewport)}}else r.length>0&&Ct(n,r,e,t),je&&Ye.render(e),St(O,e,t)}I!==null&&se===0&&(Le.updateMultisampleRenderTarget(I),Le.updateRenderTargetMipmap(I)),r&&M.end(N),e.isScene===!0&&e.onAfterRender(N,e,t),rt.resetDefaultState(),ce=-1,le=null,j.pop(),j.length>0?(k=j[j.length-1],Le.setTextureUnits(k.state.textureUnits),Te===!0&&qe.setGlobalState(N.clippingPlanes,k.state.camera)):k=null,A.pop(),O=A.length>0?A[A.length-1]:null,F!==null&&F.renderEnd()};function xt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)k.pushLight(e),e.castShadow&&k.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?we:Ce;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&ke.setFromMatrixPosition(e.matrixWorld).applyMatrix4(De);let i=Ve.update(e),a=e.material;a.visible&&O.push(e,i,a,n,ke.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?we:Ce;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Ve.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ke.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ke.copy(e.boundingSphere.center)),ke.applyMatrix4(e.matrixWorld).applyMatrix4(De)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&O.push(e,i,c,n,ke.z,s,t)}}else a.visible&&O.push(e,i,a,n,ke.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)xt(i[e],t,n,r)}function St(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;k.setupLightsView(n),Te===!0&&qe.setGlobalState(N.clippingPlanes,n),r&&R.viewport(ue.copy(r)),i.length>0&&wt(i,t,n),a.length>0&&wt(a,t,n),o.length>0&&wt(o,t,n),R.buffers.depth.setTest(!0),R.buffers.depth.setMask(!0),R.buffers.color.setMask(!0),R.setPolygonOffset(!1)}function Ct(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(k.state.transmissionRenderTarget[r.id]===void 0){let e=Pe.has(`EXT_color_buffer_half_float`)||Pe.has(`EXT_color_buffer_float`);k.state.transmissionRenderTarget[r.id]=new an(1,1,{generateMipmaps:!0,type:e?C:g,minFilter:h,samples:Math.max(4,Fe.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Gt.workingColorSpace})}let a=k.state.transmissionRenderTarget[r.id],o=r.viewport||ue;a.setSize(o.z*N.transmissionResolutionScale,o.w*N.transmissionResolutionScale);let s=N.getRenderTarget(),c=N.getActiveCubeFace(),l=N.getActiveMipmapLevel();N.setRenderTarget(a),N.getClearColor(pe),me=N.getClearAlpha(),me<1&&N.setClearColor(16777215,.5),N.clear(),je&&Ye.render(n);let u=N.toneMapping;N.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),k.setupLightsView(r),Te===!0&&qe.setGlobalState(N.clippingPlanes,r),wt(e,n,r),Le.updateMultisampleRenderTarget(a),Le.updateRenderTargetMipmap(a),Pe.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Tt(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(Le.updateMultisampleRenderTarget(a),Le.updateRenderTargetMipmap(a))}N.setRenderTarget(s,c,l),N.setClearColor(pe,me),d!==void 0&&(r.viewport=d),N.toneMapping=u}function wt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Tt(o,t,n,s,l,c)}}function Tt(e,t,n,r,i,a){F!==null&&i.isNodeMaterial&&F.setObject(e,i),e.onBeforeRender(N,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(N,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=2):N.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(N,t,n,r,i,a)}function Et(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Dt(e,t,n){t.isScene!==!0&&(t=Ae);let r=z.get(e),i=k.state.lights,a=k.state.shadowsArray,o=i.state.version,s=He.getParameters(e,i.state,a,t,n,k.state.lightProbeGridArray),c=He.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Re.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,ft),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return At(e,s),d}else s.uniforms=He.getUniforms(e),F!==null&&e.isNodeMaterial&&F.build(e,n,s),e.onBeforeCompile(s,N),d=He.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=qe.uniform),At(e,s),r.needsLights=Nt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Et(k.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Ot(e,t,n,r,i){let a=z.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Dt(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function kt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=ql.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function At(e,t){let n=z.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function jt(e,t,n,r,i){t.isScene!==!0&&(t=Ae),Le.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=I===null?N.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Gt.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Re.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(h=N.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=z.get(r),y=k.state.lights;if(Te===!0&&(Ee===!0||e!==le)){let t=e===le&&r.id===ce;qe.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==qe.numPlanes||v.numIntersection!==qe.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===Et(k.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?Ot(r,t,i,s,h):Dt(r,t,i),F&&r.isNodeMaterial&&F.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),O=v.uniforms;if(R.useProgram(S.program)&&(C=!0,w=!0,T=!0),r.id!==ce&&(ce=r.id,w=!0),C||le!==e){R.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(L,`projectionMatrix`,e.projectionMatrix),E.setValue(L,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(L,Oe.setFromMatrixPosition(e.matrixWorld)),Fe.logarithmicDepthBuffer&&E.setValue(L,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(L,`isOrthographic`,e.isOrthographicCamera===!0),le!==e&&(le=e,w=!0,T=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(L,`sunShadowMap`,y.state.sunShadowMap,Le),y.state.directionalShadowMap.length>0&&E.setValue(L,`directionalShadowMap`,y.state.directionalShadowMap,Le),y.state.spotShadowMap.length>0&&E.setValue(L,`spotShadowMap`,y.state.spotShadowMap,Le),y.state.pointShadowMap.length>0&&E.setValue(L,`pointShadowMap`,y.state.pointShadowMap,Le)),i.isSkinnedMesh){E.setOptional(L,i,`bindMatrix`),E.setOptional(L,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(L,`boneTexture`,e.boneTexture,Le))}i.isBatchedMesh&&(E.setOptional(L,i,`batchingTexture`),E.setValue(L,`batchingTexture`,i._matricesTexture,Le),E.setOptional(L,i,`batchingIdTexture`),E.setValue(L,`batchingIdTexture`,i._indirectTexture,Le),E.setOptional(L,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(L,`batchingColorTexture`,i._colorsTexture,Le));let A=n.morphAttributes;if((A.position!==void 0||A.normal!==void 0||A.color!==void 0)&&Ze.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(L,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=ud()),w){if(E.setValue(L,`toneMappingExposure`,N.toneMappingExposure),v.needsLights&&Mt(O,T),a&&r.fog===!0&&Ue.refreshFogUniforms(O,a),Ue.refreshMaterialUniforms(O,r,_e,ge,k.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=D,t=0;for(let n of k.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution}ql.upload(L,kt(v),O,Le)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(ql.upload(L,kt(v),O,Le),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(L,`center`,i.center),E.setValue(L,`modelViewMatrix`,i.modelViewMatrix),E.setValue(L,`normalMatrix`,i.normalMatrix),E.setValue(L,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];at.update(n,S),at.bind(n,S)}}return S}function Mt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function Nt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return oe},this.getActiveMipmapLevel=function(){return se},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(e,t,n){let r=z.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),z.get(e.texture).__webglTexture=t,z.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=z.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){I=e,oe=t,se=n;let r=null,i=!1,a=!1;if(e){let o=z.get(e);if(o.__useDefaultFramebuffer!==void 0){R.bindFramebuffer(L.FRAMEBUFFER,o.__webglFramebuffer),ue.copy(e.viewport),de.copy(e.scissor),fe=e.scissorTest,R.viewport(ue),R.scissor(de),R.setScissorTest(fe),ce=-1;return}if(o.__webglFramebuffer===void 0)Le.setupRenderTarget(e);else if(o.__hasExternalTextures)Le.rebindTextures(e,z.get(e.texture).__webglTexture,z.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&z.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);Le.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=z.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&Le.useMultisampledRTT(e)===!1?z.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ue.copy(e.viewport),de.copy(e.scissor),fe=e.scissorTest}else ue.copy(be).multiplyScalar(_e).floor(),de.copy(xe).multiplyScalar(_e).floor(),fe=Se;if(n!==0&&(r=re),R.bindFramebuffer(L.FRAMEBUFFER,r)&&R.drawBuffers(e,r),R.viewport(ue),R.scissor(de),R.setScissorTest(fe),i){let r=z.get(e.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=z.get(e.textures[t]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=z.get(e.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,t.__webglTexture,n)}ce=-1};function Pt(e){let t=z.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Fe.textureFormatReadable(e.format),t.__typeReadable=Fe.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){it(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=z.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){R.bindFramebuffer(L.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+s);let u=Pt(o);if(u.__formatReadable===!1){it(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){it(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&L.readPixels(t,n,r,i,tt.convert(c),tt.convert(l),a)}finally{let e=I===null?null:z.get(I).__webglFramebuffer;R.bindFramebuffer(L.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=z.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){R.bindFramebuffer(L.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+s);let d=Pt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,f),L.bufferData(L.PIXEL_PACK_BUFFER,a.byteLength,L.STREAM_READ),L.readPixels(t,n,r,i,tt.convert(l),tt.convert(u),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null);let p=I===null?null:z.get(I).__webglFramebuffer;R.bindFramebuffer(L.FRAMEBUFFER,p);let m=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await ot(L,m,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,f),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,a),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(f),L.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;Le.setTexture2D(e,0),L.copyTexSubImage2D(L.TEXTURE_2D,n,0,0,o,s,i,a),R.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=tt.convert(t.format),_=tt.convert(t.type),v;t.isData3DTexture?(Le.setTexture3D(t,0),v=L.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(Le.setTexture2DArray(t,0),v=L.TEXTURE_2D_ARRAY):(Le.setTexture2D(t,0),v=L.TEXTURE_2D),R.activeTexture(L.TEXTURE0),R.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,t.flipY),R.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),R.pixelStorei(L.UNPACK_ALIGNMENT,t.unpackAlignment);let y=R.getParameter(L.UNPACK_ROW_LENGTH),b=R.getParameter(L.UNPACK_IMAGE_HEIGHT),x=R.getParameter(L.UNPACK_SKIP_PIXELS),S=R.getParameter(L.UNPACK_SKIP_ROWS),C=R.getParameter(L.UNPACK_SKIP_IMAGES);R.pixelStorei(L.UNPACK_ROW_LENGTH,h.width),R.pixelStorei(L.UNPACK_IMAGE_HEIGHT,h.height),R.pixelStorei(L.UNPACK_SKIP_PIXELS,l),R.pixelStorei(L.UNPACK_SKIP_ROWS,u),R.pixelStorei(L.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=z.get(e),r=z.get(t),h=z.get(n.__renderTarget),g=z.get(r.__renderTarget);R.bindFramebuffer(L.READ_FRAMEBUFFER,h.__webglFramebuffer),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,z.get(e).__webglTexture,i,d+n),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,z.get(t).__webglTexture,a,m+n)),L.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,L.DEPTH_BUFFER_BIT,L.NEAREST);R.bindFramebuffer(L.READ_FRAMEBUFFER,null),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||z.has(e)){let n=z.get(e),r=z.get(t);R.bindFramebuffer(L.READ_FRAMEBUFFER,ie),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,ae);for(let e=0;e<c;e++)w?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,n.__webglTexture,i),T?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,r.__webglTexture,a),i===0?T?L.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):L.copyTexSubImage2D(v,a,f,p,l,u,o,s):L.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,L.COLOR_BUFFER_BIT,L.NEAREST);R.bindFramebuffer(L.READ_FRAMEBUFFER,null),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?L.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?L.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):L.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):L.texSubImage2D(L.TEXTURE_2D,a,f,p,o,s,g,_,h);R.pixelStorei(L.UNPACK_ROW_LENGTH,y),R.pixelStorei(L.UNPACK_IMAGE_HEIGHT,b),R.pixelStorei(L.UNPACK_SKIP_PIXELS,x),R.pixelStorei(L.UNPACK_SKIP_ROWS,S),R.pixelStorei(L.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&L.generateMipmap(v),R.unbindTexture()},this.initRenderTarget=function(e){z.get(e).__webglFramebuffer===void 0&&Le.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?Le.setTextureCube(e,0):e.isData3DTexture?Le.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?Le.setTexture2DArray(e,0):Le.setTexture2D(e,0),R.unbindTexture()},this.resetState=function(){oe=0,se=0,I=null,R.reset(),rt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Xe}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Gt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Gt._getUnpackColorSpace()}},fd={type:`change`},pd={type:`start`},md={type:`end`},hd=new Qr,gd=new Gr,_d=Math.cos(70*It.DEG2RAD),vd=new H,yd=2*Math.PI,bd={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},xd=1e-6,Sd=class extends Qs{constructor(e,t=null){super(e,t),this.state=bd.NONE,this.target=new H,this.cursor=new H,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:`ArrowLeft`,UP:`ArrowUp`,RIGHT:`ArrowRight`,BOTTOM:`ArrowDown`},this.mouseButtons={LEFT:i.ROTATE,MIDDLE:i.DOLLY,RIGHT:i.PAN},this.touches={ONE:a.ROTATE,TWO:a.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle=`auto`,this._domElementKeyEvents=null,this._lastPosition=new H,this._lastQuaternion=new Lt,this._lastTargetPosition=new H,this._quat=new Lt().setFromUnitVectors(e.up,new H(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Zs,this._sphericalDelta=new Zs,this._scale=1,this._panOffset=new H,this._rotateStart=new V,this._rotateEnd=new V,this._rotateDelta=new V,this._panStart=new V,this._panEnd=new V,this._panDelta=new V,this._dollyStart=new V,this._dollyEnd=new V,this._dollyDelta=new V,this._dollyDirection=new H,this._mouse=new V,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=wd.bind(this),this._onPointerDown=Cd.bind(this),this._onPointerUp=Td.bind(this),this._onContextMenu=Md.bind(this),this._onMouseWheel=Od.bind(this),this._onKeyDown=kd.bind(this),this._onTouchStart=Ad.bind(this),this._onTouchMove=jd.bind(this),this._onMouseDown=Ed.bind(this),this._onMouseMove=Dd.bind(this),this._interceptControlDown=Nd.bind(this),this._interceptControlUp=Pd.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e===`grab`?this.domElement.style.cursor=`grab`:this.domElement.style.cursor=`auto`}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener(`pointerdown`,this._onPointerDown),this.domElement.addEventListener(`pointercancel`,this._onPointerUp),this.domElement.addEventListener(`contextmenu`,this._onContextMenu),this.domElement.addEventListener(`wheel`,this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener(`keydown`,this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction=`none`}disconnect(){this.state=bd.NONE,this.domElement.removeEventListener(`pointerdown`,this._onPointerDown),this.domElement.ownerDocument.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.removeEventListener(`pointerup`,this._onPointerUp),this.domElement.removeEventListener(`pointercancel`,this._onPointerUp),this.domElement.removeEventListener(`wheel`,this._onMouseWheel),this.domElement.removeEventListener(`contextmenu`,this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener(`keydown`,this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener(`keyup`,this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction=``,this.domElement.style.cursor=`auto`}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(fd),this.update(),this.state=bd.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;vd.copy(t).sub(this.target),vd.applyQuaternion(this._quat),this._spherical.setFromVector3(vd),this.autoRotate&&this.state===bd.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=yd:n>Math.PI&&(n-=yd),r<-Math.PI?r+=yd:r>Math.PI&&(r-=yd),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let i=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let e=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),i=e!=this._spherical.radius}if(vd.setFromSpherical(this._spherical),vd.applyQuaternion(this._quatInverse),t.copy(this.target).add(vd),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let e=null;if(this.object.isPerspectiveCamera){let t=vd.length();e=this._clampDistance(t*this._scale);let n=t-e;this.object.position.addScaledVector(this._dollyDirection,n),this.object.updateMatrixWorld(),i=!!n}else if(this.object.isOrthographicCamera){let t=new H(this._mouse.x,this._mouse.y,0);t.unproject(this.object);let n=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),i=n!==this.object.zoom;let r=new H(this._mouse.x,this._mouse.y,0);r.unproject(this.object),this.object.position.sub(r).add(t),this.object.updateMatrixWorld(),e=vd.length()}else console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled.`),this.zoomToCursor=!1;e!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(e).add(this.object.position):(hd.origin.copy(this.object.position),hd.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(hd.direction))<_d?this.object.lookAt(this.target):(gd.setFromNormalAndCoplanarPoint(this.object.up,this.target),hd.intersectPlane(gd,this.target))))}else if(this.object.isOrthographicCamera){let e=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),e!==this.object.zoom&&(this.object.updateProjectionMatrix(),i=!0)}return this._scale=1,this._performCursorZoom=!1,i||this._lastPosition.distanceToSquared(this.object.position)>xd||8*(1-this._lastQuaternion.dot(this.object.quaternion))>xd||this._lastTargetPosition.distanceToSquared(this.target)>xd?(this.dispatchEvent(fd),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e===null?yd/60/60*this.autoRotateSpeed:yd/60*this.autoRotateSpeed*e}_getZoomScale(e){let t=Math.abs(e*.01);return .95**(this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){vd.setFromMatrixColumn(t,0),vd.multiplyScalar(-e),this._panOffset.add(vd)}_panUp(e,t){this.screenSpacePanning===!0?vd.setFromMatrixColumn(t,1):(vd.setFromMatrixColumn(t,0),vd.crossVectors(this.object.up,vd)),vd.multiplyScalar(e),this._panOffset.add(vd)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;vd.copy(r).sub(this.target);let i=vd.length();i*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*i/n.clientHeight,this.object.matrix),this._panUp(2*t*i/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - pan disabled.`),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=e-n.left,i=t-n.top,a=n.width,o=n.height;this._mouse.x=r/a*2-1,this._mouse.y=-(i/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(yd*this._rotateDelta.x/t.clientHeight),this._rotateUp(yd*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(yd*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-yd*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(yd*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-yd*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(n,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyStart.set(0,i)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateEnd.set(n,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(yd*this._rotateDelta.x/t.clientHeight),this._rotateUp(yd*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,i),this._dollyDelta.set(0,(this._dollyEnd.y/this._dollyStart.y)**+this.zoomSpeed),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new V,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Cd(e){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(e.pointerId),this.domElement.ownerDocument.addEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.addEventListener(`pointerup`,this._onPointerUp)),this._isTrackingPointer(e)||(this._addPointer(e),e.pointerType===`touch`?this._onTouchStart(e):this._onMouseDown(e),this._cursorStyle===`grab`&&(this.domElement.style.cursor=`grabbing`)))}function wd(e){this.enabled!==!1&&(e.pointerType===`touch`?this._onTouchMove(e):this._onMouseMove(e))}function Td(e){switch(this._removePointer(e),this._pointers.length){case 0:this.domElement.releasePointerCapture(e.pointerId),this.domElement.ownerDocument.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.removeEventListener(`pointerup`,this._onPointerUp),this.dispatchEvent(md),this.state=bd.NONE,this._cursorStyle===`grab`&&(this.domElement.style.cursor=`grab`);break;case 1:let t=this._pointers[0],n=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:n.x,pageY:n.y})}}function Ed(e){let t;switch(e.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case i.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(e),this.state=bd.DOLLY;break;case i.ROTATE:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=bd.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=bd.ROTATE}break;case i.PAN:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=bd.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=bd.PAN}break;default:this.state=bd.NONE}this.state!==bd.NONE&&this.dispatchEvent(pd)}function Dd(e){switch(this.state){case bd.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(e);break;case bd.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(e);break;case bd.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(e)}}function Od(e){this.enabled!==!1&&this.enableZoom!==!1&&this.state===bd.NONE&&(e.preventDefault(),this.dispatchEvent(pd),this._handleMouseWheel(this._customWheelEvent(e)),this.dispatchEvent(md))}function kd(e){this.enabled!==!1&&this._handleKeyDown(e)}function Ad(e){switch(this._trackPointer(e),this._pointers.length){case 1:switch(this.touches.ONE){case a.ROTATE:if(this.enableRotate===!1){this.state=bd.NONE;break}this._handleTouchStartRotate(e),this.state=bd.TOUCH_ROTATE;break;case a.PAN:if(this.enablePan===!1){this.state=bd.NONE;break}this._handleTouchStartPan(e),this.state=bd.TOUCH_PAN;break;default:this.state=bd.NONE}break;case 2:switch(this.touches.TWO){case a.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(e),this.state=bd.TOUCH_DOLLY_PAN;break;case a.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(e),this.state=bd.TOUCH_DOLLY_ROTATE;break;default:this.state=bd.NONE}break;default:this.state=bd.NONE}this.state!==bd.NONE&&this.dispatchEvent(pd)}function jd(e){switch(this._trackPointer(e),this.state){case bd.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(e),this.update();break;case bd.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(e),this.update();break;case bd.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(e),this.update();break;case bd.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(e),this.update();break;default:this.state=bd.NONE}}function Md(e){this.enabled!==!1&&e.preventDefault()}function Nd(e){e.key===`Control`&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}function Pd(e){e.key===`Control`&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}var Fd=class extends Fn{constructor(e=document.createElement(`div`)){super(),this.isCSS2DObject=!0,this.element=e,this.element.style.position=`absolute`,this.element.style.userSelect=`none`,this.element.setAttribute(`draggable`,!1),this.center=new V(.5,.5),this.rotation2D=0,this.addEventListener(`removed`,function(){this.traverse(function(e){e.element&&e.element instanceof e.element.ownerDocument.defaultView.Element&&e.element.parentNode!==null&&e.element.remove()})})}copy(e,t){return super.copy(e,t),this.element=e.element.cloneNode(!0),this.center=e.center,this.rotation2D=e.rotation2D,this}},Id=new H,Ld=new cn,Rd=new cn,zd=new H,Bd=new H,Vd=class{constructor(e={}){let t=this,n,r,i,a,o={objects:new WeakMap},s=e.element===void 0?document.createElement(`div`):e.element;s.style.overflow=`hidden`,this.domElement=s,this.sortObjects=!0,this.getSize=function(){return{width:n,height:r}},this.render=function(e,t){e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),Ld.copy(t.matrixWorldInverse),Rd.multiplyMatrices(t.projectionMatrix,Ld),l(e,e,t),this.sortObjects&&f(e)},this.setSize=function(e,t){n=e,r=t,i=n/2,a=r/2,s.style.width=e+`px`,s.style.height=t+`px`};function c(e){e.isCSS2DObject&&(e.element.style.display=`none`);for(let t=0,n=e.children.length;t<n;t++)c(e.children[t])}function l(e,n,r){if(e.visible===!1)c(e);else{if(e.isCSS2DObject){Id.setFromMatrixPosition(e.matrixWorld),Id.applyMatrix4(Rd);let c=Id.z>=-1&&Id.z<=1&&e.layers.test(r.layers)===!0,l=e.element;if(l.style.display=c===!0?``:`none`,c===!0){e.onBeforeRender(t,n,r);let o=100*e.center.x,c=100*e.center.y;l.style.transformOrigin=`${o}% ${c}%`;let u=-e.rotation2D,d=Id.x*i+i,f=-Id.y*a+a;l.style.transform=`translate(${-o}%, ${-c}%) translate(${d}px, ${f}px) rotate(${u}rad)`,l.parentNode!==s&&s.appendChild(l),e.onAfterRender(t,n,r)}let d={distanceToCameraSquared:u(r,e)};o.objects.set(e,d)}for(let t=0,i=e.children.length;t<i;t++)l(e.children[t],n,r)}}function u(e,t){return zd.setFromMatrixPosition(e.matrixWorld),Bd.setFromMatrixPosition(t.matrixWorld),zd.distanceToSquared(Bd)}function d(e){let t=[];return e.traverseVisible(function(e){e.isCSS2DObject&&t.push(e)}),t}function f(e){let t=d(e).sort(function(e,t){return e.renderOrder===t.renderOrder?o.objects.get(e).distanceToCameraSquared-o.objects.get(t).distanceToCameraSquared:t.renderOrder-e.renderOrder}),n=t.length;for(let e=0,r=t.length;e<r;e++)t[e].element.style.zIndex=n-e}}},Hd=1e-4;function Ud(e,t){return t.t??(t.ext?e.extT:e.intT)}function Wd(e,t){return t.h??e.ceilingH}function Gd(e){return Math.abs(e.a[1]-e.b[1])<Hd}function J(e){let t=Gd(e),n=t?e.a[0]:e.a[1],r=t?e.b[0]:e.b[1];return{u0:Math.min(n,r),u1:Math.max(n,r),c:t?e.a[1]:e.a[0],horiz:t}}var Kd=e=>e.rects&&e.rects.length?e.rects:[e.rect],qd=(e,t,n,r=Hd)=>t>e[0]-r&&t<e[2]+r&&n>e[1]-r&&n<e[3]+r;function Jd(e,t,n){let r;for(let i of e.rooms)Kd(i).some(e=>qd(e,t,n))&&(!r||r.outdoor&&!i.outdoor)&&(r=i);return r}function Yd(e,t,n){let[r,i,a,o]=t.rect,s=n===`x0`||n===`x1`,c=n===`x0`?r:n===`x1`?a:n===`z0`?i:o,l=s?i:r,u=s?o:a,d=0;for(let t of e.walls){if(t.railing)continue;let n=J(t);n.horiz!==s&&(Math.abs(n.c-c)>1e-4||Math.min(u,n.u1)-Math.max(l,n.u0)>.05&&(d=Math.max(d,Ud(e,t)/2)))}return d}function Xd(e,t){let[n,r,i,a]=t.rect;return{x0:n+Yd(e,t,`x0`),x1:i-Yd(e,t,`x1`),z0:r+Yd(e,t,`z0`),z1:a-Yd(e,t,`z1`)}}function Zd(e,t){if(t.railing)return[0,0];let n=J(t),r=r=>{let i=-1;for(let a of e.walls){if(a===t||a.railing)continue;let o=J(a);o.horiz!==n.horiz&&(Math.abs(o.c-r)>.001||n.c<o.u0-.001||n.c>o.u1+.001||(i=Math.max(i,Ud(e,a)/2)))}return i<0?0:Math.max(0,i-.004)};return[r(n.u0),r(n.u1)]}function Qd(e){let t=[];for(let n of e.walls){let r=J(n),i=Ud(e,n),[a,o]=Zd(e,n),s=n.railing?.1:i/2;t.push(r.horiz?[r.u0-a,r.c-s,r.u1+o,r.c+s]:[r.c-s,r.u0-a,r.c+s,r.u1+o])}for(let n of e.columns??[])t.push(n.r);return t}var $d=new Map;function ef(e,t){let n=JSON.stringify([e.walls,e.rooms.map(e=>[e.id,e.rect,e.rects]),e.columns,e.extT,e.intT]),r=$d.get(n);r||($d.size>20&&$d.clear(),r=new Map,$d.set(n,r));let i=r.get(t.id);if(i!==void 0)return i;let a=Qd(e),o=Kd(t),s=.02,c=0;o.forEach((e,t)=>{let n=a.filter(t=>t[0]<e[2]&&t[2]>e[0]&&t[1]<e[3]&&t[3]>e[1]);for(let r=e[0]+s/2;r<e[2];r+=s)for(let i=e[1]+s/2;i<e[3];i+=s){let e=!1;for(let n=0;n<t;n++)if(qd(o[n],r,i,0)){e=!0;break}if(e)continue;let a=!1;for(let e of n)if(r>e[0]&&r<e[2]&&i>e[1]&&i<e[3]){a=!0;break}a||c++}});let l=c*s*s;return r.set(t.id,l),l}function tf(e,t){let n=Xd(e,t);return{w:n.x1-n.x0,d:n.z1-n.z0,area:ef(e,t)}}function nf(e,t,n,r,i){let a=e=>e>r?e+i:e,o=e=>{e[n]=a(e[n]),e[n+2]=a(e[n+2])};for(let t of e.walls)t.a[n]=a(t.a[n]),t.b[n]=a(t.b[n]);for(let t of e.rooms)o(t.rect),t.rects?.forEach(o),t.lights?.forEach(e=>e[n]=a(e[n]));for(let t of e.openings){let r=e.walls.find(e=>e.id===t.wall);r&&+!Gd(r)===n&&(t.pos=a(t.pos))}for(let t of e.columns??[])o(t.r);for(let t of e.beams??[])o(t.r);for(let t of e.pipes??[])t.pts.forEach(e=>e[n]=a(e[n]));for(let t of e.fixtures)n===0?t.x=a(t.x):t.z=a(t.z);for(let e of t)for(let t of e.items)n===0?t.x=a(t.x):t.z=a(t.z)}function rf(e,t,n,r,i){let a=tf(e,n),o=i-(r===0?a.w:a.d);if(Math.abs(o)<5e-4)return;let s=n.rect[r+2];nf(e,t,r,s-.001,o)}function af(e,t){return e.walls.find(e=>e.id===t.wall)}function of(e,t){let n=af(e,t),r=J(n),i=Ud(e,n);if(t.into&&t.kind!==`closet`)return e.rooms.find(e=>e.id===t.into);let a=(r.horiz?[[t.pos,r.c+i/2+.2],[t.pos,r.c-i/2-.2]]:[[r.c+i/2+.2,t.pos],[r.c-i/2-.2,t.pos]]).map(([t,n])=>Jd(e,t,n)).filter(e=>!!e&&!e.outdoor);return t.kind===`closet`?a.find(e=>e.id!==t.into)??a[0]:a[0]}function sf(e,t){let n=of(e,t),r=J(af(e,t));if(!n)return t.pos-t.w/2-r.u0;let i=Xd(e,n),a=r.horiz?i.x0:i.z0;return t.pos-t.w/2-a}function cf(e,t,n){let r=sf(e,t);t.pos+=n-r}function lf(e){let t=0,n=0;for(let r of e.rooms){let i=ef(e,r);r.outdoor?n+=i:t+=i}return{net:t,bal:n}}var uf=4.65/4.4535,df=6.5/6.969,ff=1.2,pf=.03,mf=e=>{e[0]*=uf,e[2]*=uf,e[1]*=df,e[3]*=df};function hf(e){if((e.revision??2)>=4)return e;let t=1.402*df;for(let t of e.walls){let n=Math.abs(t.a[1]-t.b[1])<1e-6;t.railing||(t.t=(t.t??(t.ext?e.extT:e.intT))*(n?df:uf)),t.a=[t.a[0]*uf,t.a[1]*df],t.b=[t.b[0]*uf,t.b[1]*df]}for(let t of e.openings){let n=e.walls.find(e=>e.id===t.wall);if(!n)continue;let r=J(n).horiz?uf:df;t.pos*=r,t.w*=r}for(let t of e.rooms)mf(t.rect),t.rects?.forEach(mf),t.lights?.forEach(e=>{e[0]*=uf,e[1]*=df});for(let t of e.columns??[])mf(t.r);for(let t of e.beams??[])mf(t.r);for(let t of e.pipes??[])t.pts.forEach(e=>{e[0]*=uf,e[1]*=df});for(let t of e.fixtures)if(t.x*=uf,t.z*=df,t.type===`kitchenRun`){let e=Math.abs(Math.sin(t.rot*Math.PI/180))>.5?df:uf;t.w*=e,t.opts&&(t.opts.sink!==void 0&&(t.opts.sink*=e),t.opts.hob!==void 0&&(t.opts.hob*=e))}e.extT*=df,e.intT*=df;let n=e.walls.find(e=>e.id===`E_inset`),r=e.walls.find(e=>e.id===`E_N1`);if(n&&r){let i=ff-(n.a[1]+(n.t??0)/2-(r.a[1]+(r.t??0)/2)),a=e=>Math.abs(e-t)<1e-6;for(let t of e.walls)a(t.a[1])&&(t.a[1]+=i),a(t.b[1])&&(t.b[1]+=i);for(let t of e.rooms)for(let e of[t.rect,...t.rects??[]])a(e[1])&&(e[1]+=i),a(e[3])&&(e[3]+=i)}for(let t of[`C_salon_guney`,`C_nis_guney`]){let n=e.columns?.find(e=>e.id===t);n&&(n.r[1]=n.r[3]-pf)}let i=e.rooms.find(e=>e.id===`salon`);return i&&(i.estW=!1,i.estD=!1),e.revision=4,e}function gf(e,t,n,r,i){let a=Math.abs(Math.sin(i*Math.PI/180))>.5,o=(a?r:n)/2,s=(a?n:r)/2;return[e-o,t-s,e+o,t+s]}function _f(e,t){let n=[null,null];for(let r of[0,1]){let i=e[r],a=e[r+2],o=e[1-r],s=e[3-r],c=null,l=1;t.forEach((e,t)=>{let n=e[1-r];if(e[3-r]<o+.01||n>s-.01)return;let u=e[r+2],d=e[r];u>=i-.025&&u<=i+.006&&Math.abs(i-u)<l&&(c={axis:r,side:0,idx:t,gap:i-u},l=Math.abs(i-u)),d<=a+.025&&d>=a-.006&&Math.abs(d-a)<l&&(c={axis:r,side:1,idx:t,gap:d-a},l=Math.abs(d-a))}),n[r]=c}return n}function vf(e,t,n,r){let i=[e[0]*uf,e[1]*df];for(let e of[0,1]){let a=n[e];if(!a)continue;let o=r[a.idx];i[e]=a.side===0?o[e+2]+a.gap+t[e]:o[e]-a.gap-t[e]}return i}function yf(e){let t=e.plan;if((t.revision??2)>=4)return;let n=Qd(t),r=[],i=(e,t)=>{let i=gf(e.x,e.z,e.w,e.d,e.rot);r.push({anchors:_f(i,n),c:[e.x,e.z],apply:(t,n)=>{e.x=t,e.z=n},half:t})},a=e=>()=>{let t=gf(0,0,e.w,e.d,e.rot);return[t[2],t[3]]};for(let e of t.fixtures)i(e,a(e));for(let t of e.variants)for(let e of t.items)i(e,a(e));let o=t.fixtures.map(e=>[e.x,e.z]);hf(t),t.fixtures.forEach((e,t)=>{e.x=o[t][0],e.z=o[t][1]});let s=Qd(t);for(let e of r){let[t,n]=vf(e.c,e.half(),e.anchors,s);e.apply(t,n)}for(let t of wf())e.library.find(e=>e.id===t.id)||e.library.push(t);e.variants.find(e=>e.id===`v_gercek`)||e.variants.unshift({id:`v_gercek`,name:`Gerçek eşyalarım (ölçülü salon)`,items:Of()}),e.activeVariant=`v_gercek`}var bf=e=>`/esyalar/${e}`,xf=[{id:`L_ukoltuk`,kind:`uSofa`,name:`U koltuk`,w:3.75,d:2.55,h:.75,color:`#d8d4cc`,image:bf(`u-koltuk.jpg`),opts:{left:2.55,right:1.8,seat:1},note:`Ölçüler kullanıcıdan: 375 / 255 / 180 cm. Oturum derinliği ~100 cm tahmini.`},{id:`L_yemek`,kind:`diningSet`,name:`Yemek masası + 6 sandalye`,w:2.2,d:1.5,h:.78,color:`#d9c7a6`,image:bf(`yemek-masasi.jpg`),note:`Sandalyeler içerideyken toplam 220 × 150 cm (kullanıcı).`},{id:`L_tvunite`,kind:`tvUnitArch`,name:`TV ünitesi (kemerli)`,w:2,d:.45,h:.55,color:`#f2efe9`,image:bf(`tv-unitesi.jpg`),note:`200 × 45 cm (kullanıcı); yükseklik tahmini.`},{id:`L_tv`,kind:`tv`,name:`TV 63"`,w:1.41,d:.06,h:.81,elev:.6,color:`#111111`,image:bf(`tv-unitesi.jpg`),note:`63 inç ≈ 140 × 79 cm ekran; ayaklar üzerinde.`},{id:`L_yansehpa`,kind:`endTable`,name:`Yan sehpa`,w:.5,d:.4,h:.55,color:`#f2efe9`,image:bf(`tv-unitesi.jpg`)},{id:`L_ortasehpa`,kind:`coffeeTable`,name:`Orta sehpa (traverten)`,w:1.2,d:.6,h:.38,color:`#d9cbb5`,image:bf(`u-koltuk.jpg`)},{id:`L_lkoltuk`,kind:`cornerSofa`,name:`L koltuk (şezlong solda)`,w:2.4,d:1.55,h:.85,color:`#d6cbb8`,image:bf(`l-koltuk.jpg`)},{id:`L_camsehpa`,kind:`glassTable`,name:`Cam sehpa (altın)`,w:.8,d:.8,h:.45,color:`#c9a35a`,image:bf(`l-koltuk.jpg`)},{id:`L_masa`,kind:`desk`,name:`Çalışma masası (siyah)`,w:1.4,d:.7,h:.75,color:`#1f1f22`,image:bf(`calisma-masasi.jpg`)},{id:`L_oyuncu`,kind:`officeChair`,name:`Oyuncu koltuğu`,w:.7,d:.7,h:1.3,color:`#1c1d20`,image:bf(`calisma-masasi.jpg`)},{id:`L_monitor`,kind:`monitors`,name:`Çift monitör`,w:1.15,d:.22,h:.5,elev:.75,color:`#111111`,image:bf(`calisma-masasi.jpg`)},{id:`L_yatak`,kind:`bedArch`,name:`Yatak (kemerli başlık, 160×200)`,w:1.75,d:2.15,h:1.25,color:`#e9e0d3`,image:bf(`yatak.jpg`)},{id:`L_komodin`,kind:`nightstandArch`,name:`Komodin`,w:.45,d:.4,h:.55,color:`#f2efe9`,image:bf(`yatak.jpg`)},{id:`L_sifonyer`,kind:`dresser`,name:`Şifonyer (4 çekmece)`,w:.8,d:.48,h:1,color:`#f4f4f2`,image:bf(`sifonyer.jpg`)},{id:`L_makyaj`,kind:`vanityArch`,name:`Makyaj masası + oval ayna`,w:1.2,d:.45,h:1.45,color:`#f2efe9`,image:bf(`makyaj-masasi.jpg`)},{id:`L_makyajsandalye`,kind:`chair`,name:`Makyaj sandalyesi`,w:.45,d:.5,h:.85,color:`#1f1f22`,image:bf(`makyaj-masasi.jpg`)},{id:`L_gardirop`,kind:`wardrobeArch`,name:`Gardırop (kemerli)`,w:1,d:.58,h:2,color:`#f2efe9`,image:bf(`gardirop.jpg`)},{id:`L_kupraf`,kind:`cubeShelf`,name:`Küp raf (2×4)`,w:.77,d:.39,h:1.47,color:`#f4f4f2`,image:bf(`giyinme-ayna-raf.jpg`)},{id:`L_askilik`,kind:`coatRack`,name:`Askılık`,w:1,d:.45,h:1.7,color:`#1e1f21`,image:bf(`giyinme-ayna-raf.jpg`)},{id:`L_boyaynasi`,kind:`archMirror`,name:`Boy aynası (kemerli)`,w:.6,d:.22,h:1.7,color:`#c9a35a`,image:bf(`giyinme-ayna-raf.jpg`)},{id:`L_ayakkabilik`,kind:`shoeCabinet`,name:`Ayakkabılık`,w:.89,d:.3,h:1.27,color:`#f4f4f2`,image:bf(`ayakkabilik.jpg`)},{id:`L_yuvarlakayna`,kind:`roundMirror`,name:`Yuvarlak ayna`,w:.6,d:.03,h:.6,elev:1.4,color:`#c9a35a`,image:bf(`ayakkabilik.jpg`)}];function Sf(e,t){for(let n of[...e,...t.flatMap(e=>e.items)])if(n.kind===`uSofa`&&n.opts)for(let e of[`left`,`right`])n.opts[e]===1.8&&(n.opts={...n.opts,[e]:1.75});for(let t of e)t.id===`L_ukoltuk`&&t.note&&(t.note=t.note.replace(`370 / 280 / 180 cm`,`370 / 280 / 175 cm`))}function Cf(e,t){let n=(e,t)=>Math.abs(e-t)<.002,r=e=>Math.round(e*1e3)/1e3,i=e=>n(e,2.8)?2.55:n(e,1.75)?1.8:e;for(let a of[...e,...t.flatMap(e=>e.items)]){if(a.kind!==`uSofa`||!a.opts)continue;let e=a.w,t=a.d;if(a.opts={...a.opts,left:i(a.opts.left??t),right:i(a.opts.right??t)},n(a.w,3.7)&&(a.w=3.75),n(a.d,2.8)&&(a.d=Math.max(a.opts.left,a.opts.right)),!(`rot`in a))continue;let o=(a.opts.left>a.opts.right?-1:1)*(e-a.w)/2,s=(a.d-t)/2,c=a.rot*Math.PI/180;a.x=r(a.x+o*Math.cos(c)+s*Math.sin(c)),a.z=r(a.z-o*Math.sin(c)+s*Math.cos(c))}for(let t of e)t.id===`L_ukoltuk`&&t.note&&(t.note=t.note.replace(/370 \/ 280 \/ 1(75|80) cm/,`375 / 255 / 180 cm`))}function wf(){return xf.map(e=>({...e,opts:e.opts?{...e.opts}:void 0}))}var Tf=0;function Ef(e,t,n,r,i={}){let a=xf.find(t=>t.id===e);return{id:`r`+Date.now().toString(36)+(Tf++).toString(36),kind:a.kind,name:a.name,w:a.w,d:a.d,h:a.h,x:t,z:n,rot:r,elev:a.elev??0,color:a.color,image:a.image,libId:a.id,opts:a.opts?{...a.opts}:void 0,...i}}function Df(e,t,n,r,i,a,o){return{id:`r`+Date.now().toString(36)+(Tf++).toString(36),kind:`rug`,name:e,w:t,d:n,h:.012,x:r,z:i,rot:a,elev:0,color:o}}function Of(){return[Ef(`L_yemek`,1.48,1.7,90),Ef(`L_ukoltuk`,2.325,4.465,0),Ef(`L_ortasehpa`,2.3,5.25,0),Df(`Salon halısı`,2,2.9,2.3,5,0,`#d6d3cd`),Ef(`L_tvunite`,2.5,6.493,180),Ef(`L_tv`,2.5,6.493,180),Ef(`L_yansehpa`,3.85,6.518,180),Ef(`L_ayakkabilik`,5.2765,6.05,90),Ef(`L_yuvarlakayna`,5.1405,6.05,90),{id:`r`+Date.now().toString(36)+(Tf++).toString(36),kind:`kitchenCounter`,name:`Mutfak tezgâhı (batı duvarı)`,w:3.16,d:.6,h:.91,x:5.4265,z:1.8355,rot:90,elev:0,color:`#f7f7f5`},Ef(`L_lkoltuk`,8.7227,2.8156,90),Ef(`L_masa`,9.3,.603,0),Ef(`L_monitor`,9.3,.45,0),Ef(`L_oyuncu`,9.3,1.36,180),Ef(`L_camsehpa`,9.35,2.45,0),Df(`Beyaz tüylü halı`,1.2,1.6,9.25,2.4,0,`#f1efea`),Ef(`L_gardirop`,13.0968,.76,-90),Ef(`L_kupraf`,13.1918,1.7,-90),Ef(`L_askilik`,13.1618,2.65,-90),Ef(`L_boyaynasi`,13.2768,3.62,-90),Ef(`L_makyaj`,10.8415,2.55,90),Ef(`L_makyajsandalye`,11.38,2.55,-90),Df(`Hasır halı`,1.2,1.8,12,2.2,0,`#b59a73`),Ef(`L_yatak`,15.1116,2.88,-90),Ef(`L_komodin`,15.8566,1.75,-90),Ef(`L_komodin`,15.9866,3.99,-90),Ef(`L_sifonyer`,14.16,4.9498,180),Ef(`L_sifonyer`,15.4,6.507,180),Df(`Beyaz halı`,2.3,1.6,14.55,2.88,90,`#f1efea`),{id:`r`+Date.now().toString(36)+(Tf++).toString(36),kind:`washer`,name:`Çamaşır makinesi`,w:.6,d:.6,h:.85,x:7.47,z:5.9296,rot:180,elev:0,color:`#f4f4f4`}]}function kf(e,t,n,r,i){let a=n-t;if(Math.abs(a)<1e-4)return;let o=[];for(let n of e){if(n.elev>.05)continue;let e=gf(n.x,n.z,n.w,n.d,n.rot);e[2]<r||e[0]>i||e[3]>t-.03&&e[3]<t+.012&&(n.z+=a,o.push(n))}for(let t of e)t.elev<=.05||o.includes(t)||o.find(e=>{let n=gf(e.x,e.z,e.w,e.d,e.rot);return t.x>n[0]&&t.x<n[2]&&t.z>n[1]-.01&&t.z<n[3]+.01&&t.elev>=e.h-.05})&&(t.z+=a)}function Af(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new Lr;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=jf(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=jf(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function jf(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new Sr(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}function Mf(e,t){if(t===0)return console.warn(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`),e;if(t===2||t===1){let n=e.getIndex();if(n===null){let t=[],r=e.getAttribute(`position`);if(r!==void 0){for(let e=0;e<r.count;e++)t.push(e);e.setIndex(t),n=e.getIndex()}else return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`),e}let r=n.count-2,i=[];if(t===2)for(let e=1;e<=r;e++)i.push(n.getX(0)),i.push(n.getX(e)),i.push(n.getX(e+1));else for(let e=0;e<r;e++)e%2==0?(i.push(n.getX(e)),i.push(n.getX(e+1)),i.push(n.getX(e+2))):(i.push(n.getX(e+2)),i.push(n.getX(e+1)),i.push(n.getX(e)));return i.length/3!==r&&console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`),e.setIndex(i),e.clearGroups(),e}return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`,t),e}function Nf(e){let t=new Map,n=new Map,r=e.clone();return Pf(e,r,function(e,r){t.set(r,e),n.set(e,r)}),r.traverse(function(e){if(!e.isSkinnedMesh)return;let r=e,i=t.get(e),a=i.skeleton.bones;r.skeleton=i.skeleton.clone(),r.bindMatrix.copy(i.bindMatrix),r.skeleton.bones=a.map(function(e){return n.get(e)}),r.bind(r.skeleton,r.bindMatrix)}),r}function Pf(e,t,n){n(e,t);for(let r=0;r<e.children.length;r++)Pf(e.children[r],t.children[r],n)}var Ff=class extends Xo{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new Hf(e)}),this.register(function(e){return new Uf(e)}),this.register(function(e){return new Wf(e)}),this.register(function(e){return new $f(e)}),this.register(function(e){return new ep(e)}),this.register(function(e){return new tp(e)}),this.register(function(e){return new Kf(e)}),this.register(function(e){return new qf(e)}),this.register(function(e){return new Jf(e)}),this.register(function(e){return new Yf(e)}),this.register(function(e){return new Vf(e)}),this.register(function(e){return new Xf(e)}),this.register(function(e){return new Gf(e)}),this.register(function(e){return new Qf(e)}),this.register(function(e){return new Zf(e)}),this.register(function(e){return new zf(e)}),this.register(function(e){return new np(e,Rf.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new np(e,Rf.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new rp(e)})}load(e,t,n,r){let i=this,a;if(this.resourcePath!==``)a=this.resourcePath;else if(this.path!==``){let t=Ts.extractUrlBase(e);a=Ts.resolveURL(t,this.path)}else a=Ts.extractUrlBase(e);this.manager.itemStart(e);let o=function(t){r?r(t):console.error(t),i.manager.itemError(e),i.manager.itemEnd(e)},s=new $o(this.manager);s.setPriority(this.priority),s.setCache(this.cache),s.setPath(this.path),s.setResponseType(`arraybuffer`),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,function(n){try{i.parse(n,a,function(n){t(n),i.manager.itemEnd(e)},o)}catch(e){o(e)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let i,a={},o={},s=new TextDecoder;if(typeof e==`string`)i=JSON.parse(e);else if(e instanceof ArrayBuffer){if(s.decode(new Uint8Array(e,0,4))===ip){try{a[Rf.KHR_BINARY_GLTF]=new sp(e)}catch(e){r&&r(e);return}i=JSON.parse(a[Rf.KHR_BINARY_GLTF].content)}else i=JSON.parse(s.decode(e))}else i=e;if(i.asset===void 0||i.asset.version[0]<2){r&&r(Error(`THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.`));return}let c=new Np(i,{path:t||this.resourcePath||``,crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let e=0;e<this.pluginCallbacks.length;e++){let t=this.pluginCallbacks[e](c);t.name||console.error(`THREE.GLTFLoader: Invalid plugin found: missing name`),o[t.name]=t,a[t.name]=!0}if(i.extensionsUsed)for(let e=0;e<i.extensionsUsed.length;++e){let t=i.extensionsUsed[e],n=i.extensionsRequired||[];switch(t){case Rf.KHR_MATERIALS_UNLIT:a[t]=new Bf;break;case Rf.KHR_DRACO_MESH_COMPRESSION:a[t]=new cp(i,this.dracoLoader);break;case Rf.KHR_TEXTURE_TRANSFORM:a[t]=new lp;break;case Rf.KHR_MESH_QUANTIZATION:a[t]=new up;break;default:n.indexOf(t)>=0&&o[t]===void 0&&console.warn(`THREE.GLTFLoader: Unknown extension "`+t+`".`)}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,i){n.parse(e,t,r,i)})}};function If(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}function Lf(e,t,n){let r=e.json.materials[t];return r.extensions&&r.extensions[n]?r.extensions[n]:null}var Rf={KHR_BINARY_GLTF:`KHR_binary_glTF`,KHR_DRACO_MESH_COMPRESSION:`KHR_draco_mesh_compression`,KHR_LIGHTS_PUNCTUAL:`KHR_lights_punctual`,KHR_MATERIALS_CLEARCOAT:`KHR_materials_clearcoat`,KHR_MATERIALS_DIFFUSE_ROUGHNESS:`KHR_materials_diffuse_roughness`,KHR_MATERIALS_DISPERSION:`KHR_materials_dispersion`,KHR_MATERIALS_IOR:`KHR_materials_ior`,KHR_MATERIALS_SHEEN:`KHR_materials_sheen`,KHR_MATERIALS_SPECULAR:`KHR_materials_specular`,KHR_MATERIALS_TRANSMISSION:`KHR_materials_transmission`,KHR_MATERIALS_IRIDESCENCE:`KHR_materials_iridescence`,KHR_MATERIALS_ANISOTROPY:`KHR_materials_anisotropy`,KHR_MATERIALS_UNLIT:`KHR_materials_unlit`,KHR_MATERIALS_VOLUME:`KHR_materials_volume`,KHR_TEXTURE_BASISU:`KHR_texture_basisu`,KHR_TEXTURE_TRANSFORM:`KHR_texture_transform`,KHR_MESH_QUANTIZATION:`KHR_mesh_quantization`,KHR_MATERIALS_EMISSIVE_STRENGTH:`KHR_materials_emissive_strength`,EXT_MATERIALS_BUMP:`EXT_materials_bump`,EXT_TEXTURE_WEBP:`EXT_texture_webp`,EXT_TEXTURE_AVIF:`EXT_texture_avif`,EXT_MESHOPT_COMPRESSION:`EXT_meshopt_compression`,KHR_MESHOPT_COMPRESSION:`KHR_meshopt_compression`,EXT_MESH_GPU_INSTANCING:`EXT_mesh_gpu_instancing`},zf=class{constructor(e){this.parser=e,this.name=Rf.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n=`light:`+e,r=t.cache.get(n);if(r)return r;let i=t.json,a=((i.extensions&&i.extensions[this.name]||{}).lights||[])[e],o,s=new W(16777215);a.color!==void 0&&s.setRGB(a.color[0],a.color[1],a.color[2],Ge);let c=a.range===void 0?0:a.range;switch(a.type){case`directional`:o=new Cs(s),o.target.position.set(0,0,-1),o.add(o.target);break;case`point`:o=new bs(s),o.distance=c;break;case`spot`:o=new vs(s),o.distance=c,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle===void 0?0:a.spot.innerConeAngle,a.spot.outerConeAngle=a.spot.outerConeAngle===void 0?Math.PI/4:a.spot.outerConeAngle,o.angle=a.spot.outerConeAngle,o.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,o.target.position.set(0,0,-1),o.add(o.target);break;default:throw Error(`THREE.GLTFLoader: Unexpected light type: `+a.type)}return o.position.set(0,0,0),Tp(o,a),a.intensity!==void 0&&(o.intensity=a.intensity),o.name=t.createUniqueName(a.name||`light_`+e),r=Promise.resolve(o),t.cache.add(n,r),r}getDependency(e,t){if(e===`light`)return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],i=(r.extensions&&r.extensions[this.name]||{}).light;return i===void 0?null:this._loadLight(i).then(function(e){return n._getNodeRef(t.cache,i,e)})}},Bf=class{constructor(){this.name=Rf.KHR_MATERIALS_UNLIT}getMaterialType(){return $r}extendParams(e,t,n){let r=[];e.color=new W(1,1,1),e.opacity=1;let i=t.pbrMetallicRoughness;if(i){if(Array.isArray(i.baseColorFactor)){let t=i.baseColorFactor;e.color.setRGB(t[0],t[1],t[2],Ge),e.opacity=t[3]}i.baseColorTexture!==void 0&&r.push(n.assignTexture(e,`map`,i.baseColorTexture,We))}return Promise.all(r)}},Vf=class{constructor(e){this.parser=e,this.name=Rf.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Lf(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Hf=class{constructor(e){this.parser=e,this.name=Rf.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Lf(this.parser,e,this.name)===null?null:ho}extendMaterialParams(e,t){let n=Lf(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatMap`,n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatRoughnessMap`,n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,`clearcoatNormalMap`,n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let e=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new V(e,e)}return Promise.all(r)}},Uf=class{constructor(e){this.parser=e,this.name=Rf.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Lf(this.parser,e,this.name)===null?null:ho}extendMaterialParams(e,t){let n=Lf(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.diffuseRoughness=n.diffuseRoughnessFactor===void 0?0:n.diffuseRoughnessFactor,n.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`diffuseRoughnessMap`,n.diffuseRoughnessTexture)),Promise.all(r)}},Wf=class{constructor(e){this.parser=e,this.name=Rf.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Lf(this.parser,e,this.name)===null?null:ho}extendMaterialParams(e,t){let n=Lf(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion===void 0?0:n.dispersion),Promise.resolve()}},Gf=class{constructor(e){this.parser=e,this.name=Rf.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Lf(this.parser,e,this.name)===null?null:ho}extendMaterialParams(e,t){let n=Lf(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceMap`,n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceThicknessMap`,n.iridescenceThicknessTexture)),Promise.all(r)}},Kf=class{constructor(e){this.parser=e,this.name=Rf.KHR_MATERIALS_SHEEN}getMaterialType(e){return Lf(this.parser,e,this.name)===null?null:ho}extendMaterialParams(e,t){let n=Lf(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new W(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let e=n.sheenColorFactor;t.sheenColor.setRGB(e[0],e[1],e[2],Ge)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenColorMap`,n.sheenColorTexture,We)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenRoughnessMap`,n.sheenRoughnessTexture)),Promise.all(r)}},qf=class{constructor(e){this.parser=e,this.name=Rf.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Lf(this.parser,e,this.name)===null?null:ho}extendMaterialParams(e,t){let n=Lf(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,`transmissionMap`,n.transmissionTexture)),Promise.all(r)}},Jf=class{constructor(e){this.parser=e,this.name=Rf.KHR_MATERIALS_VOLUME}getMaterialType(e){return Lf(this.parser,e,this.name)===null?null:ho}extendMaterialParams(e,t){let n=Lf(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor===void 0?0:n.thicknessFactor,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`thicknessMap`,n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let i=n.attenuationColor||[1,1,1];return t.attenuationColor=new W().setRGB(i[0],i[1],i[2],Ge),Promise.all(r)}},Yf=class{constructor(e){this.parser=e,this.name=Rf.KHR_MATERIALS_IOR}getMaterialType(e){return Lf(this.parser,e,this.name)===null?null:ho}extendMaterialParams(e,t){let n=Lf(this.parser,e,this.name);return n===null||(t.ior=n.ior===void 0?1.5:n.ior,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Xf=class{constructor(e){this.parser=e,this.name=Rf.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Lf(this.parser,e,this.name)===null?null:ho}extendMaterialParams(e,t){let n=Lf(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor===void 0?1:n.specularFactor,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularIntensityMap`,n.specularTexture));let i=n.specularColorFactor||[1,1,1];return t.specularColor=new W().setRGB(i[0],i[1],i[2],Ge),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularColorMap`,n.specularColorTexture,We)),Promise.all(r)}},Zf=class{constructor(e){this.parser=e,this.name=Rf.EXT_MATERIALS_BUMP}getMaterialType(e){return Lf(this.parser,e,this.name)===null?null:ho}extendMaterialParams(e,t){let n=Lf(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor===void 0?1:n.bumpFactor,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,`bumpMap`,n.bumpTexture)),Promise.all(r)}},Qf=class{constructor(e){this.parser=e,this.name=Rf.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Lf(this.parser,e,this.name)===null?null:ho}extendMaterialParams(e,t){let n=Lf(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,`anisotropyMap`,n.anisotropyTexture)),Promise.all(r)}},$f=class{constructor(e){this.parser=e,this.name=Rf.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let i=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures`);return null}return t.loadTextureImage(e,i.source,a)}},ep=class{constructor(e){this.parser=e,this.name=Rf.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},tp=class{constructor(e){this.parser=e,this.name=Rf.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},np=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let e=n.extensions[this.name],r=this.parser.getDependency(`buffer`,e.buffer),i=this.parser.options.meshoptDecoder;if(!i||!i.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files`);return null}return r.then(function(t){let n=e.byteOffset||0,r=e.byteLength||0,a=e.count,o=e.byteStride,s=new Uint8Array(t,n,r);return i.decodeGltfBufferAsync?i.decodeGltfBufferAsync(a,o,s,e.mode,e.filter).then(function(e){return e.buffer}):i.ready.then(function(){let t=new ArrayBuffer(a*o);return i.decodeGltfBuffer(new Uint8Array(t),a,o,s,e.mode,e.filter),t})})}return null}},rp=class{constructor(e){this.name=Rf.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let e of r.primitives)if(e.mode!==mp.TRIANGLES&&e.mode!==mp.TRIANGLE_STRIP&&e.mode!==mp.TRIANGLE_FAN&&e.mode!==void 0)return null;let i=n.extensions[this.name].attributes,a=[],o={};for(let e in i)a.push(this.parser.getDependency(`accessor`,i[e]).then(t=>(o[e]=t,o[e])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(e=>{let t=e.pop(),n=t.isGroup?t.children:[t],r=e[0].count,i=[];for(let e of n){let t=new cn,n=new H,a=new Lt,s=new H(1,1,1),c=new Ii(e.geometry,e.material,r);for(let e=0;e<r;e++)o.TRANSLATION&&n.fromBufferAttribute(o.TRANSLATION,e),o.ROTATION&&a.fromBufferAttribute(o.ROTATION,e),o.SCALE&&s.fromBufferAttribute(o.SCALE,e),c.setMatrixAt(e,t.compose(n,a,s));let l=null;for(let e in o)if(e===`_COLOR_0`){let t=o[e];c.instanceColor=new Oi(t.array,t.itemSize,t.normalized)}else if(e!==`TRANSLATION`&&e!==`ROTATION`&&e!==`SCALE`){if(l===null){let e=c.geometry;l=new Lr,l.name=e.name;for(let t in e.attributes)l.setAttribute(t,e.attributes[t]);for(let t in e.morphAttributes)l.morphAttributes[t]=e.morphAttributes[t];e.index!==null&&l.setIndex(e.index),l.morphTargetsRelative=e.morphTargetsRelative;for(let t of e.groups)l.addGroup(t.start,t.count,t.materialIndex);e.boundingBox!==null&&(l.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(l.boundingSphere=e.boundingSphere.clone()),l.drawRange.start=e.drawRange.start,l.drawRange.count=e.drawRange.count,l.userData=Object.assign({},e.userData),c.geometry=l}let t=o[e];l.setAttribute(e,new Oi(t.array,t.itemSize,t.normalized))}Fn.prototype.copy.call(c,e),this.parser.assignFinalMaterial(c),i.push(c)}return t.isGroup?(t.clear(),t.add(...i),t):i[0]}))}},ip=`glTF`,ap=12,op={JSON:1313821514,BIN:5130562},sp=class{constructor(e){this.name=Rf.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,ap),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==ip)throw Error(`THREE.GLTFLoader: Unsupported glTF-Binary header.`);if(this.header.version<2)throw Error(`THREE.GLTFLoader: Legacy binary file detected.`);let r=this.header.length-ap,i=new DataView(e,ap),a=0;for(;a<r;){let t=i.getUint32(a,!0);a+=4;let r=i.getUint32(a,!0);if(a+=4,r===op.JSON){let r=new Uint8Array(e,ap+a,t);this.content=n.decode(r)}else if(r===op.BIN){let n=ap+a;this.body=e.slice(n,n+t)}a+=t}if(this.content===null)throw Error(`THREE.GLTFLoader: JSON content not found.`)}},cp=class{constructor(e,t){if(!t)throw Error(`THREE.GLTFLoader: No DRACOLoader instance provided.`);this.name=Rf.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,i=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},s={},c={};for(let e in a){let t=yp[e]||e.toLowerCase();o[t]=a[e]}for(let t in e.attributes){let r=yp[t]||t.toLowerCase();if(a[t]!==void 0){let i=n.accessors[e.attributes[t]];c[r]=hp[i.componentType].name,s[r]=i.normalized===!0}}return t.getDependency(`bufferView`,i).then(function(e){return new Promise(function(t,n){r.decodeDracoFile(e,function(e){for(let t in e.attributes){let n=e.attributes[t],r=s[t];r!==void 0&&(n.normalized=r)}t(e)},o,c,Ge,n)})})}},lp=class{constructor(){this.name=Rf.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let t=Math.cos(e.rotation),n=Math.sin(e.rotation);e.matrix.set(e.repeat.x*t,e.repeat.y*n,e.offset.x,-e.repeat.x*n,e.repeat.y*t,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},up=class{constructor(){this.name=Rf.KHR_MESH_QUANTIZATION}},dp=class extends Eo{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r*3+r;for(let e=0;e!==r;e++)t[e]=n[i+e];return t}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=o*2,c=o*3,l=r-t,u=(n-t)/l,d=u*u,f=d*u,p=e*c,m=p-c,h=-2*f+3*d,g=f-d,_=1-h,v=g-d+u;for(let e=0;e!==o;e++){let t=a[m+e+o],n=a[m+e+s]*l,r=a[p+e+o],c=a[p+e]*l;i[e]=_*t+v*n+h*r+g*c}return i}},fp=new Lt,pp=class extends dp{interpolate_(e,t,n,r){let i=super.interpolate_(e,t,n,r);return fp.fromArray(i).normalize().toArray(i),i}},mp={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},hp={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},gp={9728:u,9729:p,9984:d,9985:m,9986:f,9987:h},_p={33071:c,33648:l,10497:s},vp={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},yp={POSITION:`position`,NORMAL:`normal`,TANGENT:`tangent`,TEXCOORD_0:`uv`,TEXCOORD_1:`uv1`,TEXCOORD_2:`uv2`,TEXCOORD_3:`uv3`,COLOR_0:`color`,WEIGHTS_0:`skinWeight`,JOINTS_0:`skinIndex`},bp={scale:`scale`,translation:`position`,rotation:`quaternion`,weights:`morphTargetInfluences`},xp={CUBICSPLINE:void 0,LINEAR:z,STEP:Ie},Sp={OPAQUE:`OPAQUE`,MASK:`MASK`,BLEND:`BLEND`};function Cp(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new K({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),e.DefaultMaterial}function wp(e,t,n){for(let r in n.extensions)e[r]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[r]=n.extensions[r])}function Tp(e,t){t.extras!==void 0&&(typeof t.extras==`object`?Object.assign(e.userData,t.extras):console.warn(`THREE.GLTFLoader: Ignoring primitive type .extras, `+t.extras))}function Ep(e,t,n){let r=!1,i=!1,a=!1;for(let e=0,n=t.length;e<n;e++){let n=t[e];if(n.POSITION!==void 0&&(r=!0),n.NORMAL!==void 0&&(i=!0),n.COLOR_0!==void 0&&(a=!0),r&&i&&a)break}if(!r&&!i&&!a)return Promise.resolve(e);let o=[],s=[],c=[];for(let l=0,u=t.length;l<u;l++){let u=t[l];if(r){let t=u.POSITION===void 0?e.attributes.position:n.getDependency(`accessor`,u.POSITION);o.push(t)}if(i){let t=u.NORMAL===void 0?e.attributes.normal:n.getDependency(`accessor`,u.NORMAL);s.push(t)}if(a){let t=u.COLOR_0===void 0?e.attributes.color:n.getDependency(`accessor`,u.COLOR_0);c.push(t)}}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(c)]).then(function(t){let n=t[0],o=t[1],s=t[2];return r&&(e.morphAttributes.position=n),i&&(e.morphAttributes.normal=o),a&&(e.morphAttributes.color=s),e.morphTargetsRelative=!0,e})}function Dp(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,r=t.weights.length;n<r;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){let n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let t=0,r=n.length;t<r;t++)e.morphTargetDictionary[n[t]]=t}else console.warn(`THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.`)}}function Op(e){let t,n=e.extensions&&e.extensions[Rf.KHR_DRACO_MESH_COMPRESSION];if(t=n?`draco:`+n.bufferView+`:`+n.indices+`:`+kp(n.attributes):e.indices+`:`+kp(e.attributes)+`:`+e.mode,e.targets!==void 0)for(let n=0,r=e.targets.length;n<r;n++)t+=`:`+kp(e.targets[n]);return t}function kp(e){let t=``,n=Object.keys(e).sort();for(let r=0,i=n.length;r<i;r++)t+=n[r]+`:`+e[n[r]]+`;`;return t}function Ap(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw Error(`THREE.GLTFLoader: Unsupported normalized accessor component type.`)}}function jp(e){return e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0?`image/jpeg`:e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0?`image/webp`:e.search(/\.ktx2($|\?)/i)>0||e.search(/^data\:image\/ktx2/)===0?`image/ktx2`:`image/png`}var Mp=new cn,Np=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new If,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,i=!1,a=-1;if(typeof navigator<`u`&&navigator.userAgent!==void 0){let e=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(e)===!0;let t=e.match(/Version\/(\d+)/);r=n&&t?parseInt(t[1],10):-1,i=e.indexOf(`Firefox`)>-1,a=i?e.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>`u`||n&&r<17||i&&a<98?(this.textureLoader=new ns(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Ds(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new $o(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType(`arraybuffer`),(this.options.withCredentials||this.options.crossOrigin===`use-credentials`)&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,i=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(e){return e._markDefs&&e._markDefs()}),Promise.all(this._invokeAll(function(e){return e.beforeRoot&&e.beforeRoot()})).then(function(){return Promise.all([n.getDependencies(`scene`),n.getDependencies(`animation`),n.getDependencies(`camera`)])}).then(function(t){let a={scene:t[0][r.scene||0],scenes:t[0],animations:t[1],cameras:t[2],asset:r.asset,parser:n,userData:{}};return wp(i,a,r),Tp(a,r),Promise.all(n._invokeAll(function(e){return e.afterRoot&&e.afterRoot(a)})).then(function(){for(let e of a.scenes)e.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n].joints;for(let t=0,n=r.length;t<n;t++)e[r[t]].isBone=!0}for(let t=0,r=e.length;t<r;t++){let r=e[t];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),i=(e,t)=>{let n=this.associations.get(e);n!=null&&this.associations.set(t,n);for(let[n,r]of e.children.entries())i(r,t.children[n])};return i(n,r),r.name+=`_instance_`+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let i=e(t[r]);i&&n.push(i)}return n}getDependency(e,t){let n=e+`:`+t,r=this.cache.get(n);if(!r){switch(e){case`scene`:r=this.loadScene(t);break;case`node`:r=this._invokeOne(function(e){return e.loadNode&&e.loadNode(t)});break;case`mesh`:r=this._invokeOne(function(e){return e.loadMesh&&e.loadMesh(t)});break;case`accessor`:r=this.loadAccessor(t);break;case`bufferView`:r=this._invokeOne(function(e){return e.loadBufferView&&e.loadBufferView(t)});break;case`buffer`:r=this.loadBuffer(t);break;case`material`:r=this._invokeOne(function(e){return e.loadMaterial&&e.loadMaterial(t)});break;case`texture`:r=this._invokeOne(function(e){return e.loadTexture&&e.loadTexture(t)});break;case`skin`:r=this.loadSkin(t);break;case`animation`:r=this._invokeOne(function(e){return e.loadAnimation&&e.loadAnimation(t)});break;case`camera`:r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(n){return n!=this&&n.getDependency&&n.getDependency(e,t)}),!r)throw Error(`Unknown type: `+e)}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e===`mesh`?`es`:`s`)]||[];t=Promise.all(r.map(function(t,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!==`arraybuffer`)throw Error(`THREE.GLTFLoader: `+t.type+` buffer type is not supported.`);if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Rf.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(e,i){n.load(Ts.resolveURL(t.uri,r.path),e,void 0,function(){i(Error(`THREE.GLTFLoader: Failed to load buffer "`+t.uri+`".`))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency(`buffer`,t.buffer).then(function(e){let n=t.byteLength||0,r=t.byteOffset||0;return e.slice(r,r+n)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let e=vp[r.type],t=hp[r.componentType],n=r.normalized===!0,i=new t(r.count*e);return Promise.resolve(new Sr(i,e,n))}let i=[];return r.bufferView===void 0?i.push(null):i.push(this.getDependency(`bufferView`,r.bufferView)),r.sparse!==void 0&&(i.push(this.getDependency(`bufferView`,r.sparse.indices.bufferView)),i.push(this.getDependency(`bufferView`,r.sparse.values.bufferView))),Promise.all(i).then(function(e){let i=e[0],a=vp[r.type],o=hp[r.componentType],s=o.BYTES_PER_ELEMENT,c=s*a,l=r.byteOffset||0,u=r.bufferView===void 0?void 0:n.bufferViews[r.bufferView].byteStride,d=r.normalized===!0,f,p;if(u&&u!==c){let e=Math.floor(l/u),n=`InterleavedBuffer:`+r.bufferView+`:`+r.componentType+`:`+e+`:`+r.count,c=t.cache.get(n);c||(f=new o(i,e*u,r.count*u/s),c=new Rr(f,u/s),t.cache.add(n,c)),p=new Vr(c,a,l%u/s,d)}else f=i===null?new o(r.count*a):new o(i,l,r.count*a),p=new Sr(f,a,d);if(r.sparse!==void 0){let t=vp.SCALAR,n=hp[r.sparse.indices.componentType],s=r.sparse.indices.byteOffset||0,c=r.sparse.values.byteOffset||0,l=new n(e[1],s,r.sparse.count*t),u=new o(e[2],c,r.sparse.count*a);i!==null&&(p=new Sr(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let e=0,t=l.length;e<t;e++){let t=l[e];if(p.setX(t,u[e*a]),a>=2&&p.setY(t,u[e*a+1]),a>=3&&p.setZ(t,u[e*a+2]),a>=4&&p.setW(t,u[e*a+3]),a>=5)throw Error(`THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.`)}p.normalized=d}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,i=t.images[r],a=this.textureLoader;if(i.uri){let e=n.manager.getHandler(i.uri);e!==null&&(a=e)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let r=this,i=this.json,a=i.textures[e],o=i.images[t],s=(o.uri||o.bufferView)+`:`+a.sampler;if(this.textureCache[s])return this.textureCache[s];let c=this.loadImageSource(t,n).then(function(t){t.flipY=!1,t.name=a.name||o.name||``,t.name===``&&typeof o.uri==`string`&&o.uri.startsWith(`data:image/`)===!1&&(t.name=o.uri);let n=(i.samplers||{})[a.sampler]||{};return t.magFilter=gp[n.magFilter]||1006,t.minFilter=gp[n.minFilter]||1008,t.wrapS=_p[n.wrapS]||1e3,t.wrapT=_p[n.wrapT]||1e3,t.generateMipmaps=!t.isCompressedTexture&&t.minFilter!==1003&&t.minFilter!==1006,r.associations.set(t,{textures:e}),t}).catch(function(){return null});return this.textureCache[s]=c,c}loadImageSource(e,t){let n=this,r=this.json,i=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(e=>e.clone());let a=r.images[e],o=self.URL||self.webkitURL,s=a.uri||``,c=!1,l;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)l=n.getDependency(`bufferView`,a.bufferView).then(function(e){return new Promise(function(n,r){t.parse(e,n,r)})});else{if(a.bufferView!==void 0)s=n.getDependency(`bufferView`,a.bufferView).then(function(e){c=!0;let t=new Blob([e],{type:a.mimeType});return s=o.createObjectURL(t),s});else if(a.uri===void 0)throw Error(`THREE.GLTFLoader: Image `+e+` is missing URI and bufferView`);l=Promise.resolve(s).then(function(e){return new Promise(function(n,r){let a=n;t.isImageBitmapLoader===!0&&(a=function(e){let t=new tn(e);t.needsUpdate=!0,n(t)}),t.load(Ts.resolveURL(e,i.path),a,void 0,r)})})}let u=l.then(function(e){return c===!0&&o.revokeObjectURL(s),Tp(e,a),e.userData.mimeType=a.mimeType||jp(a.uri),e}).catch(function(e){throw console.error(`THREE.GLTFLoader: Couldn't load texture`,s),e});return this.sourceCache[e]=u,u}assignTexture(e,t,n,r){let i=this;return this.getDependency(`texture`,n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),i.extensions[Rf.KHR_TEXTURE_TRANSFORM]){let e=n.extensions===void 0?void 0:n.extensions[Rf.KHR_TEXTURE_TRANSFORM];if(e){let t=i.associations.get(a);a=i.extensions[Rf.KHR_TEXTURE_TRANSFORM].extendTexture(a,e),i.associations.set(a,t)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,i=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let e=`PointsMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new ra,qr.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,t.sizeAttenuation=!1,this.cache.add(e,t)),n=t}else if(e.isLine){let e=`LineBasicMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new Ui,qr.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,this.cache.add(e,t)),n=t}if(r||i||a){let e=`ClonedMaterial:`+n.uuid+`:`;r&&(e+=`derivative-tangents:`),i&&(e+=`vertex-colors:`),a&&(e+=`flat-shading:`);let t=this.cache.get(e);t||(t=n.clone(),i&&(t.vertexColors=!0),a&&(t.flatShading=!0),r&&(t.normalScale&&(t.normalScale.y*=-1),t.clearcoatNormalScale&&(t.clearcoatNormalScale.y*=-1)),this.cache.add(e,t),this.associations.set(t,this.associations.get(n))),n=t}e.material=n}getMaterialType(){return K}loadMaterial(e){let t=this,n=this.json,r=this.extensions,i=n.materials[e],a,o={},s=i.extensions||{},c=[];if(s[Rf.KHR_MATERIALS_UNLIT]){let e=r[Rf.KHR_MATERIALS_UNLIT];a=e.getMaterialType(),c.push(e.extendParams(o,i,t))}else{let n=i.pbrMetallicRoughness||{};if(o.color=new W(1,1,1),o.opacity=1,Array.isArray(n.baseColorFactor)){let e=n.baseColorFactor;o.color.setRGB(e[0],e[1],e[2],Ge),o.opacity=e[3]}n.baseColorTexture!==void 0&&c.push(t.assignTexture(o,`map`,n.baseColorTexture,We)),o.metalness=n.metallicFactor===void 0?1:n.metallicFactor,o.roughness=n.roughnessFactor===void 0?1:n.roughnessFactor,n.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,`metalnessMap`,n.metallicRoughnessTexture)),c.push(t.assignTexture(o,`roughnessMap`,n.metallicRoughnessTexture))),a=this._invokeOne(function(t){return t.getMaterialType&&t.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(t){return t.extendMaterialParams&&t.extendMaterialParams(e,o)})))}i.doubleSided===!0&&(o.side=2);let l=i.alphaMode||Sp.OPAQUE;if(l===Sp.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,l===Sp.MASK&&(o.alphaTest=i.alphaCutoff===void 0?.5:i.alphaCutoff)),i.normalTexture!==void 0&&a!==$r&&(c.push(t.assignTexture(o,`normalMap`,i.normalTexture)),o.normalScale=new V(1,1),i.normalTexture.scale!==void 0)){let e=i.normalTexture.scale;o.normalScale.set(e,e)}if(i.occlusionTexture!==void 0&&a!==$r&&(c.push(t.assignTexture(o,`aoMap`,i.occlusionTexture)),i.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=i.occlusionTexture.strength)),i.emissiveFactor!==void 0&&a!==$r){let e=i.emissiveFactor;o.emissive=new W().setRGB(e[0],e[1],e[2],Ge)}return i.emissiveTexture!==void 0&&a!==$r&&c.push(t.assignTexture(o,`emissiveMap`,i.emissiveTexture,We)),Promise.all(c).then(function(){let n=new a(o);return i.name&&(n.name=i.name),Tp(n,i),t.associations.set(n,{materials:e}),i.extensions&&wp(r,n,i),n})}createUniqueName(e){let t=Gs.sanitizeNodeName(e||``);return t in this.nodeNamesUsed?t+`_`+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function i(e){return n[Rf.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e,t).then(function(n){return Fp(n,e,t)})}let a=[];for(let n=0,o=e.length;n<o;n++){let o=e[n],s=Op(o),c=r[s];if(c)a.push(c.promise);else{let e;e=o.extensions&&o.extensions[Rf.KHR_DRACO_MESH_COMPRESSION]?i(o):Fp(new Lr,o,t),o.mode===mp.TRIANGLE_STRIP?e=e.then(e=>Mf(e,1)):o.mode===mp.TRIANGLE_FAN&&(e=e.then(e=>Mf(e,2))),r[s]={primitive:o,promise:e},a.push(e)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,i=n.meshes[e],a=i.primitives,o=[];for(let e=0,t=a.length;e<t;e++){let t=a[e].material===void 0?Cp(this.cache):this.getDependency(`material`,a[e].material);o.push(t)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(n){let o=n.slice(0,n.length-1),s=n[n.length-1],c=[];for(let n=0,l=s.length;n<l;n++){let l=s[n],u=a[n],d,f=o[n];if(u.mode===mp.TRIANGLES||u.mode===mp.TRIANGLE_STRIP||u.mode===mp.TRIANGLE_FAN||u.mode===void 0){let e=i.isSkinnedMesh===!0,t=l.hasAttribute(`skinIndex`)&&l.hasAttribute(`skinWeight`);e&&t===!1&&console.warn(`THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled.`),d=e&&t?new Si(l,f):new G(l,f),d.isSkinnedMesh===!0&&d.normalizeSkinWeights()}else if(u.mode===mp.LINES)d=new ta(l,f);else if(u.mode===mp.LINE_STRIP)d=new Zi(l,f);else if(u.mode===mp.LINE_LOOP)d=new na(l,f);else if(u.mode===mp.POINTS)d=new ca(l,f);else throw Error(`THREE.GLTFLoader: Primitive mode unsupported: `+u.mode);Object.keys(d.geometry.morphAttributes).length>0&&Dp(d,i),d.name=t.createUniqueName(i.name||`mesh_`+e),Tp(d,i),u.extensions&&wp(r,d,u),t.assignFinalMaterial(d),c.push(d)}for(let n=0,r=c.length;n<r;n++)t.associations.set(c[n],{meshes:e,primitives:n});if(c.length===1)return i.extensions&&wp(r,c[0],i),c[0];let l=new U;i.extensions&&wp(r,l,i),t.associations.set(l,{meshes:e});for(let e=0,t=c.length;e<t;e++)l.add(c[e]);return l})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r)console.warn(`THREE.GLTFLoader: Missing camera parameters.`);else return n.type===`perspective`?t=new gs(It.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type===`orthographic`&&(t=new xs(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Tp(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let e=0,r=t.joints.length;e<r;e++)n.push(this._loadNodeShallow(t.joints[e]));return t.inverseBindMatrices===void 0?n.push(null):n.push(this.getDependency(`accessor`,t.inverseBindMatrices)),Promise.all(n).then(function(e){let n=e.pop(),r=e,i=[],a=[];for(let e=0,o=r.length;e<o;e++){let o=r[e];if(o){i.push(o);let t=new cn;n!==null&&t.fromArray(n.array,e*16),a.push(t)}else console.warn(`THREE.GLTFLoader: Joint "%s" could not be found.`,t.joints[e])}return new Di(i,a)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],i=r.name?r.name:`animation_`+e,a=[],o=[],s=[],c=[],l=[];for(let e=0,t=r.channels.length;e<t;e++){let t=r.channels[e],n=r.samplers[t.sampler],i=t.target,u=i.node,d=r.parameters===void 0?n.input:r.parameters[n.input],f=r.parameters===void 0?n.output:r.parameters[n.output];i.node!==void 0&&(a.push(this.getDependency(`node`,u)),o.push(this.getDependency(`accessor`,d)),s.push(this.getDependency(`accessor`,f)),c.push(n),l.push(i))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(s),Promise.all(c),Promise.all(l)]).then(function(e){let t=e[0],a=e[1],o=e[2],s=e[3],c=e[4],l=[];for(let e=0,r=t.length;e<r;e++){let r=t[e],i=a[e],u=o[e],d=s[e],f=c[e];if(r===void 0)continue;r.updateMatrix&&r.updateMatrix();let p=n._createAnimationTracks(r,i,u,d,f);if(p)for(let e=0;e<p.length;e++)l.push(p[e])}let u=new Wo(i,void 0,l);return Tp(u,r),u})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency(`mesh`,r.mesh).then(function(e){let t=n._getNodeRef(n.meshCache,r.mesh,e);return r.weights!==void 0&&t.traverse(function(e){if(e.isMesh)for(let t=0,n=r.weights.length;t<n;t++)e.morphTargetInfluences[t]=r.weights[t]}),t})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],i=n._loadNodeShallow(e),a=[],o=r.children||[];for(let e=0,t=o.length;e<t;e++)a.push(n.getDependency(`node`,o[e]));let s=r.skin===void 0?Promise.resolve(null):n.getDependency(`skin`,r.skin);return Promise.all([i,Promise.all(a),s]).then(function(e){let t=e[0],n=e[1],r=e[2];r!==null&&t.traverse(function(e){e.isSkinnedMesh&&e.bind(r,Mp)});for(let e=0,r=n.length;e<r;e++)t.add(n[e]);if(t.userData.pivot!==void 0&&n.length>0){let e=t.userData.pivot,r=n[0];t.pivot=new H().fromArray(e),t.position.x-=e[0],t.position.y-=e[1],t.position.z-=e[2],r.position.set(0,0,0),delete t.userData.pivot}return t})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let i=t.nodes[e],a=i.name?r.createUniqueName(i.name):``,o=[],s=r._invokeOne(function(t){return t.createNodeMesh&&t.createNodeMesh(e)});return s&&o.push(s),i.camera!==void 0&&o.push(r.getDependency(`camera`,i.camera).then(function(e){return r._getNodeRef(r.cameraCache,i.camera,e)})),r._invokeAll(function(t){return t.createNodeAttachment&&t.createNodeAttachment(e)}).forEach(function(e){o.push(e)}),this.nodeCache[e]=Promise.all(o).then(function(t){let o;if(o=i.isBone===!0?new Ci:t.length>1?new U:t.length===1?t[0]:new Fn,o!==t[0])for(let e=0,n=t.length;e<n;e++)o.add(t[e]);if(i.name&&(o.userData.name=i.name,o.name=a),Tp(o,i),i.extensions&&wp(n,o,i),i.matrix!==void 0){let e=new cn;e.fromArray(i.matrix),o.applyMatrix4(e)}else i.translation!==void 0&&o.position.fromArray(i.translation),i.rotation!==void 0&&o.quaternion.fromArray(i.rotation),i.scale!==void 0&&o.scale.fromArray(i.scale);if(!r.associations.has(o))r.associations.set(o,{});else if(i.mesh!==void 0&&r.meshCache.refs[i.mesh]>1){let e=r.associations.get(o);r.associations.set(o,{...e})}return r.associations.get(o).nodes=e,o}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,i=new U;n.name&&(i.name=r.createUniqueName(n.name)),Tp(i,n),n.extensions&&wp(t,i,n);let a=n.nodes||[],o=[];for(let e=0,t=a.length;e<t;e++)o.push(r.getDependency(`node`,a[e]));return Promise.all(o).then(function(e){for(let t=0,n=e.length;t<n;t++){let n=e[t];n.parent===null?i.add(n):i.add(Nf(n))}return r.associations=(e=>{let t=new Map;for(let[e,n]of r.associations)(e instanceof qr||e instanceof tn)&&t.set(e,n);return e.traverse(e=>{let n=r.associations.get(e);n!=null&&t.set(e,n)}),t})(i),i})}_createAnimationTracks(e,t,n,r,i){let a=[],o=e.name?e.name:e.uuid,s=[];function c(e){e.morphTargetInfluences&&s.push(e.name?e.name:e.uuid)}bp[i.path]===bp.weights?(c(e),e.isGroup&&e.children.forEach(c)):s.push(o);let l;switch(bp[i.path]){case bp.weights:l=zo;break;case bp.rotation:l=Vo;break;case bp.translation:case bp.scale:l=Uo;break;default:switch(n.itemSize){case 1:l=zo;break;default:l=Uo}}let u=r.interpolation===void 0?z:xp[r.interpolation],d=this._getArrayFromAccessor(n);for(let e=0,n=s.length;e<n;e++){let n=new l(s[e]+`.`+bp[i.path],t.array,d,u);r.interpolation===`CUBICSPLINE`&&this._createCubicSplineTrackInterpolant(n),a.push(n)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let e=Ap(t.constructor),n=new Float32Array(t.length);for(let r=0,i=t.length;r<i;r++)n[r]=t[r]*e;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(e){return new(this instanceof Vo?pp:dp)(this.times,this.values,this.getValueSize()/3,e)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Pp(e,t,n){let r=t.attributes,i=new ir;if(r.POSITION!==void 0){let e=n.json.accessors[r.POSITION],t=e.min,a=e.max;if(t!==void 0&&a!==void 0){if(i.set(new H(t[0],t[1],t[2]),new H(a[0],a[1],a[2])),e.normalized){let t=Ap(hp[e.componentType]);i.min.multiplyScalar(t),i.max.multiplyScalar(t)}}else{console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`);return}}else return;let a=t.targets;if(a!==void 0){let e=new H,t=new H;for(let r=0,i=a.length;r<i;r++){let i=a[r];if(i.POSITION!==void 0){let r=n.json.accessors[i.POSITION],a=r.min,o=r.max;if(a!==void 0&&o!==void 0){if(t.setX(Math.max(Math.abs(a[0]),Math.abs(o[0]))),t.setY(Math.max(Math.abs(a[1]),Math.abs(o[1]))),t.setZ(Math.max(Math.abs(a[2]),Math.abs(o[2]))),r.normalized){let e=Ap(hp[r.componentType]);t.multiplyScalar(e)}e.max(t)}else console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`)}}i.expandByVector(e)}e.boundingBox=i;let o=new kr;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,e.boundingSphere=o}function Fp(e,t,n){let r=t.attributes,i=[];function a(t,r){return n.getDependency(`accessor`,t).then(function(t){e.setAttribute(r,t)})}for(let t in r){let n=yp[t]||t.toLowerCase();n in e.attributes||i.push(a(r[t],n))}if(t.indices!==void 0&&!e.index){let r=n.getDependency(`accessor`,t.indices).then(function(t){e.setIndex(t)});i.push(r)}return Gt.workingColorSpace!==`srgb-linear`&&`COLOR_0`in r&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Gt.workingColorSpace}" not supported.`),Tp(e,t),Pp(e,t,n),Promise.all(i).then(function(){return t.targets===void 0?e:Ep(e,t.targets,n)})}function Ip(e){return()=>{e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Lp(e,t=e){let n=document.createElement(`canvas`);return n.width=e,n.height=t,[n,n.getContext(`2d`)]}var Rp=8;function zp(e){Rp=e}function Bp(e,t,n=!0){let r=new da(e);return r.wrapS=r.wrapT=s,r.repeat.set(1/t,1/t),r.anisotropy=Rp,n&&(r.colorSpace=We),r}function Vp(e,t,n,r,i,a=1){let o=e.getImageData(0,0,t,n),s=o.data;for(let e=0;e<s.length;e+=4){let t=(i()-.5)*r;s[e]+=t,s[e+1]+=t,s[e+2]+=t,s[e+3]=255*a}e.putImageData(o,0,0)}var Hp=(e,t,n)=>`hsl(${e},${t}%,${n}%)`;function Up(){let e=2048,t=2.4,n=e/t,[r,i]=Lp(e),[a,o]=Lp(512),s=Ip(7),c=.2*n,l=1.2*n;for(let t=0;t<e/c;t++){let n=s()*l;for(let r=-n;r<e;r+=l){let e=48+s()*9,n=30+s()*6,a=34+s()*10;i.fillStyle=Hp(n,a,e),i.fillRect(r,t*c,l,c);for(let o=0;o<46;o++){let o=t*c+s()*c;i.strokeStyle=`hsla(${n-4},${a+8}%,${e-10-s()*14}%,${.08+s()*.16})`,i.lineWidth=.6+s()*2.2,i.beginPath(),i.moveTo(r,o);let u=2+s()*4,d=.002+s()*.01,f=s()*6;for(let e=0;e<=l;e+=24)i.lineTo(r+e,o+Math.sin(e*d+f)*u);i.stroke()}if(s()<.25){let a=r+s()*l,o=t*c+c*(.3+s()*.4),u=i.createRadialGradient(a,o,0,a,o,10+s()*10);u.addColorStop(0,`hsla(${n-6},50%,${e-22}%,0.6)`),u.addColorStop(1,`transparent`),i.fillStyle=u,i.beginPath(),i.ellipse(a,o,26,8,0,0,7),i.fill()}i.fillStyle=`rgba(40,25,12,0.55)`,i.fillRect(r,t*c,2,c)}i.fillStyle=`rgba(40,25,12,0.6)`,i.fillRect(0,t*c,e,2)}return o.fillStyle=`#8a8a8a`,o.fillRect(0,0,512,512),Vp(o,512,512,40,s),{map:Bp(r,t),rough:Bp(a,t,!1)}}function Wp(){let e=1024,[t,n]=Lp(e),r=Ip(11);for(let t=0;t<e/256;t++){let i=t%2?256:0;for(let a=-i;a<e;a+=512){n.fillStyle=Hp(210,4,26+r()*4),n.fillRect(a,t*256,512,256);for(let e=0;e<140;e++)n.fillStyle=`rgba(${r()<.5?`255,255,255`:`0,0,0`},${.02+r()*.04})`,n.beginPath(),n.ellipse(a+r()*512,t*256+r()*256,6+r()*30,3+r()*12,r()*3,0,7),n.fill()}}Vp(n,e,e,10,r),n.fillStyle=`rgba(120,123,126,0.9)`;for(let t=0;t<=e/256;t++){n.fillRect(0,t*256-1.5,e,3);let r=t%2?256:0;for(let i=-r;i<e;i+=512)n.fillRect(i-1.5,t*256,3,256)}return Bp(t,2.4)}function Gp(){let e=1024,[t,n]=Lp(e),r=Ip(5);for(let t=0;t<e/256;t++)for(let i=0;i<e;i+=512){n.fillStyle=Hp(36,14+r()*4,76+r()*4),n.fillRect(i,t*256,512,256);for(let e=0;e<30;e++)n.fillStyle=`rgba(255,255,255,${r()*.05})`,n.fillRect(i+r()*512,t*256+r()*256,40+r()*80,2+r()*6)}Vp(n,e,e,6,r),n.fillStyle=`rgba(205,198,188,1)`;for(let t=0;t<=e/256;t++)n.fillRect(0,t*256-1.5,e,3);for(let t=0;t<=e;t+=512)n.fillRect(t-1.5,0,3,e);return Bp(t,1.2)}function Kp(){let e=1024,[t,n]=Lp(e),r=Ip(3);n.fillStyle=`#d8cfc6`,n.fillRect(0,0,e,e);let i=204.8;for(let t=0;t*65.70666666666666<e;t++){let a=t%2?i/2:0;for(let o=-a;o<e;o+=215.04000000000002)n.fillStyle=Hp(8+r()*6,52+r()*12,40+r()*8),n.fillRect(o,t*65.70666666666666,i,55.46666666666667)}return Vp(n,e,e,18,r),Bp(t,1.2)}function qp(){let[e,t]=Lp(512),n=Ip(9);return t.fillStyle=`#ffffff`,t.fillRect(0,0,512,512),Vp(t,512,512,7,n),Bp(e,1.5)}function Jp(e=`hsl(30,4%,56%)`,t=21){let n=1.2,r=512/n,[i,a]=Lp(512),o=Ip(t);for(let t=0;t<512;t+=.6*r)for(let n=0;n<512;n+=.6*r)a.fillStyle=e,a.fillRect(n,t,.6*r,.6*r),a.fillStyle=`rgba(0,0,0,${o()*.06})`,a.fillRect(n,t,.6*r,.6*r);Vp(a,512,512,14,o),a.fillStyle=`rgba(60,60,60,0.5)`;for(let e=0;e<=512;e+=.6*r)a.fillRect(0,e-1,512,2),a.fillRect(e-1,0,2,512);return Bp(i,n)}function Yp(){let[e,t]=Lp(512),n=Ip(17);t.fillStyle=`#9a9a9a`,t.fillRect(0,0,512,512);for(let e=0;e<220;e++){let e=n()*512;t.strokeStyle=`rgba(${n()<.5?255:0},${n()<.5?255:0},${n()<.5?255:0},0)`,t.strokeStyle=`rgba(0,0,0,${.04+n()*.12})`,t.lineWidth=.5+n()*2,t.beginPath(),t.moveTo(0,e);let r=.005+n()*.02,i=2+n()*6,a=n()*6;for(let n=0;n<=512;n+=16)t.lineTo(n,e+Math.sin(n*r+a)*i);t.stroke()}let r=t.getImageData(0,0,512,512);for(let e=0;e<r.data.length;e+=4)for(let t=0;t<3;t++)r.data[e+t]=Math.min(255,r.data[e+t]*1.6+30);return t.putImageData(r,0,0),Bp(e,.8)}function Xp(){let[e,t]=Lp(256),n=Ip(23);t.fillStyle=`#ffffff`,t.fillRect(0,0,256,256);for(let e=0;e<256;e+=2)t.fillStyle=`rgba(0,0,0,${.03+n()*.05})`,t.fillRect(0,e,256,1);for(let e=0;e<256;e+=2)t.fillStyle=`rgba(0,0,0,${.02+n()*.04})`,t.fillRect(e,0,1,256);return Vp(t,256,256,16,n),Bp(e,.12)}function Zp(){let[e,t]=Lp(512),n=Ip(31);t.fillStyle=`#ffffff`,t.fillRect(0,0,512,512),t.strokeStyle=`rgba(0,0,0,0.18)`,t.lineWidth=10,t.strokeRect(24,24,464,464),t.lineWidth=3,t.strokeRect(48,48,416,416);for(let e=0;e<9;e++)t.strokeStyle=`rgba(0,0,0,${.06+n()*.06})`,t.beginPath(),t.moveTo(48,80+e*44),t.lineTo(464,80+e*44),t.stroke();Vp(t,512,512,30,n);let r=new da(e);return r.colorSpace=We,r.anisotropy=Rp,r}function Qp(){let[e,t]=Lp(512),n=Ip(41);t.fillStyle=`#6e8a4c`,t.fillRect(0,0,512,512);for(let e=0;e<4e3;e++)t.fillStyle=`hsla(${80+n()*30},${30+n()*20}%,${28+n()*20}%,0.5)`,t.fillRect(n()*512,n()*512,2,2+n()*4);return Bp(e,6)}function $p(){let[e,t]=Lp(512),n=Ip(51);t.fillStyle=`#c99a6d`,t.fillRect(0,0,512,512);for(let e=0;e<160;e++){let e=n()*512;t.strokeStyle=`rgba(70,35,15,${.05+n()*.18})`,t.lineWidth=.6+n()*2.4,t.beginPath(),t.moveTo(e,0);let r=.004+n()*.012,i=2+n()*7,a=n()*6;for(let n=0;n<=512;n+=16)t.lineTo(e+Math.sin(n*r+a)*i,n);t.stroke()}return Bp(e,1)}function em(){let[e,t]=Lp(256),n=Ip(61);t.fillStyle=`#9a9a98`,t.fillRect(0,0,256,256);for(let e=0;e<2600;e++){let e=n();t.fillStyle=e<.45?`rgba(40,40,42,0.8)`:e<.8?`rgba(235,235,232,0.75)`:`rgba(120,118,115,0.8)`,t.fillRect(n()*256,n()*256,1+n()*2.5,1+n()*2.5)}return Bp(e,.4)}function tm(){let[e,t]=Lp(512),n=Ip(71);for(let e=0;e<4;e++)for(let r=0;r<512;r+=256){t.fillStyle=Hp(210,3,30+n()*5),t.fillRect(r,e*128,256,128);for(let i=0;i<25;i++)t.fillStyle=`rgba(255,255,255,${n()*.05})`,t.fillRect(r+n()*256,e*128+n()*128,30+n()*60,1+n()*3)}Vp(t,512,512,8,n),t.fillStyle=`rgba(70,72,75,1)`;for(let e=0;e<=4;e++)t.fillRect(0,e*128-1,512,2);for(let e=0;e<=512;e+=256)t.fillRect(e-1,0,2,512);return Bp(e,1.2)}function nm(){let e=2048,t=1024,[n,r]=Lp(e,t),[i,a]=Lp(800,400),o=a.createImageData(800,400),s=o.data,c=Ip(83),l=(e,t)=>{let n=Math.imul(e,374761393)^Math.imul(t,668265263);return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967295},u=(e,t)=>{let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r,o=i*i*(3-2*i),s=a*a*(3-2*a),c=l(n,r),u=l(n,r+1);return(c+(l(n+1,r)-c)*o)*(1-s)+(u+(l(n+1,r+1)-u)*o)*s},d=[[208,189,160],[220,204,180],[230,217,197],[238,228,212],[244,237,225]];for(let e=0;e<400;e++)for(let t=0;t<800;t++){let n=t/800*3.2,r=e/400*1.6,i=r+.05*(u(n*.9,r*1.6)-.5)+.012*(u(n*4,r*7)-.5),a=.42*u(n*.7+9,i*11)+.27*u(n*1.7+3,i*27+5)+.17*u(n*5,i*70+1)+.14*u(n*9+7,i*9+2);a=Math.max(0,Math.min(.9999,(a-.22)/.56))*4;let o=Math.floor(a),l=a-o,f=(e*800+t)*4,p=1+(c()-.5)*.022;for(let e=0;e<3;e++)s[f+e]=(d[o][e]+(d[o+1][e]-d[o][e])*l)*p;s[f+3]=255}a.putImageData(o,0,0),r.imageSmoothingQuality=`high`,r.drawImage(i,0,0,e,t);for(let n=0;n<90;n++){let n=c()*t,i=c()*e,a=8+c()*34,o=60+c()*420;for(let e=0;e<a;e++)r.fillStyle=c()<.8?`rgba(142,117,84,${.1+c()*.24})`:`rgba(250,245,234,0.4)`,r.beginPath(),r.ellipse(i+(c()-.5)*o,n+(c()-.5)*9,1.5+c()*c()*11,.7+c()*1.7,(c()-.5)*.15,0,7),r.fill()}let f=Bp(n,1);return f.repeat.set(1/3.2,1/1.6),f}function rm(){let e=1024,t=.04,n=16*Math.SQRT2*t,[r,i]=Lp(e),a=i.createImageData(e,e),o=a.data,s=(e,t)=>(e%t+t)%t,c=(e,t)=>{let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)};for(let r=0;r<e;r++)for(let i=0;i<e;i++){let a=(i+.5)/e*n,l=(r+.5)/e*n,u=(a+l)/Math.SQRT2/t,d=(l-a)/Math.SQRT2/t,f=Math.floor(u),p=Math.floor(d),m=s(f-p,8),h=m<4,g=h?m:7-m,_=h?f-g:f,v=h?p:p-g,y=h?u-_:d-v,b=h?d-v:u-_,x=Math.min(y,4-y,b,1-b)*t,S=_+(h?2:.5),C=v+(h?.5:2),w=c(Math.round(s((S-C)*t/Math.SQRT2+1e-4,n)*500),Math.round(s((S+C)*t/Math.SQRT2+1e-4,n)*500)),T=x<9e-4?.8:x<.0022?.955:.985+(w-.5)*.05,E=(r*e+i)*4;o[E]=242*T,o[E+1]=237*T,o[E+2]=229*T,o[E+3]=255}return i.putImageData(a,0,0),Bp(r,n)}function im(){let e=1024,[t,n]=Lp(e),r=Ip(97);n.fillStyle=`#e3ddd4`,n.fillRect(0,0,e,e);for(let t=0;t<260;t++){let t=r()*e,i=r()*e,a=40+r()*150,o=n.createRadialGradient(t,i,0,t,i,a);o.addColorStop(0,r()<.5?`rgba(198,190,180,0.10)`:`rgba(247,243,237,0.13)`),o.addColorStop(1,`rgba(225,219,210,0)`),n.fillStyle=o,n.fillRect(t-a,i-a,2*a,2*a)}for(let t=0;t<26;t++){let t=r()*e,i=r()*e,a=r()*6.3;n.strokeStyle=`rgba(150,141,131,${.12+r()*.25})`,n.lineWidth=.6+r()*1.6,n.beginPath(),n.moveTo(t,i);for(let e=0;e<40;e++)a+=(r()-.5)*.5,t+=Math.cos(a)*14,i+=Math.sin(a)*14,n.lineTo(t,i);n.stroke()}return Vp(n,e,e,6,r),Bp(t,1.6)}var am=[];function om(e){return am.push(e),e}var sm=null;function cm(){if(sm)return sm;let e=Up(),t=qp(),n=e=>om(new K(e));return sm={paint:n({color:`#e9e7e2`,map:t,roughness:.92,envMapIntensity:.6}),paintShade:n({color:`#cfcac2`,map:t,roughness:.92,envMapIntensity:.45}),ceiling:n({color:`#f5f5f3`,roughness:.95,shadowSide:0}),laminate:n({color:`#f4ece2`,map:e.map,roughnessMap:e.rough,roughness:.8,envMapIntensity:.45}),tile:n({color:`#ffffff`,map:Wp(),roughness:.28,envMapIntensity:1}),bathTile:n({color:`#ffffff`,map:Gp(),roughness:.22}),brick:n({color:`#ffffff`,map:Kp(),roughness:.9}),corridorPaint:n({color:`#ddd5c8`,roughness:.9}),balcony:n({color:`#ffffff`,map:Jp(),roughness:.8}),bldgFloor:n({color:`#ffffff`,map:Jp(`hsl(38,22%,78%)`,5),roughness:.4}),cutTop:n({color:`#6b6662`,roughness:.9}),frame:n({color:`#f0f0ee`,roughness:.35}),frameDark:n({color:`#3a3b3d`,roughness:.45,metalness:.3}),glass:om(new ho({color:`#dcebf2`,roughness:.03,metalness:0,transparent:!0,opacity:.16,envMapIntensity:1.4,depthWrite:!1,side:2})),frosted:om(new ho({color:`#f4f6f6`,roughness:.6,transparent:!0,opacity:.72,side:2})),doorWhite:n({color:`#f3f2ee`,roughness:.4}),entrance:n({color:`#4b3427`,roughness:.55,metalness:.15}),doorWood:n({color:`#7a4e2d`,map:$p(),roughness:.45}),granite:n({color:`#ffffff`,map:em(),roughness:.35}),soffit:n({color:`#b35a43`,roughness:.9}),showerDark:n({color:`#ffffff`,map:tm(),roughness:.3}),handleDark:n({color:`#55585c`,roughness:.35,metalness:.7}),chrome:n({color:`#e8e8e8`,roughness:.12,metalness:1}),baseWood:n({color:`#b78f62`,roughness:.6}),baseWhite:n({color:`#f1f1ef`,roughness:.5}),gloss:n({color:`#f7f7f5`,roughness:.12}),counter:n({color:`#e9e7e2`,roughness:.3}),splash:n({color:`#3d3734`,roughness:.35}),sinkBlue:n({color:`#1d6a99`,roughness:.3}),blackGlass:n({color:`#111214`,roughness:.08}),ceramic:n({color:`#fbfbfb`,roughness:.15}),mirror:n({color:`#c8d2d8`,roughness:.02,metalness:1}),metalBlack:n({color:`#1e1f21`,roughness:.5,metalness:.6}),radiator:n({color:`#f4f4f2`,roughness:.4}),concrete:n({color:`#a7a39c`,roughness:.95}),bulb:n({color:`#ffffff`,emissive:`#fff4dc`,emissiveIntensity:2.2}),cap:new $r({color:`#2a2a2c`}),capWin:new $r({color:`#8fc3dd`}),shadowOnly:new $r({colorWrite:!1,depthWrite:!1}),grass:new K({color:`#ffffff`,map:Qp(),roughness:1}),wood:Yp(),fabric:Xp(),rug:Zp()},sm}var lm=new Map;function um(e){let t=lm.get(e);return t||(t=e.clone(),lm.set(e,t)),t}function dm(e){let t=e.attributes.position,n=e.attributes.normal,r=new Float32Array(t.count*2);for(let e=0;e<t.count;e++){let i=Math.abs(n.getX(e)),a=Math.abs(n.getY(e)),o=t.getX(e),s=t.getY(e),c=t.getZ(e);a>.5?(r[e*2]=o,r[e*2+1]=-c):i>.5?(r[e*2]=c,r[e*2+1]=s):(r[e*2]=o,r[e*2+1]=s)}return e.setAttribute(`uv`,new Sr(r,2)),e}function fm(e,t,n,r,i,a){let o=new ha(Math.max(t-e,1e-4),Math.max(r-n,1e-4),Math.max(a-i,1e-4));return o.translate((e+t)/2,(n+r)/2,(i+a)/2),dm(o)}var pm=new H;function mm(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;pm.copy(t),pm[r]=0,pm.normalize();let l=.5*o/(o+s),u=1-pm.angleTo(e)/c;return Math.sign(pm[n])===1?u*l:s/(o+s)+l+l*(1-u)}var hm=class e extends ha{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new H,c=new H,l=new H(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new H,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=mm(m,c,`z`,`y`,i,n),f[a+1]=1-mm(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-mm(m,c,`z`,`y`,i,n),f[a+1]=1-mm(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-mm(m,c,`x`,`z`,i,e),f[a+1]=mm(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-mm(m,c,`x`,`z`,i,e),f[a+1]=1-mm(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-mm(m,c,`x`,`y`,i,e),f[a+1]=1-mm(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=mm(m,c,`x`,`y`,i,e),f[a+1]=1-mm(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}};function gm(e){let t=e.attributes.position,n=e.attributes.normal,r=new Float32Array(t.count*2);for(let e=0;e<t.count;e++){let i=Math.abs(n.getX(e)),a=Math.abs(n.getY(e)),o=t.getX(e),s=t.getY(e),c=t.getZ(e);a>.5?(r[e*2]=o,r[e*2+1]=-c):i>.5?(r[e*2]=c,r[e*2+1]=s):(r[e*2]=o,r[e*2+1]=s)}return e.setAttribute(`uv`,new Sr(r,2)),e}function _m(e,t,n,r,i=0,a=0,o=0,s=0){let c=s>0?new hm(e,t,n,2,Math.min(s,e/2-1e-4,t/2-1e-4,n/2-1e-4)):new ha(e,t,n);gm(c);let l=new G(c,r);return l.position.set(i,a,o),l.castShadow=!0,l.receiveShadow=!0,l}function Y(e,t,n,r,i,a,o,s=0){return _m(e,t,n,r,i,a+t/2,o,s)}function X(e,t,n,r=0,i=0,a=0,o=20,s=e){let c=new G(new _a(e,s,t,o),n);return c.position.set(r,i,a),c.castShadow=!0,c.receiveShadow=!0,c}function vm(e,t=!0,n=!0){return e.traverse(e=>{e.isMesh&&(e.castShadow=t,e.receiveShadow=n)}),e}function ym(e){let t=cm(),n=new U,{w:r,d:i}=e,a=i/2,o=um(t.gloss),s=um(t.counter);n.add(Y(r,.1,i-.07,um(t.splash),0,0,-.035)),n.add(Y(r,.77,i-.03,o,0,.1,-.015));let c=Math.max(1,Math.round(r/.6)),l=r/c,u=!!e.opts?.duzen;if(u){let e=r/2;for(let i of[`kapak`,`kapak`,`kapak`,`cekmece`,`firin`,`son`]){let s=i===`son`?e+r/2:.6,c=e-s/2;e-=s;let l=(e,t,r=o)=>n.add(Y(s-.004,t,.018,r,c,e,a-.009));if(i===`cekmece`)l(.102,.33),l(.458,.186),l(.648,.186),n.add(Y(s-.004,.026,.004,t.metalBlack,c,.432,a-.02));else if(i===`firin`){l(.102,.13),l(.236,.592,t.blackGlass),n.add(Y(.44,.014,.014,t.chrome,c,.715,a+.03));for(let e of[-.19,.19])n.add(Y(.012,.012,.036,t.chrome,c+e,.716,a+.016))}else l(.102,.73)}n.add(Y(r-.002,.028,.004,t.metalBlack,0,.838,a-.02))}else for(let e=0;e<c;e++){let t=-r/2+l*(e+.5);if(e%3==1){let e=[.18,.28,.28],r=.1;for(let i of e)n.add(Y(l-.004,i-.004,.018,o,t,r+.002,a-.009)),r+=i}else n.add(Y(l-.004,.76,.018,o,t,.105,a-.009))}n.add(Y(r+.01,.04,i+.02,s,0,.87,.01));let d=e.opts?.sink??-r/4;n.add(Y(.8,.012,.5,t.sinkBlue,d,.91,0)),n.add(Y(.42,.004,.38,new K({color:`#134c6e`,roughness:.4}),d-.12,.922,0));let f=new U;f.add(X(.02,.3,t.chrome,0,.15,0));let p=X(.012,.22,t.chrome,0,.3,.1);p.rotation.x=Math.PI/2,f.add(p),f.position.set(d+.2,.91,-i/2+.1),n.add(f);let m=e.opts?.hob??r/4;n.add(Y(.58,.006,.5,t.blackGlass,m,.91,0)),n.add(Y(r,.62,.012,t.splash,0,.91,-i/2+.006));let h=.35;if(u){let e=-i/2,a=r/2,o=r=>{let i=a-r/2;a-=r,n.add(Y(r-.001,.75,.32999999999999996,t.gloss,i,1.5,e+.32999999999999996/2)),n.add(Y(r-.004,.746,.018,t.gloss,i,1.502,e+h-.009))};for(let e=0;e<4;e++)o(.6);let s=a-.3;return a-=.6,n.add(Y(.6,.78,.0125,t.splash,s,1.5,e+.00625)),n.add(Y(.59,.075,.29,t.chrome,s,1.6,e+.145)),n.add(Y(.26,.58,.24,t.chrome,s,1.67,e+.12)),o(a+r/2),n.add(Y(r,.12,.37,t.gloss,0,2.25,e+.37/2)),n}n.add(Y(r,.75,.32999999999999996,t.gloss,0,1.53,-i/2+.32999999999999996/2));for(let e=0;e<c;e++){let a=-r/2+l*(e+.5);n.add(Y(l-.004,.746,.018,t.gloss,a,1.532,-i/2+h-.009))}let g=(e.opts?.ceil??2.7)-2.28;return g>.01&&n.add(Y(r,g,.39999999999999997,t.paint,0,2.28,-i/2+.39999999999999997/2)),n}function bm(e){let t=cm(),n=new U,r=um(t.gloss);return n.add(Y(e.w,e.h,e.d-.02,r,0,0,-.01)),n.add(Y(e.w-.004,1.3,.018,r,0,.1,e.d/2-.009)),n.add(Y(e.w-.004,e.h-1.42,.018,r,0,1.41,e.d/2-.009)),n}function xm(e){let t=cm(),n=new U;n.add(Y(e.w,e.h,e.d-.02,t.doorWhite,0,0,-.01));let r=Math.max(1,Math.round(e.w/.5)),i=e.w/r;for(let a=0;a<r;a++){let r=-e.w/2+i*(a+.5);n.add(Y(i-.004,e.h-.06,.02,t.doorWhite,r,.03,e.d/2-.01));let o=a%2==0?r+i/2-.05:r-i/2+.05;n.add(Y(.02,.18,.015,t.metalBlack,o,1,e.d/2+.008)),n.add(Y(.02,.18,.015,t.metalBlack,o,1.75,e.d/2+.008))}return n}var Sm=null;function Cm(e,t,n,r,i=`#fbfbf8`){let a=cm();Sm??={front:new K({color:`#fbfbf8`,roughness:.3,metalness:.05}),dark:new K({color:`#a9a9a4`,roughness:.7}),head:new K({color:`#ffffff`,roughness:.25})};let o=i===`#fbfbf8`?Sm.front:new K({color:i,roughness:.3,metalness:.05}),{dark:s,head:c}=Sm,l=new U,u=Math.min(.03,n*.3),d=Math.max(.04,n-u),f=-n/2+u,p=f+d/2;l.add(Y(e-.01,t*.94,.012,s,0,t*.03,f+.006));let m=Math.max(4,Math.round(e/.05)),h=e/m;for(let n=0;n<m;n++)l.add(Y(h*.7,t*.95,d-.014,o,-e/2+h*(n+.5),t*.025,p+.007,.006));l.add(Y(e,.014,d,o,0,t-.014,p)),l.add(Y(e-.03,.003,d-.024,s,0,t-.0015,p)),l.add(Y(.008,t,d,o,-e/2+.004,0,p)),l.add(Y(.008,t,d,o,e/2-.004,0,p));let g=.045;for(let t of[1,-1]){let n=t*(e/2+.035),i=X(.009,.045,a.chrome,t*(e/2+.017),g,p,12);i.rotation.z=Math.PI/2,l.add(i),l.add(X(.013,.05,a.chrome,n,g,p,14)),t===1?(l.add(X(.026,.07,c,n,.105,p,24)),l.add(X(.027,.012,s,n,.075,p,24))):l.add(X(.012,.03,c,n,.08,p,14)),l.add(X(.0085,r+g,c,n,(g-r)/2,p,12)),l.add(X(.022,.006,c,n,-r+.003,p,16))}return l}function wm(e){return Cm(e.w,e.h,e.d,e.elev??.12)}function Tm(e){let t=cm(),n=new U;n.add(Y(e.w,.42,e.d-.02,um(t.gloss),0,.43,-.01,.006)),n.add(Y(e.w,.045,e.d,um(t.ceramic),0,.85,0,.01));let r=new G(new _a(.17,.17,.004,32),new K({color:`#e9ecee`,roughness:.1}));r.scale.set(1.4,1,.9),r.position.set(0,.897,.03),n.add(r);let i=new U;i.add(X(.018,.16,t.chrome,0,.08,0));let a=X(.01,.1,t.chrome,0,.15,.05);return a.rotation.x=Math.PI/2,i.add(a),i.position.set(0,.895,-e.d/2+.07),n.add(i),n.add(Y(e.w+.1,.8,.012,t.mirror,0,1.12,-e.d/2+.006)),n}function Em(e){let t=cm(),n=new U,r=new G(new _a(.18,.15,.3,32),t.ceramic);r.scale.set(1,1,1.45),r.position.set(0,.28,.03),r.castShadow=r.receiveShadow=!0,n.add(r),n.add(Y(.36,.3,.12,t.ceramic,0,.14,-e.d/2+.06,.03));let i=new G(new _a(.185,.185,.025,32),t.ceramic);return i.scale.set(1,1,1.45),i.position.set(0,.44,.03),i.castShadow=!0,n.add(i),n.add(Y(.25,.16,.012,new K({color:`#8a8d90`,roughness:.3,metalness:.6}),0,.98,-e.d/2+.006)),n}function Dm(e){let t=cm(),n=new U,r=Math.max(.6,e.w-.55),i=_m(r,e.h,.008,t.glass,-e.w/2+r/2,e.h/2+.02,e.d/2-.01);i.castShadow=!1,n.add(i),n.add(Y(r,.02,.02,t.chrome,-e.w/2+r/2,e.h+.02,e.d/2-.01)),n.add(Y(.02,.02,e.d,t.chrome,-e.w/2+r,e.h+.02,0)),n.add(Y(e.w-.02,.006,e.d-.02,new K({color:`#2f3133`,roughness:.4}),0,0,0)),n.add(Y(.12,.004,.12,t.chrome,0,.006,0));let a=-e.d/2+.03;n.add(Y(.02,.8,.02,t.chrome,.1,1.15,a)),n.add(Y(.16,.06,.06,t.chrome,.1,1,a+.02));let o=X(.05,.03,t.chrome,.1,1.85,a+.07);if(o.rotation.x=Math.PI/2.4,n.add(o),e.opts?.dark){let r=(e.opts?.ceil??2.7)-.01;n.add(Y(e.w-.004,r,.01,t.showerDark,0,0,-e.d/2+.005));for(let i of[-1,1])n.add(Y(.01,r,e.d-.02,t.showerDark,i*(e.w/2-.005),0,0))}return n}function Om(e){let t=cm(),n=new U;n.add(Y(e.w,e.h,.012,t.radiator,0,0,-e.d/2+.006));for(let r of[-.12,0]){let i=X(.012,.06,t.chrome,r,e.h*.65,-e.d/2+.03);i.rotation.x=Math.PI/2,n.add(i),n.add(Y(.05,.012,.012,t.chrome,r,e.h*.65+.03,-e.d/2+.05))}let r=X(.025,.05,cm().ceramic,.16,e.h*.4,-e.d/2+.03);return r.rotation.x=Math.PI/2,n.add(r),n.add(Y(.08,.08,.012,t.radiator,-.2,e.h+.25,-e.d/2+.006)),n}function km(e){let t=cm(),n=new U;n.add(Y(e.w,e.h,e.d,t.radiator,0,0,0,.004));for(let r=0;r<4;r++)n.add(Y(e.w*.8,.006,.006,t.metalBlack,0,.025+r*.025,e.d/2+.002));return n}function Am(e){let t=cm(),n=new U,r=Math.min(e.w,.4),i=e.h*.55,a=e.h*.42,o=new K({color:`#1d2023`,roughness:.15});n.add(Y(r,a,e.d,t.radiator,0,0,0,.004)),n.add(Y(r*.7,a*.62,.004,o,0,a*.2,e.d/2+.002)),n.add(Y(r,i,e.d,t.radiator,0,a+e.h*.03,0,.004)),n.add(Y(r*.7,i*.66,.004,o,0,a+e.h*.03+i*.17,e.d/2+.002));for(let o of[a*.5,a+e.h*.03+i*.5])n.add(Y(.012,.03,.008,t.metalBlack,-r*.42,o,e.d/2+.004));return n}function jm(e){let t=new U;return t.add(Y(e.w,e.h,e.d,new K({color:`#141516`,roughness:.3}),0,0,0,.004)),t.add(Y(e.w*.75,e.h*.5,.003,new K({color:`#2b3c4a`,roughness:.05,emissive:`#0b1218`}),0,e.h*.38,e.d/2+.001)),t}function Mm(e){let t=cm(),n=new U,r=new K({color:`#c9ccce`,roughness:.35,metalness:.2});return n.add(Y(e.w,e.h,e.d-.02,r,0,0,-.01,.03)),n.add(Y(e.w*.96,e.h*.62,.012,t.radiator,0,e.h*.33,e.d/2-.016,.004)),n.add(Y(e.w*.82,.03,.05,t.metalBlack,0,.02,e.d/2-.05)),n}var Nm={kitchenRun:ym,tallUnit:bm,builtinWardrobe:xm,radiator:wm,vanity:Tm,wc:Em,shower:Dm,plumbing:Om,ventBox:km,elecPanel:Am,intercom:jm,acUnit:Mm};function Pm(e,t=2.7){let n={...e,opts:{...e.opts??{},ceil:t}},r=Nm[n.type],i=r?r(n):(()=>{let e=new U;return e.add(Y(n.w,n.h,n.d,cm().gloss,0,0,0)),e})();return i.position.set(n.x,n.elev??0,n.z),i.rotation.y=It.degToRad(n.rot),i.userData.fixtureId=n.id,i}function Fm(e,t=0,n=1/0){let r=e.index?e.toNonIndexed():e,i=r.getAttribute(`position`),a=r.getAttribute(`normal`),o=r.getAttribute(`uv`),s=Math.max(0,t),c=Math.min(i.count,t+n),l=Math.max(0,c-s),u=new Float32Array(l*3),d=new Float32Array(l*3),f=new Float32Array(l*2);for(let e=0;e<l;e++){let t=s+e;u[e*3]=i.getX(t),u[e*3+1]=i.getY(t),u[e*3+2]=i.getZ(t),a&&(d[e*3]=a.getX(t),d[e*3+1]=a.getY(t),d[e*3+2]=a.getZ(t)),o&&(f[e*2]=o.getX(t),f[e*2+1]=o.getY(t))}let p=new Lr;return p.setAttribute(`position`,new Sr(u,3)),p.setAttribute(`normal`,new Sr(d,3)),p.setAttribute(`uv`,new Sr(f,2)),a||p.computeVertexNormals(),p}function Im(e){for(let t of[`position`,`normal`,`uv`]){let n=e.getAttribute(t),r=n.itemSize,i=n.array;for(let e=0;e+2<n.count;e+=3)for(let t=0;t<r;t++){let n=(e+1)*r+t,a=(e+2)*r+t,o=i[n];i[n]=i[a],i[a]=o}}}function Lm(e,t=()=>!1,n=new Set){e.updateMatrixWorld(!0);let r=new cn().copy(e.matrixWorld).invert(),i=new Map,a=[],o=s=>{if(s!==e&&(n.has(s)||t(s)||!s.visible))return;for(let e of s.children)o(e);let c=s;if(!c.isMesh||c.isInstancedMesh||c.renderOrder!==0||(Array.isArray(c.material)?c.material:[c.material]).some(e=>!e||e.transparent||e.isShaderMaterial))return;let l=c.geometry;if(!l.getAttribute(`position`))return;let u=new cn().multiplyMatrices(r,c.matrixWorld),d=u.determinant()<0,f=[];if(Array.isArray(c.material)){if(!l.groups.length)return;for(let e of l.groups){let t=c.material[e.materialIndex??0];t&&f.push([Fm(l,e.start,e.count),t])}}else f.push([Fm(l),c.material]);for(let[e,t]of f){e.applyMatrix4(u),d&&Im(e);let n=`${t.uuid}|${+!!c.castShadow}${+!!c.receiveShadow}`,r=i.get(n);r||i.set(n,r={mat:t,cast:c.castShadow,recv:c.receiveShadow,geos:[]}),r.geos.push(e)}a.push(c)};o(e);for(let e of a)e.parent?.remove(e);for(let t of i.values()){let n=t.geos.length===1?t.geos[0]:Af(t.geos,!1);if(!n)continue;n.computeBoundingBox(),n.computeBoundingSphere();let r=new G(n,t.mat);r.castShadow=t.cast,r.receiveShadow=t.recv,e.add(r)}return{merged:a.length,meshes:i.size}}var Rm=[{id:`sofa`,label:`Kanepe / koltuk takımı`,w:2.2,d:.95,h:.85,color:`#6f7a80`,group:`Oturma`},{id:`cornerSofa`,label:`Köşe koltuk (L)`,w:2.8,d:1.8,h:.85,color:`#8c8f88`,group:`Oturma`},{id:`armchair`,label:`Berjer / tekli koltuk`,w:.85,d:.85,h:.8,color:`#b8916a`,group:`Oturma`},{id:`coffeeTable`,label:`Orta sehpa`,w:1.1,d:.6,h:.42,color:`#8a6a4a`,group:`Sehpa & masa`},{id:`sideTable`,label:`Yan sehpa`,w:.5,d:.5,h:.55,color:`#8a6a4a`,group:`Sehpa & masa`},{id:`diningTable`,label:`Yemek masası`,w:1.6,d:.9,h:.75,color:`#8a6a4a`,group:`Sehpa & masa`},{id:`roundTable`,label:`Yuvarlak masa`,w:1.1,d:1.1,h:.75,color:`#8a6a4a`,group:`Sehpa & masa`},{id:`chair`,label:`Sandalye`,w:.45,d:.52,h:.9,color:`#3e3e3e`,group:`Oturma`},{id:`desk`,label:`Çalışma masası`,w:1.2,d:.6,h:.75,color:`#e8e3da`,group:`Sehpa & masa`},{id:`officeChair`,label:`Çalışma sandalyesi`,w:.6,d:.6,h:1.05,color:`#2f2f2f`,group:`Oturma`},{id:`tvUnit`,label:`TV ünitesi`,w:1.8,d:.4,h:.5,color:`#e7e2da`,group:`Depolama`},{id:`tv`,label:`Televizyon (duvar)`,w:1.45,d:.06,h:.84,elev:.9,color:`#111111`,group:`Elektronik`},{id:`sideboard`,label:`Konsol / dresuar`,w:1.6,d:.45,h:.8,color:`#8a6a4a`,group:`Depolama`},{id:`bookshelf`,label:`Kitaplık`,w:.8,d:.3,h:1.9,color:`#e8e3da`,group:`Depolama`},{id:`wardrobe`,label:`Gardırop`,w:1.8,d:.6,h:2.2,color:`#efece6`,group:`Depolama`},{id:`dresser`,label:`Şifonyer`,w:1,d:.5,h:.9,color:`#efece6`,group:`Depolama`},{id:`nightstand`,label:`Komodin`,w:.5,d:.4,h:.5,color:`#8a6a4a`,group:`Yatak odası`},{id:`bedDouble`,label:`Çift kişilik yatak`,w:1.7,d:2.15,h:1,color:`#c9c2b8`,group:`Yatak odası`},{id:`bedSingle`,label:`Tek kişilik yatak`,w:1,d:2.05,h:.9,color:`#a9b9a4`,group:`Yatak odası`},{id:`rug`,label:`Halı`,w:2,d:3,h:.012,color:`#b9ab97`,group:`Dekor`},{id:`plant`,label:`Saksı bitki`,w:.5,d:.5,h:1.3,color:`#4f7a3a`,group:`Dekor`},{id:`floorLamp`,label:`Lambader`,w:.4,d:.4,h:1.65,color:`#d8cbb5`,group:`Dekor`},{id:`mirror`,label:`Boy aynası`,w:.6,d:.04,h:1.7,color:`#c9b79a`,group:`Dekor`},{id:`openCloset`,label:`Açık giyinme dolabı`,w:1.6,d:.6,h:2.3,color:`#d9c3a5`,group:`Depolama`},{id:`vanityTable`,label:`Makyaj masası (aynalı)`,w:.9,d:.45,h:1.45,color:`#efece6`,group:`Yatak odası`},{id:`pouf`,label:`Puf`,w:.45,d:.45,h:.42,color:`#c9b8a6`,group:`Oturma`},{id:`kitchenCounter`,label:`Mutfak tezgâhı (alt dolap)`,w:2.4,d:.6,h:.91,color:`#f7f7f5`,group:`Mutfak`},{id:`coffeeBar`,label:`Kahve köşesi (asma alt dolap + raflar)`,w:1.5,d:.4,h:2.2,color:`#efe9df`,group:`Mutfak`},{id:`kahveVitrin`,label:`Kahve köşesi (camlı vitrin + çekmeceli tezgâh)`,w:2.25,d:.45,h:2.25,color:`#7c675a`,group:`Mutfak`},{id:`kahveDolap`,label:`Kahve köşesi dolabı (160 cm, camlı + çekmeceli)`,w:1.609,d:.4,h:2.036,color:`#bcb2a8`,group:`Mutfak`},{id:`washer`,label:`Çamaşır / kurutma mak.`,w:.6,d:.6,h:.85,color:`#f4f4f4`,group:`Beyaz eşya`},{id:`fridge`,label:`Buzdolabı`,w:.7,d:.7,h:1.9,color:`#d9dbdd`,group:`Beyaz eşya`},{id:`uSofa`,label:`U koltuk`,w:3.75,d:2.55,h:.75,color:`#d8d4cc`,group:`Oturma`},{id:`diningSet`,label:`Yemek takımı (masa + 6 sandalye)`,w:2.2,d:1.5,h:.78,color:`#d9c7a6`,group:`Sehpa & masa`},{id:`glassTable`,label:`Cam sehpa (yuvarlak)`,w:.8,d:.8,h:.45,color:`#c9a35a`,group:`Sehpa & masa`},{id:`endTable`,label:`Yan sehpa (beyaz / meşe)`,w:.5,d:.4,h:.55,color:`#f2efe9`,group:`Sehpa & masa`},{id:`tvUnitArch`,label:`TV ünitesi (kemerli)`,w:2,d:.45,h:.55,color:`#f2efe9`,group:`Depolama`},{id:`tvWall`,label:`TV duvarı (ışıklı panel + çıta + konsol + raf)`,w:3.84,d:.42,h:2.6,color:`#be9375`,group:`Depolama`},{id:`wardrobeArch`,label:`Gardırop (kemerli)`,w:1,d:.58,h:2,color:`#f2efe9`,group:`Depolama`},{id:`cubeShelf`,label:`Küp raf (2×4)`,w:.77,d:.39,h:1.47,color:`#f4f4f2`,group:`Depolama`},{id:`shoeCabinet`,label:`Ayakkabılık`,w:.89,d:.3,h:1.27,color:`#f4f4f2`,group:`Depolama`},{id:`coatRack`,label:`Askılık (portmanto)`,w:1,d:.45,h:1.7,color:`#1e1f21`,group:`Depolama`},{id:`bedArch`,label:`Yatak (kemerli başlık)`,w:1.75,d:2.15,h:1.25,color:`#e9e0d3`,group:`Yatak odası`},{id:`headboardArch`,label:`Yatak başlığı (kemerli, duvara)`,w:3.1,d:.1,h:1.25,color:`#e9e0d3`,group:`Yatak odası`},{id:`nightstandArch`,label:`Komodin (kemerli)`,w:.45,d:.4,h:.55,color:`#f2efe9`,group:`Yatak odası`},{id:`vanityArch`,label:`Makyaj masası (kemerli, aynalı)`,w:1.2,d:.45,h:1.45,color:`#f2efe9`,group:`Yatak odası`},{id:`archMirror`,label:`Boy aynası (kemerli, yaslanan)`,w:.6,d:.22,h:1.7,color:`#c9a35a`,group:`Dekor`},{id:`roundMirror`,label:`Yuvarlak duvar aynası`,w:.6,d:.03,h:.6,elev:1.4,color:`#c9a35a`,group:`Dekor`},{id:`monitors`,label:`Çift monitör`,w:1.15,d:.22,h:.5,elev:.75,color:`#111111`,group:`Elektronik`},{id:`radiator`,label:`Petek / kalorifer (panel)`,w:.8,d:.1,h:.6,elev:.12,color:`#fbfbf8`,group:`Isıtma`},{id:`towelRadiator`,label:`Havlupan (banyo peteği)`,w:.5,d:.08,h:1.2,elev:.25,color:`#fbfbf8`,group:`Isıtma`},{id:`box`,label:`Genel kutu (fotoğraflı)`,w:1,d:.5,h:.8,color:`#c8b8a0`,group:`Diğer`}],zm=e=>Rm.find(t=>t.id===e)??Rm[Rm.length-1],Bm=new Set([`rug`]),Vm=e=>!Bm.has(e.kind);function Hm(e){let t=e.opts??{},n=-e.w/2,r=e.w/2,i=-e.d/2,a=t.bd??0,o=a>0?t.bx??n:n,s=r-(t.kule??.5),c=t.pw?(t.pm??0)-t.pw/2:n+(t.tasma??.35),l=t.py??.66;return{sol:n,sag:r,back:i,bx:o,bd:a,kx:s,px:c,pe:t.pw?c+t.pw:s,ks:n+(t.kon??0),citSag:t.cit?n+t.cit:a>0?o:Math.min(s,c+.5),k0:.2,k1:.5,p0:l,p1:l+(t.ph??1.3),pz:i+a+.075,kuleOn:i+.38}}function Um(e){let t=-e.w/2,n=e.w/2,r=e.opts?.kule??.4;return{sol:t,sag:n,back:-e.d/2,on:e.d/2,kule:r,a:t+r,b:n-r,baza:.08,tz:.91,tk:.035,u0:1.46,ud:e.opts?.ust??.33}}function Wm(e){let t=-e.w/2,n=e.w/2,r=.018,i=e.h-1.168,a=i+.451,o=(e.h-a-3*r)/2;return{sol:t,sag:n,back:-e.d/2,on:e.d/2,p:r,baza:i-r-.75,tz:i,u0:a,gSol:o,n0:a+r,n1:e.h-3*r-.462,ud:.232,orta:t+.803}}function Gm(e){return new K({color:e,map:cm().fabric,roughness:.95})}function Km(e){return new K({color:e,map:cm().wood,roughness:.55})}function qm(e){return new K({color:e,roughness:.35})}var Jm=()=>cm().metalBlack;function Ym(e,t,n,r,i,a,o=.02){for(let s of[-1,1])for(let c of[-1,1])e.add(X(o,r,a,s*(t/2-i),r/2,c*(n/2-i),10))}function Xm(e,t,n,r,i,a=[!0,!0],o=0,s=0,c=0){let l=new U,u=Gm(i),d=.16,f=.22,p=.08,m=t-(a[0]?d:0)-(a[1]?d:0),h=((a[0]?d:0)-(a[1]?d:0))/2;l.add(Y(t,.2,n,u,0,p,0,.03));let g=Math.max(1,Math.round(m/.75)),_=m/g;for(let e=0;e<g;e++){let t=h-m/2+_*(e+.5);l.add(Y(_-.012,.21999999999999997,n-f-.02,u,t,.28,.12,.05));let i=Y(_-.02,r-.44-.02,.2,u,t,.46,-n/2+f/2+.06,.07);i.rotation.x=-.12,l.add(i)}l.add(Y(t,r-.08,.16,u,0,p,-n/2+.16/2,.03)),a[0]&&l.add(Y(d,.54,n,u,-t/2+d/2,p,0,.05)),a[1]&&l.add(Y(d,.54,n,u,t/2-d/2,p,0,.05)),Ym(l,t,n,p,.06,Jm(),.015),l.position.set(o,0,s),l.rotation.y=c,e.add(l)}var Zm={radiator(e){return Cm(e.w,e.h,e.d,e.elev,e.color)},towelRadiator(e){let t=new U,n=new K({color:e.color,roughness:.3,metalness:.05}),r=-e.d/2+.045;for(let i of[-1,1])t.add(X(.014,e.h,n,i*(e.w/2-.014),e.h/2,r,14));let i=Math.max(5,Math.round(e.h/.07));for(let a=0;a<i;a++){let o=.04+a*(e.h-.08)/(i-1);if(a%6==5)continue;let s=X(.0105,e.w-.028,n,0,o,r+.006,12);s.rotation.z=Math.PI/2,t.add(s)}for(let i of[-1,1])t.add(X(.008,e.elev+.02,n,i*(e.w/2-.014),-e.elev/2+.01,r,10));return t},sofa(e){let t=new U;return Xm(t,e.w,e.d,e.h,e.color),t},armchair(e){let t=new U;return Xm(t,e.w,e.d,e.h,e.color),t},cornerSofa(e){let t=new U,n=Math.min(.95,e.d*.55);Xm(t,e.w,n,e.h,e.color,[!1,!0],0,-e.d/2+n/2);let r=e.d-n;return Xm(t,r,n,e.h,e.color,[!0,!1],-e.w/2+n/2,-e.d/2+n+r/2,Math.PI/2),t.add(Y(n,e.h-.08,n,Gm(e.color),-e.w/2+n/2,.08,-e.d/2+n/2,.04)),t},coffeeTable(e){let t=new U,n=Km(e.color);return t.add(Y(e.w,.04,e.d,n,0,e.h-.04,0,.01)),t.add(Y(e.w-.08,.02,e.d-.08,n,0,.12,0,.005)),Ym(t,e.w,e.d,e.h-.04,.04,n,.022),t},sideTable(e){let t=new U,n=Km(e.color),r=X(e.w/2,.03,n,0,e.h-.015,0,32);return t.add(r),t.add(X(.025,e.h-.03,Jm(),0,(e.h-.03)/2,0,12)),t.add(X(e.w/3,.02,Jm(),0,.01,0,24)),t},diningTable(e){let t=new U,n=Km(e.color);return t.add(Y(e.w,.035,e.d,n,0,e.h-.035,0,.008)),t.add(Y(e.w-.16,.08,e.d-.16,n,0,e.h-.115,0)),Ym(t,e.w,e.d,e.h-.035,.07,n,.03),t},roundTable(e){let t=new U,n=Km(e.color),r=X(e.w/2,.035,n,0,e.h-.0175,0,48);return r.scale.z=e.d/e.w,t.add(r),t.add(X(.05,e.h-.035,n,0,(e.h-.035)/2,0,16)),t.add(X(e.w/4,.03,n,0,.015,0,32)),t},chair(e){let t=new U,n=Km(e.color),r=Gm(e.color);return t.add(Y(e.w,.05,e.d-.04,r,0,.44,.02,.015)),Ym(t,e.w,e.d-.04,.44,.03,n,.015),t.add(Y(e.w,e.h-.49,.03,n,0,.49,-e.d/2+.035,.01)),t.children[t.children.length-1].rotation.x=-.08,t},desk(e){let t=new U,n=Km(e.color);t.add(Y(e.w,.03,e.d,n,0,e.h-.03,0,.004));for(let n of[-1,1])t.add(Y(.03,e.h-.03,e.d-.04,Jm(),n*(e.w/2-.03),0,0));return t.add(Y(.4,.15,e.d-.06,qm(`#d8d4cc`),e.w/2-.26,e.h-.18,0)),t},officeChair(e){let t=new U,n=Gm(e.color);for(let n=0;n<5;n++){let r=n/5*Math.PI*2,i=_m(.03,.03,e.w/2-.03,Jm(),Math.sin(r)*e.w/4,.06,Math.cos(r)*e.w/4);i.rotation.y=r,t.add(i),t.add(X(.025,.04,Jm(),Math.sin(r)*(e.w/2-.04),.02,Math.cos(r)*(e.w/2-.04),8))}t.add(X(.025,.36,ph(),0,.24,0)),t.add(Y(e.w*.8,.08,e.d*.8,n,0,.42,.03,.03));let r=Y(e.w*.75,e.h-.56,.06,n,0,.56,-e.d*.36,.03);return r.rotation.x=-.1,t.add(r),t},tvUnit(e){let t=new U,n=qm(e.color),r=Km(`#a07c58`);t.add(Y(e.w,e.h-.1,e.d,n,0,.1,0,.005));let i=Math.max(2,Math.round(e.w/.6)),a=e.w/i;for(let o=0;o<i;o++)t.add(Y(a-.006,e.h-.13,.012,o%2?n:r,-e.w/2+a*(o+.5),.115,e.d/2+.006));return Ym(t,e.w,e.d,.1,.05,Jm(),.012),t},tv(e){let t=new U;t.add(Y(e.w,e.h,Math.min(.05,e.d),cm().metalBlack,0,0,0,.006));let n=new G(new eo(e.w-.02,e.h-.02),new K({color:`#05070a`,roughness:.05,metalness:.2}));return n.position.set(0,e.h/2,Math.min(.05,e.d)/2+.001),t.add(n),t},sideboard(e){let t=new U,n=Km(e.color);t.add(Y(e.w,e.h-.15,e.d,n,0,.15,0,.005));let r=Math.max(2,Math.round(e.w/.45)),i=e.w/r;for(let a=0;a<r;a++)t.add(Y(i-.006,e.h-.18,.012,n,-e.w/2+i*(a+.5),.165,e.d/2+.006));return Ym(t,e.w,e.d,.15,.05,Jm(),.012),t},bookshelf(e){let t=new U,n=qm(e.color);t.add(Y(e.w,e.h,.012,n,0,0,-e.d/2+.006));for(let r of[-1,1])t.add(Y(.018,e.h,e.d,n,r*(e.w/2-.009),0,0));let r=Math.max(3,Math.round(e.h/.36)),i=gh(e.id.length*7+Math.round(e.w*100));for(let a=0;a<=r;a++){let o=(e.h-.018)*(a/r);if(t.add(Y(e.w-.036,.018,e.d-.01,n,0,o,.005)),a<r){let n=-e.w/2+.03;for(;n<e.w/2-.08&&i()<.93;){let a=.02+i()*.035,s=.18+i()*.12;if(n+a>e.w/2-.03)break;let c=new W().setHSL(i(),.35,.3+i()*.35);t.add(Y(a,Math.min(s,e.h/r-.05),e.d*.7,new K({color:c,roughness:.8}),n+a/2,o+.018,0)),n+=a+.003}}}return t},wardrobe(e){let t=new U,n=qm(e.color);t.add(Y(e.w,e.h-.06,e.d-.02,n,0,.06,-.01)),t.add(Y(e.w-.02,.06,e.d-.06,cm().metalBlack,0,0,-.02));let r=Math.max(2,Math.round(e.w/.5)),i=e.w/r;for(let a=0;a<r;a++){let r=-e.w/2+i*(a+.5);t.add(Y(i-.004,e.h-.07,.018,n,r,.065,e.d/2-.009));let o=a%2==0?r+i/2-.04:r-i/2+.04;t.add(Y(.012,.3,.02,ph(),o,e.h*.48,e.d/2+.01))}return t},dresser(e){let t=new U,n=qm(e.color);t.add(Y(e.w,e.h-.1,e.d-.02,n,0,.1,-.01,.004));let r=Math.max(2,Math.round((e.h-.1)/.22)),i=(e.h-.1)/r;for(let a=0;a<r;a++)t.add(Y(e.w-.01,i-.006,.018,n,0,.103+i*a,e.d/2-.009)),t.add(Y(.16,.012,.02,ph(),0,.1+i*a+i*.7,e.d/2+.01));return Ym(t,e.w,e.d,.1,.04,Jm(),.012),t},nightstand(e){let t=new U,n=Km(e.color);t.add(Y(e.w,e.h-.12,e.d,n,0,.12,0,.006)),t.add(Y(e.w-.02,(e.h-.12)/2-.01,.012,n,0,e.h-(e.h-.12)/2,e.d/2+.006)),Ym(t,e.w,e.d,.12,.04,Jm(),.012),t.add(X(.06,.02,ph(),-e.w*.15,e.h+.01,0,16)),t.add(X(.01,.25,ph(),-e.w*.15,e.h+.13,0,8));let r=X(.09,.16,new K({color:`#f1e7d6`,emissive:`#3a2d18`,roughness:.9,side:2}),-e.w*.15,e.h+.3,0,24,.12);return t.add(r),t},bedDouble(e){return mh(e,!0)},bedSingle(e){return mh(e,!1)},rug(e){let t=new U,n=cm().rug.clone();n.needsUpdate=!0,n.repeat.set(1/e.w,1/e.d),n.offset.set(.5,.5);let r=new K({color:e.color,map:n,roughness:1}),i=Y(e.w,Math.max(.006,e.h),e.d,r,0,.001,0);return i.castShadow=!1,t.add(i),t},plant(e){let t=new U,n=Math.min(.42,e.h*.32);t.add(X(e.w*.32,n,qm(`#d9d3c7`),0,n/2,0,24,e.w*.24));let r=new K({color:e.color,roughness:.75,flatShading:!0}),i=gh(Math.round(e.x*100+e.z*37));t.add(X(.015,e.h-n,Km(`#6b4f35`),0,n+(e.h-n)/2-.1,0,6));for(let a=0;a<14;a++){let a=new G(new Qa(e.w*(.14+i()*.14),0),r),o=i()*Math.PI*2,s=i()*e.w*.32;a.position.set(Math.cos(o)*s,n+(e.h-n)*(.35+i()*.6),Math.sin(o)*s),a.rotation.set(i()*3,i()*3,i()*3),a.castShadow=!0,t.add(a)}return t},floorLamp(e){let t=new U;return t.add(X(e.w*.35,.025,Jm(),0,.0125,0,24)),t.add(X(.012,e.h-.3,Jm(),0,(e.h-.3)/2,0,8)),t.add(X(e.w/2*.7,.32,new K({color:e.color,emissive:`#55432a`,roughness:.9,side:2}),0,e.h-.16,0,32,e.w/2)),t},mirror(e){let t=new U;return t.add(Y(e.w,e.h,Math.max(.02,e.d),Km(e.color),0,0,0,.01)),t.add(Y(e.w-.06,e.h-.06,.005,cm().mirror,0,.03,Math.max(.02,e.d)/2+.002)),t},washer(e){let t=new U,n=qm(e.color);t.add(Y(e.w,e.h,e.d,n,0,0,0,.02));let r=new G(new no(.17,.025,12,40),ph());r.position.set(0,e.h*.45,e.d/2+.01),t.add(r);let i=X(.15,.01,new K({color:`#30373d`,roughness:.05,metalness:.3}),0,e.h*.45,e.d/2+.005,32);return i.rotation.x=Math.PI/2,t.add(i),t.add(Y(e.w-.04,.1,.01,cm().blackGlass,0,e.h-.13,e.d/2+.002)),t},fridge(e){let t=new U,n=new K({color:e.color,roughness:.25,metalness:.5});t.add(Y(e.w,e.h,e.d-.03,n,0,0,-.015,.02)),t.add(Y(e.w-.01,e.h*.62,.03,n,0,.02,e.d/2-.015,.01)),t.add(Y(e.w-.01,e.h*.34,.03,n,0,e.h*.65,e.d/2-.015,.01));for(let n of[e.h*.4,e.h*.75])t.add(Y(.02,.3,.03,ph(),-e.w/2+.06,n,e.d/2+.015));return t},kitchenCounter(e){let t=new U,n=new K({color:e.color,roughness:.14}),r=new K({color:`#e9e7e2`,roughness:.3}),i=new K({color:`#3d3734`,roughness:.6}),a=.04,o=e.h-.1-a;t.add(Y(e.w,.1,e.d-.07,i,0,0,-.035)),t.add(Y(e.w,o,e.d-.03,n,0,.1,-.015));let s=Math.max(1,Math.round(e.w/.6)),c=e.w/s;for(let r=0;r<s;r++){let i=-e.w/2+c*(r+.5);if(r%3==1){let r=.1;for(let a of[o*.24,o*.38,o*.38])t.add(Y(c-.004,a-.004,.018,n,i,r+.002,e.d/2-.009)),r+=a}else t.add(Y(c-.004,o-.004,.018,n,i,.102,e.d/2-.009))}return t.add(Y(e.w+.01,a,e.d+.02,r,0,e.h-a,.01)),t},openCloset(e){let t=new U,n=Km(e.color),r=.02,i=gh(Math.round(e.x*131+e.z*71)),a=(e,t=.95)=>new K({color:e,roughness:t});for(let i of[-1,1])t.add(Y(r,e.h,e.d,n,i*(e.w/2-r/2),0,0));t.add(Y(e.w,e.h,.01,n,0,0,-e.d/2+.005)),t.add(Y(e.w,r,e.d,n,0,e.h-r,0)),t.add(Y(e.w-2*r,.08,e.d-.02,n,0,0,0));let o=Math.max(1,Math.round(e.w/.8)),s=(e.w-2*r)/o,c=[`#2f3b4a`,`#c9c2b4`,`#7a2f2f`,`#e8e4dc`,`#3d4f3a`,`#a88b6a`,`#1f1f22`,`#b9c4cf`,`#6b5b7a`,`#d7b98f`],l=()=>c[Math.floor(i()*c.length)];for(let c=0;c<o;c++){let o=-e.w/2+r+s*c;c>0&&t.add(Y(r,e.h-.1,e.d-.02,n,o,.08,0));let u=o+s/2;t.add(Y(s-r,r,e.d-.03,n,u,e.h-.42,.01));for(let n=0;n<3;n++)t.add(Y(s*.26,.12+i()*.08,e.d*.6,a(l()),u-s*.32+n*s*.32,e.h-.4,0));if(e.name.includes(`ask`)||!e.name.includes(`raf`)&&c%2==0){let o=X(.012,s-r,cm().chrome,u,e.h-.5,0,12);o.rotation.z=Math.PI/2,t.add(o);let c=Math.floor((s-.08)/.055);for(let n=0;n<c;n++){let r=.75+i()*.5,o=Y(.022,r,e.d*.72,a(l()),u-s/2+.05+n*.055,e.h-.53-r,0);o.rotation.y=(i()-.5)*.25,t.add(o)}for(let i of[.1,.32]){t.add(Y(s-r,r,e.d-.03,n,u,i,.01));for(let e=0;e<3;e++)t.add(Y(s*.22,.09,.26,a(l(),.6),u-s*.3+e*s*.3,i+r,.05))}}else for(let o=.1;o<e.h-.6;o+=.36){t.add(Y(s-r,r,e.d-.03,n,u,o,.01));for(let n=0;n<3;n++)i()<.85&&t.add(Y(s*.25,.1+i()*.12,e.d*.62,a(l()),u-s*.31+n*s*.31,o+r,0))}}return t},vanityTable(e){let t=new U,n=qm(e.color),r=.74;t.add(Y(e.w,.035,e.d,n,0,r,0,.006)),t.add(Y(e.w-.06,.12,e.d-.05,n,0,.62,.01)),t.add(Y(.12,.012,.012,cm().chrome,0,.6799999999999999,e.d/2-.01)),Ym(t,e.w,e.d,.62,.03,Km(`#b08a5e`),.015);let i=Math.min(.7,e.w-.1),a=Math.max(.3,e.h-r-.06);return t.add(Y(i,a,.025,n,0,.79,-e.d/2+.03,.01)),t.add(Y(i-.05,a-.05,.005,cm().mirror,0,.815,-e.d/2+.045)),t},pouf(e){let t=new U,n=X(e.w/2,e.h,Gm(e.color),0,e.h/2,0,32);n.scale.z=e.d/e.w,t.add(n);let r=X(e.w/2+.004,.012,Gm(hh(e.color,-.15)),0,e.h-.02,0,32);return r.scale.z=e.d/e.w,t.add(r),t},uSofa(e){let t=new U,n=e.w,r=e.d,i=e.opts?.seat??1,a=e.opts?.left??r,o=e.opts?.right??r;Xm(t,n,i,e.h,e.color,[!1,!1],0,-r/2+i/2);let s=a-i,c=o-i;s>.05&&Xm(t,s,i,e.h,e.color,[!1,!1],-n/2+i/2,-r/2+i+s/2,Math.PI/2),c>.05&&Xm(t,c,i,e.h,e.color,[!1,!0],n/2-i/2,-r/2+i+c/2,-Math.PI/2);for(let a of[-1,1])t.add(Y(.22,e.h-.08,i,Gm(e.color),a*(n/2-.11),.08,-r/2+i/2,.03));return t},diningSet(e){let t=new U,n=Km(e.color),r=Km(hh(e.color,-.06)),i=Math.max(.8,e.w-.4),a=Math.max(.6,e.d-.6),o=Math.max(.01,i-a);t.add(Y(o,.035,a,n,0,.715,0));for(let e of[-1,1])t.add(X(a/2,.035,n,e*o/2,.7325,0,40));t.add(Y(Math.max(.35,o*.75),.715,.34,r,0,0,0,.12)),t.add(Y(Math.max(.5,o*.9),.03,.5,r,0,0,0,.1));let s=e.d/2-.27,c=e.w/2-.27;for(let e of[-1,1])dh(t,e*i*.22,s,Math.PI),dh(t,e*i*.22,-s,0);return dh(t,c,0,-Math.PI/2),dh(t,-c,0,Math.PI/2),t},glassTable(e){let t=new U,n=Qm(),r=new G(new no(e.w/2-.01,.012,10,48),n);r.rotation.x=Math.PI/2,r.position.y=e.h-.012,t.add(r);let i=r.clone();i.position.y=.06,t.add(i),t.add(X(e.w/2-.012,.01,cm().glass,0,e.h-.01,0,48));for(let r=0;r<4;r++){let i=r/4*Math.PI*2+Math.PI/4;t.add(X(.01,e.h,n,Math.cos(i)*(e.w/2-.02),e.h/2,Math.sin(i)*(e.w/2-.02),8))}return t},endTable(e){let t=new U,n=qm(e.color),r=.12;t.add(Y(e.w,e.h-r-.025,e.d,n,0,r,0,.006)),t.add(Y(e.w+.01,.025,e.d+.01,th(),0,e.h-.025,0));for(let n of[-1,1])for(let i of[-1,1])nh(t,n*(e.w/2-.05),i*(e.d/2-.05),r);return t},tvUnitArch(e){let t=new U,n=qm(e.color),r=.12,i=e.h-r-.03;t.add(Y(e.w,i,e.d-.02,n,0,r,-.01,.006)),t.add(Y(e.w+.01,.03,e.d+.01,th(),0,e.h-.03,0));let a=e.w>1.4?3:2,o=e.w/a;for(let s=0;s<a;s++){let c=-e.w/2+o*(s+.5);rh(t,o*.62,i*.78,n,c,r+i*.1,e.d/2+.004),s<a-1&&ih(t,c+o/2,r+i*.55,e.d/2+.012)}for(let n of[-1,1])for(let i of[-1,1])nh(t,n*(e.w/2-.1),i*(e.d/2-.08),r);return t},nightstandArch(e){let t=new U,n=qm(e.color),r=.16,i=e.h-r-.025;t.add(Y(e.w,i,e.d-.02,n,0,r,-.01,.006)),t.add(Y(e.w+.01,.025,e.d+.01,th(),0,e.h-.025,0)),rh(t,e.w*.7,i*.8,n,0,r+i*.08,e.d/2+.004),ih(t,0,r+i*.45,e.d/2+.012);for(let n of[-1,1])for(let i of[-1,1])nh(t,n*(e.w/2-.05),i*(e.d/2-.05),r);return t},vanityArch(e){let t=new U,n=qm(e.color),r=.14,i=.61;t.add(Y(e.w,i,e.d-.02,n,0,r,-.01,.006)),t.add(Y(e.w+.01,.03,e.d+.01,th(),0,.75,0));let a=e.w*.3;for(let r of[-1,1])rh(t,a*.78,i*.82,n,r*(e.w/2-a/2),.18880000000000002,e.d/2+.004),ih(t,r*(e.w/2-a/2-a*.26),.445,e.d/2+.012);t.add(Y(e.w-a*2-.04,i*.35,.008,n,0,.506,e.d/2+.004)),ih(t,0,.6097,e.d/2+.012);for(let n of[-1,1])for(let i of[-1,1])nh(t,n*(e.w/2-.08),i*(e.d/2-.07),r);let o=Math.max(.3,e.h-.78-.04),s=Math.min(.7,e.w*.55),c=new G(new ga(1,48),cm().mirror);c.scale.set(s/2,o/2,1),c.position.set(0,.8+o/2,-e.d/2+.07),t.add(c);let l=new G(new ga(1,48),n);return l.scale.set(s/2+.01,o/2+.01,1),l.position.set(0,.8+o/2,-e.d/2+.065),l.rotation.y=Math.PI,t.add(l),t},wardrobeArch(e){let t=new U,n=qm(e.color);t.add(Y(e.w,e.h-.06,e.d-.02,n,0,.06,-.01,.006)),t.add(Y(e.w-.02,.06,e.d-.06,n,0,0,-.02));let r=Math.max(1,Math.round(e.w/.5)),i=e.w/r;for(let a=0;a<r;a++){let r=-e.w/2+i*(a+.5);t.add(Y(i-.006,e.h-.08,.018,n,r,.07,e.d/2-.009)),rh(t,i*.68,(e.h-.08)*.8,n,r,.07+(e.h-.08)*.08,e.d/2+.004),ih(t,a%2==0?r+i/2-.05:r-i/2+.05,e.h*.5,e.d/2+.02)}return t},bedArch(e){let t=new U,n=Gm(e.color),r=.36,i=!!e.opts?.noHead;t.add(i?Y(e.w,.32,e.d,n,0,.04,0,.04):Y(e.w,.32,e.d-.1,n,0,.04,.05,.04));let a=e.w-.12,o=e.d-.22;t.add(Y(a,.2,o,new K({color:`#f6f4ef`,roughness:.9}),0,r,.06,.05)),t.add(Y(a+.04,.06,o*.7,Gm(`#e46a8a`),0,.54,.06+o*.15,.03)),t.add(Y(a+.05,.06,.45,Gm(`#f0a35e`),0,.56,o*.32,.03));for(let n of[-a/4,a/4]){let r=Y(a/2-.08,.13,.4,Gm(`#f2c3cf`),n,.55,-e.d/2+.36,.06);r.rotation.x=-.25,t.add(r)}if(i)return t.add(Y(e.w,.16,.08,n,0,r,-e.d/2+.04,.03)),t;let s=-e.d/2+.06,c=e.w*.32,l=e.w*.36;rh(t,l,e.h,n,0,0,s,.12);for(let r of[-1,1])rh(t,c,e.h*.82,n,r*(l/2+c/2-.01),0,s+.01,.1);return t},headboardArch(e){let t=new U,n=Gm(e.color),r=Math.min(e.opts?.wing??.65,e.w/3),i=(e.w-2*r)/2,a=Math.max(.05,Math.min(e.d,.12));for(let o of[-1,1])rh(t,i-.012,e.h,n,i/2*o,0,0,a),rh(t,r-.012,e.h*.8,n,o*(i+r/2),0,.004,a*.9);return t},cubeShelf(e){let t=new U,n=qm(e.color),r=.035,i=Math.max(1,Math.round(e.w/.38)),a=Math.max(1,Math.round(e.h/.37)),o=gh(Math.round(e.x*97+e.z*31));t.add(Y(e.w,e.h,.008,n,0,0,-e.d/2+.004));for(let i of[-1,1])t.add(Y(r,e.h,e.d,n,i*(e.w/2-r/2),0,0));t.add(Y(e.w,r,e.d,n,0,0,0)),t.add(Y(e.w,r,e.d,n,0,e.h-r,0));let s=(e.w-2*r)/i,c=(e.h-2*r)/a;for(let a=1;a<i;a++)t.add(Y(.016,e.h-2*r,e.d-.01,n,-e.w/2+r+s*a,r,0));for(let i=1;i<a;i++)t.add(Y(e.w-2*r,.016,e.d-.01,n,0,r+c*i,0));let l=[`#d9d4cc`,`#2b2b2e`,`#8a5a3c`,`#e8c9d0`,`#b9c4cf`,`#f2f2f2`];for(let n=0;n<i;n++)for(let i=0;i<a;i++){if(o()<.25)continue;let a=-e.w/2+r+s*(n+.5),u=r+c*i+.016;for(let n=0;n<2;n++)t.add(Y(s*.36,.08+o()*.06,e.d*.6,new K({color:l[Math.floor(o()*l.length)],roughness:.6}),a-s*.2+n*s*.4,u,.02))}return t},shoeCabinet(e){let t=new U,n=qm(e.color),r=Qm();t.add(Y(e.w,e.h-.08,e.d-.02,n,0,.08,-.01,.004)),t.add(Y(e.w-.04,.08,e.d-.06,n,0,0,-.02)),t.add(Y(e.w+.02,.02,e.d+.02,n,0,e.h-.02,0));let i=.16,a=e.h-.1-i-.02;t.add(Y(e.w-.04,.15,.02,n,0,e.h-.02-i,e.d/2-.01)),ih(t,-.12,e.h-.02-i/2,e.d/2+.008,r),ih(t,.12,e.h-.02-i/2,e.d/2+.008,r);for(let i=0;i<2;i++){let o=.09+a/2*i;t.add(Y(e.w-.04,a/2-.012,.02,n,0,o,e.d/2-.01)),ih(t,-.12,o+a/2-.08,e.d/2+.008,r),ih(t,.12,o+a/2-.08,e.d/2+.008,r)}return t},coatRack(e){let t=new U,n=cm().metalBlack,r=gh(Math.round(e.x*53+e.z*17));for(let r of[-1,1])t.add(Y(.025,e.h,.025,n,r*(e.w/2-.02),0,0)),t.add(Y(.04,.02,e.d,n,r*(e.w/2-.02),0,0));let i=X(.012,e.w-.04,n,0,e.h-.06,0,10);i.rotation.z=Math.PI/2,t.add(i),t.add(Y(e.w-.06,.015,e.d-.06,n,0,.22,0));let a=[`#2a2f3a`,`#3d2a2a`,`#7b6f63`,`#e8e2d6`,`#2b2b2e`,`#5a3b4e`,`#c9c2b4`],o=Math.floor((e.w-.12)/.11);for(let n=0;n<o;n++){let i=.8+r()*.35,o=Y(.07,i,e.d*.8,new K({color:a[Math.floor(r()*a.length)],roughness:.95}),-e.w/2+.1+n*.11,e.h-.1-i,0,.02);o.rotation.y=(r()-.5)*.3,t.add(o)}for(let n=0;n<3;n++)t.add(Y(.12,.09,.27,new K({color:a[Math.floor(r()*a.length)],roughness:.6}),-e.w/2+.2+n*.3,.235,0));return t},archMirror(e){let t=new U,n=new U,r=Qm(),i=e.w/2,a=Math.max(.2,e.h-i);n.add(Y(.025,a,.025,r,-i+.0125,0,0)),n.add(Y(.025,a,.025,r,i-.0125,0,0)),n.add(Y(e.w,.025,.025,r,0,0,0));let o=new G(new no(i-.0125,.0125,8,40,Math.PI),r);o.position.set(0,a,0),n.add(o);let s=new G(new eo(e.w-.04,a-.02),cm().mirror);s.position.set(0,a/2+.01,.002),n.add(s);let c=new G(new ga(i-.02,40,0,Math.PI),cm().mirror);c.position.set(0,a,.002),n.add(c);let l=new G(new eo(e.w-.02,e.h),qm(`#eae6df`));return l.position.set(0,e.h/2,-.008),l.rotation.y=Math.PI,n.add(l),n.rotation.x=-.1,n.position.z=e.d/2-.04,t.add(n),t},roundMirror(e){let t=new U,n=Math.min(e.w,e.h)/2,r=new G(new no(n-.01,.012,10,48),Qm());r.position.set(0,n,0),t.add(r);let i=new G(new ga(n-.015,48),cm().mirror);return i.position.set(0,n,.002),t.add(i),t},coffeeBar(e){let t=new U,n=e.w,r=e.d,i=-r/2,a=qm(e.color),o=th(),s=new K({color:`#dccfb9`,roughness:.6}),c=new K({color:`#c9cdd0`,roughness:.28,metalness:.85}),l=cm().metalBlack,u=e=>new K({color:e,roughness:.35}),d=new K({color:`#dfe8ea`,roughness:.05,transparent:!0,opacity:.35,depthWrite:!1}),f=new K({color:`#fff1d6`,emissive:`#ffcf8a`,emissiveIntensity:.9,roughness:.6}),p=.9,m=.69;t.add(Y(n,m,r-.03,a,0,.18,i+(r-.03)/2,.004));let h=Math.max(2,Math.round(n/.5)),g=n/h;for(let e=0;e<h;e++){let i=-n/2+g*(e+.5);t.add(Y(g-.006,.6839999999999999,.018,a,i,.183,r/2-.021)),rh(t,g*.6,m*.8,a,i,.24209999999999998,r/2-.008),ih(t,i<-1e-6?i+g/2-.05:i-g/2+.05,.5595,r/2)}t.add(Y(n-.1,.006,.02,f,0,.173,r/2-.07)),t.add(Y(n+.01,.03,r+.01,s,0,.87,.005));let _=-n*.12;rh(t,.62,.6,o,_+.06,p,i+.007,.012),t.add(Y(.3,.34,.22,c,_,p,i+.14,.012)),t.add(Y(.29,.016,.21,l,_,1.24,i+.14)),t.add(Y(.22,.025,.05,l,_,p,i+.27)),t.add(X(.034,.035,c,_,1.115,i+.265,20)),t.add(Y(.022,.022,.1,l,_,1.09,i+.32,.008)),t.add(X(.03,.055,u(`#f5f2ec`),_,.9520000000000001,i+.268,18,.024)),t.add(X(.005,.15,c,_-.12,1.07,i+.26,8));let v=n*.1;t.add(Y(.13,.22,.17,l,v,p,i+.12,.012)),t.add(X(.062,.13,d,v,1.185,i+.12,20,.035)),t.add(X(.055,.06,u(`#4a2f22`),v,1.155,i+.12,20,.035));let y=n*.33;t.add(Y(.24,.015,.17,o,y,p,i+.15,.005));for(let e of[-1,1])t.add(X(.032,.06,u(e<0?`#efe8dc`:`#c98f6b`),y+e*.055,.9450000000000001,i+.15,18,.026));if(t.add(X(.06,.17,u(`#e6ddd0`),-n/2+.1,.985,i+.12,20)),t.add(X(.063,.022,o,-n/2+.1,1.08,i+.12,20)),n>=1.4){let e=-n/2+.27,r=i+.15;t.add(X(.058,.13,l,e,.9650000000000001,r,20,.066)),t.add(X(.018,.02,o,e,1.04,r,12));let a=X(.006,.17,l,e,1.01,r+.075,8,.009);a.rotation.x=.85,t.add(a),t.add(Y(.02,.1,.016,l,e,.92,r-.085,.005));for(let n of[.025,.105])t.add(Y(.02,.014,.03,l,e,p+n,r-.07))}let b=Math.min(.28,Math.max(.2,r*.65)),x=i+b/2;for(let e of[1.55,1.9])t.add(Y(n,.03,b,o,0,e,x,.004)),t.add(Y(n-.06,.006,.012,f,0,e-.007,i+b-.03));let S=1.93;for(let e=0;e<4;e++)t.add(X(.034,.08,u([`#f5f2ec`,`#c98f6b`,`#f5f2ec`,`#8c9a86`][e]),-n/2+.1+e*.09,1.62,x,18,.028));for(let e of[0,1]){let n=-.02+e*.13;t.add(X(.05,.16,d,n,1.6600000000000001,x,20)),t.add(X(.046,.11,u(`#4a2f22`),n,1.6360000000000001,x,20)),t.add(X(.052,.02,o,n,1.75,x,20))}let C=n/2-.14;t.add(X(.065,.1,u(`#ece6da`),C,1.6300000000000001,x,20,.05));let w=new K({color:`#5f7f4a`,roughness:.8,flatShading:!0}),T=gh(7);for(let e=0;e<16;e++){let n=new G(new Qa(.035+T()*.025,0),w),r=e<7?T()*.32:0;n.position.set(C+(T()-.5)*.16,1.6800000000000002+(r?-r:T()*.08),x+.01+(T()-.5)*.12+(r?.06:0)),n.castShadow=!0,t.add(n)}rh(t,.24,.27,o,-n/2+.22,S,i+.03,.02),rh(t,.2,.23,u(`#d9b8a0`),-n/2+.22,1.95,i+.045,.006);for(let e=0;e<3;e++)t.add(Y(.035,.2-e*.02,.16,u([`#7a6a58`,`#c9c2b4`,`#3e4a45`][e]),.02+e*.04,S,x));return t.add(X(.035,.18,u(`#efe8dc`),n/2-.16,2.02,x,20,.05)),t},tvWall(e){let t=new U,n=Hm(e),r=e.h,{sol:i,sag:a,back:o,bx:s,bd:c,kx:l,px:u,pe:d,ks:f,k0:p,k1:m,p0:h,p1:g,pz:_}=n,v=Km(e.color),y=Km(hh(e.color,-.17)),b=Km(hh(e.color,-.24)),x=Km(hh(e.color,-.08)),S=new K({color:`#e6ddd1`,roughness:.95}),C=eh(`traverten`),w=new K({color:`#15110e`,roughness:1}),T=new K({color:`#fff1d6`,emissive:`#ffcf8a`,emissiveIntensity:1.6,roughness:.6}),E=(e,t=.5)=>new K({color:e,roughness:t}),D=o+c,O=[];t.add(Y(l-s,r,.003,S,(l+s)/2,0,o+.0015)),c>0&&(t.add(Y(s-i,r,.003,S,(s+i)/2,0,D+.0015)),t.add(Y(.003,r,c+.003,S,s+.0015,0,o+c/2+.0015)));let k=.022,A=Math.round((n.citSag-i-k)/.044),j=(n.citSag-i-k)/A;for(let e=0;e<=A;e++)t.add(Y(k,r,.025,y,i+k/2+j*e,0,D+.0125));{let e=Y(d-u,g-h,.03,C,(d+u)/2,h,_-.015,.003),n=e.geometry.attributes.uv;for(let e=0;e<n.count;e++)n.setXY(e,n.getX(e)+1.6,n.getY(e)+.8);t.add(e)}for(let e of[h+.02,g-.026])t.add(Y(d-u-.06,.006,.01,T,(d+u)/2,e,_-.036));if(d<l){for(let e of[u+.023,d-.023])t.add(Y(.006,g-h-.06,.01,T,e,h+.03,_-.036));let e=[u+.03,d-.03,h+.03,g-.03];for(let[r,i,a]of s>u&&s<d?[[n.citSag,s,D+.005],[s,l,o+.005]]:[[n.citSag,l,D+.005]])t.add(oh(e,r,i,m+.002,g+.55,a,.55,.6))}let M=u<n.citSag?D+.027:D+.005;if(d>=l)for(let[e,t,n]of s>u?[[u,s,M],[s,d,o+.005]]:[[u,d,o+.005]])O.push({a:[e,g-.03,n],b:[t,g-.03,n],yon:[0,.62,0],k:.62}),O.push({a:[e,h+.03,n],b:[t,h+.03,n],yon:[0,m-h-.03,0],k:.62,son:.55});O.push({a:[u,m+.002,D+.03],b:[d,m+.002,D+.03],yon:[0,0,.26],k:.4});let N=l-f,P=e.d-c,ee=e.d/2,F=Math.max(2,Math.round(N/.85)),te=N/F;t.add(Y(N,.022,P,v,(l+f)/2,m-.022,D+P/2,.002)),t.add(Y(N-.004,m-p-.022,P-.03,w,(l+f)/2,p+.002,D+(P-.03)/2));for(let e of[f+.009,l-.009])t.add(Y(.018,m-p-.022,P-.001,v,e,p,D+(P-.001)/2));t.add(Y(N-.036,.018,P-.02,v,(l+f)/2,p,D+(P-.02)/2));for(let e=0;e<F;e++)t.add(Y(te-.004-(e===0||e===F-1?.018:0),m-p-.022-.014,.019,v,f+te*(e+.5)+(e===0?.009:e===F-1?-.009:0),p+.002,ee-.0105,.0015));c>0&&(t.add(Y(l-s,.022,c,v,(l+s)/2,m-.022,o+c/2)),t.add(Y(l-s,m-p-.022,c,w,(l+s)/2,p,o+c/2)));let ne=a-l,re=n.kuleOn-o,ie=(l+a)/2,ae=o+re/2,oe=.022,se=.08,I=(r-se-oe)/7;for(let e of[l+oe/2,a-oe/2])t.add(Y(oe,r,re,b,e,0,ae));t.add(Y(ne-2*oe,r,.012,x,ie,0,o+.006)),t.add(Y(ne-2*oe,se,re-.012,b,ie,0,ae)),t.add(Y(ne-2*oe,oe,re,b,ie,r-oe,ae));let ce=[se];for(let e=1;e<7;e++)t.add(Y(ne-2*oe,oe,re-.02,b,ie,se+I*e-oe,ae-.01)),ce.push(se+I*e);for(let e=0;e<7;e++){let n=se+I*(e+1)-oe,r=l+oe,i=a-oe;t.add(Y(ne-2*oe-.03,.005,.01,T,ie,n-.005,o+.03)),O.push({a:[r,n,o+.0135],b:[i,n,o+.0135],yon:[0,-(I-oe),0],k:.95,son:.1}),O.push({a:[r,ce[e]+.001,o+.014],b:[i,ce[e]+.001,o+.014],yon:[0,0,re-.04],k:.4});for(let t of[r+.001,i-.001])O.push({a:[t,n,o+.013],b:[t,ce[e],o+.013],yon:[0,0,re*.8],k:.3})}let le=o+re*.5,ue=E(`#e9e1d4`,.6),de=E(`#c9b79f`,.7),fe=E(`#8d8478`,.85),pe=E(`#1b1a19`,.55),me=E(`#a6775a`,.8);t.add(Y(.34,.2,.24,de,ie,ce[0],le,.02));for(let e=0;e<4;e++)t.add(Y(.25-e*.012,.028,.18,E([`#3f4743`,`#cfc6b6`,`#7c5c48`,`#e7dfd2`][e],.8),ie-.04+e*.004,ce[1]+e*.0285,le,.002));lh(t,ie+.05,ce[1]+.114,le,.04,.1,ue),lh(t,ie-.09,ce[2],le,.06,.24,fe),lh(t,ie+.1,ce[2],le+.02,.05,.14,ue);for(let e=0;e<3;e++)t.add(X(.082-e*.004,.026,ue,ie-.02,ce[3]+.013+e*.027,le,28,.05));t.add(X(.035,.11,me,ie+.14,ce[3]+.055,le,20)),[.2,.22,.19,.21,.2].forEach((e,n)=>t.add(Y(.028,e,.16,E([`#8c6a52`,`#d9d0c0`,`#46504b`,`#b9a58b`,`#2f2c2a`][n],.8),ie-.15+n*.031,ce[4],le,.002))),t.add(new G(new to(.052,24,16),fe)),t.children[t.children.length-1].position.set(ie+.11,ce[4]+.052,le),lh(t,ie-.06,ce[5],le,.055,.2,pe),t.add(Y(.11,.08,.1,de,ie+.11,ce[5],le,.01)),t.add(Y(.3,.16,.22,me,ie,ce[6],le,.015));let he=D+.15;return t.add(X(.058,.36,pe,f+.2,m+.18,he,32,.054)),t.add(X(.05,.004,w,f+.2,m+.359,he,32)),t.add(X(.041,.2,de,f+.35,m+.1,he+.05,28)),t.add(X(.041,.05,v,f+.35,m+.226,he+.05,28)),uh(t,f+.2,m+.34,he,.62),t.add(ch(O)),t},kahveVitrin(e){let t=new U,n=Um(e),r=e.h,i=e.d,{sol:a,sag:o,back:s,on:c,a:l,b:u,baza:d,tz:f,tk:p,u0:m,ud:h}=n,g=new Map,_=gh(19),v=(e,t=.5,n=0)=>{let r=e+t+n,i=g.get(r);return i||g.set(r,i=new K({color:e,roughness:t,metalness:n})),i},y=Km(e.color),b=Km(hh(e.color,.09)),x=v(`#151413`,.45,.2),S=v(`#0d0b0a`,1),C=v(`#b9bdc0`,.28,.9),w=Km(`#c9a47c`),T=new K({color:`#fff1d6`,emissive:`#ffd9a0`,emissiveIntensity:1.7,roughness:.6}),E=eh(`mermer`),D=[],O=[],k=[],A=(e,n,r,i,a,o,s,c=0)=>{let l=Y(e,n,r,i,a,o,s,c);return t.add(l),l},j=e=>{let t=e.geometry.attributes.uv,n=_()*.8;for(let e=0;e<t.count;e++)t.setXY(e,t.getY(e)+n,t.getX(e)+n);return e},M=e=>{let t=e.geometry.attributes.uv,n=_()*.8,r=_()*.8;for(let e=0;e<t.count;e++)t.setXY(e,t.getX(e)+n,t.getY(e)+r);return e},N=(e,t,n,r,i,a)=>{let o=new ha(e,t,n);o.translate(r,i+t/2,a),O.push(o)},P=(e,t,n,r,i,a=.034)=>{let o=i-.01,s=(e+t)/2;for(let i of[e+a/2,t-a/2])A(a,r-n,.02,x,i,n,o);for(let i of[n,r-a])A(t-e-2*a,a,.02,x,s,i,o);N(t-e-2*a,r-n-2*a,.004,s,n+a,o)},ee=(e,n,r,i,a,o,s,c=`cam`)=>{t.add(X(i-.004,a*o,v(s,.75),e,n+.004+a*o/2,r,20));let l=new _a(i,i,a,24,1,!0);if(l.translate(e,n+a/2,r),k.push(l),c===`cam`){t.add(X(i*.88,.006,C,e,n+a+.002,r,24));let o=new _a(i*.72,i*.86,.018,24,1);o.translate(e,n+a+.014,r),k.push(o)}else t.add(X(i*.98,c===`ahsap`?.018:.022,c===`ahsap`?w:x,e,n+a+.009,r,24))},F=(e,n,r,i,a,o=28)=>{let s=new G(new $a(e.map(([e,t])=>new V(e,t)),o),n);s.position.set(r,i,a),s.castShadow=s.receiveShadow=!0,t.add(s)},te=(e,n,r,i,a,o)=>{F([[0,0],[i,0],[i,a*.58],[i*.82,a*.68],[i*.4,a*.78],[i*.36,a*.93],[0,a*.93]],o,e,n,r,22),t.add(X(i*.42,a*.1,x,e,n+a*.95,r,16))},ne=(e,t,n,r,i,a)=>F([[0,0],[r*.45,0],[r*.82,i*.45],[r,i],[r*.94,i],[r*.74,i*.48],[0,i*.14]],a,e,t,n),re=(e,n,r,i,a=.036,o=.078)=>{F([[0,0],[a*.86,0],[a,o*.16],[a,o],[a*.9,o],[a*.9,o*.2],[0,o*.12]],i,e,n,r,24);let s=new G(new no(o*.27,.0045,8,18,Math.PI),i);s.rotation.z=-Math.PI/2,s.position.set(e+a,n+o*.52,r),t.add(s)},ie=v(`#efeae1`,.35),ae=v(`#dccfbd`,.5),oe=v(`#8b8177`,.8),se=v(`#4d4a40`,.12),I=v(`#5f6a4c`,.12),ce=v(`#7b4a22`,.12),le=.025,ue=[],de=(r-d-le-.02)/7;for(let e=0;e<7;e++)ue.push(d+.02+de*e);for(let[e,t,n]of[[a,l,1],[u,o,-1]]){let a=(e+t)/2,o=t-e-2*le;for(let n of[e+le/2,t-le/2])j(A(le,r,i-.02,y,n,0,-.01));A(o,d,i-.06,S,a,0,-.03),j(A(o,r-d,.012,b,a,d,s+.006)),A(o,.02,i-.032,b,a,d,-.004),A(o,le,i-.032,y,a,r-le,-.004);for(let e=1;e<7;e++)A(o,.016,i-.085,b,a,ue[e]-.016,-.03);P(e+.001,t-.001,.02,r,c),A(.012,.17,.014,x,n>0?t-.02:e+.02,1,c+.007,.003);for(let[n,a]of[[e+le,1],[t-le,-1]]){A(.006,r-d-.07,.01,T,n+a*.004,d+.03,c-.048);for(let e=0;e<7;e++){let t=ue[e]+.001,r=ue[e]+de-.017;D.push({a:[n+a*.001,t,c-.05],b:[n+a*.001,r,c-.05],yon:[0,0,-(i-.07)],k:.5,son:.2}),D.push({a:[n,t,s+.0135],b:[n,r,s+.0135],yon:[a*o,0,0],k:.24,son:.4}),D.push({a:[n,t+.001,s+.014],b:[n,t+.001,c-.06],yon:[a*o,0,0],k:.34,son:.25})}}}let fe=u-l,pe=fe/2,me=f-p,he=.022,ge=[.195,0,0];ge[1]=ge[2]=(me-d-3*he-ge[0])/2,A(fe,d,i-.07,S,0,0,-.035),A(fe,me-d,i-.035,S,0,d,-.0175);for(let e=0,t=me;e<3;e++){t-=he+ge[e];for(let n of[-1,1])M(A(pe-.003,ge[e],.02,y,n*pe/2,t,c-.01,.0015))}A(fe-.001,p,i+.012,E,0,me,.006,.003),A(fe,m-f,.01,eh(`karo`),0,f,s+.005),D.push({a:[l,m-.004,s+.0115],b:[u,m-.004,s+.0115],yon:[0,-(m-f),0],k:.34,son:.2},{a:[l,f+.001,s+.02],b:[u,f+.001,s+.02],yon:[0,0,i-.03],k:.16});for(let[e,t]of[[l,1],[u,-1]])D.push({a:[e+t*.001,m,s+.012],b:[e+t*.001,m,s+h],yon:[0,-(m-f),0],k:.3});let _e=s+h/2,ve=.018,ye=r-m,be=[0,1,2].map(e=>m+ve+(ye-ve)/3*e),xe=(ye-ve)/3;for(let e of[-1,1]){let t=e<0?l:0,n=e<0?0:u,i=(t+n)/2,a=n-t-2*ve;for(let e of[t+ve/2,n-ve/2])j(A(ve,ye,h-.022,b,e,m,_e-.011));j(A(a,ye,.01,b,i,m,s+.005)),A(a,ve,h-.022,y,i,m,_e-.011),A(a,ve,h-.022,b,i,r-ve,_e-.011);for(let e of[be[1],be[2]])A(a,.014,h-.065,b,i,e-.014,_e-.032);P(t+.0015,i-.0015,m-.012,r,s+h),P(i+.0015,n-.0015,m-.012,r,s+h);for(let[e,r]of[[t+ve,1],[n-ve,-1]]){A(.006,ye-2*ve-.03,.009,T,e+r*.004,m+ve+.015,s+h-.042);for(let t of be)D.push({a:[e+r*.001,t,s+h-.045],b:[e+r*.001,t+xe-.015,s+h-.045],yon:[0,0,-(h-.06)],k:.5,son:.2}),D.push({a:[e,t,s+.0115],b:[e,t+xe-.015,s+.0115],yon:[r*a,0,0],k:.28,son:.35},{a:[e,t+.001,s+.012],b:[e,t+.001,s+h-.05],yon:[r*a,0,0],k:.34,son:.25})}}A(fe-.06,.007,.012,T,0,m-.007,s+.11);let Se=[[0,0,-.07,.05,.17,.62,`#6d2a1f`],[0,0,.055,.05,.165,.7,`#2c1a12`],[1,0,-.09,.04,.14,.7,`#eae3d6`],[1,0,.03,.055,.165,.5,`#c2935b`],[2,0,-.07,.052,.155,.7,`#231713`],[2,0,.05,.045,.14,.45,`#3a2015`],[3,0,-.03,.054,.16,.58,`#b98a50`],[0,1,-.085,.042,.17,.85,`#d6a65a`],[0,1,.035,.052,.155,.75,`#8f5a35`],[1,1,.045,.054,.165,.78,`#2a1811`],[2,1,-.09,.037,.085,.7,`#2c1a12`],[3,1,-.06,.046,.15,.55,`#eee8dc`],[0,2,-.04,.062,.085,.75,`#cfae7c`],[1,2,-.09,.046,.13,.8,`#33312e`],[2,2,-.1,.036,.14,.85,`#dcb574`],[2,2,.03,.058,.08,.6,`#caa878`],[3,2,-.08,.04,.08,.6,`#a9814f`]],Ce=e=>l+pe/4+pe/2*e;for(let[e,t,n,r,i,a,o]of Se)ee(Ce(e)+n,be[t]+.001,s+.12,r,i,a,o);for(let[e,t,n,r]of[[1,1,-.085,ie],[2,1,.005,ie],[2,1,.095,ae],[3,1,.05,ie],[1,2,.02,ae],[1,2,.11,ie],[3,2,.03,oe]])re(Ce(e)+n,be[t]+.001,s+.13,r);let we=(a+l)/2,Te=(u+o)/2,Ee=s+.2;ee(we-.02,ue[0]+.001,Ee,.072,.17,.8,`#c9a983`,`ahsap`),ee(we-.07,ue[1]+.001,Ee,.055,.15,.7,`#6d4a2e`,`ahsap`),ee(we+.07,ue[1]+.001,Ee+.02,.045,.1,.8,`#d9c7a6`,`ahsap`),ee(we-.05,ue[2]+.001,Ee,.065,.16,.45,`#d8b98c`,`ahsap`),re(we+.08,ue[2]+.001,Ee+.03,ie);for(let e=0;e<4;e++)ne(we-.05,ue[3]+.001+e*.022,Ee,.078,.05,ie);re(we+.09,ue[3]+.001,Ee+.04,ae),ne(we,ue[4]+.001,Ee,.1,.07,ie),ne(we,ue[4]+.02,Ee,.1,.07,ae);for(let e=0;e<3;e++)re(we-.1+e*.095,ue[5]+.001,Ee+e%2*.04,[ie,oe,ie][e]);ee(we-.05,ue[6]+.001,Ee,.06,.12,.75,`#2c1a12`),ee(we+.08,ue[6]+.001,Ee,.045,.1,.6,`#b98a50`);let De=[se,I,ce,se,ce,I,se];for(let e=0;e<7;e++)te(Te-.085,ue[e]+.001,Ee+.03,.034,.2-e%3*.018,De[e]),e%3==2?ee(Te+.06,ue[e]+.001,Ee,.046,.11,.7,[`#c2935b`,`#2c1a12`][e%2],`siyah`):(te(Te+.005,ue[e]+.001,Ee-.03,.03,.17+e%2*.025,De[(e+3)%7]),te(Te+.085,ue[e]+.001,Ee+.02,.033,.15,De[(e+5)%7]));let Oe=l+.27,ke=s+.02,Ae=f;A(.29,.3,.2,C,Oe,Ae+.02,ke+.12,.012),A(.27,.02,.19,x,Oe,Ae,ke+.12),A(.292,.02,.21,x,Oe,Ae+.32,ke+.12,.006),A(.24,.03,.1,x,Oe,Ae,ke+.27,.005),A(.225,.003,.088,C,Oe,Ae+.03,ke+.27),A(.25,.075,.07,x,Oe,Ae+.235,ke+.25,.008),t.add(X(.032,.045,C,Oe,Ae+.212,ke+.262,24)),A(.022,.02,.11,x,Oe,Ae+.196,ke+.33,.008),re(Oe,Ae+.034,ke+.27,ie,.028,.055);for(let e of[-1,0,1])t.add(X(.014,.012,C,Oe+e*.075,Ae+.272,ke+.29,20));t.add(X(.0045,.14,C,Oe-.135,Ae+.16,ke+.28,10));let je=Oe+.25;A(.12,.2,.16,x,je,Ae,ke+.11,.014),t.add(X(.056,.085,v(`#2c1a12`,.6),je,Ae+.248,ke+.11,24,.034));{let e=new _a(.062,.036,.12,24,1,!0);e.translate(je,Ae+.262,ke+.11),k.push(e)}t.add(X(.064,.012,x,je,Ae+.328,ke+.11,24)),t.add(X(.02,.03,C,je,Ae+.13,ke+.2,18));for(let e=0;e<6;e++){let n=je+.115+e*.047;t.add(X(.019,.052,v([`#5d3a22`,`#8a5a2c`,`#a8462a`,`#c79a52`,`#6f6a3c`,`#3a2a20`][e],.8),n,Ae+.028,ke+.05,16));let r=new _a(.021,.021,.07,16,1,!0);r.translate(n,Ae+.035,ke+.05),k.push(r),t.add(X(.0215,.016,x,n,Ae+.078,ke+.05,16))}let Me=u-.19;t.add(X(.15,.014,Km(`#8a5c3a`),Me,Ae+.009,ke+.17,40,.14)),ee(Me+.03,Ae+.017,ke+.13,.055,.12,.75,`#d3b184`,`ahsap`),ee(Me-.06,Ae+.017,ke+.22,.04,.07,.75,`#c2935b`,`ahsap`),ee(Me+.055,Ae+.017,ke+.25,.042,.065,.7,`#cfa06a`,`ahsap`);for(let[e,n,r,i]of[[Me-.11,.3,.012,w],[Me-.075,.24,.036,Km(`#9c6a44`)]]){let a=j(Y(.17,n,.016,i,0,0,0,.006)),o=new U;o.add(a),o.position.set(e,Ae,ke+r+.035),o.rotation.x=-.1,t.add(o)}for(let[e,n]of[[O,.07],[k,.1]]){let r=new G(Af(e),new K({color:`#e6efee`,roughness:.04,transparent:!0,opacity:n,depthWrite:!1,side:2,envMapIntensity:.9}));r.renderOrder=n>.2?1:2,t.add(r)}return t.add(ch(D)),t},kahveDolap(e){let t=new U,n=Wm(e),r=e.h,{sol:i,sag:a,back:o,on:s,p:c,baza:l,tz:u,u0:d,n0:f,n1:p,ud:m,orta:h}=n,g=a-i,_=s-o,v=new K({color:e.color,roughness:.6}),y=Km(`#c99a68`),b=new K({color:`#1a1714`,roughness:1}),x=(e,t=.5,n=0)=>new K({color:e,roughness:t,metalness:n}),S=x(`#161514`,.4,.3),C=new K({color:`#fff1d6`,emissive:`#ffd08a`,emissiveIntensity:1.7,roughness:.6}),w=[],T=[],E=[],D=gh(23),O=(e,n,r,i,a,o,s,c=0)=>{let l=Y(e,n,r,i,a,o,s,c);return t.add(l),l},k=e=>{let t=e.geometry.attributes.uv,n=D()*.8;for(let e=0;e<t.count;e++)t.setXY(e,t.getY(e)+n,t.getX(e)+n);return e},A=(e,n,r)=>{for(let[i,a,o]of[[.006,.014,.007],[.0135,.012,.019]]){let s=new G(new _a(i,i,a,20),S);s.rotation.x=Math.PI/2,s.position.set(e,n,r+o),s.castShadow=!0,t.add(s)}},j=(e,n,r,i,a,o=28)=>{let s=new G(new $a(e.map(([e,t])=>new V(e,t)),o),n);return s.position.set(r,i,a),s.castShadow=s.receiveShadow=!0,t.add(s),s},M=.018,N=.003;for(let e of[i+c/2,a-c/2])O(c,u-c,_-M,v,e,0,-.018/2);O(g-2*c,l,_-.03,v,0,0,-.015),O(g-2*c,u-c-l,_-M-.004,b,0,l,-.018/2-.002),O(g,c,_,y,0,u-c,0,.002);let P=(u-c-l)/3,ee=s-M/2;for(let e=0;e<3;e++){let t=l+P*e;O(h-i-N,P-N,M,v,(h+i)/2,t,ee,.0015);for(let e of[.18,.82])A(i+(h-i)*e,t+P-.043,s)}let F=(a-h)/2;for(let e of[0,1])O(F-N,3*P-N,M,v,h+F*(e+.5),l,ee,.0015),A(h+F+(e?.04:-.04),l+3*P-.043,s);let te=o+m/2,ne=g-2*c,re=o+m,ie=r-c;for(let e of[i+c/2,a-c/2])O(c,r-u,m,v,e,u,te);k(O(ne,r-u,.008,y,0,u,o+.004));for(let[e,t]of[[i+c,1],[a-c,-1]])k(O(.002,r-u-c,m-.01,y,e+t*.001,u,te-.001));O(g,c,m,v,0,ie,te),O(ne,c,m,v,0,d,te),O(c,ie-d-c,m,v,0,d+c,te),O(a-2*c+c/2,c,m,v,a/2-c/4,p,te);let ae=d+c+n.gSol;O(-i-1.5*c,c,m-.02,y,(i+c-c/2)/2,ae,te-.01);let oe=-i/2,se=.05,I=re+M/2;for(let e of[0,1]){let t=i+oe*e+N/2,n=t+oe-N,a=(t+n)/2;for(let e of[t+se/2,n-se/2])O(se,r-d,M,v,e,d,I,.001);for(let e of[d,r-se])O(n-t-2*se,se,M,v,a,e,I,.001);let o=new ha(n-t-2*se,r-d-2*se,.004);o.translate(a,(r+d)/2,I),T.push(o),A(i+oe+(e?.025:-.025),(r+d)/2,re+M),O(oe-N,r-p-N,M,v,oe*(e+.5),p+N,I,.0015),A(oe+(e?.035:-.035),p+.035,re+M)}for(let[e,t,n,r,s,l]of[[i+c,1,u+.004,d-.004,.6,.62],[a-c,-1,u+.004,d-.004,.6,.5],[i+c,1,d+c+.004,ae-.004,.5,.6],[i+c,1,ae+c+.004,ie-.004,.5,.6],[-c/2,-1,d+c+.004,ae-.004,.4,.3],[-c/2,-1,ae+c+.004,ie-.004,.4,.3],[c/2,1,d+c+.004,p-.004,.4,.5],[a-c,-1,d+c+.004,p-.004,.4,.5]])l>.4&&O(.007,r-n,.01,C,e+t*.005,n,o+.022),w.push({a:[e,n,o+.0095],b:[e,r,o+.0095],yon:[t*s,0,0],k:l},{a:[e+t*.0025,n,o+.03],b:[e+t*.0025,r,o+.03],yon:[0,0,m-.05],k:l*.7},{a:[e,n-.003,o+.012],b:[e,n-.003,o+m-.01],yon:[t*s,0,0],k:l*.55});O(a-1.5*c-.03,.005,.01,C,(a-c/2)/2,p-.005,o+.022),w.push({a:[c/2,p-.002,o+.0095],b:[a-c,p-.002,o+.0095],yon:[0,-(p-d-c),0],k:.5,son:.15});let ce=x(`#ece6da`,.45),le=x(`#e4dccd`,.35),ue=x(`#cbbba5`,.7),de=x(`#b9bdc0`,.28,.9),fe=Km(`#8f6240`),pe=e=>i+g*e,me=pe(.235),he=o+.13;O(.25,.018,.21,de,me,u,he+.02,.004),O(.24,.3,.15,le,me,u+.018,he-.015,.02),O(.24,.085,.21,le,me,u+.233,he+.012,.018),O(.2,.012,.14,de,me,u+.318,he,.004);{let e=new G(new _a(.026,.026,.01,28),x(`#f7f5ef`,.3));e.rotation.x=Math.PI/2,e.position.set(me,u+.277,he+.121),t.add(e);let n=new G(new no(.027,.003,8,28),de);n.position.set(me,u+.277,he+.126),t.add(n)}for(let e of[-1,1]){let n=new G(new _a(.013,.013,.012,20),de);n.rotation.x=Math.PI/2,n.position.set(me+e*.075,u+.277,he+.122),t.add(n)}t.add(X(.03,.04,de,me,u+.213,he+.08,24)),O(.02,.018,.1,S,me,u+.186,he+.14,.008),t.add(X(.0045,.13,de,me-.1,u+.16,he+.1,10));let ge=(e,n,r,i,a=.037,o=.065)=>{j([[0,0],[a*.7,0],[a*.95,o*.25],[a,o],[a*.9,o],[a*.86,o*.3],[0,o*.12]],i,e,n,r,24);let s=new G(new no(o*.27,.0045,8,18,Math.PI),i);s.rotation.z=-Math.PI/2,s.position.set(e+a*.95,n+o*.55,r),t.add(s)};O(.3,.012,.15,fe,pe(.475),u,o+.16,.005),ge(pe(.475)-.095,u+.012,o+.17,ue),ge(pe(.475)+.005,u+.012,o+.185,ce),ge(pe(.475)+.04,u+.012,o+.115,ue,.04,.085);{let e=new U;e.add(Y(.2,.27,.006,x(`#e9e5dd`,.6),0,0,0,.001),Y(.15,.15,.001,x(`#5d6b78`,.7),0,.02,.0035),Y(.07,.07,.001,x(`#d9b89c`,.7),.005,.1,.0042,0)),e.position.set(pe(.625),u,o+.05),e.rotation.x=-.12,t.add(e)}let _e=pe(.775),ve=o+.13;t.add(X(.048,.1,x(`#3a2317`,.8),_e,u+.054,ve,28));{let e=new _a(.053,.053,.15,28,1,!0);e.translate(_e,u+.077,ve),E.push(e)}t.add(X(.05,.02,de,_e,u+.162,ve,28)),[.235,.22,.24,.215,.23].forEach((e,t)=>O(.02,e,.15,x([`#efece5`,`#e2dcd1`,`#f3f0ea`,`#d8cfc1`,`#ece8df`][t],.75),a-c-.018-t*.0215,u,o+.1,.0015));let ye=d+c,be=pe(.63);j([[0,0],[.036,0],[.047,.06],[.043,.062],[0,.055]],ce,be,ye,o+.12);let xe=new K({color:`#6f9a45`,roughness:.6,side:2});for(let e=0;e<22;e++){let e=D()*6.283,n=.02+D()*.075,r=new G(new ga(.02+D()*.008,12),xe);r.position.set(be+Math.cos(e)*n,ye+.145-n*.75+D()*.02,o+.12+Math.sin(e)*n*.7),r.rotation.set(-.5+D()*.8,D()*1.4-.7,D()*3),r.castShadow=!0,t.add(r)}for(let e=0;e<3;e++)O(.2-e*.012,.025,.15,x([`#ece8df`,`#d8cfc1`,`#f3f0ea`][e],.75),pe(.855)+e*.004,ye+e*.0255,o+.12,.0015);let Se=(e,t,n,r,i,a)=>{let o=new $a([[r*.95,0],[.004,.005],[.0035,i*a],[r*.55,i*(a+.07)],[r,i*(a+.25)],[r*.86,i]].map(([e,t])=>new V(e,t)),24);o.translate(e,t,n),E.push(o)};for(let e=0;e<4;e++)Se(i+.09+e*.082,ae+c,o+.1+e%2*.05,.034,.2,.42);for(let e=0;e<4;e++)Se(i+.475+e*.088,ae+c,o+.1+e%2*.05,.044,.15,.5);let Ce=d+c,we=(e,t,n,r)=>j([[0,0],[n*.6,0],[n,n*.14],[n*.97,n*.17],[n*.58,.006],[0,.006]],r,e,t,o+.125);for(let e=0;e<6;e++)we(i+.14,Ce+e*.011,.095,e%3?ce:ue);for(let[e,t,n]of[[i+.29,.1,ue],[i+.58,.085,ce]]){let r=we(e,Ce,t,n);r.rotation.x=Math.PI/2-.2,r.position.set(e,Ce+t*.98,o+.035)}for(let e=0;e<3;e++)j([[0,0],[.03,0],[.07,.045],[.066,.045],[.028,.005],[0,.005]],e%2?ue:S,i+.6,Ce+e*.016,o+.16);lh(t,pe(.2),r,o+.13,.065,.19,ue);{let e=new G(new no(.058,.027,18,36),x(`#d8ccb9`,.75));e.position.set(pe(.2)+.15,r+.085,o+.13),e.rotation.y=.35,e.castShadow=!0,t.add(e)}O(.26,.026,.17,ce,pe(.79),r,o+.13,.0015),O(.22,.022,.15,ue,pe(.79)+.01,r+.026,o+.13,.0015);{let e=new G(new to(.045,24,16),x(`#7d766c`,.85));e.scale.y=.72,e.position.set(pe(.79)+.02,r+.08,o+.13),e.castShadow=!0,t.add(e)}for(let[e,n]of[[T,.09],[E,.16]]){let r=new G(Af(e.map(e=>e.index?e.toNonIndexed():e)),new K({color:`#e6efee`,roughness:.04,transparent:!0,opacity:n,depthWrite:!1,side:2,envMapIntensity:.9}));r.renderOrder=n>.1?1:2,t.add(r)}return t.add(ch(w)),t},monitors(e){let t=new U,n=cm().metalBlack,r=new K({color:`#0d1626`,emissive:`#16324a`,emissiveIntensity:.6,roughness:.1}),i=(e.w-.04)/2;for(let a of[-1,1]){let o=new U;o.add(Y(i,e.h*.68,.025,n,0,e.h*.3,0)),o.add(Y(i-.02,e.h*.64,.002,r,0,e.h*.32,.014)),o.position.set(a*(i+.02)/2,0,0),o.rotation.y=-a*.18,t.add(o)}return t.add(Y(.05,e.h*.35,.05,n,0,0,-.05)),t.add(Y(.3,.015,.18,n,0,0,-.03)),t},box(e){let t=new U,n=qm(e.color),r=[n,n,n,n,n,n];if(e.image){let t=new ns().load(e.image);t.colorSpace=We,r[4]=new K({map:t,roughness:.6})}let i=new G(new ha(e.w,e.h,e.d),r);return i.position.y=e.h/2,i.castShadow=i.receiveShadow=!0,t.add(i),t}},Qm=()=>new K({color:`#c9a35a`,roughness:.3,metalness:1}),$m={};function eh(e){return $m[e]??=new K(e===`traverten`?{map:nm(),roughness:.72}:e===`karo`?{map:rm(),roughness:.28}:{map:im(),roughness:.25})}var th=()=>Km(`#c8a074`);function nh(e,t,n,r,i=th()){e.add(X(.022,r,i,t,r/2,n,12,.013))}function rh(e,t,n,r,i,a,o,s=.008){let c=t/2,l=Math.max(.01,n-c);e.add(Y(t,l,s,r,i,a,o));let u=new G(new _a(c,c,s,28,1,!1,Math.PI/2,Math.PI),r);u.rotation.x=Math.PI/2,u.position.set(i,a+l,o),u.castShadow=u.receiveShadow=!0,e.add(u)}function ih(e,t,n,r,i=th()){let a=new G(new to(.018,14,10),i);a.position.set(t,n,r),a.castShadow=!0,e.add(a)}var ah=null;function oh(e,t,n,r,i,a,o,s){let c=(e,t,n)=>{let r=[e,...n.filter(n=>n>e&&n<t),t],i=[];for(let e=0;e<r.length-1;e++){let t=Math.max(1,Math.ceil((r[e+1]-r[e])/.05));for(let n=0;n<t;n++)i.push(r[e]+(r[e+1]-r[e])*n/t)}return i.push(t),i},l=c(t,n,[e[0],e[1]]),u=c(r,i,[e[2],e[3]]),d=[],f=[],p=[],m=[],h=new W(`#ffc98a`);for(let t of u)for(let n of l)d.push(n,t,a),f.push(Math.min(1,Math.hypot(Math.max(e[0]-n,0,n-e[1]),Math.max(e[2]-t,0,t-e[3]))/o),.5),p.push(h.r*s,h.g*s,h.b*s);for(let e=0;e<u.length-1;e++)for(let t=0;t<l.length-1;t++){let n=e*l.length+t,r=n+l.length;m.push(n,n+1,r+1,n,r+1,r)}let g=new Lr;g.setAttribute(`position`,new Tr(d,3)),g.setAttribute(`uv`,new Tr(f,2)),g.setAttribute(`color`,new Tr(p,3)),g.setIndex(m),g.computeVertexNormals();let _=new G(g,sh());return _.castShadow=_.receiveShadow=!1,_}function sh(){if(!ah){let e=new Uint8Array(256);for(let t=0;t<64;t++){let n=(1/(1+(t/63/.22)**2)-.0462)/.9538;e.set([n*255,n*255,n*255,255].map(Math.round),t*4)}let t=new wi(e,64,1);t.magFilter=t.minFilter=p,t.needsUpdate=!0,ah=new $r({map:t,vertexColors:!0,transparent:!0,blending:2,depthWrite:!1,side:2,toneMapped:!1})}return ah}function ch(e){let t=[],n=[],r=[],i=new W(`#ffc98a`);for(let a of e){let e=a.son?1-a.son:1,o=[a.a,a.b,a.b.map((e,t)=>e+a.yon[t]),a.a.map((e,t)=>e+a.yon[t])];for(let s of[0,1,2,0,2,3])t.push(...o[s]),n.push(s<2?0:e,.5),r.push(i.r*a.k,i.g*a.k,i.b*a.k)}let a=new Lr;a.setAttribute(`position`,new Tr(t,3)),a.setAttribute(`uv`,new Tr(n,2)),a.setAttribute(`color`,new Tr(r,3)),a.computeVertexNormals();let o=new G(a,sh());return o.castShadow=o.receiveShadow=!1,o}function lh(e,t,n,r,i,a,o){let s=new G(new $a(new Xa([[.62,0],[.9,.16],[1,.4],[.86,.66],[.42,.86],[.38,.94],[.5,1],[.42,1],[.3,.93]].map(([e,t])=>new V(e*i,t*a))).getPoints(26),32),o);s.position.set(t,n,r),s.castShadow=s.receiveShadow=!0,e.add(s)}function uh(e,t,n,r,i){let a=gh(11),o=new K({color:`#5b4a38`,roughness:.9}),s=[[],[]],c=(e,t,n)=>new H(e,t,n),l=c(0,1,0);for(let u=0;u<8;u++){let d=u/8*Math.PI*2+a()*.6,f=i*(.62+a()*.42),p=.1+a()*.34,m=Math.cos(d),h=Math.sin(d)*.62,g=new Ya(c(t,n,r),c(t+m*p*f*.35,n+f*.6,r+h*p*f*.35),c(t+m*p*f,n+f,r+h*p*f)),_=new G(new ro(g,10,.0022,5),o);_.castShadow=!0,e.add(_);for(let e=0;e<13;e++){let t=.24+e/13*.76,n=g.getPoint(t),r=g.getTangent(t),i=c(0,0,0).crossVectors(r,l).normalize().applyAxisAngle(r,e*2.4+a());for(let t of e===12?[0]:[-1,1]){let e=i.clone().multiplyScalar(t).addScaledVector(r,t?.75:1).normalize(),o=c(0,0,0).crossVectors(e,r.clone().add(c(.01,0,.02))).normalize(),l=.045+a()*.022,u=l*.13,d=n,f=n.clone().addScaledVector(e,l*.45),p=n.clone().addScaledVector(e,l),m=f.clone().addScaledVector(o,u),h=f.clone().addScaledVector(o,-u);s[a()<.6?0:1].push(...d.toArray(),...m.toArray(),...h.toArray(),...m.toArray(),...p.toArray(),...h.toArray())}}}s.forEach((t,n)=>{let r=new Lr;r.setAttribute(`position`,new Tr(t,3)),r.setAttribute(`uv`,new Tr(new Float32Array(t.length/3*2),2)),r.computeVertexNormals();let i=new G(r,new K({color:n?`#8f9a78`:`#69784f`,roughness:.75,side:2}));i.castShadow=i.receiveShadow=!0,e.add(i)})}function dh(e,t,n,r){let i=new U,a=Gm(`#ece8e0`),o=Km(`#b88a5a`);for(let e of[-1,1])for(let t of[-1,1])i.add(Y(.04,.44,.04,o,e*.21,0,t*.21));i.add(Y(.5,.04,.5,o,0,.4,0)),i.add(Y(.46,.07,.46,a,0,.44,.01,.03)),i.add(Y(.5,.3,.09,a,0,.48,-.21,.04));for(let e of[-1,1])i.add(Y(.08,.22,.34,a,e*.21,.48,-.06,.035));i.position.set(t,0,n),i.rotation.y=r,e.add(i)}var fh=null;function ph(){return fh??=cm().chrome}function mh(e,t){let n=new U,r=Gm(e.color),i=e.h;n.add(Y(e.w,.26,e.d-.08,r,0,.06,.04,.02)),Ym(n,e.w-.1,e.d-.15,.06,.05,Jm(),.02),n.add(Y(e.w,i,.08,r,0,0,-e.d/2+.04,.03));let a=e.w-.08,o=e.d-.16;n.add(Y(a,.2,o,new K({color:`#f6f4ef`,roughness:.9}),0,.32,.04,.05));let s=Y(a+.04,.06,o*.72,new K({color:`#e9e4dc`,map:cm().fabric,roughness:.95}),0,.5,.04+o*.14+.01,.03);n.add(s),n.add(Y(a+.05,.065,.45,Gm(hh(e.color,-.12)),0,.52,o*.3,.03));let c=t?2:1;for(let t=0;t<c;t++){let r=c===1?0:(t===0?-1:1)*a/4,i=Y(a/c-.08,.13,.4,new K({color:`#fbfaf7`,roughness:.95}),r,.51,-e.d/2+.33,.06);i.rotation.x=-.25,n.add(i)}return n}function hh(e,t){let n=new W(e),r={h:0,s:0,l:0};return n.getHSL(r),n.setHSL(r.h,r.s,Math.max(0,Math.min(1,r.l+t))),`#`+n.getHexString()}function gh(e){return()=>{e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var _h=new Map;function vh(e){return _h.has(e)||_h.set(e,new Ff().loadAsync(e).then(e=>e.scene)),_h.get(e)}function yh(e,t){let n=new U;n.userData.itemId=e.id;let r=new U;if(n.add(r),e.glb){let n=_m(e.w,e.h,e.d,new K({color:e.color,transparent:!0,opacity:.35}),0,e.h/2,0);r.add(n),vh(e.glb).then(i=>{let a=i.clone(!0),o=new ir().setFromObject(a).getSize(new H);a.scale.set(e.w/(o.x||1),e.h/(o.y||1),e.d/(o.z||1));let s=new ir().setFromObject(a),c=s.getCenter(new H);a.position.set(-c.x,-s.min.y,-c.z),vm(a),r.remove(n),r.add(a),t?.()}).catch(()=>{})}else{let t=Zm[e.kind]??Zm.box;r.add(t(e)),Lm(r)}return r.traverse(t=>{t.isMesh&&(t.userData.itemId=e.id)}),bh(n,e),n}function bh(e,t){e.position.set(t.x,t.elev,t.z),e.rotation.y=It.degToRad(t.rot)}var xh=.09,Sh=.15,Ch=(e,t)=>e.walls.find(e=>e.id===t);function wh(e,t){let n=J(t),r=Ud(e,t),[i,a]=Zd(e,t),o=t.railing?.1:r/2;return n.horiz?[n.u0-i,n.c-o,n.u1+a,n.c+o]:[n.c-o,n.u0-i,n.c+o,n.u1+a]}function Th(e,t,n,r,i){let a=Math.abs(Math.sin(i*Math.PI/180))>.5,o=(a?r:n)/2,s=(a?n:r)/2;return[e-o,t-s,e+o,t+s]}var Eh=e=>e.replace(` yatak odası`,``).replace(`Yatak odası`,`Yatak`).replace(`Antre - hol`,`Hol`);function Dh(e,t,n){let r=J(t),i=Ud(e,t),a=[],o=[],s=0,c=Math.max(1,Math.round((r.u1-r.u0)/.3));for(let t=0;t<c;t++){let l=r.u0+(t+.5)*(r.u1-r.u0)/c,u=r.c+n*(i/2+.15),d=r.horiz?Jd(e,l,u):Jd(e,u,l);if(!d)s++;else{let e=d.outdoor?o:a,t=Eh(d.name);e.includes(t)||e.push(t)}}return{indoor:a,outdoor:o,outsideFrac:s/c}}var Oh=e=>e.length>3?`${e.slice(0,3).join(`, `)}…`:e.join(`, `);function kh(e,t){let n=Dh(e,t,1),r=Dh(e,t,-1);if(n.indoor.length&&r.indoor.length)return`${Oh(n.indoor)} / ${Oh(r.indoor)} arası duvar`;let[i,a]=n.indoor.length?[n,r]:[r,n];return i.indoor.length?a.outsideFrac<.5&&a.outdoor.length?`${Oh(i.indoor)} / ${Oh(a.outdoor)} arası duvar`:`${Oh(i.indoor)} dış duvarı`:`Duvar`}function Ah(e,t,n,r){let i=J(t),a=Ud(e,t),o=i.c+n*(a/2+.15);return i.horiz?Jd(e,r,o):Jd(e,o,r)}function jh(e,t,n){let r=J(t),i=0;for(let a of e.walls){if(a===t||a.railing)continue;let o=J(a);o.horiz===r.horiz||Math.abs(o.c-n)>.001||r.c<o.u0-.001||r.c>o.u1+.001||(i=Math.max(i,Ud(e,a)/2))}return i}function Mh(e,t,n){let r=J(t);return e.walls.find(e=>{if(e===t||e.railing)return!1;let i=J(e);return i.horiz!==r.horiz&&Math.abs(i.c-n)<.001&&r.c>=i.u0-.001&&r.c<=i.u1+.001})}function Nh(e,t){let n=Ch(e,t.wallId);if(!n||n.railing)return null;let r=J(n),i=Ud(e,n),a=t.side,o=+!r.horiz,s=1-o,c=r.c+a*i/2,l=c+a*xh,u=r.u0-jh(e,n,r.u0),d=r.u1+jh(e,n,r.u1),f=n,p=n,m=new Set([n]);for(let t=!0;t;){t=!1;for(let n of e.walls){if(m.has(n)||n.railing)continue;let i=J(n);if(i.horiz!==r.horiz||Math.abs(i.c+a*Ud(e,n)/2-c)>.003)continue;let o=i.u0-jh(e,n,i.u0),s=i.u1+jh(e,n,i.u1);s<u-.02||o>d+.02||(m.add(n),t=!0,o<u&&(u=o,f=n),s>d&&(d=s,p=n))}}let h,g,_=Math.min(c,c-a*.05),v=Math.max(c,c-a*.05);for(let t of e.columns??[]){let e=t.r;Math.min(e[s+2],v)-Math.max(e[s],_)<=.002||e[o+2]<u-.002||e[o]>d+.002||(e[o]<u-.002&&(u=e[o],h=t),e[o+2]>d+.002&&(d=e[o+2],g=t))}let y=[],b=e=>l>e[s]+1e-4&&l<e[s+2]-1e-4;for(let t of e.walls){if(m.has(t))continue;let n=wh(e,t);b(n)&&y.push({a:n[o],b:n[o+2],kind:`wall`,id:t.id})}for(let t of e.columns??[])b(t.r)&&y.push({a:t.r[o],b:t.r[o+2],kind:`col`,id:t.id});let x=Math.min(Math.max(t.u,u+.005),d-.005);for(let e=0;e<6;e++){let e=y.find(e=>e.a<x-1e-4&&e.b>x+1e-4);if(!e)break;let t=e.a-.005,n=e.b+.005;x=x-e.a<e.b-x&&t>u||n>=d?t:n}let S=u,C=d,w=null,T=null;for(let e of y)e.b<=x+1e-4&&e.b>S&&(S=e.b,w=e),e.a>=x-1e-4&&e.a<C&&(C=e.a,T=e);if(C-S<.02)return null;let E=(t,n,r,i,a)=>{if(n)return{u:r,kind:n.kind,id:n.id};if(i)return{u:r,kind:`tip`,id:a.id,col:i.id};let o=J(a),s=Mh(e,a,t===0?o.u0:o.u1);return s?{u:r,kind:`wall`,id:s.id}:{u:r,kind:`tip`,id:a.id}},D=[E(0,w,S,h,f),E(1,T,C,g,p)],O=e.openings.filter(e=>e.wall===n.id&&e.pos+e.w/2>S+.005&&e.pos-e.w/2<C-.005).sort((e,t)=>e.pos-t.pos),k=[],A=S,j=D[0];for(let e of O){let t=Math.max(S,e.pos-e.w/2),n=Math.min(C,e.pos+e.w/2);t-A>.005&&k.push({u0:A,u1:t,e0:j,e1:{u:t,kind:`open`,id:e.id}}),k.push({u0:t,u1:n,open:e.id}),A=n,j={u:n,kind:`open`,id:e.id}}C-A>.005&&k.push({u0:A,u1:C,e0:j,e1:D[1]});let M=S,N=C,P=D,ee=!1;if(t.scope===`seg`&&O.length){let e=k.filter(e=>!e.open),t=e=>x<e.u0?e.u0-x:x>e.u1?x-e.u1:0,n=e.sort((e,n)=>t(e)-t(n))[0];n&&(M=n.u0,N=n.u1,P=[n.e0,n.e1],ee=!0,x=Math.min(Math.max(x,M+.005),N-.005))}let F=(M+N)/2;return{ref:{...t,u:x},wall:n,horiz:r.horiz,c:r.c,t:i,fv:c,u0:M,u1:N,len:N-M,room:Ah(e,n,a,F),other:Ah(e,n,a===1?-1:1,F),ends:P,full:{u0:S,u1:C,len:C-S},segs:k.map(e=>({u0:e.u0,u1:e.u1,open:e.open})),isSeg:ee}}function Ph(e,t){let n=J(t),r=[];for(let i of e.walls){if(!!i.railing!=!!t.railing)continue;let e=J(i);e.horiz===n.horiz&&Math.abs(e.c-n.c)<.001&&r.push(i)}let i=!0;for(;i;){i=!1;for(let t of e.walls){if(r.includes(t)||t.railing)continue;let a=J(t);if(a.horiz!==n.horiz)continue;let o=Ud(e,t);for(let n of r){let s=J(n),c=Ud(e,n);if(!(a.u0>s.u1+.02||a.u1<s.u0-.02)&&(Math.abs(a.c-o/2-(s.c-c/2))<.003||Math.abs(a.c+o/2-(s.c+c/2))<.003)){r.push(t),i=!0;break}}}}return r.map(e=>e.id)}function Fh(e,t,n,r){if(Math.abs(r)<1e-7)return;let i=n.map(t=>Ch(e,t)).filter(e=>!!e);if(!i.length)return;let a=J(i[0]),o=+!!a.horiz,s=1-o,c=i.map(t=>{let n=J(t),[r,i]=Zd(e,t);return{w:t,c:n.c,t:Ud(e,t),u0:n.u0-r,u1:n.u1+i}}),l=(e,t,n=.01)=>e>=t.u0-n&&e<=t.u1+n,u=(e,t,n)=>c.some(r=>Math.abs(e-r.c)<=r.t/2+n&&l(t,r)),d=(e,t)=>c.some(n=>{if(e[s+2]<n.u0-.01||e[s]>n.u1+.01)return!1;let r=n.c-n.t/2,i=n.c+n.t/2;return Math.abs(e[o]-i)<=t||Math.abs(e[o+2]-r)<=t||e[o]<n.c&&e[o+2]>n.c}),f=[];for(let t of e.walls)if(!n.includes(t.id)&&J(t).horiz!==a.horiz)for(let e of[t.a,t.b])u(e[o],e[s],.002)&&(e[o]+=r,t.ext&&f.push(t));for(let t of e.openings){let i=Ch(e,t.wall);if(!i||n.includes(i.id))continue;let o=J(i);if(o.horiz===a.horiz)continue;let s=t.pos-t.w/2,u=t.pos+t.w/2;c.some(e=>l(o.c,e)&&Math.max(s-(e.c+e.t/2),e.c-e.t/2-u)<=Sh)&&(t.pos+=r)}for(let t of e.rooms){let e=Kd(t),n=e.map(e=>[...e]),i=new Set;for(let e of[t.rect,...t.rects??[]])if(!i.has(e)){i.add(e);for(let t of[o,o+2])c.some(n=>Math.abs(e[t]-n.c)<.001&&e[s+2]>n.u0-.3&&e[s]<n.u1+.3)&&(e[t]+=r)}t.lights?.forEach(t=>{let r=n.findIndex(e=>t[0]>=e[0]-1e-6&&t[0]<=e[2]+1e-6&&t[1]>=e[1]-1e-6&&t[1]<=e[3]+1e-6);if(r<0)return;let i=n[r],a=e[r],s=i[o+2]-i[o];s>1e-6&&(t[o]=a[o]+(t[o]-i[o])/s*(a[o+2]-a[o]))})}let p=[],m=(e,t=!1)=>{for(let n of c){if(e[s+2]<n.u0-.01||e[s]>n.u1+.01)continue;let i=n.c-n.t/2,a=n.c+n.t/2;if(!t&&(e[s+2]<n.u0+.01||e[s]>n.u1-.01)){let t=e=>Math.abs(e-i)<.004||Math.abs(e-a)<.004;if(t(e[o+2])&&e[o+2]-e[o]>.15){e[o+2]+=r;return}if(t(e[o])&&e[o+2]-e[o]>.15){e[o]+=r;return}continue}let c=e[o]>=i-.003&&e[o+2]<=a+.003,l=e[o]<n.c-1e-4&&e[o+2]>n.c+1e-4,u=Math.abs(e[o]-a)<.004,d=Math.abs(e[o+2]-i)<.004;if(c||l||(u||d)&&e[o+2]-e[o]<=.5){t&&p.push([...e]),e[o]+=r,e[o+2]+=r;return}if(u){e[o]+=r;return}if(d){e[o+2]+=r;return}}};for(let t of e.columns??[])m(t.r,!0);for(let t of e.beams??[])m(t.r);for(let t of e.pipes??[]){let e=t.pts.map(e=>u(e[o],e[s],.1)),n=!0;for(;n;){n=!1;for(let r=0;r+1<t.pts.length;r++)Math.abs(t.pts[r][o]-t.pts[r+1][o])<1e-6&&e[r]!==e[r+1]&&(e[r]=e[r+1]=!0,n=!0)}t.pts.forEach((t,n)=>{e[n]&&(t[o]+=r)})}for(let t of e.fixtures)d(Th(t.x,t.z,t.w,t.d,t.rot),.05)&&(o===0?t.x+=r:t.z+=r);let h=(e,t)=>d(e,t)||p.some(n=>Lh(e,n,o,t));for(let e of t)Rh(e.items,h,o,r);for(let e of c)e.w.a[o]+=r,e.w.b[o]+=r;for(let t of f)Ih(e,t)}function Ih(e,t){let n=J(t);if(n.u1-n.u0>2)return;let r=Ud(e,t),i=e.walls.find(e=>{if(e===t||e.ext||e.railing)return!1;let r=J(e);return r.horiz===n.horiz&&Math.abs(r.c-n.c)<.1&&r.u0<n.u1+.15&&r.u1>n.u0-.15});if(!i)return;let a=J(i),o=Ud(e,i),s=(n.u0+n.u1)/2,c=t=>n.horiz?Jd(e,s,t):Jd(e,t,s),l=c(n.c-r/2-.05),u=c(n.c+r/2+.05);if(!!l==!!u)return;let d=u?a.c+o/2-r/2:a.c-o/2+r/2;if(!(u?Math.abs(n.c-r/2-(a.c-o/2))<.004:Math.abs(n.c+r/2-(a.c+o/2))<.004)||Math.abs(d-n.c)<.003)return;let f=+!!n.horiz,p=1-f,m=n.c;for(let r of e.walls)if(r!==t&&J(r).horiz!==n.horiz)for(let e of[r.a,r.b])Math.abs(e[f]-m)<.002&&e[p]>=n.u0-.002&&e[p]<=n.u1+.002&&(e[f]=d);t.a[f]=d,t.b[f]=d}function Lh(e,t,n,r){let i=1-n;return e[i]<t[i+2]-.005&&e[i+2]>t[i]+.005&&(Math.abs(e[n+2]-t[n])<=r||Math.abs(e[n]-t[n+2])<=r)}function Rh(e,t,n,r){let i=e=>Th(e.x,e.z,e.w,e.d,e.rot),a=(e,t,n,r)=>t[0]<r[2]-.002&&t[2]>r[0]+.002&&t[1]<r[3]-.002&&t[3]>r[1]+.002&&e.elev<n.elev+n.h&&n.elev<e.elev+e.h,o=[],s=new Map,c=e=>{s.set(e,i(e)),n===0?e.x+=r:e.z+=r,o.push(e)};for(let n of e)n.elev<=.05&&t(i(n),.03)&&c(n);for(let n of e)n.elev<=.05||o.includes(n)||(o.some(e=>{let t=s.get(e);return n.x>t[0]&&n.x<t[2]&&n.z>t[1]&&n.z<t[3]&&n.elev>=e.elev+e.h-.05})||t(i(n),.03))&&c(n);for(let t=0;t<6;t++){let t=!1;for(let n of e){if(o.includes(n)||n.kind===`rug`)continue;let e=i(n);o.some(t=>t.kind!==`rug`&&a(n,e,t,i(t))&&!a(n,e,t,s.get(t)))&&(c(n),t=!0)}if(!t)break}}function zh(e,t,n,r,i){let a=Ch(e,t);if(!a)return;let o=J(a),s=+!o.horiz,c=n===0?o.u0:o.u1;for(let e of[a.a,a.b])Math.abs(e[s]-c)<1e-6&&(e[s]+=r);let l=i?e.columns.find(e=>e.id===i):void 0;l&&(l.r[s]+=r,l.r[s+2]+=r)}function Bh(e,t){return{pos:Dh(e,t,1).indoor.length>0,neg:Dh(e,t,-1).indoor.length>0}}function Vh(e,t,n,r){let i=Ud(e,n),a=r-i;if(Math.abs(a)<1e-5)return;let o=Bh(e,n);if(o.pos!==o.neg){let r=o.pos?-1:1;Fh(e,t,[n.id],r*a/2)}let s=J(n),c=+!!s.horiz,l=1-c,[u,d]=Zd(e,n),f=s.u0-u,p=s.u1+d;for(let n of[1,-1]){let r=s.c+n*i/2,o=n*a/2,u=(e,t)=>e[l+2]>=f-.01&&e[l]<=p+.01&&(n===1?Math.abs(e[c]-r)<=t:Math.abs(e[c+2]-r)<=t),d=[];for(let t of[...e.columns??[],...e.beams??[]])u(t.r,.004)&&(t.r[c+2]-t.r[c]<=.5?(d.push([...t.r]),t.r[c]+=o,t.r[c+2]+=o):n===1?t.r[c]+=o:t.r[c+2]+=o);let m=(e,t)=>u(e,t)||d.some(n=>Lh(e,n,c,t));for(let t of e.fixtures)m(Th(t.x,t.z,t.w,t.d,t.rot),.03)&&(c===0?t.x+=o:t.z+=o);for(let e of t)Rh(e.items,m,c,o)}n.t=r}var Hh=e=>`${Math.round(e*1e3)/10}`;function Uh(e,t){let n=[],r=J(t.wall),i=+!r.horiz,a=1-i;return[0,1].forEach(o=>{let s=t.ends[o],c=o===0?-1:1;if(s.kind===`wall`){let t=Ch(e,s.id),r=Ph(e,t);n.push({key:`w:${s.id}:${o}`,end:o,ext:r.some(t=>Ch(e,t).ext),title:`${kh(e,t)} kayar`,hl:{walls:r,cols:[]},apply:(e,t,n)=>Fh(e,t,r,c*n)})}else if(s.kind===`col`){let t=e.columns.find(e=>e.id===s.id),l=t.r[i+2]-t.r[i];n.push({key:`c:${s.id}:${o}`,end:o,ext:!1,title:`${t.name} ${l>.5?`uzar / kısalır`:`kalınlaşır / incelir`} (şu an ${Hh(l)} cm)`,hl:{walls:[],cols:[t.id]},apply:(e,n,r)=>{let a=e.columns.find(e=>e.id===t.id);a&&(o===0?a.r[i+2]-=r:a.r[i]+=r)}});let u=o===0?t.r[i]:t.r[i+2],d=e.walls.find(n=>{if(n.railing)return!1;let i=J(n);if(i.horiz===r.horiz)return!1;let s=Ud(e,n),c=o===0?i.c+s/2:i.c-s/2,[l,d]=Zd(e,n);return Math.abs(c-u)<.004&&t.r[a+2]>i.u0-l&&t.r[a]<i.u1+d});if(d&&l<=.5){let r=Ph(e,d);n.push({key:`cw:${d.id}:${o}`,end:o,ext:r.some(t=>Ch(e,t).ext),title:`${kh(e,d)} kayar (perde ile birlikte)`,hl:{walls:r,cols:[t.id]},apply:(e,t,n)=>Fh(e,t,r,c*n)})}}else if(s.kind===`open`){let t=e.openings.find(e=>e.id===s.id);t&&n.push({key:`o:${t.id}:${o}`,end:o,ext:!1,title:`${t.name} kayar (duvar yerinde kalır)`,hl:{walls:[],cols:[],ops:[t.id]},apply:(e,n,r)=>{let i=e.openings.find(e=>e.id===t.id);i&&(i.pos+=c*r)}})}else{let t=s.col?e.columns.find(e=>e.id===s.col):void 0,r=Ch(e,s.id);n.push({key:`t:${s.id}:${o}`,end:o,ext:!!r.ext,title:`Duvarın boşta biten ucu uzar / kısalır${t?` (${t.name} ile birlikte)`:``}`,hl:{walls:[r.id],cols:t?[t.id]:[]},apply:(e,n,i)=>zh(e,r.id,o,c*i,t?.id)})}}),n}function Wh(e,t,n,r){let i=r-t.len,a=JSON.parse(JSON.stringify(e));n.apply(a,[],i);let o=n.end===0?t.u1-.03:t.u0+.03,s=Nh(a,{...t.ref,u:o}),c={ok:!0,newLen:s?.len??NaN,rooms:[],measWarn:[],warn:[],cross:[]};(!s||Math.abs(s.len-r)>.004)&&(c.ok=!1,c.why=`Bu uçla istenen ölçüye ulaşılamıyor (araya başka bir duvar giriyor).`);for(let e of a.rooms)for(let t of Kd(e))(t[2]-t[0]<.15||t[3]-t[1]<.15)&&(c.ok=!1,c.why=`${e.name} ortadan kalkıyor.`);if(Math.abs(i)>1e-4){for(let t of e.rooms){let n=a.rooms.find(e=>e.id===t.id);if(!n)continue;let r=ef(e,t),i=ef(a,n);Math.abs(i-r)>.004&&c.rooms.push({id:t.id,name:t.name,before:r,after:i})}for(let n of e.walls)for(let r of n.meas??[]){if(n.id===t.wall.id&&r.s===t.ref.side&&r.u>t.u0-.01&&r.u<t.u1+.01)continue;let i=Nh(e,{wallId:n.id,side:r.s,u:r.u,scope:r.seg?`seg`:`full`}),o=Nh(a,{wallId:n.id,side:r.s,u:r.u,scope:r.seg?`seg`:`full`});i&&o&&Math.abs(o.len-i.len)>.003&&c.measWarn.push(`${i.room?Eh(i.room.name)+` · `:``}${kh(e,n)}: ${Hh(i.len)} → ${Hh(o.len)} cm`)}let n=(e,t)=>{let n=Ch(e,t.wall);if(!n)return``;let r=J(n),i=Ud(e,n)/2+.15;return[-1,1].map(n=>(r.horiz?Jd(e,t.pos,r.c+n*i):Jd(e,r.c+n*i,t.pos))?.id??`-`).join(`|`)};for(let t of a.openings){let r=e.openings.find(e=>e.id===t.id);!r||Math.abs(r.pos-t.pos)<1e-4||n(e,r)!==n(a,t)&&c.cross.push(`${t.name} başka bir odaya açılır hâle geliyor`)}for(let e of a.openings){let t=Ch(a,e.wall);if(!t)continue;let n=J(t),r=e.pos-e.w/2,i=e.pos+e.w/2;for(let o of a.walls){if(o===t||o.railing)continue;let s=J(o);if(s.horiz===n.horiz||n.c<s.u0-.01||n.c>s.u1+.01)continue;let l=Ud(a,o);if(s.c+l/2>r+.005&&s.c-l/2<i-.005){c.warn.push(`${e.name} duvarla çakışıyor`);break}}}}return c}function Gh(e,t,n,r=t.len+.1){let i=0,a=1/0,o=Math.abs(r-t.len);return n.forEach((n,s)=>{let c=Wh(e,t,n,r),l=n.key.startsWith(`o:`)&&o>.5?20:0,u=(c.ok?0:1e3)+c.cross.length*500+c.measWarn.length*100+c.warn.length*30+l+(n.ext?10:0)+c.rooms.length+(n.end===1?0:.5);u<a&&(a=u,i=s)}),i}function Kh(e,t,n){let r=(e.meas??[]).filter(e=>!(e.s===t.ref.side&&!!e.seg===t.isSeg&&e.u>t.u0-.01&&e.u<t.u1+.01));r.push({s:t.ref.side,u:(t.u0+t.u1)/2,len:n,...t.isSeg?{seg:!0}:{}}),e.meas=r}function qh(e){let t=(e.wall.meas??[]).find(t=>t.s===e.ref.side&&!!t.seg===e.isSeg&&t.u>e.u0-.01&&t.u<e.u1+.01);return t?{len:t.len,valid:Math.abs(t.len-e.len)<.004}:null}function Jh(e){for(let[t,n,r,i]of[[`E_S`,-1,1.4,2.25],[`E_W`,1,4,6.5],[`E_jog`,-1,.7,1.2]]){let a=Ch(e,t),o=a?Nh(e,{wallId:t,side:n,u:r}):null;a&&o&&!qh(o)&&Kh(a,o,i)}}function Yh(e,t){let n=e.columns?.find(e=>e.id===t);if(!n)return null;let r=n.r,i=null;for(let t of e.walls){if(t.railing)continue;let n=J(t),a=Ud(e,t),o=+!n.horiz,s=1-o,[c,l]=Zd(e,t),u=Math.min(r[o+2],n.u1+l)-Math.max(r[o],n.u0-c);if(u<.02)continue;let d=null;Math.abs(r[s]-(n.c+a/2))<.004?d=!1:Math.abs(r[s+2]-(n.c-a/2))<.004&&(d=!0),d!==null&&(!i||u>i.ov)&&(i={w:t,ui:o,hi:d,ov:u})}let a=i?i.ui:r[2]-r[0]>=r[3]-r[1]?0:1,o=1-a,s=i?i.hi:!1,c=(t,n)=>e.walls.some(i=>{if(i.railing)return!1;let s=J(i);if(+!!s.horiz!==a||Math.abs(s.c+n*Ud(e,i)/2-t)>.004)return!1;let[c,l]=Zd(e,i);return r[o+2]>s.u0-c+.005&&r[o]<s.u1+l-.005}),l=c(r[a],1),u=c(r[a+2],-1),d=l&&u?-1:l?1:+!u,f=s?-1:1,p;if(i&&d>=0){let t=d===0?r[a]:r[a+2],n=Nh(e,{wallId:i.w.id,side:f,u:d===0?t-.05:t+.05});if(n){let e=d===0?t-n.u0:n.u1-t;e>.01&&(p={len:e,ref:n.ref})}}return{col:n,wall:i?.w,ui:a,vi:o,gluedHi:s,side:f,depth:r[o+2]-r[o],len:r[a+2]-r[a],freeEnd:d,rest:p}}function Xh(e,t,n,r){let i=e=>Th(e.x,e.z,e.w,e.d,e.rot),a=e=>e[0]<t[2]-.002&&e[2]>t[0]+.002&&e[1]<t[3]-.002&&e[3]>t[1]+.002,o=e=>r<0?t[n]-.002-e[n+2]:t[n+2]+.002-e[n],s=(e,t)=>{n===0?e.x+=t:e.z+=t},c=[];for(let t of e){if(t.kind===`rug`||t.elev>.05)continue;let e=i(t);a(e)&&c.push([t,e,o(e)])}for(let t of e){if(t.kind===`rug`||t.elev<=.05)continue;let e=c.find(([e,n])=>t.x>n[0]&&t.x<n[2]&&t.z>n[1]&&t.z<n[3]&&t.elev>=e.elev+e.h-.05);e&&s(t,e[2])}for(let[e,,t]of c)s(e,t);for(let t of e){if(t.kind===`rug`)continue;let e=i(t);a(e)&&s(t,o(e))}}function Zh(e,t,n,r){let i=Yh(e,n);if(!i)return;let a=i.col.r,o=i.ui,s=i.vi,c=i.gluedHi?s:s+2,l=a[c];a[c]=i.gluedHi?a[s+2]-r:a[s]+r;let u=a[c]-l,d=a[o],f=a[o+2],p=(e,t)=>e[o+2]>d+.005&&e[o]<f-.005&&(i.gluedHi?Math.abs(e[s+2]-l)<=t:Math.abs(e[s]-l)<=t);for(let t of e.fixtures)p(Th(t.x,t.z,t.w,t.d,t.rot),.03)&&(s===0?t.x+=u:t.z+=u);for(let e of t)Rh(e.items,p,s,u),Xh(e.items,a,s,i.gluedHi?-1:1)}function Qh(e,t,n,r){let i=Yh(e,n);if(!i||i.freeEnd<0)return;let a=i.col.r,o=i.ui;i.freeEnd===0?a[o]=a[o+2]-r:a[o+2]=a[o]+r;for(let e of t)Xh(e.items,a,i.vi,i.gluedHi?-1:1)}var $h={recess:2.25,depth:.2};function eg(e,t){let n=e.columns?.find(e=>e.id===`C_salon_guney`),r=Ch(e,`E_W`),i=Ch(e,`E_S`),a=Ch(e,`I_nis_bati`);if(!n||!r||!i||!a)return;let o=J(r).c+Ud(e,r)/2,s=J(i).c-Ud(e,i)/2,c=J(a).c-Ud(e,a)/2;n.r=[o+$h.recess,s-$h.depth,c,s],n.name=`Salon TV duvarı kalın kısmı (240 cm)`,n.est=!1;for(let e of t)Xh(e.items,n.r,1,-1);i.meas=(i.meas??[]).filter(e=>!(e.s===-1&&e.u<c+.01));let l=Nh(e,{wallId:i.id,side:-1,u:o+.5});l&&Kh(i,l,$h.recess)}function tg(e){let t=(t,n,r,i)=>{if(e.fixtures.find(e=>e.id===t))return;let a=Ch(e,r);if(!a)return;let o=J(a),s=Nh(e,{wallId:r,side:-1,u:o.u0+(o.u1-o.u0)*.3});if(!s)return;let c=o.c-Ud(e,a)/2-.05,l=i(s);e.fixtures.push({id:t,type:`radiator`,name:n,x:o.horiz?l:c,z:o.horiz?c:l,rot:-90,w:.8,d:.1,h:.6,elev:.12})};t(`f_rad_salon_dogu`,`Petek (salon, balkon kapısı yanı)`,`I_salon_mutfak`,e=>e.u0+.43+.4),t(`f_rad_salon_yemek`,`Petek (yemek bölümü, girinti duvarı)`,`E_jog`,e=>(e.u0+e.u1)/2+.04)}function ng(e,t){let n=t=>Ch(e,t),r=(t,r)=>{let i=n(t);return J(i).c+r*Ud(e,i)/2},i=(r,i)=>{let a=n(r);a&&Math.abs(i)>1e-5&&Fh(e,t,Ph(e,a),i)};if(![`E_N2`,`I_kor_kuzey`,`I_hol_guney`,`I_salon_mutfak`,`I_mutfak_y1`,`I_y1_y2`,`I_y2_eb`,`E_E`].every(e=>n(e)))return;let a=r(`E_N2`,1);i(`I_kor_kuzey`,a+3.75-r(`I_kor_kuzey`,-1)),i(`I_hol_guney`,a+4.9-r(`I_hol_guney`,-1));let o=e.fixtures.find(e=>e.id===`f_mutfak`);if(o){let e=o.x-o.d/2-.02;i(`I_mutfak_y1`,r(`I_salon_mutfak`,1)+2.05-e)}let s=e.openings.find(e=>e.id===`o_y1_k`);s&&i(`I_y1_y2`,r(`I_mutfak_y1`,1)+1.55-(s.pos-s.w/2)),i(`I_y2_eb`,r(`I_y1_y2`,1)+2.7-r(`I_y2_eb`,-1)),i(`E_E`,r(`I_y2_eb`,1)+2.6-r(`E_E`,-1)),rg(e);let c=e.rooms.find(e=>e.id===`mutfak`);for(let e of t)for(let t of e.items){if(t.kind!==`kitchenCounter`||!c)continue;let e=c.rect;t.x>e[0]&&t.x<e[2]&&t.z>e[1]&&t.z<e[3]&&(t.w=2.9,t.z=a+1.45)}let l=(t,r,i,a)=>{let o=n(t),s=o?Nh(e,{wallId:t,side:r,u:i}):null;o&&s&&Kh(o,s,a)};l(`I_mutfak_y1`,1,a+1.5,3.75),l(`I_y2_eb`,-1,a+1.5,3.75),l(`I_kor_kuzey`,-1,(r(`I_y1_y2`,1)+r(`I_y2_eb`,-1))/2,2.7);let u=(t,n,r)=>{let i=e.rooms.find(e=>e.id===t);i&&(n&&(i.estW=!1),r&&(i.estD=!1))};u(`mutfak`,!0,!1),u(`yatak1`,!1,!0),u(`yatak2`,!0,!0),u(`ebeveyn`,!0,!0)}function rg(e){let t=e.fixtures.find(e=>e.id===`f_mutfak_boy`),n=Ch(e,`E_N2`);if(e.columns=(e.columns??[]).filter(e=>e.id!==`C_mutfak_dolap_arkasi`),!t||!n)return;let r=J(n).c+Ud(e,n)/2;t.d=.6,t.z=r+2.9+.3}function ig(e,t,n){let r=e=>n.find(t=>t.id===e),i=r(`L_yatak`);i&&(i.w=1.8,i.d=2.05,i.name=`Yatak (160×200, gövde 180 cm)`,i.opts={...i.opts??{},noHead:1});let a=r(`L_komodin`);a&&(a.w=.65,a.name=`Yatak yanı şifonyer (65 cm)`),r(`L_baslik`)||n.push({id:`L_baslik`,kind:`headboardArch`,name:`Yatak başlığı (kemerli, 310 cm)`,w:3.1,d:.1,h:1.25,color:i?.color??`#e9e0d3`,image:i?.image,opts:{wing:.65}});let o=Ch(e,`E_E`);if(!o)return;let s=J(o).c-Ud(e,o)/2,c=e.columns?.find(e=>e.id===`C_eb_perde`),l=(c?c.r[3]:.25)+.005+1.55;for(let e of t){let t=e.items.find(e=>e.libId===`L_yatak`||e.kind===`bedArch`);if(!t)continue;let n=t.x,r=t.z;t.w=1.8,t.d=2.05,t.h=1.25,t.rot=-90,t.name=`Yatak (160×200, gövde 180 cm)`,t.opts={...t.opts??{},noHead:1},t.x=s-.102-t.d/2,t.z=l;let i=e.items.find(e=>e.kind===`headboardArch`);i||(i={id:`i`+Date.now().toString(36)+Math.random().toString(36).slice(2,6),kind:`headboardArch`,name:`Yatak başlığı (kemerli, 310 cm)`,w:3.1,d:.1,h:1.25,x:0,z:0,rot:-90,elev:0,color:t.color,image:t.image,libId:`L_baslik`,opts:{wing:.65}},e.items.push(i)),i.x=s-.051,i.z=l,i.rot=-90;let o=e.items.filter(e=>(e.libId===`L_komodin`||e.kind===`nightstandArch`)&&Math.abs(e.x-n)<2&&Math.abs(e.z-r)<2.5).sort((e,t)=>e.z-t.z);for(;o.length<2;){let t={id:`i`+Date.now().toString(36)+Math.random().toString(36).slice(2,6),kind:`nightstandArch`,name:``,w:.65,d:.4,h:.55,x:0,z:0,rot:-90,elev:0,color:a?.color??`#f2efe9`,image:a?.image,libId:`L_komodin`};e.items.push(t),o.push(t)}o.slice(0,2).forEach((e,t)=>{e.w=.65,e.rot=-90,e.name=`Yatak yanı şifonyer (65 cm)`,e.x=s-.102-e.d/2,e.z=l+(t===0?-1:1)*1.228});let c=e.items.find(e=>e.kind===`rug`&&Math.abs(e.x-n)<1.5&&Math.abs(e.z-r)<.6);c&&(c.z+=l-r)}}function ag(e,t){let n=t=>Ch(e,t);if(![`I_mutfak_y1`,`I_y1_y2`,`I_y2_eb`,`E_E`,`E_N2`,`I_kor_kuzey`].every(e=>n(e)))return;let r=(t,r)=>{let i=n(t);return J(i).c+r*Ud(e,i)/2},i=r(`I_mutfak_y1`,1)+2.55-r(`I_y1_y2`,-1);if(Math.abs(i)>1e-4){let a=e.openings.find(e=>e.id===`o_y1_k`),o=a?.pos,s=r(`I_y1_y2`,1),c=r(`E_E`,-1),l=new Map(e.openings.filter(e=>e.wall===`E_N2`&&e.pos>s&&e.pos<c).map(e=>[e,e.pos])),u=new Map(e.fixtures.filter(e=>e.type===`radiator`&&e.x>s&&e.x<c).map(e=>[e,e.x]));Fh(e,t,Ph(e,n(`I_y1_y2`)),i),a&&o!==void 0&&(a.pos=o),Fh(e,t,Ph(e,n(`I_y2_eb`)),i),Fh(e,t,Ph(e,n(`E_E`)),i);for(let[e,t]of l)e.pos=t+i;for(let[e,t]of u)e.x=t+i}let a=r(`E_N2`,1),o=(r(`I_mutfak_y1`,1)+r(`I_y1_y2`,-1))/2,s=(t,r,i,a,o)=>{let s=n(t),c=s?Nh(e,{wallId:t,side:r,u:i,scope:o}):null;s&&c&&Kh(s,c,a)};s(`E_N2`,1,o,2.55,`full`),s(`I_kor_kuzey`,-1,o,2.55,`full`),s(`I_kor_kuzey`,-1,r(`I_mutfak_y1`,1)+.5,1.55,`seg`),s(`I_mutfak_y1`,1,a+1.5,3.75,`full`);let c=e.rooms.find(e=>e.id===`yatak1`);c&&(c.estW=!1,c.estD=!1)}function og(e,t){let n=t=>Ch(e,t);if(![`E_W`,`E_S`,`E_jog`,`E_inset`,`I_salon_mutfak`,`I_nis_bati`,`E_N2`].every(e=>n(e)))return;let r=(t,r)=>{let i=n(t);return J(i).c+r*Ud(e,i)/2},i=t=>e.columns?.find(e=>e.id===t),a=r(`I_salon_mutfak`,-1),o=i(`C_salon_guney`);o&&(Zh(e,t,o.id,.1),Qh(e,t,o.id,2.2),o.name=`Salon TV duvarı çıkıntılı kısmı (220 cm, 10 cm)`,o.est=!1);let s=a-2.25-r(`E_jog`,-1);if(Math.abs(s)>1e-4){let r=e.openings.find(e=>e.id===`o_salon_p`),i=r?.pos;Fh(e,t,Ph(e,n(`E_jog`)),s),r&&i!==void 0&&(r.pos=i+s)}let c=r(`E_inset`,1),l=o?o.r[1]:r(`E_S`,-1),u=n(`I_salon_mutfak`),d=c+2.75;u.a[1]<u.b[1]?u.b=[u.b[0],d]:u.a=[u.a[0],d];let f=i(`C_pano`);if(f){let t=l-1.43,n=t-f.r[1];f.r=[f.r[0],t,f.r[2],f.r[3]];let r=e.fixtures.find(e=>e.id===`f_pano`);r&&(r.z+=n)}if(n(`E_N1`)){let t=.25,n=r(`E_N1`,1),i=c+t,a=r(`E_W`,1),o=r(`E_jog`,-1);e.beams=e.beams??[];let s=(t,n,r)=>{e.beams.some(e=>e.id===t)||e.beams.push({id:t,name:n,r,drop:.16,est:!0})};s(`K_salon_bant_bati`,`Salon yemek bölümü tavan bandı (batı duvarı)`,[a,n,a+t,i]),s(`K_salon_bant_girinti`,`Salon tavan bandı (girinti duvarı boyunca)`,[o-t,n,o,i])}let p=i(`C_y2_perde`);if(p){let n=p.r[2];Zh(e,t,p.id,.2);for(let t of e.beams??[])Math.abs(t.r[2]-n)<.003&&(t.r=[t.r[0],t.r[1],p.r[2],t.r[3]]);p.name=`Giyinme odası (yatak 2) çıkıntısı (20 cm)`,p.est=!1}let m=r(`E_N2`,1),h=e.fixtures.find(e=>e.id===`f_mutfak_boy`);h&&(h.rot=90,h.w=.6,h.d=.65,h.x=r(`I_salon_mutfak`,1)+h.d/2,h.z=m+2.93+h.w/2,h.name=`Buzdolabı dolabı (60 cm)`);let g=e.rooms.find(e=>e.id===`mutfak`);for(let e of t)for(let t of e.items){if(t.kind!==`kitchenCounter`||!g)continue;let e=g.rect;t.x>e[0]&&t.x<e[2]&&t.z>e[1]&&t.z<e[3]&&(t.w=2.93,t.z=m+1.465)}let _=(t,r,i,a)=>{let o=n(t),s=o?Nh(e,{wallId:t,side:r,u:i,scope:`full`}):null;o&&s&&Kh(o,s,a)};_(`E_S`,-1,r(`E_W`,1)+1.2,2.45),_(`E_inset`,1,a-1.1,2.25),_(`I_salon_mutfak`,-1,c+1.4,2.75),_(`I_nis_bati`,-1,l-.7,1.43);let v=e.rooms.find(e=>e.id===`salon`);v&&(v.estW=!1,v.estD=!1)}function sg(e,t,n){let r=e.columns?.find(e=>e.id===`C_salon_guney`),i=e.rooms.find(e=>e.id===`salon`);if(!r||!i)return;let[a,o,s,c]=r.r,l=Xd(e,i).x0,u=3.84,d=.42,f=e=>Math.round(e*1e4)/1e4;if(a-l<1.9||s-a<1.6||c-o<0||c-o>.2)return;let p=`TV duvarı (ışıklı panel + çıta + konsol + raf)`,m=f(l+.004+u/2),h=f(c-.001-d/2),g={w:u,d,h:f(e.ceilingH-.004),color:`#be9375`,opts:{bx:f(m-a),bd:f(c-o),kule:.5,tasma:.35}};for(let e of t){let t=e.items.findIndex(e=>e.libId===`L_tvunite`),r=e.items.find(e=>e.libId===`L_tv`);if(t<0||!r||e.items.some(e=>e.kind===`tvWall`)||Math.abs(e.items[t].z+e.items[t].d/2-o)>.35)continue;let i={id:`tvduvar_`+e.id,kind:`tvWall`,name:p,x:m,z:h,rot:180,elev:0,libId:`L_tvduvar`,...g,opts:{...g.opts}},a=Hm(i);e.items.splice(t,1,i),r.rot=180,r.x=f(m-(a.px+a.kx)/2),r.z=f(h-a.pz-.004-r.d/2),r.elev=f((a.p0+a.p1)/2-r.h/2),n.some(e=>e.id===`L_tvduvar`)||n.push({id:`L_tvduvar`,kind:`tvWall`,name:p,...g,opts:{...g.opts},note:`Tasarım: 384 cm; panel 299 × 130 cm, asma konsol 334 × 30 cm (yerden 20 cm), raf kulesi 50 × 38 cm.`})}}function cg(e,t,n){let r=e.fixtures.find(e=>e.id===`f_mutfak_boy`),i=Ch(e,`I_salon_mutfak`),a=Ch(e,`E_N2`);if(!r||!i||!a||Math.abs(r.rot-90)>.5)return;let o=e=>Math.round(e*1e4)/1e4,s=2.25,c=.45,l=J(i).c+Ud(e,i)/2,u=r.z-r.w/2;if(u-(J(a).c+Ud(e,a)/2)<2.8||Math.abs(r.x-r.d/2-l)>.03)return;let d=`Kahve köşesi (camlı vitrin + çekmeceli tezgâh)`,f=o(l+.002+c/2),p=o(u-.004-s/2),m={w:s,d:c,h:r.h,color:`#7c675a`,opts:{kule:.4,ust:.33}};n.some(e=>e.id===`L_kahvevitrin`)||n.push({id:`L_kahvevitrin`,kind:`kahveVitrin`,name:d,...m,opts:{...m.opts},note:`Tasarım: 225 × 45 cm; iki uçta 40 cm ışıklı camlı kule, ortada 145 cm çekmeceli mermer tezgâh (91 cm), üstte 33 cm derin dört cam kapaklı dolap.`});for(let e of t)e.items.some(e=>e.libId===`L_ukoltuk`)&&!e.items.some(e=>e.kind===`kahveVitrin`)&&(e.items.some(e=>{let t=Th(e.x,e.z,e.w,e.d,e.rot);return e.kind!==`rug`&&t[0]<l+c&&t[2]>l-.02&&t[1]<u&&t[3]>p-s/2})||e.items.push({id:`kahve_`+e.id,kind:`kahveVitrin`,name:d,x:f,z:p,rot:90,elev:0,libId:`L_kahvevitrin`,...m,opts:{...m.opts}}))}function lg(e,t,n){let r=e=>Math.round(e*1e4)/1e4,i=e=>Math.round(e*1e3)/1e3,a=e.columns?.find(e=>e.id===`C_salon_guney`),o=e.rooms.find(e=>e.id===`salon`),s=o?Xd(e,o).x0:0,c={name:`TV 57"`,w:1.272,d:.06,h:.72},l={w:1.609,d:.4,h:2.036,color:`#bcb2a8`},u=`Kahve köşesi dolabı (160 cm, camlı + çekmeceli)`,d=e=>n.find(t=>t.id===e);for(let e of t){let t=e.items.find(e=>e.kind===`tvWall`);if(t&&a&&o&&!t.opts?.pw&&Math.abs(t.rot-180)<.5){let n=Hm(t),i=t.x+t.w/2,o=n.citSag-n.sol,l=r(a.r[2]-s-.008),u=r((a.r[2]+s)/2),f=r((-l/2+o+l/2-(t.opts?.kule??.5))/2);t.w=l,t.x=u,t.opts={bx:r(u-a.r[0]),bd:t.opts?.bd??0,kule:t.opts?.kule??.5,cit:r(o),kon:r(u+l/2-i),pw:1.9,ph:1.1,pm:f,py:.7};let p=Hm(t),m=e.items.find(e=>e.libId===`L_tv`),h=d(`L_tvduvar`),g=d(`L_tv`);m&&(Object.assign(m,c),m.x=r(u-f),m.z=r(t.z-p.pz-.004-m.d/2),m.elev=r((p.p0+p.p1)/2-m.h/2)),g&&Object.assign(g,c,{note:`57 inç: 126 × 71 cm ekran.`}),h&&Object.assign(h,{w:l,opts:{...t.opts},note:`Tasarım: duvar boyu 464 cm; çıtalar en solda 139 cm, plaka 190 × 110 cm, asma konsol 334 × 30 cm (yerden 20 cm), raf kulesi 50 × 38 cm.`})}let f=e.items.find(e=>e.libId===`L_ukoltuk`);if(f&&o&&Math.abs(f.rot)<.5){let t=i(s+.001+f.w/2)-f.x;if(t<-.005&&t>-.3){for(let n of e.items)(n.kind===`rug`||n.kind===`coffeeTable`)&&Math.abs(n.x-f.x)<f.w/2&&n.z>f.z-f.d/2&&n.z<f.z+f.d/2+.9&&(n.x=i(n.x+t));f.x=i(f.x+t)}}let p=e.items.findIndex(e=>e.kind===`kahveVitrin`&&Math.abs(e.rot-90)<.5);if(p>=0){let t=e.items[p];e.items[p]={id:`kahve20_`+e.id,kind:`kahveDolap`,name:u,x:r(t.x-t.d/2+l.d/2),z:r(t.z+t.w/2-l.w/2),rot:90,elev:0,libId:`L_kahvedolap`,...l},d(`L_kahvedolap`)||n.push({id:`L_kahvedolap`,kind:`kahveDolap`,name:u,...l,note:`Ürün ölçüleri: 160,9 × 203,6 cm; alt dolap 40, üst dolap 25 cm derin; tezgâh 86,8 cm, tezgâh üstü açıklık 45,1 cm.`})}}}function ug(e){let t=e.fixtures.find(e=>e.id===`f_mutfak`&&e.type===`kitchenRun`),n=Ch(e,`I_mutfak_y1`),r=Ch(e,`I_kor_kuzey`);if(!t||!n||!r||Math.abs(t.rot+90)>.5)return;t.opts={...t.opts??{},duzen:1,hob:-(t.w/2-Math.max(.3,t.w-3)-.3)};let i=J(n).c-Ud(e,n)/2,a=J(r).c-Ud(e,r)/2,o=t.z+t.w/2,s=t.x-t.d/2-.028;if(e.columns=e.columns??[],a-o<.12||a-o>.9||e.columns.some(e=>e.id===`C_mutfak`))return;e.columns.push({id:`C_mutfak`,name:`Mutfak köşe çıkıntısı (dolapların bitimi)`,r:[s,o,i,a],est:!1});let c=e.pipes?.find(e=>e.id===`P_gaz`);if(c&&c.pts.length===3){let e=c.pts[0][0],t=.03;c.pts=[c.pts[0],[e,a-t],[s-t,a-t],[s-t,o-t],[i-t,o-t]],c.y=.035,c.down=.42}}function dg(){let e=hf(fg());return e.revision=20,eg(e,[]),tg(e),Jh(e),ng(e,[]),ag(e,[]),og(e,[]),ug(e),e}function fg(){return{version:2,revision:3,source:`KİPTAŞ Yeşilpınar 3+1 kat planı + video + ilan fotoğrafları`,ceilingH:2.7,extT:.268,intT:.145,estCeil:!0,estT:!0,walls:[{id:`E_N1`,a:[.155,.134],b:[2.567,.134],ext:!0},{id:`E_jog`,a:[2.567,.134],b:[2.567,1.402],ext:!0,t:.226},{id:`E_inset`,a:[2.567,1.402],b:[4.711,1.402],ext:!0,t:.248},{id:`E_insetE`,a:[4.711,.134],b:[4.711,1.402],ext:!0,t:.392},{id:`E_N2`,a:[4.711,.134],b:[15.588,.134],ext:!0},{id:`E_E`,a:[15.588,.134],b:[15.588,7.34],ext:!0,t:.165},{id:`E_S`,a:[.155,7.34],b:[15.588,7.34],ext:!0,t:.206},{id:`E_W`,a:[.155,.134],b:[.155,7.34],ext:!0,t:.309},{id:`B_parapet`,a:[.155,-1.3],b:[.155,0],ext:!0,t:.25,h:1.15},{id:`B_rail_N`,a:[.155,-1.3],b:[4.87,-1.3],ext:!0,railing:!0,t:.05,h:1.1},{id:`B_rail_E`,a:[4.87,-1.3],b:[4.87,0],ext:!0,railing:!0,t:.05,h:1.1},{id:`I_salon_mutfak`,a:[4.835,1.402],b:[4.835,4.381],ext:!1,t:.144},{id:`I_kor_kuzey`,a:[4.835,4.381],b:[12.886,4.381],ext:!1},{id:`I_mutfak_y1`,a:[7.516,.134],b:[7.516,4.381],ext:!1,t:.186},{id:`I_y1_y2`,a:[10.093,.134],b:[10.093,4.381],ext:!1,t:.144},{id:`I_y2_eb`,a:[12.886,.134],b:[12.886,4.381],ext:!1,t:.124},{id:`I_eb_kapi`,a:[11.804,4.381],b:[11.804,5.65],ext:!1,t:.144},{id:`I_hol_guney`,a:[6.629,5.65],b:[13.948,5.65],ext:!1,t:.165},{id:`I_nis_bati`,a:[4.835,5.7],b:[4.835,7.34],ext:!1,t:.144},{id:`I_cam_bati`,a:[6.629,5.65],b:[6.629,7.34],ext:!1,t:.144},{id:`I_cam_guney`,a:[6.629,6.98],b:[7.701,6.98],ext:!1,t:.515},{id:`I_cam_dogu`,a:[7.701,5.65],b:[7.701,7.34],ext:!1,t:.186},{id:`I_banyo_saft`,a:[11.155,5.65],b:[11.155,7.34],ext:!1,t:.742},{id:`I_ebanyo_dogu`,a:[13.948,5.65],b:[13.948,7.34],ext:!1,t:.185}],openings:[{id:`o_salon_p`,name:`Salon penceresi (boy)`,wall:`E_N1`,kind:`window`,pos:1.433,w:1.5,h:2.4,sill:.05,est:!0},{id:`o_balkon`,name:`Balkon kapısı`,wall:`E_inset`,kind:`balconyDoor`,pos:3.722,w:.8,h:2.4,sill:0,leafH:2.1,into:`salon`,hinge:`max`,open:70,est:!0},{id:`o_mutfak_p`,name:`Mutfak penceresi`,wall:`E_N2`,kind:`window`,pos:5.495,w:.68,h:2.4,sill:.05,est:!0},{id:`o_y1_p`,name:`Yatak odası 1 penceresi`,wall:`E_N2`,kind:`window`,pos:8.639,w:.66,h:2.4,sill:.05,est:!0},{id:`o_y2_p`,name:`Yatak odası 2 penceresi`,wall:`E_N2`,kind:`window`,pos:11.443,w:.66,h:2.4,sill:.05,est:!0},{id:`o_eb_p1`,name:`Ebeveyn penceresi (sol)`,wall:`E_N2`,kind:`window`,pos:13.698,w:.66,h:2.4,sill:.05,est:!0},{id:`o_eb_p2`,name:`Ebeveyn penceresi (sağ)`,wall:`E_N2`,kind:`window`,pos:14.758,w:.66,h:2.4,sill:.05,est:!0},{id:`o_giris`,name:`Giriş (çelik) kapı`,wall:`E_S`,kind:`entrance`,pos:5.96,w:1,h:2.1,sill:0,into:`hol`,hinge:`max`,open:80,est:!0},{id:`o_mutfak_k`,name:`Mutfak kapısı (buzlu camlı)`,wall:`I_kor_kuzey`,kind:`glassDoor`,pos:6.145,w:.78,h:2.1,sill:0,into:`mutfak`,hinge:`min`,open:88,est:!0},{id:`o_y1_k`,name:`Yatak odası 1 kapısı`,wall:`I_kor_kuzey`,kind:`door`,pos:9.536,w:.82,h:2.1,sill:0,into:`yatak1`,hinge:`max`,open:85,est:!0},{id:`o_y2_k`,name:`Yatak odası 2 kapısı`,wall:`I_kor_kuzey`,kind:`door`,pos:10.639,w:.78,h:2.1,sill:0,into:`yatak2`,hinge:`min`,open:85,est:!0},{id:`o_eb_k`,name:`Ebeveyn odası kapısı`,wall:`I_eb_kapi`,kind:`door`,pos:5.01,w:.86,h:2.1,sill:0,into:`ebeveyn`,hinge:`max`,open:75,est:!0},{id:`o_cam_k`,name:`Çamaşır odası (dolap kapaklı)`,wall:`I_hol_guney`,kind:`closet`,pos:7.155,w:.8,h:2.15,sill:0,into:`hol`,open:0,est:!0},{id:`o_banyo_k`,name:`Banyo kapısı`,wall:`I_hol_guney`,kind:`door`,pos:9.238,w:.72,h:2.1,sill:0,into:`banyo`,hinge:`max`,open:85,est:!0},{id:`o_ebanyo_k`,name:`Ebeveyn banyosu kapısı`,wall:`I_hol_guney`,kind:`door`,pos:12.742,w:.7,h:2.1,sill:0,into:`ebanyo`,hinge:`max`,open:85,est:!0}],rooms:[{id:`salon`,name:`Salon`,rect:[.155,.134,4.835,7.34],rects:[[.155,.134,2.567,1.402],[.155,1.402,4.835,7.34]],floor:`laminate`,finish:`paint`,lights:[[1.45,1.3],[2.5,4.4]],estW:!0,estD:!0},{id:`balkon`,name:`Balkon`,rect:[.155,-1.3,4.87,.134],rects:[[.155,-1.3,4.87,.134],[2.567,.134,4.711,1.402]],floor:`balcony`,finish:`paint`,outdoor:!0,lights:[[3.64,.75]],estW:!0,estD:!0},{id:`mutfak`,name:`Mutfak`,rect:[4.835,.134,7.516,4.381],floor:`tile`,finish:`paint`,estW:!0,estD:!0},{id:`hol`,name:`Antre - hol`,rect:[4.835,4.381,11.804,5.65],rects:[[4.835,4.381,11.804,5.65],[4.835,5.65,6.629,7.34]],floor:`tile`,finish:`paint`,lights:[[5.95,6.45],[8.6,5]],estW:!0,estD:!0},{id:`camasir`,name:`Çamaşır odası`,rect:[6.629,5.65,7.701,6.98],floor:`tile`,finish:`paint`,estW:!0,estD:!0},{id:`banyo`,name:`Banyo`,rect:[7.701,5.65,11.155,7.34],floor:`tile`,finish:`bath`,estW:!0,estD:!0},{id:`yatak1`,name:`Yatak odası 1`,rect:[7.516,.134,10.093,4.381],floor:`laminate`,finish:`paint`,estW:!0,estD:!0},{id:`yatak2`,name:`Yatak odası 2`,rect:[10.093,.134,12.886,4.381],floor:`laminate`,finish:`paint`,estW:!0,estD:!0},{id:`ebeveyn`,name:`Ebeveyn yatak odası`,rect:[12.886,.134,15.588,5.65],rects:[[12.886,.134,15.588,4.381],[11.804,4.381,15.588,5.65],[13.948,5.65,15.588,7.34]],floor:`laminate`,finish:`paint`,lights:[[14.2,2.3],[14.77,6.45]],estW:!0,estD:!0},{id:`ebanyo`,name:`Ebeveyn banyosu`,rect:[11.155,5.65,13.948,7.34],floor:`tile`,finish:`bath`,estW:!0,estD:!0}],columns:[{id:`C_pano`,name:`Pano duvar çıkıntısı (giriş nişi)`,r:[4.763,5.567,5.381,5.794],est:!0},{id:`C_y2_perde`,name:`Yatak odası 2 perde çıkıntısı`,r:[10.165,.268,10.351,2],est:!0},{id:`C_eb_perde`,name:`Ebeveyn kuzeydoğu perde çıkıntısı`,r:[15.381,.268,15.505,2.082],est:!0},...yg.map(e=>({...e,r:[...e.r]}))],beams:[{id:`K_y1_y2`,name:`Yatak odaları arası kiriş`,r:[9.876,.268,10.351,4.309],drop:.32,est:!0},{id:`K_eb_dogu`,name:`Ebeveyn doğu duvarı kirişi`,r:[15.255,.268,15.505,7.237],drop:.32,est:!0},{id:`K_eb_nis`,name:`Giyinme girintisi ağız kirişi`,r:[14.041,5.567,15.255,5.8],drop:.32,est:!0},{id:`K_koridor`,name:`Koridor sonu kirişi`,r:[11.45,4.454,11.732,5.567],drop:.3,est:!0}],pipes:[{id:`P_gaz`,name:`Doğalgaz borusu`,pts:[[6.515,7.2],[6.515,4.24],[7.3,4.24]],y:.07,r:.017,color:`#1b1c1e`}],fixtures:[{id:`f_mutfak`,type:`kitchenRun`,name:`Mutfak tezgâhı`,x:7.123,z:2.072,rot:-90,w:3.6,d:.6,h:.91,opts:{sink:.66,hob:-.92}},{id:`f_mutfak_boy`,type:`tallUnit`,name:`Buzdolabı boy dolabı`,x:5.28,z:4.009,rot:180,w:.75,d:.6,h:2.25},{id:`f_rad_mutfak`,type:`radiator`,name:`Petek`,x:6.1,z:.313,rot:0,w:.45,d:.09,h:.75,elev:.12},{id:`f_rad_y1`,type:`radiator`,name:`Petek`,x:7.88,z:.313,rot:0,w:.4,d:.09,h:.75,elev:.12},{id:`f_rad_y2`,type:`radiator`,name:`Petek`,x:12.04,z:.313,rot:0,w:.4,d:.09,h:.75,elev:.12},{id:`f_rad_eb`,type:`radiator`,name:`Petek`,x:13.158,z:.313,rot:0,w:.36,d:.09,h:.75,elev:.12},{id:`f_b_dus`,type:`shower`,name:`Duş (walk-in)`,x:8.155,z:6.485,rot:90,w:1.5,d:.72,h:2},{id:`f_b_wc`,type:`wc`,name:`Asma klozet`,x:9.1,z:6.967,rot:180,w:.38,d:.54,h:.42},{id:`f_b_lavabo`,type:`vanity`,name:`Lavabo dolabı + ayna`,x:10.554,z:6.37,rot:-90,w:.9,d:.46,h:.85},{id:`f_eb_dus`,type:`shower`,name:`Duş (walk-in)`,x:11.886,z:6.485,rot:90,w:1.5,d:.72,h:2,opts:{dark:1}},{id:`f_eb_wc`,type:`wc`,name:`Asma klozet`,x:12.69,z:6.967,rot:180,w:.38,d:.54,h:.42},{id:`f_eb_lavabo`,type:`vanity`,name:`Lavabo dolabı + ayna`,x:13.626,z:6.4,rot:-90,w:.8,d:.46,h:.85},{id:`f_cam_tesisat`,type:`plumbing`,name:`Çamaşır makinesi tesisatı`,x:7.15,z:6.705,rot:180,w:.5,d:.04,h:.25,elev:.5},{id:`f_cam_hava`,type:`ventBox`,name:`Havalandırma`,x:7.45,z:6.63,rot:180,w:.24,d:.18,h:.14,elev:2.45},{id:`f_pano`,type:`elecPanel`,name:`Sigorta + zayıf akım panosu`,x:5.072,z:5.555,rot:180,w:.4,d:.03,h:.72,elev:1.42},{id:`f_diafon`,type:`intercom`,name:`Görüntülü diafon`,x:6.548,z:6.5,rot:-90,w:.14,d:.025,h:.2,elev:1.42}]}}var pg=0,mg=()=>`i`+Date.now().toString(36)+(pg++).toString(36);function hg(e,t,n,r,i,a,o,s,c,l=0){return{id:mg(),kind:e,name:t,w:n,d:r,h:i,x:a,z:o,rot:s,elev:l,color:c}}function gg(){return[hg(`rug`,`Halı 240×260`,2.4,2.6,.012,2.6,5.25,0,`#b9ab97`),hg(`sofa`,`3’lü koltuk`,2.2,.95,.85,2.6,3.45,0,`#6f7a80`),hg(`armchair`,`Berjer`,.85,.85,.8,.85,5,90,`#b8916a`),hg(`armchair`,`Berjer`,.85,.85,.8,4.25,6.1,-90,`#b8916a`),hg(`coffeeTable`,`Orta sehpa`,1.1,.6,.42,2.6,5.05,0,`#8a6a4a`),hg(`tvUnit`,`TV ünitesi`,1.8,.4,.5,3.1,6.865,180,`#e7e2da`),hg(`tv`,`TV 65"`,1.45,.06,.84,3.1,7.035,180,`#111111`,.9),hg(`diningTable`,`Yemek masası`,1.6,.9,.75,1.4,1.55,90,`#8a6a4a`),hg(`chair`,`Sandalye`,.45,.52,.9,.68,1.15,90,`#3e3e3e`),hg(`chair`,`Sandalye`,.45,.52,.9,.68,1.95,90,`#3e3e3e`),hg(`chair`,`Sandalye`,.45,.52,.9,2.14,1.15,-90,`#3e3e3e`),hg(`chair`,`Sandalye`,.45,.52,.9,2.14,1.95,-90,`#3e3e3e`),hg(`plant`,`Saksı bitki`,.5,.5,1.3,4.45,1.9,0,`#4f7a3a`),hg(`floorLamp`,`Lambader`,.4,.4,1.65,.6,3.3,0,`#d8cbb5`),hg(`diningTable`,`Mutfak masası`,1.1,.7,.75,5.27,2,90,`#e8e3da`),hg(`chair`,`Sandalye`,.42,.48,.88,5.92,1.68,-90,`#d8d4cc`),hg(`chair`,`Sandalye`,.42,.48,.88,5.92,2.32,-90,`#d8d4cc`),hg(`bedSingle`,`Tek kişilik yatak`,1,2.05,.9,8.11,3.28,180,`#a9b9a4`),hg(`desk`,`Çalışma masası`,1,.55,.75,9.25,.6,0,`#e8e3da`),hg(`wardrobe`,`Gardırop`,1.6,.6,2.2,9.72,1.75,-90,`#efece6`),hg(`bedSingle`,`Tek kişilik yatak`,1,2.05,.9,12.32,3.25,180,`#bfc7cc`),hg(`wardrobe`,`Gardırop`,1.5,.6,2.2,10.65,1.1,90,`#efece6`),hg(`desk`,`Çalışma masası`,1,.55,.75,12.3,.66,0,`#e8e3da`),hg(`bedDouble`,`Çift kişilik yatak 180×200`,1.9,2.15,1.05,14.43,3.05,-90,`#c9c2b8`),hg(`nightstand`,`Komodin`,.45,.4,.5,15.18,1.82,-90,`#8a6a4a`),hg(`nightstand`,`Komodin`,.45,.4,.5,15.3,4.25,-90,`#8a6a4a`),hg(`rug`,`Halı 160×230`,2.3,1.6,.012,14.1,3.05,90,`#d6cfc4`),hg(`wardrobe`,`Gardırop (giyinme girintisi)`,1.4,.6,2.2,14.75,6.93,180,`#efece6`),hg(`washer`,`Çamaşır makinesi`,.6,.6,.85,7.15,6.37,180,`#f4f4f4`)]}function _g(){let e={id:`v_ornek`,name:`Örnek yerleşim (standart ölçüler)`,items:gg()},t={id:`v_tasarim1`,name:`Tasarım 1 · çalışma odası + giyinme odası`,items:Eg(e.items)},n={plan:fg(),library:[],variants:[t,e,{id:`v_bos`,name:`Boş daire`,items:[]}],activeVariant:t.id};return yf(n),n.variants=n.variants.filter(e=>!vg.includes(e.id)),n.plan.revision=20,eg(n.plan,n.variants),tg(n.plan),Jh(n.plan),ng(n.plan,n.variants),ig(n.plan,n.variants,n.library),ag(n.plan,n.variants),og(n.plan,n.variants),ug(n.plan),sg(n.plan,n.variants,n.library),cg(n.plan,n.variants,n.library),lg(n.plan,n.variants,n.library),n}var vg=[`v_tasarim1`,`v_ornek`],yg=[{id:`C_salon_guney`,name:`Salon güney duvarı çıkıntısı (TV duvarı)`,r:[2.351,7.072,4.763,7.237],est:!0},{id:`C_nis_guney`,name:`Giriş nişi güney çıkıntısı`,r:[4.907,7.072,5.381,7.237],est:!0}],bg=[4.835,.134,7.516,4.381],xg=[7.516,.134,10.093,4.381],Sg=[10.093,.134,12.886,4.381],Cg=(e,t)=>e.x>t[0]&&e.x<t[2]&&e.z>t[1]&&e.z<t[3],wg=e=>e.x<4.8&&e.z>1.4&&e.z<7.3;function Tg(e,t=3.1){for(let n of e)wg(n)&&(n.kind===`tv`&&n.z>6.9&&(n.x=t,n.z=7.035),n.kind===`tvUnit`&&n.z>6.5&&(n.x=t,n.z=6.865),n.kind===`armchair`&&n.x>3.8&&n.z>5.8&&n.z<6.8&&(n.z=6.1))}function Eg(e){let t=e.filter(e=>!Cg(e,bg)&&!Cg(e,xg)&&!Cg(e,Sg)).map(e=>({...e,id:mg()}));Tg(t,3.45);for(let e=t.length-1;e>=0;e--){let n=t[e];wg(n)&&((n.kind===`sofa`||n.kind===`coffeeTable`)&&n.z>2.5&&n.z<6.5&&(n.x=3.45),n.kind===`rug`&&n.z>3.5&&n.z<6.6&&(n.x=3.45),n.kind===`armchair`&&n.x>3.8&&t.splice(e,1))}return t.push(hg(`kitchenCounter`,`Mutfak tezgâhı (batı duvarı)`,3.43,.6,.91,5.212,1.988,90,`#f7f7f5`),hg(`cornerSofa`,`L koltuk`,2.5,1.5,.85,8.361,3.054,90,`#8c8f88`),hg(`desk`,`Çalışma masası`,1.2,.6,.75,8.85,.62,0,`#e8e3da`),hg(`officeChair`,`Çalışma sandalyesi`,.6,.6,1.05,8.85,1.3,180,`#2f2f2f`),hg(`openCloset`,`Açık giyinme dolabı (askılı)`,1.6,.6,2.3,10.653,1.08,90,`#d9c3a5`),hg(`openCloset`,`Açık giyinme dolabı (raflı)`,1.6,.6,2.3,10.653,2.685,90,`#d9c3a5`),hg(`wardrobe`,`Kapaklı dolap`,1.85,.6,2.3,12.523,1.375,-90,`#efece6`),hg(`wardrobe`,`Kapaklı dolap`,1.85,.6,2.3,12.523,3.23,-90,`#efece6`),hg(`vanityTable`,`Makyaj masası (aynalı)`,.85,.45,1.45,11.55,4.08,180,`#efece6`),hg(`pouf`,`Puf`,.45,.45,.42,11.55,3.5,0,`#c9b8a6`),hg(`rug`,`Koşucu halı`,1,2.4,.012,11.59,2.2,0,`#cbbfae`)),t}var Dg=.25,Og=.12,kg=(e,t,n,r,i={})=>({id:e,a:t,b:n,ext:r,...i}),Ag=(e,t,n,r,i,a,o,s,c={})=>({id:e,name:t,wall:n,kind:r,pos:i,w:a,h:o,sill:s,est:!0,...c}),jg=(e,t,n,r,i,a={})=>({id:e,name:t,rect:n,floor:r,finish:i,estW:!0,estD:!0,...a}),Mg=(e,t,n,r,i,a,o,s,c,l={})=>({id:e,type:t,name:n,x:r,z:i,rot:a,w:o,d:s,h:c,...l}),Ng=(e,t,n)=>({id:e,name:t,r:n,est:!0}),Pg=(e,t,n,r)=>({id:e,name:t,r:n,drop:r,est:!0});function Fg(){let e={version:2,revision:1,house:`ev2`,source:`Ev 2 · fotoğraflar + gezinti videosu + kullanıcı ölçüleri (ebeveyn odası, mutfak)`,ceilingH:2.7,extT:Dg,intT:Og,estCeil:!0,estT:!0,walls:[kg(`E2_N1`,[0,0],[4.53,0],!0),kg(`E2_jog`,[4.53,0],[4.53,1.1],!0),kg(`E2_N2`,[4.53,1.1],[8.03,1.1],!0),kg(`E2_E1`,[8.03,1.1],[8.03,6.55],!0),kg(`E2_S1`,[6.88,6.55],[8.03,6.55],!0),kg(`E2_E2`,[6.88,6.485],[6.88,15.81],!0),kg(`E2_S`,[0,15.81],[6.88,15.81],!0),kg(`E2_W`,[0,0],[0,15.81],!0),kg(`I2_B`,[1.845,0],[1.845,6.485],!1),kg(`I2_hol_kuzey`,[0,6.485],[6.88,6.485],!1),kg(`I2_hol_dogu`,[3.065,6.485],[3.065,12.525],!1),kg(`I2_hol_guney`,[0,9.54],[1.845,9.54],!1),kg(`I2_hol_bati`,[1.845,9.54],[1.845,12.525],!1),kg(`I2_cal_giy`,[3.065,9.805],[6.88,9.805],!1),kg(`I2_eb_kuzey`,[0,12.525],[6.88,12.525],!1),kg(`I2_eb_bati`,[1.845,12.525],[1.845,15.81],!1)],openings:[Ag(`o2_giris`,`Giriş (çelik) kapı`,`E2_W`,`entrance`,8,1,2.1,0,{into:`hol`,hinge:`max`,open:80}),Ag(`o2_mutfak_k`,`Mutfak kapısı (buzlu camlı)`,`I2_hol_kuzey`,`glassDoor`,1.32,.8,2.1,0,{into:`mutfak`,hinge:`max`,open:85}),Ag(`o2_salon_g`,`Salon geçişi (kapısız)`,`I2_hol_kuzey`,`passage`,2.43,.95,2.2,0),Ag(`o2_cal_k`,`Çalışma odası kapısı`,`I2_hol_dogu`,`door`,7.95,.8,2.1,0,{into:`calisma`,hinge:`max`,open:85}),Ag(`o2_giy_k`,`Giyinme odası kapısı`,`I2_hol_dogu`,`door`,10.45,.8,2.1,0,{into:`giyinme`,hinge:`max`,open:85}),Ag(`o2_banyo_k`,`Banyo kapısı (kilitli)`,`I2_hol_bati`,`door`,11.1,.75,2.1,0,{into:`banyo`,hinge:`max`,open:85}),Ag(`o2_eb_k`,`Ebeveyn odası kapısı`,`I2_eb_kuzey`,`door`,2.43,.85,2.1,0,{into:`ebeveyn`,hinge:`min`,open:80}),Ag(`o2_ebanyo_k`,`Ebeveyn banyosu kapısı (boşluk 70)`,`I2_eb_bati`,`door`,14.435,.8,2.1,0,{into:`ebeveyn`,hinge:`max`,open:80,est:!1}),Ag(`o2_mutfak_p`,`Mutfak penceresi (boy)`,`E2_N1`,`window`,.955,.9,2.3,.05),Ag(`o2_yemek_p`,`Yemek bölümü penceresi`,`E2_N1`,`window`,3.155,1.8,2.3,.05),Ag(`o2_kose_p`,`Girinti yüzündeki dar pencere`,`E2_jog`,`window`,.675,.6,2.3,.05),Ag(`o2_salon_p`,`Salon penceresi (petek üstü)`,`E2_N2`,`window`,6.55,1.6,1.9,.55),Ag(`o2_cal_p`,`Çalışma odası penceresi`,`E2_E2`,`window`,8.145,1.4,2.3,.05),Ag(`o2_giy_p`,`Giyinme odası penceresi`,`E2_E2`,`window`,11.165,1,2.3,.05),Ag(`o2_eb_p`,`Ebeveyn penceresi (cam kenarı ortası)`,`E2_E2`,`window`,14.135,1.4,2.3,.05)],rooms:[jg(`mutfak`,`Mutfak`,[0,0,1.845,6.485],`tile`,`paint`,{estW:!1,estD:!1}),jg(`salon`,`Salon`,[1.845,0,8.03,6.485],`laminate`,`paint`,{rects:[[1.845,0,4.53,1.1],[1.845,1.1,8.03,6.485]],lights:[[3.15,1],[5.6,3.3]],label:[5,4.6]}),jg(`hol`,`Antre - hol`,[0,6.485,3.065,9.54],`tile`,`paint`,{rects:[[0,6.485,3.065,9.54],[1.845,9.54,3.065,12.525]],lights:[[1.4,8],[2.455,11]]}),jg(`calisma`,`Çalışma odası`,[3.065,6.485,6.88,9.805],`laminate`,`paint`),jg(`giyinme`,`Giyinme odası`,[3.065,9.805,6.88,12.525],`laminate`,`paint`),jg(`banyo`,`Banyo`,[0,9.54,1.845,12.525],`tile`,`bath`),jg(`ebeveyn`,`Ebeveyn yatak odası`,[1.845,12.525,6.88,15.81],`laminate`,`paint`,{estD:!1}),jg(`ebanyo`,`Ebeveyn banyosu`,[0,12.525,1.845,15.81],`tile`,`bath`)],columns:[Ng(`C2_giyinme`,`Giyinme odası köşe kolonu (küp raf arkası)`,[3.125,12.165,4.025,12.465])],beams:[Pg(`K2_yemek`,`Tavan bandı (yemek girintisi)`,[1.905,.125,4.405,.425],.12),Pg(`K2_kose`,`Tavan bandı (girinti yüzü)`,[4.105,.425,4.405,1.225],.12),Pg(`K2_salon`,`Tavan bandı (salon cephesi)`,[4.405,1.225,7.905,1.525],.12),Pg(`K2_mutfak`,`Tavan bandı (mutfak penceresi)`,[.125,.125,1.785,.425],.12),Pg(`K2_calisma`,`Tavan bandı (çalışma odası)`,[6.455,6.545,6.755,9.745],.12),Pg(`K2_giyinme`,`Tavan bandı (giyinme odası)`,[6.455,9.865,6.755,12.465],.12)],pipes:[],fixtures:[Mg(`f2_buzdolabi`,`tallUnit`,`Buzdolabı`,.465,6.075,90,.7,.68,1.85),Mg(`f2_mutfak`,`kitchenRun`,`Mutfak tezgâhı (60 cm, üst dolaplı)`,.425,3,90,5.4,.6,.91,{opts:{sink:-1.6,hob:1}}),Mg(`f2_klima`,`acUnit`,`Klima (split)`,5.2,1.345,0,.9,.24,.3,{elev:2.12}),Mg(`f2_pet_salon`,`radiator`,`Petek (büyük pencere altı)`,6.55,1.3,0,1.2,.09,.45,{elev:.06}),Mg(`f2_pano`,`elecPanel`,`Sigorta + zayıf akım panosu`,1.92,10,90,.4,.03,.8,{elev:1.3}),Mg(`f2_diafon`,`intercom`,`Görüntülü diafon`,.14,8.75,90,.14,.025,.2,{elev:1.42}),Mg(`f2_b_lavabo`,`vanity`,`Lavabo dolabı + ayna`,.355,10.05,90,.8,.46,.85),Mg(`f2_b_wc`,`wc`,`Asma klozet`,.395,10.95,90,.38,.54,.42),Mg(`f2_b_dus`,`shower`,`Duş`,.955,12.015,180,1.4,.9,2),Mg(`f2_eb_lavabo`,`vanity`,`Lavabo dolabı + ayna`,.955,12.815,0,.8,.46,.85),Mg(`f2_eb_wc`,`wc`,`Asma klozet`,.395,14.2,90,.38,.54,.42),Mg(`f2_eb_dus`,`shower`,`Duş`,.955,15.235,180,1.4,.9,2,{opts:{dark:1}})]};return Ig(e),e}function Ig(e){let t=(t,n,r,i,a=!1)=>{let o=Ch(e,t),s=o?Nh(e,{wallId:t,side:n,u:r,...a?{scope:`seg`}:{}}):null;o&&s&&Math.abs(s.len-i)<.01?Kh(o,s,i):console.warn(`Ev 2 ölçü kaydı tutmadı:`,t,s?.len,i)};t(`I2_eb_kuzey`,1,5,3.9,!0),t(`E2_E2`,-1,14.1,3.1),t(`I2_eb_bati`,1,13.2,1.45,!0),t(`I2_eb_bati`,1,15.3,.85,!0),t(`E2_W`,1,3.2,6.3),t(`E2_N1`,1,.95,1.66)}var Lg=0,Rg=()=>`e2`+Date.now().toString(36)+(Lg++).toString(36),zg=[[`L_yemek`,3.155,1,0],[`L_ukoltuk`,5.6,3.45,0],[`kind:rug`,5.6,3.9,-90],[`L_ortasehpa`,5.6,3.75,0],[`L_tvunite`,7.68,4.6,-90],[`L_tv`,7.72,4.6,-90],[`L_yansehpa`,7.7,5.95,-90],[`L_ayakkabilik`,.9,9.33,180],[`L_yuvarlakayna`,.9,9.465,180],[`L_lkoltuk`,5.98,8.15,-90],[`L_camsehpa`,4.6,7.6,0],[`L_masa`,4.4,9.295,180],[`L_monitor`,4.4,9.595,180],[`L_oyuncu`,4.4,8.495,0],[`L_gardirop`,5.3,10.155,0],[`L_kupraf`,4.485,12.27,180],[`L_askilik`,5.6,12.19,180],[`L_boyaynasi`,6.645,12.05,-90],[`L_makyaj`,3.35,11.515,90],[`L_baslik`,5.205,12.635,0],[`L_yatak`,5.205,13.71,0],[`L_komodin`,3.98,12.885,0],[`L_komodin`,6.43,12.885,0],[`L_sifonyer`,2.4,15.445,180],[`L_sifonyer`,3.25,15.445,180],[`kind:washer`,1.2,9.9,0]];function Bg(e,t){let n=[...e],r=e=>{let r=e.startsWith(`kind:`)?e.slice(5):null,i=n.findIndex(t=>r?!t.libId&&t.kind===r:t.libId===e);if(i>=0)return n.splice(i,1)[0];let a=t.find(t=>t.id===e);return a?{id:``,kind:a.kind,name:a.name,w:a.w,d:a.d,h:a.h,x:0,z:0,rot:0,elev:a.elev??0,color:a.color,image:a.image,glb:a.glb,libId:a.id,opts:a.opts?{...a.opts}:void 0}:null},i=[];for(let[e,t,n,a]of zg){let o=r(e);o&&i.push({...JSON.parse(JSON.stringify(o)),id:Rg(),x:t,z:n,rot:a})}return i}function Vg(e,t){return Hg({plan:Fg(),library:JSON.parse(JSON.stringify(e)),variants:[{id:`v_gercek`,name:`Gerçek eşyalarım (fotoğraflardaki yerleşim)`,items:Bg(t,e)},{id:`v_bos`,name:`Boş daire`,items:[]}],activeVariant:`v_gercek`})}function Hg(e){let t=e.plan.revision??1;return t<2&&Ug(e),t<3&&Wg(e),t<4&&Gg(e),t<4&&(e.plan.revision=4),e}function Ug(e){let t=e.plan,n=e=>Ch(t,e),r=e=>t.openings.find(t=>t.id===e),i=e=>t.fixtures.find(t=>t.id===e),a=e=>(t.beams??[]).find(t=>t.id===e),o=e=>t.rooms.find(t=>t.id===e),s=e.variants.flatMap(e=>e.items),c=n(`E2_N2`),l=n(`E2_E1`),u=n(`E2_S1`),d=n(`E2_E2`),f=n(`I2_hol_kuzey`),p=o(`salon`),m=e=>Math.round(e*1e3)/1e3,h=r(`o2_salon_g`);h&&(h.pos=2.43);let g=f?.meas?.find(e=>e.seg&&e.s===-1&&h&&e.u>h.pos);if(h&&c&&l&&f&&g&&p){let t=c.a[1],n=m(t+Dg/2),o=m(h.pos+h.w/2+g.len),_=m(o+Dg/2),v=o-(Math.max(l.a[0],l.b[0])-Dg/2);if(Math.abs(v)>.005){let h=6.42;c.b=[_,t],l.a=[_,t],l.b=[_,h],u&&(u.a=[_,h],u.b=[6.88,h]),d&&(d.a=[6.88,h]);for(let e of s)e.x>4.53&&e.x<8.1&&e.z>t&&e.z<f.a[1]&&(e.x=m(e.x+v));for(let n of e.variants){let e=n.items.find(e=>e.libId===`L_ukoltuk`&&e.rot===0);if(!e)continue;let r=n.items.find(e=>e.libId===`L_ortasehpa`);r&&Math.abs(r.x-e.x)<2&&r.z<e.z-e.d/2+1+r.d/2&&(r.x=e.x,r.z=m(e.z+.3));let i=n.items.find(e=>e.kind===`rug`&&e.x>1.9&&e.x<_&&e.z>t&&e.z<f.a[1]);i&&(i.x=e.x,i.z=m(e.z+.45))}p.rect=[1.845,0,_,f.a[1]],p.rects=[[1.845,0,c.a[0],t],[1.845,t,_,f.a[1]]],p.lights=[[3.155,1],[(1.905+o)/2,(n+f.a[1]-Og/2)/2]],p.label=[(1.905+o)/2,(n+f.a[1]-Og/2)/2+.3];let g=c.a[0]-Dg/2,y=i(`f2_klima`);y&&(y.w=.8,y.x=g+.015+.4,y.z=n+y.d/2);let b=r(`o2_salon_p`),x=Math.min(1.6,o-(g+.015+.8)-.03-.06);b&&(b.w=Math.round(x*100)/100,b.pos=o-.06-b.w/2);let S=i(`f2_pet_salon`);S&&b&&(S.w=Math.min(1.2,b.w-.1),S.x=b.pos,S.z=n+.03+S.d/2);let C=a(`K2_salon`);C&&(C.r=[g,n,o,n+.3])}let y=a(`K2_kose`);y&&(y.r=[y.r[0],.425,y.r[2],n])}let _=r(`o2_kose_p`);_&&(_.pos=.675);let v=n(`I2_cal_giy`),y=o(`calisma`),b=o(`giyinme`),x=(f?.a[1]??6.485)+Og/2,S=x+2.55,C=S+Og/2;if(v&&y&&b){let n=v.a[1];v.a=[v.a[0],C],v.b=[v.b[0],C],y.rect=[y.rect[0],y.rect[1],y.rect[2],C],y.estD=!1,b.rect=[b.rect[0],C,b.rect[2],b.rect[3]];let i=a(`K2_calisma`);i&&(i.r=[i.r[0],x,i.r[2],S]);let o=a(`K2_giyinme`);o&&(o.r=[o.r[0],C+Og/2,o.r[2],o.r[3]]);let c=r(`o2_cal_k`);c&&(c.w=.9,c.pos=x+1.5+.45,c.est=!1);let l=r(`o2_cal_p`);l&&(l.pos=(x+S)/2);let u=r(`o2_giy_p`);u&&(u.pos=(C+Og/2+12.465)/2);let f=r(`o2_giy_k`);f&&(f.pos=10,f.hinge=`min`);for(let e of s)if(e.kind===`wardrobeArch`&&Math.abs(e.z-e.d/2-(n+Og/2))<.03&&(e.z=C+Og/2+e.d/2+.001),e.libId===`L_lkoltuk`&&Math.abs(Math.abs(e.rot)-90)<1){e.z+e.w/2>S&&(e.z=m(S-e.w/2-.005));let t=6.88-Dg/2;e.x+e.d/2>t&&e.x+e.d/2<6.8549999999999995&&(e.x=m(t-e.d/2-.003))}for(let t of e.variants){let e=e=>e.x>v.a[0]&&e.x<6.88&&e.z>x-.6&&e.z<C+.3,n=(n,r,i,a)=>{let o=t.items.find(t=>t.libId===n&&e(t));o&&(o.x=r,o.z=m(i),o.rot=a)},r=t.items.find(t=>t.libId===`L_masa`&&e(t));r&&(n(`L_masa`,4.3,x+r.d/2+.002,0),n(`L_monitor`,4.3,x+.03+.11,0),n(`L_oyuncu`,4.35,x+r.d+.36,180),n(`L_camsehpa`,4.75,S-.495,0))}if(d){let e=Nh(t,{wallId:`E2_E2`,side:-1,u:(x+S)/2});e&&Math.abs(e.len-2.55)<.01&&Kh(d,e,2.55)}}let w=i(`f2_pet_salon`);w&&c&&Math.abs(w.z-(c.a[1]+Dg/2+.03+w.d/2))>.01&&(w.z=c.a[1]+Dg/2+.03+w.d/2)}function Wg(e){let t=e.plan,n=e=>Math.round(e*1e3)/1e3;Ch(t,`E2_E1`)&&!t.openings.some(e=>e.id===`o2_salon_d`)&&t.openings.push(Ag(`o2_salon_d`,`Salon doğu penceresi (yerden tavana)`,`E2_E1`,`window`,4.25,2.6,2.3,.05)),t.beams??=[],t.beams.some(e=>e.id===`K2_salon_dogu`)||t.beams.push(Pg(`K2_salon_dogu`,`Salon doğu pencere üstü bandı`,[6.205,2.925,6.505,6.425],.12)),t.fixtures.some(e=>e.id===`f2_pet_salon_d`)||t.fixtures.push(Mg(`f2_pet_salon_d`,`radiator`,`Petek (doğu penceresinin güney ucu, tahmini)`,6.43,6,-90,.6,.09,.6,{elev:.1}));let r=e.library.find(e=>e.id===`L_ukoltuk`);r?.opts&&r.opts.left===2.8&&(r.opts.right===1.8||r.opts.right===1.75)&&(r.opts={...r.opts,left:r.opts.right,right:2.8}),e.library.some(e=>e.id===`L_kahve`)||e.library.push({id:`L_kahve`,kind:`coffeeBar`,name:`Kahve köşesi (asma alt dolap + raflar)`,w:1.2,d:.3,h:2.2,color:`#efe9df`,note:`Tasarım: 30 cm derin asma alt dolap (yerden 18 cm, alt LED), traverten tezgâh 90 cm, kemerli meşe panel, meşe raflar 155 / 190 cm.`});let i=e.variants.find(e=>e.id===`v_gercek`)??e.variants.find(t=>t.id===e.activeVariant);if(!i)return;let a=i.items,o=e=>a.filter(t=>t.libId===e),s=(e,t,r,i)=>{e&&(e.x=n(t),e.z=n(r),e.rot=i)},c=(t,r,i,o,s)=>{let c=e.library.find(e=>e.id===t);if(!c||a.some(e=>e.libId===t)||a.some(e=>e.id===r))return;let l={id:r,kind:c.kind,name:c.name,w:c.w,d:c.d,h:c.h,x:n(i),z:n(o),rot:s,elev:c.elev??0,color:c.color,libId:c.id};c.image&&(l.image=c.image),c.opts&&(l.opts={...c.opts}),a.push(l)},l=o(`L_ukoltuk`)[0];if(l){l.opts={...l.opts??{},left:1.8,right:2.8,seat:l.opts?.seat??1},s(l,6.505-.105-l.w/2,l.z,0);let e=l.z-l.d/2,t=l.opts.seat??1,n=o(`L_ortasehpa`)[0];n&&s(n,l.x,e+t+.45+n.d/2,0);let r=a.find(e=>e.id===`e2mxkfvluy2`)??a.find(e=>e.kind===`rug`&&e.name===`Salon halısı`);r&&s(r,l.x,e+t+.84,-90)}let u={x0:1.905,x1:6.755,z0:12.585,z1:15.685},d=o(`L_sifonyer`).sort((e,t)=>e.x-t.x||e.z-t.z),f=d[0]?.d??.48,p=(u.x0+u.x1-f)/2,m=o(`L_baslik`)[0],h=o(`L_yatak`)[0],g=m?.d??.1;m&&s(m,p,u.z1-g/2,180),h&&s(h,p,u.z1-g-h.d/2,180);let _=o(`L_komodin`).sort((e,t)=>e.x-t.x),v=h?.w??1.8;_.forEach((e,t)=>{t<2&&s(e,p+(t===0?-1:1)*(v/2+e.w/2),u.z1-g-e.d/2,180)});let y=t.openings.find(e=>e.id===`o2_eb_p`),b=y?y.pos-y.w/2:13.435,x=y?y.pos+y.w/2:14.835;d.forEach((e,t)=>{if(t>1)return;let n=t===0?Math.max(u.z0+e.w/2+.02,b-.025-e.w/2):Math.min(u.z1-e.w/2-.02,x+.025+e.w/2);s(e,u.x1-e.d/2,n,-90)});let S=o(`L_boyaynasi`)[0];S&&s(S,u.x1-f-.475-S.w/2,u.z0+S.d/2,0);let C={x0:3.125,x1:6.755,z0:9.215,z1:12.465},w=o(`L_gardirop`).sort((e,t)=>e.z-t.z);w[0]&&s(w[0],C.x1-w[0].w/2,C.z0+w[0].d/2,0),w[1]&&s(w[1],C.x1-w[1].w/2,C.z1-w[1].d/2,180);let T=o(`L_makyaj`)[0];T&&s(T,C.x0+T.d/2,11.3,90),c(`L_makyajsandalye`,`e2makyajsan`,C.x0+(T?.d??.45)+.025+.25,11.3,-90),c(`L_kahve`,`e2kahve`,1.635,.725,-90)}function Gg(e){let t=e.plan,n=e.library.find(e=>e.id===`L_kahve`);n&&(n.w=1.5,n.d=.4,n.note=`Tasarım: 40 cm derin asma alt dolap (yerden 18 cm, alt LED, 3 kemerli kapak), traverten tezgâh 90 cm, kemerli meşe panel, meşe raflar 155 / 190 cm.`);let r=Ch(t,`I2_B`),i=Ch(t,`E2_N1`),a=r?r.a[0]-Ud(t,r)/2:1.785,o=i?i.a[1]+Ud(t,i)/2:.125;for(let t of e.variants)for(let e of t.items){if(e.kind!==`coffeeBar`)continue;let t=(e.rot%360+360)%360==270&&Math.abs(e.x-a)<.5&&e.z-o<2.5;e.w=1.5,e.d=.4,t&&(e.x=Math.round((a-e.d/2)*1e3)/1e3,e.z=Math.round((o+e.w/2)*1e3)/1e3)}}var Kg=[{name:`0:00 · Girişten içeri (çalışma odası kapısı)`,p:[.55,8],l:[3.6,8.5]},{name:`0:01 · Ayakkabılık ve ayna`,p:[1,7.4],l:[.9,9.6],ly:1.2},{name:`0:03 · Mutfak kapısı ve salon geçişi`,p:[1.6,8.7],l:[1.9,6]},{name:`0:05 · Holden salona`,p:[2.43,7.4],l:[3.6,.4]},{name:`0:09 · Salon, yemek bölümü`,p:[3.3,5.9],l:[3,.2]},{name:`0:11 · Salon cephesi, klima`,p:[3,5.95],l:[5.4,2]},{name:`0:12 · TV duvarı`,p:[3.2,2.6],l:[6.5,4.6]},{name:`0:13 · Salondan koridora`,p:[2.43,6.1],l:[2.43,15]},{name:`0:17 · Çalışma odası`,p:[3.5,7.95],l:[6.7,8.4]},{name:`0:25 · Giyinme odası`,p:[3.55,10.45],l:[6.6,12.1]},{name:`Foto · Ebeveyn, kapıdan`,p:[2.43,12.9],l:[6.3,14.3]},{name:`Foto · Ebeveyn, başlık duvarı`,p:[4.3,15.3],l:[5.2,12.6]},{name:`Foto · Mutfak, girişten`,p:[1.25,6.3],l:[.9,.2]},{name:`Banyo`,p:[1.55,11.1],l:[.3,10.4],ly:1.1},{name:`Ebeveyn banyosu`,p:[2.3,14.43],l:[.4,14.2],ly:1.1},{name:`Tasarım · Salon, doğu penceresi ve U koltuk`,p:[2.3,6.05],l:[6.4,3.7],ly:.9},{name:`Tasarım · Yatak odası, kapıdan`,p:[2.3,12.8],l:[5,15.4],ly:.9},{name:`Tasarım · Yatak odası, pencere ve şifonyerler`,p:[2.15,15.2],l:[6.7,13.4],ly:1},{name:`Tasarım · Giyinme odası (pencereden makyaj masasına)`,p:[6.35,10.8],l:[3.2,11.35],ly:1},{name:`Tasarım · Mutfak kahve köşesi`,p:[.85,3.3],l:[1.7,.7],ly:1.2}],qg=class extends Un{constructor(){super(),this.name=`RoomEnvironment`,this.position.y=-3.5;let e=new ha;e.deleteAttribute(`uv`);let t=new K({side:1}),n=new K,r=new bs(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let i=new G(e,t);i.position.set(-.757,13.219,.717),i.scale.set(31.713,28.305,28.591),this.add(i);let a=new Ii(e,n,6),o=new Fn;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let s=new G(e,Jg(50));s.position.set(-16.116,14.37,8.208),s.scale.set(.1,2.428,2.739),this.add(s);let c=new G(e,Jg(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let l=new G(e,Jg(17));l.position.set(14.904,12.198,-1.832),l.scale.set(.15,4.265,6.331),this.add(l);let u=new G(e,Jg(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new G(e,Jg(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new G(e,Jg(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Jg(e){return new _o({color:0,emissive:16777215,emissiveIntensity:e})}var Yg={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`},Xg=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},Zg=new xs(-1,1,1,-1,0,1),Qg=new class extends Lr{constructor(){super(),this.setAttribute(`position`,new Tr([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new Tr([0,2,0,0,2,0],2))}},$g=class{constructor(e){this._mesh=new G(Qg,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Zg)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},e_=class extends Xg{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof po?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=lo.clone(e.uniforms),this.material=new po({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new $g(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},t_=class extends Xg{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,4294967295),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,4294967295),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},n_=class extends Xg{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},r_=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new V);this._width=n.width,this._height=n.height,t=new an(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:C}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new e_(Yg),this.copyPass.material.blending=0,this.timer=new Ms}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,4294967295)}this.swapBuffers()}t_!==void 0&&(r instanceof t_?n=!0:r instanceof n_&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new V);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},i_=class extends Xg{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new W}render(e,t,n){let r=e.autoClear;e.autoClear=!1;let i,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},a_={name:`GTAOShader`,defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new V},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new cn},cameraProjectionMatrixInverse:{value:new cn},cameraWorldMatrix:{value:new cn},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new H(-1,-1,-1)},sceneBoxMax:{value:new H(1,1,1)}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		varying vec2 vUv;
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform mat4 cameraWorldMatrix;
		uniform float radius;
		uniform float distanceExponent;
		uniform float thickness;
		uniform float distanceFallOff;
		uniform float scale;
		#if SCENE_CLIP_BOX == 1
			uniform vec3 sceneBoxMin;
			uniform vec3 sceneBoxMax;
		#endif

		#include <common>
		#include <packing>

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(vec3(ao), 1.)
		#endif

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).r;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).r;
		}

		float getViewZ(const in float depth) {
			#if PERSPECTIVE_CAMERA == 1
				return perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
			#else
				return orthographicDepthToViewZ(depth, cameraNear, cameraFar);
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ? ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz : -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ? ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz : -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
			#if NORMAL_VECTOR_TYPE == 2
				return normalize(textureLod(tNormal, uv, 0.).rgb);
			#elif NORMAL_VECTOR_TYPE == 1
				return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
			#else
				return computeNormalFromDepth(uv);
			#endif
		}

		vec3 getSceneUvAndDepth(vec3 sampleViewPos) {
			vec4 sampleClipPos = cameraProjectionMatrix * vec4(sampleViewPos, 1.);
			vec2 sampleUv = sampleClipPos.xy / sampleClipPos.w * 0.5 + 0.5;
			float sampleSceneDepth = getDepth(sampleUv);
			return vec3(sampleUv, sampleSceneDepth);
		}

		void main() {
			float depth = getDepth(vUv.xy);

			#ifdef USE_REVERSED_DEPTH_BUFFER
				if (depth <= 0.0) {
					discard;
					return;
				}
			#else
				if (depth >= 1.0) {
					discard;
					return;
				}
			#endif
			
			vec3 viewPos = getViewPosition(vUv, depth);
			vec3 viewNormal = getViewNormal(vUv);

			float radiusToUse = radius;
			float distanceFalloffToUse = thickness;
			#if SCREEN_SPACE_RADIUS == 1
				float radiusScale = getViewPosition(vec2(0.5 + float(SCREEN_SPACE_RADIUS_SCALE) / resolution.x, 0.0), depth).x;
				radiusToUse *= radiusScale;
				distanceFalloffToUse *= radiusScale;
			#endif

			#if SCENE_CLIP_BOX == 1
				vec3 worldPos = (cameraWorldMatrix * vec4(viewPos, 1.0)).xyz;
				float boxDistance = length(max(vec3(0.0), max(sceneBoxMin - worldPos, worldPos - sceneBoxMax)));
				if (boxDistance > radiusToUse) {
					discard;
					return;
				}
			#endif

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
			vec3 randomVec = noiseTexel.xyz * 2.0 - 1.0;
			vec3 tangent = normalize(vec3(randomVec.xy, 0.));
			vec3 bitangent = vec3(-tangent.y, tangent.x, 0.);
			mat3 kernelMatrix = mat3(tangent, bitangent, vec3(0., 0., 1.));

			const int DIRECTIONS = SAMPLES < 30 ? 3 : 5;
			const int STEPS = (SAMPLES + DIRECTIONS - 1) / DIRECTIONS;
			float ao = 0.0;
			for (int i = 0; i < DIRECTIONS; ++i) {

				float angle = float(i) / float(DIRECTIONS) * PI;
				vec4 sampleDir = vec4(cos(angle), sin(angle), 0., 0.5 + 0.5 * noiseTexel.w);
				sampleDir.xyz = normalize(kernelMatrix * sampleDir.xyz);

				#if PERSPECTIVE_CAMERA == 1
					vec3 viewDir = normalize(-viewPos.xyz);
				#else
					vec3 viewDir = vec3(0., 0., 1.);
				#endif
				vec3 sliceBitangent = normalize(cross(sampleDir.xyz, viewDir));
				vec3 sliceTangent = cross(sliceBitangent, viewDir);
				vec3 normalInSlice = normalize(viewNormal - sliceBitangent * dot(viewNormal, sliceBitangent));

				vec3 tangentToNormalInSlice = cross(normalInSlice, sliceBitangent);
				vec2 cosHorizons = vec2(dot(viewDir, tangentToNormalInSlice), dot(viewDir, -tangentToNormalInSlice));

				for (int j = 0; j < STEPS; ++j) {
					vec3 sampleViewOffset = sampleDir.xyz * radiusToUse * sampleDir.w * pow(float(j + 1) / float(STEPS), distanceExponent);

					vec3 sampleSceneUvDepth = getSceneUvAndDepth(viewPos + sampleViewOffset);
					vec3 sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					vec3 viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.x += max(0., (sampleCosHorizon - cosHorizons.x) * mix(1., 2. / float(j + 2), distanceFallOff));
					}

					sampleSceneUvDepth = getSceneUvAndDepth(viewPos - sampleViewOffset);
					sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.y += max(0., (sampleCosHorizon - cosHorizons.y) * mix(1., 2. / float(j + 2), distanceFallOff));
					}
				}

				vec2 sinHorizons = sqrt(1. - cosHorizons * cosHorizons);
				float nx = dot(normalInSlice, sliceTangent);
				float ny = dot(normalInSlice, viewDir);
				float nxb = 1. / 2. * (acos(cosHorizons.y) - acos(cosHorizons.x) + sinHorizons.x * cosHorizons.x - sinHorizons.y * cosHorizons.y);
				float nyb = 1. / 2. * (2. - cosHorizons.x * cosHorizons.x - cosHorizons.y * cosHorizons.y);
				float occlusion = nx * nxb + ny * nyb;
				ao += occlusion;
			}

			ao = clamp(ao / float(DIRECTIONS), 0., 1.);
		#if SCENE_CLIP_BOX == 1
			ao = mix(ao, 1., smoothstep(0., radiusToUse, boxDistance));
		#endif
			ao = pow(ao, scale);

			gl_FragColor = FRAGMENT_OUTPUT;
		}`},o_={name:`GTAODepthShader`,defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform sampler2D tDepth;
		uniform float cameraNear;
		uniform float cameraFar;
		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {
			#if PERSPECTIVE_CAMERA == 1
				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );
			#else
				return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		void main() {
			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},s_={name:`GTAOBlendShader`,uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform float intensity;
		uniform sampler2D tDiffuse;
		varying vec2 vUv;

		void main() {
			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = vec4(mix(vec3(1.), texel.rgb, intensity), texel.a);
		}`};function c_(e=5){let t=Math.floor(e)%2==0?Math.floor(e)+1:Math.floor(e),n=l_(t),r=n.length,i=new Uint8Array(r*4);for(let e=0;e<r;++e){let t=n[e],a=2*Math.PI*t/r,o=new H(Math.cos(a),Math.sin(a),0).normalize();i[e*4]=(o.x*.5+.5)*255,i[e*4+1]=(o.y*.5+.5)*255,i[e*4+2]=127,i[e*4+3]=255}let a=new wi(i,t,t);return a.wrapS=s,a.wrapT=s,a.needsUpdate=!0,a}function l_(e){let t=Math.floor(e)%2==0?Math.floor(e)+1:Math.floor(e),n=t*t,r=Array(n).fill(0),i=Math.floor(t/2),a=t-1;for(let e=1;e<=n;)i===-1&&a===t?(a=t-2,i=0):(a===t&&(a=0),i<0&&(i=t-1)),r[i*t+a]===0?(r[i*t+a]=e++,a++,i--):(a-=2,i++);return r}var u_={name:`PoissonDenoiseShader`,defines:{SAMPLES:16,SAMPLE_VECTORS:d_(16,2,1),NORMAL_VECTOR_TYPE:1},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new V},cameraProjectionMatrixInverse:{value:new cn},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`

		varying vec2 vUv;

		uniform sampler2D tDiffuse;
		uniform sampler2D tNormal;
		uniform sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform float lumaPhi;
		uniform float depthPhi;
		uniform float normalPhi;
		uniform float radius;
		uniform int index;

		#include <common>
		#include <packing>

		#ifndef SAMPLE_LUMINANCE
		#define SAMPLE_LUMINANCE dot(vec3(0.2125, 0.7154, 0.0721), a)
		#endif

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(denoised, 1.)
		#endif

		float getLuminance(const in vec3 a) {
			return SAMPLE_LUMINANCE;
		}

		const vec3 poissonDisk[SAMPLES] = SAMPLE_VECTORS;

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).r;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).r;
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ?  ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz
									: -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ?  ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz
									: -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
		#if NORMAL_VECTOR_TYPE == 2
			return normalize(textureLod(tNormal, uv, 0.).rgb);
		#elif NORMAL_VECTOR_TYPE == 1
			return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
		#else
			return computeNormalFromDepth(uv);
		#endif
		}

		void denoiseSample(in vec3 center, in vec3 viewNormal, in vec3 viewPos, in vec2 sampleUv, inout vec3 denoised, inout float totalWeight) {
			vec4 sampleTexel = textureLod(tDiffuse, sampleUv, 0.0);
			float sampleDepth = getDepth(sampleUv);
			vec3 sampleNormal = getViewNormal(sampleUv);
			vec3 neighborColor = sampleTexel.rgb;
			vec3 viewPosSample = getViewPosition(sampleUv, sampleDepth);

			float normalDiff = dot(viewNormal, sampleNormal);
			float normalSimilarity = pow(max(normalDiff, 0.), normalPhi);
			float lumaDiff = abs(getLuminance(neighborColor) - getLuminance(center));
			float lumaSimilarity = max(1.0 - lumaDiff / lumaPhi, 0.0);
			float depthDiff = abs(dot(viewPos - viewPosSample, viewNormal));
			float depthSimilarity = max(1. - depthDiff / depthPhi, 0.);
			float w = lumaSimilarity * depthSimilarity * normalSimilarity;

			denoised += w * neighborColor;
			totalWeight += w;
		}

		void main() {
			float depth = getDepth(vUv.xy);
			vec3 viewNormal = getViewNormal(vUv);
			if (depth == 1. || dot(viewNormal, viewNormal) == 0.) {
				discard;
				return;
			}
			vec4 texel = textureLod(tDiffuse, vUv, 0.0);
			vec3 center = texel.rgb;
			vec3 viewPos = getViewPosition(vUv, depth);

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
      		vec2 noiseVec = vec2(sin(noiseTexel[index % 4] * 2. * PI), cos(noiseTexel[index % 4] * 2. * PI));
    		mat2 rotationMatrix = mat2(noiseVec.x, -noiseVec.y, noiseVec.x, noiseVec.y);

			float totalWeight = 1.0;
			vec3 denoised = texel.rgb;
			for (int i = 0; i < SAMPLES; i++) {
				vec3 sampleDir = poissonDisk[i];
				vec2 offset = rotationMatrix * (sampleDir.xy * (1. + sampleDir.z * (radius - 1.)) / resolution);
				vec2 sampleUv = vUv + offset;
				denoiseSample(center, viewNormal, viewPos, sampleUv, denoised, totalWeight);
			}

			if (totalWeight > 0.) {
				denoised /= totalWeight;
			}
			gl_FragColor = FRAGMENT_OUTPUT;
		}`};function d_(e,t,n){let r=f_(e,t,n),i=`vec3[SAMPLES](`;for(let t=0;t<e;t++){let n=r[t];i+=`vec3(${n.x}, ${n.y}, ${n.z})${t<e-1?`,`:`)`}`}return i}function f_(e,t,n){let r=[];for(let i=0;i<e;i++){let a=2*Math.PI*t*i/e,o=(i/(e-1))**n;r.push(new H(Math.cos(a),Math.sin(a),o))}return r}var p_=class{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let e=0;e<512;e++)this.perm[e]=this.p[e&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let n,r,i,a=.5*(Math.sqrt(3)-1),o=(e+t)*a,s=Math.floor(e+o),c=Math.floor(t+o),l=(3-Math.sqrt(3))/6,u=(s+c)*l,d=s-u,f=c-u,p=e-d,m=t-f,h,g;p>m?(h=1,g=0):(h=0,g=1);let _=p-h+l,v=m-g+l,y=p-1+2*l,b=m-1+2*l,x=s&255,S=c&255,C=this.perm[x+this.perm[S]]%12,w=this.perm[x+h+this.perm[S+g]]%12,T=this.perm[x+1+this.perm[S+1]]%12,E=.5-p*p-m*m;E<0?n=0:(E*=E,n=E*E*this._dot(this.grad3[C],p,m));let D=.5-_*_-v*v;D<0?r=0:(D*=D,r=D*D*this._dot(this.grad3[w],_,v));let O=.5-y*y-b*b;return O<0?i=0:(O*=O,i=O*O*this._dot(this.grad3[T],y,b)),70*(n+r+i)}noise3d(e,t,n){let r,i,a,o,s=(e+t+n)*(1/3),c=Math.floor(e+s),l=Math.floor(t+s),u=Math.floor(n+s),d=1/6,f=(c+l+u)*d,p=c-f,m=l-f,h=u-f,g=e-p,_=t-m,v=n-h,y,b,x,S,C,w;g>=_?_>=v?(y=1,b=0,x=0,S=1,C=1,w=0):g>=v?(y=1,b=0,x=0,S=1,C=0,w=1):(y=0,b=0,x=1,S=1,C=0,w=1):_<v?(y=0,b=0,x=1,S=0,C=1,w=1):g<v?(y=0,b=1,x=0,S=0,C=1,w=1):(y=0,b=1,x=0,S=1,C=1,w=0);let T=g-y+d,E=_-b+d,D=v-x+d,O=g-S+2*d,k=_-C+2*d,A=v-w+2*d,j=g-1+3*d,M=_-1+3*d,N=v-1+3*d,P=c&255,ee=l&255,F=u&255,te=this.perm[P+this.perm[ee+this.perm[F]]]%12,ne=this.perm[P+y+this.perm[ee+b+this.perm[F+x]]]%12,re=this.perm[P+S+this.perm[ee+C+this.perm[F+w]]]%12,ie=this.perm[P+1+this.perm[ee+1+this.perm[F+1]]]%12,ae=.6-g*g-_*_-v*v;ae<0?r=0:(ae*=ae,r=ae*ae*this._dot3(this.grad3[te],g,_,v));let oe=.6-T*T-E*E-D*D;oe<0?i=0:(oe*=oe,i=oe*oe*this._dot3(this.grad3[ne],T,E,D));let se=.6-O*O-k*k-A*A;se<0?a=0:(se*=se,a=se*se*this._dot3(this.grad3[re],O,k,A));let I=.6-j*j-M*M-N*N;return I<0?o=0:(I*=I,o=I*I*this._dot3(this.grad3[ie],j,M,N)),32*(r+i+a+o)}noise4d(e,t,n,r){let i=this.grad4,a=this.simplex,o=this.perm,s=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20,l,u,d,f,p,m=(e+t+n+r)*s,h=Math.floor(e+m),g=Math.floor(t+m),_=Math.floor(n+m),v=Math.floor(r+m),y=(h+g+_+v)*c,b=h-y,x=g-y,S=_-y,C=v-y,w=e-b,T=t-x,E=n-S,D=r-C,O=w>T?32:0,k=w>E?16:0,A=T>E?8:0,j=w>D?4:0,M=T>D?2:0,N=+(E>D),P=O+k+A+j+M+N,ee=+(a[P][0]>=3),F=+(a[P][1]>=3),te=+(a[P][2]>=3),ne=+(a[P][3]>=3),re=+(a[P][0]>=2),ie=+(a[P][1]>=2),ae=+(a[P][2]>=2),oe=+(a[P][3]>=2),se=+(a[P][0]>=1),I=+(a[P][1]>=1),ce=+(a[P][2]>=1),le=+(a[P][3]>=1),ue=w-ee+c,de=T-F+c,fe=E-te+c,pe=D-ne+c,me=w-re+2*c,he=T-ie+2*c,ge=E-ae+2*c,_e=D-oe+2*c,ve=w-se+3*c,ye=T-I+3*c,be=E-ce+3*c,xe=D-le+3*c,Se=w-1+4*c,Ce=T-1+4*c,we=E-1+4*c,Te=D-1+4*c,Ee=h&255,De=g&255,Oe=_&255,ke=v&255,Ae=o[Ee+o[De+o[Oe+o[ke]]]]%32,je=o[Ee+ee+o[De+F+o[Oe+te+o[ke+ne]]]]%32,Me=o[Ee+re+o[De+ie+o[Oe+ae+o[ke+oe]]]]%32,L=o[Ee+se+o[De+I+o[Oe+ce+o[ke+le]]]]%32,Ne=o[Ee+1+o[De+1+o[Oe+1+o[ke+1]]]]%32,Pe=.6-w*w-T*T-E*E-D*D;Pe<0?l=0:(Pe*=Pe,l=Pe*Pe*this._dot4(i[Ae],w,T,E,D));let Fe=.6-ue*ue-de*de-fe*fe-pe*pe;Fe<0?u=0:(Fe*=Fe,u=Fe*Fe*this._dot4(i[je],ue,de,fe,pe));let R=.6-me*me-he*he-ge*ge-_e*_e;R<0?d=0:(R*=R,d=R*R*this._dot4(i[Me],me,he,ge,_e));let Ie=.6-ve*ve-ye*ye-be*be-xe*xe;Ie<0?f=0:(Ie*=Ie,f=Ie*Ie*this._dot4(i[L],ve,ye,be,xe));let z=.6-Se*Se-Ce*Ce-we*we-Te*Te;return z<0?p=0:(z*=z,p=z*z*this._dot4(i[Ne],Se,Ce,we,Te)),27*(l+u+d+f+p)}_dot(e,t,n){return e[0]*t+e[1]*n}_dot3(e,t,n,r){return e[0]*t+e[1]*n+e[2]*r}_dot4(e,t,n,r,i){return e[0]*t+e[1]*n+e[2]*r+e[3]*i}},m_=class e extends Xg{constructor(e,t,n=512,r=512,i,a,o){super(),this.width=n,this.height=r,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=c_(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new an(this.width,this.height,{type:C,depthBuffer:!1}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new po({defines:Object.assign({},a_.defines),uniforms:lo.clone(a_.uniforms),vertexShader:a_.vertexShader,fragmentShader:a_.fragmentShader,blending:0,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=+!!this.camera.isPerspectiveCamera,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new go,this.normalMaterial.blending=0,this.pdMaterial=new po({defines:Object.assign({},u_.defines),uniforms:lo.clone(u_.uniforms),vertexShader:u_.vertexShader,fragmentShader:u_.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new po({defines:Object.assign({},o_.defines),uniforms:lo.clone(o_.uniforms),vertexShader:o_.vertexShader,fragmentShader:o_.fragmentShader,blending:0}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new po({uniforms:lo.clone(Yg.uniforms),vertexShader:Yg.vertexShader,fragmentShader:Yg.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:208,blendDst:200,blendEquation:100,blendSrcAlpha:206,blendDstAlpha:200,blendEquationAlpha:100}),this.blendMaterial=new po({uniforms:lo.clone(s_.uniforms),vertexShader:s_.vertexShader,fragmentShader:s_.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:5,blendSrc:208,blendDst:200,blendEquation:100,blendSrcAlpha:206,blendDstAlpha:200,blendEquationAlpha:100}),this._fsQuad=new $g(null),this._originalClearColor=new W,this.setGBuffer(i?i.depthTexture:void 0,i?i.normalTexture:void 0),a!==void 0&&this.updateGtaoMaterial(a),o!==void 0&&this.updatePdMaterial(o)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget&&this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget&&this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){if(e!==void 0)this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1;else{if(this.normalRenderTarget===void 0){let e=new fa;e.format=N,e.type=E,this.normalRenderTarget=new an(this.width,this.height,{minFilter:u,magFilter:u,type:C,depthTexture:e})}this.depthTexture=this.normalRenderTarget.depthTexture,this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0}let n=+!!this.normalTexture;this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.needsUpdate=!0,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.needsUpdate=!0,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&+!!e.screenSpaceRadius!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=+!!e.screenSpaceRadius,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=d_(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(t,n,r){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(t,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(t,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(t,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case e.OUTPUT.Off:break;case e.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=r.texture,this.copyMaterial.blending=0,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n);break;case e.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=0,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n);break;case e.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=0,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n);break;case e.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(t,this.depthRenderMaterial,this.renderToScreen?null:n);break;case e.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalTexture||null,this.copyMaterial.blending=0,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n);break;case e.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=r.texture,this.copyMaterial.blending=0,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(t,this.blendMaterial,this.renderToScreen?null:n);break;default:console.warn(`THREE.GTAOPass: Unknown output type.`)}}_renderPass(e,t,n,r,i){e.getClearColor(this._originalClearColor);let a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,r!=null&&(e.setClearColor(r),e.setClearAlpha(i||0),e.clear()),this._fsQuad.material=t,this._fsQuad.render(e),e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_renderOverride(e,t,n,r,i){e.getClearColor(this._originalClearColor);let a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,r=t.clearColor||r,i=t.clearAlpha||i,r!=null&&(e.setClearColor(r),e.setClearAlpha(i||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_overrideVisibility(){let e=this.scene,t=this._visibilityCache;e.traverse(function(e){(e.isPoints||e.isLine||e.isLine2)&&e.visible&&(e.visible=!1,t.push(e))})}_restoreVisibility(){let e=this._visibilityCache;for(let t=0;t<e.length;t++)e[t].visible=!0;e.length=0}_generateNoise(e=64){let t=new p_,n=e*e*4,r=new Uint8Array(n);for(let n=0;n<e;n++)for(let i=0;i<e;i++){let a=n,o=i;r[(n*e+i)*4]=(t.noise(a,o)*.5+.5)*255,r[(n*e+i)*4+1]=(t.noise(a+e,o)*.5+.5)*255,r[(n*e+i)*4+2]=(t.noise(a,o+e)*.5+.5)*255,r[(n*e+i)*4+3]=(t.noise(a+e,o+e)*.5+.5)*255}let i=new wi(r,e,e,j,g);return i.wrapS=s,i.wrapT=s,i.needsUpdate=!0,i}};m_.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var h_={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`},g_=class extends Xg{constructor(){super(),this.isOutputPass=!0,this.uniforms=lo.clone(h_.uniforms),this.material=new mo({name:h_.name,uniforms:this.uniforms,vertexShader:h_.vertexShader,fragmentShader:h_.fragmentShader}),this._fsQuad=new $g(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Gt.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},__=class{host;renderer;labelRenderer;scene=new Un;persp;ortho;camera;composer;renderPass;gtao;sun;hemi;ambient;pmrem;envRT=null;aoEnabled=!0;sunAz=200;sunEl=32;night=!1;shadowDirty=!0;constructor(e){this.host=e;let t=this.renderer=new dd({antialias:!1,powerPreference:`high-performance`,preserveDrawingBuffer:!1}),n=matchMedia(`(pointer: coarse)`).matches;t.setPixelRatio(Math.min(window.devicePixelRatio,n?1.25:1.5)),this.pr=t.getPixelRatio(),t.shadowMap.enabled=!0,t.shadowMap.type=2,t.shadowMap.autoUpdate=!1,t.toneMapping=7,t.toneMappingExposure=1.15,t.outputColorSpace=We,t.localClippingEnabled=!0,e.appendChild(t.domElement),zp(t.capabilities.getMaxAnisotropy()),this.labelRenderer=new Vd,this.labelRenderer.domElement.className=`labels`,e.appendChild(this.labelRenderer.domElement),this.persp=new gs(55,1,.05,2e3),this.ortho=new xs(-10,10,10,-10,-100,500),this.camera=this.persp,this.scene.background=new W(`#dfe3e6`),this.sun=new Cs(`#fff1dc`,3.2),this.sun.castShadow=!0;let r=this.sun.shadow.camera;r.left=-16,r.right=16,r.top=16,r.bottom=-16,r.near=1,r.far=120,this.sun.shadow.mapSize.set(2048,2048),this.sun.shadow.bias=-4e-4,this.sun.shadow.normalBias=.025,this.sun.shadow.radius=3,this.scene.add(this.sun,this.sun.target),this.hemi=new is(`#f1eee8`,`#c2b29e`,1.1),this.ambient=new ws(`#ffffff`,.25),this.scene.add(this.hemi,this.ambient),this.pmrem=new Sc(t);let i=t.getDrawingBufferSize(new V),a=new an(i.x,i.y,{type:C,samples:matchMedia(`(pointer: coarse)`).matches?2:4});this.composer=new r_(t,a),this.renderPass=new i_(this.scene,this.camera),this.composer.addPass(this.renderPass),this.gtao=new m_(this.scene,this.persp,i.x,i.y),this.gtao.blendIntensity=.85,this.gtao.updateGtaoMaterial({radius:.45,distanceExponent:1.5,thickness:1,scale:1,samples:16}),this.gtao.updatePdMaterial({lumaPhi:10,depthPhi:2,normalPhi:3,radius:6,rings:2,samples:16}),this.composer.addPass(this.gtao),this.composer.addPass(new g_),this.updateSun(),window.addEventListener(`resize`,()=>this.resize()),this.resize()}updateSun(){let e=It.degToRad(90-this.sunEl),t=It.degToRad(this.sunAz),n=new H().setFromSphericalCoords(1,e,t),r=new H(9,0,3);this.sun.position.copy(r).addScaledVector(n,60),this.sun.target.position.copy(r);let i=Math.max(0,Math.min(1,this.sunEl/20));this.sun.intensity=this.night?0:4.2*i,this.hemi.intensity=this.night?.05:.25+.5*i,this.ambient.intensity=this.night?.02:.05+.08*i,this.sun.color.setHSL(.09,.6,.55+.4*i),this.envRT||=this.pmrem.fromScene(new qg,.04),this.scene.environment=this.envRT.texture,this.scene.environmentIntensity=this.night?.04:.4,this.renderer.toneMappingExposure=this.night?.85:.92,this.shadowDirty=!0}setCamera(e){this.camera=e,this.renderPass.camera=e,this.gtao.camera=e,e.isPerspectiveCamera?(this.gtao.gtaoMaterial.defines.PERSPECTIVE_CAMERA=1,this.gtao.pdMaterial.defines.PERSPECTIVE_CAMERA=1):(this.gtao.gtaoMaterial.defines.PERSPECTIVE_CAMERA=0,this.gtao.pdMaterial.defines.PERSPECTIVE_CAMERA=0),this.gtao.gtaoMaterial.needsUpdate=!0,this.gtao.pdMaterial.needsUpdate=!0}resize(){let e=this.host.clientWidth,t=this.host.clientHeight;this.renderer.setSize(e,t),this.labelRenderer.setSize(e,t),this.composer.setSize(e,t),this.persp.aspect=e/t,this.persp.updateProjectionMatrix(),this.fitOrtho()}olcek=1;pr=1;olcekle(e){Math.abs(e-this.olcek)<.01||(this.olcek=e,this.renderer.setPixelRatio(this.pr*e),this.composer.setPixelRatio(this.pr*e),this.resize())}orthoHalf=10;fitOrtho(){let e=this.host.clientWidth/this.host.clientHeight;this.ortho.left=-this.orthoHalf*e,this.ortho.right=this.orthoHalf*e,this.ortho.top=this.orthoHalf,this.ortho.bottom=-this.orthoHalf,this.ortho.updateProjectionMatrix()}render(e=!1){let t=this.aoEnabled&&!e&&this.camera.isPerspectiveCamera;this.gtao.enabled=t,this.shadowDirty&&=(this.renderer.shadowMap.needsUpdate=!0,!1),this.composer.render(),this.labelRenderer.render(this.scene,this.camera)}snapshot(){return this.render(),this.renderer.domElement.toDataURL(`image/png`)}},v_=new Set([`door`,`glassDoor`,`entrance`,`balconyDoor`,`passage`]);function y_(e,t,n,r,i,a,o,s,c){return{cx:(e+t)/2,cz:(n+r)/2,hw:Math.abs(t-e)/2,hd:Math.abs(r-n)/2,rot:0,y0:i,y1:a,label:o,kind:s,ref:c}}function b_(e,t,n){let r=[[e,t]];for(let[e,t]of n){let n=[];for(let[i,a]of r)t<=i||e>=a?n.push([i,a]):(e>i&&n.push([i,e]),t<a&&n.push([t,a]));r=n}return r.filter(([e,t])=>t-e>.01)}function x_(e){let t=cm(),n=new U;n.name=`house`;let r=new U,i=new U,a=new U,o=new U,s=new U,c=new U,l=new Map,u=[],d=[],f=[],p=[],m=e.ceilingH,h=Qd(e);n.add(r,i,a,o,s,c);let g=(e,t,r=n,i=!0)=>{let a=new G(e,t);return a.castShadow=i,a.receiveShadow=!0,r.add(a),a},_=null,v=e=>{if(_)for(let t=e;t<n.children.length;t++)Object.assign(n.children[t].userData,_,n.children[t].userData)},y=(e,t)=>{let n=new eo(e[2]-e[0],e[3]-e[1]);n.rotateX(-Math.PI/2),n.translate((e[0]+e[2])/2,0,(e[1]+e[3])/2);let r=new G(n,t);_&&Object.assign(r.userData,_),i.add(r)},b=(e,r,i,a,o,s,c)=>{if(s.outdoor||s.finish===`bath`)return;let l=r+i*.012,u=Math.min(r,l),d=Math.max(r,l),f=[];for(let t of h){if(t===c)continue;let[n,r,i,a]=t;(e?a>u+1e-4&&r<d-1e-4:i>u+1e-4&&n<d-1e-4)&&f.push(e?[n,i]:[r,a])}let p=s.floor===`laminate`?t.baseWood:t.baseWhite;for(let[t,r]of b_(a,o,f))g(e?fm(t,r,0,.07,u,d):fm(u,d,0,.07,t,r),p,n,!1)},x=new ir;for(let i of e.rooms){let a=[],o=i.floor===`laminate`?t.laminate:i.floor===`tile`?t.tile:t.balcony;for(let e of Kd(i)){let[s,c,l,u]=e;x.expandByPoint(new H(s,0,c)).expandByPoint(new H(l,m,u));let d=g(fm(s,l,-.03,0,c,u),o,n,!1);d.userData.roomId=i.id,a.push(d);let f=i.outdoor?0:.13;g(fm(s-f,l+f,-.32,-.03,c-f,u+f),t.concrete),g(fm(s,l,m,m+.3,c,u),i.outdoor?t.soffit:t.ceiling,r,!0)}l.set(i.id,a);let u=Xd(e,i),d=i.lights??[[(u.x0+u.x1)/2,(u.z0+u.z1)/2]],f=tf(e,i);for(let[e,n]of d){if(i.outdoor){let i=new G(new _a(.13,.13,.05,32),t.bulb);i.position.set(e,m-.025,n),r.add(i);continue}let a=new G(new _a(.004,.004,.28),t.metalBlack);a.position.set(e,m-.14,n),r.add(a);let o=new G(new _a(.018,.018,.05),t.baseWhite);o.position.set(e,m-.3,n),r.add(o);let s=new G(new to(.035,16,12),t.bulb);s.position.set(e,m-.35,n),r.add(s);let l=new bs(`#ffe6c4`,3+f.area*.9/d.length,0,2);l.position.set(e,m-.45,n),c.add(l)}let p=document.createElement(`div`);p.className=`room-label`+(i.outdoor?` outdoor`:``),p.dataset.room=i.id;let h=i.estW||i.estD;p.innerHTML=`<b>${i.name}</b><span>${f.area.toFixed(2)} m²</span><small class="${h?`est`:`ok`}">${h?`~`:``}${f.w.toFixed(2)} × ${f.d.toFixed(2)} m</small>`;let _=new Fd(p);_.position.set((u.x0+u.x1)/2,.05,(u.z0+u.z1)/2),i.label?_.position.set(i.label[0],.05,i.label[1]):i.id===`salon`&&!e.house&&_.position.set(2.5,.05,3.9),s.add(_)}let S=(n,r,i,a)=>{let o=Jd(e,r,i);return o&&!o.outdoor?o.finish===`bath`?t.bathTile:t.paint:n.ext?o&&o.outdoor?t.brick:a[1]>.5?t.corridorPaint:t.brick:t.paint};for(let r of e.walls){let i=J(r),a=Ud(e,r),o=Wd(e,r);if(r.railing){C(i,o);continue}let s=n.children.length;_={wallId:r.id};let[c,l]=Zd(e,r),f=e.openings.filter(e=>e.wall===r.id).sort((e,t)=>e.pos-t.pos),p=(n,s,c,l)=>{if(s-n<.002||l-c<.002)return;let u=i.horiz?fm(n,s,c,l,i.c-a/2,i.c+a/2):fm(i.c-a/2,i.c+a/2,c,l,n,s),d=(n+s)/2,f=a/2+.15,p,h;i.horiz?(p=S(r,d,i.c+f,[0,1]),h=S(r,d,i.c-f,[0,-1])):(p=S(r,i.c+f,d,[1,0]),h=S(r,i.c-f,d,[-1,0]));let _=Math.abs(l-o)<.003?o<m-.05?t.concrete:t.cutTop:t.paint,v=o<m-.05?t.brick:t.paint;if(g(u,i.horiz?[v,v,_,v,p,h]:[p,h,_,v,v,v]),c<.001&&l>.3)for(let t of[1,-1]){let r=Jd(e,i.horiz?d:i.c+t*f,i.horiz?i.c+t*f:d);r&&b(i.horiz,i.c+t*a/2,t,n,s,r)}},h=(e,t,n,r=a)=>{t-e<.002||y(i.horiz?[e,i.c-r/2,t,i.c+r/2]:[i.c-r/2,e,i.c+r/2,t],n)},x=i.u0-c,w=i.u1+l;u.push(i.horiz?y_(x,w,i.c-a/2,i.c+a/2,0,o,`Duvar`,`wall`):y_(i.c-a/2,i.c+a/2,x,w,0,o,`Duvar`,`wall`));let T=x,E=x,D=(e,t)=>{t-e<.01||d.push(i.horiz?y_(e,t,i.c-a/2,i.c+a/2,0,o,`Duvar`,`wall`):y_(i.c-a/2,i.c+a/2,e,t,0,o,`Duvar`,`wall`))};for(let e of f){let n=e.pos-e.w/2,s=e.pos+e.w/2;p(T,n,0,o),o>=m-.05&&h(T,n,t.cap),e.sill>.002&&p(n,s,0,e.sill),p(n,s,e.sill+e.h,o),T=s,v_.has(e.kind)&&(D(E,n),E=s),k(r,e,i,a),e.kind===`window`&&h(n,s,t.capWin,a*.35),e.kind===`closet`&&h(n,s,t.cap,a*.25)}p(T,w,0,o),o>=m-.05?h(T,w,t.cap):h(T,w,t.cap,a*.6),D(E,w),v(s),_=null}function C(e,r){let i=e.u1-e.u0,a=new U,o=(t,n,r,i,o,s)=>{a.add(e.horiz?_m(r,i,o,s,t,n,e.c):_m(o,i,r,s,e.c,n,t))};o((e.u0+e.u1)/2,.05,i,.1,.2,t.granite),o((e.u0+e.u1)/2,r,i,.045,.05,t.metalBlack),o((e.u0+e.u1)/2,.16,i,.03,.03,t.metalBlack);let s=Math.floor(i/.11),c=new Ii(new ha(.018,r-.18,.018),t.metalBlack,s+1),l=new cn;for(let t=0;t<=s;t++){let n=e.u0+i*t/s;l.makeTranslation(e.horiz?n:e.c,.1+(r-.18)/2+.04,e.horiz?e.c:n),c.setMatrixAt(t,l)}c.castShadow=!0,a.add(c);for(let n=e.u0;n<=e.u1+.01;n+=Math.max(1,i/Math.ceil(i/1.3)))a.add(e.horiz?_m(.05,r,.05,t.metalBlack,n,r/2+.05,e.c):_m(.05,r,.05,t.metalBlack,e.c,r/2+.05,n));n.add(a);let f=e.horiz?y_(e.u0,e.u1,e.c-.1,e.c+.1,0,r,`Korkuluk`,`wall`):y_(e.c-.1,e.c+.1,e.u0,e.u1,0,r,`Korkuluk`,`wall`);u.push(f),d.push(f),y(e.horiz?[e.u0,e.c-.03,e.u1,e.c+.03]:[e.c-.03,e.u0,e.c+.03,e.u1],t.cap)}function w(t,n,r,i){let a=t?t.pos:(n.u0+n.u1)/2,o=t=>n.horiz?Jd(e,a,n.c+t*(r/2+.3)):Jd(e,n.c+t*(r/2+.3),a),s=o(1),c=o(-1);if(i){if(s?.id===i)return 1;if(c?.id===i)return-1}return s&&!s.outdoor&&(!c||c.outdoor)?1:c&&!c.outdoor&&(!s||s.outdoor)?-1:1}function T(e,t,n){return e.horiz?[t,e.c+n]:[e.c+n,t]}function E(e,t,r,i,a,o,s,c,l=n,u=!0){let[d,f]=T(e,t,o),[p,m]=T(e,r,s);return g(fm(Math.min(d,p),Math.max(d,p),i,a,Math.min(f,m),Math.max(f,m)),c,l,u)}function D(e,n,r,i,a,o,s=.07){E(e,r,i,a,o,0,n*s/2,t.frame),E(e,r,i,a,o,-n*s/2,0,t.frameDark)}function O(e,t,n,r,i,o){let s=[];for(let a=0;a<=24;a++){let c=a/24*(Math.PI/2),[l,u]=T(e,t+Math.cos(c)*o*n,r*i/2+Math.sin(c)*o*r);s.push(new H(l,.02,u))}let[c,l]=T(e,t,r*i/2),[u,d]=T(e,t,r*(i/2+o));s.push(new H(u,.02,d),new H(c,.02,l)),a.add(new Zi(new Lr().setFromPoints(s),new Ui({color:`#7a7f86`})))}function k(e,r,i,a){let o=r.pos-r.w/2,s=r.pos+r.w/2,c=r.sill,l=r.sill+r.h,u=w(r,i,a);if(r.kind===`window`){let e=.065;D(i,u,o,o+e,c,l),D(i,u,s-e,s,c,l),D(i,u,o,s,c,c+e),D(i,u,o,s,l-e,l);let d=c<.4&&r.h>1.6?.85:null,f=r.h>1.9?l-.42:null;d&&D(i,u,o,s,d-.03,d+.03),f&&D(i,u,o,s,f-.03,f+.03);let p=Math.max(1,Math.round(r.w/.75));for(let e=1;e<p;e++){let t=o+r.w*e/p;D(i,u,t-.035,t+.035,c,l)}let m=(d??c+e)+.03,h=(f??l-e)-.03;for(let a=0;a<p;a++){let s=o+r.w*a/p+(a===0?e:.035),c=o+r.w*(a+1)/p-(a===p-1?e:.035),l=u*.035,d=u*.06,f=t.frame;E(i,s,s+.05,m,h,Math.min(l,d),Math.max(l,d),f),E(i,c-.05,c,m,h,Math.min(l,d),Math.max(l,d),f),E(i,s,c,m,m+.05,Math.min(l,d),Math.max(l,d),f),E(i,s,c,h-.05,h,Math.min(l,d),Math.max(l,d),f);let[g,_]=T(i,c-.03,u*.075),v=_m(.02,.13,.025,t.frame,g,1.35,_);v.castShadow=!1,n.add(v)}let g=E(i,o+e,s-e,c+e,l-e,-.003,.003,t.glass,n,!1);g.renderOrder=2,E(i,o,s,c-.002,c+.012,0,u*(a/2+.03),t.counter,n,!1);return}if(r.kind===`passage`)return;let d=r.into?w(r,i,a,r.into):u;if(r.kind===`closet`){A(r,i,a,d,o,s,l);return}let f=.025;if(r.kind===`balconyDoor`){let e=.065,c=r.leafH??l;if(D(i,u,o,o+e,0,l),D(i,u,s-e,s,0,l),D(i,u,o,s,l-e,l),c<l-.1){D(i,u,o,s,c-.03,c+.03);let r=E(i,o+e,s-e,c+.03,l-e,-.003,.003,t.glass,n,!1);r.renderOrder=2}E(i,o,s,0,.02,-a/2,a/2,t.frameDark,n,!1);let f=r.w-e*2,m=c-.03,h=(r.hinge??`min`)===`min`,g=h?1:-1,_=h?o+e:s-e,[v,y]=T(i,_,d*.04),b=new U;b.position.set(v,.02,y);let x=(e,t,n,r,a,o)=>i.horiz?_m(e,t,n,r,a,o,0):_m(n,t,e,r,0,o,a),S=.075,C=.07;b.add(x(S,m,C,t.frame,g*S/2,m/2)),b.add(x(S,m,C,t.frame,g*(f-S/2),m/2)),b.add(x(f,S,C,t.frame,g*f/2,S/2)),b.add(x(f,S,C,t.frame,g*f/2,m-S/2));let w=x(f-S*2,m-S*2,.008,t.glass,g*f/2,m/2);w.castShadow=!1,w.renderOrder=2,b.add(w),b.add(x(.025,.14,.12000000000000001,t.frame,g*(f-.04),1.05));let k=It.degToRad(r.open??70);b.rotation.y=i.horiz?-g*d*k:g*d*k,n.add(b);let[A,j]=T(i,o,d*a/2),[M,N]=T(i,s,d*(a/2+f));p.push(y_(Math.min(A,M),Math.max(A,M),Math.min(j,N),Math.max(j,N),0,2.1,`${r.name} açılım alanı`,`swing`,r.id)),O(i,_,g,d,a,f);return}let m=r.kind===`entrance`,h=t.doorWhite,g=m?t.doorWood:t.doorWhite;for(let[e,t,n,r]of[[o,o+f,0,l],[s-f,s,0,l],[o,s,l-f,l]])E(i,e,t,n,r,0,d*(a/2+.01),h),E(i,e,t,n,r,-d*(a/2+.01),0,g);for(let e of[1,-1]){let t=a/2*e,r=e*(a/2+.014),c=e===d?h:g,u=.07;E(i,o-u+f,o+f,0,l+u-f,Math.min(t,r),Math.max(t,r),c,n,!1),E(i,s-f,s+u-f,0,l+u-f,Math.min(t,r),Math.max(t,r),c,n,!1),E(i,o-u+f,s+u-f,l-f,l+u-f,Math.min(t,r),Math.max(t,r),c,n,!1)}let _=m?.07:.04,v=r.w-f*2-.006,y=l-f-.008,b=(r.hinge??`min`)===`min`,x=b?o+f+.003:s-f-.003,[S,C]=T(i,x,d*(a/2-_/2-.01)),k=new U;k.position.set(S,.004,C);let j=b?1:-1,M=(e,t,n,r,a,o,s=0)=>{let c=new G(new ha(i.horiz?e:n,t,i.horiz?n:e),r);return c.position.set(i.horiz?a:s,o,i.horiz?s:a),c.castShadow=!0,c.receiveShadow=!0,c};if(m){let e=t.entrance,n=i.horiz?[e,e,e,e,d>0?t.doorWhite:t.doorWood,d>0?t.doorWood:t.doorWhite]:[d>0?t.doorWhite:t.doorWood,d>0?t.doorWood:t.doorWhite,e,e,e,e];k.add(M(v,y,_,n,j*v/2,y/2)),k.add(M(.03,.12,_+.012,t.chrome,j*(v-.07),1.2))}else k.add(M(v,y,_,t.doorWhite,j*v/2,y/2)),r.kind===`glassDoor`&&k.add(M(v*.3,y*.6,_+.006,t.frosted,j*v*.5,y*.56));let N=j*(v-.07);for(let e of[1,-1])k.add(M(.03,.03,.05,t.chrome,N,1,e*(_/2+.025))),k.add(M(.13,.018,.018,t.chrome,N-j*.055,1,e*(_/2+.05)));let P=It.degToRad(r.open??85);k.rotation.y=i.horiz?-j*d*P:j*d*P,k.userData={door:r.id,base:k.rotation.y},n.add(k);let[ee,F]=T(i,o,d*a/2),[te,ne]=T(i,s,d*(a/2+v));p.push(y_(Math.min(ee,te),Math.max(ee,te),Math.min(F,ne),Math.max(F,ne),0,2.1,`${r.name} açılım alanı`,`swing`,r.id)),O(i,x,j,d,a,v)}function A(e,r,i,a,o,s,c){let l=i/2*a,u=Math.min(l,l+a*.02),d=Math.max(l,l+a*.02),f=(s-o)/2,h=cm().handleDark;for(let e of[0,1]){let i=o+e*f+.002,s=o+(e+1)*f-.002;E(r,i,s,.005,c,u,d,t.doorWhite);let p=e===0?s-.05:i+.05,g=l+a*.021;E(r,p-.012,p+.012,.92,1.1,Math.min(g,g+a*.006),Math.max(g,g+a*.006),h,n,!1),E(r,i,s,c+.006,m-.005,u,d,t.doorWhite);let _=(i+s)/2;E(r,_-.012,_+.012,c+.06,c+.16,Math.min(g,g+a*.006),Math.max(g,g+a*.006),h,n,!1)}E(r,o+f-.002,o+f+.002,.005,m-.005,Math.min(l,l+a*.019),Math.max(l,l+a*.019),t.metalBlack,n,!1);let g=f,[_,v]=T(r,o,a*i/2),[y,b]=T(r,s,a*(i/2+g));p.push(y_(Math.min(_,y),Math.max(_,y),Math.min(v,b),Math.max(v,b),0,2.1,`${e.name} açılım alanı`,`swing`,e.id)),O(r,o,1,a,i,f),O(r,s,-1,a,i,f)}let j=(e.beams??[]).map(e=>e.r);for(let n of e.walls){if(n.railing)continue;let i=e.openings.filter(e=>e.wall===n.id&&(e.kind===`window`||e.kind===`balconyDoor`));if(!i.length)continue;let a=J(n),o=Ud(e,n),s=w(i[0],a,o),c=a.c+s*o/2,l=.25,u=.16,d=Math.min(c,c+s*l),f=Math.max(c,c+s*l),p=[];for(let t=a.u0-o/2;t<=a.u1+o/2;t+=.04){let n=a.horiz?Jd(e,t,c+s*.3):Jd(e,c+s*.3,t),r=n&&!n.outdoor?n.id:``,i=p[p.length-1];i&&i.id===r?i.b=t:p.push({id:r,a:t,b:t})}for(let e of p){if(!e.id)continue;let n=[];for(let e of[...h,...j]){let[t,r,i,o]=e;(a.horiz?o>d+.005&&r<f-.005:i>d+.005&&t<f-.005)&&(a.horiz&&r<=c-.005&&o>=c-.005&&o<=c+.01+.001&&i-t>1||n.push(a.horiz?[t,i]:[r,o]))}for(let[i,o]of b_(e.a-.04,e.b+.04,n)){g(a.horiz?fm(i,o,m-u,m,d,f):fm(d,f,m-u,m,i,o),t.paint,r);let e=c+s*.06,n=c+s*.19;g(a.horiz?fm(i+.02,o-.02,m-u-.002,m-u+.001,Math.min(e,n),Math.max(e,n)):fm(Math.min(e,n),Math.max(e,n),m-u-.002,m-u+.001,i+.02,o-.02),t.frameDark,r,!1)}}}for(let r of e.columns??[]){let[i,a,o,s]=r.r,c=n.children.length;_={columnId:r.id};let l=s-a<.1,f=o-i<.1,p=l?t.paintShade:t.paint,h=f?t.paintShade:t.paint;g(fm(i,o,0,m,a,s),[p,p,t.cutTop,t.paint,h,h]),y(r.r,t.cap);let x=y_(i,o,a,s,0,m,r.name,`wall`,r.id);u.push(x),d.push(x);let S=[[!0,a,-1,i,o],[!0,s,1,i,o],[!1,i,-1,a,s],[!1,o,1,a,s]];for(let[t,n,i,a,o]of S){let s=(a+o)/2,c=t?Jd(e,s,n+i*.05):Jd(e,n+i*.05,s);c&&b(t,n,i,a,o,c,r.r)}v(c),_=null}for(let n of e.beams??[]){let[e,i,o,s]=n.r;g(fm(e,o,m-n.drop,m+.001,i,s),t.paint,r,!0),f.push({...y_(e,o,i,s,m-n.drop,m,`Kiriş: ${n.name}`,`fixture`,n.id)});let c=[new H(e,.03,i),new H(o,.03,i),new H(o,.03,s),new H(e,.03,s),new H(e,.03,i)],l=new Zi(new Lr().setFromPoints(c),new bo({color:`#c8643c`,dashSize:.08,gapSize:.05}));l.computeLineDistances(),a.add(l)}for(let t of e.pipes??[]){let e=new K({color:t.color,roughness:.45,metalness:.4}),n=m-t.y;for(let i=0;i<t.pts.length-1;i++){let a=new H(t.pts[i][0],n,t.pts[i][1]),o=new H(t.pts[i+1][0],n,t.pts[i+1][1]),s=a.distanceTo(o),c=new G(new _a(t.r,t.r,s+t.r*2,12),e);c.position.copy(a).lerp(o,.5),c.quaternion.setFromUnitVectors(new H(0,1,0),o.clone().sub(a).normalize()),c.castShadow=!0,r.add(c);for(let n=.6;n<s;n+=1.2){let i=new G(new _a(t.r*1.6,t.r*1.6,.02,12),e);i.position.copy(a).lerp(o,n/s),i.quaternion.copy(c.quaternion),r.add(i)}}if(t.down){let i=t.pts[t.pts.length-1],a=new G(new _a(t.r,t.r,t.down+t.r,12),e);a.position.set(i[0],n+t.r/2-t.down/2,i[1]),r.add(a)}}for(let t of e.fixtures){let e=Pm(t,m);if(n.add(e),f.push({cx:t.x,cz:t.z,hw:t.w/2,hd:t.d/2,rot:It.degToRad(t.rot),y0:t.elev??0,y1:(t.elev??0)+t.h,label:t.name,kind:`fixture`,ref:t.id}),t.type===`kitchenRun`){let e=It.degToRad(t.rot),n=-t.d/2+.2;f.push({cx:t.x+Math.sin(e)*n,cz:t.z+Math.cos(e)*n,hw:t.w/2,hd:.2,rot:e,y0:1.5,y1:m,label:`Üst dolaplar`,kind:`fixture`,ref:t.id})}}o.visible=!1;for(let e of u)e.kind===`wall`&&e.y1>m-.05&&!e.rot&&g(fm(e.cx-e.hw,e.cx+e.hw,m,m+.3,e.cz-e.hd,e.cz+e.hd),t.ceiling,r,!0);return Lm(n,e=>!!e.userData.roomId,new Set([r,i,a,o,s,c])),Lm(r),Lm(i),{root:n,ceilings:r,caps:i,symbols:a,context:o,labels:s,nightLights:c,roomFloors:l,wallObbs:u,walkObbs:d,fixtureObbs:f,swingObbs:p,bounds:x}}function S_(e){e.traverse(e=>{let t=e;t.geometry&&t.geometry.dispose(),e.element&&e.element.remove()})}function C_(e,t=0){return{cx:e.x,cz:e.z,hw:e.w/2+t,hd:e.d/2+t,rot:e.rot*Math.PI/180,y0:e.elev,y1:e.elev+e.h,label:e.name,kind:`item`,ref:e.id}}function w_(e,t,n,r,i,a=0,o=e.h){let s=e.rot*Math.PI/180,c=Math.cos(s),l=Math.sin(s),u=(t+n)/2,d=(r+i)/2;return{cx:e.x+u*c+d*l,cz:e.z-u*l+d*c,hw:(n-t)/2,hd:(i-r)/2,rot:s,y0:e.elev+a,y1:e.elev+o,label:e.name,kind:`item`,ref:e.id}}function T_(e){let t=e.w,n=e.d;if(e.kind===`uSofa`){let r=e.opts?.seat??1,i=e.opts?.left??n,a=e.opts?.right??n;return[w_(e,-t/2,t/2,-n/2,-n/2+r),w_(e,-t/2,-t/2+r,-n/2,-n/2+i),w_(e,t/2-r,t/2,-n/2,-n/2+a)]}if(e.kind===`cornerSofa`){let r=Math.min(.95,n*.55);return[w_(e,-t/2,t/2,-n/2,-n/2+r),w_(e,-t/2,-t/2+r,-n/2,n/2)]}if(e.kind===`tvWall`){let t=Hm(e),r=t.back+t.bd,i=[w_(e,t.sol,t.citSag,r,r+.025),w_(e,t.ks,t.kx,r,n/2,0,t.k1),w_(e,t.px,t.pe,r,t.pz,t.k1,e.h),w_(e,t.kx,t.sag,t.back,t.kuleOn)];return t.bd>0&&i.push(w_(e,t.bx,t.kx,t.back,r)),i}if(e.kind===`kahveDolap`){let t=Wm(e);return[w_(e,t.sol,t.sag,t.back,t.on,0,t.tz),w_(e,t.sol,t.sag,t.back,t.back+t.ud+t.p,t.tz,e.h)]}if(e.kind===`kahveVitrin`){let t=Um(e);return[w_(e,t.sol,t.a,t.back,t.on),w_(e,t.b,t.sag,t.back,t.on),w_(e,t.a,t.b,t.back,t.on,0,t.tz),w_(e,t.a,t.b,t.back,t.back+t.ud,t.u0,e.h)]}return[C_(e)]}function E_(e){let t=Math.cos(e.rot),n=Math.sin(e.rot);return[[t,-n],[n,t]]}function D_(e){let[t,n]=E_(e),r=[];for(let i of[-1,1])for(let a of[-1,1])r.push([e.cx+t[0]*e.hw*i+n[0]*e.hd*a,e.cz+t[1]*e.hw*i+n[1]*e.hd*a]);return r}function O_(e,t,n=.002){if(e.y1<=t.y0+.001||t.y1<=e.y0+.001)return!1;let r=D_(e),i=D_(t);for(let a of[...E_(e),...E_(t)]){let e=1/0,t=-1/0,o=1/0,s=-1/0;for(let n of r){let r=n[0]*a[0]+n[1]*a[1];e=Math.min(e,r),t=Math.max(t,r)}for(let e of i){let t=e[0]*a[0]+e[1]*a[1];o=Math.min(o,t),s=Math.max(s,t)}if(t<=o+n||s<=e+n)return!1}return!0}var k_=(e,t)=>e.some(e=>O_(e,t));function A_(e,t,n,r){let i=T_(e),a=[];for(let e of n.walls)if(k_(i,e)){a.push({label:e.label,kind:`wall`});break}if(!Vm(e))return a;for(let e of n.fixtures)k_(i,e)&&a.push({label:e.label,kind:`fixture`,ref:e.ref});if(r.swings&&e.elev<2)for(let e of n.swings)k_(i,e)&&a.push({label:e.label,kind:`swing`,ref:e.ref});for(let n of t)n.id!==e.id&&Vm(n)&&T_(n).some(e=>k_(i,e))&&a.push({label:n.name,kind:`item`,ref:n.id});return a}function j_(e,t,n,r,i){let[a,o]=E_(i),s=e-i.cx,c=t-i.cz,l=[s*a[0]+c*a[1],s*o[0]+c*o[1]],u=[n*a[0]+r*a[1],n*o[0]+r*o[1]],d=[i.hw,i.hd],f=-1/0,p=1/0;for(let e=0;e<2;e++){if(Math.abs(u[e])<1e-9){if(l[e]<-d[e]||l[e]>d[e])return 1/0;continue}let t=(-d[e]-l[e])/u[e],n=(d[e]-l[e])/u[e];if(t>n&&([t,n]=[n,t]),f=Math.max(f,t),p=Math.min(p,n),f>p)return 1/0}return p<0?1/0:Math.max(0,f)}function M_(e,t,n){let r=e.rot*Math.PI/180,i=[Math.cos(r),-Math.sin(r)],a=[Math.sin(r),Math.cos(r)],o=[...n.walls,...n.fixtures,...t.filter(t=>t.id!==e.id&&Vm(t)).flatMap(e=>T_(e))].filter(t=>!(t.y1<=e.elev||t.y0>=e.elev+e.h)||t.kind===`wall`);return[{key:`sağ`,d:i,half:e.w/2},{key:`sol`,d:[-i[0],-i[1]],half:e.w/2},{key:`ön`,d:a,half:e.d/2},{key:`arka`,d:[-a[0],-a[1]],half:e.d/2}].map(({key:t,d:n,half:r})=>{let s=[[e.x+n[0]*r,e.z+n[1]*r]];if(t===`ön`&&e.kind===`uSofa`){let t=e.opts?.seat??1,n=e.opts?.left??e.d,r=e.opts?.right??e.d;s=[[-e.w/2+t/2,-e.d/2+n],[e.w/2-t/2,-e.d/2+r]].map(([t,n])=>[e.x+t*i[0]+n*a[0],e.z+t*i[1]+n*a[1]])}let c=1/0,l=s[0][0],u=s[0][1];for(let[e,t]of s)for(let r of o){let i=j_(e,t,n[0],n[1],r);i<c&&(c=i,l=e,u=t)}return{key:t,dist:c,ox:l,oz:u,dx:n[0],dz:n[1]}})}function N_(e,t,n,r){for(let i of r){let[r,a]=E_(i),o=e-i.cx,s=t-i.cz,c=o*r[0]+s*r[1],l=o*a[0]+s*a[1],u=Math.max(-i.hw,Math.min(i.hw,c)),d=Math.max(-i.hd,Math.min(i.hd,l));if((c-u)**2+(l-d)**2<n*n)return!0}return!1}var P_=.2,F_=.09,I_=e=>({x:e.cx,z:e.cz,c:Math.cos(e.rot),s:Math.sin(e.rot),w:e.hw,d:e.hd,y0:e.y0,y1:e.y1}),L_=class{yer=[];goz=[];tavan=2.6;kur(e,t,n){this.yer=e.map(I_),this.goz=t.map(I_),this.tavan=n}zemin(){return 0}uzak(e,t,n){let r=t-e.x,i=n-e.z,a=r*e.c-i*e.s,o=r*e.s+i*e.c,s=Math.abs(a)-e.w,c=Math.abs(o)-e.d,l=a<0?-1:1,u=o<0?-1:1,d,f,p;if(s<=0&&c<=0)s>c?(d=s,f=l,p=0):(d=c,f=0,p=u);else{let e=Math.max(s,0),t=Math.max(c,0);d=Math.hypot(e,t)||1e-9,f=e/d*l,p=t/d*u}return[d,f*e.c+p*e.s,-f*e.s+p*e.c]}yurut(e,t,n,r){let i=Math.max(1,Math.ceil(Math.hypot(n,r)/.05));if(!n&&!r)return[e,t];let a=this.yer.filter(n=>Math.hypot(e-n.x,t-n.z)<Math.hypot(n.w,n.d)+.8);for(let o=0;o<i;o++){let o=e+n/i,s=t+r/i,c=0;for(let e=0;e<6;e++){let e=0,t=0;c=0;for(let n of a){let[r,i,a]=this.uzak(n,o,s),l=P_-r;l>c&&(c=l,e=i,t=a)}if(c<5e-4)break;o+=e*c,s+=t*c}if(c>.02)break;e=o,t=s}return[e,t]}gozBosluk(e,t,n){let r=5;for(let i of this.goz)i.y0<t&&i.y1>t&&Math.abs(e-i.x)<i.w+i.d+r&&Math.abs(n-i.z)<i.w+i.d+r&&(r=Math.min(r,this.uzak(i,e,n)[0]));return Math.max(0,r)}isin(e,t,n,r){let i=t[0]-e.x,a=t[2]-e.z,o=[i*e.c-a*e.s,t[1]-(e.y0+e.y1)/2,i*e.s+a*e.c],s=[n[0]*e.c-n[2]*e.s,n[1],n[0]*e.s+n[2]*e.c],c=[e.w+r,(e.y1-e.y0)/2+r,e.d+r],l=-1/0,u=1/0;for(let e=0;e<3;e++){if(Math.abs(s[e])<1e-9){if(Math.abs(o[e])>c[e])return 1/0;continue}let t=(-c[e]-o[e])/s[e],n=(c[e]-o[e])/s[e];if(t>n&&([t,n]=[n,t]),l=Math.max(l,t),u=Math.min(u,n),l>u)return 1/0}return u<0?1/0:l>=0?l:r>.03?this.isin(e,t,n,.02):1/0}gorusYolu(e,t,n){t[1]>1e-4?n=Math.min(n,Math.max(0,(this.tavan-.1-e[1])/t[1])):t[1]<-1e-4&&(n=Math.min(n,Math.max(0,(.15-e[1])/t[1])));for(let r of this.goz){let i=this.isin(r,e,t,F_);i<n&&(n=i)}return n}},R_=class{cam;ciz;kat=document.createElement(`div`);ortam=new L_;kum;bos=0;ipucu;constructor(e,t,r,i){this.cam=t,this.ciz=i;let a=this.kat;a.id=`gezKat`,a.className=`hidden`,a.innerHTML=`<div class="ykol"><i></i></div><p class="gipucu">${r?`<b>Sol parmak</b> yürütür, uca itince koşar · <b>Sağ parmak</b> çevreye baktırır`:`<b>Tıklayın</b>: fareyle bakın · <b>W A S D</b>: yürü · <b>Shift</b>: koş · <b>Esc</b>: fareyi bırak`}</p>`,this.ipucu=a.querySelector(`.gipucu`),e.appendChild(a);let o=document.createElement(`div`);o.className=`gyuz`,a.prepend(o),this.kum=new n(o,this.ortam,{dokunma:r,kol:a.querySelector(`.ykol`),kilit:()=>!r,oynadi:()=>this.ipucu.classList.add(`gizli`)}),new ResizeObserver(()=>{a.clientWidth&&(this.kum.boyut(a.clientWidth,a.clientHeight),this.uyan())}).observe(a)}ac(e){this.kat.classList.toggle(`hidden`,!e),e?(this.ipucu.classList.remove(`gizli`),this.uyan()):this.kum.birak()}uyan(){this.bos=0,this.ciz()}yerles(e,t,n,r){this.kum.yerles(e,t,n,r),this.uyan()}adim(e){let t=this.kum;if(t.guncelle(e),this.bos=t.hareketli?0:this.bos+e,this.bos>.8)return!1;let n=t.kam;return this.cam.position.set(...n.C),this.cam.rotation.set(t.kegim,-t.kyon,0,`YXZ`),Math.abs(n.fov-this.cam.fov)>.01&&(this.cam.fov=n.fov,this.cam.updateProjectionMatrix()),!0}},Z=e=>document.querySelector(e),z_=e=>Math.round(e*1e3)/10,B_=e=>e>=1?`${e.toFixed(2)} m`:`${Math.round(e*100)} cm`,V_=(e=`i`)=>e+Date.now().toString(36)+Math.random().toString(36).slice(2,6),H_=e=>e.replace(/[&<>"]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[e]),U_=0;function W_(e,t=2600){let n=Z(`#toast`);n.textContent=e,n.classList.add(`show`),clearTimeout(U_),U_=window.setTimeout(()=>n.classList.remove(`show`),t)}var G_=_g(),K_=`orbit`,q_=null,J_=`salon`,Q={swings:!0,strict:!0,grid:1,ceilings:!1,cutH:0,labels:(()=>{try{return localStorage.getItem(`ev3d.labels`)===`1`}catch{return!1}})(),secAxis:`z`,secPos:2.2,secOrtho:!1,fov:72,ao:!matchMedia(`(pointer: coarse)`).matches},Y_=[],X_=[],Z_=()=>G_.plan,Q_=()=>G_.variants.find(e=>e.id===G_.activeVariant)??G_.variants[0],$_=()=>Q_().items,ev=e=>$_().find(t=>t.id===e),tv=Z(`#viewport`),$=new __(tv),nv=$.renderer.domElement,rv,iv=new U;iv.name=`items`;var av=new U;av.name=`overlay`,$.scene.add(iv,av);var ov=`view`,sv=new U;sv.name=`wallOverlay`,$.scene.add(sv);var cv=!0,lv=()=>{cv=!0,$.shadowDirty=!0},uv=()=>{cv=!0};nv.addEventListener(`pointerdown`,dy);var dv=new Sd($.persp,nv);dv.enableDamping=!0,dv.dampingFactor=.09,dv.maxPolarAngle=Math.PI*.495,dv.minDistance=.5,dv.maxDistance=80,dv.mouseButtons={LEFT:i.ROTATE,MIDDLE:i.DOLLY,RIGHT:i.PAN},dv.addEventListener(`change`,uv);var fv={panning:!1,lx:0,ly:0};function pv(e,t){let n=$.ortho,r=(n.top-n.bottom)/n.zoom/tv.clientHeight,i=new H().setFromMatrixColumn(n.matrixWorld,0),a=new H().setFromMatrixColumn(n.matrixWorld,1);n.position.addScaledVector(i,-e*r).addScaledVector(a,t*r),uv()}function mv(e,t,n){let r=$.ortho,i=nv.getBoundingClientRect(),a=(e-i.left)/i.width*2-1,o=-((t-i.top)/i.height)*2+1,s=new H(a,o,0).unproject(r);r.zoom=It.clamp(r.zoom*n,.3,12),r.updateProjectionMatrix();let c=new H(a,o,0).unproject(r);r.position.add(s.sub(c)),uv()}nv.addEventListener(`wheel`,e=>{$.camera===$.ortho&&(e.preventDefault(),mv(e.clientX,e.clientY,e.deltaY<0?1.12:1/1.12))},{passive:!1});function hv(){rv&&($.scene.remove(rv.root),S_(rv.root)),rv=x_(Z_()),$.scene.add(rv.root),Vv(),xv(),_b(),lv()}function gv(){for(let e of[...iv.children])iv.remove(e),S_(e);for(let e of $_())iv.add(yh(e,lv));xv(),my(),ey(),lv()}function _v(e){return iv.children.find(t=>t.userData.itemId===e)}var vv=new Map,yv=()=>({walls:rv.wallObbs,fixtures:rv.fixtureObbs,swings:rv.swingObbs});function bv(e){let t=A_(e,$_(),yv(),{swings:Q.swings});return Jd(Z_(),e.x,e.z)||t.push({label:`Daire dışında`,kind:`wall`}),t}function xv(){if(vv.clear(),ov===`edit`)for(let e of $_()){let t=bv(e);t.length&&vv.set(e.id,t)}_b(),Py()}var Sv=()=>JSON.stringify({plan:G_.plan,variants:G_.variants,activeVariant:G_.activeVariant,library:G_.library});function Cv(){Y_.push(Sv()),Y_.length>60&&Y_.shift(),X_=[]}function wv(e){let t=JSON.parse(e);Object.assign(G_,t),q_&&!ev(q_)&&(q_=null),Fy&&!Nh(G_.plan,Fy)&&(Fy=null),rb&&!G_.plan.columns.find(e=>e.id===rb)&&(rb=null),hv(),gv(),Tb(),Xy(),kv()}function Tv(){let e=Y_.pop();if(!e)return W_(`Geri alınacak işlem yok`);X_.push(Sv()),wv(e)}function Ev(){let e=X_.pop();e&&(Y_.push(Sv()),wv(e))}var Dv=0,Ov=Promise.resolve();function kv(){Z(`#saveState`).classList.add(`dirty`),Z(`#saveState`).title=`Kaydediliyor…`,clearTimeout(Dv),Dv=window.setTimeout(()=>{Ov=Ov.then(Mv)},700)}new URLSearchParams(location.search).has(`nosave`);var Av=e(),jv=Av===`ev2`;try{localStorage.setItem(`ev3d.house`,Av)}catch{}{let e=document.getElementById(`projTitle`);e&&(e.textContent=jv?`Ev 2 · görüntüleme`:`3+1 daire · görüntüleme`);let t=document.querySelector(`.brand .logo`);t&&(t.dataset.ev=jv?`2`:`1`)}document.body.classList.add(`viewer`);async function Mv(){}async function Nv(e){let t=null;try{let e=await fetch(`proje.json`,{cache:`no-store`});e.ok&&(t=await e.json())}catch{}let n=t?.variants?.find(e=>e.id===t.activeVariant)??t?.variants?.[0];return Vg(t?.library??[],n?.items??[])}async function Pv(){try{let e=await fetch(jv?`proje-ev2.json`:`proje.json`,{cache:`no-store`});if(e.ok){let t=await e.json();if(t?.plan?.walls){let e=e=>{e.image?.startsWith(`/esyalar/`)&&(e.image=e.image.slice(1))};return t.library?.forEach(e),t.variants?.forEach(t=>t.items.forEach(e)),setTimeout(()=>W_(`Görüntüleme sürümü: gezebilir, eşyaları deneyebilirsiniz; değişiklikler kaydedilmez.`,6e3),1500),Fv(t)}}}catch{}return jv?Nv(!1):_g()}function Fv(e){if(e.plan?.house===`ev2`)return e.plan.revision,Hg(e);if(jv)return e;if(e.plan.version===2){let t=e.plan.revision??2;if(t>=8&&t<20){if(t<9)for(let t of[`C_salon_guney`,`C_nis_guney`]){let n=e.plan.columns?.find(e=>e.id===t);if(!n)continue;let r=n.r[1];n.r[1]=n.r[3]-pf;for(let t of e.variants)kf(t.items,r,n.r[1],n.r[0],n.r[2])}return t<10&&eg(e.plan,e.variants),tg(e.plan),Jh(e.plan),t<12&&ng(e.plan,e.variants),t<13&&ig(e.plan,e.variants,e.library),t<14&&ag(e.plan,e.variants),t<15&&og(e.plan,e.variants),t<16&&Sf(e.library,e.variants),t<17&&ug(e.plan),t<18&&(Cf(e.library,e.variants),sg(e.plan,e.variants,e.library)),t<19&&cg(e.plan,e.variants,e.library),t<20&&lg(e.plan,e.variants,e.library),e.plan.revision=20,e}if(t<20){let n=_g();if(t<4){let t=new Set(n.variants.map(e=>e.id));e.variants=[...n.variants,...e.variants.filter(e=>!t.has(e.id)&&!vg.includes(e.id))],e.activeVariant=`v_gercek`}else{e.variants=e.variants.filter(e=>!vg.includes(e.id));for(let t of n.variants)e.variants.find(e=>e.id===t.id)||e.variants.push(t);let r=n.plan.columns.find(e=>e.id===`C_salon_guney`);if(r){let n=r.r[3]-(t<8?.055:pf);for(let t of e.variants)kf(t.items,n,r.r[1],r.r[0],r.r[2])}e.variants.find(t=>t.id===e.activeVariant)||(e.activeVariant=e.variants[0].id)}e.plan=n.plan;for(let t of n.library)e.library.find(e=>e.id===t.id)||e.library.push(t);setTimeout(()=>{kv(),W_(`Plan güncellendi: TV duvarı çıkıntısı 3 cm; eşya konumlarınız korundu.`,7e3)},1e3)}return e}let t=_g();return t.library=e.library??[],setTimeout(()=>W_(`Plan, sitenin kat planı + video + ilan fotoğraflarına göre yeniden oluşturuldu. Eski kayıt yedeklendi.`,6e3),800),t}var Iv=new Gr(new H(0,-1,0),99),Lv=new Gr(new H(0,0,1),0),Rv=null;function zv(e){let t=e!==null&&e<Z_().ceilingH-.01;for(let e of am)e.clippingPlanes=t?[Iv]:null;t&&(Iv.constant=e),rv.caps.visible=t,rv.caps.position.y=t?e+.002:0}function Bv(e){rv.labels.visible=e,rv.labels.children.forEach(t=>t.visible=e)}function Vv(){let e=K_;rv.ceilings.visible=e===`walk`||e===`section`||e===`orbit`&&Q.ceilings,rv.symbols.visible=e===`top`,rv.nightLights.visible=$.night,Bv(Q.labels&&(e===`orbit`||e===`top`)),zv(e===`top`?1.25:e===`orbit`&&Q.cutH>0?Q.cutH:null),$.renderer.clippingPlanes=e===`section`?[Lv]:[],$.camera,$.ortho,$.scene.background=new W(e===`top`?`#f2f0ec`:e===`section`?`#e3e6e9`:`#dfe3e6`),$.shadowDirty=!0,av.visible=e!==`walk`,sv.visible=e!==`walk`}function Hv(){return rv.bounds.getCenter(new H)}function Uv(e){let t=K_;t===`walk`&&e!==`walk`&&(Rv&&($.persp.position.copy(Rv.p),dv.target.copy(Rv.t)),$.persp.fov=50,$.persp.updateProjectionMatrix()),t===`orbit`&&e!==`orbit`&&(Rv={p:$.persp.position.clone(),t:dv.target.clone()}),K_=e,document.querySelectorAll(`#modes button`).forEach(t=>t.classList.toggle(`on`,t.dataset.mode===e));let n=Hv();if(dv.enabled=e===`orbit`||e===`section`&&!Q.secOrtho,e===`top`){$.setCamera($.ortho);let e=rv.bounds.getSize(new H),t=tv.clientWidth/tv.clientHeight,r=t<.85;$.ortho.up.set(+!!r,0,r?0:-1),$.ortho.position.set(n.x,60,n.z),$.ortho.lookAt(n.x,0,n.z),$.orthoHalf=r?Math.max(e.x/2+.8,(e.z/2+.8)/t):Math.max(e.z/2+1.2,(e.x/2+1.2)/t),$.ortho.zoom=1,$.fitOrtho()}else if(e===`section`)Gv(!0);else if(e===`walk`){if($.setCamera($.persp),q_=null,my(),sb(),ey(),qv.ac(!0),t!==`walk`){let e=Z_().rooms.find(e=>e.id===J_)??Z_().rooms[0];if(!Xv(e)){let t=Xd(Z_(),e);Yv((t.x0+t.x1)/2,(t.z0+t.z1)/2,(t.x0+t.x1)/2,t.z0-2)}}}else if($.setCamera($.persp),$.persp.fov=50,$.persp.updateProjectionMatrix(),t===`section`||t===`top`||!Rv){if(Rv)$.persp.position.copy(Rv.p),dv.target.copy(Rv.t);else{let e=rv.bounds.getSize(new H),t=tv.clientWidth/tv.clientHeight<.85;t===e.z>e.x*1.15?$.persp.position.set(n.x-(t?4:2),t?20:15,n.z-(t?15:13)):$.persp.position.set(n.x-(t?15:13),t?20:15,n.z+(t?4:2)),dv.target.set(n.x,0,n.z)}}e!==`walk`&&t===`walk`&&(qv.ac(!1),$.olcekle(1)),Z(`#minimap`).classList.toggle(`hidden`,e!==`walk`),Z(`#stHint`).textContent=Wv[e],Vv(),dv.update(),(Fy||rb)&&($.camera.updateMatrixWorld(),sb()),lv()}var Wv={orbit:`Eşyaya tık: seç / sürükle · Duvara tık: ölçüsünü değiştir · Boşlukta sürükle: döndür · Sağ tık: kaydır · Teker: yakınlaş`,top:`Eşyaya tık: seç / sürükle · Duvara tık: ölçüsünü değiştir · Boşlukta sürükle: kaydır · Teker: yakınlaş · R: 90° · Del: sil`,section:`Kesit düzlemini sol paneldeki Görünüm sekmesinden kaydırın · Sol tık: döndür · Sağ tık: kaydır`,walk:`Tıkla: fareyle bak · W A S D: yürü · Shift: koş · ← →: dön · Teker: yakınlaş · Esc: fareyi bırak`};function Gv(e){let t=Hv(),n=Z_().ceilingH;if(Q.secAxis===`z`?(Lv.normal.set(0,0,-1),Lv.constant=Q.secPos):(Lv.normal.set(1,0,0),Lv.constant=-Q.secPos),Q.secOrtho){$.setCamera($.ortho),$.ortho.up.set(0,1,0),Q.secAxis===`z`?($.ortho.position.set(t.x,n/2,Q.secPos+40),$.ortho.lookAt(t.x,n/2,Q.secPos)):($.ortho.position.set(Q.secPos-40,n/2,t.z),$.ortho.lookAt(Q.secPos,n/2,t.z));let e=rv.bounds.getSize(new H),r=tv.clientWidth/tv.clientHeight,i=Q.secAxis===`z`?e.x:e.z;$.orthoHalf=Math.max(n/2+.8,(i/2+1)/r),$.ortho.zoom=1,$.fitOrtho(),dv.enabled=!1}else $.setCamera($.persp),$.persp.fov=50,$.persp.updateProjectionMatrix(),dv.enabled=!0,e&&(Q.secAxis===`z`?($.persp.position.set(t.x+2,5,Q.secPos+13),dv.target.set(t.x,1,Q.secPos-1)):($.persp.position.set(Q.secPos-9,5,t.z-3),dv.target.set(Q.secPos+3,1,t.z)));Vv(),lv()}var Kv=matchMedia(`(pointer: coarse)`).matches;Kv&&document.body.classList.add(`touch`);var qv=new R_(tv,$.persp,Kv,uv);qv.kum.aci=Q.fov;var Jv=jv?Kg:[{name:`Tasarım · TV duvarı, karşıdan`,p:[2.45,2.75],l:[2.45,6.7],ly:1.2},{name:`Tasarım · TV duvarı, kapıdan`,p:[4.55,3.5],l:[1.9,6.7],ly:1.25},{name:`Tasarım · Kahve köşesi, kapıdan`,p:[7.02,3],l:[5.2,2.2],ly:1.08},{name:`Tasarım · Kahve köşesi, pencereden`,p:[7,1.25],l:[5.25,2.45],ly:1.08},{name:`0:02 · Girişten içeri`,p:[5.96,7.75],l:[5.96,4.2]},{name:`0:04 · Hol → mutfak kapısı`,p:[5.95,6.6],l:[6.15,.6]},{name:`0:05 · Hol → salon`,p:[5.9,5],l:[2,3]},{name:`0:09 · Salon, batı-güney köşe`,p:[4.3,4.6],l:[.3,6.6]},{name:`0:11 · Salon → balkon kapısı`,p:[3.3,4.6],l:[3.7,1.2]},{name:`0:15 · Balkon, park manzarası`,p:[3.75,.85],l:[5.6,-3.5],ly:1},{name:`0:19 · Balkon boyunca batıya`,p:[3.6,-.55],l:[.2,-.75],ly:1.2},{name:`0:28 · Balkon kapısından salona`,p:[3.72,1.7],l:[3.2,7]},{name:`0:31 · Salondan hol / panolar`,p:[3.9,4.75],l:[6.2,6.5]},{name:`0:33 · Hol → koridor (doğu)`,p:[5.3,5],l:[12,5]},{name:`0:36 · Mutfak, pencereye doğru`,p:[6.15,4],l:[5.6,.2]},{name:`0:46 · Mutfaktan girişe`,p:[6.15,3.7],l:[6.05,7.3]},{name:`0:49 · Çamaşır odası kapakları`,p:[6,4.75],l:[7.6,6.3]},{name:`0:54 · Çamaşır odası içi`,p:[7.15,5.25],l:[7.15,6.8],ly:1},{name:`1:01 · Koridor, ebeveyn kapısına`,p:[7.4,5.05],l:[12.5,5.05]},{name:`1:04 · Banyo`,p:[9.25,5.85],l:[10.6,6.6],ly:1.1},{name:`1:14 · Yatak odası 1`,p:[9.5,4.1],l:[8.4,.2]},{name:`1:20 · Yatak odası 2`,p:[10.75,4.6],l:[11.35,.2]},{name:`1:28 · Ebeveyn banyosu`,p:[12.74,5.85],l:[12.7,7.2],ly:1.1},{name:`1:38 · Ebeveyn, pencerelere`,p:[14,4.9],l:[14.1,.2]},{name:`1:43 · Giyinme girintisi (kiriş)`,p:[14.6,4.2],l:[14.95,7.2],ly:1.6},{name:`1:50 · Ebeveyn, kapıdan`,p:[12.2,5],l:[14.3,.4]}];function Yv(e,t,n,i,a=1.45){let o=ty(e,t);qv.yerles(o[0],o[1],Math.atan2(n-e,t-i),Math.atan2(a-r,Math.hypot(n-e,i-t)))}function Xv(e){let t=Xd(Z_(),e),n=qv.ortam,i=Math.PI/180,a=(t,n)=>Jd(Z_(),t,n)?.id===e.id,o=rv.fixtureObbs.filter(e=>Z_().fixtures.find(t=>t.id===e.ref&&t.type===`shower`)),s=-9,c=null;for(let e=t.x0+.3;e<t.x1-.25;e+=.25)for(let l=t.z0+.3;l<t.z1-.25;l+=.25){if(!a(e,l)||N_(e,l,.26,$v)||N_(e,l,.05,o)||n.gozBosluk(e,1.63,l)<.3)continue;let t=[];for(let o=0;o<360;o+=15){let s=Math.sin(o*i),c=-Math.cos(o*i),u=n.gorusYolu([e,r,l],[s*.99,-.12,c*.99],8),d=.4;for(;d<u&&a(e+s*d,l+c*d);)d+=.25;t.push(Math.min(d,u))}for(let n=0;n<24;n++){let r=[-3,-2,-1,0,1,2,3].reduce((e,r)=>e+t[(n+r+24)%24]*(Math.abs(r)===3?.6:1),0);r>s&&(s=r,c=[e,l,n*15*i])}}return c?(qv.yerles(c[0],c[1],c[2],-.1),ry(),!0):!1}function Zv(e){K_!==`walk`&&Uv(`walk`),Yv(e.p[0],e.p[1],e.l[0],e.l[1],e.ly??1.45),ry()}function Qv(){let e=rv.fixtureObbs.filter(e=>e.y0<1.2&&!Z_().fixtures.find(t=>t.id===e.ref&&t.type===`shower`)),t=ov===`hidden`?[]:$_().filter(e=>Vm(e)&&e.elev<1&&e.elev+e.h>.15).flatMap(e=>T_(e));return[...rv.walkObbs,...e,...t]}var $v=[];function ey(){$v=Qv(),ny=null;let e=rv.wallObbs.filter(e=>e.y1>2.2).map(e=>({...e,y0:2.08})),t=ov===`hidden`?[]:$_().filter(e=>Vm(e)).flatMap(e=>T_(e));qv.ortam.kur($v,[...rv.walkObbs,...e,...rv.fixtureObbs.filter(e=>!Z_().fixtures.find(t=>t.id===e.ref&&t.type===`shower`)),...t],Z_().ceilingH)}function ty(e,t){for(let n=0;n<=.9;n+=.06)for(let r=0,i=n?16:1;r<i;r++){let a=r/i*Math.PI*2,o=e+Math.cos(a)*n,s=t+Math.sin(a)*n;if(!N_(o,s,.22,$v))return[o,s]}return[e,t]}var ny=null;function ry(){let e=Z(`#minimap`),t=rv.bounds,n=e.width,r=e.height,i=Math.min((n-16)/(t.max.x-t.min.x),(r-16)/(t.max.z-t.min.z)),a=8+(n-16-(t.max.x-t.min.x)*i)/2,o=8+(r-16-(t.max.z-t.min.z)*i)/2,s=e=>a+(e-t.min.x)*i,c=e=>o+(e-t.min.z)*i;if(!ny){let e=(ny=Object.assign(document.createElement(`canvas`),{width:n,height:r})).getContext(`2d`);for(let t of Z_().rooms)for(let n of Kd(t))e.fillStyle=t.outdoor?`#dfe7ea`:t.floor===`laminate`?`#e9dcc8`:`#cfd1d3`,e.fillRect(s(n[0]),c(n[1]),(n[2]-n[0])*i,(n[3]-n[1])*i);e.fillStyle=`#2a2a2c`;for(let t of rv.walkObbs)e.fillRect(s(t.cx-t.hw),c(t.cz-t.hd),t.hw*2*i,Math.max(1,t.hd*2*i));if(e.fillStyle=`#9a8a76`,ov!==`hidden`)for(let t of $_())t.kind!==`rug`&&(e.save(),e.translate(s(t.x),c(t.z)),e.rotate(-(t.rot*Math.PI)/180),e.fillRect(-t.w/2*i,-t.d/2*i,t.w*i,t.d*i),e.restore())}let l=e.getContext(`2d`);l.clearRect(0,0,n,r),l.drawImage(ny,0,0);let u=qv.kum,d=s(u.x),f=c(u.z),p=u.kyon-Math.PI/2,m=p;l.fillStyle=`rgba(200,100,60,.22)`,l.beginPath(),l.moveTo(d,f),l.arc(d,f,26,p-.55,p+.55),l.fill(),l.fillStyle=`#c8643c`,l.beginPath(),l.moveTo(d+Math.cos(m)*9,f+Math.sin(m)*9),l.lineTo(d+Math.cos(m+2.5)*6,f+Math.sin(m+2.5)*6),l.lineTo(d+Math.cos(m-2.5)*6,f+Math.sin(m-2.5)*6),l.fill()}var iy=new qs,ay=new V,oy=null,sy=null;function cy(e){let t=nv.getBoundingClientRect();ay.set((e.clientX-t.left)/t.width*2-1,-((e.clientY-t.top)/t.height)*2+1),iy.setFromCamera(ay,$.camera)}function ly(e=0){let t=new H;return iy.ray.intersectPlane(new Gr(new H(0,1,0),-e),t)?t:null}function uy(){if(ov!==`edit`)return null;let e=iy.intersectObjects(iv.children,!0),t;for(let n of e){let e=n.object;for(;e&&!e.userData.itemId;)e=e.parent;if(e){if(K_===`section`&&Lv.distanceToPoint(n.point)<0)continue;return t===void 0&&(t=Ry()),n.distance>t?null:e.userData.itemId}}return null}function dy(e){if(K_!==`walk`){if(cy(e),sy={x:e.clientX,y:e.clientY,t:performance.now()},e.button===0){let t=uy();if(t){py(t);let n=ev(t),r=ly();r&&(oy={id:t,ox:n.x-r.x,oz:n.z-r.z,before:Sv(),moved:!1,free:vv.has(t),sx:e.clientX,sy:e.clientY},dv.enabled=!1,nv.setPointerCapture(e.pointerId));return}}$.camera===$.ortho&&(e.button===0||e.button===2||e.button===1)&&(fv.panning=!0,fv.lx=e.clientX,fv.ly=e.clientY,nv.setPointerCapture(e.pointerId))}}nv.addEventListener(`pointermove`,e=>{if(fv.panning){pv(e.clientX-fv.lx,e.clientY-fv.ly),fv.lx=e.clientX,fv.ly=e.clientY;return}if(!oy){Jy(e);return}if(!oy.moved&&Math.hypot(e.clientX-oy.sx,e.clientY-oy.sy)<3)return;cy(e);let t=ly();if(!t)return;let n=ev(oy.id);if(!n)return;let r=Q.grid/100,i=t.x+oy.ox,a=t.z+oy.oz;r>0&&(i=Math.round(i/r)*r,a=Math.round(a/r)*r),oy.moved=!0,fy(n,i,a,oy.free||e.altKey||!Q.strict)}),nv.addEventListener(`pointerup`,e=>{fv.panning&&=!1;let t=sy&&Math.hypot(e.clientX-sy.x,e.clientY-sy.y)<4&&performance.now()-sy.t<500;if(oy)oy.moved&&(Y_.push(oy.before),X_=[],xv(),my(),sb(),kv()),oy=null,dv.enabled=K_===`orbit`||K_===`section`&&!Q.secOrtho;else if(t&&e.button===0&&K_!==`walk`){let e=qy();if(e?.wall)Yy(e.wall);else if(e?.col)ib(e.col);else{py(null);let e=iy.intersectObjects([...rv.roomFloors.values()].flat(),!1);e[0]&&(J_=e[0].object.userData.roomId,Cy(J_))}}sy=null}),nv.addEventListener(`contextmenu`,e=>e.preventDefault());function fy(e,t,n,r){let i=(t,n)=>bv({...e,x:t,z:n}).length===0;if(r)e.x=t,e.z=n;else{let r=Math.max(1,Math.ceil(Math.hypot(t-e.x,n-e.z)/.03)),a=(t-e.x)/r,o=(n-e.z)/r;for(let t=0;t<r;t++)if(i(e.x+a,e.z+o))e.x+=a,e.z+=o;else if(a&&i(e.x+a,e.z))e.x+=a;else if(o&&i(e.x,e.z+o))e.z+=o;else break}let a=_v(e.id);a&&bh(a,e),my(!0),lv()}function py(e){e&&ov!==`edit`&&mb(`edit`,!0),q_=e,(Fy||rb)&&(Fy=null,rb=null,Xy()),my(),sb(),Py(),lv()}function my(e=!1){for(let e of[...av.children])av.remove(e),S_(e);lv();let t=ev(q_);if(!t)return;let n=(e?bv(t):vv.get(t.id)??[]).length>0?`#d8402f`:`#2e9b5f`,r=new U,i=new ta(new Ca(new ha(t.w+.01,t.h+.01,t.d+.01)),new Ui({color:n,depthTest:!1,transparent:!0,opacity:.85}));i.position.y=t.h/2,i.renderOrder=10,r.add(i);let a=new G(new eo(t.w,t.d),new $r({color:n,transparent:!0,opacity:.18,depthWrite:!1}));a.rotation.x=-Math.PI/2,a.position.y=.012-t.elev,r.add(a),r.position.set(t.x,t.elev,t.z),r.rotation.y=It.degToRad(t.rot),av.add(r);for(let e of M_(t,$_(),yv())){if(!isFinite(e.dist)||e.dist>4)continue;let n=Math.min(t.elev+.05,1)+.02,r=new H(e.ox,n,e.oz),i=new H(e.ox+e.dx*e.dist,n,e.oz+e.dz*e.dist),a=new Zi(new Lr().setFromPoints([r,i]),new bo({color:`#1f2224`,dashSize:.05,gapSize:.03,depthTest:!1}));if(a.computeLineDistances(),a.renderOrder=11,av.add(a),e.dist>.015){let t=document.createElement(`div`);t.className=`dimlbl`+(e.dist<.6&&e.key===`ön`?` near`:``),t.textContent=`${Math.round(e.dist*100)} cm`;let n=new Fd(t);n.position.copy(r.clone().lerp(i,.5)),av.add(n)}}lv()}function hy(e){ov!==`edit`&&mb(`edit`,!0);let t=Z_().rooms.find(e=>e.id===J_)??Z_().rooms[0],n=Xd(Z_(),t),r={...e,id:V_(),x:(n.x0+n.x1)/2,z:(n.z0+n.z1)/2,rot:e.rot??0},i=[];for(let e of[r.rot,r.rot+90])for(let t=n.x0+.02;t<=n.x1;t+=.05)for(let r=n.z0+.02;r<=n.z1;r+=.05)i.push([t,r,e]);let a=(n.x0+n.x1)/2,o=(n.z0+n.z1)/2;i.sort((e,t)=>Math.hypot(e[0]-a,e[1]-o)-Math.hypot(t[0]-a,t[1]-o));let s=!1;for(let[e,t,n]of i)if(bv({...r,x:e,z:t,rot:n}).length===0){r.x=e,r.z=t,r.rot=n,s=!0;break}Cv(),$_().push(r),gv(),py(r.id),kv(),W_(s?`${r.name} → ${t.name}`:`${r.name} eklendi ama ${t.name} içinde uygun boş yer yok (kırmızı). Başka odaya sürükleyin.`)}function gy(){let e=ev(q_);e&&(Cv(),Q_().items=$_().filter(t=>t.id!==e.id),q_=null,gv(),sb(),kv(),W_(`${e.name} silindi (Ctrl+Z ile geri al)`))}function _y(){let e=ev(q_);if(!e)return;let{id:t,x:n,z:r,rot:i,...a}=e;hy({...a,rot:i})}function vy(e){let t=ev(q_);if(!t)return;let n=Sv();t.rot=((t.rot+e)%360+540)%360-180;let r=``;if(Q.strict&&!vv.has(t.id)&&bv(t).length){let e=t.x,n=t.z,i=[];for(let e=-.8;e<=.801;e+=.02)for(let t=-.8;t<=.801;t+=.02)i.push([e,t]);i.sort((e,t)=>Math.hypot(e[0],e[1])-Math.hypot(t[0],t[1]));let a=i.find(([r,i])=>bv({...t,x:e+r,z:n+i}).length===0);a?(t.x=e+a[0],t.z=n+a[1],Math.hypot(a[0],a[1])>.005&&(r=`sığması için ${Math.round(Math.hypot(a[0],a[1])*100)} cm kaydırıldı`)):r=`yakında boş yer yok, kırmızı gösteriliyor — sürükleyerek yer açın`}Y_.push(n),X_=[];let i=_v(t.id);i&&bh(i,t),xv(),my(),sb(),kv(),lv(),r&&W_(`${t.name} döndürüldü: ${r}`)}function yy(){let e=ev(q_);if(!e)return;let t=M_(e,$_(),yv()).find(e=>e.key===`arka`);if(!isFinite(t.dist)||t.dist>3)return W_(`Arkada 3 m içinde duvar bulunamadı`);Cv(),e.x+=t.dx*(t.dist-.003),e.z+=t.dz*(t.dist-.003);let n=_v(e.id);n&&bh(n,e),xv(),my(),sb(),kv(),lv()}window.addEventListener(`keydown`,e=>{let t=e.target.tagName;if(t===`INPUT`||t===`SELECT`||t===`TEXTAREA`)return;if(K_===`walk`){qv.kum.klavye(e,!0)&&e.preventDefault();return}if(e.ctrlKey&&e.code===`KeyZ`){e.preventDefault(),Tv();return}if(e.ctrlKey&&(e.code===`KeyY`||e.shiftKey&&e.code===`KeyZ`)){e.preventDefault(),Ev();return}if(e.ctrlKey&&e.code===`KeyD`){e.preventDefault(),_y();return}if(e.code===`Digit1`&&Uv(`orbit`),e.code===`Digit2`&&Uv(`top`),e.code===`Digit3`&&Uv(`section`),e.code===`Digit4`&&Uv(`walk`),e.code===`Escape`&&(Fy||rb)){Yy(null);return}if(!q_)return;(e.code===`Delete`||e.code===`Backspace`)&&gy(),e.code===`KeyQ`&&vy(e.shiftKey?5:15),e.code===`KeyE`&&vy(e.shiftKey?-5:-15),e.code===`KeyR`&&vy(90),e.code===`Escape`&&py(null);let n=e.shiftKey?.1:.01,r={ArrowLeft:[-n,0],ArrowRight:[n,0],ArrowUp:[0,-n],ArrowDown:[0,n]};if(r[e.code]){e.preventDefault();let t=ev(q_);Cv(),fy(t,t.x+r[e.code][0],t.z+r[e.code][1],!Q.strict||vv.has(t.id)),xv(),my(),sb(),kv()}}),window.addEventListener(`keyup`,e=>{qv.kum.klavye(e,!1)});function by(e,t,n,r){return`<div class="num" data-u="${t}"><input type="number" step="0.5" value="${e}" class="${n?`est`:`ok`}" ${r}></div>`}function xy(){let e=Z_(),t=Z(`#tab-olcu`),n=t.scrollTop,r=e.rooms,i=1+r.length*2+e.openings.length+(e.columns?.length??0)+(e.beams?.length??0),a=+!e.estCeil+r.reduce((e,t)=>e+ +!t.estW+ +!t.estD,0)+e.openings.filter(e=>!e.est).length+(e.columns??[]).filter(e=>!e.est).length+(e.beams??[]).filter(e=>!e.est).length,o=lf(e),s=`<div class="note">${jv?`Model; <b>gönderdiğiniz fotoğraflar, gezinti videosu ve ölçüleriniz</b> (ebeveyn odası, mutfak) birleştirilerek kuruldu; diğer ölçüler fotoğraflardan tahmin.`:`Model; <b>sitenin 3+1 kat planı, gezinti videosu ve ilan fotoğrafları</b> birleştirilerek kuruldu, ölçüler plandan ölçeklendi.`} <span class="badge est">turuncu</span> değerler tahmini, gerçek ölçüyü girince <span class="badge ok">yeşil</span> olur.
    <div class="progress"><i style="width:${a/i*100}%"></i></div><small>${a}/${i} ölçü teyitli · Net ≈ ${o.net.toFixed(1)} m²${o.bal>.05?` + balkon ${o.bal.toFixed(1)} m²`:``}</small></div>
    <div class="note blue" style="margin-top:8px"><b>Duvar ölçüsü girmek için modelde o duvara tıklayın</b> (3D Plan veya Kuş bakışı). Seçilen duvar <b style="color:#e8772e">turuncu</b>, ölçü değişince kayacak taraf <b style="color:#2f7de1">mavi</b> görünür; sağ üstteki kutuya cm yazıp <b>Uygula</b>'ya basın. Aşağıdaki oda ölçülerine tıklamak da o ölçüyü veren duvarı seçer.</div>
    <h4>Genel</h4>
    <div class="dims">
      <div class="dim"><label>Tavan yüksekliği</label>${by(z_(e.ceilingH),`cm`,e.estCeil,`data-g="ceil"`)}</div>
      <div class="dim"><label>Duvar kalınlığı</label><small style="color:var(--mute)">Duvara tıklayın → “Kalınlık”</small></div>
    </div>
    <h4>Odalar (iç net ölçü) <span>tıklayın → duvar seçilir</span></h4>`;for(let t of r){let n=tf(e,t);s+=`<div class="room" data-room="${t.id}"><header data-go="${t.id}"><b>${H_(t.name)}</b><span>${n.area.toFixed(2)} m² ↗</span></header>
      <div class="dims"><button class="dimbtn ${t.estW?`est`:`ok`}" data-rw="${t.id}" data-ax="0" title="Bu ölçüyü veren duvarı seç ve düzenle"><span>↔ Genişlik</span><b>${z_(n.w)} cm</b></button>
      <button class="dimbtn ${t.estD?`est`:`ok`}" data-rw="${t.id}" data-ax="1" title="Bu ölçüyü veren duvarı seç ve düzenle"><span>↕ Derinlik</span><b>${z_(n.d)} cm</b></button></div></div>`}s+=`<h4>Kapılar & pencereler</h4>`;for(let t of e.openings){let n=of(e,t),r=t.kind===`window`;s+=`<div class="room" data-op="${t.id}"><header data-goop="${t.id}"><b>${H_(t.name)}</b><span class="badge ${t.est?`est`:`ok`}">${t.est?`tahmini`:`ölçüldü`}</span></header>
      <div class="dims">
        <div class="dim"><label>Genişlik</label>${by(z_(t.w),`cm`,t.est,`data-o="${t.id}" data-f="w"`)}</div>
        <div class="dim"><label>Yükseklik</label>${by(z_(t.h),`cm`,t.est,`data-o="${t.id}" data-f="h"`)}</div>
        ${r?`<div class="dim"><label>Parapet</label>${by(z_(t.sill),`cm`,t.est,`data-o="${t.id}" data-f="sill"`)}</div>`:``}
        <div class="dim"><label>Köşeye mesafe${n?` (${H_(n.name)})`:``}</label>${by(z_(sf(e,t)),`cm`,t.est,`data-o="${t.id}" data-f="off"`)}</div>
      </div></div>`}s+=`<h4>Yapı elemanları (kolon · perde · kiriş)</h4>
    <div class="note blue" style="margin-bottom:8px">Videoda ve ilan fotoğraflarında görülen betonarme çıkıntılar. Gerçekte yoksa kaldırın, sarkma ölçüsünü (tavandan aşağı) girin.</div>`;for(let t of e.columns??[]){let e=Math.abs(t.r[2]-t.r[0]),n=Math.abs(t.r[3]-t.r[1]);s+=`<div class="room"><header data-selcol="${t.id}" title="Modelde seç ve ölçüsünü düzenle"><b>▮ ${H_(t.name)} ↗</b><span class="badge ${t.est?`est`:`ok`}">${t.est?`tahmini`:`teyitli`}</span></header>
      <div class="dims" style="align-items:flex-end"><div class="dim"><label>Taban izi</label><small>${z_(e)} × ${z_(n)} cm, tam yükseklik</small></div>
      <button class="btn sm" data-okcol="${t.id}">Doğru</button><button class="btn sm danger" data-delcol="${t.id}">Kaldır</button></div></div>`}for(let t of e.beams??[]){let e=Math.abs(t.r[2]-t.r[0]),n=Math.abs(t.r[3]-t.r[1]);s+=`<div class="room"><header><b>▬ ${H_(t.name)}</b><span class="badge ${t.est?`est`:`ok`}">${t.est?`tahmini`:`teyitli`}</span></header>
      <div class="dims" style="align-items:flex-end"><div class="dim"><label>Sarkma (tavandan)</label>${by(z_(t.drop),`cm`,t.est,`data-beam="${t.id}"`)}</div>
      <div class="dim"><label>Taban izi</label><small>${z_(Math.min(e,n))} × ${z_(Math.max(e,n))} cm</small></div>
      <button class="btn sm danger" data-delbeam="${t.id}">Kaldır</button></div></div>`}s+=`<h4>Proje</h4><div class="btns">
    <button class="btn" id="bExport">Dışa aktar (.json)</button>
    <button class="btn" id="bImport">İçe aktar</button>
    <button class="btn danger" id="bResetPlan">Planı ilk haline sıfırla</button></div>`,t.innerHTML=s,t.scrollTop=n,t.querySelectorAll(`input[data-g]`).forEach(t=>t.addEventListener(`change`,()=>{let n=parseFloat(t.value)/100;if(!(n>0))return;Cv();let r=t.dataset.g;r===`ceil`&&(e.ceilingH=Math.min(5,Math.max(2,n)),e.estCeil=!1),r===`ext`&&(e.extT=Math.min(.6,Math.max(.05,n)),e.estT=!1),r===`int`&&(e.intT=Math.min(.4,Math.max(.05,n)),e.estT=!1),Sy()})),t.querySelectorAll(`input[data-r]`).forEach(t=>{t.addEventListener(`focus`,()=>Ey(t.dataset.r)),t.addEventListener(`change`,()=>{let n=parseFloat(t.value)/100;if(!(n>.3))return;let r=e.rooms.find(e=>e.id===t.dataset.r),i=Number(t.dataset.ax);Cv(),rf(e,G_.variants,r,i,n),i===0?r.estW=!1:r.estD=!1,Sy()})}),t.querySelectorAll(`input[data-o]`).forEach(t=>t.addEventListener(`change`,()=>{let n=parseFloat(t.value)/100;if(!(n>=0))return;let r=e.openings.find(e=>e.id===t.dataset.o);Cv();let i=t.dataset.f;i===`w`&&n>.2&&(r.w=n),i===`h`&&n>.2&&(r.h=Math.min(n,e.ceilingH-r.sill)),i===`sill`&&(r.sill=Math.min(n,e.ceilingH-r.h)),i===`off`&&cf(e,r,n),r.est=!1,Sy()})),t.querySelectorAll(`[data-go]`).forEach(e=>e.addEventListener(`click`,()=>Dy(e.dataset.go))),t.querySelectorAll(`[data-rw]`).forEach(e=>e.addEventListener(`click`,()=>nb(e.dataset.rw,Number(e.dataset.ax)))),t.querySelectorAll(`[data-goop]`).forEach(e=>e.addEventListener(`click`,()=>Oy(e.dataset.goop))),t.querySelectorAll(`input[data-beam]`).forEach(t=>t.addEventListener(`change`,()=>{let n=parseFloat(t.value)/100;if(!(n>=0))return;let r=e.beams.find(e=>e.id===t.dataset.beam);Cv(),r.drop=Math.min(1.2,n),r.est=!1,Sy()})),t.querySelectorAll(`[data-delbeam]`).forEach(t=>t.onclick=()=>{Cv(),e.beams=e.beams.filter(e=>e.id!==t.dataset.delbeam),Sy(),W_(`Kiriş kaldırıldı (Ctrl+Z ile geri al)`)}),t.querySelectorAll(`[data-delcol]`).forEach(t=>t.onclick=()=>{Cv(),e.columns=e.columns.filter(e=>e.id!==t.dataset.delcol),Sy(),W_(`Kolon kaldırıldı (Ctrl+Z ile geri al)`)}),t.querySelectorAll(`[data-selcol]`).forEach(e=>e.onclick=()=>{(K_===`walk`||K_===`section`)&&Uv(`orbit`),ib(e.dataset.selcol);let t=Z_().columns.find(t=>t.id===e.dataset.selcol);if(t&&K_===`orbit`){let e=Yh(Z_(),t.id),n=(t.r[0]+t.r[2])/2,r=(t.r[1]+t.r[3])/2;dv.target.set(n,1,r);let i=e?e.vi===0?new H(e.gluedHi?-1:1,0,0):new H(0,0,e.gluedHi?-1:1):new H(0,0,-1);$.persp.position.set(n,1,r).addScaledVector(i,4.2).add(new H(0,3.4,0)),dv.update(),$.camera.updateMatrixWorld(),lv()}}),t.querySelectorAll(`[data-okcol]`).forEach(t=>t.onclick=()=>{let n=e.columns.find(e=>e.id===t.dataset.okcol);Cv(),n.est=!1,Sy()}),Z(`#bExport`).onclick=Cb,Z(`#bImport`).onclick=wb,Z(`#bResetPlan`).onclick=()=>{confirm(`Plan ölçüleri ilk (kat planından ölçeklenen) haline dönsün mü? (Mobilyalar korunur)`)&&(Cv(),G_.plan=dg(),Sy())}}function Sy(){hv(),gv(),xy(),kv(),(Fy||rb)&&(sb(),Xy())}function Cy(e){document.querySelectorAll(`#tab-olcu .room`).forEach(t=>t.classList.toggle(`hl`,t.dataset.room===e)),Ey(e)}var wy=null,Ty=0;function Ey(e){wy&&($.scene.remove(wy),S_(wy));let t=Z_().rooms.find(t=>t.id===e);if(!t)return;wy=new U;let n=new $r({color:`#f0a050`,transparent:!0,opacity:.35,depthWrite:!1});for(let e of Kd(t)){let t=new G(new eo(e[2]-e[0],e[3]-e[1]),n);t.rotation.x=-Math.PI/2,t.position.set((e[0]+e[2])/2,.015,(e[1]+e[3])/2),wy.add(t)}$.scene.add(wy),clearTimeout(Ty),Ty=window.setTimeout(()=>{wy&&($.scene.remove(wy),lv())},2200),lv()}function Dy(e){Bb(),J_=e;let t=Z_().rooms.find(t=>t.id===e),n=Xd(Z_(),t),r=(n.x0+n.x1)/2,i=(n.z0+n.z1)/2;if(Cy(e),K_===`orbit`){let e=$.persp.position.clone().sub(dv.target).normalize();dv.target.set(r,.6,i),$.persp.position.copy(dv.target).addScaledVector(e,8)}else K_===`top`?($.ortho.position.set(r,60,i),$.ortho.zoom=1.8,$.ortho.updateProjectionMatrix()):K_===`walk`&&!Xv(t)&&Yv(r,i,r,n.z0-1);lv()}function Oy(e){let t=Z_().openings.find(t=>t.id===e),n=of(Z_(),t);n&&Dy(n.id)}var ky={sofa:`🛋`,cornerSofa:`🛋`,armchair:`💺`,coffeeTable:`▭`,sideTable:`◦`,diningTable:`▭`,roundTable:`◯`,chair:`🪑`,desk:`▭`,officeChair:`🪑`,tvUnit:`▬`,tv:`📺`,sideboard:`▬`,bookshelf:`📚`,wardrobe:`🚪`,dresser:`▤`,nightstand:`▫`,bedDouble:`🛏`,bedSingle:`🛏`,rug:`▦`,plant:`🪴`,floorLamp:`💡`,mirror:`🪞`,washer:`🌀`,fridge:`🧊`,box:`📦`,openCloset:`👔`,vanityTable:`💄`,pouf:`◍`,kitchenCounter:`🍳`,uSofa:`🛋`,diningSet:`🍽`,glassTable:`◯`,endTable:`▫`,tvUnitArch:`▬`,tvWall:`📺`,kahveVitrin:`☕`,kahveDolap:`☕`,wardrobeArch:`🚪`,cubeShelf:`▦`,shoeCabinet:`👟`,coatRack:`🧥`,bedArch:`🛏`,nightstandArch:`▫`,vanityArch:`💄`,archMirror:`🪞`,roundMirror:`🪞`,monitors:`🖥`,radiator:`♨`,towelRadiator:`♨`,headboardArch:`▭`,coffeeBar:`☕`},Ay,jy;function My(){let e=Z(`#tab-mobilya`),t=[...new Set(Rm.filter(e=>e.id!==`box`).map(e=>e.group))],n=Z_().rooms.find(e=>e.id===J_),r=`${ov===`edit`?``:`<div class="note" style="margin-bottom:8px"><b>Eşyalar `+(ov===`hidden`?`gizli`:`kilitli`)+`.</b> Taşımak için üstteki <b>🛋 Eşyalar</b> düğmesiyle <b>düzenleme</b> moduna geçin; buradan eşya eklemek de bu modu açar.</div>`}<div class="note blue">Yeni eşyalar <b>${H_(n?.name??``)}</b> odasına eklenir (plan üzerinde başka bir odaya tıklayarak değiştirin). Eşyayı sürükleyin; duvar ve diğer eşyalarla çakışmaz. <kbd>Alt</kbd> basılıyken serbest sürükleme.</div>
  <h4>Eşyalarım <span>${G_.library.length}</span></h4>
  <div class="form" id="libForm">
    <label class="full">Eşya adı<input type="text" id="fName" placeholder="ör. Salon koltuğu (IKEA Kivik)"></label>
    <label class="full">Tür (model biçimi)<select id="fKind">${Rm.map(e=>`<option value="${e.id}">${e.label}</option>`).join(``)}</select></label>
    <label>Genişlik (cm)<input type="number" id="fW" value="220"></label>
    <label>Derinlik (cm)<input type="number" id="fD" value="95"></label>
    <label>Yükseklik (cm)<input type="number" id="fH" value="85"></label>
    <label>Yerden (cm)<input type="number" id="fE" value="0"></label>
    <label>Renk<input type="color" id="fC" value="#6f7a80"></label>
    <label>3D model<span class="drop" id="fGlbBtn">.glb seç</span></label>
    <div class="full drop" id="fImgDrop">${Ay?`<img src="${Ay}">`:``}📷 Fotoğraf ekle (sürükle-bırak veya tıkla) — renk fotoğraftan otomatik alınır</div>
    <div class="full btns"><button class="btn pri" id="fAdd">Kütüphaneye ekle</button><button class="btn" id="fAddPlace">Ekle ve yerleştir</button></div>
  </div>
  <div class="cards" style="margin-top:8px">`;for(let e of G_.library)r+=`<div class="card-i"><div class="th" style="${e.image?`background-image:url(${e.image})`:`background:${e.color}22`}">${e.image?``:ky[e.kind]??`▫`}</div>
      <div><b>${H_(e.name)}</b><small>${z_(e.w)}×${z_(e.d)}×${z_(e.h)} cm · ${zm(e.kind).label}${e.glb?` · 3D`:``}</small></div>
      <div class="btns"><button class="btn sm pri" data-place="${e.id}">Yerleştir</button><button class="btn sm danger" data-dellib="${e.id}">✕</button></div></div>`;G_.library.length||(r+=`<small style="color:var(--mute)">Henüz eşya yok. Mobilyalarınızın ölçülerini ve fotoğraflarını buradan ekleyin.</small>`),r+=`</div><h4>Hazır katalog (standart ölçüler)</h4>`;for(let e of t){r+=`<div style="margin:6px 0 4px;font-size:11px;color:var(--mute)">${e}</div><div class="cat">`;for(let t of Rm.filter(t=>t.group===e))r+=`<button data-kind="${t.id}">${ky[t.id]??``} ${t.label}<small>${z_(t.w)}×${z_(t.d)}×${z_(t.h)} cm</small></button>`;r+=`</div>`}r+=`<h4>Bu alternatifteki eşyalar <span id="sceneCount"></span></h4><div class="list" id="sceneList"></div>`,e.innerHTML=r,Py();let i=Z(`#fKind`);i.value=`sofa`,i.onchange=()=>{let e=zm(i.value);Z(`#fW`).value=String(z_(e.w)),Z(`#fD`).value=String(z_(e.d)),Z(`#fH`).value=String(z_(e.h)),Z(`#fE`).value=String(z_(e.elev??0)),Ay||(Z(`#fC`).value=e.color)};let a=Z(`#fImgDrop`);a.onclick=()=>vb(`image/*`,async e=>{Ay=await bb(e),Z(`#fC`).value=await xb(Ay),a.innerHTML=`<img src="${Ay}">Fotoğraf eklendi (değiştirmek için tıkla)`}),a.ondragover=e=>{e.preventDefault(),a.style.borderColor=`var(--acc)`},a.ondrop=async e=>{e.preventDefault();let t=e.dataTransfer?.files[0];t&&(Ay=await bb(t),Z(`#fC`).value=await xb(Ay),a.innerHTML=`<img src="${Ay}">Fotoğraf eklendi`)},Z(`#fGlbBtn`).onclick=()=>vb(`.glb,model/gltf-binary`,async e=>{if(e.size>25e6)return W_(`Model 25 MB’den büyük olmamalı`);jy=await yb(e),Z(`#fGlbBtn`).textContent=`✓ `+e.name.slice(0,14)});let o=e=>{let t=Z(`#fName`).value.trim()||zm(i.value).label,n=parseFloat(Z(`#fW`).value)/100,r=parseFloat(Z(`#fD`).value)/100,a=parseFloat(Z(`#fH`).value)/100;if(!(n>.02&&r>.005&&a>.005))return W_(`Lütfen geçerli ölçüler girin (cm)`);let o={id:V_(`l`),kind:i.value,name:t,w:n,d:r,h:a,elev:(parseFloat(Z(`#fE`).value)||0)/100,color:Z(`#fC`).value,image:Ay,glb:jy};Cv(),G_.library.push(o),Ay=void 0,jy=void 0,kv(),My(),e?Ny(o):W_(`${t} kütüphaneye eklendi`)};Z(`#fAdd`).onclick=()=>o(!1),Z(`#fAddPlace`).onclick=()=>o(!0),e.querySelectorAll(`[data-place]`).forEach(e=>e.onclick=()=>Ny(G_.library.find(t=>t.id===e.dataset.place))),e.querySelectorAll(`[data-dellib]`).forEach(e=>e.onclick=()=>{confirm(`Bu eşya kütüphaneden silinsin mi? (Yerleştirilmiş kopyalar kalır)`)&&(Cv(),G_.library=G_.library.filter(t=>t.id!==e.dataset.dellib),kv(),My())}),e.querySelectorAll(`[data-kind]`).forEach(e=>e.onclick=()=>{let t=zm(e.dataset.kind);hy({kind:t.id,name:t.label,w:t.w,d:t.d,h:t.h,elev:t.elev??0,color:t.color})})}function Ny(e){Bb(),hy({kind:e.kind,name:e.name,w:e.w,d:e.d,h:e.h,elev:e.elev??0,color:e.color,image:e.image,glb:e.glb,libId:e.id,...e.opts?{opts:{...e.opts}}:{}})}function Py(){let e=document.getElementById(`sceneList`);if(!e)return;e.innerHTML=[...$_()].sort((e,t)=>(Jd(Z_(),e.x,e.z)?.name??``).localeCompare(Jd(Z_(),t.x,t.z)?.name??``)).map(e=>{let t=vv.get(e.id);return`<div class="li ${e.id===q_?`sel`:``} ${t?`bad`:``}" data-sel="${e.id}"><span><b>${t?`⚠ `:``}${H_(e.name)}</b> <small>${Jd(Z_(),e.x,e.z)?.name??`dışarıda`}</small></span><small>${z_(e.w)}×${z_(e.d)}</small></div>`}).join(``)||`<small style="color:var(--mute)">Bu alternatifte eşya yok.</small>`;let t=document.getElementById(`sceneCount`);t&&(t.textContent=String($_().length)),e.querySelectorAll(`[data-sel]`).forEach(e=>e.onclick=()=>{py(e.dataset.sel);let t=ev(e.dataset.sel);K_===`orbit`&&(dv.target.set(t.x,.5,t.z),lv()),K_===`top`&&($.ortho.position.x=t.x,$.ortho.position.z=t.z,lv())})}var Fy=null,Iy=-1,Ly=!1;function Ry(){let e=rv.caps.visible;for(let t of iy.intersectObjects(rv.root.children,!0))if(Ky(t.object)&&!(e&&Iv.distanceToPoint(t.point)<-.004)&&!(K_===`section`&&Lv.distanceToPoint(t.point)<0)&&Gy(t.point))return t.distance;return 1/0}function zy(){if(!iv.visible)return 1/0;for(let e of iy.intersectObjects(iv.children,!0))if(Ky(e.object)&&!(K_===`section`&&Lv.distanceToPoint(e.point)<0))return e.distance;return 1/0}var By=0,Vy=0,Hy=`#e8772e`,Uy=`#2f7de1`,Wy=e=>e.replace(` yatak odası`,``).replace(`Yatak odası`,`Yatak`).replace(`Antre - hol`,`Hol`);function Gy(e,t){let n=Z_(),r=e.y<.003?0:.016,i=Math.min(r,.006);for(let t of n.columns??[]){let r=t.r;if(e.x>r[0]-i&&e.x<r[2]+i&&e.z>r[1]-i&&e.z<r[3]+i&&e.y<n.ceilingH+.01)return{col:t.id}}let a=n.walls.filter(t=>{if(t.railing)return!1;let i=wh(n,t);return e.x>i[0]-r&&e.x<i[2]+r&&e.z>i[1]-r&&e.z<i[3]+r&&e.y<Wd(n,t)+.01});if(!a.length)return null;if(a.length>1&&t&&Math.abs(t.y)<.5){let e=Math.abs(t.z)>Math.abs(t.x),n=a.filter(t=>J(t).horiz===e);n.length&&(a=n)}let o=a[0],s=-1/0;for(let t of a){let r=J(t),i=wh(n,t),a=r.horiz?e.x:e.z,c=Math.min(a-(r.horiz?i[0]:i[1]),(r.horiz?i[2]:i[3])-a);c>s&&(s=c,o=t)}return{wallId:o.id}}function Ky(e){for(;e;e=e.parent)if(!e.visible)return!1;return!0}function qy(){let e=Z_(),t=rv.caps.visible,n=zy();for(let r of iy.intersectObjects(rv.root.children,!0)){if(!Ky(r.object)||t&&Iv.distanceToPoint(r.point)<-.004||K_===`section`&&Lv.distanceToPoint(r.point)<0)continue;if(r.distance>n)return null;let i=r.face?r.face.normal.clone().transformDirection(r.object.matrixWorld):void 0,a=Gy(r.point,i);if(!a)return null;if(a.col)return{col:a.col};let o=e.walls.find(e=>e.id===a.wallId);if(!o||o.railing)return null;let s=J(o),c=s.horiz?r.point.x:r.point.z,l=(s.horiz?r.point.z:r.point.x)>=s.c?1:-1,u=t=>{let n=s.c+t*(Ud(e,o)/2+.15);return s.horiz?Jd(e,c,n):Jd(e,n,c)};return!u(l)&&u(-l)&&(l=l===1?-1:1),{wall:{wallId:o.id,side:l,u:c,scope:`seg`}}}return null}function Jy(e){if(K_===`walk`||K_===`section`||e.buttons){nv.style.cursor=``;return}let t=performance.now();t-Vy<70||(Vy=t,cy(e),nv.style.cursor=uy()?`grab`:qy()?`pointer`:``)}function Yy(e){Fy=e,Iy=-1,Ly=!1,rb=null,e&&q_&&(q_=null,my(),Py()),sb(),Xy()}function Xy(){for(let e of[...sv.children])sv.remove(e),S_(e);if(lv(),rb){ab();return}if(!Fy)return;let e=Z_(),t=Nh(e,Fy);if(!t)return;let n=Uh(e,t)[Iy]??null,r=t.ref.side,i=(e,n,i=0)=>t.horiz?new H(e,n,t.fv+r*i):new H(t.fv+r*i,n,e),a=Wd(e,t.wall),o=(t.u0+t.u1)/2,s=new G(new eo(t.len,a),new $r({color:Hy,transparent:!0,opacity:.3,depthWrite:!1,side:2}));s.position.copy(i(o,a/2,.006)),t.horiz||(s.rotation.y=Math.PI/2),s.renderOrder=5,sv.add(s);let c=new G(new eo(t.horiz?t.len:.07,t.horiz?.07:t.len),new $r({color:Hy,transparent:!0,opacity:.9,depthWrite:!1}));c.rotation.x=-Math.PI/2,c.position.copy(i(o,.016,.035)),c.renderOrder=6,sv.add(c);let l=t.horiz?new H(0,0,1):new H(1,0,0);if(Zy(i(t.u0,.04,.34),i(t.u1,.04,.34),`${z_(t.len)} cm`,l,`wall`),t.isSeg&&Zy(i(t.full.u0,.04,.7),i(t.full.u1,.04,.7),`tüm duvar ${z_(t.full.len)} cm`,l,`full`),n){let r=new $r({color:Uy,transparent:!0,opacity:.38,depthWrite:!1}),a=(e,t)=>{let n=new G(new ha(e[2]-e[0]+.02,t,e[3]-e[1]+.02),r);n.position.set((e[0]+e[2])/2,t/2,(e[1]+e[3])/2),n.renderOrder=7,sv.add(n)};for(let t of n.hl.walls){let n=e.walls.find(e=>e.id===t);n&&a(wh(e,n),Wd(e,n)+.01)}for(let t of n.hl.cols){let n=e.columns.find(e=>e.id===t);n&&a(n.r,e.ceilingH+.01)}for(let t of n.hl.ops??[]){let n=e.openings.find(e=>e.id===t),i=n&&e.walls.find(e=>e.id===n.wall);if(!n||!i)continue;let a=J(i),o=Ud(e,i),s=n.pos-n.w/2,c=n.pos+n.w/2,l=a.horiz?[s,a.c-o/2,c,a.c+o/2]:[a.c-o/2,s,a.c+o/2,c],u=new G(new ha(l[2]-l[0]+.02,n.h+.02,l[3]-l[1]+.02),r);u.position.set((l[0]+l[2])/2,n.sill+n.h/2,(l[1]+l[3])/2),u.renderOrder=7,sv.add(u)}let o=document.createElement(`div`);o.className=`dimlbl move`,o.textContent=`⇆ bu taraf kayar`;let s=new Fd(o);s.position.copy(i(t.ends[n.end].u,1.35,.25)),sv.add(s)}}function Zy(e,t,n,r,i=``){let a=[e,t,e.clone().addScaledVector(r,-.13),e.clone().addScaledVector(r,.13),t.clone().addScaledVector(r,-.13),t.clone().addScaledVector(r,.13)],o=new ta(new Lr().setFromPoints(a),new Ui({color:`#1f2224`,depthTest:!1,transparent:!0}));o.renderOrder=12,sv.add(o);let s=document.createElement(`div`);s.className=`dimlbl `+i,s.textContent=n;let c=new Fd(s);c.position.copy(e.clone().lerp(t,.5)),sv.add(c)}function Qy(e){let t=Z_(),n=Fy?Nh(t,Fy):null;if(!n){Fy=null,e.classList.add(`hidden`),e.classList.remove(`wall`),Xy();return}Fy=n.ref;let r=Uh(t,n);(Iy<0||Iy>=r.length)&&(Iy=Gh(t,n,r));let i=qh(n),a=!!i?.valid,o=n.room?Wy(n.room.name):`Dış`,s=n.other?Wy(n.other.name):``,c=e=>(n.horiz?new H(e,.05,n.fv):new H(n.fv,.05,e)).project($.camera),l=c(n.u0),u=c(n.u1),d=e=>{let t=e===0?l:u,n=e===0?u:l,r=t.x-n.x,i=t.y-n.y;return Math.abs(r)>=Math.abs(i)?r>0?`▶`:`◀`:i>0?`▲`:`▼`},f=t.openings.filter(e=>e.wall===n.wall.id&&e.pos+e.w/2>n.u0&&e.pos-e.w/2<n.u1);e.classList.remove(`hidden`),e.classList.add(`wall`),e.innerHTML=`
    <div class="whead"><span class="wtag">DUVAR</span><h3>${H_(o)} tarafı</h3></div>
    <div class="sub">${H_(kh(t,n.wall))} · kalınlık ${z_(n.t)} cm</div>
    ${n.segs.some(e=>e.open)?`<div class="scope"><button class="sc ${n.isSeg?`on`:``}" data-scope="seg">Bu parça${n.isSeg?` · ${z_(n.len)}`:``}</button><button class="sc ${n.isSeg?``:`on`}" data-scope="full">Tüm duvar · ${z_(n.full.len)}</button></div>
    <div class="segline">${n.segs.map(e=>{let r=e.open?t.openings.find(t=>t.id===e.open):null,i=z_(e.u1-e.u0);return r?`<span class="op">${H_(r.kind===`window`?`pencere`:`kapı`)} ${i}</span>`:`<span class="${n.isSeg&&Math.abs(e.u0-n.u0)<1e-4?`cur`:``}">${i}</span>`}).join(`<i>·</i>`)}</div>`:``}
    <label class="lenrow" for="wLen">${n.isSeg?`Bu duvar parçasının uzunluğu`:`Bu duvarın uzunluğu`} <small>(${H_(o)} içinden, ${n.isSeg?`köşe ile kapı/pencere arası`:`köşeden köşeye`})</small></label>
    <div class="lenin"><div class="num" data-u="cm"><input type="number" id="wLen" step="0.5" value="${z_(n.len)}" class="${a?`ok`:`est`}"></div><span class="badge ${a?`ok`:`est`}">${a?`ölçüldü`:`tahmini`}</span></div>
    ${i&&!i.valid?`<div class="stat bad">Bu yüz ${z_(i.len)} cm ölçülmüştü; sonraki bir değişiklikle ${z_(n.len)} cm oldu.</div>`:``}
    <div class="optttl">Ölçü değişince hangi taraf kaysın? <small>mavi gösterilir</small></div>
    ${r.map((e,t)=>`<label class="wopt ${t===Iy?`on`:``}"><input type="radio" name="wopt" value="${t}" ${t===Iy?`checked`:``}><span><b>${d(e.end)} ${H_(e.title)}</b><small class="eff" data-eff="${t}"></small></span></label>`).join(``)}
    <div class="btns"><button class="btn pri" id="wApply">${a?`Uygula`:`Uygula / ölçüyü onayla`}</button>${s?`<button class="btn sm" id="wFlip">⇄ Öbür yüz (${H_(s)})</button>`:``}<button class="btn sm" id="wClose" title="Kapat (Esc)">✕</button></div>
    <details class="wmore"><summary>Kalınlık${f.length?`, kapı / pencereler`:``}</summary>
      <div class="grid3"><label>Kalınlık cm<input type="number" id="wT" step="0.5" value="${z_(n.t)}"></label><label>Yükseklik cm<input type="number" disabled value="${z_(Wd(t,n.wall))}"></label></div>
      <small style="color:var(--mute);display:block;margin-bottom:4px">Kalınlık duvarın tamamına uygulanır. Duvarın yalnızca bir kısmı kalınsa (TV duvarındaki gibi) o kısma tıklayıp <b>çıkıntı</b> olarak düzenleyin.</small>
      ${f.map(e=>`<div class="wop">▫ ${H_(e.name)} · ${z_(e.w)} × ${z_(e.h)} cm</div>`).join(``)}
      <small style="color:var(--mute)">Kapı / pencere ölçüleri: sol panel → Kapılar & pencereler.</small>
    </details>`;let p=e.querySelector(`#wLen`);p.addEventListener(`input`,()=>{clearTimeout(By),By=window.setTimeout(()=>$y(e),160)}),p.addEventListener(`keydown`,e=>{e.key===`Enter`&&eb()}),e.querySelectorAll(`input[name=wopt]`).forEach(t=>t.addEventListener(`change`,()=>{Iy=Number(t.value),Ly=!0,e.querySelectorAll(`.wopt`).forEach((e,t)=>e.classList.toggle(`on`,t===Iy)),Xy()})),Z(`#wApply`).onclick=eb,e.querySelectorAll(`[data-scope]`).forEach(e=>e.onclick=()=>{Fy&&Yy({...Fy,scope:e.dataset.scope})});let m=document.getElementById(`wFlip`);m&&(m.onclick=()=>{Fy&&Yy({...Fy,side:Fy.side===1?-1:1})}),Z(`#wClose`).onclick=()=>Yy(null),Z(`#wT`).onchange=e=>{let t=parseFloat(e.target.value)/100;if(!(t>=.04&&t<=1.2))return W_(`Kalınlık 4–120 cm arasında olmalı`);Cv(),Vh(Z_(),G_.variants,n.wall,t),Sy(),W_(n.wall.ext?`Dış duvar kalınlığı güncellendi (iç yüz sabit, dışa doğru)`:`Duvar kalınlığı güncellendi (eksen sabit, iki yüz eşit kayar)`,4500)},$y(e)}function $y(e){let t=Z_(),n=Fy?Nh(t,Fy):null,r=e.querySelector(`#wLen`);if(!n||!r)return;let i=Uh(t,n),a=parseFloat(r.value)/100,o=a>.1&&Math.abs(a-n.len)>5e-4;if(o&&!Ly&&a<30){let r=Gh(t,n,i,a);r!==Iy&&(Iy=r,e.querySelectorAll(`.wopt`).forEach((e,t)=>{e.classList.toggle(`on`,t===r);let n=e.querySelector(`input`);n&&(n.checked=t===r)}),Xy())}i.forEach((r,i)=>{let s=e.querySelector(`[data-eff="${i}"]`);if(!s)return;let c=Wh(t,n,r,o?a:n.len+.1),l=[];c.ok||l.push(`<span class="bad">✕ ${H_(c.why??``)}</span>`),o?l.push(c.rooms.length?c.rooms.map(e=>`${H_(Wy(e.name))} ${e.before.toFixed(2)} → <b>${e.after.toFixed(2)}</b> m²`).join(` · `):`Oda alanları değişmez`):l.push(c.rooms.length?`Değişen odalar: `+c.rooms.map(e=>H_(Wy(e.name))).join(`, `):`Oda alanları değişmez`);for(let e of c.cross)l.push(`<span class="bad">⚠ ${H_(e)}</span>`);for(let e of c.measWarn)l.push(`<span class="bad">⚠ Ölçülmüş yüz değişir: ${H_(e)}</span>`);for(let e of[...new Set(c.warn)])l.push(`<span class="warn">⚠ ${H_(e)}</span>`);s.innerHTML=l.join(`<br>`)})}function eb(){if(!Fy)return;let e=Z_(),t=Nh(e,Fy);if(!t)return;let n=document.getElementById(`wLen`),r=n?parseFloat(n.value)/100:NaN;if(!(r>.1&&r<30))return W_(`Geçerli bir uzunluk girin (cm)`);let i=Uh(e,t);!Ly&&Math.abs(r-t.len)>5e-4&&(Iy=Gh(e,t,i,r));let a=i[Iy];if(!a)return;let o=r-t.len;if(Math.abs(o)<5e-4){Cv(),Kh(t.wall,t,t.len),t.room&&(t.horiz?t.room.estW=!1:t.room.estD=!1),Sy(),W_(`Ölçü onaylandı`);return}let s=Wh(e,t,a,r);if(!s.ok)return W_(s.why??`Bu değişiklik yapılamıyor`,5e3);if(s.cross.length&&!confirm(`${s.cross.join(`
`)}.\n\nKapı / geçiş yerinde kalsın, duvar kaysın isterseniz İptal'e basıp diğer seçeneği işaretleyin. Yine de uygulansın mı?`)||s.measWarn.length&&!confirm(`Bu değişiklik daha önce ölçülmüş şu yüzleri de değiştirir:\n\n${s.measWarn.join(`
`)}\n\nYine de uygulansın mı? (Başka bir taraf seçmek için İptal)`))return;Cv(),a.apply(e,G_.variants,o);let c=Nh(e,{...t.ref,u:a.end===0?t.u1-.03:t.u0+.03});c&&(Kh(c.wall,c,r),Fy=c.ref),t.room&&(t.horiz?t.room.estW=!1:t.room.estD=!1),Sy(),W_(`Duvar ${z_(r)} cm yapıldı${s.rooms.length?` · `+s.rooms.map(e=>Wy(e.name)).join(`, `)+` güncellendi`:``} (Ctrl+Z ile geri alınır)`,5e3)}function tb(){let e=Fy?Nh(Z_(),Fy):null;if(!e)return;let t=(e.u0+e.u1)/2,n=e.ref.side,r=e.horiz?new H(t,1,e.fv):new H(e.fv,1,t),i=e.horiz?new H(0,0,n):new H(n,0,0);if(K_===`orbit`){dv.target.copy(r);let t=Math.max(4.5,e.len*1.25);$.persp.position.copy(r).addScaledVector(i,t*.8).add(new H(0,t*.75,0)),dv.update()}else K_===`top`&&($.ortho.position.x=r.x+i.x*.8,$.ortho.position.z=r.z+i.z*.8,$.ortho.zoom=Math.max($.ortho.zoom,1.6),$.ortho.updateProjectionMatrix());$.camera.updateMatrixWorld(),sb(),lv()}function nb(e,t){Bb();let n=Z_(),r=n.rooms.find(t=>t.id===e);if(!r)return;let i=Xd(n,r),a=null,o=t===0?[[r.rect[1],1],[r.rect[3],-1]]:[[r.rect[0],1],[r.rect[2],-1]];for(let e of n.walls){if(e.railing)continue;let s=J(e);if(s.horiz===(t===0)){for(let[c,l]of o)if(!(Math.abs(s.c-c)>.001))for(let o of[.5,.3,.7,.15,.85]){let c=t===0?i.x0+(i.x1-i.x0)*o:i.z0+(i.z1-i.z0)*o;if(c<s.u0||c>s.u1)continue;let u=Nh(n,{wallId:e.id,side:l,u:c,scope:`full`});u&&u.room?.id===r.id&&(!a||u.len>a.len+1e-6)&&(a={ref:u.ref,len:u.len})}}}if(!a)return W_(`Bu ölçü için uygun duvar bulunamadı; modelde duvara tıklayın.`);(K_===`walk`||K_===`section`)&&Uv(`orbit`),J_=e,Cy(e),Yy(a.ref),tb(),setTimeout(()=>document.getElementById(`wLen`)?.select(),40)}var rb=null;function ib(e){Bb(),rb=e,Fy=null,Iy=-1,Ly=!1,e&&q_&&(q_=null,my(),Py()),sb(),Xy()}function ab(){let e=Z_(),t=rb?Yh(e,rb):null;if(!t)return;let n=t.col.r,r=e.ceilingH,i=t.ui,a=t.vi,o=new G(new ha(n[2]-n[0]+.012,r+.01,n[3]-n[1]+.012),new $r({color:Hy,transparent:!0,opacity:.4,depthWrite:!1}));o.position.set((n[0]+n[2])/2,r/2,(n[1]+n[3])/2),o.renderOrder=6,sv.add(o);let s=t.gluedHi?-1:1,c=t.gluedHi?n[a]:n[a+2],l=t.gluedHi?n[a+2]:n[a],u=(e,t,n=.04)=>i===0?new H(e,n,t):new H(t,n,e),d=i===0?new H(1,0,0):new H(0,0,1),f=i===0?new H(0,0,1):new H(1,0,0);Zy(u(n[i],c+s*.3),u(n[i+2],c+s*.3),`${z_(t.len)} cm`,f,`wall`);let p=t.freeEnd===1?n[i+2]:n[i],m=p+(t.freeEnd===1?.22:-.22);if(Zy(u(m,n[a],.9),u(m,n[a+2],.9),`${z_(t.depth)} cm`,d,`move`),t.rest){let e=t.freeEnd===1?p:p-t.rest.len,n=t.freeEnd===1?p+t.rest.len:p;Zy(u(e,l+s*.3),u(n,l+s*.3),`${z_(t.rest.len)} cm`,f)}}function ob(e){let t=Z_(),n=rb?Yh(t,rb):null;if(!n){rb=null,e.classList.add(`hidden`),e.classList.remove(`wall`),Xy();return}e.classList.remove(`hidden`),e.classList.add(`wall`);let r=n.wall?(()=>{let e=n.col.r,r=(e[0]+e[2])/2,i=(e[1]+e[3])/2,a=.05+(n.vi===0?(e[2]-e[0])/2:(e[3]-e[1])/2);return n.vi===0?Jd(t,r+(n.gluedHi?-a:a),i):Jd(t,r,i+(n.gluedHi?-a:a))})():Jd(t,(n.col.r[0]+n.col.r[2])/2,(n.col.r[1]+n.col.r[3])/2);e.innerHTML=`
    <div class="whead"><span class="wtag col">ÇIKINTI</span><h3>${H_(n.col.name)}</h3></div>
    <div class="sub">${n.wall?`${H_(kh(t,n.wall))} üzerinde`:`Bağımsız kolon`}${r?` · ${H_(Wy(r.name))} tarafı`:``} · <span class="badge ${n.col.est?`est`:`ok`}">${n.col.est?`tahmini`:`teyitli`}</span></div>
    <div class="cgrid">
      <label>Duvardan taşma <small>(kalınlık farkı)</small><div class="num" data-u="cm"><input type="number" step="0.5" id="cDepth" value="${z_(n.depth)}"></div></label>
      <label>Kalın kısmın boyu<div class="num" data-u="cm"><input type="number" step="0.5" id="cLen" value="${z_(n.len)}" ${n.freeEnd<0?`disabled`:``}></div></label>
      ${n.rest?`<label>Düz (geride) kalan kısım<div class="num" data-u="cm"><input type="number" step="0.5" id="cRest" value="${z_(n.rest.len)}"></div></label>`:``}
    </div>
    <small class="chint">${n.freeEnd<0?`İki ucu da duvara dayalı; boyu değişmez.`:`Boy değişince boşta biten uç (kademe) kayar; taşma değişince önündeki eşyalar yüzle birlikte kayar.`}</small>
    <div class="btns"><button class="btn pri" id="cApply">Uygula</button>${n.col.est?`<button class="btn sm" id="cOk">Doğru</button>`:``}${n.wall?`<button class="btn sm" id="cWall">Duvarı seç</button>`:``}<button class="btn sm danger" id="cDel">Kaldır</button><button class="btn sm" id="cClose" title="Kapat (Esc)">✕</button></div>`;let i=e=>{let t=document.getElementById(e);return t?parseFloat(t.value)/100:NaN},a=()=>{let e=i(`cDepth`),t=i(`cLen`),r=i(`cRest`),a=(e,t)=>isFinite(e)&&Math.abs(e-t)>5e-4;if(!a(e,n.depth)&&!a(t,n.len)&&!(n.rest&&a(r,n.rest.len))){Cv(),n.col.est=!1,Sy(),W_(`Ölçü onaylandı`);return}if(a(e,n.depth)&&!(e>=.005&&e<=1.5))return W_(`Taşma 0,5–150 cm arasında olmalı`);let o=n.len;if(a(t,n.len)?o=t:n.rest&&a(r,n.rest.len)&&(o=n.len+(n.rest.len-r)),!(o>=.02)||n.rest&&o>n.len+n.rest.len-.02)return W_(`Bu boy sığmıyor`);Cv(),a(e,n.depth)&&Zh(Z_(),G_.variants,n.col.id,e),Math.abs(o-n.len)>5e-4&&Qh(Z_(),G_.variants,n.col.id,o),n.col.est=!1,Sy(),W_(`Çıkıntı güncellendi (Ctrl+Z ile geri alınır)`)};e.querySelectorAll(`.cgrid input`).forEach(e=>e.addEventListener(`keydown`,e=>{e.key===`Enter`&&a()})),Z(`#cApply`).onclick=a;let o=document.getElementById(`cOk`);o&&(o.onclick=()=>{Cv(),n.col.est=!1,Sy()});let s=document.getElementById(`cWall`);s&&n.wall&&(s.onclick=()=>{let e=n.col.r,t=(e[n.ui]+e[n.ui+2])/2;Yy({wallId:n.wall.id,side:n.side,u:n.rest?n.freeEnd===0?e[n.ui]-.05:e[n.ui+2]+.05:t})}),Z(`#cDel`).onclick=()=>{Cv(),t.columns=t.columns.filter(e=>e.id!==n.col.id),rb=null,Sy(),sb(),W_(`Kaldırıldı (Ctrl+Z ile geri al)`)},Z(`#cClose`).onclick=()=>ib(null)}function sb(){let e=Z(`#inspector`);if(rb&&K_!==`walk`){ob(e);return}if(Fy&&K_!==`walk`){Qy(e);return}e.classList.remove(`wall`);let t=ev(q_);if(!t||K_===`walk`){e.classList.add(`hidden`);return}e.classList.remove(`hidden`);let n=vv.get(t.id)??[],r=M_(t,$_(),yv()),i=Jd(Z_(),t.x,t.z),a=e=>{let t=r.find(t=>t.key===e);return isFinite(t.dist)?B_(t.dist):`—`};e.innerHTML=`
    ${t.image?`<img class="ph" src="${t.image}">`:``}
    <h3><input type="text" id="iName" value="${H_(t.name)}" style="border:0;background:transparent;font-weight:700;font-size:14px;width:100%"></h3>
    <div class="sub">${zm(t.kind).label} · ${i?.name??`daire dışında`}</div>
    <div class="grid3">
      <label>Genişlik cm<input type="number" data-k="w" value="${z_(t.w)}"></label>
      <label>Derinlik cm<input type="number" data-k="d" value="${z_(t.d)}"></label>
      <label>Yükseklik cm<input type="number" data-k="h" value="${z_(t.h)}"></label>
      <label>Döndürme °<input type="number" data-k="rot" value="${Math.round(t.rot)}"></label>
      <label>Yerden cm<input type="number" data-k="elev" value="${z_(t.elev)}"></label>
      <label>Renk<input type="color" id="iColor" value="${t.color}"></label>
    </div>
    <div class="stat ${n.length?`bad`:`ok`}">${n.length?`⚠ Çakışma: `+[...new Set(n.map(e=>e.label))].map(H_).join(`, `):`✓ Yerleşim uygun, çakışma yok`}</div>
    <div style="font-size:11.5px;color:var(--mute);margin-bottom:8px">Boşluk — ön: <b>${a(`ön`)}</b> · arka: <b>${a(`arka`)}</b> · sol: <b>${a(`sol`)}</b> · sağ: <b>${a(`sağ`)}</b></div>
    <div class="btns">
      <button class="btn sm" id="iRotL">⟲ 90°</button><button class="btn sm" id="iRotR">⟳ 90°</button>
      <button class="btn sm" id="iWall">Duvara yasla</button><button class="btn sm" id="iDup">Kopyala</button>
      ${t.libId?``:`<button class="btn sm" id="iLib">Kütüphaneye kaydet</button>`}
      <button class="btn sm danger" id="iDel">Sil</button>
    </div>`,e.querySelectorAll(`input[data-k]`).forEach(e=>e.onchange=()=>{let n=e.dataset.k,r=parseFloat(e.value);isNaN(r)||(Cv(),n===`rot`?t.rot=(r%360+540)%360-180:t[n]=Math.max(n===`elev`?0:.005,r/100),gv(),sb(),kv())}),Z(`#iName`).onchange=e=>{Cv(),t.name=e.target.value,Py(),kv()},Z(`#iColor`).onchange=e=>{Cv(),t.color=e.target.value,gv(),kv()},Z(`#iRotL`).onclick=()=>vy(90),Z(`#iRotR`).onclick=()=>vy(-90),Z(`#iWall`).onclick=yy,Z(`#iDup`).onclick=_y,Z(`#iDel`).onclick=gy;let o=document.getElementById(`iLib`);o&&(o.onclick=()=>{Cv();let e={id:V_(`l`),kind:t.kind,name:t.name,w:t.w,d:t.d,h:t.h,elev:t.elev,color:t.color,image:t.image,glb:t.glb};G_.library.push(e),t.libId=e.id,kv(),My(),sb(),W_(`Kütüphaneye kaydedildi`)})}function cb(){let e=Z(`#tab-alt`),t=`<div class="note blue">Her alternatif ayrı bir mobilya yerleşimidir; ev planı ortaktır. Farklı düzenleri deneyip aralarında geçiş yapın.</div><h4>Alternatifler</h4>`;for(let e of G_.variants){let n=e.items.length,r=e.id===G_.activeVariant?vv.size:0;t+=`<div class="variant ${e.id===G_.activeVariant?`on`:``}" data-v="${e.id}">
      <input type="radio" name="var" ${e.id===G_.activeVariant?`checked`:``} data-act="${e.id}">
      <input type="text" value="${H_(e.name)}" data-ren="${e.id}">
      <small>${n} eşya${r?` · ⚠${r}`:``}</small>
      <button class="btn sm" data-copy="${e.id}" title="Kopyala">⧉</button>
      <button class="btn sm danger" data-delv="${e.id}" title="Sil">✕</button></div>`}t+=`<div class="btns" style="margin-top:8px"><button class="btn pri" id="vNew">+ Boş alternatif</button><button class="btn" id="vCopy">+ Mevcuttan kopya</button></div>`,e.innerHTML=t,e.querySelectorAll(`[data-act]`).forEach(e=>e.onchange=()=>ub(e.dataset.act)),e.querySelectorAll(`[data-ren]`).forEach(e=>e.onchange=()=>{G_.variants.find(t=>t.id===e.dataset.ren).name=e.value,kv()}),e.querySelectorAll(`[data-copy]`).forEach(e=>e.onclick=()=>lb(e.dataset.copy)),e.querySelectorAll(`[data-delv]`).forEach(e=>e.onclick=()=>{if(G_.variants.length<2)return W_(`En az bir alternatif kalmalı`);let t=G_.variants.find(t=>t.id===e.dataset.delv);confirm(`"${t.name}" silinsin mi?`)&&(Cv(),G_.variants=G_.variants.filter(e=>e.id!==t.id),G_.activeVariant===t.id&&(G_.activeVariant=G_.variants[0].id),q_=null,gv(),Tb(),kv())}),Z(`#vNew`).onclick=()=>{Cv();let e={id:V_(`v`),name:`Alternatif ${G_.variants.length+1}`,items:[]};G_.variants.push(e),ub(e.id)},Z(`#vCopy`).onclick=()=>lb(G_.activeVariant)}function lb(e){let t=G_.variants.find(t=>t.id===e);Cv();let n={id:V_(`v`),name:t.name+` (kopya)`,items:t.items.map(e=>({...e,id:V_()}))};G_.variants.push(n),ub(n.id)}function ub(e){G_.activeVariant=e,q_=null,gv(),Tb(),kv(),W_(`Alternatif: ${Q_().name}`)}function db(){let e=Z(`#tab-gorunum`),t=Z_().ceilingH;e.innerHTML=`
    <h4>Işık</h4>
    <div class="ctl"><span>Güneş yönü</span><input type="range" min="90" max="300" step="1" id="gAz" value="${$.sunAz}"><span id="gAzV"></span></div>
    <div class="ctl"><span>Güneş yüksekliği</span><input type="range" min="2" max="70" step="1" id="gEl" value="${$.sunEl}"><span id="gElV"></span></div>
    <label class="chk"><input type="checkbox" id="gNight" ${$.night?`checked`:``}> Gece modu (tavan lambaları)</label>
    <label class="chk"><input type="checkbox" id="gAO" ${Q.ao?`checked`:``}> Ortam kapanması (gerçekçi gölgelendirme)</label>
    <h4>3D Plan</h4>
    <label class="chk"><input type="checkbox" id="gLbl" ${Q.labels?`checked`:``}> Oda etiketleri ve ölçüleri</label>
    <label class="chk"><input type="checkbox" id="gCeil" ${Q.ceilings?`checked`:``}> Tavanları göster</label>
    <div class="ctl"><span>Duvar kesim yük.</span><input type="range" min="0.6" max="${t}" step="0.05" id="gCut" value="${Q.cutH||t}"><span id="gCutV"></span></div>
    <h4>Kesit / yan görünüş</h4>
    <div class="btns"><button class="btn sm ${Q.secAxis===`z`?`pri`:``}" data-ax="z">Cepheye paralel</button><button class="btn sm ${Q.secAxis===`x`?`pri`:``}" data-ax="x">Yandan</button></div>
    <div class="ctl"><span>Kesit konumu</span><input type="range" id="gSec" step="0.05"><span id="gSecV"></span></div>
    <label class="chk"><input type="checkbox" id="gOrtho" ${Q.secOrtho?`checked`:``}> Teknik çizim (ortografik, perspektifsiz)</label>
    <h4>Gezinti</h4>
    <div class="ctl"><span>Görüş açısı</span><input type="range" min="50" max="100" step="1" id="gFov" value="${Q.fov}"><span id="gFovV"></span></div>
    <h4>Yerleştirme</h4>
    <label class="chk"><input type="checkbox" id="gStrict" ${Q.strict?`checked`:``}> Çakışmayı engelle (eşyalar içinden geçmez)</label>
    <label class="chk"><input type="checkbox" id="gSwing" ${Q.swings?`checked`:``}> Kapı açılım alanlarını koru</label>
    <div class="ctl"><span>Izgara adımı</span><select id="gGrid"><option value="0">Serbest</option><option value="1">1 cm</option><option value="5">5 cm</option><option value="10">10 cm</option></select><span></span></div>`;let n=(e,t,n,r=e=>String(e))=>{let i=Z(`#${e}`);i.oninput=()=>{let e=parseFloat(i.value);t(e),n&&(Z(`#${n}`).textContent=r(e)),lv()},n&&(Z(`#${n}`).textContent=r(parseFloat(i.value)))};n(`gAz`,e=>{$.sunAz=e,$.updateSun()},`gAzV`,e=>`${e}°`),n(`gEl`,e=>{$.sunEl=e,$.updateSun()},`gElV`,e=>`${e}°`),n(`gCut`,e=>{Q.cutH=e>=t-.01?0:e,K_===`orbit`&&Vv()},`gCutV`,e=>e>=t-.01?`yok`:`${e.toFixed(2)}`),n(`gFov`,e=>{Q.fov=e,qv.kum.aci=e,K_===`walk`&&qv.uyan()},`gFovV`,e=>`${e}°`);let r=Z(`#gSec`),i=rv.bounds,[a,o]=Q.secAxis===`z`?[i.min.z,i.max.z]:[i.min.x,i.max.x];r.min=String(a),r.max=String(o),r.value=String(Math.min(o,Math.max(a,Q.secPos))),n(`gSec`,e=>{Q.secPos=e,K_===`section`?Gv(!1):Uv(`section`)},`gSecV`,e=>e.toFixed(2)),e.querySelectorAll(`[data-ax]`).forEach(e=>e.onclick=()=>{Q.secAxis=e.dataset.ax,Q.secPos=Q.secAxis===`z`?2.2:3,db(),K_===`section`?Gv(!0):Uv(`section`)}),Z(`#gNight`).onchange=e=>gb(e.target.checked),Z(`#gAO`).onchange=e=>{Q.ao=$.aoEnabled=e.target.checked,lv()},Z(`#gLbl`).onchange=e=>hb(e.target.checked),Z(`#gCeil`).onchange=e=>{Q.ceilings=e.target.checked,Vv(),lv()},Z(`#gOrtho`).onchange=e=>{Q.secOrtho=e.target.checked,K_===`section`?Gv(!0):Uv(`section`)},Z(`#gStrict`).onchange=e=>{Q.strict=e.target.checked},Z(`#gSwing`).onchange=e=>{Q.swings=e.target.checked,xv(),my(),sb(),lv()};let s=Z(`#gGrid`);s.value=String(Q.grid),s.onchange=()=>Q.grid=Number(s.value)}var fb={view:{ic:`🛋`,lbl:`Eşyalar: kilitli`,title:`Eşyalar görünür ve kilitli: tıklayınca bir şey açılmaz. Tıkla → düzenleme modu`,next:`edit`},edit:{ic:`✥`,lbl:`Eşyalar: düzenle`,title:`Düzenleme modu: eşyaları seç, sürükle, döndür. Tıkla → eşyaları gizle`,next:`hidden`},hidden:{ic:`🛋`,lbl:`Eşyalar: gizli`,title:`Eşyalar gizli. Tıkla → göster (kilitli)`,next:`view`}};function pb(){let e=document.getElementById(`btnFurn`);if(!e)return;let t=fb[ov];e.classList.toggle(`on`,ov===`edit`),e.classList.toggle(`off`,ov===`hidden`),e.title=t.title,e.innerHTML=`<span class="ic">${t.ic}</span><span class="lg"> ${t.lbl}</span>`}function mb(e,t=!1){ov=e,iv.visible=e!==`hidden`,e!==`edit`&&q_&&(q_=null,my(),sb()),pb(),ey(),xv(),My(),lv(),t||(e===`edit`?W_(`Düzenleme modu: eşyaları sürükleyerek taşıyabilirsiniz (bu sayfadaki değişiklikler kaydedilmez). Gizlemek için düğmeye bir kez daha basın.`,4500):W_(e===`hidden`?`Eşyalar gizlendi. Göstermek için düğmeye bir kez daha basın.`:`Eşyalar görünür ve kilitli: tıklayınca bir şey açılmaz.`,3500))}function hb(e){Q.labels=e;try{localStorage.setItem(`ev3d.labels`,e?`1`:`0`)}catch{}let t=document.getElementById(`gLbl`);t&&(t.checked=e);let n=document.getElementById(`btnLabels`);n&&(n.classList.toggle(`on`,e),n.title=e?`Oda isimlerini gizle`:`Oda isimlerini göster`),Vv(),lv()}function gb(e){$.night=e,$.updateSun(),rv.nightLights.visible=e,Z(`#btnNight`).textContent=e?`☾`:`☀︎`;let t=document.getElementById(`gNight`);t&&(t.checked=e),lv()}function _b(){if(!rv)return;let e=lf(Z_());Z(`#stArea`).textContent=`Net ≈ ${e.net.toFixed(1)} m²${e.bal>.05?` · Balkon ${e.bal.toFixed(1)} m²`:``} · ${Q_().name}`;let t=vv.size,n=Z(`#stConf`);ov===`edit`?(n.className=t?`bad`:`ok`,n.textContent=t?`⚠ ${t} eşyada çakışma`:`✓ Çakışma yok`):(n.className=``,n.textContent=ov===`hidden`?`Eşyalar gizli`:`Eşyalar kilitli`)}function vb(e,t){let n=document.createElement(`input`);n.type=`file`,n.accept=e,n.onchange=()=>{n.files?.[0]&&t(n.files[0])},n.click()}var yb=e=>new Promise((t,n)=>{let r=new FileReader;r.onload=()=>t(r.result),r.onerror=n,r.readAsDataURL(e)});async function bb(e,t=640){let n=await yb(e),r=new Image;r.src=n,await r.decode();let i=Math.min(1,t/Math.max(r.width,r.height)),a=document.createElement(`canvas`);return a.width=Math.round(r.width*i),a.height=Math.round(r.height*i),a.getContext(`2d`).drawImage(r,0,0,a.width,a.height),a.toDataURL(`image/jpeg`,.85)}async function xb(e){let t=new Image;t.src=e,await t.decode();let n=document.createElement(`canvas`);n.width=40,n.height=40;let r=n.getContext(`2d`);r.drawImage(t,t.width*.3,t.height*.3,t.width*.4,t.height*.4,0,0,40,40);let i=r.getImageData(0,0,40,40).data,a=0,o=0,s=0;for(let e=0;e<i.length;e+=4)a+=i[e],o+=i[e+1],s+=i[e+2];let c=i.length/4;return`#`+[a,o,s].map(e=>Math.round(e/c).toString(16).padStart(2,`0`)).join(``)}function Sb(e,t){let n=document.createElement(`a`);n.href=t,n.download=e,n.click()}function Cb(){let e=new Blob([JSON.stringify(G_,null,1)],{type:`application/json`});Sb(`ev-3d-proje-${new Date().toISOString().slice(0,10)}.json`,URL.createObjectURL(e))}function wb(){vb(`.json,application/json`,async e=>{try{let t=JSON.parse(await e.text());if(!t.plan?.walls||!t.variants)throw Error();Cv(),G_=t,q_=null,hv(),gv(),Tb(),kv(),W_(`Proje içe aktarıldı`)}catch{W_(`Geçersiz proje dosyası`)}})}function Tb(){xy(),My(),cb(),db(),sb(),_b()}document.querySelectorAll(`#modes button`).forEach(e=>e.onclick=()=>Uv(e.dataset.mode)),document.querySelectorAll(`#tabs button`).forEach(e=>e.onclick=()=>{document.querySelectorAll(`#tabs button`).forEach(t=>t.classList.toggle(`on`,t===e)),document.querySelectorAll(`.tab`).forEach(t=>t.classList.toggle(`on`,t.id===`tab-`+e.dataset.tab)),e.dataset.tab===`mobilya`&&My(),e.dataset.tab===`alt`&&cb()});for(let e of document.querySelectorAll(`select.housesel`))e.style.display=`none`;var Eb=Z(`#presets`);Jv.forEach((e,t)=>Eb.add(new Option(e.name,String(t)))),Eb.onchange=()=>{Eb.value!==``&&Zv(Jv[Number(Eb.value)]),Eb.value=``},Z(`#btnNight`).onclick=()=>gb(!$.night),Z(`#btnLabels`).onclick=()=>hb(!Q.labels),Z(`#btnFurn`).onclick=()=>mb(fb[ov].next),pb(),setTimeout(()=>{let e=document.getElementById(`btnLabels`);e&&(e.classList.toggle(`on`,Q.labels),e.title=Q.labels?`Oda isimlerini gizle`:`Oda isimlerini göster`)},0),Z(`#btnShot`).onclick=()=>Sb(`ev-3d-${new Date().toISOString().slice(0,19).replace(/[:T]/g,`-`)}.png`,$.snapshot()),Z(`#btnUndo`).onclick=Tv,Z(`#btnRedo`).onclick=Ev,tv.addEventListener(`dragover`,e=>e.preventDefault()),tv.addEventListener(`drop`,async e=>{e.preventDefault();let t=e.dataTransfer?.files[0],n=ev(q_);t&&n&&t.type.startsWith(`image/`)&&(Cv(),n.image=await bb(t),sb(),kv(),W_(`Fotoğraf eşyaya eklendi`))});var Db=new Xs,Ob=``,kb=0,Ab=!1,jb=()=>{let e=$.camera;e.updateMatrixWorld();let t=e.matrixWorld.elements;return[t[8],t[9],t[10],t[12],t[13],t[14],e.zoom].map(e=>e.toFixed(4)).join(`,`)};window.addEventListener(`resize`,uv);var Mb=12,Nb=0;function Pb(e){Mb+=(Math.min(e,.1)*1e3-Mb)*.06,++Nb>40&&Mb>25&&$.olcek>.6&&($.olcekle(Math.max(.6,$.olcek*.82)),Nb=0,Mb=16)}function Fb(){requestAnimationFrame(Fb);let e=Math.min(.05,Db.getDelta());if(document.body.classList.contains(`galeri-acik`))return;dv.enabled&&dv.update();let t=performance.now();K_===`walk`&&qv.adim(e)&&(cv=!0,kb=t,ry(),Pb(e));let n=jb();n!==Ob&&(Ob=n,kb=t,cv=!0),oy?.moved&&(kb=t);let r=t-kb<180;cv?(cv=!1,$.render(r),Ab=r):Ab&&!r&&(Ab=!1,$.render(!1))}var Ib=new Map,Lb=0;nv.addEventListener(`pointerdown`,e=>{if($.camera===$.ortho&&e.pointerType===`touch`&&(Ib.set(e.pointerId,{x:e.clientX,y:e.clientY}),Ib.size===2)){fv.panning=!1,sy=null;let[e,t]=[...Ib.values()];Lb=Math.hypot(e.x-t.x,e.y-t.y)}}),nv.addEventListener(`pointermove`,e=>{if(!Ib.has(e.pointerId)||(Ib.set(e.pointerId,{x:e.clientX,y:e.clientY}),Ib.size!==2))return;let[t,n]=[...Ib.values()],r=Math.hypot(t.x-n.x,t.y-n.y);Lb>0&&r>0&&mv((t.x+n.x)/2,(t.y+n.y)/2,r/Lb),Lb=r});var Rb=e=>{Ib.delete(e.pointerId),Ib.size<2&&(Lb=0)};nv.addEventListener(`pointerup`,Rb),nv.addEventListener(`pointercancel`,Rb);var zb=()=>matchMedia(`(max-width: 820px)`).matches;function Bb(){zb()&&document.body.classList.remove(`panel-open`)}Z(`#btnPanel`).onclick=()=>document.body.classList.toggle(`panel-open`),Z(`#btnPanelClose`).onclick=()=>document.body.classList.remove(`panel-open`),(async()=>{G_=await Pv(),cm(),hv(),gv(),Tb(),Uv(`orbit`),ey(),Fb(),document.getElementById(`yukleniyor`)?.remove(),t({gez:(e,t,n)=>{let r=ty(e[0],e[1]);Zv({name:``,p:r,l:[t[0]+r[0]-e[0],t[1]+r[1]-e[1]],ly:n})},kus:()=>{K_===`walk`&&Uv(`top`)},nerede:()=>{if(K_===`walk`){let e=qv.kum;return{mod:K_,x:e.x,z:e.z,yon:e.kyon,egim:e.kegim}}let e=$.persp,t=e.getWorldDirection(new H);return{mod:K_,x:e.position.x,z:e.position.z,yon:Math.atan2(t.x,-t.z),egim:Math.asin(It.clamp(t.y,-1,1))}},acildi:()=>qv.kum.birak()}),window.ev3d={house:Av,project:()=>G_,stage:$,setMode:Uv,setFurnMode:mb,gezi:qv,furnMode:()=>ov,gotoPreset:Zv,PRESETS:Jv,conflicts:()=>[...vv.entries()],selectWall:Yy,selectRoomWall:nb,selectCol:ib,colInfo:e=>Yh(Z_(),e),commit:()=>{Cv(),hv(),gv(),Tb(),kv()},wallInfo:()=>Fy?Nh(Z_(),Fy):null,applyWall:eb}})();