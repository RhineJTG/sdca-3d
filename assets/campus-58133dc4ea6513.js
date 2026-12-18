(()=>{var Ci={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Pi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Yh=0,jl=1,Jh=2;var vr=1,Zh=2,Ts=3,Ii=0,tn=1,nn=2,Wi=0,As=1,_r=2,Kl=3,Yl=4,$h=5;var qi=100,Qh=101,e1=102,t1=103,n1=104,i1=200,s1=201,r1=202,a1=203,Jl=204,Zl=205,o1=206,l1=207,c1=208,h1=209,u1=210,d1=211,f1=212,p1=213,m1=214,Ma=0,ps=1,Sa=2,ms=3,wa=4,Ta=5,Aa=6,Ea=7,$l=0,g1=1,b1=2,Kn=0,Ql=1,ec=2,tc=3,nc=4,ic=5,sc=6,rc=7;var ac=300,Xi=301,Es=302,Qa=303,eo=304,Ra=1e3,Wn=1001,Ca=1002,Ut=1003,x1=1004;var yr=1005;var At=1006,to=1007;var Un=1008;var sn=1009,oc=1010,lc=1011,Rs=1012,no=1013,hn=1014,un=1015,On=1016,io=1017,so=1018,ji=1020,cc=35902,hc=35899,uc=1021,dc=1022,rn=1023,ai=1026,li=1027,ro=1028,ao=1029,Yn=1030,oo=1031;var lo=1033,Mr=33776,Sr=33777,wr=33778,Tr=33779,co=35840,ho=35841,uo=35842,fo=35843,po=36196,mo=37492,go=37496,bo=37488,xo=37489,Ar=37490,vo=37491,_o=37808,yo=37809,Mo=37810,So=37811,wo=37812,To=37813,Ao=37814,Eo=37815,Ro=37816,Co=37817,Po=37818,Io=37819,Lo=37820,Do=37821,No=36492,Fo=36494,Uo=36495,Oo=36283,ko=36284,Er=36285,Bo=36286;var er=2300,Pa=2301,_a=2302,Bl=2303,zl=2400,Gl=2401,Vl=2402;var v1=3200;var fc=0,_1=1,kn="",bn="srgb",tr="srgb-linear",nr="linear",rt="srgb";var ya=7680;var y1=519,M1=512,S1=513,w1=514,Rr=515,T1=516,A1=517,pc=518,mc=519,E1=35044,Cs=35048;var gc="300 es",An=2e3,ir=2001;function Od(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function kd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function sr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function R1(){let i=sr("canvas");return i.style.display="block",i}var yh={},gs=null;function bc(...i){let e="THREE."+i.shift();gs?gs("log",e,...i):console.log(e,...i)}function C1(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ue(...i){i=C1(i);let e="THREE."+i.shift();if(gs)gs("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Oe(...i){i=C1(i);let e="THREE."+i.shift();if(gs)gs("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Zs(...i){let e=i.join(" ");e in yh||(yh[e]=!0,Ue(...i))}function P1(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var I1={[Ma]:Ma,[Sa]:Aa,[wa]:wa,[ms]:Ta,[ps]:ps,[Aa]:Sa,[Ea]:Ea,[Ta]:ms},Dn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Kt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Mh=1234567,$s=Math.PI/180,bs=180/Math.PI;function Ps(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Kt[i&255]+Kt[i>>8&255]+Kt[i>>16&255]+Kt[i>>24&255]+"-"+Kt[e&255]+Kt[e>>8&255]+"-"+Kt[e>>16&15|64]+Kt[e>>24&255]+"-"+Kt[t&63|128]+Kt[t>>8&255]+"-"+Kt[t>>16&255]+Kt[t>>24&255]+Kt[n&255]+Kt[n>>8&255]+Kt[n>>16&255]+Kt[n>>24&255]).toLowerCase()}function Xe(i,e,t){return Math.max(e,Math.min(t,i))}function xc(i,e){return(i%e+e)%e}function Bd(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function zd(i,e,t){return i!==e?(t-i)/(e-i):0}function Qs(i,e,t){return(1-t)*i+t*e}function Gd(i,e,t,n){return Qs(i,e,1-Math.exp(-t*n))}function Vd(i,e=1){return e-Math.abs(xc(i,e*2)-e)}function Hd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Wd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function qd(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Xd(i,e){return i+Math.random()*(e-i)}function jd(i){return i*(.5-Math.random())}function Kd(i){i!==void 0&&(Mh=i);let e=Mh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Yd(i){return i*$s}function Jd(i){return i*bs}function Zd(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function $d(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function vc(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Qd(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),f=a((e-n)/2),d=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*u,l*f,o*c);break;case"YZY":i.set(l*f,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*f,o*h,o*c);break;case"XZX":i.set(o*h,l*g,l*d,o*c);break;case"YXY":i.set(l*d,o*h,l*g,o*c);break;case"ZYZ":i.set(l*g,l*d,o*h,o*c);break;default:Ue("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function _c(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function L1(i,e){if(e.constructor===Float32Array)return i;let t=_c(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function D1(i,e){if(e.constructor===Float32Array)return i;let t=_c(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Bn={DEG2RAD:$s,RAD2DEG:bs,generateUUID:Ps,clamp:Xe,euclideanModulo:xc,mapLinear:Bd,inverseLerp:zd,lerp:Qs,damp:Gd,pingpong:Vd,smoothstep:Hd,smootherstep:Wd,randInt:qd,randFloat:Xd,randFloatSpread:jd,seededRandom:Kd,degToRad:Yd,radToDeg:Jd,isPowerOfTwo:Zd,ceilPowerOfTwo:$d,floorPowerOfTwo:vc,setQuaternionFromProperEuler:Qd,normalize:D1,denormalize:L1},Tc=class Tc{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Xe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Tc.prototype.isVector2=!0;var Le=Tc,Qt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],d=r[a+1],g=r[a+2],M=r[a+3];if(u!==M||l!==f||c!==d||h!==g){let m=l*f+c*d+h*g+u*M;m<0&&(f=-f,d=-d,g=-g,M=-M,m=-m);let p=1-o;if(m<.9995){let x=Math.acos(m),_=Math.sin(x);p=Math.sin(p*x)/_,o=Math.sin(o*x)/_,l=l*p+f*o,c=c*p+d*o,h=h*p+g*o,u=u*p+M*o}else{l=l*p+f*o,c=c*p+d*o,h=h*p+g*o,u=u*p+M*o;let x=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=x,c*=x,h*=x,u*=x}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],g=r[a+3];return e[t]=o*g+h*u+l*d-c*f,e[t+1]=l*g+h*f+c*u-o*d,e[t+2]=c*g+h*d+o*f-l*u,e[t+3]=h*g-o*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),f=l(n/2),d=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:Ue("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Xe(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Ac=class Ac{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Sh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Sh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this.z=Xe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this.z=Xe(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return _l.copy(this).projectOnVector(e),this.sub(_l)}reflect(e){return this.sub(_l.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Xe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ac.prototype.isVector3=!0;var k=Ac,_l=new k,Sh=new Qt,Ec=class Ec{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],M=s[0],m=s[3],p=s[6],x=s[1],_=s[4],v=s[7],E=s[2],A=s[5],b=s[8];return r[0]=a*M+o*x+l*E,r[3]=a*m+o*_+l*A,r[6]=a*p+o*v+l*b,r[1]=c*M+h*x+u*E,r[4]=c*m+h*_+u*A,r[7]=c*p+h*v+u*b,r[2]=f*M+d*x+g*E,r[5]=f*m+d*_+g*A,r[8]=f*p+d*v+g*b,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,g=t*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/g;return e[0]=u*M,e[1]=(s*c-h*n)*M,e[2]=(o*n-s*a)*M,e[3]=f*M,e[4]=(h*t-s*l)*M,e[5]=(s*r-o*t)*M,e[6]=d*M,e[7]=(n*l-c*t)*M,e[8]=(a*t-n*r)*M,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Zs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(yl.makeScale(e,t)),this}rotate(e){return Zs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(yl.makeRotation(-e)),this}translate(e,t){return Zs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(yl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Ec.prototype.isMatrix3=!0;var ke=Ec,yl=new ke,wh=new ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Th=new ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ef(){let i={enabled:!0,workingColorSpace:tr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===rt&&(s.r=ri(s.r),s.g=ri(s.g),s.b=ri(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===rt&&(s.r=fs(s.r),s.g=fs(s.g),s.b=fs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===kn?nr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[tr]:{primaries:e,whitePoint:n,transfer:nr,toXYZ:wh,fromXYZ:Th,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:bn},outputColorSpaceConfig:{drawingBufferColorSpace:bn}},[bn]:{primaries:e,whitePoint:n,transfer:rt,toXYZ:wh,fromXYZ:Th,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:bn}}}),i}var Ye=ef();function ri(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function fs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Qi,Ia=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Qi===void 0&&(Qi=sr("canvas")),Qi.width=e.width,Qi.height=e.height;let s=Qi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Qi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=sr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ri(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ri(t[n]/255)*255):t[n]=ri(t[n]);return{data:t,width:e.width,height:e.height}}else return Ue("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},tf=0,xs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:tf++}),this.uuid=Ps(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ml(s[a].image)):r.push(Ml(s[a]))}else r=Ml(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ml(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ia.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ue("Texture: Unable to serialize Texture."),{})}var nf=0,Sl=new k,en=class i extends Dn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Wn,s=Wn,r=At,a=Un,o=rn,l=sn,c=i.DEFAULT_ANISOTROPY,h=kn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:nf++}),this.uuid=Ps(),this.name="",this.source=new xs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Le(0,0),this.repeat=new Le(1,1),this.center=new Le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ke,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Sl).x}get height(){return this.source.getSize(Sl).y}get depth(){return this.source.getSize(Sl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ue(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ue(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ac)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ra:e.x=e.x-Math.floor(e.x);break;case Wn:e.x=e.x<0?0:1;break;case Ca:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ra:e.y=e.y-Math.floor(e.y);break;case Wn:e.y=e.y<0?0:1;break;case Ca:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};en.DEFAULT_IMAGE=null;en.DEFAULT_MAPPING=ac;en.DEFAULT_ANISOTROPY=1;var Rc=class Rc{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],M=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-M)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+M)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,v=(d+1)/2,E=(p+1)/2,A=(h+f)/4,b=(u+M)/4,y=(g+m)/4;return _>v&&_>E?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=A/n,r=b/n):v>E?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=A/s,r=y/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=b/r,s=y/r),this.set(n,s,r,t),this}let x=Math.sqrt((m-g)*(m-g)+(u-M)*(u-M)+(f-h)*(f-h));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(u-M)/x,this.z=(f-h)/x,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this.z=Xe(this.z,e.z,t.z),this.w=Xe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this.z=Xe(this.z,e,t),this.w=Xe(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Rc.prototype.isVector4=!0;var vt=Rc,La=class extends Dn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:At,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new vt(0,0,e,t),this.scissorTest=!1,this.viewport=new vt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new en({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:At,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new xs(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gt=class extends La{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},rr=class extends en{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ut,this.minFilter=Ut,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Da=class extends en{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ut,this.minFilter=Ut,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var $a=class $a{constructor(e,t,n,s,r,a,o,l,c,h,u,f,d,g,M,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,u,f,d,g,M,m)}set(e,t,n,s,r,a,o,l,c,h,u,f,d,g,M,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=M,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new $a().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/es.setFromMatrixColumn(e,0).length(),r=1/es.setFromMatrixColumn(e,1).length(),a=1/es.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=a*h,d=a*u,g=o*h,M=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+g*c,t[5]=f-M*c,t[9]=-o*l,t[2]=M-f*c,t[6]=g+d*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,g=c*h,M=c*u;t[0]=f+M*o,t[4]=g*o-d,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=d*o-g,t[6]=M+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,g=c*h,M=c*u;t[0]=f-M*o,t[4]=-a*u,t[8]=g+d*o,t[1]=d+g*o,t[5]=a*h,t[9]=M-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*h,d=a*u,g=o*h,M=o*u;t[0]=l*h,t[4]=g*c-d,t[8]=f*c+M,t[1]=l*u,t[5]=M*c+f,t[9]=d*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,d=a*c,g=o*l,M=o*c;t[0]=l*h,t[4]=M-f*u,t[8]=g*u+d,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=d*u+g,t[10]=f-M*u}else if(e.order==="XZY"){let f=a*l,d=a*c,g=o*l,M=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+M,t[5]=a*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=o*h,t[10]=M*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(sf,e,rf)}lookAt(e,t,n){let s=this.elements;return mn.subVectors(e,t),mn.lengthSq()===0&&(mn.z=1),mn.normalize(),gi.crossVectors(n,mn),gi.lengthSq()===0&&(Math.abs(n.z)===1?mn.x+=1e-4:mn.z+=1e-4,mn.normalize(),gi.crossVectors(n,mn)),gi.normalize(),Zr.crossVectors(mn,gi),s[0]=gi.x,s[4]=Zr.x,s[8]=mn.x,s[1]=gi.y,s[5]=Zr.y,s[9]=mn.y,s[2]=gi.z,s[6]=Zr.z,s[10]=mn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],M=n[6],m=n[10],p=n[14],x=n[3],_=n[7],v=n[11],E=n[15],A=s[0],b=s[4],y=s[8],I=s[12],w=s[1],C=s[5],N=s[9],O=s[13],R=s[2],U=s[6],W=s[10],z=s[14],H=s[3],B=s[7],Y=s[11],Q=s[15];return r[0]=a*A+o*w+l*R+c*H,r[4]=a*b+o*C+l*U+c*B,r[8]=a*y+o*N+l*W+c*Y,r[12]=a*I+o*O+l*z+c*Q,r[1]=h*A+u*w+f*R+d*H,r[5]=h*b+u*C+f*U+d*B,r[9]=h*y+u*N+f*W+d*Y,r[13]=h*I+u*O+f*z+d*Q,r[2]=g*A+M*w+m*R+p*H,r[6]=g*b+M*C+m*U+p*B,r[10]=g*y+M*N+m*W+p*Y,r[14]=g*I+M*O+m*z+p*Q,r[3]=x*A+_*w+v*R+E*H,r[7]=x*b+_*C+v*U+E*B,r[11]=x*y+_*N+v*W+E*Y,r[15]=x*I+_*O+v*z+E*Q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],g=e[3],M=e[7],m=e[11],p=e[15],x=l*d-c*f,_=o*d-c*u,v=o*f-l*u,E=a*d-c*h,A=a*f-l*h,b=a*u-o*h;return t*(M*x-m*_+p*v)-n*(g*x-m*E+p*A)+s*(g*_-M*E+p*b)-r*(g*v-M*A+m*b)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],g=e[12],M=e[13],m=e[14],p=e[15],x=t*o-n*a,_=t*l-s*a,v=t*c-r*a,E=n*l-s*o,A=n*c-r*o,b=s*c-r*l,y=h*M-u*g,I=h*m-f*g,w=h*p-d*g,C=u*m-f*M,N=u*p-d*M,O=f*p-d*m,R=x*O-_*N+v*C+E*w-A*I+b*y;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/R;return e[0]=(o*O-l*N+c*C)*U,e[1]=(s*N-n*O-r*C)*U,e[2]=(M*b-m*A+p*E)*U,e[3]=(f*A-u*b-d*E)*U,e[4]=(l*w-a*O-c*I)*U,e[5]=(t*O-s*w+r*I)*U,e[6]=(m*v-g*b-p*_)*U,e[7]=(h*b-f*v+d*_)*U,e[8]=(a*N-o*w+c*y)*U,e[9]=(n*w-t*N-r*y)*U,e[10]=(g*A-M*v+p*x)*U,e[11]=(u*v-h*A-d*x)*U,e[12]=(o*I-a*C-l*y)*U,e[13]=(t*C-n*I+s*y)*U,e[14]=(M*_-g*E-m*x)*U,e[15]=(h*E-u*_+f*x)*U,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,g=r*u,M=a*h,m=a*u,p=o*u,x=l*c,_=l*h,v=l*u,E=n.x,A=n.y,b=n.z;return s[0]=(1-(M+p))*E,s[1]=(d+v)*E,s[2]=(g-_)*E,s[3]=0,s[4]=(d-v)*A,s[5]=(1-(f+p))*A,s[6]=(m+x)*A,s[7]=0,s[8]=(g+_)*b,s[9]=(m-x)*b,s[10]=(1-(f+M))*b,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=es.set(s[0],s[1],s[2]).length(),o=es.set(s[4],s[5],s[6]).length(),l=es.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Pn.copy(this);let c=1/a,h=1/o,u=1/l;return Pn.elements[0]*=c,Pn.elements[1]*=c,Pn.elements[2]*=c,Pn.elements[4]*=h,Pn.elements[5]*=h,Pn.elements[6]*=h,Pn.elements[8]*=u,Pn.elements[9]*=u,Pn.elements[10]*=u,t.setFromRotationMatrix(Pn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=An,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),g,M;if(l)g=r/(a-r),M=a*r/(a-r);else if(o===An)g=-(a+r)/(a-r),M=-2*a*r/(a-r);else if(o===ir)g=-a/(a-r),M=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=An,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),g,M;if(l)g=1/(a-r),M=a/(a-r);else if(o===An)g=-2/(a-r),M=-(a+r)/(a-r);else if(o===ir)g=-1/(a-r),M=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};$a.prototype.isMatrix4=!0;var Ve=$a,es=new k,Pn=new Ve,sf=new k(0,0,0),rf=new k(1,1,1),gi=new k,Zr=new k,mn=new k,Ah=new Ve,Eh=new Qt,qn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Xe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Xe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Xe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Xe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Xe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Xe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Ue("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ah.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ah,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Eh.setFromEuler(this),this.setFromQuaternion(Eh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};qn.DEFAULT_ORDER="XYZ";var vs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},af=0,Rh=new k,ts=new Qt,ei=new Ve,$r=new k,qs=new k,of=new k,lf=new Qt,Ch=new k(1,0,0),Ph=new k(0,1,0),Ih=new k(0,0,1),Lh={type:"added"},cf={type:"removed"},ns={type:"childadded",child:null},wl={type:"childremoved",child:null},vn=class i extends Dn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:af++}),this.uuid=Ps(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new k,t=new qn,n=new Qt,s=new k(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ve},normalMatrix:{value:new ke}}),this.matrix=new Ve,this.matrixWorld=new Ve,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new vs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ts.setFromAxisAngle(e,t),this.quaternion.multiply(ts),this}rotateOnWorldAxis(e,t){return ts.setFromAxisAngle(e,t),this.quaternion.premultiply(ts),this}rotateX(e){return this.rotateOnAxis(Ch,e)}rotateY(e){return this.rotateOnAxis(Ph,e)}rotateZ(e){return this.rotateOnAxis(Ih,e)}translateOnAxis(e,t){return Rh.copy(e).applyQuaternion(this.quaternion),this.position.add(Rh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ch,e)}translateY(e){return this.translateOnAxis(Ph,e)}translateZ(e){return this.translateOnAxis(Ih,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ei.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?$r.copy(e):$r.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),qs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ei.lookAt(qs,$r,this.up):ei.lookAt($r,qs,this.up),this.quaternion.setFromRotationMatrix(ei),s&&(ei.extractRotation(s.matrixWorld),ts.setFromRotationMatrix(ei),this.quaternion.premultiply(ts.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Oe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Lh),ns.child=e,this.dispatchEvent(ns),ns.child=null):Oe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(cf),wl.child=e,this.dispatchEvent(wl),wl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ei.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ei.multiply(e.parent.matrixWorld)),e.applyMatrix4(ei),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Lh),ns.child=e,this.dispatchEvent(ns),ns.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qs,e,of),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qs,lf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),f=a(e.skeletons),d=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};vn.DEFAULT_UP=new k(0,1,0);vn.DEFAULT_MATRIX_AUTO_UPDATE=!0;vn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Gi=class extends vn{constructor(){super(),this.isGroup=!0,this.type="Group"}},hf={type:"move"},_s=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Gi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Gi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Gi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let M of e.hand.values()){let m=t.getJointPose(M,n),p=this._getHandJoint(c,M);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(hf)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Gi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},N1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},bi={h:0,s:0,l:0},Qr={h:0,s:0,l:0};function Tl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ze=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=bn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ye.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Ye.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ye.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Ye.workingColorSpace){if(e=xc(e,1),t=Xe(t,0,1),n=Xe(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Tl(a,r,e+1/3),this.g=Tl(a,r,e),this.b=Tl(a,r,e-1/3)}return Ye.colorSpaceToWorking(this,s),this}setStyle(e,t=bn){function n(r){r!==void 0&&parseFloat(r)<1&&Ue("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ue("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ue("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=bn){let n=N1[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ue("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ri(e.r),this.g=ri(e.g),this.b=ri(e.b),this}copyLinearToSRGB(e){return this.r=fs(e.r),this.g=fs(e.g),this.b=fs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=bn){return Ye.workingToColorSpace(Yt.copy(this),e),Math.round(Xe(Yt.r*255,0,255))*65536+Math.round(Xe(Yt.g*255,0,255))*256+Math.round(Xe(Yt.b*255,0,255))}getHexString(e=bn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ye.workingColorSpace){Ye.workingToColorSpace(Yt.copy(this),t);let n=Yt.r,s=Yt.g,r=Yt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Ye.workingColorSpace){return Ye.workingToColorSpace(Yt.copy(this),t),e.r=Yt.r,e.g=Yt.g,e.b=Yt.b,e}getStyle(e=bn){Ye.workingToColorSpace(Yt.copy(this),e);let t=Yt.r,n=Yt.g,s=Yt.b;return e!==bn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(bi),this.setHSL(bi.h+e,bi.s+t,bi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(bi),e.getHSL(Qr);let n=Qs(bi.h,Qr.h,t),s=Qs(bi.s,Qr.s,t),r=Qs(bi.l,Qr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Yt=new Ze;Ze.NAMES=N1;var ln=class extends vn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qn,this.environmentIntensity=1,this.environmentRotation=new qn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},In=new k,ti=new k,Al=new k,ni=new k,is=new k,ss=new k,Dh=new k,El=new k,Rl=new k,Cl=new k,Pl=new vt,Il=new vt,Ll=new vt,yi=class i{constructor(e=new k,t=new k,n=new k){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),In.subVectors(e,t),s.cross(In);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){In.subVectors(s,t),ti.subVectors(n,t),Al.subVectors(e,t);let a=In.dot(In),o=In.dot(ti),l=In.dot(Al),c=ti.dot(ti),h=ti.dot(Al),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-o*h)*f,g=(a*h-o*l)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ni)===null?!1:ni.x>=0&&ni.y>=0&&ni.x+ni.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,ni)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ni.x),l.addScaledVector(a,ni.y),l.addScaledVector(o,ni.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Pl.setScalar(0),Il.setScalar(0),Ll.setScalar(0),Pl.fromBufferAttribute(e,t),Il.fromBufferAttribute(e,n),Ll.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Pl,r.x),a.addScaledVector(Il,r.y),a.addScaledVector(Ll,r.z),a}static isFrontFacing(e,t,n,s){return In.subVectors(n,t),ti.subVectors(e,t),In.cross(ti).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return In.subVectors(this.c,this.b),ti.subVectors(this.a,this.b),In.cross(ti).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;is.subVectors(s,n),ss.subVectors(r,n),El.subVectors(e,n);let l=is.dot(El),c=ss.dot(El);if(l<=0&&c<=0)return t.copy(n);Rl.subVectors(e,s);let h=is.dot(Rl),u=ss.dot(Rl);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(is,a);Cl.subVectors(e,r);let d=is.dot(Cl),g=ss.dot(Cl);if(g>=0&&d<=g)return t.copy(r);let M=d*c-l*g;if(M<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(ss,o);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return Dh.subVectors(r,s),o=(u-h)/(u-h+(d-g)),t.copy(s).addScaledVector(Dh,o);let p=1/(m+M+f);return a=M*p,o=f*p,t.copy(n).addScaledVector(is,a).addScaledVector(ss,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},cn=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ln.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ln.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ln.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ln):Ln.fromBufferAttribute(r,a),Ln.applyMatrix4(e.matrixWorld),this.expandByPoint(Ln);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ea.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ea.copy(n.boundingBox)),ea.applyMatrix4(e.matrixWorld),this.union(ea)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ln),Ln.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Xs),ta.subVectors(this.max,Xs),rs.subVectors(e.a,Xs),as.subVectors(e.b,Xs),os.subVectors(e.c,Xs),xi.subVectors(as,rs),vi.subVectors(os,as),Oi.subVectors(rs,os);let t=[0,-xi.z,xi.y,0,-vi.z,vi.y,0,-Oi.z,Oi.y,xi.z,0,-xi.x,vi.z,0,-vi.x,Oi.z,0,-Oi.x,-xi.y,xi.x,0,-vi.y,vi.x,0,-Oi.y,Oi.x,0];return!Dl(t,rs,as,os,ta)||(t=[1,0,0,0,1,0,0,0,1],!Dl(t,rs,as,os,ta))?!1:(na.crossVectors(xi,vi),t=[na.x,na.y,na.z],Dl(t,rs,as,os,ta))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ln).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ln).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ii),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ii=[new k,new k,new k,new k,new k,new k,new k,new k],Ln=new k,ea=new cn,rs=new k,as=new k,os=new k,xi=new k,vi=new k,Oi=new k,Xs=new k,ta=new k,na=new k,ki=new k;function Dl(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ki.fromArray(i,r);let o=s.x*Math.abs(ki.x)+s.y*Math.abs(ki.y)+s.z*Math.abs(ki.z),l=e.dot(ki),c=t.dot(ki),h=n.dot(ki);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Tt=new k,ia=new Le,uf=0,Mt=class extends Dn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:uf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=E1,this.updateRanges=[],this.gpuType=un,this.version=0,this._normalizationScale=e!==void 0?_c(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ia.fromBufferAttribute(this,t),ia.applyMatrix3(e),this.setXY(t,ia.x,ia.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.applyMatrix3(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.applyMatrix4(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.applyNormalMatrix(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.transformDirection(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):L1(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):D1(e,this.array)}};var ys=class extends Mt{constructor(e,t,n){super(new Uint8Array(e),t,n)}};var ar=class extends Mt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var or=class extends Mt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var xt=class extends Mt{constructor(e,t,n){super(new Float32Array(e),t,n)}},df=new cn,js=new k,Nl=new k,Nn=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):df.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;js.subVectors(e,this.center);let t=js.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(js,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Nl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(js.copy(e.center).add(Nl)),this.expandByPoint(js.copy(e.center).sub(Nl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ff=0,Tn=new Ve,Fl=new vn,ls=new k,gn=new cn,Ks=new cn,Ft=new k,Vt=class i extends Dn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ff++}),this.uuid=Ps(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Od(e)?or:ar)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ke().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Tn.makeRotationFromQuaternion(e),this.applyMatrix4(Tn),this}rotateX(e){return Tn.makeRotationX(e),this.applyMatrix4(Tn),this}rotateY(e){return Tn.makeRotationY(e),this.applyMatrix4(Tn),this}rotateZ(e){return Tn.makeRotationZ(e),this.applyMatrix4(Tn),this}translate(e,t,n){return Tn.makeTranslation(e,t,n),this.applyMatrix4(Tn),this}scale(e,t,n){return Tn.makeScale(e,t,n),this.applyMatrix4(Tn),this}lookAt(e){return Fl.lookAt(e),Fl.updateMatrix(),this.applyMatrix4(Fl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ls).negate(),this.translate(ls.x,ls.y,ls.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new xt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ue("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new cn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Oe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];gn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ft.addVectors(this.boundingBox.min,gn.min),this.boundingBox.expandByPoint(Ft),Ft.addVectors(this.boundingBox.max,gn.max),this.boundingBox.expandByPoint(Ft)):(this.boundingBox.expandByPoint(gn.min),this.boundingBox.expandByPoint(gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Oe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Nn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Oe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let n=this.boundingSphere.center;if(gn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ks.setFromBufferAttribute(o),this.morphTargetsRelative?(Ft.addVectors(gn.min,Ks.min),gn.expandByPoint(Ft),Ft.addVectors(gn.max,Ks.max),gn.expandByPoint(Ft)):(gn.expandByPoint(Ks.min),gn.expandByPoint(Ks.max))}gn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Ft.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Ft));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ft.fromBufferAttribute(o,c),l&&(ls.fromBufferAttribute(e,c),Ft.add(ls)),s=Math.max(s,n.distanceToSquared(Ft))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Oe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Oe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Mt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)o[I]=new k,l[I]=new k;let h=new k,u=new k,f=new k,d=new Le,g=new Le,M=new Le,m=new k,p=new k;function x(I,w,C){c[I]=c[w]=c[C]=1,h.fromBufferAttribute(n,I),u.fromBufferAttribute(n,w),f.fromBufferAttribute(n,C),d.fromBufferAttribute(r,I),g.fromBufferAttribute(r,w),M.fromBufferAttribute(r,C),u.sub(h),f.sub(h),g.sub(d),M.sub(d);let N=1/(g.x*M.y-M.x*g.y);isFinite(N)&&(m.copy(u).multiplyScalar(M.y).addScaledVector(f,-g.y).multiplyScalar(N),p.copy(f).multiplyScalar(g.x).addScaledVector(u,-M.x).multiplyScalar(N),o[I].add(m),o[w].add(m),o[C].add(m),l[I].add(p),l[w].add(p),l[C].add(p))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let I=0,w=_.length;I<w;++I){let C=_[I],N=C.start,O=C.count;for(let R=N,U=N+O;R<U;R+=3)x(e.getX(R+0),e.getX(R+1),e.getX(R+2))}let v=new k,E=new k,A=new k,b=new k;function y(I){A.fromBufferAttribute(s,I),b.copy(A);let w=o[I];v.copy(w),v.sub(A.multiplyScalar(A.dot(w))).normalize(),E.crossVectors(b,w);let N=E.dot(l[I])<0?-1:1;a.setXYZW(I,v.x,v.y,v.z,N)}for(let I=0,w=n.count;I<w;++I)c[I]&&y(I);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Mt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new k,r=new k,a=new k,o=new k,l=new k,c=new k,h=new k,u=new k;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),M=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,M),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,M),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ft.fromBufferAttribute(e,t),Ft.normalize(),e.setXYZ(t,Ft.x,Ft.y,Ft.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),d=0,g=0;for(let M=0,m=l.length;M<m;M++){o.isInterleavedBufferAttribute?d=l[M]*o.data.stride+o.offset:d=l[M]*h;for(let p=0;p<h;p++)f[g++]=c[d++]}return new Mt(f,h,u)}if(this.index===null)return Ue("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Ul=new k,pf=new k,mf=new ke,xn=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Ul.subVectors(n,t).cross(pf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Ul),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||mf.getNormalMatrix(e),s=this.coplanarPoint(Ul).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},gf=0,Mi=class extends Dn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:gf++}),this.uuid=Ps(),this.name="",this.type="Material",this.blending=As,this.side=Ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Jl,this.blendDst=Zl,this.blendEquation=qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ze(0,0,0),this.blendAlpha=0,this.depthFunc=ms,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=y1,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ya,this.stencilZFail=ya,this.stencilZPass=ya,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ue(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ue(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ze().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new xn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Le().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Le().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var si=new k,Ol=new k,sa=new k,ra=new k,Si=class{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,si)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=si.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(si.copy(this.origin).addScaledVector(this.direction,t),si.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ol.copy(e).add(t).multiplyScalar(.5),sa.copy(t).sub(e).normalize(),ra.copy(this.origin).sub(Ol);let r=e.distanceTo(t)*.5,a=-this.direction.dot(sa),o=ra.dot(this.direction),l=-ra.dot(sa),c=ra.lengthSq(),h=Math.abs(1-a*a),u,f,d,g;if(h>0)if(u=a*l-o,f=a*o-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let M=1/h;u*=M,f*=M,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ol).addScaledVector(sa,f),d}intersectSphere(e,t){if(e.radius<0)return null;si.subVectors(e.center,this.origin);let n=si.dot(this.direction),s=si.dot(si)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,si)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,f=e.y-a.y,d=e.z-a.z,g=t.x-a.x,M=t.y-a.y,m=t.z-a.z,p=n.x-a.x,x=n.y-a.y,_=n.z-a.z,v=Math.abs(l),E=Math.abs(c),A=Math.abs(h),b,y,I,w,C,N,O,R,U,W,z,H;if(v>=E&&v>=A?(I=l,N=u,U=g,H=p,l>=0?(b=c,y=h,w=f,C=d,O=M,R=m,W=x,z=_):(b=h,y=c,w=d,C=f,O=m,R=M,W=_,z=x)):E>=A?(I=c,N=f,U=M,H=x,c>=0?(b=h,y=l,w=d,C=u,O=m,R=g,W=_,z=p):(b=l,y=h,w=u,C=d,O=g,R=m,W=p,z=_)):(I=h,N=d,U=m,H=_,h>=0?(b=l,y=c,w=u,C=f,O=g,R=M,W=p,z=x):(b=c,y=l,w=f,C=u,O=M,R=g,W=x,z=p)),I===0)return null;let B=b/I,Y=y/I,Q=1/I,le=w-B*N,we=C-Y*N,Z=O-B*U,D=R-Y*U,G=W-B*H,se=z-Y*H,q=G*D-se*Z,ce=le*se-we*G,re=Z*we-D*le;if(s){if(q<0||ce<0||re<0)return null}else if((q<0||ce<0||re<0)&&(q>0||ce>0||re>0))return null;let ue=q+ce+re;if(ue===0)return null;let Se=Q*(q*N+ce*U+re*H);return(ue>0?Se<0:Se>0)?null:this.at(Se/ue,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ms=class extends Mi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.combine=$l,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Nh=new Ve,Bi=new Si,aa=new Nn,Fh=new k,oa=new k,la=new k,ca=new k,kl=new k,ha=new k,Uh=new k,ua=new k,yt=class extends vn{constructor(e=new Vt,t=new Ms){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){ha.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(kl.fromBufferAttribute(u,e),a?ha.addScaledVector(kl,h):ha.addScaledVector(kl.sub(t),h))}t.add(ha)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),aa.copy(n.boundingSphere),aa.applyMatrix4(r),Bi.copy(e.ray).recast(e.near),!(aa.containsPoint(Bi.origin)===!1&&(Bi.intersectSphere(aa,Fh)===null||Bi.origin.distanceToSquared(Fh)>(e.far-e.near)**2))&&(Nh.copy(r).invert(),Bi.copy(e.ray).applyMatrix4(Nh),!(n.boundingBox!==null&&Bi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Bi)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,M=f.length;g<M;g++){let m=f[g],p=a[m.materialIndex],x=Math.max(m.start,d.start),_=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let v=x,E=_;v<E;v+=3){let A=o.getX(v),b=o.getX(v+1),y=o.getX(v+2);s=da(this,p,e,n,c,h,u,A,b,y),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),M=Math.min(o.count,d.start+d.count);for(let m=g,p=M;m<p;m+=3){let x=o.getX(m),_=o.getX(m+1),v=o.getX(m+2);s=da(this,a,e,n,c,h,u,x,_,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,M=f.length;g<M;g++){let m=f[g],p=a[m.materialIndex],x=Math.max(m.start,d.start),_=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let v=x,E=_;v<E;v+=3){let A=v,b=v+1,y=v+2;s=da(this,p,e,n,c,h,u,A,b,y),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),M=Math.min(l.count,d.start+d.count);for(let m=g,p=M;m<p;m+=3){let x=m,_=m+1,v=m+2;s=da(this,a,e,n,c,h,u,x,_,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function bf(i,e,t,n,s,r,a,o){let l;if(e.side===tn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Ii,o),l===null)return null;ua.copy(o),ua.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(ua);return c<t.near||c>t.far?null:{distance:c,point:ua.clone(),object:i}}function da(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,oa),i.getVertexPosition(l,la),i.getVertexPosition(c,ca);let h=bf(i,e,t,n,oa,la,ca,Uh);if(h){let u=new k;yi.getBarycoord(Uh,oa,la,ca,u),s&&(h.uv=yi.getInterpolatedAttribute(s,o,l,c,u,new Le)),r&&(h.uv1=yi.getInterpolatedAttribute(r,o,l,c,u,new Le)),a&&(h.normal=yi.getInterpolatedAttribute(a,o,l,c,u,new k),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new k,materialIndex:0};yi.getNormal(oa,la,ca,f.normal),h.face=f,h.barycoord=u}return h}var Xn=class extends en{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Ut,h=Ut,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Vi=class extends Mt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},cs=new Ve,Oh=new Ve,fa=[],kh=new cn,xf=new Ve,Ys=new yt,Js=new Nn,wi=class extends yt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Vi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,xf)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new cn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,cs),kh.copy(e.boundingBox).applyMatrix4(cs),this.boundingBox.union(kh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Nn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,cs),Js.copy(e.boundingSphere).applyMatrix4(cs),this.boundingSphere.union(Js)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Ys.geometry=this.geometry,Ys.material=this.material,Ys.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Js.copy(this.boundingSphere),Js.applyMatrix4(n),e.ray.intersectsSphere(Js)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,cs),Oh.multiplyMatrices(n,cs),Ys.matrixWorld=Oh,Ys.raycast(e,fa);for(let a=0,o=fa.length;a<o;a++){let l=fa[a];l.instanceId=r,l.object=this,t.push(l)}fa.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Vi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Xn(new Float32Array(s*this.count),s,this.count,ro,un));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},zi=new Nn,vf=new Le(.5,.5),pa=new k,Fn=class{constructor(e=new xn,t=new xn,n=new xn,s=new xn,r=new xn,a=new xn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=An,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],M=r[9],m=r[10],p=r[11],x=r[12],_=r[13],v=r[14],E=r[15];if(s[0].setComponents(c-a,d-h,p-g,E-x).normalize(),s[1].setComponents(c+a,d+h,p+g,E+x).normalize(),s[2].setComponents(c+o,d+u,p+M,E+_).normalize(),s[3].setComponents(c-o,d-u,p-M,E-_).normalize(),n)s[4].setComponents(l,f,m,v).normalize(),s[5].setComponents(c-l,d-f,p-m,E-v).normalize();else if(s[4].setComponents(c-l,d-f,p-m,E-v).normalize(),t===An)s[5].setComponents(c+l,d+f,p+m,E+v).normalize();else if(t===ir)s[5].setComponents(l,f,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),zi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),zi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(zi)}intersectsSprite(e){zi.center.set(0,0,0);let t=vf.distanceTo(e.center);return zi.radius=.7071067811865476+t,zi.applyMatrix4(e.matrixWorld),this.intersectsSphere(zi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(pa.x=s.normal.x>0?e.max.x:e.min.x,pa.y=s.normal.y>0?e.max.y:e.min.y,pa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(pa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Bh=new Ve,Na=class i{constructor(){this.coordinateSystem=An,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Bh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Fn),n[s].setFromProjectionMatrix(Bh,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Fn),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Fa=class extends Mi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ze(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},zh=new Ve,Hl=new Si,ma=new Nn,ga=new k,lr=class extends vn{constructor(e=new Vt,t=new Fa){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ma.copy(n.boundingSphere),ma.applyMatrix4(s),ma.radius+=r,e.ray.intersectsSphere(ma)===!1)return;zh.copy(s).invert(),Hl.copy(e.ray).applyMatrix4(zh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let g=f,M=d;g<M;g++){let m=c.getX(g);ga.fromBufferAttribute(u,m),Gh(ga,m,l,s,e,t,this)}}else{let f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let g=f,M=d;g<M;g++)ga.fromBufferAttribute(u,g),Gh(ga,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Gh(i,e,t,n,s,r,a){let o=Hl.distanceSqToPoint(i);if(o<t){let l=new k;Hl.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var cr=class extends en{constructor(e=[],t=Xi,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},hr=class extends en{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var En=class extends en{constructor(e,t,n=hn,s,r,a,o=Ut,l=Ut,c,h=ai,u=1){if(h!==ai&&h!==li)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new xs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ur=class extends En{constructor(e,t=hn,n=Xi,s,r,a=Ut,o=Ut,l,c=ai){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},dr=class extends en{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ss=class i extends Vt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new xt(c,3)),this.setAttribute("normal",new xt(h,3)),this.setAttribute("uv",new xt(u,2));function g(M,m,p,x,_,v,E,A,b,y,I){let w=v/b,C=E/y,N=v/2,O=E/2,R=A/2,U=b+1,W=y+1,z=0,H=0,B=new k;for(let Y=0;Y<W;Y++){let Q=Y*C-O;for(let le=0;le<U;le++){let we=le*w-N;B[M]=we*x,B[m]=Q*_,B[p]=R,c.push(B.x,B.y,B.z),B[M]=0,B[m]=0,B[p]=A>0?1:-1,h.push(B.x,B.y,B.z),u.push(le/b),u.push(1-Y/y),z+=1}}for(let Y=0;Y<y;Y++)for(let Q=0;Q<b;Q++){let le=f+Q+U*Y,we=f+Q+U*(Y+1),Z=f+(Q+1)+U*(Y+1),D=f+(Q+1)+U*Y;l.push(le,we,D),l.push(we,Z,D),H+=6}o.addGroup(d,H,I),d+=H,f+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ua=class i extends Vt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,M=[],m=n/2,p=0;x(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new xt(u,3)),this.setAttribute("normal",new xt(f,3)),this.setAttribute("uv",new xt(d,2));function x(){let v=new k,E=new k,A=0,b=(t-e)/n;for(let y=0;y<=r;y++){let I=[],w=y/r,C=w*(t-e)+e;for(let N=0;N<=s;N++){let O=N/s,R=O*l+o,U=Math.sin(R),W=Math.cos(R);E.x=C*U,E.y=-w*n+m,E.z=C*W,u.push(E.x,E.y,E.z),v.set(U,b,W).normalize(),f.push(v.x,v.y,v.z),d.push(O,1-w),I.push(g++)}M.push(I)}for(let y=0;y<s;y++)for(let I=0;I<r;I++){let w=M[I][y],C=M[I+1][y],N=M[I+1][y+1],O=M[I][y+1];(e>0||I!==0)&&(h.push(w,C,O),A+=3),(t>0||I!==r-1)&&(h.push(C,N,O),A+=3)}c.addGroup(p,A,0),p+=A}function _(v){let E=g,A=new Le,b=new k,y=0,I=v===!0?e:t,w=v===!0?1:-1;for(let N=1;N<=s;N++)u.push(0,m*w,0),f.push(0,w,0),d.push(.5,.5),g++;let C=g;for(let N=0;N<=s;N++){let R=N/s*l+o,U=Math.cos(R),W=Math.sin(R);b.x=I*W,b.y=m*w,b.z=I*U,u.push(b.x,b.y,b.z),f.push(0,w,0),A.x=U*.5+.5,A.y=W*.5*w+.5,d.push(A.x,A.y),g++}for(let N=0;N<s;N++){let O=E+N,R=C+N;v===!0?h.push(R,R+1,O):h.push(R+1,R,O),y+=3}c.addGroup(p,y,v===!0?1:2),p+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},fr=class i extends Ua{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Oa=class i extends Vt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new xt(r,3)),this.setAttribute("normal",new xt(r.slice(),3)),this.setAttribute("uv",new xt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){let _=new k,v=new k,E=new k;for(let A=0;A<t.length;A+=3)d(t[A+0],_),d(t[A+1],v),d(t[A+2],E),l(_,v,E,x)}function l(x,_,v,E){let A=E+1,b=[];for(let y=0;y<=A;y++){b[y]=[];let I=x.clone().lerp(v,y/A),w=_.clone().lerp(v,y/A),C=A-y;for(let N=0;N<=C;N++)N===0&&y===A?b[y][N]=I:b[y][N]=I.clone().lerp(w,N/C)}for(let y=0;y<A;y++)for(let I=0;I<2*(A-y)-1;I++){let w=Math.floor(I/2);I%2===0?(f(b[y][w+1]),f(b[y+1][w]),f(b[y][w])):(f(b[y][w+1]),f(b[y+1][w+1]),f(b[y+1][w]))}}function c(x){let _=new k;for(let v=0;v<r.length;v+=3)_.x=r[v+0],_.y=r[v+1],_.z=r[v+2],_.normalize().multiplyScalar(x),r[v+0]=_.x,r[v+1]=_.y,r[v+2]=_.z}function h(){let x=new k;for(let _=0;_<r.length;_+=3){x.x=r[_+0],x.y=r[_+1],x.z=r[_+2];let v=m(x)/2/Math.PI+.5,E=p(x)/Math.PI+.5;a.push(v,1-E)}g(),u()}function u(){for(let x=0;x<a.length;x+=6){let _=a[x+0],v=a[x+2],E=a[x+4],A=Math.max(_,v,E),b=Math.min(_,v,E);A>.9&&b<.1&&(_<.2&&(a[x+0]+=1),v<.2&&(a[x+2]+=1),E<.2&&(a[x+4]+=1))}}function f(x){r.push(x.x,x.y,x.z)}function d(x,_){let v=x*3;_.x=e[v+0],_.y=e[v+1],_.z=e[v+2]}function g(){let x=new k,_=new k,v=new k,E=new k,A=new Le,b=new Le,y=new Le;for(let I=0,w=0;I<r.length;I+=9,w+=6){x.set(r[I+0],r[I+1],r[I+2]),_.set(r[I+3],r[I+4],r[I+5]),v.set(r[I+6],r[I+7],r[I+8]),A.set(a[w+0],a[w+1]),b.set(a[w+2],a[w+3]),y.set(a[w+4],a[w+5]),E.copy(x).add(_).add(v).divideScalar(3);let C=m(E);M(A,w+0,x,C),M(b,w+2,_,C),M(y,w+4,v,C)}}function M(x,_,v,E){E<0&&x.x===1&&(a[_]=x.x-1),v.x===0&&v.z===0&&(a[_]=E/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var pr=class i extends Oa{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var jn=class i extends Vt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,f=t/l,d=[],g=[],M=[],m=[];for(let p=0;p<h;p++){let x=p*f-a;for(let _=0;_<c;_++){let v=_*u-r;g.push(v,-x,0),M.push(0,0,1),m.push(_/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let x=0;x<o;x++){let _=x+c*p,v=x+c*(p+1),E=x+1+c*(p+1),A=x+1+c*p;d.push(_,v,A),d.push(v,E,A)}this.setIndex(d),this.setAttribute("position",new xt(g,3)),this.setAttribute("normal",new xt(M,3)),this.setAttribute("uv",new xt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};function Ki(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Vh(s))s.isRenderTargetTexture?(Ue("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Vh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Jt(i){let e={};for(let t=0;t<i.length;t++){let n=Ki(i[t]);for(let s in n)e[s]=n[s]}return e}function Vh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function _f(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function yc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ye.workingColorSpace}var F1={clone:Ki,merge:Jt},yf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Mf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ot=class extends Mi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=yf,this.fragmentShader=Mf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ki(e.uniforms),this.uniformsGroups=_f(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ze().setHex(s.value);break;case"v2":this.uniforms[n].value=new Le().fromArray(s.value);break;case"v3":this.uniforms[n].value=new k().fromArray(s.value);break;case"v4":this.uniforms[n].value=new vt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ke().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ve().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ka=class extends Ot{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ba=class extends Mi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=v1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},za=class extends Mi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function hs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ba(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ti=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ga=class extends Ti{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:zl,endingEnd:zl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Gl:r=e,o=2*t-n;break;case Vl:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Gl:a=e,l=2*n-t;break;case Vl:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(s-t),M=g*g,m=M*g,p=-f*m+2*f*M-f*g,x=(1+f)*m+(-1.5-2*f)*M+(-.5+f)*g+1,_=(-1-d)*m+(1.5+d)*M+.5*g,v=d*m-d*M;for(let E=0;E!==o;++E)r[E]=p*a[h+E]+x*a[c+E]+_*a[l+E]+v*a[u+E];return r}},Va=class extends Ti{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},Ha=class extends Ti{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Wa=class extends Ti{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(n-t)/(s-t),M=1-g;for(let m=0;m!==o;++m)r[m]=a[c+m]*M+a[l+m]*g;return r}let f=o*2,d=e-1;for(let g=0;g!==o;++g){let M=a[c+g],m=a[l+g],p=d*f+g*2,x=u[p],_=u[p+1],v=e*f+g*2,E=h[v],A=h[v+1],b=wf(n,t,x,E,s);r[g]=U1(b,M,_,A,m)}return r}};function U1(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Sf(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function wf(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=U1(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Sf(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var _n=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=hs(t,this.TimeBufferType),this.values=hs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:hs(e.times,Array),values:hs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),ba(e.settings)&&(n.settings={inTangents:hs(e.settings.inTangents,Array),outTangents:hs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ha(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Va(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ga(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Wa(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case er:t=this.InterpolantFactoryMethodDiscrete;break;case Pa:t=this.InterpolantFactoryMethodLinear;break;case _a:t=this.InterpolantFactoryMethodSmooth;break;case Bl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ue("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return er;case this.InterpolantFactoryMethodLinear:return Pa;case this.InterpolantFactoryMethodSmooth:return _a;case this.InterpolantFactoryMethodBezier:return Bl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;ba(this.settings)&&(Hh(this.settings.inTangents,e),Hh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;ba(this.settings)&&(Wh(this.settings.inTangents,e),Wh(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Oe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Oe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Oe("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Oe("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&kd(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Oe("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===_a,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let M=t[u+g];if(M!==t[f+g]||M!==t[d+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,ba(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Hh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Wh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}_n.prototype.ValueTypeName="";_n.prototype.TimeBufferType=Float32Array;_n.prototype.ValueBufferType=Float32Array;_n.prototype.DefaultInterpolation=Pa;var Ai=class extends _n{constructor(e,t,n){super(e,t,n)}};Ai.prototype.ValueTypeName="bool";Ai.prototype.ValueBufferType=Array;Ai.prototype.DefaultInterpolation=er;Ai.prototype.InterpolantFactoryMethodLinear=void 0;Ai.prototype.InterpolantFactoryMethodSmooth=void 0;var qa=class extends _n{constructor(e,t,n,s){super(e,t,n,s)}};qa.prototype.ValueTypeName="color";var Xa=class extends _n{constructor(e,t,n,s){super(e,t,n,s)}};Xa.prototype.ValueTypeName="number";var ja=class extends Ti{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Qt.slerpFlat(r,0,a,c-o,a,c,l);return r}},mr=class extends _n{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new ja(this.times,this.values,this.getValueSize(),e)}};mr.prototype.ValueTypeName="quaternion";mr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ei=class extends _n{constructor(e,t,n){super(e,t,n)}};Ei.prototype.ValueTypeName="string";Ei.prototype.ValueBufferType=Array;Ei.prototype.DefaultInterpolation=er;Ei.prototype.InterpolantFactoryMethodLinear=void 0;Ei.prototype.InterpolantFactoryMethodSmooth=void 0;var Ka=class extends _n{constructor(e,t,n,s){super(e,t,n,s)}};Ka.prototype.ValueTypeName="vector";var Ya=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},O1=new Ya,Ja=class{constructor(e){this.manager=e!==void 0?e:O1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ja.DEFAULT_MATERIAL_NAME="__DEFAULT";var xa=new k,va=new Qt,Hn=new k,gr=class extends vn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ve,this.projectionMatrix=new Ve,this.projectionMatrixInverse=new Ve,this.coordinateSystem=An,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(xa,va,Hn),Hn.x===1&&Hn.y===1&&Hn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xa,va,Hn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(xa,va,Hn),Hn.x===1&&Hn.y===1&&Hn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xa,va,Hn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},_i=new k,qh=new Le,Xh=new Le,zt=class extends gr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=bs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan($s*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return bs*2*Math.atan(Math.tan($s*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){_i.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(_i.x,_i.y).multiplyScalar(-e/_i.z),_i.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(_i.x,_i.y).multiplyScalar(-e/_i.z)}getViewSize(e,t){return this.getViewBounds(e,qh,Xh),t.subVectors(Xh,qh)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan($s*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var oi=class extends gr{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Hi=class extends Vt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var us=-90,ds=1,ws=class extends vn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new zt(us,ds,e,t);s.layers=this.layers,this.add(s);let r=new zt(us,ds,e,t);r.layers=this.layers,this.add(r);let a=new zt(us,ds,e,t);a.layers=this.layers,this.add(a);let o=new zt(us,ds,e,t);o.layers=this.layers,this.add(o);let l=new zt(us,ds,e,t);l.layers=this.layers,this.add(l);let c=new zt(us,ds,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===An)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ir)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=M,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Za=class extends zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Mc="\\[\\]\\.:\\/",Tf=new RegExp("["+Mc+"]","g"),Sc="[^"+Mc+"]",Af="[^"+Mc.replace("\\.","")+"]",Ef=/((?:WC+[\/:])*)/.source.replace("WC",Sc),Rf=/(WCOD+)?/.source.replace("WCOD",Af),Cf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Sc),Pf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Sc),If=new RegExp("^"+Ef+Rf+Cf+Pf+"$"),Lf=["material","materials","bones","map"],Wl=class{constructor(e,t,n){let s=n||ut.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ut=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Tf,"")}static parseTrackName(e){let t=If.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Lf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ue("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Oe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Oe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Oe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Oe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Oe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Oe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ut.Composite=Wl;ut.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ut.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ut.prototype.GetterByBindingType=[ut.prototype._getValue_direct,ut.prototype._getValue_array,ut.prototype._getValue_arrayElement,ut.prototype._getValue_toArray];ut.prototype.SetterByBindingTypeAndVersioning=[[ut.prototype._setValue_direct,ut.prototype._setValue_direct_setNeedsUpdate,ut.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_array,ut.prototype._setValue_array_setNeedsUpdate,ut.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_arrayElement,ut.prototype._setValue_arrayElement_setNeedsUpdate,ut.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_fromArray,ut.prototype._setValue_fromArray_setNeedsUpdate,ut.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var G5=new Float32Array(1);var jh=new Ve,br=class{constructor(e,t,n=0,s=1/0){this.ray=new Si(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new vs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Oe("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return jh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(jh),this}intersectObject(e,t=!0,n=[]){return ql(e,this,n,t),n.sort(Kh),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)ql(e[s],this,n,t);return n.sort(Kh),n}};function Kh(i,e){return i.distance-e.distance}function ql(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)ql(r[a],e,t,!0)}}var Ri=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Xe(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Xe(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Cc=class Cc{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Cc.prototype.isMatrix2=!0;var Xl=Cc;var xr=class extends Dn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function wc(i,e,t,n){let s=Df(n);switch(t){case uc:return i*e;case ro:return i*e/s.components*s.byteLength;case ao:return i*e/s.components*s.byteLength;case Yn:return i*e*2/s.components*s.byteLength;case oo:return i*e*2/s.components*s.byteLength;case dc:return i*e*3/s.components*s.byteLength;case rn:return i*e*4/s.components*s.byteLength;case lo:return i*e*4/s.components*s.byteLength;case Mr:case Sr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case wr:case Tr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ho:case fo:return Math.max(i,16)*Math.max(e,8)/4;case co:case uo:return Math.max(i,8)*Math.max(e,8)/2;case po:case mo:case bo:case xo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case go:case Ar:case vo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case _o:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case yo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Mo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case So:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case wo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case To:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ao:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Eo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ro:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Co:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Po:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Io:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Lo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Do:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case No:case Fo:case Uo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Oo:case ko:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Er:case Bo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Df(i){switch(i){case sn:case oc:return{byteLength:1,components:1};case Rs:case lc:case On:return{byteLength:2,components:1};case io:case so:return{byteLength:2,components:4};case hn:case no:case un:return{byteLength:4,components:1};case cc:case hc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ue("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function ru(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Ff(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],M=u[d];M.start<=g.start+g.count+1?g.count=Math.max(g.count,M.start+M.count-g.start):(++f,u[f]=M)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let M=u[d];i.bufferSubData(c,M.start*h.BYTES_PER_ELEMENT,h,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Uf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Of=`#ifdef USE_ALPHAHASH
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
#endif`,kf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Bf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Gf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Vf=`#ifdef USE_AOMAP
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
#endif`,Hf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Wf=`#ifdef USE_BATCHING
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
#endif`,qf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Xf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,jf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Kf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Yf=`#ifdef USE_IRIDESCENCE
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
#endif`,Jf=`#ifdef USE_BUMPMAP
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
#endif`,Zf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,$f=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Qf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,e0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,t0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,n0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,i0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,s0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,r0=`#define PI 3.141592653589793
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
} // validated`,a0=`vec3 transformedNormal = objectNormal;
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
#endif`,o0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,l0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,c0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,h0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,u0="gl_FragColor = linearToOutputTexel( gl_FragColor );",d0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,f0=`#ifdef USE_ENVMAP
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
#endif`,p0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,m0=`#ifdef USE_ENVMAP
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
#endif`,g0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,b0=`#ifdef USE_ENVMAP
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
#endif`,x0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,v0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,y0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,M0=`#ifdef USE_GRADIENTMAP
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
}`,S0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,w0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,T0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,A0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,E0=`#ifdef USE_ENVMAP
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
#endif`,R0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,C0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,P0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,I0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,L0=`PhysicalMaterial material;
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
#endif`,D0=`uniform sampler2D dfgLUT;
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
}`,N0=`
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
#endif`,F0=`#if defined( RE_IndirectDiffuse )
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
#endif`,U0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,O0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,k0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,B0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,z0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,G0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,V0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,H0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,W0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,q0=`#if defined( USE_POINTS_UV )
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
#endif`,X0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,j0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,K0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Y0=`#if defined( USE_MORPHCOLORS )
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
#endif`,J0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Z0=`#ifdef USE_MORPHTARGETS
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
#endif`,$0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Q0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ep=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,tp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,np=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ip=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,sp=`#ifdef USE_NORMALMAP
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
#endif`,rp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ap=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,op=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,lp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,cp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,hp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,up=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,dp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,fp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,pp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,mp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,gp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,bp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,_p=`float getShadowMask() {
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
}`,yp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Mp=`#ifdef USE_SKINNING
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
#endif`,Sp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,wp=`#ifdef USE_SKINNING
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
#endif`,Tp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ap=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ep=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Rp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Cp=`#ifdef USE_TRANSMISSION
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
#endif`,Pp=`#ifdef USE_TRANSMISSION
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
#endif`,Ip=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Np=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Fp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Up=`uniform sampler2D t2D;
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
}`,Op=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kp=`uniform float backgroundBlurriness;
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
}`,Bp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gp=`#include <common>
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
}`,Vp=`#if DEPTH_PACKING == 3200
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
}`,Hp=`#define DISTANCE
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
}`,Wp=`#define DISTANCE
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
}`,qp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Xp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jp=`uniform float scale;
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
}`,Kp=`uniform vec3 diffuse;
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
}`,Yp=`#include <common>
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
}`,Jp=`uniform vec3 diffuse;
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
}`,Zp=`#define LAMBERT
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
}`,$p=`#define LAMBERT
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
}`,Qp=`#define MATCAP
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
}`,e2=`#define MATCAP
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
}`,t2=`#define NORMAL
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
}`,n2=`#define NORMAL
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
}`,i2=`#define PHONG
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
}`,s2=`#define PHONG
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
}`,r2=`#define STANDARD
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
}`,a2=`#define STANDARD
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
}`,o2=`#define TOON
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
}`,l2=`#define TOON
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
}`,c2=`uniform float size;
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
}`,h2=`uniform vec3 diffuse;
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
}`,u2=`#include <common>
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
}`,d2=`uniform vec3 color;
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
}`,f2=`uniform float rotation;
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
}`,p2=`uniform vec3 diffuse;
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
}`,qe={alphahash_fragment:Uf,alphahash_pars_fragment:Of,alphamap_fragment:kf,alphamap_pars_fragment:Bf,alphatest_fragment:zf,alphatest_pars_fragment:Gf,aomap_fragment:Vf,aomap_pars_fragment:Hf,batching_pars_vertex:Wf,batching_vertex:qf,begin_vertex:Xf,beginnormal_vertex:jf,bsdfs:Kf,iridescence_fragment:Yf,bumpmap_pars_fragment:Jf,clipping_planes_fragment:Zf,clipping_planes_pars_fragment:$f,clipping_planes_pars_vertex:Qf,clipping_planes_vertex:e0,color_fragment:t0,color_pars_fragment:n0,color_pars_vertex:i0,color_vertex:s0,common:r0,defaultnormal_vertex:a0,displacementmap_pars_vertex:o0,displacementmap_vertex:l0,emissivemap_fragment:c0,emissivemap_pars_fragment:h0,colorspace_fragment:u0,colorspace_pars_fragment:d0,envmap_fragment:f0,envmap_common_pars_fragment:p0,envmap_pars_fragment:m0,envmap_pars_vertex:g0,envmap_physical_pars_fragment:E0,envmap_vertex:b0,fog_vertex:x0,fog_pars_vertex:v0,fog_fragment:_0,fog_pars_fragment:y0,gradientmap_pars_fragment:M0,lightmap_pars_fragment:S0,lights_lambert_fragment:w0,lights_lambert_pars_fragment:T0,lights_pars_begin:A0,lights_toon_fragment:R0,lights_toon_pars_fragment:C0,lights_phong_fragment:P0,lights_phong_pars_fragment:I0,lights_physical_fragment:L0,lights_physical_pars_fragment:D0,lights_fragment_begin:N0,lights_fragment_maps:F0,lights_fragment_end:U0,lightprobes_pars_fragment:O0,logdepthbuf_fragment:k0,logdepthbuf_pars_fragment:B0,logdepthbuf_pars_vertex:z0,logdepthbuf_vertex:G0,map_fragment:V0,map_pars_fragment:H0,map_particle_fragment:W0,map_particle_pars_fragment:q0,metalnessmap_fragment:X0,metalnessmap_pars_fragment:j0,morphinstance_vertex:K0,morphcolor_vertex:Y0,morphnormal_vertex:J0,morphtarget_pars_vertex:Z0,morphtarget_vertex:$0,normal_fragment_begin:Q0,normal_fragment_maps:ep,normal_pars_fragment:tp,normal_pars_vertex:np,normal_vertex:ip,normalmap_pars_fragment:sp,clearcoat_normal_fragment_begin:rp,clearcoat_normal_fragment_maps:ap,clearcoat_pars_fragment:op,iridescence_pars_fragment:lp,opaque_fragment:cp,packing:hp,premultiplied_alpha_fragment:up,project_vertex:dp,dithering_fragment:fp,dithering_pars_fragment:pp,roughnessmap_fragment:mp,roughnessmap_pars_fragment:gp,shadowmap_pars_fragment:bp,shadowmap_pars_vertex:xp,shadowmap_vertex:vp,shadowmask_pars_fragment:_p,skinbase_vertex:yp,skinning_pars_vertex:Mp,skinning_vertex:Sp,skinnormal_vertex:wp,specularmap_fragment:Tp,specularmap_pars_fragment:Ap,tonemapping_fragment:Ep,tonemapping_pars_fragment:Rp,transmission_fragment:Cp,transmission_pars_fragment:Pp,uv_pars_fragment:Ip,uv_pars_vertex:Lp,uv_vertex:Dp,worldpos_vertex:Np,background_vert:Fp,background_frag:Up,backgroundCube_vert:Op,backgroundCube_frag:kp,cube_vert:Bp,cube_frag:zp,depth_vert:Gp,depth_frag:Vp,distance_vert:Hp,distance_frag:Wp,equirect_vert:qp,equirect_frag:Xp,linedashed_vert:jp,linedashed_frag:Kp,meshbasic_vert:Yp,meshbasic_frag:Jp,meshlambert_vert:Zp,meshlambert_frag:$p,meshmatcap_vert:Qp,meshmatcap_frag:e2,meshnormal_vert:t2,meshnormal_frag:n2,meshphong_vert:i2,meshphong_frag:s2,meshphysical_vert:r2,meshphysical_frag:a2,meshtoon_vert:o2,meshtoon_frag:l2,points_vert:c2,points_frag:h2,shadow_vert:u2,shadow_frag:d2,sprite_vert:f2,sprite_frag:p2},ye={common:{diffuse:{value:new Ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ke}},envmap:{envMap:{value:null},envMapRotation:{value:new ke},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ke},normalScale:{value:new Le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0},uvTransform:{value:new ke}},sprite:{diffuse:{value:new Ze(16777215)},opacity:{value:1},center:{value:new Le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}}},Zn={basic:{uniforms:Jt([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.fog]),vertexShader:qe.meshbasic_vert,fragmentShader:qe.meshbasic_frag},lambert:{uniforms:Jt([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new Ze(0)},envMapIntensity:{value:1}}]),vertexShader:qe.meshlambert_vert,fragmentShader:qe.meshlambert_frag},phong:{uniforms:Jt([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new Ze(0)},specular:{value:new Ze(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:qe.meshphong_vert,fragmentShader:qe.meshphong_frag},standard:{uniforms:Jt([ye.common,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.roughnessmap,ye.metalnessmap,ye.fog,ye.lights,{emissive:{value:new Ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag},toon:{uniforms:Jt([ye.common,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.gradientmap,ye.fog,ye.lights,{emissive:{value:new Ze(0)}}]),vertexShader:qe.meshtoon_vert,fragmentShader:qe.meshtoon_frag},matcap:{uniforms:Jt([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,{matcap:{value:null}}]),vertexShader:qe.meshmatcap_vert,fragmentShader:qe.meshmatcap_frag},points:{uniforms:Jt([ye.points,ye.fog]),vertexShader:qe.points_vert,fragmentShader:qe.points_frag},dashed:{uniforms:Jt([ye.common,ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qe.linedashed_vert,fragmentShader:qe.linedashed_frag},depth:{uniforms:Jt([ye.common,ye.displacementmap]),vertexShader:qe.depth_vert,fragmentShader:qe.depth_frag},normal:{uniforms:Jt([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,{opacity:{value:1}}]),vertexShader:qe.meshnormal_vert,fragmentShader:qe.meshnormal_frag},sprite:{uniforms:Jt([ye.sprite,ye.fog]),vertexShader:qe.sprite_vert,fragmentShader:qe.sprite_frag},background:{uniforms:{uvTransform:{value:new ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qe.background_vert,fragmentShader:qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ke}},vertexShader:qe.backgroundCube_vert,fragmentShader:qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qe.cube_vert,fragmentShader:qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qe.equirect_vert,fragmentShader:qe.equirect_frag},distance:{uniforms:Jt([ye.common,ye.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qe.distance_vert,fragmentShader:qe.distance_frag},shadow:{uniforms:Jt([ye.lights,ye.fog,{color:{value:new Ze(0)},opacity:{value:1}}]),vertexShader:qe.shadow_vert,fragmentShader:qe.shadow_frag}};Zn.physical={uniforms:Jt([Zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ke},clearcoatNormalScale:{value:new Le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ke},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ke},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ke},sheen:{value:0},sheenColor:{value:new Ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ke},transmissionSamplerSize:{value:new Le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ke},attenuationDistance:{value:0},attenuationColor:{value:new Ze(0)},specularColor:{value:new Ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ke},anisotropyVector:{value:new Le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ke}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag};var zo={r:0,b:0,g:0},m2=new Ve,au=new ke;au.set(-1,0,0,0,1,0,0,0,1);function g2(i,e,t,n,s,r){let a=new Ze(0),o=s===!0?0:1,l,c,h=null,u=0,f=null;function d(x){let _=x.isScene===!0?x.background:null;if(_&&_.isTexture){let v=x.backgroundBlurriness>0;_=e.get(_,v)}return _}function g(x){let _=!1,v=d(x);v===null?m(a,o):v&&v.isColor&&(m(v,1),_=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||_)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(x,_){let v=d(_);v&&v.isCubeTexture?(c===void 0&&(c=new yt(new Ss(1,1,1),new Ot({name:"BackgroundCubeMaterial",uniforms:Ki(Zn.backgroundCube.uniforms),vertexShader:Zn.backgroundCube.vertexShader,fragmentShader:Zn.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,A,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(m2.makeRotationFromEuler(_.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(au),c.material.toneMapped=Ye.getTransfer(v.colorSpace)!==rt,(h!==v||u!==v.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,u=v.version,f=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new yt(new jn(2,2),new Ot({name:"BackgroundMaterial",uniforms:Ki(Zn.background.uniforms),vertexShader:Zn.background.vertexShader,fragmentShader:Zn.background.fragmentShader,side:Ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=Ye.getTransfer(v.colorSpace)!==rt,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||u!==v.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=v,u=v.version,f=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function m(x,_){x.getRGB(zo,yc(i)),t.buffers.color.setClear(zo.r,zo.g,zo.b,_,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,_=1){a.set(x),o=_,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(x){o=x,m(a,o)},render:g,addToRenderList:M,dispose:p}}function b2(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(C,N,O,R,U){let W=!1,z=u(C,R,O,N);r!==z&&(r=z,c(r.object)),W=d(C,R,O,U),W&&g(C,R,O,U),U!==null&&e.update(U,i.ELEMENT_ARRAY_BUFFER),(W||a)&&(a=!1,v(C,N,O,R),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function l(){return i.createVertexArray()}function c(C){return i.bindVertexArray(C)}function h(C){return i.deleteVertexArray(C)}function u(C,N,O,R){let U=R.wireframe===!0,W=n[N.id];W===void 0&&(W={},n[N.id]=W);let z=C.isInstancedMesh===!0?C.id:0,H=W[z];H===void 0&&(H={},W[z]=H);let B=H[O.id];B===void 0&&(B={},H[O.id]=B);let Y=B[U];return Y===void 0&&(Y=f(l()),B[U]=Y),Y}function f(C){let N=[],O=[],R=[];for(let U=0;U<t;U++)N[U]=0,O[U]=0,R[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:O,attributeDivisors:R,object:C,attributes:{},index:null}}function d(C,N,O,R){let U=r.attributes,W=N.attributes,z=0,H=O.getAttributes();for(let B in H)if(H[B].location>=0){let Q=U[B],le=W[B];if(le===void 0&&(B==="instanceMatrix"&&C.instanceMatrix&&(le=C.instanceMatrix),B==="instanceColor"&&C.instanceColor&&(le=C.instanceColor)),Q===void 0||Q.attribute!==le||le&&Q.data!==le.data)return!0;z++}return r.attributesNum!==z||r.index!==R}function g(C,N,O,R){let U={},W=N.attributes,z=0,H=O.getAttributes();for(let B in H)if(H[B].location>=0){let Q=W[B];Q===void 0&&(B==="instanceMatrix"&&C.instanceMatrix&&(Q=C.instanceMatrix),B==="instanceColor"&&C.instanceColor&&(Q=C.instanceColor));let le={};le.attribute=Q,Q&&Q.data&&(le.data=Q.data),U[B]=le,z++}r.attributes=U,r.attributesNum=z,r.index=R}function M(){let C=r.newAttributes;for(let N=0,O=C.length;N<O;N++)C[N]=0}function m(C){p(C,0)}function p(C,N){let O=r.newAttributes,R=r.enabledAttributes,U=r.attributeDivisors;O[C]=1,R[C]===0&&(i.enableVertexAttribArray(C),R[C]=1),U[C]!==N&&(i.vertexAttribDivisor(C,N),U[C]=N)}function x(){let C=r.newAttributes,N=r.enabledAttributes;for(let O=0,R=N.length;O<R;O++)N[O]!==C[O]&&(i.disableVertexAttribArray(O),N[O]=0)}function _(C,N,O,R,U,W,z){z===!0?i.vertexAttribIPointer(C,N,O,U,W):i.vertexAttribPointer(C,N,O,R,U,W)}function v(C,N,O,R){M();let U=R.attributes,W=O.getAttributes(),z=N.defaultAttributeValues;for(let H in W){let B=W[H];if(B.location>=0){let Y=U[H];if(Y===void 0&&(H==="instanceMatrix"&&C.instanceMatrix&&(Y=C.instanceMatrix),H==="instanceColor"&&C.instanceColor&&(Y=C.instanceColor)),Y!==void 0){let Q=Y.normalized,le=Y.itemSize,we=e.get(Y);if(we===void 0)continue;let Z=we.buffer,D=we.type,G=we.bytesPerElement,se=D===i.INT||D===i.UNSIGNED_INT||Y.gpuType===no;if(Y.isInterleavedBufferAttribute){let q=Y.data,ce=q.isInterleavedBuffer===!0?q.stride:q.itemSize,re=Y.offset;if(q.isInstancedInterleavedBuffer||q.isInstancedBufferAttribute){for(let ue=0;ue<B.locationSize;ue++)p(B.location+ue,q.meshPerAttribute);C.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let ue=0;ue<B.locationSize;ue++)m(B.location+ue);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let ue=0;ue<B.locationSize;ue++)_(B.location+ue,le/B.locationSize,D,Q,ce*G,(re+le/B.locationSize*ue)*G,se)}else{if(Y.isInstancedBufferAttribute){for(let q=0;q<B.locationSize;q++)p(B.location+q,Y.meshPerAttribute);C.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let q=0;q<B.locationSize;q++)m(B.location+q);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let q=0;q<B.locationSize;q++)_(B.location+q,le/B.locationSize,D,Q,le*G,le/B.locationSize*q*G,se)}}else if(z!==void 0){let Q=z[H];if(Q!==void 0)switch(Q.length){case 2:i.vertexAttrib2fv(B.location,Q);break;case 3:i.vertexAttrib3fv(B.location,Q);break;case 4:i.vertexAttrib4fv(B.location,Q);break;default:i.vertexAttrib1fv(B.location,Q)}}}}x()}function E(){I();for(let C in n){let N=n[C];for(let O in N){let R=N[O];for(let U in R){let W=R[U];for(let z in W)h(W[z].object),delete W[z];delete R[U]}}delete n[C]}}function A(C){if(n[C.id]===void 0)return;let N=n[C.id];for(let O in N){let R=N[O];for(let U in R){let W=R[U];for(let z in W)h(W[z].object),delete W[z];delete R[U]}}delete n[C.id]}function b(C){for(let N in n){let O=n[N];for(let R in O){let U=O[R];if(U[C.id]===void 0)continue;let W=U[C.id];for(let z in W)h(W[z].object),delete W[z];delete U[C.id]}}}function y(C){for(let N in n){let O=n[N],R=C.isInstancedMesh===!0?C.id:0,U=O[R];if(U!==void 0){for(let W in U){let z=U[W];for(let H in z)h(z[H].object),delete z[H];delete U[W]}delete O[R],Object.keys(O).length===0&&delete n[N]}}}function I(){w(),a=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:w,dispose:E,releaseStatesOfGeometry:A,releaseStatesOfObject:y,releaseStatesOfProgram:b,initAttributes:M,enableAttribute:m,disableUnusedAttributes:x}}function x2(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function v2(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let b=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(b){return!(b!==rn&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(b){let y=b===On&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==sn&&b!==un&&!y&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(b){if(b==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Ue("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Ue("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Ue("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),A=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:g,maxTextureSize:M,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:_,maxFragmentUniforms:v,maxSamples:E,samples:A}}function _2(i){let e=this,t=null,n=0,s=!1,r=!1,a=new xn,o=new ke,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,M=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let x=r?0:n,_=x*4,v=p.clippingState||null;l.value=v,v=h(g,f,_,d);for(let E=0;E!==_;++E)v[E]=t[E];p.clippingState=v,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,g){let M=u!==null?u.length:0,m=null;if(M!==0){if(m=l.value,g!==!0||m===null){let p=d+M*4,x=f.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,v=d;_!==M;++_,v+=4)a.copy(u[_]).applyMatrix4(x,o),a.normal.toArray(m,v),m[v+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,m}}var Ir=class extends Gt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new cr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ss(5,5,5),r=new Ot({name:"CubemapFromEquirect",uniforms:Ki(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:tn,blending:Wi});r.uniforms.tEquirect.value=t;let a=new yt(s,r),o=t.minFilter;return t.minFilter===Un&&(t.minFilter=At),new ws(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},k1=256,y2=3,M2=20,ou=256,lu=16,S2=3,w2=new k,T2=new Ze,Vo=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ws(1,10,null),this._boxMesh=new yt(new Ss(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=w2}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,g=l.autoClearStencil,M=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(e.background=l.getClearColor(T2));let m=new ws(n,s,h);return m.position.copy(o),m.update(l,e),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=g,e.background=M,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=G1(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=z1(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(k1,vc(e))}_fromTexture(e,t){e.mapping===Xi||e.mapping===Es?this._setSize(e.image.length===0?k1:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=B1(e,!1,!1),n=Math.log2(e)-y2;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=B1(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Xi||e.mapping===Es?(this._cubemapMaterial===null&&(this._cubemapMaterial=G1()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=z1()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=A2(),this._integrationMaterial=E2());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/lu);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-S2)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(ou*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=R2());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function B1(i,e,t){return new Ir(i,{minFilter:Un,generateMipmaps:e,type:On,colorSpace:tr,depthBuffer:t})}function Lr(i,e,t){return new Ot({name:i,uniforms:e,vertexShader:qe.cube_vert,fragmentShader:t,side:tn,blending:Wi,depthTest:!1,depthWrite:!1})}function A2(){return Lr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ou}u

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
	`)}function E2(){return Lr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:lu}},`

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
	`)}function R2(){return Lr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${M2}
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
	`)}function z1(){return Lr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function G1(){return Lr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function C2(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Qa||d===eo)if(e.has(f)){let g=e.get(f).texture;return o(g,f.mapping)}else{let g=f.image;if(g&&g.height>0){let M=new Ir(g.height);return M.fromEquirectangularTexture(i,f),e.set(f,M),f.addEventListener("dispose",c),o(M.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,g=d===Qa||d===eo,M=d===Xi||d===Es;if(g||M){let m=t.get(f),p=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==p)return n===null&&(n=new Vo(i)),m=g?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{let x=f.image;return g&&x&&x.height>0||M&&x&&l(x)?(n===null&&(n=new Vo(i)),m=g?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function o(f,d){return d===Qa?f.mapping=Xi:d===eo&&(f.mapping=Es),f}function l(f){let d=0,g=6;for(let M=0;M<g;M++)f[M]!==void 0&&d++;return d===g}function c(f){let d=f.target;d.removeEventListener("dispose",c);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function P2(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Zs("WebGLRenderer: "+n+" extension not supported."),s}}}function I2(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let M=r.get(g);M&&(e.remove(M),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,M){return s[M.id]!==void 0||(M.addEventListener("dispose",o),s[M.id]=new WeakRef(M),a.register(M,M.id,M),t.memory.geometries++),M}function h(g){let M=g.attributes;for(let m in M)e.update(M[m],i.ARRAY_BUFFER)}function u(g){let M=g.index,m=g.attributes.position,p=0;if(m===void 0)return;let x=M!==null?M.array.length:m.array.length/3-1,_=m.count>=65535?or:ar,v=new _(Math.ceil(x/3)*6,1),E=v.array;if(M!==null){let b=M.array;p=M.version;for(let y=0,I=0;y<x;y+=3){let w=b[y+0],C=b[y+1],N=b[y+2];E[I++]=w,E[I++]=C,E[I++]=C,E[I++]=N,E[I++]=N,E[I++]=w}}else{p=m.version;for(let b=0,y=0;b<x;b+=3){let I=b+0,w=b+1,C=b+2;E[y++]=I,E[y++]=w,E[y++]=w,E[y++]=C,E[y++]=C,E[y++]=I}}v.version=p;let A=r.get(g);A&&e.remove(A),r.set(g,v)}function f(g){let M=r.get(g);if(M){let m=g.index;m!==null&&M.version<m.version&&u(g)}else u(g);return r.get(g)}function d(){for(let g in s){let M=s[g].deref();M!==void 0&&l(M)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function L2(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*a),t.update(f,n,1)}function c(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*a,d),t.update(f,n,d))}function h(u,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let M=0;for(let m=0;m<d;m++)M+=f[m];t.update(M,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function D2(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Oe("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function N2(i,e,t){let n=new WeakMap,s=new vt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let I=function(){b.dispose(),n.delete(o),o.removeEventListener("dispose",I)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],_=0;d===!0&&(_=1),g===!0&&(_=2),M===!0&&(_=3);let v=o.attributes.position.count*_,E=1;v>e.maxTextureSize&&(E=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let A=new Float32Array(v*E*4*u),b=new rr(A,v,E,u);b.type=un,b.needsUpdate=!0;let y=_*4;for(let w=0;w<u;w++){let C=m[w],N=p[w],O=x[w],R=v*E*4*w;for(let U=0;U<C.count;U++){let W=U*y;d===!0&&(s.fromBufferAttribute(C,U),A[R+W+0]=s.x,A[R+W+1]=s.y,A[R+W+2]=s.z,A[R+W+3]=0),g===!0&&(s.fromBufferAttribute(N,U),A[R+W+4]=s.x,A[R+W+5]=s.y,A[R+W+6]=s.z,A[R+W+7]=0),M===!0&&(s.fromBufferAttribute(O,U),A[R+W+8]=s.x,A[R+W+9]=s.y,A[R+W+10]=s.z,A[R+W+11]=O.itemSize===4?s.w:1)}}f={count:u,texture:b,size:new Le(v,E)},n.set(o,f),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let M=0;M<c.length;M++)d+=c[M];let g=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function F2(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,f=e.get(c,u);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var U2={[Ql]:"LINEAR_TONE_MAPPING",[ec]:"REINHARD_TONE_MAPPING",[tc]:"CINEON_TONE_MAPPING",[nc]:"ACES_FILMIC_TONE_MAPPING",[sc]:"AGX_TONE_MAPPING",[rc]:"NEUTRAL_TONE_MAPPING",[ic]:"CUSTOM_TONE_MAPPING"};function O2(i,e,t,n,s,r){let a=new Gt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Vt;h.setAttribute("position",new xt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new xt([0,2,0,0,2,0],2));let u=new ka({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new yt(h,u),d=new oi(-1,1,1,-1,0,1),g=null,M=null,m=!1,p,x=null,_=[],v=!1;this.setSize=function(E,A){a.setSize(E,A),o!==null&&o.setSize(E,A),l!==null&&l.setSize(E,A);for(let b=0;b<_.length;b++){let y=_[b];y.setSize&&y.setSize(E,A)}},this.setEffects=function(E){_=E,v=_.length>0&&_[0].isRenderPass===!0;let A=a.width,b=a.height;_.length>0&&o===null&&(o=new Gt(A,b,{type:On,depthBuffer:!1,stencilBuffer:!1}),l=new Gt(A,b,{type:On,depthBuffer:!1,stencilBuffer:!1}));let y=s===!0&&_.some(I=>I.needsDepthTexture===!0);y!==(a.depthTexture!==null)&&(y===!0&&c===null&&(c=new En(A,b),r===!0&&(c.format=li,c.type=ji)),a.dispose(),a.depthTexture=y?c:null,a.resolveDepthBuffer=y,a.storeMultisampledDepthBuffer=y);for(let I=0;I<_.length;I++){let w=_[I];w.setSize&&w.setSize(A,b),y&&w.needsDepthTexture===!0&&w.setDepthTexture&&w.setDepthTexture(c)}},this.begin=function(E,A){if(m||E.toneMapping===Kn&&_.length===0)return!1;if(x=A,A!==null){let b=A.width,y=A.height;(a.width!==b||a.height!==y)&&this.setSize(b,y)}return v===!1&&E.setRenderTarget(a),p=E.toneMapping,E.toneMapping=Kn,!0},this.hasRenderPass=function(){return v},this.end=function(E,A){E.toneMapping=p,m=!0;let b=a,y=o;for(let I=0;I<_.length;I++){let w=_[I];w.enabled!==!1&&(w.render(E,y,b,A),w.needsSwap!==!1&&(b=y,y=y===o?l:o))}if(g!==E.outputColorSpace||M!==E.toneMapping){g=E.outputColorSpace,M=E.toneMapping,u.defines={},Ye.getTransfer(g)===rt&&(u.defines.SRGB_TRANSFER="");let I=U2[M];I&&(u.defines[I]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=b.texture,E.setRenderTarget(x),E.render(f,d),x=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var cu=new en,hu=new En(1,1),uu=new ur(1),du=new rr,fu=new Da,pu=new cr,V1=[],H1=[],W1=new Float32Array(16),q1=new Float32Array(9),X1=new Float32Array(4);function Ls(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=V1[s];if(r===void 0&&(r=new Float32Array(s),V1[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Ct(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Pt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Wo(i,e){let t=H1[e];t===void 0&&(t=new Int32Array(e),H1[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function k2(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function B2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;i.uniform2fv(this.addr,e),Pt(t,e)}}function z2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ct(t,e))return;i.uniform3fv(this.addr,e),Pt(t,e)}}function G2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;i.uniform4fv(this.addr,e),Pt(t,e)}}function V2(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ct(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Pt(t,e)}else{if(Ct(t,n))return;X1.set(n),i.uniformMatrix2fv(this.addr,!1,X1),Pt(t,n)}}function H2(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ct(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Pt(t,e)}else{if(Ct(t,n))return;q1.set(n),i.uniformMatrix3fv(this.addr,!1,q1),Pt(t,n)}}function W2(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ct(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Pt(t,e)}else{if(Ct(t,n))return;W1.set(n),i.uniformMatrix4fv(this.addr,!1,W1),Pt(t,n)}}function q2(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function X2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;i.uniform2iv(this.addr,e),Pt(t,e)}}function j2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ct(t,e))return;i.uniform3iv(this.addr,e),Pt(t,e)}}function K2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;i.uniform4iv(this.addr,e),Pt(t,e)}}function Y2(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function J2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;i.uniform2uiv(this.addr,e),Pt(t,e)}}function Z2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ct(t,e))return;i.uniform3uiv(this.addr,e),Pt(t,e)}}function $2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;i.uniform4uiv(this.addr,e),Pt(t,e)}}function qo(i){return i.version===0&&(i.compareFunction=mc,i.needsUpdate=!0),i}function Q2(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=qo(hu):r=cu,t.setTexture2D(e||r,s)}function e3(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||fu,s)}function t3(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=qo(uu):r=pu,t.setTextureCube(e||r,s)}function n3(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||du,s)}function i3(i){switch(i){case 5126:return k2;case 35664:return B2;case 35665:return z2;case 35666:return G2;case 35674:return V2;case 35675:return H2;case 35676:return W2;case 5124:case 35670:return q2;case 35667:case 35671:return X2;case 35668:case 35672:return j2;case 35669:case 35673:return K2;case 5125:return Y2;case 36294:return J2;case 36295:return Z2;case 36296:return $2;case 35678:case 36198:case 36298:case 36306:case 35682:return Q2;case 35679:case 36299:case 36307:return e3;case 35680:case 36300:case 36308:case 36293:return t3;case 36289:case 36303:case 36311:case 36292:return n3}}function s3(i,e){i.uniform1fv(this.addr,e)}function r3(i,e){let t=Ls(e,this.size,2);i.uniform2fv(this.addr,t)}function a3(i,e){let t=Ls(e,this.size,3);i.uniform3fv(this.addr,t)}function o3(i,e){let t=Ls(e,this.size,4);i.uniform4fv(this.addr,t)}function l3(i,e){let t=Ls(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function c3(i,e){let t=Ls(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function h3(i,e){let t=Ls(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function u3(i,e){i.uniform1iv(this.addr,e)}function d3(i,e){i.uniform2iv(this.addr,e)}function f3(i,e){i.uniform3iv(this.addr,e)}function p3(i,e){i.uniform4iv(this.addr,e)}function m3(i,e){i.uniform1uiv(this.addr,e)}function g3(i,e){i.uniform2uiv(this.addr,e)}function b3(i,e){i.uniform3uiv(this.addr,e)}function x3(i,e){i.uniform4uiv(this.addr,e)}function v3(i,e,t){let n=this.cache,s=e.length,r=Wo(t,s);Ct(n,r)||(i.uniform1iv(this.addr,r),Pt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=qo(hu):a=cu;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function _3(i,e,t){let n=this.cache,s=e.length,r=Wo(t,s);Ct(n,r)||(i.uniform1iv(this.addr,r),Pt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||fu,r[a])}function y3(i,e,t){let n=this.cache,s=e.length,r=Wo(t,s);Ct(n,r)||(i.uniform1iv(this.addr,r),Pt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=qo(uu):a=pu;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function M3(i,e,t){let n=this.cache,s=e.length,r=Wo(t,s);Ct(n,r)||(i.uniform1iv(this.addr,r),Pt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||du,r[a])}function S3(i){switch(i){case 5126:return s3;case 35664:return r3;case 35665:return a3;case 35666:return o3;case 35674:return l3;case 35675:return c3;case 35676:return h3;case 5124:case 35670:return u3;case 35667:case 35671:return d3;case 35668:case 35672:return f3;case 35669:case 35673:return p3;case 5125:return m3;case 36294:return g3;case 36295:return b3;case 36296:return x3;case 35678:case 36198:case 36298:case 36306:case 35682:return v3;case 35679:case 36299:case 36307:return _3;case 35680:case 36300:case 36308:case 36293:return y3;case 36289:case 36303:case 36311:case 36292:return M3}}var Lc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=i3(t.type)}},Dc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=S3(t.type)}},Nc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Pc=/(\w+)(\])?(\[|\.)?/g;function j1(i,e){i.seq.push(e),i.map[e.id]=e}function w3(i,e,t){let n=i.name,s=n.length;for(Pc.lastIndex=0;;){let r=Pc.exec(n),a=Pc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){j1(t,c===void 0?new Lc(o,i,e):new Dc(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new Nc(o),j1(t,u)),t=u}}}var Is=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);w3(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function K1(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var T3=37297,A3=0;function E3(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Y1=new ke;function R3(i){Ye._getMatrix(Y1,Ye.workingColorSpace,i);let e=`mat3( ${Y1.elements.map(t=>t.toFixed(4))} )`;switch(Ye.getTransfer(i)){case nr:return[e,"LinearTransferOETF"];case rt:return[e,"sRGBTransferOETF"];default:return Ue("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function J1(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+E3(i.getShaderSource(e),o)}else return r}function C3(i,e){let t=R3(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var P3={[Ql]:"Linear",[ec]:"Reinhard",[tc]:"Cineon",[nc]:"ACESFilmic",[sc]:"AgX",[rc]:"Neutral",[ic]:"Custom"};function I3(i,e){let t=P3[e];return t===void 0?(Ue("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Go=new k;function L3(){Ye.getLuminanceCoefficients(Go);let i=Go.x.toFixed(4),e=Go.y.toFixed(4),t=Go.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function D3(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Pr).join(`
`)}function N3(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function F3(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Pr(i){return i!==""}function Z1(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function $1(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var U3=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fc(i){return i.replace(U3,O3)}function O3(i,e){let t=qe[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Fc(t)}var k3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Q1(i){return i.replace(k3,B3)}function B3(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function eu(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var z3={[vr]:"SHADOWMAP_TYPE_PCF",[Ts]:"SHADOWMAP_TYPE_VSM"};function G3(i){return z3[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var V3={[Es]:"ENVMAP_MODE_REFRACTION"};function H3(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":V3[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var W3={[$l]:"ENVMAP_BLENDING_MULTIPLY",[g1]:"ENVMAP_BLENDING_MIX",[b1]:"ENVMAP_BLENDING_ADD"};function q3(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":W3[i.combine]||"ENVMAP_BLENDING_NONE"}function X3(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=G3(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=H3(t),u=q3(t),f=D3(t),d=N3(r),g=s.createProgram(),M,m,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(M=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Pr).join(`
`),M.length>0&&(M+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Pr).join(`
`),m.length>0&&(m+=`
`)):(M=[eu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Pr).join(`
`),m=[eu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Kn?"#define TONE_MAPPING":"",t.toneMapping!==Kn?qe.tonemapping_pars_fragment:"",t.toneMapping!==Kn?I3("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",qe.colorspace_pars_fragment,C3("linearToOutputTexel",t.outputColorSpace),L3(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Pr).join(`
`)),a=Fc(a),a=Z1(a,t),a=$1(a,t),o=Fc(o),o=Z1(o,t),o=$1(o,t),a=Q1(a),o=Q1(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,M=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,m=["#define varying in",t.glslVersion===gc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===gc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let x=p+M+a,_=p+m+o,v=K1(s,s.VERTEX_SHADER,x),E=K1(s,s.FRAGMENT_SHADER,_);s.attachShader(g,v),s.attachShader(g,E),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function A(w){if(i.debug.checkShaderErrors){let C=s.getProgramInfoLog(g)||"",N=s.getShaderInfoLog(v)||"",O=s.getShaderInfoLog(E)||"",R=C.trim(),U=N.trim(),W=O.trim(),z=!0,H=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,v,E);else{let B=J1(s,v,"vertex"),Y=J1(s,E,"fragment");Oe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+R+`
`+B+`
`+Y)}else R!==""?Ue("WebGLProgram: Program Info Log:",R):(U===""||W==="")&&(H=!1);H&&(w.diagnostics={runnable:z,programLog:R,vertexShader:{log:U,prefix:M},fragmentShader:{log:W,prefix:m}})}s.deleteShader(v),s.deleteShader(E),b=new Is(s,g),y=F3(s,g)}let b;this.getUniforms=function(){return b===void 0&&A(this),b};let y;this.getAttributes=function(){return y===void 0&&A(this),y};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(g,T3)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=A3++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=v,this.fragmentShader=E,this}var j3=0,Uc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Oc(e),t.set(e,n)),n}},Oc=class{constructor(e){this.id=j3++,this.code=e,this.usedTimes=0}};function K3(i){return i===Yn||i===Ar||i===Er}function Y3(i,e,t,n,s,r){let a=new vs,o=new Uc,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(b){return l.add(b),b===0?"uv":`uv${b}`}function g(b,y,I,w,C,N){let O=w.fog,R=C.geometry,U=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?w.environment:null,W=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,z=e.get(b.envMap||U,W),H=f[b.type],B=n.precision;b.precision!==null&&(B=n.getMaxPrecision(b.precision),B!==b.precision&&Ue("WebGLProgram.getParameters:",b.precision,"not supported, using",B,"instead."));let Y=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,Q=Y!==void 0?Y.length:0,le=0;R.morphAttributes.position!==void 0&&(le=1),R.morphAttributes.normal!==void 0&&(le=2),R.morphAttributes.color!==void 0&&(le=3);let we,Z,D,G;if(H){let _e=Zn[H];we=_e.vertexShader,Z=_e.fragmentShader}else{we=b.vertexShader,Z=b.fragmentShader;let _e=o.getVertexShaderStage(b),ot=o.getFragmentShaderStage(b);o.update(b,_e,ot),D=_e.id,G=ot.id}let se=i.getRenderTarget(),q=i.state.buffers.depth.getReversed(),ce=C.isInstancedMesh===!0,re=C.isBatchedMesh===!0,ue=!!b.map,Se=!!b.matcap,Ae=!!z,Pe=Ae&&z.isPMREMTexture===!0,Qe=!!b.aoMap,Je=!!b.lightMap,ht=!!b.bumpMap&&b.wireframe===!1,tt=!!b.normalMap,St=!!b.displacementMap,dt=!!b.emissiveMap,yn=!!b.metalnessMap,Mn=!!b.roughnessMap,Sn=b.anisotropy>0,V=b.clearcoat>0,wn=b.diffuseRoughness>0,ft=b.dispersion>0,pt=b.retroreflectivity>0,ve=b.iridescence>0,Rt=b.sheen>0,Fe=b.transmission>0,ze=Sn&&!!b.anisotropyMap,P=V&&!!b.clearcoatMap,S=V&&!!b.clearcoatNormalMap,j=V&&!!b.clearcoatRoughnessMap,ae=wn&&!!b.diffuseRoughnessMap,ie=ve&&!!b.iridescenceMap,de=ve&&!!b.iridescenceThicknessMap,be=Rt&&!!b.sheenColorMap,ee=Rt&&!!b.sheenRoughnessMap,te=!!b.specularMap,pe=!!b.specularColorMap,L=!!b.specularIntensityMap,ne=Fe&&!!b.transmissionMap,$=Fe&&!!b.thicknessMap,me=!!b.gradientMap,he=!!b.alphaMap,fe=b.alphaTest>0,Ie=!!b.alphaHash,We=!!b.extensions,oe=Kn;b.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(oe=i.toneMapping);let De=Pe?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,He={shaderID:H,shaderType:b.type,shaderName:b.name,vertexShader:we,fragmentShader:Z,defines:b.defines,customVertexShaderID:D,customFragmentShaderID:G,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:B,batching:re,batchingColor:re&&C._colorsTexture!==null,instancing:ce,instancingColor:ce&&C.instanceColor!==null,instancingMorph:ce&&C.morphTexture!==null,outputColorSpace:se===null?i.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:Ye.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:ue,matcap:Se,envMap:Ae,envMapMode:Ae&&z.mapping,envMapPMREM:Pe,envMapMaxLod:Pe?De.length-1:null,envMapSize:Pe?De[0].width:null,aoMap:Qe,lightMap:Je,bumpMap:ht,normalMap:tt,displacementMap:St,emissiveMap:dt,normalMapObjectSpace:tt&&b.normalMapType===_1,normalMapTangentSpace:tt&&b.normalMapType===fc,packedNormalMap:tt&&b.normalMapType===fc&&K3(b.normalMap.format),metalnessMap:yn,roughnessMap:Mn,anisotropy:Sn,anisotropyMap:ze,clearcoat:V,clearcoatMap:P,clearcoatNormalMap:S,clearcoatRoughnessMap:j,diffuseRoughness:wn,diffuseRoughnessMap:ae,dispersion:ft,retroreflection:pt,iridescence:ve,iridescenceMap:ie,iridescenceThicknessMap:de,sheen:Rt,sheenColorMap:be,sheenRoughnessMap:ee,specularMap:te,specularColorMap:pe,specularIntensityMap:L,transmission:Fe,transmissionMap:ne,thicknessMap:$,gradientMap:me,opaque:b.transparent===!1&&b.blending===As&&b.alphaToCoverage===!1,alphaMap:he,alphaTest:fe,alphaHash:Ie,combine:b.combine,mapUv:ue&&d(b.map.channel),aoMapUv:Qe&&d(b.aoMap.channel),lightMapUv:Je&&d(b.lightMap.channel),bumpMapUv:ht&&d(b.bumpMap.channel),normalMapUv:tt&&d(b.normalMap.channel),displacementMapUv:St&&d(b.displacementMap.channel),emissiveMapUv:dt&&d(b.emissiveMap.channel),metalnessMapUv:yn&&d(b.metalnessMap.channel),roughnessMapUv:Mn&&d(b.roughnessMap.channel),anisotropyMapUv:ze&&d(b.anisotropyMap.channel),clearcoatMapUv:P&&d(b.clearcoatMap.channel),clearcoatNormalMapUv:S&&d(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&d(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ae&&d(b.diffuseRoughnessMap.channel),iridescenceMapUv:ie&&d(b.iridescenceMap.channel),iridescenceThicknessMapUv:de&&d(b.iridescenceThicknessMap.channel),sheenColorMapUv:be&&d(b.sheenColorMap.channel),sheenRoughnessMapUv:ee&&d(b.sheenRoughnessMap.channel),specularMapUv:te&&d(b.specularMap.channel),specularColorMapUv:pe&&d(b.specularColorMap.channel),specularIntensityMapUv:L&&d(b.specularIntensityMap.channel),transmissionMapUv:ne&&d(b.transmissionMap.channel),thicknessMapUv:$&&d(b.thicknessMap.channel),alphaMapUv:he&&d(b.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(tt||Sn),vertexNormals:!!R.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!R.attributes.uv&&(ue||he),fog:!!O,useFog:b.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||R.attributes.normal===void 0&&tt===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:q,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:le,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numLightProbeGrids:N.filter(_e=>_e.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:oe,decodeVideoTexture:ue&&b.map.isVideoTexture===!0&&Ye.getTransfer(b.map.colorSpace)===rt,decodeVideoTextureEmissive:dt&&b.emissiveMap.isVideoTexture===!0&&Ye.getTransfer(b.emissiveMap.colorSpace)===rt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===nn,flipSided:b.side===tn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:We&&b.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(We&&b.extensions.multiDraw===!0||re)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return He.vertexUv1s=l.has(1),He.vertexUv2s=l.has(2),He.vertexUv3s=l.has(3),l.clear(),He}function M(b){let y=[];if(b.shaderID?y.push(b.shaderID):(y.push(b.customVertexShaderID),y.push(b.customFragmentShaderID)),b.defines!==void 0)for(let I in b.defines)y.push(I),y.push(b.defines[I]);return b.isRawShaderMaterial===!1&&(m(y,b),p(y,b),y.push(i.outputColorSpace)),y.push(b.customProgramCacheKey),y.join()}function m(b,y){b.push(y.precision),b.push(y.outputColorSpace),b.push(y.envMapMode),b.push(y.envMapPMREM),b.push(y.envMapMaxLod),b.push(y.envMapSize),b.push(y.mapUv),b.push(y.alphaMapUv),b.push(y.lightMapUv),b.push(y.aoMapUv),b.push(y.bumpMapUv),b.push(y.normalMapUv),b.push(y.displacementMapUv),b.push(y.emissiveMapUv),b.push(y.metalnessMapUv),b.push(y.roughnessMapUv),b.push(y.anisotropyMapUv),b.push(y.clearcoatMapUv),b.push(y.clearcoatNormalMapUv),b.push(y.clearcoatRoughnessMapUv),b.push(y.diffuseRoughnessMapUv),b.push(y.iridescenceMapUv),b.push(y.iridescenceThicknessMapUv),b.push(y.sheenColorMapUv),b.push(y.sheenRoughnessMapUv),b.push(y.specularMapUv),b.push(y.specularColorMapUv),b.push(y.specularIntensityMapUv),b.push(y.transmissionMapUv),b.push(y.thicknessMapUv),b.push(y.combine),b.push(y.fogExp2),b.push(y.sizeAttenuation),b.push(y.morphTargetsCount),b.push(y.numSunLights),b.push(y.numDirLights),b.push(y.numPointLights),b.push(y.numSpotLights),b.push(y.numSpotLightMaps),b.push(y.numHemiLights),b.push(y.numRectAreaLights),b.push(y.numSunLightShadows),b.push(y.numDirLightShadows),b.push(y.numPointLightShadows),b.push(y.numSpotLightShadows),b.push(y.numSpotLightShadowsWithMaps),b.push(y.numLightProbes),b.push(y.numLightProbeGrids),b.push(y.shadowMapType),b.push(y.toneMapping),b.push(y.numClippingPlanes),b.push(y.numClipIntersection),b.push(y.depthPacking)}function p(b,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),b.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),b.push(a.mask)}function x(b){let y=f[b.type],I;if(y){let w=Zn[y];I=F1.clone(w.uniforms)}else I=b.uniforms;return I}function _(b,y){let I=h.get(y);return I!==void 0?++I.usedTimes:(I=new X3(i,y,b,s),c.push(I),h.set(y,I)),I}function v(b){if(--b.usedTimes===0){let y=c.indexOf(b);c[y]=c[c.length-1],c.pop(),h.delete(b.cacheKey),b.destroy()}}function E(b){o.remove(b)}function A(){o.dispose()}return{getParameters:g,getProgramCacheKey:M,getUniforms:x,acquireProgram:_,releaseProgram:v,releaseShaderCache:E,programs:c,dispose:A}}function J3(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Z3(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function tu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function nu(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,g,M,m,p){let x=i[e];return x===void 0?(x={id:f.id,object:f,geometry:d,material:g,materialVariant:a(f),groupOrder:M,renderOrder:f.renderOrder,z:m,group:p},i[e]=x):(x.id=f.id,x.object=f,x.geometry=d,x.material=g,x.materialVariant=a(f),x.groupOrder=M,x.renderOrder=f.renderOrder,x.z=m,x.group=p),e++,x}function l(f,d,g,M,m,p,x){x.reversedDepth===!0&&(m=-m);let _=o(f,d,g,M,m,p);g.transmission>0?n.push(_):g.transparent===!0?s.push(_):t.push(_)}function c(f,d,g,M,m,p){let x=o(f,d,g,M,m,p);g.transmission>0?n.unshift(x):g.transparent===!0?s.unshift(x):t.unshift(x)}function h(f,d){t.length>1&&t.sort(f||Z3),n.length>1&&n.sort(d||tu),s.length>1&&s.sort(d||tu)}function u(){for(let f=e,d=i.length;f<d;f++){let g=i[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function $3(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new nu,i.set(n,[a])):s>=r.length?(a=new nu,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Q3(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new k,color:new Ze};break;case"SpotLight":t={position:new k,direction:new k,color:new Ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new Ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new Ze,groundColor:new Ze};break;case"RectAreaLight":t={color:new Ze,position:new k,halfWidth:new k,halfHeight:new k};break}return i[e.id]=t,t}}}function em(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var tm=0;function nm(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function im(i){let e=new Q3,t=em(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new k);let s=new k,r=new Ve,a=new Ve;function o(c){let h=0,u=0,f=0;for(let N=0;N<9;N++)n.probe[N].set(0,0,0);let d=0,g=0,M=0,m=0,p=0,x=0,_=0,v=0,E=0,A=0,b=0,y=0,I=0,w=0;c.sort(nm);for(let N=0,O=c.length;N<O;N++){let R=c[N],U=R.color,W=R.intensity,z=R.distance,H=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===Yn?H=R.shadow.map.texture:H=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)h+=U.r*W,u+=U.g*W,f+=U.b*W;else if(R.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(R.sh.coefficients[B],W);w++}else if(R.isSunLight){let B=e.get(R);if(B.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let Y=R.shadow,Q=t.get(R);Q.shadowIntensity=Y.intensity,Q.shadowBias=Y.bias,Q.shadowNormalBias=Y.normalBias,Q.shadowRadius=Y.radius,Q.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),n.sunShadow[g]=Q,n.sunShadowMap[g]=H;let le=Y.getViewportCount();for(let we=0;we<le;we++)n.sunShadowMatrix[M+we]=Y.getMatrix(we),n.sunShadowCascade[M+we]=Y._cascadeData[we];M+=le,g++}n.sun[d]=B,d++}else if(R.isDirectionalLight){let B=e.get(R);if(B.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let Y=R.shadow,Q=t.get(R);Q.shadowIntensity=Y.intensity,Q.shadowBias=Y.bias,Q.shadowNormalBias=Y.normalBias,Q.shadowRadius=Y.radius,Q.shadowMapSize=Y.mapSize,n.directionalShadow[m]=Q,n.directionalShadowMap[m]=H,n.directionalShadowMatrix[m]=R.shadow.matrix,E++}n.directional[m]=B,m++}else if(R.isSpotLight){let B=e.get(R);B.position.setFromMatrixPosition(R.matrixWorld),B.color.copy(U).multiplyScalar(W),B.distance=z,B.coneCos=Math.cos(R.angle),B.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),B.decay=R.decay,n.spot[x]=B;let Y=R.shadow;if(R.map&&(n.spotLightMap[y]=R.map,y++,Y.updateMatrices(R),R.castShadow&&I++),n.spotLightMatrix[x]=Y.matrix,R.castShadow){let Q=t.get(R);Q.shadowIntensity=Y.intensity,Q.shadowBias=Y.bias,Q.shadowNormalBias=Y.normalBias,Q.shadowRadius=Y.radius,Q.shadowMapSize=Y.mapSize,n.spotShadow[x]=Q,n.spotShadowMap[x]=H,b++}x++}else if(R.isRectAreaLight){let B=e.get(R);B.color.copy(U).multiplyScalar(W),B.halfWidth.set(R.width*.5,0,0),B.halfHeight.set(0,R.height*.5,0),n.rectArea[_]=B,_++}else if(R.isPointLight){let B=e.get(R);if(B.color.copy(R.color).multiplyScalar(R.intensity),B.distance=R.distance,B.decay=R.decay,R.castShadow){let Y=R.shadow,Q=t.get(R);Q.shadowIntensity=Y.intensity,Q.shadowBias=Y.bias,Q.shadowNormalBias=Y.normalBias,Q.shadowRadius=Y.radius,Q.shadowMapSize=Y.mapSize,Q.shadowCameraNear=Y.camera.near,Q.shadowCameraFar=Y.camera.far,n.pointShadow[p]=Q,n.pointShadowMap[p]=H,n.pointShadowMatrix[p]=R.shadow.matrix,A++}n.point[p]=B,p++}else if(R.isHemisphereLight){let B=e.get(R);B.skyColor.copy(R.color).multiplyScalar(W),B.groundColor.copy(R.groundColor).multiplyScalar(W),n.hemi[v]=B,v++}}_>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ye.LTC_FLOAT_1,n.rectAreaLTC2=ye.LTC_FLOAT_2):(n.rectAreaLTC1=ye.LTC_HALF_1,n.rectAreaLTC2=ye.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let C=n.hash;(C.sunLength!==d||C.directionalLength!==m||C.pointLength!==p||C.spotLength!==x||C.rectAreaLength!==_||C.hemiLength!==v||C.numSunShadows!==g||C.numDirectionalShadows!==E||C.numPointShadows!==A||C.numSpotShadows!==b||C.numSpotMaps!==y||C.numLightProbes!==w)&&(n.sun.length=d,n.directional.length=m,n.spot.length=x,n.rectArea.length=_,n.point.length=p,n.hemi.length=v,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=A,n.pointShadowMap.length=A,n.pointShadowMatrix.length=A,n.spotShadow.length=b,n.spotShadowMap.length=b,n.spotLightMatrix.length=b+y-I,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=w,C.sunLength=d,C.directionalLength=m,C.pointLength=p,C.spotLength=x,C.rectAreaLength=_,C.hemiLength=v,C.numSunShadows=g,C.numDirectionalShadows=E,C.numPointShadows=A,C.numSpotShadows=b,C.numSpotMaps=y,C.numLightProbes=w,n.version=tm++)}function l(c,h){let u=0,f=0,d=0,g=0,M=0,m=0,p=h.matrixWorldInverse;for(let x=0,_=c.length;x<_;x++){let v=c[x];if(v.isSunLight){let E=n.sun[u];E.direction.setFromMatrixPosition(v.matrixWorld),E.direction.transformDirection(p),u++}else if(v.isDirectionalLight){let E=n.directional[f];E.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),f++}else if(v.isSpotLight){let E=n.spot[g];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(p),E.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),g++}else if(v.isRectAreaLight){let E=n.rectArea[M];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(p),a.identity(),r.copy(v.matrixWorld),r.premultiply(p),a.extractRotation(r),E.halfWidth.set(v.width*.5,0,0),E.halfHeight.set(0,v.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),M++}else if(v.isPointLight){let E=n.point[d];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(p),d++}else if(v.isHemisphereLight){let E=n.hemi[m];E.direction.setFromMatrixPosition(v.matrixWorld),E.direction.transformDirection(p),m++}}}return{setup:o,setupView:l,state:n}}function iu(i){let e=new im(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){n.push(u)}function l(){e.setup(t),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function sm(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new iu(i),e.set(s,[o])):r>=a.length?(o=new iu(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var rm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,am=`uniform sampler2D shadow_pass;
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
}`,om=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],lm=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],su=new Ve,Cr=new k,Ic=new k;function cm(i,e,t){let n=new Fn,s=new Le,r=new Le,a=new vt,o=new Ba,l=new za,c={},h=t.maxTextureSize,u={[Ii]:tn,[tn]:Ii,[nn]:nn},f=new Ot({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Le},radius:{value:4}},vertexShader:rm,fragmentShader:am}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new Vt;g.setAttribute("position",new Mt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new yt(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=vr;let p=this.type;this.render=function(A,b,y){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;this.type===Zh&&(Ue("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=vr);let I=i.getRenderTarget(),w=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),N=i.state;N.setBlending(Wi),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let O=p!==this.type;O&&b.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(U=>U.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,U=A.length;R<U;R++){let W=A[R],z=W.shadow;if(z===void 0){Ue("WebGLShadowMap:",W,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let H=z.getFrameExtents();s.multiply(H),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/H.x),s.x=r.x*H.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/H.y),s.y=r.y*H.y,z.mapSize.y=r.y));let B=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=B,z.map===null||O===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Ts){if(W.isPointLight){Ue("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new Gt(s.x,s.y,{format:Yn,type:On,minFilter:At,magFilter:At,generateMipmaps:!1}),z.map.texture.name=W.name+".shadowMap",z.map.depthTexture=new En(s.x,s.y,un),z.map.depthTexture.name=W.name+".shadowMapDepth",z.map.depthTexture.format=ai,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Ut,z.map.depthTexture.magFilter=Ut}else W.isPointLight?(z.map=new Ir(s.x),z.map.depthTexture=new ur(s.x,hn)):(z.map=new Gt(s.x,s.y),z.map.depthTexture=new En(s.x,s.y,hn)),z.map.depthTexture.name=W.name+".shadowMap",z.map.depthTexture.format=ai,this.type===vr?(z.map.depthTexture.compareFunction=B?pc:Rr,z.map.depthTexture.minFilter=At,z.map.depthTexture.magFilter=At):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Ut,z.map.depthTexture.magFilter=Ut);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let Y=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();W.isPointLight!==!0&&z.updateMatrices(W,y);let Q=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:y.layers;for(let le=0;le<Y;le++){let we=z.getCamera(le);if(W.isPointLight){let Z=z.camera,D=z.matrix,G=W.distance||Z.far;G!==Z.far&&(Z.far=G,Z.updateProjectionMatrix()),Cr.setFromMatrixPosition(W.matrixWorld),Z.position.copy(Cr),Ic.copy(Z.position),Ic.add(om[le]),Z.up.copy(lm[le]),Z.lookAt(Ic),Z.updateMatrixWorld(),D.makeTranslation(-Cr.x,-Cr.y,-Cr.z),su.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),z._frustum.setFromProjectionMatrix(su,Z.coordinateSystem,Z.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,le),i.clear();else{le===0&&(i.setRenderTarget(z.map),i.clear());let Z=z.getViewport(le);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),N.viewport(a)}n=z.getFrustum(le),v(b,y,we,W,Q,this.type)}z.isPointLightShadow!==!0&&this.type===Ts&&x(z,y),z.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(I,w,C)};function x(A,b){let y=e.update(M);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null?A.mapPass=new Gt(s.x,s.y,{format:Yn,type:On}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),f.uniforms.shadow_pass.value=A.map.depthTexture,f.uniforms.resolution.value.set(A.map.width,A.map.height),f.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(b,null,y,f,M,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value.set(A.map.width,A.map.height),d.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(b,null,y,d,M,null)}function _(A,b,y,I){let w=null,C=y.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(C!==void 0)w=C;else if(w=y.isPointLight===!0?l:o,i.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let N=w.uuid,O=b.uuid,R=c[N];R===void 0&&(R={},c[N]=R);let U=R[O];U===void 0&&(U=w.clone(),R[O]=U,b.addEventListener("dispose",E)),w=U}if(w.visible=b.visible,w.wireframe=b.wireframe,I===Ts?w.side=b.shadowSide!==null?b.shadowSide:b.side:w.side=b.shadowSide!==null?b.shadowSide:u[b.side],w.alphaMap=b.alphaMap,w.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,w.map=b.map,w.clipShadows=b.clipShadows,w.clippingPlanes=b.clippingPlanes,w.clipIntersection=b.clipIntersection,w.displacementMap=b.displacementMap,w.displacementScale=b.displacementScale,w.displacementBias=b.displacementBias,w.wireframeLinewidth=b.wireframeLinewidth,w.linewidth=b.linewidth,y.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let N=i.properties.get(w);N.light=y}return w}function v(A,b,y,I,w,C){if(A.visible===!1)return;if(A.layers.test(w)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&C===Ts)&&(!A.frustumCulled||A.intersectsFrustum(n))){A.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,A.matrixWorld);let R=e.update(A),U=A.material;if(Array.isArray(U)){let W=R.groups;for(let z=0,H=W.length;z<H;z++){let B=W[z],Y=U[B.materialIndex];if(Y&&Y.visible){let Q=_(A,Y,I,C);A.onBeforeShadow(i,A,b,y,R,Q,B),i.renderBufferDirect(y,null,R,Q,A,B),A.onAfterShadow(i,A,b,y,R,Q,B)}}}else if(U.visible){let W=_(A,U,I,C);A.onBeforeShadow(i,A,b,y,R,W,null),i.renderBufferDirect(y,null,R,W,A,null),A.onAfterShadow(i,A,b,y,R,W,null)}}let O=A.children;for(let R=0,U=O.length;R<U;R++)v(O[R],b,y,I,w,C)}function E(A){A.target.removeEventListener("dispose",E);for(let y in c){let I=c[y],w=A.target.uuid;w in I&&(I[w].dispose(),delete I[w])}}}function hm(i,e){function t(){let L=!1,ne=new vt,$=null,me=new vt(0,0,0,0);return{setMask:function(he){$!==he&&!L&&(i.colorMask(he,he,he,he),$=he)},setLocked:function(he){L=he},setClear:function(he,fe,Ie,We,oe){oe===!0&&(he*=We,fe*=We,Ie*=We),ne.set(he,fe,Ie,We),me.equals(ne)===!1&&(i.clearColor(he,fe,Ie,We),me.copy(ne))},reset:function(){L=!1,$=null,me.set(-1,0,0,0)}}}function n(){let L=!1,ne=!1,$=null,me=null,he=null;return{setReversed:function(fe){if(ne!==fe){let Ie=e.get("EXT_clip_control");fe?Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.ZERO_TO_ONE_EXT):Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.NEGATIVE_ONE_TO_ONE_EXT),ne=fe;let We=he;he=null,this.setClear(We)}},getReversed:function(){return ne},setTest:function(fe){fe?q(i.DEPTH_TEST):ce(i.DEPTH_TEST)},setMask:function(fe){$!==fe&&!L&&(i.depthMask(fe),$=fe)},setFunc:function(fe){if(ne&&(fe=I1[fe]),me!==fe){switch(fe){case Ma:i.depthFunc(i.NEVER);break;case ps:i.depthFunc(i.ALWAYS);break;case Sa:i.depthFunc(i.LESS);break;case ms:i.depthFunc(i.LEQUAL);break;case wa:i.depthFunc(i.EQUAL);break;case Ta:i.depthFunc(i.GEQUAL);break;case Aa:i.depthFunc(i.GREATER);break;case Ea:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}me=fe}},setLocked:function(fe){L=fe},setClear:function(fe){he!==fe&&(he=fe,ne&&(fe=1-fe),i.clearDepth(fe))},reset:function(){L=!1,$=null,me=null,he=null,ne=!1}}}function s(){let L=!1,ne=null,$=null,me=null,he=null,fe=null,Ie=null,We=null,oe=null;return{setTest:function(De){L||(De?q(i.STENCIL_TEST):ce(i.STENCIL_TEST))},setMask:function(De){ne!==De&&!L&&(i.stencilMask(De),ne=De)},setFunc:function(De,He,_e){($!==De||me!==He||he!==_e)&&(i.stencilFunc(De,He,_e),$=De,me=He,he=_e)},setOp:function(De,He,_e){(fe!==De||Ie!==He||We!==_e)&&(i.stencilOp(De,He,_e),fe=De,Ie=He,We=_e)},setLocked:function(De){L=De},setClear:function(De){oe!==De&&(i.clearStencil(De),oe=De)},reset:function(){L=!1,ne=null,$=null,me=null,he=null,fe=null,Ie=null,We=null,oe=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,g=[],M=null,m=!1,p=null,x=null,_=null,v=null,E=null,A=null,b=null,y=new Ze(0,0,0),I=0,w=!1,C=null,N=null,O=null,R=null,U=null,W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,H=0,B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(B)[1]),z=H>=1):B.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),z=H>=2);let Y=null,Q={},le=i.getParameter(i.SCISSOR_BOX),we=i.getParameter(i.VIEWPORT),Z=new vt().fromArray(le),D=new vt().fromArray(we);function G(L,ne,$,me){let he=new Uint8Array(4),fe=i.createTexture();i.bindTexture(L,fe),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ie=0;Ie<$;Ie++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(ne,0,i.RGBA,1,1,me,0,i.RGBA,i.UNSIGNED_BYTE,he):i.texImage2D(ne+Ie,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,he);return fe}let se={};se[i.TEXTURE_2D]=G(i.TEXTURE_2D,i.TEXTURE_2D,1),se[i.TEXTURE_CUBE_MAP]=G(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[i.TEXTURE_2D_ARRAY]=G(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),se[i.TEXTURE_3D]=G(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),q(i.DEPTH_TEST),a.setFunc(ms),ht(!1),tt(jl),q(i.CULL_FACE),Qe(Wi);function q(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function ce(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function re(L,ne){return f[L]!==ne?(i.bindFramebuffer(L,ne),f[L]=ne,L===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=ne),L===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=ne),!0):!1}function ue(L,ne){let $=g,me=!1;if(L){$=d.get(ne),$===void 0&&($=[],d.set(ne,$));let he=L.textures;if($.length!==he.length||$[0]!==i.COLOR_ATTACHMENT0){for(let fe=0,Ie=he.length;fe<Ie;fe++)$[fe]=i.COLOR_ATTACHMENT0+fe;$.length=he.length,me=!0}}else $[0]!==i.BACK&&($[0]=i.BACK,me=!0);me&&i.drawBuffers($)}function Se(L){return M!==L?(i.useProgram(L),M=L,!0):!1}let Ae={[qi]:i.FUNC_ADD,[Qh]:i.FUNC_SUBTRACT,[e1]:i.FUNC_REVERSE_SUBTRACT};Ae[t1]=i.MIN,Ae[n1]=i.MAX;let Pe={[i1]:i.ZERO,[s1]:i.ONE,[r1]:i.SRC_COLOR,[Jl]:i.SRC_ALPHA,[u1]:i.SRC_ALPHA_SATURATE,[c1]:i.DST_COLOR,[o1]:i.DST_ALPHA,[a1]:i.ONE_MINUS_SRC_COLOR,[Zl]:i.ONE_MINUS_SRC_ALPHA,[h1]:i.ONE_MINUS_DST_COLOR,[l1]:i.ONE_MINUS_DST_ALPHA,[d1]:i.CONSTANT_COLOR,[f1]:i.ONE_MINUS_CONSTANT_COLOR,[p1]:i.CONSTANT_ALPHA,[m1]:i.ONE_MINUS_CONSTANT_ALPHA};function Qe(L,ne,$,me,he,fe,Ie,We,oe,De){if(L===Wi){m===!0&&(ce(i.BLEND),m=!1);return}if(m===!1&&(q(i.BLEND),m=!0),L!==$h){if(L!==p||De!==w){if((x!==qi||E!==qi)&&(i.blendEquation(i.FUNC_ADD),x=qi,E=qi),De)switch(L){case As:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _r:i.blendFunc(i.ONE,i.ONE);break;case Kl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Yl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Oe("WebGLState: Invalid blending: ",L);break}else switch(L){case As:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _r:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Kl:Oe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Yl:Oe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Oe("WebGLState: Invalid blending: ",L);break}_=null,v=null,A=null,b=null,y.set(0,0,0),I=0,p=L,w=De}return}he=he||ne,fe=fe||$,Ie=Ie||me,(ne!==x||he!==E)&&(i.blendEquationSeparate(Ae[ne],Ae[he]),x=ne,E=he),($!==_||me!==v||fe!==A||Ie!==b)&&(i.blendFuncSeparate(Pe[$],Pe[me],Pe[fe],Pe[Ie]),_=$,v=me,A=fe,b=Ie),(We.equals(y)===!1||oe!==I)&&(i.blendColor(We.r,We.g,We.b,oe),y.copy(We),I=oe),p=L,w=!1}function Je(L,ne){L.side===nn?ce(i.CULL_FACE):q(i.CULL_FACE);let $=L.side===tn;ne&&($=!$),ht($),L.blending===As&&L.transparent===!1?Qe(Wi):Qe(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let me=L.stencilWrite;o.setTest(me),me&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),dt(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?q(i.SAMPLE_ALPHA_TO_COVERAGE):ce(i.SAMPLE_ALPHA_TO_COVERAGE)}function ht(L){C!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),C=L)}function tt(L){L!==Yh?(q(i.CULL_FACE),L!==N&&(L===jl?i.cullFace(i.BACK):L===Jh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ce(i.CULL_FACE),N=L}function St(L){L!==O&&(z&&i.lineWidth(L),O=L)}function dt(L,ne,$){L?(q(i.POLYGON_OFFSET_FILL),(R!==ne||U!==$)&&(R=ne,U=$,a.getReversed()&&(ne=-ne,$=-$),i.polygonOffset(ne,$))):ce(i.POLYGON_OFFSET_FILL)}function yn(L){L?q(i.SCISSOR_TEST):ce(i.SCISSOR_TEST)}function Mn(L){L===void 0&&(L=i.TEXTURE0+W-1),Y!==L&&(i.activeTexture(L),Y=L)}function Sn(L,ne,$){$===void 0&&(Y===null?$=i.TEXTURE0+W-1:$=Y);let me=Q[$];me===void 0&&(me={type:void 0,texture:void 0},Q[$]=me),(me.type!==L||me.texture!==ne)&&(Y!==$&&(i.activeTexture($),Y=$),i.bindTexture(L,ne||se[L]),me.type=L,me.texture=ne)}function V(){let L=Q[Y];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function wn(){try{i.compressedTexImage2D(...arguments)}catch(L){Oe("WebGLState:",L)}}function ft(){try{i.compressedTexImage3D(...arguments)}catch(L){Oe("WebGLState:",L)}}function pt(){try{i.texSubImage2D(...arguments)}catch(L){Oe("WebGLState:",L)}}function ve(){try{i.texSubImage3D(...arguments)}catch(L){Oe("WebGLState:",L)}}function Rt(){try{i.compressedTexSubImage2D(...arguments)}catch(L){Oe("WebGLState:",L)}}function Fe(){try{i.compressedTexSubImage3D(...arguments)}catch(L){Oe("WebGLState:",L)}}function ze(){try{i.texStorage2D(...arguments)}catch(L){Oe("WebGLState:",L)}}function P(){try{i.texStorage3D(...arguments)}catch(L){Oe("WebGLState:",L)}}function S(){try{i.texImage2D(...arguments)}catch(L){Oe("WebGLState:",L)}}function j(){try{i.texImage3D(...arguments)}catch(L){Oe("WebGLState:",L)}}function ae(L){return u[L]!==void 0?u[L]:i.getParameter(L)}function ie(L,ne){u[L]!==ne&&(i.pixelStorei(L,ne),u[L]=ne)}function de(L){Z.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),Z.copy(L))}function be(L){D.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),D.copy(L))}function ee(L,ne){let $=c.get(ne);$===void 0&&($=new WeakMap,c.set(ne,$));let me=$.get(L);me===void 0&&(me=i.getUniformBlockIndex(ne,L.name),i.uniformBlockBinding(ne,me,me),$.set(L,me))}function te(L,ne,$){let he=c.get(ne).get(L);l[he]!==$&&(i.bindBufferBase(i.UNIFORM_BUFFER,he,$),l[he]=$)}function pe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},Y=null,Q={},f={},l={},d=new WeakMap,g=[],M=null,m=!1,p=null,x=null,_=null,v=null,E=null,A=null,b=null,y=new Ze(0,0,0),I=0,w=!1,C=null,N=null,O=null,R=null,U=null,Z.set(0,0,i.canvas.width,i.canvas.height),D.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:q,disable:ce,bindFramebuffer:re,drawBuffers:ue,useProgram:Se,setBlending:Qe,setMaterial:Je,setFlipSided:ht,setCullFace:tt,setLineWidth:St,setPolygonOffset:dt,setScissorTest:yn,activeTexture:Mn,bindTexture:Sn,unbindTexture:V,compressedTexImage2D:wn,compressedTexImage3D:ft,texImage2D:S,texImage3D:j,pixelStorei:ie,getParameter:ae,updateUBOMapping:ee,uniformBlockBinding:te,texStorage2D:ze,texStorage3D:P,texSubImage2D:pt,texSubImage3D:ve,compressedTexSubImage2D:Rt,compressedTexSubImage3D:Fe,scissor:de,viewport:be,reset:pe}}function um(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Le,h=new WeakMap,u=new Set,f,d=new WeakMap,g=new Set,M=new FinalizationRegistry(P=>g.delete(P)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(P,S){return m?new OffscreenCanvas(P,S):sr("canvas")}function x(P,S,j){let ae=1,ie=ze(P);if((ie.width>j||ie.height>j)&&(ae=j/Math.max(ie.width,ie.height)),ae<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let de=Math.floor(ae*ie.width),be=Math.floor(ae*ie.height);f===void 0&&(f=p(de,be));let ee=S?p(de,be):f;return ee.width=de,ee.height=be,ee.getContext("2d").drawImage(P,0,0,de,be),Ue("WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+de+"x"+be+")."),ee}else return"data"in P&&Ue("WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),P;return P}function _(P){return P.generateMipmaps}function v(P){i.generateMipmap(P)}function E(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(P,S,j,ae,ie,de=!1){if(P!==null){if(i[P]!==void 0)return i[P];Ue("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let be;ae&&(be=e.get("EXT_texture_norm16"),be||Ue("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ee=S;if(S===i.RED&&(j===i.FLOAT&&(ee=i.R32F),j===i.HALF_FLOAT&&(ee=i.R16F),j===i.UNSIGNED_BYTE&&(ee=i.R8),j===i.UNSIGNED_SHORT&&be&&(ee=be.R16_EXT),j===i.SHORT&&be&&(ee=be.R16_SNORM_EXT)),S===i.RED_INTEGER&&(j===i.UNSIGNED_BYTE&&(ee=i.R8UI),j===i.UNSIGNED_SHORT&&(ee=i.R16UI),j===i.UNSIGNED_INT&&(ee=i.R32UI),j===i.BYTE&&(ee=i.R8I),j===i.SHORT&&(ee=i.R16I),j===i.INT&&(ee=i.R32I)),S===i.RG&&(j===i.FLOAT&&(ee=i.RG32F),j===i.HALF_FLOAT&&(ee=i.RG16F),j===i.UNSIGNED_BYTE&&(ee=i.RG8),j===i.UNSIGNED_SHORT&&be&&(ee=be.RG16_EXT),j===i.SHORT&&be&&(ee=be.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(j===i.UNSIGNED_BYTE&&(ee=i.RG8UI),j===i.UNSIGNED_SHORT&&(ee=i.RG16UI),j===i.UNSIGNED_INT&&(ee=i.RG32UI),j===i.BYTE&&(ee=i.RG8I),j===i.SHORT&&(ee=i.RG16I),j===i.INT&&(ee=i.RG32I)),S===i.RGB_INTEGER&&(j===i.UNSIGNED_BYTE&&(ee=i.RGB8UI),j===i.UNSIGNED_SHORT&&(ee=i.RGB16UI),j===i.UNSIGNED_INT&&(ee=i.RGB32UI),j===i.BYTE&&(ee=i.RGB8I),j===i.SHORT&&(ee=i.RGB16I),j===i.INT&&(ee=i.RGB32I)),S===i.RGBA_INTEGER&&(j===i.UNSIGNED_BYTE&&(ee=i.RGBA8UI),j===i.UNSIGNED_SHORT&&(ee=i.RGBA16UI),j===i.UNSIGNED_INT&&(ee=i.RGBA32UI),j===i.BYTE&&(ee=i.RGBA8I),j===i.SHORT&&(ee=i.RGBA16I),j===i.INT&&(ee=i.RGBA32I)),S===i.RGB&&(j===i.UNSIGNED_SHORT&&be&&(ee=be.RGB16_EXT),j===i.SHORT&&be&&(ee=be.RGB16_SNORM_EXT),j===i.UNSIGNED_INT_5_9_9_9_REV&&(ee=i.RGB9_E5),j===i.UNSIGNED_INT_10F_11F_11F_REV&&(ee=i.R11F_G11F_B10F)),S===i.RGBA){let te=de?nr:Ye.getTransfer(ie);j===i.FLOAT&&(ee=i.RGBA32F),j===i.HALF_FLOAT&&(ee=i.RGBA16F),j===i.UNSIGNED_BYTE&&(ee=te===rt?i.SRGB8_ALPHA8:i.RGBA8),j===i.UNSIGNED_SHORT&&be&&(ee=be.RGBA16_EXT),j===i.SHORT&&be&&(ee=be.RGBA16_SNORM_EXT),j===i.UNSIGNED_SHORT_4_4_4_4&&(ee=i.RGBA4),j===i.UNSIGNED_SHORT_5_5_5_1&&(ee=i.RGB5_A1)}return(ee===i.R16F||ee===i.R32F||ee===i.RG16F||ee===i.RG32F||ee===i.RGBA16F||ee===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function b(P,S){let j;return P?S===null||S===hn||S===ji?j=i.DEPTH24_STENCIL8:S===un?j=i.DEPTH32F_STENCIL8:S===Rs&&(j=i.DEPTH24_STENCIL8,Ue("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===hn||S===ji?j=i.DEPTH_COMPONENT24:S===un?j=i.DEPTH_COMPONENT32F:S===Rs&&(j=i.DEPTH_COMPONENT16),j}function y(P,S){return _(P)===!0||P.isFramebufferTexture&&P.minFilter!==Ut&&P.minFilter!==At?Math.log2(Math.max(S.width,S.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?S.mipmaps.length:1}function I(P){let S=new WeakRef(P);n.get(P).__ref=S,g.add(S),M.register(P,S,S)}function w(P){let S=n.get(P).__ref;S!==void 0&&(g.delete(S),M.unregister(S))}function C(P){O(P.target)}function N(P){R(P.target)}function O(P){P.removeEventListener("dispose",C),w(P),W(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&u.delete(P)}function R(P){P.removeEventListener("dispose",N),w(P),H(P)}function U(){for(let P of g){let S=P.deref();S!==void 0&&(S.isRenderTarget===!0?R(S):O(S))}g.clear(),u.clear()}function W(P){let S=n.get(P);if(S.__webglInit===void 0)return;let j=P.source,ae=d.get(j);if(ae){let ie=ae[S.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&z(P),Object.keys(ae).length===0&&d.delete(j)}n.remove(P)}function z(P){let S=n.get(P);i.deleteTexture(S.__webglTexture);let j=P.source,ae=d.get(j);delete ae[S.__cacheKey],a.memory.textures--}function H(P){let S=n.get(P);S.__depthDisposeCallback&&S.__depthDisposeCallback();let j=P.depthTexture;if(j&&j.renderTarget===P&&O(j),P.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(S.__webglFramebuffer[ie]))for(let de=0;de<S.__webglFramebuffer[ie].length;de++)i.deleteFramebuffer(S.__webglFramebuffer[ie][de]);else i.deleteFramebuffer(S.__webglFramebuffer[ie]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[ie])}else{if(Array.isArray(S.__webglFramebuffer))for(let ie=0;ie<S.__webglFramebuffer.length;ie++)i.deleteFramebuffer(S.__webglFramebuffer[ie]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let ie=0;ie<S.__webglColorRenderbuffer.length;ie++)S.__webglColorRenderbuffer[ie]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[ie]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let ae=P.textures;for(let ie=0,de=ae.length;ie<de;ie++){let be=n.get(ae[ie]);be.__webglTexture&&(i.deleteTexture(be.__webglTexture),a.memory.textures--),n.remove(ae[ie])}n.remove(P)}let B=0;function Y(){B=0}function Q(){return B}function le(P){B=P}function we(){let P=B;return P>=s.maxTextures&&Ue("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),B+=1,P}function Z(P){let S=[];return S.push(P.wrapS),S.push(P.wrapT),S.push(P.wrapR||0),S.push(P.magFilter),S.push(P.minFilter),S.push(P.anisotropy),S.push(P.internalFormat),S.push(P.format),S.push(P.type),S.push(P.generateMipmaps),S.push(P.mipmapsAutoUpdate),S.push(P.premultiplyAlpha),S.push(P.flipY),S.push(P.unpackAlignment),S.push(P.colorSpace),S.join()}function D(P,S){let j=n.get(P);if(P.isVideoTexture&&Rt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&j.__version!==P.version){let ae=P.image;if(ae===null)Ue("WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)Ue("WebGLRenderer: Texture marked for update but image is incomplete");else{Je(j,P,S);return}}else P.isExternalTexture&&(j.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,j.__webglTexture,i.TEXTURE0+S)}function G(P,S){let j=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&j.__version!==P.version){Je(j,P,S);return}else P.isExternalTexture&&(j.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,j.__webglTexture,i.TEXTURE0+S)}function se(P,S){let j=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&j.__version!==P.version){Je(j,P,S);return}t.bindTexture(i.TEXTURE_3D,j.__webglTexture,i.TEXTURE0+S)}function q(P,S){let j=n.get(P);if(P.version>0&&j.__version!==P.version){ht(j,P,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture,i.TEXTURE0+S)}let ce={[Ra]:i.REPEAT,[Wn]:i.CLAMP_TO_EDGE,[Ca]:i.MIRRORED_REPEAT},re={[Ut]:i.NEAREST,[x1]:i.NEAREST_MIPMAP_NEAREST,[yr]:i.NEAREST_MIPMAP_LINEAR,[At]:i.LINEAR,[to]:i.LINEAR_MIPMAP_NEAREST,[Un]:i.LINEAR_MIPMAP_LINEAR},ue={[M1]:i.NEVER,[mc]:i.ALWAYS,[S1]:i.LESS,[Rr]:i.LEQUAL,[w1]:i.EQUAL,[pc]:i.GEQUAL,[T1]:i.GREATER,[A1]:i.NOTEQUAL};function Se(P,S){if(S.type===un&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===At||S.magFilter===to||S.magFilter===yr||S.magFilter===Un||S.minFilter===At||S.minFilter===to||S.minFilter===yr||S.minFilter===Un)&&Ue("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,ce[S.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,ce[S.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,ce[S.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,re[S.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,re[S.minFilter]),S.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,ue[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Ut||S.minFilter!==yr&&S.minFilter!==Un||S.type===un&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let j=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Ae(P,S){let j=!1;P.__webglInit===void 0&&(P.__webglInit=!0,S.addEventListener("dispose",C),I(S));let ae=S.source,ie=d.get(ae);ie===void 0&&(ie={},d.set(ae,ie));let de=Z(S);if(de!==P.__cacheKey){ie[de]===void 0&&(ie[de]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,j=!0),ie[de].usedTimes++;let be=ie[P.__cacheKey];be!==void 0&&(ie[P.__cacheKey].usedTimes--,be.usedTimes===0&&z(S)),P.__cacheKey=de,P.__webglTexture=ie[de].texture}return j}function Pe(P,S,j){return Math.floor(Math.floor(P/j)/S)}function Qe(P,S,j,ae){let de=P.updateRanges;if(de.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,j,ae,S.data);else{de.sort((L,ne)=>L.start-ne.start);let be=0;for(let L=1;L<de.length;L++){let ne=de[be],$=de[L],me=ne.start+ne.count,he=Pe($.start,S.width,4),fe=Pe(ne.start,S.width,4);$.start<=me+1&&he===fe&&Pe($.start+$.count-1,S.width,4)===he?ne.count=Math.max(ne.count,$.start+$.count-ne.start):(++be,de[be]=$)}de.length=be+1;let ee=t.getParameter(i.UNPACK_ROW_LENGTH),te=t.getParameter(i.UNPACK_SKIP_PIXELS),pe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let L=0,ne=de.length;L<ne;L++){let $=de[L],me=Math.floor($.start/4),he=Math.ceil($.count/4),fe=me%S.width,Ie=Math.floor(me/S.width),We=he,oe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,fe),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ie),t.texSubImage2D(i.TEXTURE_2D,0,fe,Ie,We,oe,j,ae,S.data)}P.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ee),t.pixelStorei(i.UNPACK_SKIP_PIXELS,te),t.pixelStorei(i.UNPACK_SKIP_ROWS,pe)}}function Je(P,S,j){let ae=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ae=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ae=i.TEXTURE_3D);let ie=Ae(P,S),de=S.source;t.bindTexture(ae,P.__webglTexture,i.TEXTURE0+j);let be=n.get(de);if(de.version!==be.__version||ie===!0){if(t.activeTexture(i.TEXTURE0+j),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let oe=Ye.getPrimaries(Ye.workingColorSpace),De=S.colorSpace===kn?null:Ye.getPrimaries(S.colorSpace),He=S.colorSpace===kn||oe===De?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,He)}t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let te=x(S.image,!1,s.maxTextureSize);te=Fe(S,te);let pe=r.convert(S.format,S.colorSpace),L=r.convert(S.type),ne=A(S.internalFormat,pe,L,S.normalized,S.colorSpace,S.isVideoTexture);Se(ae,S);let $,me=S.mipmaps,he=S.isVideoTexture!==!0,fe=be.__version===void 0||ie===!0,Ie=de.dataReady,We=y(S,te);if(S.isDepthTexture)ne=b(S.format===li,S.type),fe&&(he?t.texStorage2D(i.TEXTURE_2D,1,ne,te.width,te.height):t.texImage2D(i.TEXTURE_2D,0,ne,te.width,te.height,0,pe,L,null));else if(S.isDataTexture)if(me.length>0){he&&fe&&t.texStorage2D(i.TEXTURE_2D,We,ne,me[0].width,me[0].height);for(let oe=0,De=me.length;oe<De;oe++)$=me[oe],he?Ie&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,$.width,$.height,pe,L,$.data):t.texImage2D(i.TEXTURE_2D,oe,ne,$.width,$.height,0,pe,L,$.data);S.generateMipmaps=!1}else he?(fe&&t.texStorage2D(i.TEXTURE_2D,We,ne,te.width,te.height),Ie&&Qe(S,te,pe,L)):t.texImage2D(i.TEXTURE_2D,0,ne,te.width,te.height,0,pe,L,te.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){he&&fe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,We,ne,me[0].width,me[0].height,te.depth);for(let oe=0,De=me.length;oe<De;oe++)if($=me[oe],S.format!==rn)if(pe!==null)if(he){if(Ie)if(S.layerUpdates.size>0){let He=wc($.width,$.height,S.format,S.type);for(let _e of S.layerUpdates){let ot=$.data.subarray(_e*He/$.data.BYTES_PER_ELEMENT,(_e+1)*He/$.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,_e,$.width,$.height,1,pe,ot)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,0,$.width,$.height,te.depth,pe,$.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,oe,ne,$.width,$.height,te.depth,0,$.data,0,0);else Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else he?Ie&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,0,$.width,$.height,te.depth,pe,L,$.data):t.texImage3D(i.TEXTURE_2D_ARRAY,oe,ne,$.width,$.height,te.depth,0,pe,L,$.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{he&&fe&&t.texStorage2D(i.TEXTURE_2D,We,ne,me[0].width,me[0].height);for(let oe=0,De=me.length;oe<De;oe++)$=me[oe],S.format!==rn?pe!==null?he?Ie&&t.compressedTexSubImage2D(i.TEXTURE_2D,oe,0,0,$.width,$.height,pe,$.data):t.compressedTexImage2D(i.TEXTURE_2D,oe,ne,$.width,$.height,0,$.data):Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):he?Ie&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,$.width,$.height,pe,L,$.data):t.texImage2D(i.TEXTURE_2D,oe,ne,$.width,$.height,0,pe,L,$.data)}else if(S.isDataArrayTexture)if(he){if(fe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,We,ne,te.width,te.height,te.depth),Ie)if(S.layerUpdates.size>0){let oe=wc(te.width,te.height,S.format,S.type);for(let De of S.layerUpdates){let He=te.data.subarray(De*oe/te.data.BYTES_PER_ELEMENT,(De+1)*oe/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,De,te.width,te.height,1,pe,L,He)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,pe,L,te.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ne,te.width,te.height,te.depth,0,pe,L,te.data);else if(S.isData3DTexture)he?(fe&&t.texStorage3D(i.TEXTURE_3D,We,ne,te.width,te.height,te.depth),Ie&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,pe,L,te.data)):t.texImage3D(i.TEXTURE_3D,0,ne,te.width,te.height,te.depth,0,pe,L,te.data);else if(S.isFramebufferTexture){if(fe)if(he)t.texStorage2D(i.TEXTURE_2D,We,ne,te.width,te.height);else{let oe=te.width,De=te.height;for(let He=0;He<We;He++)t.texImage2D(i.TEXTURE_2D,He,ne,oe,De,0,pe,L,null),oe>>=1,De>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in i){let oe=i.canvas;if(oe.hasAttribute("layoutsubtree")||oe.setAttribute("layoutsubtree","true"),te.parentNode!==oe){oe.appendChild(te),u.add(S),oe.onpaint=De=>{let He=De.changedElements;for(let _e of u)He.includes(_e.image)&&(_e.needsUpdate=!0)},oe.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,te);else{let He=i.RGBA,_e=i.RGBA,ot=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,He,_e,ot,te)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(me.length>0){if(he&&fe){let oe=ze(me[0]);t.texStorage2D(i.TEXTURE_2D,We,ne,oe.width,oe.height)}for(let oe=0,De=me.length;oe<De;oe++)$=me[oe],he?Ie&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,pe,L,$):t.texImage2D(i.TEXTURE_2D,oe,ne,pe,L,$);S.generateMipmaps=!1}else if(he){if(fe){let oe=ze(te);t.texStorage2D(i.TEXTURE_2D,We,ne,oe.width,oe.height)}Ie&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,pe,L,te)}else t.texImage2D(i.TEXTURE_2D,0,ne,pe,L,te);_(S)&&S.mipmapsAutoUpdate===!0&&v(ae),be.__version=de.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function ht(P,S,j){if(S.image.length!==6)return;let ae=Ae(P,S),ie=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+j);let de=n.get(ie);if(ie.version!==de.__version||ae===!0){t.activeTexture(i.TEXTURE0+j);let be=Ye.getPrimaries(Ye.workingColorSpace),ee=S.colorSpace===kn?null:Ye.getPrimaries(S.colorSpace),te=S.colorSpace===kn||be===ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let pe=S.isCompressedTexture||S.image[0].isCompressedTexture,L=S.image[0]&&S.image[0].isDataTexture,ne=[];for(let _e=0;_e<6;_e++)!pe&&!L?ne[_e]=x(S.image[_e],!0,s.maxCubemapSize):ne[_e]=L?S.image[_e].image:S.image[_e],ne[_e]=Fe(S,ne[_e]);let $=ne[0],me=r.convert(S.format,S.colorSpace),he=r.convert(S.type),fe=A(S.internalFormat,me,he,S.normalized,S.colorSpace),Ie=S.isVideoTexture!==!0,We=de.__version===void 0||ae===!0,oe=ie.dataReady,De=y(S,$);Se(i.TEXTURE_CUBE_MAP,S);let He;if(S.isDepthTexture){if(fe=b(S.format===li,S.type),We)if(Ie)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,fe,$.width,$.height);else for(let _e=0;_e<6;_e++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,fe,$.width,$.height,0,me,he,null)}else if(pe){Ie&&We&&t.texStorage2D(i.TEXTURE_CUBE_MAP,De,fe,$.width,$.height);for(let _e=0;_e<6;_e++){He=ne[_e].mipmaps;for(let ot=0;ot<He.length;ot++){let Dt=He[ot];S.format!==rn?me!==null?Ie?oe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,ot,0,0,Dt.width,Dt.height,me,Dt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,ot,fe,Dt.width,Dt.height,0,Dt.data):Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ie?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,ot,0,0,Dt.width,Dt.height,me,he,Dt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,ot,fe,Dt.width,Dt.height,0,me,he,Dt.data)}}}else{if(He=S.mipmaps,Ie&&We){He.length>0&&De++;let _e=ze(ne[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,De,fe,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(L){Ie?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,ne[_e].width,ne[_e].height,me,he,ne[_e].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,fe,ne[_e].width,ne[_e].height,0,me,he,ne[_e].data);for(let ot=0;ot<He.length;ot++){let pi=He[ot].image[_e].image;Ie?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,ot+1,0,0,pi.width,pi.height,me,he,pi.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,ot+1,fe,pi.width,pi.height,0,me,he,pi.data)}}else{Ie?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,me,he,ne[_e]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,fe,me,he,ne[_e]);for(let ot=0;ot<He.length;ot++){let Dt=He[ot];Ie?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,ot+1,0,0,me,he,Dt.image[_e]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,ot+1,fe,me,he,Dt.image[_e])}}}_(S)&&S.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),de.__version=ie.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function tt(P,S,j,ae,ie,de){let be=r.convert(j.format,j.colorSpace),ee=r.convert(j.type),te=A(j.internalFormat,be,ee,j.normalized,j.colorSpace),pe=n.get(S),L=n.get(j);if(L.__renderTarget=S,!pe.__hasExternalTextures){let ne=Math.max(1,S.width>>de),$=Math.max(1,S.height>>de);ie===i.TEXTURE_3D||ie===i.TEXTURE_2D_ARRAY?t.texImage3D(ie,de,te,ne,$,S.depth,0,be,ee,null):t.texImage2D(ie,de,te,ne,$,0,be,ee,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),ve(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ae,ie,L.__webglTexture,0,pt(S)):(ie===i.TEXTURE_2D||ie>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ae,ie,L.__webglTexture,de),t.bindFramebuffer(i.FRAMEBUFFER,null)}function St(P,S,j){if(i.bindRenderbuffer(i.RENDERBUFFER,P),S.depthBuffer){let ae=S.depthTexture,ie=ae&&ae.isDepthTexture?ae.type:null,de=b(S.stencilBuffer,ie),be=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ve(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pt(S),de,S.width,S.height):j?i.renderbufferStorageMultisample(i.RENDERBUFFER,pt(S),de,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,de,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,be,i.RENDERBUFFER,P)}else{let ae=S.textures;for(let ie=0;ie<ae.length;ie++){let de=ae[ie],be=r.convert(de.format,de.colorSpace),ee=r.convert(de.type),te=A(de.internalFormat,be,ee,de.normalized,de.colorSpace);ve(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pt(S),te,S.width,S.height):j?i.renderbufferStorageMultisample(i.RENDERBUFFER,pt(S),te,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,te,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function dt(P,S,j){let ae=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ie=n.get(S.depthTexture);ie.__renderTarget=S;let de=ae?S.depthTexture.image[0]:S.depthTexture.image;(!ie.__webglTexture||de.width!==S.width||de.height!==S.height)&&(de.width=S.width,de.height=S.height,S.depthTexture.needsUpdate=!0),ae?q(S.depthTexture,0):D(S.depthTexture,0);let be=ie.__webglTexture,ee=pt(S),te=ae?i.TEXTURE_CUBE_MAP_POSITIVE_X+j:i.TEXTURE_2D,pe=S.depthTexture.format===li?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===ai)ve(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pe,te,be,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,pe,te,be,0);else if(S.depthTexture.format===li)ve(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pe,te,be,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,pe,te,be,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function yn(P){let S=n.get(P),j=P.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==P.depthTexture){let ae=P.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ae){let ie=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ae.removeEventListener("dispose",ie)};ae.addEventListener("dispose",ie),S.__depthDisposeCallback=ie}S.__boundDepthTexture=ae}if(P.depthTexture&&!S.__autoAllocateDepthBuffer)if(j)for(let ae=0;ae<6;ae++)dt(S.__webglFramebuffer[ae],P,ae);else P.texture.mipmaps.length>0?dt(S.__webglFramebuffer[0],P,0):dt(S.__webglFramebuffer,P,0);else if(j){S.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[ae]),S.__webglDepthbuffer[ae]===void 0)S.__webglDepthbuffer[ae]=i.createRenderbuffer(),St(S.__webglDepthbuffer[ae],P,!1);else{let ie=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=S.__webglDepthbuffer[ae];i.bindRenderbuffer(i.RENDERBUFFER,de),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,de)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),St(S.__webglDepthbuffer,P,!1);else{let ie=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,de),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,de)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Mn(P,S,j){let ae=n.get(P);S!==void 0&&tt(ae.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),j!==void 0&&yn(P)}function Sn(P){let S=P.texture,j=n.get(P),ae=n.get(S);P.addEventListener("dispose",N),I(P);let ie=P.textures,de=P.isWebGLCubeRenderTarget===!0,be=ie.length>1;if(be||(ae.__webglTexture===void 0&&(ae.__webglTexture=i.createTexture()),ae.__version=S.version,a.memory.textures++),de){j.__webglFramebuffer=[];for(let ee=0;ee<6;ee++)if(S.mipmaps.length>0){j.__webglFramebuffer[ee]=[];for(let te=0;te<S.mipmaps.length;te++)j.__webglFramebuffer[ee][te]=i.createFramebuffer()}else j.__webglFramebuffer[ee]=i.createFramebuffer()}else{if(S.mipmaps.length>0){j.__webglFramebuffer=[];for(let ee=0;ee<S.mipmaps.length;ee++)j.__webglFramebuffer[ee]=i.createFramebuffer()}else j.__webglFramebuffer=i.createFramebuffer();if(be)for(let ee=0,te=ie.length;ee<te;ee++){let pe=n.get(ie[ee]);pe.__webglTexture===void 0&&(pe.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&ve(P)===!1){j.__webglMultisampledFramebuffer=i.createFramebuffer(),j.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let ee=0;ee<ie.length;ee++){let te=ie[ee];j.__webglColorRenderbuffer[ee]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,j.__webglColorRenderbuffer[ee]);let pe=r.convert(te.format,te.colorSpace),L=r.convert(te.type),ne=A(te.internalFormat,pe,L,te.normalized,te.colorSpace,P.isXRRenderTarget===!0),$=pt(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,$,ne,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ee,i.RENDERBUFFER,j.__webglColorRenderbuffer[ee])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(j.__webglDepthRenderbuffer=i.createRenderbuffer(),St(j.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(de){t.bindTexture(i.TEXTURE_CUBE_MAP,ae.__webglTexture),Se(i.TEXTURE_CUBE_MAP,S);for(let ee=0;ee<6;ee++)if(S.mipmaps.length>0)for(let te=0;te<S.mipmaps.length;te++)tt(j.__webglFramebuffer[ee][te],P,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,te);else tt(j.__webglFramebuffer[ee],P,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0);_(S)?v(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}else if(be){for(let ee=0,te=ie.length;ee<te;ee++){let pe=ie[ee],L=n.get(pe),ne=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ne=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ne,L.__webglTexture),Se(ne,pe),tt(j.__webglFramebuffer,P,pe,i.COLOR_ATTACHMENT0+ee,ne,0),_(pe)&&v(ne)}t.unbindTexture()}else{let ee=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ee=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ee,ae.__webglTexture),Se(ee,S),S.mipmaps.length>0)for(let te=0;te<S.mipmaps.length;te++)tt(j.__webglFramebuffer[te],P,S,i.COLOR_ATTACHMENT0,ee,te);else tt(j.__webglFramebuffer,P,S,i.COLOR_ATTACHMENT0,ee,0);_(S)?v(ee):S.mipmaps.length>0&&i.texParameteri(ee,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&yn(P)}function V(P){let S=P.textures;for(let j=0,ae=S.length;j<ae;j++){let ie=S[j];if(_(ie)&&ie.mipmapsAutoUpdate===!0){let de=E(P),be=n.get(ie).__webglTexture;t.bindTexture(de,be),v(de),t.unbindTexture()}}}let wn=[];function ft(P){if(P.samples>0){if(ve(P)===!1){let S=P.textures,j=P.width,ae=P.height,ie=i.COLOR_BUFFER_BIT,de=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=n.get(P),ee=S.length>1;if(ee)for(let pe=0;pe<S.length;pe++)t.bindFramebuffer(i.FRAMEBUFFER,be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,be.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let pe=0;pe<S.length;pe++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ie|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ie|=i.STENCIL_BUFFER_BIT)),ee){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,be.__webglColorRenderbuffer[pe]);let L=n.get(S[pe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,L,0)}i.blitFramebuffer(0,0,j,ae,0,0,j,ae,ie,i.NEAREST),l===!0&&(wn.length=0,wn.push(i.COLOR_ATTACHMENT0+pe),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&wn.push(de),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,wn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ee)for(let pe=0;pe<S.length;pe++){t.bindFramebuffer(i.FRAMEBUFFER,be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,be.__webglColorRenderbuffer[pe]);let L=n.get(S[pe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,L,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let S=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function pt(P){return Math.min(s.maxSamples,P.samples)}function ve(P){let S=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Rt(P){let S=a.render.frame;h.get(P)!==S&&(h.set(P,S),P.update())}function Fe(P,S){let j=P.colorSpace,ae=P.format,ie=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||j!==tr&&j!==kn&&(Ye.getTransfer(j)===rt?(ae!==rn||ie!==sn)&&Ue("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Oe("WebGLTextures: Unsupported texture color space:",j)),S}function ze(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=we,this.resetTextureUnits=Y,this.getTextureUnits=Q,this.setTextureUnits=le,this.setTexture2D=D,this.setTexture2DArray=G,this.setTexture3D=se,this.setTextureCube=q,this.rebindTextures=Mn,this.setupRenderTarget=Sn,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=ft,this.setupDepthRenderbuffer=yn,this.setupFrameBufferTexture=tt,this.useMultisampledRTT=ve,this.dispose=U}function dm(i,e){function t(n,s=kn){let r,a=Ye.getTransfer(s);if(n===sn)return i.UNSIGNED_BYTE;if(n===io)return i.UNSIGNED_SHORT_4_4_4_4;if(n===so)return i.UNSIGNED_SHORT_5_5_5_1;if(n===cc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===hc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===oc)return i.BYTE;if(n===lc)return i.SHORT;if(n===Rs)return i.UNSIGNED_SHORT;if(n===no)return i.INT;if(n===hn)return i.UNSIGNED_INT;if(n===un)return i.FLOAT;if(n===On)return i.HALF_FLOAT;if(n===uc)return i.ALPHA;if(n===dc)return i.RGB;if(n===rn)return i.RGBA;if(n===ai)return i.DEPTH_COMPONENT;if(n===li)return i.DEPTH_STENCIL;if(n===ro)return i.RED;if(n===ao)return i.RED_INTEGER;if(n===Yn)return i.RG;if(n===oo)return i.RG_INTEGER;if(n===lo)return i.RGBA_INTEGER;if(n===Mr||n===Sr||n===wr||n===Tr)if(a===rt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Mr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Sr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Tr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Mr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Sr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===wr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Tr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===co||n===ho||n===uo||n===fo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===co)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ho)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===uo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===fo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===po||n===mo||n===go||n===bo||n===xo||n===Ar||n===vo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===po||n===mo)return a===rt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===go)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===bo)return r.COMPRESSED_R11_EAC;if(n===xo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ar)return r.COMPRESSED_RG11_EAC;if(n===vo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===_o||n===yo||n===Mo||n===So||n===wo||n===To||n===Ao||n===Eo||n===Ro||n===Co||n===Po||n===Io||n===Lo||n===Do)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===_o)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===yo)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Mo)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===So)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===wo)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===To)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ao)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Eo)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ro)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Co)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Po)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Io)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Lo)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Do)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===No||n===Fo||n===Uo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===No)return a===rt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Fo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Uo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Oo||n===ko||n===Er||n===Bo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Oo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ko)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Er)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Bo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ji?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var fm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,pm=`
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

}`,kc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new dr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ot({vertexShader:fm,fragmentShader:pm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new yt(new jn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Bc=class extends Dn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null,M=typeof XRWebGLBinding<"u",m=new kc,p={},x=t.getContextAttributes(),_=null,v=null,E=[],A=[],b=new Le,y=null,I=null,w=new zt;w.viewport=new vt;let C=new zt;C.viewport=new vt;let N=[w,C],O=new Za,R=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let D=E[Z];return D===void 0&&(D=new _s,E[Z]=D),D.getTargetRaySpace()},this.getControllerGrip=function(Z){let D=E[Z];return D===void 0&&(D=new _s,E[Z]=D),D.getGripSpace()},this.getHand=function(Z){let D=E[Z];return D===void 0&&(D=new _s,E[Z]=D),D.getHandSpace()};function W(Z){let D=A.indexOf(Z.inputSource);if(D===-1)return;let G=E[D];G!==void 0&&(G.update(Z.inputSource,Z.frame,c||a),G.dispatchEvent({type:Z.type,data:Z.inputSource}))}function z(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",H);for(let Z=0;Z<E.length;Z++){let D=A[Z];D!==null&&(A[Z]=null,E[Z].disconnect(D))}R=null,U=null,m.reset();for(let Z in p)delete p[Z];if(e.setRenderTarget(_),d=null,f=null,u=null,s=null,v=null,we.stop(),n.isPresenting=!1,e.setPixelRatio(y),e.setSize(b.width,b.height,!1),I!==null){let Z=I.camera;Z.fov=I.fov,Z.zoom=I.zoom,Z.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&Ue("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&Ue("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&M&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(_=e.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",z),s.addEventListener("inputsourceschange",H),x.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(b),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let G=null,se=null,q=null;x.depth&&(q=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,G=x.stencil?li:ai,se=x.stencil?ji:hn);let ce={colorFormat:t.RGBA8,depthFormat:q,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(ce),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new Gt(f.textureWidth,f.textureHeight,{format:rn,type:sn,depthTexture:new En(f.textureWidth,f.textureHeight,se,void 0,void 0,void 0,void 0,void 0,void 0,G),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let G={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,G),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new Gt(d.framebufferWidth,d.framebufferHeight,{format:rn,type:sn,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),we.setContext(s),we.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function H(Z){for(let D=0;D<Z.removed.length;D++){let G=Z.removed[D],se=A.indexOf(G);se>=0&&(A[se]=null,E[se].disconnect(G))}for(let D=0;D<Z.added.length;D++){let G=Z.added[D],se=A.indexOf(G);if(se===-1){for(let ce=0;ce<E.length;ce++)if(ce>=A.length){A.push(G),se=ce;break}else if(A[ce]===null){A[ce]=G,se=ce;break}if(se===-1)break}let q=E[se];q&&q.connect(G)}}function B(Z,D){D===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(D.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let D=Z.near,G=Z.far;m.texture!==null&&(m.depthNear>0&&(D=m.depthNear),m.depthFar>0&&(G=m.depthFar)),O.near=C.near=w.near=D,O.far=C.far=w.far=G,(R!==O.near||U!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),R=O.near,U=O.far),O.layers.mask=Z.layers.mask|6,w.layers.mask=O.layers.mask&-5,C.layers.mask=O.layers.mask&-3;let se=Z.parent,q=O.cameras;B(O,se);for(let ce=0;ce<q.length;ce++)B(q[ce],se);O.projectionMatrix.copy(w.projectionMatrix),O.projectionMatrixInverse.copy(w.projectionMatrixInverse),I===null&&Z.isPerspectiveCamera&&(I={camera:Z,fov:Z.fov,zoom:Z.zoom}),Y(Z,O,se)};function Y(Z,D,G){G===null?Z.matrix.copy(D.matrixWorld):(Z.matrix.copy(G.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(D.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(D.projectionMatrix),Z.projectionMatrixInverse.copy(D.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=bs*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Z){l=Z,f!==null&&(f.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(O)},this.getCameraTexture=function(Z){return p[Z]};let Q=null;function le(Z,D){if(h=D.getViewerPose(c||a),g=D,h!==null){let G=h.views;d!==null&&(e.setRenderTargetFramebuffer(v,d.framebuffer),e.setRenderTarget(v));let se=!1;G.length!==O.cameras.length&&(O.cameras.length=0,se=!0);for(let ue=0;ue<G.length;ue++){let Se=G[ue],Ae=null;if(d!==null)Ae=d.getViewport(Se);else{let Qe=u.getViewSubImage(f,Se);Ae=Qe.viewport,ue===0&&(e.setRenderTargetTextures(v,Qe.colorTexture,Qe.depthStencilTexture),e.setRenderTarget(v))}let Pe=N[ue];Pe===void 0&&(Pe=new zt,Pe.layers.enable(ue),Pe.viewport=new vt,N[ue]=Pe),Pe.matrix.fromArray(Se.transform.matrix),Pe.matrix.decompose(Pe.position,Pe.quaternion,Pe.scale),Pe.projectionMatrix.fromArray(Se.projectionMatrix),Pe.projectionMatrixInverse.copy(Pe.projectionMatrix).invert(),Pe.viewport.set(Ae.x,Ae.y,Ae.width,Ae.height),ue===0&&(O.matrix.copy(Pe.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),se===!0&&O.cameras.push(Pe)}let q=s.enabledFeatures;if(q&&q.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){u=n.getBinding();let ue=u.getDepthInformation(G[0]);ue&&ue.isValid&&ue.texture&&m.init(ue,s.renderState)}if(q&&q.includes("camera-access")&&M){e.state.unbindTexture(),u=n.getBinding();for(let ue=0;ue<G.length;ue++){let Se=G[ue].camera;if(Se){let Ae=p[Se];Ae||(Ae=new dr,p[Se]=Ae);let Pe=u.getCameraImage(Se);Ae.sourceTexture=Pe}}}}for(let G=0;G<E.length;G++){let se=A[G],q=E[G];se!==null&&q!==void 0&&q.update(se,D,c||a)}Q&&Q(Z,D),D.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:D}),g=null}let we=new ru;we.setAnimationLoop(le),this.setAnimationLoop=function(Z){Q=Z},this.dispose=function(){}}},mm=new Ve,mu=new ke;mu.set(-1,0,0,0,1,0,0,0,1);function gm(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,yc(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,x,_,v){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),M(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,x,_):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===tn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===tn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let x=e.get(p),_=x.envMap,v=x.envMapRotation;_&&(m.envMap.value=_,m.envMapRotation.value.setFromMatrix4(mm.makeRotationFromEuler(v)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(mu),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,x,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=_*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,x){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===tn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function M(m,p){let x=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function bm(i,e,t,n){let s={},r={};function a(x,_){let v=_.program;n.uniformBlockBinding(x,v,s[x.id])}function o(x,_){let v=s[x.id];v===void 0&&(g(x),v=l(x),s[x.id]=v,x.addEventListener("dispose",m));let E=_.program;n.updateUBOMapping(x,E);let A=e.render.frame;r[x.id]!==A&&(c(x),r[x.id]=A)}function l(x){let _=i.createBuffer(),v=x.__size,E=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,v,E),i.bindBuffer(i.UNIFORM_BUFFER,null),_}function c(x){let _=s[x.id],v=x.uniforms,E=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let A=0,b=v.length;A<b;A++){let y=v[A];if(Array.isArray(y))for(let I=0,w=y.length;I<w;I++)h(y[I],A,I,E);else h(y,A,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(x,_,v,E){if(f(x,_,v,E)===!0){let A=x.__offset,b=x.value;if(Array.isArray(b)){let y=0;for(let I=0;I<b.length;I++){let w=b[I],C=M(w,!0);u(w,x.__data,y),y+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else u(b,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,A,x.__data)}}function u(x,_,v){typeof x=="number"||typeof x=="boolean"?_[v]=x:x.isMatrix3?(_[v]=x.elements[0],_[v+1]=x.elements[1],_[v+2]=x.elements[2],_[v+3]=0,_[v+4]=x.elements[3],_[v+5]=x.elements[4],_[v+6]=x.elements[5],_[v+7]=0,_[v+8]=x.elements[6],_[v+9]=x.elements[7],_[v+10]=x.elements[8],_[v+11]=0):ArrayBuffer.isView(x)?_.set(x.subarray(0,_.length-v),v):x.toArray(_,v)}function f(x,_,v,E){let A=x.value,b=_+"_"+v;if(Array.isArray(A)){E[b]===void 0&&(E[b]=[]);let y=E[b],I=!1;for(let w=0;w<A.length;w++)d(A[w],y,w)===!0&&(I=!0);return I}return d(A,E,b)}function d(x,_,v){if(_[v]===void 0)return typeof x=="number"||typeof x=="boolean"?_[v]=x:ArrayBuffer.isView(x)?_[v]=x.slice():_[v]=x.clone(),!0;{let E=_[v];if(typeof x=="number"||typeof x=="boolean"){if(E!==x)return _[v]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(E.equals(x)===!1)return E.copy(x),!0}}return!1}function g(x){let _=x.uniforms,v=0,E=16;for(let b=0,y=_.length;b<y;b++){let I=Array.isArray(_[b])?_[b]:[_[b]];for(let w=0,C=I.length;w<C;w++){let N=I[w],O=Array.isArray(N.value)?N.value:[N.value],R=Array.isArray(_[b])||Array.isArray(N.value),U=v;for(let z=0,H=O.length;z<H;z++){let B=O[z],Y=M(B,R),Q=v%E,le=Q%Y.boundary,we=Q+le;v+=le,we!==0&&E-we<Y.storage&&(v+=E-we),z===0&&(U=v),v+=Y.storage}let W=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new W((v-U)/Float32Array.BYTES_PER_ELEMENT),N.__offset=U}}let A=v%E;return A>0&&(v+=E-A),x.__size=v,x.__cache={},this}function M(x,_){let v={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(v.boundary=4,v.storage=4):x.isVector2?(v.boundary=8,v.storage=8):x.isVector3||x.isColor?(v.boundary=16,v.storage=12):x.isVector4?(v.boundary=16,v.storage=16):x.isMatrix3?(v.boundary=16,v.storage=48):x.isMatrix4?(v.boundary=16,v.storage=64):x.isTexture?Ue("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(v.boundary=16,v.storage=x.byteLength):Ue("WebGLRenderer: Unsupported uniform value type.",x),_===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function m(x){let _=x.target;_.removeEventListener("dispose",m),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function p(){for(let x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:o,dispose:p}}var xm=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Jn=null;function vm(){return Jn===null&&(Jn=new Xn(xm,16,16,Yn,On),Jn.name="DFG_LUT",Jn.minFilter=At,Jn.magFilter=At,Jn.wrapS=Wn,Jn.wrapT=Wn,Jn.generateMipmaps=!1,Jn.needsUpdate=!0),Jn}var Ho=class{constructor(e={}){let{canvas:t=R1(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=sn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let M=d,m=new Set([lo,oo,ao]),p=new Set([sn,hn,Rs,ji,io,so]),x=new Uint32Array(4),_=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},E=null,A=null,b=[],y=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Kn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,C=!1,N=null,O=null,R=null,U=null;this._outputColorSpace=bn;let W=0,z=0,H=null,B=-1,Y=null,Q=new vt,le=new vt,we=null,Z=new Ze(0),D=0,G=t.width,se=t.height,q=1,ce=null,re=null,ue=new vt(0,0,G,se),Se=new vt(0,0,G,se),Ae=!1,Pe=new Fn,Qe=new Na,Je=!1,ht=!1,tt=new Ve,St=new k,dt=new vt,yn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Mn=!1;function Sn(){return H===null?q:1}let V=n;function wn(T,F){return t.getContext(T,F)}let ft,pt,ve,Rt,Fe,ze,P,S,j,ae,ie,de,be,ee,te,pe,L,ne,$,me,he,fe,Ie;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",De,!1),t.addEventListener("webglcontextrestored",He,!1),t.addEventListener("webglcontextcreationerror",_e,!1),V===null){let F="webgl2";if(V=wn(F,T),V===null)throw wn(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}We()}catch(T){throw t.removeEventListener("webglcontextlost",De,!1),t.removeEventListener("webglcontextrestored",He,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),Oe("WebGLRenderer: "+T.message),T}function We(){ft=new P2(V),ft.init(),he=new dm(V,ft),pt=new v2(V,ft,e,he),ve=new hm(V,ft),pt.reversedDepthBuffer&&f&&ve.buffers.depth.setReversed(!0),O=V.createFramebuffer(),R=V.createFramebuffer(),U=V.createFramebuffer(),Rt=new D2(V),Fe=new J3,ze=new um(V,ft,ve,Fe,pt,he,Rt),P=new C2(w),S=new Ff(V),fe=new b2(V,S),j=new I2(V,S,Rt,fe),ae=new F2(V,j,S,fe,Rt),ne=new N2(V,pt,ze),te=new _2(Fe),ie=new Y3(w,P,ft,pt,fe,te),de=new gm(w,Fe),be=new $3,ee=new sm(ft),L=new g2(w,P,ve,ae,g,l),pe=new cm(w,ae,pt),Ie=new bm(V,Rt,pt,ve),$=new x2(V,ft,Rt),me=new L2(V,ft,Rt),Rt.programs=ie.programs,w.capabilities=pt,w.extensions=ft,w.properties=Fe,w.renderLists=be,w.shadowMap=pe,w.state=ve,w.info=Rt}M!==sn&&(I=new O2(M,t.width,t.height,o,s,r));let oe=new Bc(w,V);this.xr=oe,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let T=ft.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=ft.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(T){T!==void 0&&(q=T,this.setSize(G,se,!1))},this.getSize=function(T){return T.set(G,se)},this.setSize=function(T,F,J=!0){if(oe.isPresenting){Ue("WebGLRenderer: Can't change size while VR device is presenting.");return}G=T,se=F,t.width=Math.floor(T*q),t.height=Math.floor(F*q),J===!0&&(t.style.width=T+"px",t.style.height=F+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,T,F)},this.getDrawingBufferSize=function(T){return T.set(G*q,se*q).floor()},this.setDrawingBufferSize=function(T,F,J){G=T,se=F,q=J,t.width=Math.floor(T*J),t.height=Math.floor(F*J),this.setViewport(0,0,T,F)},this.setEffects=function(T){if(M===sn){Oe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let F=0;F<T.length;F++)if(T[F].isOutputPass===!0){Ue("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(Q)},this.getViewport=function(T){return T.copy(ue)},this.setViewport=function(T,F,J,X){T.isVector4?ue.set(T.x,T.y,T.z,T.w):ue.set(T,F,J,X),ve.viewport(Q.copy(ue).multiplyScalar(Sn()).round())},this.getScissor=function(T){return T.copy(Se)},this.setScissor=function(T,F,J,X){T.isVector4?Se.set(T.x,T.y,T.z,T.w):Se.set(T,F,J,X),ve.scissor(le.copy(Se).multiplyScalar(Sn()).round())},this.getScissorTest=function(){return Ae},this.setScissorTest=function(T){ve.setScissorTest(Ae=T)},this.setOpaqueSort=function(T){ce=T},this.setTransparentSort=function(T){re=T},this.getClearColor=function(T){return T.copy(L.getClearColor())},this.setClearColor=function(){L.setClearColor(...arguments)},this.getClearAlpha=function(){return L.getClearAlpha()},this.setClearAlpha=function(){L.setClearAlpha(...arguments)},this.clear=function(T=!0,F=!0,J=!0){let X=0;if(T){let K=!1;if(H!==null){let xe=H.texture.format;K=m.has(xe)}if(K){let xe=H.texture.type,Te=p.has(xe),ge=L.getClearColor(),Me=L.getClearAlpha(),Ce=ge.r,Ge=ge.g,je=ge.b;Te?(x[0]=Ce,x[1]=Ge,x[2]=je,x[3]=Me,V.clearBufferuiv(V.COLOR,0,x)):(_[0]=Ce,_[1]=Ge,_[2]=je,_[3]=Me,V.clearBufferiv(V.COLOR,0,_))}else X|=V.COLOR_BUFFER_BIT}F&&(X|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(X|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&V.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),N=T},this.dispose=function(){t.removeEventListener("webglcontextlost",De,!1),t.removeEventListener("webglcontextrestored",He,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),L.dispose(),be.dispose(),ee.dispose(),ze.dispose(),Fe.dispose(),P.dispose(),ae.dispose(),j.dispose(),fe.dispose(),Ie.dispose(),ie.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",uh),oe.removeEventListener("sessionend",dh),Ni.stop()};function De(T){T.preventDefault(),bc("WebGLRenderer: Context Lost."),C=!0}function He(){bc("WebGLRenderer: Context Restored."),C=!1;let T=Rt.autoReset,F=pe.enabled,J=pe.autoUpdate,X=pe.needsUpdate,K=pe.type;We(),Rt.autoReset=T,pe.enabled=F,pe.autoUpdate=J,pe.needsUpdate=X,pe.type=K}function _e(T){Oe("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ot(T){let F=T.target;F.removeEventListener("dispose",ot),Dt(F)}function Dt(T){pi(T),Fe.remove(T)}function pi(T){let F=Fe.get(T).programs;F!==void 0&&(F.forEach(function(J){ie.releaseProgram(J)}),T.isShaderMaterial&&ie.releaseShaderCache(T))}this.renderBufferDirect=function(T,F,J,X,K,xe){F===null&&(F=yn);let Te=K.isMesh&&K.matrixWorld.determinantAffine()<0,ge=Nd(T,F,J,X,K);ve.setMaterial(X,Te);let Me=J.index,Ce=1;if(X.wireframe===!0){if(Me=j.getWireframeAttribute(J),Me===void 0)return;Ce=2}let Ge=J.drawRange,je=J.attributes.position,Ee=Ge.start*Ce,Ke=(Ge.start+Ge.count)*Ce;xe!==null&&(Ee=Math.max(Ee,xe.start*Ce),Ke=Math.min(Ke,(xe.start+xe.count)*Ce)),Me!==null?(Ee=Math.max(Ee,0),Ke=Math.min(Ke,Me.count)):je!=null&&(Ee=Math.max(Ee,0),Ke=Math.min(Ke,je.count));let wt=Ke-Ee;if(wt<0||wt===1/0)return;fe.setup(K,X,ge,J,Me);let ct,lt=$;if(Me!==null&&(ct=S.get(Me),lt=me,lt.setIndex(ct)),K.isMesh)X.wireframe===!0?(ve.setLineWidth(X.wireframeLinewidth*Sn()),lt.setMode(V.LINES)):lt.setMode(V.TRIANGLES);else if(K.isLine){let Xt=X.linewidth;Xt===void 0&&(Xt=1),ve.setLineWidth(Xt*Sn()),K.isLineSegments?lt.setMode(V.LINES):K.isLineLoop?lt.setMode(V.LINE_LOOP):lt.setMode(V.LINE_STRIP)}else K.isPoints?lt.setMode(V.POINTS):K.isSprite&&lt.setMode(V.TRIANGLES);if(K.isBatchedMesh)if(ft.get("WEBGL_multi_draw"))lt.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let Xt=K._multiDrawStarts,Re=K._multiDrawCounts,$t=K._multiDrawCount,nt=Me?S.get(Me).bytesPerElement:1,Fi=Fe.get(X).currentProgram.getUniforms();for(let jt=0;jt<$t;jt++)Fi.setValue(V,"_gl_DrawID",jt),lt.render(Xt[jt]/nt,Re[jt])}else if(K.isInstancedMesh)lt.renderInstances(Ee,wt,K.count);else if(J.isInstancedBufferGeometry){let Xt=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Re=Math.min(J.instanceCount,Xt);lt.renderInstances(Ee,wt,Re)}else lt.render(Ee,wt)};function hh(T,F,J,X){N!==null&&T.isNodeMaterial&&N.setObject(X,T),Je===!0&&te.setState(T,J,!1),T.transparent===!0&&T.side===nn&&T.forceSinglePass===!1?(T.side=tn,T.needsUpdate=!0,Ws(T,F,X),T.side=Ii,T.needsUpdate=!0,Ws(T,F,X),T.side=nn):Ws(T,F,X)}this.compile=function(T,F,J=null){J===null&&(J=T),N!==null&&N.renderStart(T,F,J),A=ee.get(J),A.init(F),y.push(A),J.traverseVisible(function(K){K.isLight&&K.layers.test(F.layers)&&(A.pushLight(K),K.castShadow&&A.pushShadow(K))}),T!==J&&T.traverseVisible(function(K){K.isLight&&K.layers.test(F.layers)&&(A.pushLight(K),K.castShadow&&A.pushShadow(K))}),A.setupLights(),N!==null&&N.updateLights(A.state.lightsArray),ht=this.localClippingEnabled,Je=te.init(this.clippingPlanes,ht),Je===!0&&te.setGlobalState(this.clippingPlanes,F),N!==null&&pe.render(A.state.shadowsArray,J,F);let X=new Set;return T.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let xe=K.material;if(xe)if(Array.isArray(xe))for(let Te=0;Te<xe.length;Te++){let ge=xe[Te];hh(ge,J,F,K),X.add(ge)}else hh(xe,J,F,K),X.add(xe)}),A=y.pop(),N!==null&&N.renderEnd(),X},this.compileAsync=function(T,F,J=null){let X=this.compile(T,F,J);return new Promise(K=>{function xe(){if(X.forEach(function(Te){let Me=Fe.get(Te).currentProgram;(Me===void 0||Me.isReady())&&X.delete(Te)}),X.size===0){K(T);return}setTimeout(xe,10)}ft.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(xe,10)})};let xl=null;function Ld(T){xl&&xl(T)}function uh(){Ni.stop()}function dh(){Ni.start()}let Ni=new ru;Ni.setAnimationLoop(Ld),typeof self<"u"&&Ni.setContext(self),this.setAnimationLoop=function(T){xl=T,oe.setAnimationLoop(T),T===null?Ni.stop():Ni.start()},oe.addEventListener("sessionstart",uh),oe.addEventListener("sessionend",dh),this.render=function(T,F){if(F!==void 0&&F.isCamera!==!0){Oe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;N!==null&&N.renderStart(T,F);let J=oe.enabled===!0&&oe.isPresenting===!0,X=I!==null&&(H===null||J)&&I.begin(w,H);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(F),F=oe.getCamera()),T.isScene===!0&&T.onBeforeRender(w,T,F,H),A=ee.get(T,y.length),A.init(F),A.state.textureUnits=ze.getTextureUnits(),y.push(A),tt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?Qe.setFromArrayCamera(F):Pe.setFromProjectionMatrix(tt,An,F.reversedDepth),ht=this.localClippingEnabled,Je=te.init(this.clippingPlanes,ht),E=be.get(T,b.length),E.init(),b.push(E),this.info.render.frame++,oe.enabled===!0&&oe.isPresenting===!0){let Te=w.xr.getDepthSensingMesh();Te!==null&&vl(Te,F,-1/0,w.sortObjects)}vl(T,F,0,w.sortObjects),E.finish(),N!==null&&N.updateLights(A.state.lightsArray),w.sortObjects===!0&&E.sort(ce,re),Mn=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,Mn&&L.addToRenderList(E,T),this.info.autoReset===!0&&this.info.reset(),Je===!0&&te.beginShadows();let K=A.state.shadowsArray;if(pe.render(K,T,F),Je===!0&&te.endShadows(),(X&&I.hasRenderPass())===!1){let Te=E.opaque,ge=E.transmissive;if(A.setupLights(),F.isArrayCamera){let Me=F.cameras;if(ge.length>0)for(let Ce=0,Ge=Me.length;Ce<Ge;Ce++){let je=Me[Ce];ph(Te,ge,T,je)}Mn&&L.render(T);for(let Ce=0,Ge=Me.length;Ce<Ge;Ce++){let je=Me[Ce];fh(E,T,je,je.viewport)}}else ge.length>0&&ph(Te,ge,T,F),Mn&&L.render(T),fh(E,T,F)}H!==null&&z===0&&(ze.updateMultisampleRenderTarget(H),ze.updateRenderTargetMipmap(H)),X&&I.end(w),T.isScene===!0&&T.onAfterRender(w,T,F),fe.resetDefaultState(),B=-1,Y=null,y.pop(),y.length>0?(A=y[y.length-1],ze.setTextureUnits(A.state.textureUnits),Je===!0&&te.setGlobalState(w.clippingPlanes,A.state.camera)):A=null,b.pop(),b.length>0?E=b[b.length-1]:E=null,N!==null&&N.renderEnd()};function vl(T,F,J,X){if(T.visible===!1)return;if(T.layers.test(F.layers)){if(T.isGroup)J=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(F);else if(T.isLight)A.pushLight(T),T.castShadow&&A.pushShadow(T);else if(T.isSprite){let Te=F.isArrayCamera?Qe:Pe;if(!T.frustumCulled||T.intersectsFrustum(Te)){X&&dt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(tt);let ge=ae.update(T),Me=T.material;Me.visible&&E.push(T,ge,Me,J,dt.z,null,F)}}else if(T.isMesh||T.isLine||T.isPoints){let Te=F.isArrayCamera?Qe:Pe;if(!T.frustumCulled||T.intersectsFrustum(Te)){let ge=ae.update(T),Me=T.material;if(X&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),dt.copy(T.boundingSphere.center)):(ge.boundingSphere===null&&ge.computeBoundingSphere(),dt.copy(ge.boundingSphere.center)),dt.applyMatrix4(T.matrixWorld).applyMatrix4(tt)),Array.isArray(Me)){let Ce=ge.groups;for(let Ge=0,je=Ce.length;Ge<je;Ge++){let Ee=Ce[Ge],Ke=Me[Ee.materialIndex];Ke&&Ke.visible&&E.push(T,ge,Ke,J,dt.z,Ee,F)}}else Me.visible&&E.push(T,ge,Me,J,dt.z,null,F)}}}let xe=T.children;for(let Te=0,ge=xe.length;Te<ge;Te++)vl(xe[Te],F,J,X)}function fh(T,F,J,X){let{opaque:K,transmissive:xe,transparent:Te}=T;A.setupLightsView(J),Je===!0&&te.setGlobalState(w.clippingPlanes,J),X&&ve.viewport(Q.copy(X)),K.length>0&&Yr(K,F,J),xe.length>0&&Yr(xe,F,J),Te.length>0&&Yr(Te,F,J),ve.buffers.depth.setTest(!0),ve.buffers.depth.setMask(!0),ve.buffers.color.setMask(!0),ve.setPolygonOffset(!1)}function ph(T,F,J,X){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[X.id]===void 0){let Ee=ft.has("EXT_color_buffer_half_float")||ft.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[X.id]=new Gt(1,1,{generateMipmaps:!0,type:Ee?On:sn,minFilter:Un,samples:Math.max(4,pt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ye.workingColorSpace})}let xe=A.state.transmissionRenderTarget[X.id],Te=X.viewport||Q;xe.setSize(Te.z*w.transmissionResolutionScale,Te.w*w.transmissionResolutionScale);let ge=w.getRenderTarget(),Me=w.getActiveCubeFace(),Ce=w.getActiveMipmapLevel();w.setRenderTarget(xe),w.getClearColor(Z),D=w.getClearAlpha(),D<1&&w.setClearColor(16777215,.5),w.clear(),Mn&&L.render(J);let Ge=w.toneMapping;w.toneMapping=Kn;let je=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),A.setupLightsView(X),Je===!0&&te.setGlobalState(w.clippingPlanes,X),Yr(T,J,X),ze.updateMultisampleRenderTarget(xe),ze.updateRenderTargetMipmap(xe),ft.has("WEBGL_multisampled_render_to_texture")===!1){let Ee=!1;for(let Ke=0,wt=F.length;Ke<wt;Ke++){let ct=F[Ke],{object:lt,geometry:Xt,material:Re,group:$t}=ct;if(Re.side===nn&&lt.layers.test(X.layers)){let nt=Re.side;Re.side=tn,Re.needsUpdate=!0,mh(lt,J,X,Xt,Re,$t),Re.side=nt,Re.needsUpdate=!0,Ee=!0}}Ee===!0&&(ze.updateMultisampleRenderTarget(xe),ze.updateRenderTargetMipmap(xe))}w.setRenderTarget(ge,Me,Ce),w.setClearColor(Z,D),je!==void 0&&(X.viewport=je),w.toneMapping=Ge}function Yr(T,F,J){let X=F.isScene===!0?F.overrideMaterial:null;for(let K=0,xe=T.length;K<xe;K++){let Te=T[K],{object:ge,geometry:Me,group:Ce}=Te,Ge=Te.material;Ge.allowOverride===!0&&X!==null&&(Ge=X),ge.layers.test(J.layers)&&mh(ge,F,J,Me,Ge,Ce)}}function mh(T,F,J,X,K,xe){N!==null&&K.isNodeMaterial&&N.setObject(T,K),T.onBeforeRender(w,F,J,X,K,xe),T.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),K.onBeforeRender(w,F,J,X,T,xe),K.transparent===!0&&K.side===nn&&K.forceSinglePass===!1?(K.side=tn,K.needsUpdate=!0,w.renderBufferDirect(J,F,X,K,T,xe),K.side=Ii,K.needsUpdate=!0,w.renderBufferDirect(J,F,X,K,T,xe),K.side=nn):w.renderBufferDirect(J,F,X,K,T,xe),T.onAfterRender(w,F,J,X,K,xe)}function gh(T){let F=0;for(let J of T)J.texture!==null&&F++;return F}function Ws(T,F,J){F.isScene!==!0&&(F=yn);let X=Fe.get(T),K=A.state.lights,xe=A.state.shadowsArray,Te=K.state.version,ge=ie.getParameters(T,K.state,xe,F,J,A.state.lightProbeGridArray),Me=ie.getProgramCacheKey(ge),Ce=X.programs;X.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?F.environment:null,X.fog=F.fog;let Ge=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;X.envMap=P.get(T.envMap||X.environment,Ge),X.envMapRotation=X.environment!==null&&T.envMap===null?F.environmentRotation:T.envMapRotation,Ce===void 0&&(T.addEventListener("dispose",ot),Ce=new Map,X.programs=Ce,X.programVariants=new Map);let je=Ce.get(Me);if(je!==void 0){if(X.currentProgram===je&&X.lightsStateVersion===Te)return xh(T,ge),je}else ge.uniforms=ie.getUniforms(T),N!==null&&T.isNodeMaterial&&N.build(T,J,ge),T.onBeforeCompile(ge,w),je=ie.acquireProgram(ge,Me),Ce.set(Me,je),X.uniforms=ge.uniforms;let Ee=X.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ee.clippingPlanes=te.uniform),xh(T,ge),X.needsLights=Ud(T),X.lightsStateVersion=Te,X.needsLights&&(Ee.ambientLightColor.value=K.state.ambient,Ee.lightProbe.value=K.state.probe,Ee.sunLights.value=K.state.sun,Ee.sunLightShadows.value=K.state.sunShadow,Ee.directionalLights.value=K.state.directional,Ee.directionalLightShadows.value=K.state.directionalShadow,Ee.spotLights.value=K.state.spot,Ee.spotLightShadows.value=K.state.spotShadow,Ee.rectAreaLights.value=K.state.rectArea,Ee.ltc_1.value=K.state.rectAreaLTC1,Ee.ltc_2.value=K.state.rectAreaLTC2,Ee.pointLights.value=K.state.point,Ee.pointLightShadows.value=K.state.pointShadow,Ee.hemisphereLights.value=K.state.hemi,Ee.sunShadowMatrix.value=K.state.sunShadowMatrix,Ee.sunShadowCascade.value=K.state.sunShadowCascade,Ee.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Ee.spotLightMatrix.value=K.state.spotLightMatrix,Ee.spotLightMap.value=K.state.spotLightMap,Ee.pointShadowMatrix.value=K.state.pointShadowMatrix),X.numLightProbeGrids=gh(A.state.lightProbeGridArray),X.currentProgram=je,X.uniformsList=null,je}function Dd(T,F,J,X,K){let xe=Fe.get(T),Te=xe.currentProgram.id+","+X+","+K,ge=xe.programVariants.get(Te);return ge===void 0?(ge=Ws(T,F,J),xe.programVariants.set(Te,ge)):(xe.currentProgram=ge,xe.uniformsList=null,xe.outputColorSpace=X,xe.toneMapping=K),ge}function bh(T){if(T.uniformsList===null){let F=T.currentProgram.getUniforms();T.uniformsList=Is.seqWithValue(F.seq,T.uniforms)}return T.uniformsList}function xh(T,F){let J=Fe.get(T);J.outputColorSpace=F.outputColorSpace,J.batching=F.batching,J.batchingColor=F.batchingColor,J.instancing=F.instancing,J.instancingColor=F.instancingColor,J.instancingMorph=F.instancingMorph,J.skinning=F.skinning,J.morphTargets=F.morphTargets,J.morphNormals=F.morphNormals,J.morphColors=F.morphColors,J.morphTargetsCount=F.morphTargetsCount,J.numClippingPlanes=F.numClippingPlanes,J.numIntersection=F.numClipIntersection,J.vertexAlphas=F.vertexAlphas,J.vertexTangents=F.vertexTangents,J.toneMapping=F.toneMapping}function Nd(T,F,J,X,K){F.isScene!==!0&&(F=yn),ze.resetTextureUnits();let xe=F.fog,Te=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?F.environment:null,ge=H===null?w.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:Ye.workingColorSpace,Me=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,Ce=P.get(X.envMap||Te,Me),Ge=X.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,je=!!J.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Ee=!!J.morphAttributes.position,Ke=!!J.morphAttributes.normal,wt=!!J.morphAttributes.color,ct=Kn;X.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(ct=w.toneMapping);let lt=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Xt=lt!==void 0?lt.length:0,Re=Fe.get(X),$t=A.state.lights;if(Je===!0&&(ht===!0||T!==Y)){let bt=T===Y&&X.id===B;te.setState(X,T,bt)}let nt=!1,Fi=!1;X.version===Re.__version?Re.needsLights&&Re.lightsStateVersion!==$t.state.version||K.isBatchedMesh&&Re.batching===!1||!K.isBatchedMesh&&Re.batching===!0||K.isBatchedMesh&&Re.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&Re.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&Re.instancing===!1||!K.isInstancedMesh&&Re.instancing===!0||K.isSkinnedMesh&&Re.skinning===!1||!K.isSkinnedMesh&&Re.skinning===!0||K.isInstancedMesh&&Re.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Re.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Re.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Re.instancingMorph===!1&&K.morphTexture!==null||Re.envMap!==Ce||X.fog===!0&&Re.fog!==xe||Re.numClippingPlanes!==void 0&&(Re.numClippingPlanes!==te.numPlanes||Re.numIntersection!==te.numIntersection)||Re.vertexAlphas!==Ge||Re.vertexTangents!==je||Re.morphTargets!==Ee||Re.morphNormals!==Ke||Re.morphColors!==wt||Re.morphTargetsCount!==Xt||Re.numLightProbeGrids!==gh(A.state.lightProbeGridArray)?nt=!0:(Re.outputColorSpace!==ge||Re.toneMapping!==ct)&&(Fi=!0):(nt=!0,Re.__version=X.version);let jt=Re.currentProgram;(nt===!0||Fi===!0)&&(jt=Fi===!0?Dd(X,F,K,ge,ct):Ws(X,F,K),N&&X.isNodeMaterial&&N.onUpdateProgram(X,jt,Re));let Jr=!1,mi=!1,Ui=!1,et=jt.getUniforms(),Bt=Re.uniforms;if(ve.useProgram(jt.program)&&(Jr=!0,mi=!0,Ui=!0),X.id!==B&&(B=X.id,mi=!0),Jr||Y!==T){ve.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),et.setValue(V,"projectionMatrix",T.projectionMatrix),et.setValue(V,"viewMatrix",T.matrixWorldInverse);let Nt=et.map.cameraPosition;Nt!==void 0&&Nt.setValue(V,St.setFromMatrixPosition(T.matrixWorld)),pt.logarithmicDepthBuffer&&et.setValue(V,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&et.setValue(V,"isOrthographic",T.isOrthographicCamera===!0),Y!==T&&(Y=T,mi=!0,Ui=!0)}if(Re.needsLights&&($t.state.sunShadowMap.length>0&&et.setValue(V,"sunShadowMap",$t.state.sunShadowMap,ze),$t.state.directionalShadowMap.length>0&&et.setValue(V,"directionalShadowMap",$t.state.directionalShadowMap,ze),$t.state.spotShadowMap.length>0&&et.setValue(V,"spotShadowMap",$t.state.spotShadowMap,ze),$t.state.pointShadowMap.length>0&&et.setValue(V,"pointShadowMap",$t.state.pointShadowMap,ze)),K.isSkinnedMesh){et.setOptional(V,K,"bindMatrix"),et.setOptional(V,K,"bindMatrixInverse");let bt=K.skeleton;bt&&(bt.boneTexture===null&&bt.computeBoneTexture(),et.setValue(V,"boneTexture",bt.boneTexture,ze))}K.isBatchedMesh&&(et.setOptional(V,K,"batchingTexture"),et.setValue(V,"batchingTexture",K._matricesTexture,ze),et.setOptional(V,K,"batchingIdTexture"),et.setValue(V,"batchingIdTexture",K._indirectTexture,ze),et.setOptional(V,K,"batchingColorTexture"),K._colorsTexture!==null&&et.setValue(V,"batchingColorTexture",K._colorsTexture,ze));let Cn=J.morphAttributes;if((Cn.position!==void 0||Cn.normal!==void 0||Cn.color!==void 0)&&ne.update(K,J,jt),(mi||Re.receiveShadow!==K.receiveShadow)&&(Re.receiveShadow=K.receiveShadow,et.setValue(V,"receiveShadow",K.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&F.environment!==null&&(Bt.envMapIntensity.value=F.environmentIntensity),Bt.dfgLUT!==void 0&&(Bt.dfgLUT.value=vm()),mi){if(et.setValue(V,"toneMappingExposure",w.toneMappingExposure),Re.needsLights&&Fd(Bt,Ui),xe&&X.fog===!0&&de.refreshFogUniforms(Bt,xe),de.refreshMaterialUniforms(Bt,X,q,se,A.state.transmissionRenderTarget[T.id]),Re.needsLights&&Re.numLightProbeGrids>0){let bt=v,Nt=0;for(let Qn of A.state.lightProbeGridArray)Qn.texture!==null&&(bt.textures[Nt]=Qn.texture,bt.min[Nt]=Qn.boundingBox.min,bt.max[Nt]=Qn.boundingBox.max,bt.resolution[Nt]=Qn.resolution,Nt++);for(let Qn in bt)bt[Qn].length=Nt;Bt.probesSH.value=bt.textures,Bt.probesMin.value=bt.min,Bt.probesMax.value=bt.max,Bt.probesResolution.value=bt.resolution}Is.upload(V,bh(Re),Bt,ze)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Is.upload(V,bh(Re),Bt,ze),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&et.setValue(V,"center",K.center),et.setValue(V,"modelViewMatrix",K.modelViewMatrix),et.setValue(V,"normalMatrix",K.normalMatrix),et.setValue(V,"modelMatrix",K.matrixWorld),X.uniformsGroups!==void 0){let bt=X.uniformsGroups;for(let Nt=0,Qn=bt.length;Nt<Qn;Nt++){let _h=bt[Nt];Ie.update(_h,jt),Ie.bind(_h,jt)}}return jt}function Fd(T,F){T.ambientLightColor.needsUpdate=F,T.lightProbe.needsUpdate=F,T.sunLights.needsUpdate=F,T.sunLightShadows.needsUpdate=F,T.directionalLights.needsUpdate=F,T.directionalLightShadows.needsUpdate=F,T.pointLights.needsUpdate=F,T.pointLightShadows.needsUpdate=F,T.spotLights.needsUpdate=F,T.spotLightShadows.needsUpdate=F,T.rectAreaLights.needsUpdate=F,T.hemisphereLights.needsUpdate=F}function Ud(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(T,F,J){let X=Fe.get(T);X.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),Fe.get(T.texture).__webglTexture=F,Fe.get(T.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:J,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,F){let J=Fe.get(T);J.__webglFramebuffer=F,J.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(T,F=0,J=0){H=T,W=F,z=J;let X=null,K=!1,xe=!1;if(T){let ge=Fe.get(T);if(ge.__useDefaultFramebuffer!==void 0){ve.bindFramebuffer(V.FRAMEBUFFER,ge.__webglFramebuffer),Q.copy(T.viewport),le.copy(T.scissor),we=T.scissorTest,ve.viewport(Q),ve.scissor(le),ve.setScissorTest(we),B=-1;return}else if(ge.__webglFramebuffer===void 0)ze.setupRenderTarget(T);else if(ge.__hasExternalTextures)ze.rebindTextures(T,Fe.get(T.texture).__webglTexture,Fe.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Ge=T.depthTexture;if(ge.__boundDepthTexture!==Ge){if(Ge!==null&&Fe.has(Ge)&&(T.width!==Ge.image.width||T.height!==Ge.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ze.setupDepthRenderbuffer(T)}}let Me=T.texture;(Me.isData3DTexture||Me.isDataArrayTexture||Me.isCompressedArrayTexture)&&(xe=!0);let Ce=Fe.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ce[F])?X=Ce[F][J]:X=Ce[F],K=!0):T.samples>0&&ze.useMultisampledRTT(T)===!1?X=Fe.get(T).__webglMultisampledFramebuffer:Array.isArray(Ce)?X=Ce[J]:X=Ce,Q.copy(T.viewport),le.copy(T.scissor),we=T.scissorTest}else Q.copy(ue).multiplyScalar(q).floor(),le.copy(Se).multiplyScalar(q).floor(),we=Ae;if(J!==0&&(X=O),ve.bindFramebuffer(V.FRAMEBUFFER,X)&&ve.drawBuffers(T,X),ve.viewport(Q),ve.scissor(le),ve.setScissorTest(we),K){let ge=Fe.get(T.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+F,ge.__webglTexture,J)}else if(xe){let ge=F;for(let Me=0;Me<T.textures.length;Me++){let Ce=Fe.get(T.textures[Me]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+Me,Ce.__webglTexture,J,ge)}}else if(T!==null&&J!==0){let ge=Fe.get(T.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,ge.__webglTexture,J)}B=-1};function vh(T){let F=Fe.get(T);return(F.__readFormat!==T.format||F.__readType!==T.type)&&(F.__readFormat=T.format,F.__readType=T.type,F.__formatReadable=pt.textureFormatReadable(T.format),F.__typeReadable=pt.textureTypeReadable(T.type)),F}this.readRenderTargetPixels=function(T,F,J,X,K,xe,Te,ge=0){if(!(T&&T.isWebGLRenderTarget)){Oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=Fe.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Te!==void 0&&(Me=Me[Te],Array.isArray(Me)&&(Me=Me[0])),Me){ve.bindFramebuffer(V.FRAMEBUFFER,Me);try{let Ce=T.textures[ge],Ge=Ce.format,je=Ce.type;T.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+ge);let Ee=vh(Ce);if(Ee.__formatReadable===!1){Oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ee.__typeReadable===!1){Oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=T.width-X&&J>=0&&J<=T.height-K&&V.readPixels(F,J,X,K,he.convert(Ge),he.convert(je),xe)}finally{let Ce=H!==null?Fe.get(H).__webglFramebuffer:null;ve.bindFramebuffer(V.FRAMEBUFFER,Ce)}}},this.readRenderTargetPixelsAsync=async function(T,F,J,X,K,xe,Te,ge=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=Fe.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Te!==void 0&&(Me=Me[Te],Array.isArray(Me)&&(Me=Me[0])),Me)if(F>=0&&F<=T.width-X&&J>=0&&J<=T.height-K){ve.bindFramebuffer(V.FRAMEBUFFER,Me);let Ce=T.textures[ge],Ge=Ce.format,je=Ce.type;T.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+ge);let Ee=vh(Ce);if(Ee.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ee.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ke=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,Ke),V.bufferData(V.PIXEL_PACK_BUFFER,xe.byteLength,V.STREAM_READ),V.readPixels(F,J,X,K,he.convert(Ge),he.convert(je),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null);let wt=H!==null?Fe.get(H).__webglFramebuffer:null;ve.bindFramebuffer(V.FRAMEBUFFER,wt);let ct=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await P1(V,ct,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,Ke),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,xe),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(Ke),V.deleteSync(ct),xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,F=null,J=0){let X=Math.pow(2,-J),K=Math.floor(T.image.width*X),xe=Math.floor(T.image.height*X),Te=F!==null?F.x:0,ge=F!==null?F.y:0;ze.setTexture2D(T,0),V.copyTexSubImage2D(V.TEXTURE_2D,J,0,0,Te,ge,K,xe),ve.unbindTexture()},this.copyTextureToTexture=function(T,F,J=null,X=null,K=0,xe=0){let Te,ge,Me,Ce,Ge,je,Ee,Ke,wt,ct=T.isCompressedTexture?T.mipmaps[xe]:T.image;if(J!==null)Te=J.max.x-J.min.x,ge=J.max.y-J.min.y,Me=J.isBox3?J.max.z-J.min.z:1,Ce=J.min.x,Ge=J.min.y,je=J.isBox3?J.min.z:0;else{let et=Math.pow(2,-K);Te=Math.floor(ct.width*et),ge=Math.floor(ct.height*et),T.isDataArrayTexture?Me=ct.depth:T.isData3DTexture?Me=Math.floor(ct.depth*et):Me=1,Ce=0,Ge=0,je=0}X!==null?(Ee=X.x,Ke=X.y,wt=X.z):(Ee=0,Ke=0,wt=0);let lt=he.convert(F.format),Xt=he.convert(F.type),Re;F.isData3DTexture?(ze.setTexture3D(F,0),Re=V.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(ze.setTexture2DArray(F,0),Re=V.TEXTURE_2D_ARRAY):(ze.setTexture2D(F,0),Re=V.TEXTURE_2D),ve.activeTexture(V.TEXTURE0),ve.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,F.flipY),ve.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),ve.pixelStorei(V.UNPACK_ALIGNMENT,F.unpackAlignment);let $t=ve.getParameter(V.UNPACK_ROW_LENGTH),nt=ve.getParameter(V.UNPACK_IMAGE_HEIGHT),Fi=ve.getParameter(V.UNPACK_SKIP_PIXELS),jt=ve.getParameter(V.UNPACK_SKIP_ROWS),Jr=ve.getParameter(V.UNPACK_SKIP_IMAGES);ve.pixelStorei(V.UNPACK_ROW_LENGTH,ct.width),ve.pixelStorei(V.UNPACK_IMAGE_HEIGHT,ct.height),ve.pixelStorei(V.UNPACK_SKIP_PIXELS,Ce),ve.pixelStorei(V.UNPACK_SKIP_ROWS,Ge),ve.pixelStorei(V.UNPACK_SKIP_IMAGES,je);let mi=T.isDataArrayTexture||T.isData3DTexture,Ui=F.isDataArrayTexture||F.isData3DTexture;if(T.isDepthTexture){let et=Fe.get(T),Bt=Fe.get(F),Cn=Fe.get(et.__renderTarget),bt=Fe.get(Bt.__renderTarget);ve.bindFramebuffer(V.READ_FRAMEBUFFER,Cn.__webglFramebuffer),ve.bindFramebuffer(V.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let Nt=0;Nt<Me;Nt++)mi&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Fe.get(T).__webglTexture,K,je+Nt),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Fe.get(F).__webglTexture,xe,wt+Nt)),V.blitFramebuffer(Ce,Ge,Ce+Te,Ge+ge,Ee,Ke,Ee+Te,Ke+ge,V.DEPTH_BUFFER_BIT,V.NEAREST);ve.bindFramebuffer(V.READ_FRAMEBUFFER,null),ve.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(K!==0||T.isRenderTargetTexture||Fe.has(T)){let et=Fe.get(T),Bt=Fe.get(F);ve.bindFramebuffer(V.READ_FRAMEBUFFER,R),ve.bindFramebuffer(V.DRAW_FRAMEBUFFER,U);for(let Cn=0;Cn<Me;Cn++)mi?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,et.__webglTexture,K,je+Cn):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,et.__webglTexture,K),Ui?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Bt.__webglTexture,xe,wt+Cn):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Bt.__webglTexture,xe),K!==0?V.blitFramebuffer(Ce,Ge,Ce+Te,Ge+ge,Ee,Ke,Ee+Te,Ke+ge,V.COLOR_BUFFER_BIT,V.NEAREST):Ui?V.copyTexSubImage3D(Re,xe,Ee,Ke,wt+Cn,Ce,Ge,Te,ge):V.copyTexSubImage2D(Re,xe,Ee,Ke,Ce,Ge,Te,ge);ve.bindFramebuffer(V.READ_FRAMEBUFFER,null),ve.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else Ui?T.isDataTexture||T.isData3DTexture?V.texSubImage3D(Re,xe,Ee,Ke,wt,Te,ge,Me,lt,Xt,ct.data):F.isCompressedArrayTexture?V.compressedTexSubImage3D(Re,xe,Ee,Ke,wt,Te,ge,Me,lt,ct.data):V.texSubImage3D(Re,xe,Ee,Ke,wt,Te,ge,Me,lt,Xt,ct):T.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,xe,Ee,Ke,Te,ge,lt,Xt,ct.data):T.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,xe,Ee,Ke,ct.width,ct.height,lt,ct.data):V.texSubImage2D(V.TEXTURE_2D,xe,Ee,Ke,Te,ge,lt,Xt,ct);ve.pixelStorei(V.UNPACK_ROW_LENGTH,$t),ve.pixelStorei(V.UNPACK_IMAGE_HEIGHT,nt),ve.pixelStorei(V.UNPACK_SKIP_PIXELS,Fi),ve.pixelStorei(V.UNPACK_SKIP_ROWS,jt),ve.pixelStorei(V.UNPACK_SKIP_IMAGES,Jr),xe===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&V.generateMipmap(Re),ve.unbindTexture()},this.initRenderTarget=function(T){Fe.get(T).__webglFramebuffer===void 0&&ze.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?ze.setTextureCube(T,0):T.isData3DTexture?ze.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?ze.setTexture2DArray(T,0):ze.setTexture2D(T,0),ve.unbindTexture()},this.resetState=function(){W=0,z=0,H=null,ve.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return An}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ye._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ye._getUnpackColorSpace()}};var gu={type:"change"},Gc={type:"start"},xu={type:"end"},Xo=new Si,bu=new xn,_m=Math.cos(70*Bn.DEG2RAD),It=new k,dn=2*Math.PI,it={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},zc=1e-6,jo=class extends xr{constructor(e,t=null){super(e,t),this.state=it.NONE,this.target=new k,this.cursor=new k,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ci.ROTATE,MIDDLE:Ci.DOLLY,RIGHT:Ci.PAN},this.touches={ONE:Pi.ROTATE,TWO:Pi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new k,this._lastQuaternion=new Qt,this._lastTargetPosition=new k,this._quat=new Qt().setFromUnitVectors(e.up,new k(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ri,this._sphericalDelta=new Ri,this._scale=1,this._panOffset=new k,this._rotateStart=new Le,this._rotateEnd=new Le,this._rotateDelta=new Le,this._panStart=new Le,this._panEnd=new Le,this._panDelta=new Le,this._dollyStart=new Le,this._dollyEnd=new Le,this._dollyDelta=new Le,this._dollyDirection=new k,this._mouse=new Le,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Mm.bind(this),this._onPointerDown=ym.bind(this),this._onPointerUp=Sm.bind(this),this._onContextMenu=Pm.bind(this),this._onMouseWheel=Am.bind(this),this._onKeyDown=Em.bind(this),this._onTouchStart=Rm.bind(this),this._onTouchMove=Cm.bind(this),this._onMouseDown=wm.bind(this),this._onMouseMove=Tm.bind(this),this._interceptControlDown=Im.bind(this),this._interceptControlUp=Lm.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=it.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(gu),this.update(),this.state=it.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;It.copy(t).sub(this.target),It.applyQuaternion(this._quat),this._spherical.setFromVector3(It),this.autoRotate&&this.state===it.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=dn:n>Math.PI&&(n-=dn),s<-Math.PI?s+=dn:s>Math.PI&&(s-=dn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(It.setFromSpherical(this._spherical),It.applyQuaternion(this._quatInverse),t.copy(this.target).add(It),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=It.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new k(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new k(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=It.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Xo.origin.copy(this.object.position),Xo.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Xo.direction))<_m?this.object.lookAt(this.target):(bu.setFromNormalAndCoplanarPoint(this.object.up,this.target),Xo.intersectPlane(bu,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>zc||8*(1-this._lastQuaternion.dot(this.object.quaternion))>zc||this._lastTargetPosition.distanceToSquared(this.target)>zc?(this.dispatchEvent(gu),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?dn/60*this.autoRotateSpeed*e:dn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){It.setFromMatrixColumn(t,0),It.multiplyScalar(-e),this._panOffset.add(It)}_panUp(e,t){this.screenSpacePanning===!0?It.setFromMatrixColumn(t,1):(It.setFromMatrixColumn(t,0),It.crossVectors(this.object.up,It)),It.multiplyScalar(e),this._panOffset.add(It)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;It.copy(s).sub(this.target);let r=It.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(dn*this._rotateDelta.x/t.clientHeight),this._rotateUp(dn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(dn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-dn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(dn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-dn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(dn*this._rotateDelta.x/t.clientHeight),this._rotateUp(dn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Le,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function ym(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Mm(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Sm(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(xu),this.state=it.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function wm(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Ci.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=it.DOLLY;break;case Ci.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=it.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=it.ROTATE}break;case Ci.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=it.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=it.PAN}break;default:this.state=it.NONE}this.state!==it.NONE&&this.dispatchEvent(Gc)}function Tm(i){switch(this.state){case it.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case it.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case it.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Am(i){this.enabled===!1||this.enableZoom===!1||this.state!==it.NONE||(i.preventDefault(),this.dispatchEvent(Gc),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(xu))}function Em(i){this.enabled!==!1&&this._handleKeyDown(i)}function Rm(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Pi.ROTATE:if(this.enableRotate===!1){this.state=it.NONE;break}this._handleTouchStartRotate(i),this.state=it.TOUCH_ROTATE;break;case Pi.PAN:if(this.enablePan===!1){this.state=it.NONE;break}this._handleTouchStartPan(i),this.state=it.TOUCH_PAN;break;default:this.state=it.NONE}break;case 2:switch(this.touches.TWO){case Pi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=it.TOUCH_DOLLY_PAN;break;case Pi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=it.TOUCH_DOLLY_ROTATE;break;default:this.state=it.NONE}break;default:this.state=it.NONE}this.state!==it.NONE&&this.dispatchEvent(Gc)}function Cm(i){switch(this._trackPointer(i),this.state){case it.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case it.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case it.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case it.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=it.NONE}}function Pm(i){this.enabled!==!1&&i.preventDefault()}function Im(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Lm(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Yo=(i,e,t)=>new k(e*1.4,t*1.4,i*1.4),Dm=Math.PI*2,Nm=i=>Math.atan2(Math.sin(i),Math.cos(i)),Ko=(i,e,t)=>i+(e-i)*t,Fm=(i,e,t)=>Math.exp(Ko(Math.log(i),Math.log(e),t)),Um={lib:[126.61,-49.71,-2.3],north:[125.8,-50,-2.8],gate:[121.1,-204,-10.12],sports:[4,220,.12],campus:[-56,-14,-3],lake:[-119,181,0],halls:[123,-341,-10],plaza:[126.61,-109,-6.12],arts:[193.92,-122.2,-6.95],court:[-117.3,-48.91,3.87],pond:[-76.24,205.44,-1.61],valley:[-193,197,5.45],atrium:[126.61,-49.71,-2.83],toplib:[126.61,-49.71,-3],river:[-23.58,1.3,-3.4],sculpture:[126.61,-49.71,-2.61],hills:[-39.12,-2.5,-1],close:[126.6,-48.77,-3.39],front:[126.62,-342,-9.5],full:[-18,13,-4],aerial:[34,4,-2],west:[126.61,-72,-3.5]},Jo=[["hero","校园全景","全景","西南鸟瞰",0,0,0],["map","正北总平面","总平面","正交俯瞰",0,0,0],["gate","紫薇路西门","西门","校名墙与迎宾轴",121,-211,-7],["lib","荷花图书馆","图书馆","八翼与环廊",126.61,-49.71,12],["campus","教学区","教学区","艺林路沿线",-33,-87,15],["lake","景观湖","景观湖","柳岸与临湖公寓",-83,201,-2],["sports","东区运动场","运动场","田径场与气膜馆",18,266,4],["halls","剧场与美术馆","两馆","艺术实践中心",125,-345,10],["plaza","闳美广场","闳美广场","旗台与彩车",126,-150,-7],["north","图书馆北厅","北厅","台阶与门廊",88,-49,3],["atrium","莲心天井","天井","图书馆内院",126.6,-49.7,3],["arts","美术学院","美术学院","梳式画室",194,-115,13],["court","艺美广场","艺美广场","北部双塔",-113,-49,15],["river","沿河教学楼","沿河教学楼","艺馨路与演播厅",-23,60,11],["valley","学生公寓","学生公寓","北坡生活区",-203,190,28],["pond","木舫与天鹅","湖边","临水游步道",-79,205,0],["toplib","图书馆平面","八翼俯瞰","正交俯瞰",126.6,-49.7,12],["sculpture","北厅青铜雕塑","青铜雕塑","林荫道入口",79,-49.6,0],["hills","山谷与教学楼","山谷","东侧远望",-39,-2,1],["close","图书馆斜景","图书馆斜景","北侧楼翼",126.6,-49,3],["track","田径场跑道","田径场","八条跑道与足球场",23.42,267.28,4.15],["weststeps","图书馆西侧弧梯","西侧弧梯","弧形主阶与花池",126.61,-79.9,-7],["northsteps","图书馆北侧弧梯","北侧弧梯","双梯与折板门廊",96.5,-49.71,-7],["bank","校西路河岸","校西路","景观河西端与滨水步道",19,-193,-11],["footbridge","河上木栈道","木栈道","南北两岸的步行桥",17.65,-126.75,-10.25],...Array.from("一二三四五六",(i,e)=>["entry"+(e+1),i+"号公寓门厅",i+"号公寓","宿舍 "+(e+1)+" 号楼 · 首层共用入口",0,0,0]),["plum","梅园门楼","梅园","瓶形门洞与青砖灰瓦",-31.9,159.56,-.84],["entry7","七号公寓南端","七号公寓","南端退台与折线窗列",-220.7,311.4,17.9],["media","传媒学院实验楼","传媒学院","临河入口与三级台阶",-9.33,45.84,-4.53],["exchange","国际艺术交流学院","交流学院","院名墙与两翼窗带",-149.7,-48.55,6.5],["dome","气膜体育馆","气膜馆","弧形膜面与南侧入口",21.46,152.5,5.52],["stand","东看台","东看台","主席台与中央通廊",26.5,304.25,8.3],["covered","篮球场雨棚","篮球场","白色桁架与红色通道",39.36,219,4.34],["dining","学生食堂","食堂","沿街台阶与橙色平台",-56.14,65,-2.5],["design","设计学院东端","设计学院","临河转角玻璃窗",-43,30,3.6],["northyard","西北院落穿廊","西北院落","南翼通道 · 位置推定",-87.5,-180.5,-4.34]].map(([i,e,t,n,s,r,a])=>({id:i,title:e,label:t,sub:n,p:Yo(s,r,a)})),Zo=[["street","西门车流",[122.75,-229.45,-12.52],[9.7,-22.5,5.81],19.16],["stroll","环廊漫步",[122.6,-101.3,-8.36],[-12,-4.79,1.73],9.42],["jog","操场慢跑",[24.3,239.3,4.89],[15,4.6,1.81],9.25]].map(([i,e,t,n,s])=>({id:i,title:e,label:e,p:Yo(...t),dir:Yo(...n),span:s})),ci=i=>Jo.find(e=>e.id===i)||Zo.find(e=>e.id===i);function vu(i,e,t,n){let s=new oi(-500,500,500,-500,.25,6500),r=new zt(32,1,.2,6500);s.position.set(0,1280,1450);let a=new jo(s,i);a.enableDamping=!0,a.dampingFactor=.115,a.rotateSpeed=.67,a.zoomSpeed=1.55,a.panSpeed=1,a.minPolarAngle=18e-5,a.maxPolarAngle=Math.PI*.488,a.minZoom=.255,a.maxZoom=650,a.zoomToCursor=!0,a.screenSpacePanning=!1,a.autoRotateSpeed=.58;let o=1200,l=800,c=1.5,h=0,u=0,f=new k,d=new Ri,g=new k,M=(w,C,N)=>Math.min(N,Math.max(w,C)),m=2170;function p(w,C){o=w,l=C,c=w/C,s.left=-500*c,s.right=500*c,s.updateProjectionMatrix(),r.aspect=c,r.updateProjectionMatrix()}function x(w){let C=Zo.find(z=>z.id===w);if(C){let z=C.dir.clone(),H=C.p.clone();c<.88&&w==="street"&&(H.x+=.9,H.z-=.56);let B=z.length(),Y=d.setFromVector3(z),Q=c<.88?w==="street"?2.12:w==="jog"?1.33:1.48:Math.max(1,Math.min(1.28,1.39/c));return{id:w,target:H,span:C.span*Q,slope:C.span*Q/(2*B),theta:Y.theta,phi:Y.phi,off:l>650?14:5}}let N=e.cameras[w],O=new k(...N.dir).normalize().negate(),R={id:w,target:new k,slope:0,off:0},U=c<.91;if(w==="hero"||w==="map"){R.target.fromArray(N.pos).addScaledVector(O,-new k(...N.pos).dot(O));let z=c<.87;w==="map"?O.set(0,1,2e-4).normalize():z&&O.setFromSphericalCoords(1,.555,-1.294);let H=new k(O.z,0,-O.x).normalize(),B=new k().crossVectors(O,H),Y=e.hull.map(se=>new k(...se).dot(H)),Q=e.hull.map(se=>new k(...se).dot(B)),le=Math.max(...Y)-Math.min(...Y)+9,we=Math.max(...Q)-Math.min(...Q)+21;R.target.set(0,0,0).addScaledVector(H,(Math.max(...Y)+Math.min(...Y))/2).addScaledVector(B,(Math.max(...Q)+Math.min(...Q))/2-1),O.y>.1&&R.target.addScaledVector(O,-R.target.y/O.y);let Z=z?121:l<530?48:l<710?57:l<815?65:72,D=z?164:l<530?76:o<=780?90:o<983?94:o<1280?116:129,G=z&&o<=680?30:o<940?133:178;R.span=Math.max(le*l/Math.max(178,o-G),we*l/Math.max(150,l-Z-D)),R.off=(D-Z)/2}else{let z=Yo(...N.target||Um[w]);R.target.copy(z);let H=z.distanceTo(new k(...N.pos)),B=N.scale||2*H*Math.tan(N.fov*Math.PI/360),Y=B/N.ratio;if(N.scale)R.span=Math.max(B/c,Y)*1.26;else{let Q=U?Math.max(1.04,Math.min(1.36,c/.64)):1.055;if(R.span=Math.max(Y*Q,B/c*(U?.967:1.015)),R.slope=Math.min(1.13,R.span/(H*2)),U&&["plum","media","northyard","design","dining","covered","stand","exchange","dome"].includes(w)){let le={plum:1.91,media:1.91,northyard:1.82,design:1.39,dining:1.71,covered:1.5,stand:1.46,exchange:1.53,dome:1.61}[w];R.span=Math.min(R.span,H*le),R.slope=R.span/(2*H)}if(U&&w.startsWith("entry")){let le=w==="entry6"?1.93:w==="entry1"?1.33:1.62;R.span=Math.min(R.span,le*H),R.slope=R.span/(2*H)}U&&["gate","court","pond","sculpture"].includes(w)&&(R.span=Math.min(R.span,2.25*H),R.slope=R.span/(2*H))}w==="toplib"&&O.set(0,1,2e-4).normalize(),R.off=l>650?12:3}let W=d.setFromVector3(O);return R.theta=W.theta,R.phi=W.phi,R}function _(){let w=d.setFromVector3(g.subVectors(s.position,a.target));return{target:a.target.clone(),theta:w.theta,phi:w.phi,span:1e3/s.zoom,slope:h,off:u}}function v(w){h=w.slope,u=w.off,a.target.copy(w.target),s.zoom=M(1e3/w.span,a.minZoom,a.maxZoom),f.setFromSphericalCoords(m,Math.max(18e-5,w.phi),w.theta),s.position.copy(w.target).add(f),s.lookAt(w.target),s.setViewOffset(o,l,0,u,o,l),s.updateProjectionMatrix(),s.updateMatrixWorld(!0)}function E(){let w=1e3/s.zoom;if(h<.028)return s.userData.at=a.target,s.updateMatrixWorld(!0),s;let C=w/(2*h);f.copy(s.position).sub(a.target).normalize(),r.position.copy(a.target).addScaledVector(f,C);let N=t.ground(r.position.x,r.position.z)+1.56;return r.position.y<N&&(r.position.y=N),r.near=Math.max(.1,Math.min(4,C*.0012)),r.far=C+2300,r.lookAt(a.target),r.fov=Math.atan(h)*360/Math.PI,r.setViewOffset(o,l,0,u,o,l),r.updateProjectionMatrix(),r.updateMatrixWorld(!0),r.userData.at=a.target,r}function A(w,C,N){if(N>=1)return C;let O=N*N*N*(10+N*(-15+6*N)),R=w.target.distanceTo(C.target),U=Math.sin(O*Math.PI),W=M(R*.32/(Math.sqrt(w.span*C.span)+1),0,2.25);return{target:new k().lerpVectors(w.target,C.target,O),theta:w.theta+Nm(C.theta-w.theta)*O,phi:Math.max(18e-5,Ko(w.phi,C.phi,O)-U*M(W*.27,0,Math.min(w.phi,C.phi)*.77)),span:Fm(w.span,C.span,O)*(1+U*W),slope:Ko(w.slope,C.slope,O)*(1-.41*U*W/2.25),off:Ko(w.off,C.off,O)}}function b(w,C){let N=E(),O=new br;O.setFromCamera(new Le(2*w/o-1,1-2*C/l),N);let R=O.intersectObjects(t.solids.filter(H=>H.visible),!1);if(!R.length)return;let U=_(),W=R[0].point,z=M(U.span*.35,14,215);return{...U,target:W.clone(),span:z,phi:Math.min(1.15,Math.max(.52,U.phi)),slope:.36,off:0}}function y(){let w=a.target;g.copy(w),w.x=M(w.x,-674,639),w.z=M(w.z,-578,482);let C=t.ground(w.x,w.z);w.y=M(w.y,Math.min(C+1,10),Math.max(C+48,5)),w.distanceToSquared(g)>1e-5&&s.position.add(w).sub(g)}function I(){let w=a.autoRotate;a.autoRotate=!1,a.enableDamping=!1,a.update(),a.enableDamping=!0,a.autoRotate=w}return a.addEventListener("change",n),{controls:a,ortho:s,pose:_,apply:v,getCamera:E,preset:x,resize:p,interpolate:A,focus:b,bound:y,stopInertia:I,get bearing(){let w=s.position.clone().sub(a.target);return(Math.atan2(w.x,w.z)/Dm*360+360)%360},get perspective(){return h>.027},get span(){return 1e3/s.zoom}}}var Rn=Uint8Array,Ns=Uint16Array,Om=Int32Array,_u=new Rn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),yu=new Rn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),km=new Rn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Mu=function(i,e){for(var t=new Ns(31),n=0;n<31;++n)t[n]=e+=1<<i[n-1];for(var s=new Om(t[30]),n=1;n<30;++n)for(var r=t[n];r<t[n+1];++r)s[r]=r-t[n]<<5|n;return{b:t,r:s}},Su=Mu(_u,2),wu=Su.b,Bm=Su.r;wu[28]=258,Bm[258]=28;var Tu=Mu(yu,0),zm=Tu.b,b9=Tu.r,Wc=new Ns(32768);for(st=0;st<32768;++st)hi=(st&43690)>>1|(st&21845)<<1,hi=(hi&52428)>>2|(hi&13107)<<2,hi=(hi&61680)>>4|(hi&3855)<<4,Wc[st]=((hi&65280)>>8|(hi&255)<<8)>>1;var hi,st,Dr=(function(i,e,t){for(var n=i.length,s=0,r=new Ns(e);s<n;++s)i[s]&&++r[i[s]-1];var a=new Ns(e);for(s=1;s<e;++s)a[s]=a[s-1]+r[s-1]<<1;var o;if(t){o=new Ns(1<<e);var l=15-e;for(s=0;s<n;++s)if(i[s])for(var c=s<<4|i[s],h=e-i[s],u=a[i[s]-1]++<<h,f=u|(1<<h)-1;u<=f;++u)o[Wc[u]>>l]=c}else for(o=new Ns(n),s=0;s<n;++s)i[s]&&(o[s]=Wc[a[i[s]-1]++]>>15-i[s]);return o}),Nr=new Rn(288);for(st=0;st<144;++st)Nr[st]=8;var st;for(st=144;st<256;++st)Nr[st]=9;var st;for(st=256;st<280;++st)Nr[st]=7;var st;for(st=280;st<288;++st)Nr[st]=8;var st,Au=new Rn(32);for(st=0;st<32;++st)Au[st]=5;var st;var Gm=Dr(Nr,9,1);var Vm=Dr(Au,5,1),Vc=function(i){for(var e=i[0],t=1;t<i.length;++t)i[t]>e&&(e=i[t]);return e},zn=function(i,e,t){var n=e/8|0;return(i[n]|i[n+1]<<8)>>(e&7)&t},Hc=function(i,e){var t=e/8|0;return(i[t]|i[t+1]<<8|i[t+2]<<16)>>(e&7)},Hm=function(i){return(i+7)/8|0},Wm=function(i,e,t){return(e==null||e<0)&&(e=0),(t==null||t>i.length)&&(t=i.length),new Rn(i.subarray(e,t))};var qm=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],Gn=function(i,e,t){var n=new Error(e||qm[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,Gn),!t)throw n;return n},Xm=function(i,e,t,n){var s=i.length,r=n?n.length:0;if(!s||e.f&&!e.l)return t||new Rn(0);var a=!t,o=a||e.i!=2,l=e.i;a&&(t=new Rn(s*3));var c=function(ue){var Se=t.length;if(ue>Se){var Ae=new Rn(Math.max(Se*2,ue));Ae.set(t),t=Ae}},h=e.f||0,u=e.p||0,f=e.b||0,d=e.l,g=e.d,M=e.m,m=e.n,p=s*8;do{if(!d){h=zn(i,u,1);var x=zn(i,u+1,3);if(u+=3,x)if(x==1)d=Gm,g=Vm,M=9,m=5;else if(x==2){var A=zn(i,u,31)+257,b=zn(i,u+10,15)+4,y=A+zn(i,u+5,31)+1;u+=14;for(var I=new Rn(y),w=new Rn(19),C=0;C<b;++C)w[km[C]]=zn(i,u+C*3,7);u+=b*3;for(var N=Vc(w),O=(1<<N)-1,R=Dr(w,N,1),C=0;C<y;){var U=R[zn(i,u,O)];u+=U&15;var _=U>>4;if(_<16)I[C++]=_;else{var W=0,z=0;for(_==16?(z=3+zn(i,u,3),u+=2,W=I[C-1]):_==17?(z=3+zn(i,u,7),u+=3):_==18&&(z=11+zn(i,u,127),u+=7);z--;)I[C++]=W}}var H=I.subarray(0,A),B=I.subarray(A);M=Vc(H),m=Vc(B),d=Dr(H,M,1),g=Dr(B,m,1)}else Gn(1);else{var _=Hm(u)+4,v=i[_-4]|i[_-3]<<8,E=_+v;if(E>s){l&&Gn(0);break}o&&c(f+v),t.set(i.subarray(_,E),f),e.b=f+=v,e.p=u=E*8,e.f=h;continue}if(u>p){l&&Gn(0);break}}o&&c(f+131072);for(var Y=(1<<M)-1,Q=(1<<m)-1,le=u;;le=u){var W=d[Hc(i,u)&Y],we=W>>4;if(u+=W&15,u>p){l&&Gn(0);break}if(W||Gn(2),we<256)t[f++]=we;else if(we==256){le=u,d=null;break}else{var Z=we-254;if(we>264){var C=we-257,D=_u[C];Z=zn(i,u,(1<<D)-1)+wu[C],u+=D}var G=g[Hc(i,u)&Q],se=G>>4;G||Gn(3),u+=G&15;var B=zm[se];if(se>3){var D=yu[se];B+=Hc(i,u)&(1<<D)-1,u+=D}if(u>p){l&&Gn(0);break}o&&c(f+131072);var q=f+Z;if(f<B){var ce=r-B,re=Math.min(B,q);for(ce+f<0&&Gn(3);f<re;++f)t[f]=n[ce+f]}for(;f<q;++f)t[f]=t[f-B]}}e.l=d,e.p=le,e.b=f,e.f=h,d&&(h=1,e.m=M,e.d=g,e.n=m)}while(!h);return f!=t.length&&a?Wm(t,0,f):t.subarray(0,f)};var jm=new Rn(0);var Km=function(i,e){return((i[0]&15)!=8||i[0]>>4>7||(i[0]<<8|i[1])%31)&&Gn(6,"invalid zlib data"),(i[1]>>5&1)==+!e&&Gn(6,"invalid zlib data: "+(i[1]&32?"need":"unexpected")+" dictionary"),(i[1]>>3&4)+2};function Fs(i,e){return Xm(i.subarray(Km(i,e&&e.dictionary),-4),{i:2},e&&e.out,e&&e.dictionary)}var Ym=typeof TextDecoder<"u"&&new TextDecoder,Jm=0;try{Ym.decode(jm,{stream:!0}),Jm=1}catch{}var Eu=43;function Zm(i){let e=i.geometry,t=e.attributes.position.array,n=e.attributes.paint.array,s=e.index.array,r=i.userData.lower,a=new Map,o=s.length/3,l=new Uint32Array(o),c=i.name,h=["01","01-展台","08-01","08-03"].includes(c),u=new Vt;for(let[b,y]of Object.entries(e.attributes))u.setAttribute(b,y);let f=new k,d=new k,g=new k;for(let b=0,y=0;b<s.length;b+=3,y++){let I=s[b],w=s[b+1],C=s[b+2];f.fromArray(t,I*3),d.fromArray(t,w*3),g.fromArray(t,C*3);let N=Math.floor((f.x+d.x+g.x)/(3*Eu))+32,R=(Math.floor((f.z+d.z+g.z)/(3*Eu))+32)*64+N,U=n[I*4+3],W=a.get(R);W||(W={box:new cn,n:new Uint32Array(4),count:a.size,offset:new Uint32Array(4),state:-1},a.set(R,W)),W.box.expandByPoint(f),W.box.expandByPoint(d),W.box.expandByPoint(g);let z=0;if(!h&&!(U===1||U===5||U===6||U===7||U===27||U===40||U===41||U===45||U===74||U>=79&&U<=84||U>=92&&U<=94||U===87||U===88||U===89||U===91)){let B=d.sub(f).cross(g.sub(f)).lengthSq()*.25;U===24||(U===10||U===9||U===78)?z=B<.002?2:1:b>=r?z=B>.0064?2:3:B<1e-6?z=3:B<9e-4?z=2:B<.3&&(z=1)}W.n[z]+=3,l[y]=W.count*4+z}let M=[...a.values()],m=new s.constructor(s.length),p=new Uint32Array(M.length*4),x=0;for(let b of M){b.begin=x;for(let y=0;y<4;y++)p[4*b.count+y]=x,x+=b.n[y],b.offset[y]=x}for(let b=0,y=0;b<o;b++,y+=3){let I=l[b],w=p[I];m[w]=s[y],m[w+1]=s[y+1],m[w+2]=s[y+2],p[I]=w+3}let _=new Mt(new s.constructor(s.length),1).setUsage(Cs);u.setIndex(_),u.boundingBox=e.boundingBox,u.boundingSphere=e.boundingSphere;let v=new yt(u,i.material);v.matrixAutoUpdate=!1,v.frustumCulled=!1;let E=-1;function A(b,y,I,w,C){if(!i.visible||!y.intersectsBox(e.boundingBox)){v.visible=!1;return}let N=E<0;for(let O of M){let R=-1;if(y.intersectsBox(O.box)){let U=C?w:O.box.distanceToPoint(b.position)*I;R=U>356?0:U>137?1:U>71?2:3}O.state!==R&&(O.state=R,N=!0)}if(N){let O=0;for(let R of M){if(R.state<0)continue;let U=R.offset[R.state],W=R.begin;U>W&&(_.array.set(m.subarray(W,U),O),O+=U-W)}E=O,u.setDrawRange(0,O),O&&(_.clearUpdateRanges(),_.addUpdateRange(0,O),_.needsUpdate=!0)}v.visible=E>0}return{mesh:v,update:A}}function $m(i,e){let t=i.boundingBox,n=t.getSize(new k),s=t.getCenter(new k),r=e>=26&&e<=28,a=e>=15&&e<=23,o=a?new fr(1,2,6,1,!1):new pr(1,0),l=o.attributes.position.count,c=new Uint8Array(l*4),h=new Uint8Array(l*4),u=i.attributes.paint.array,f=i.attributes.position,d=0,g=0,M=0,m=0;for(let _=0;_<f.count;_++)f.getY(_)<t.min.y+n.y*(r?.14:.36)||(g+=u[4*_],M+=u[4*_+1],m+=u[4*_+2],d++);let p=new k;for(let _=0;_<l;_++){p.fromBufferAttribute(o.attributes.position,_).normalize();let v=.955+.174*p.y;c[4*_]=Math.min(255,g*v/d),c[4*_+1]=Math.min(255,M*v/d),c[4*_+2]=Math.min(255,m*v/d),h[4*_]=128+Math.round(127*p.x),h[4*_+1]=128+Math.round(127*p.y),h[4*_+2]=128+Math.round(127*p.z)}let x=r?1:a?.95:.8;return o.scale(n.x*.555,n.y*x*.56,n.z*.56),o.translate(s.x,t.max.y-n.y*x*.5,s.z),o.setAttribute("paint",new Mt(c,4)),o.setAttribute("surface",new Mt(h,4)),o}function Qm(i){let e=new wi(i.geometry,i.material,i.count),t=new wi($m(i.geometry,Number(i.name.slice(5))),i.material,i.count),n=new Ve,s=[];for(let a=0;a<i.count;a++)i.getMatrixAt(a,n),s.push(i.geometry.boundingSphere.clone().applyMatrix4(n));for(let a of[e,t])a.frustumCulled=!1,a.instanceMatrix.setUsage(Cs);function r(a,o,l,c,h){if(e.count=t.count=0,!i.visible){e.visible=t.visible=!1;return}for(let u=0;u<s.length;u++){let f=s[u];if(!o.intersectsSphere(f))continue;let d=h?c:f.distanceToPoint(a.position)*l,g=d<128?e:t;d>360&&f.radius<1||(i.getMatrixAt(u,n),g.setMatrixAt(g.count++,n))}for(let u of[e,t])u.visible=!!u.count,u.count&&(u.instanceMatrix.clearUpdateRanges(),u.instanceMatrix.addUpdateRange(0,16*u.count),u.instanceMatrix.needsUpdate=!0)}return{near:e,far:t,update:r}}function Ru(i,e){let t=new ln,n=new Ve,s=new Fn,r=i.map(Zm),a=e.map(Qm);for(let o of r)t.add(o.mesh);for(let o of a)t.add(o.near,o.far);return function(l,c){n.multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse),s.setFromProjectionMatrix(n);let h=l.isOrthographicCamera,u=h?0:2*Math.tan(l.fov*Math.PI/360);for(let f of r)f.update(l,s,u,c,h);for(let f of a)f.update(l,s,u,c,h);return t}}var $o=[[-325,-329],[-204.5,-328.8],[-179.9,-328.6],[-163.4,-327.9],[-149.1,-326.4],[-137.1,-324.1],[-126.2,-320.8],[-115.6,-316.5],[-105.3,-311.3],[-80.8,-298.2],[-67.3,-291],[-54.7,-284.7],[-31.6,-273.6],[-7.4,-261.4],[4.6,-255.7],[16.1,-250.8],[27.5,-246.5],[39.1,-242.9],[51,-240.1],[64.6,-238.1],[80.6,-237.1],[101.2,-237],[325,-237]];function e5(i,e){if(e>-223||Math.abs(i-163.57)<3.8&&Math.abs(e+228.91)<1.1)return!1;let t=1;for(;t<$o.length-1&&$o[t][0]<i;)t++;let[n,s]=$o[t-1],[r,a]=$o[t];return Math.abs(e-(s+(a-s)*(i-n)/(r-n)))<11.5}function Cu(i,e,t,n=1){if(!(i.id==="11-01"))return{index:t,lower:i.small};let r=e5,a=new Uint8Array(e.length/3);for(let c=0;c<a.length;c++)a[c]=r(e[c*3+2]/n/1.4,e[c*3]/n/1.4);let o=0,l=0;for(let c=0;c<t.length;c+=3){let h=t[c],u=t[c+1],f=t[c+2];if(a[h]!==a[u]||a[h]!==a[f])throw Error("活动区域切到静态模型，请检查边界");a[h]||(t[o++]=h,t[o++]=u,t[o++]=f,c<i.small&&(l=o))}if((t.length-o)/3!==17504)throw Error("活动区域与模型版本不匹配");return{index:t.subarray(0,o),lower:l}}var Fr=`
 uniform float uMoment,uCheap,uOrtho,uZoom;
 uniform vec2 uFrag;
 uniform vec3 uLight;
 uniform mat4 uProjInverse;
 uniform mat3 uWorldRot;
 vec3 timeColor(vec3 d,vec3 s,vec3 n){
    return mix(mix(d,s,min(uMoment,1.)),n,max(uMoment-1.,0.));
 }
 float hash(vec2 p){
   vec3 p3=fract(vec3(p.xyx)*.1031);
   p3+=dot(p3,p3.yzx+33.33);
   return fract((p3.x+p3.y)*p3.z);
 }
 float grain(vec2 p){
   vec2 cell=floor(p),f=fract(p); f=f*f*(3.-2.*f);
   return mix(mix(hash(cell),hash(cell+vec2(1.,0.)),f.x),mix(hash(cell+vec2(0.,1.)),hash(cell+1.),f.x),f.y);
 }
 vec3 skyBlue(vec3 d){
   float t=smoothstep(-.06,.58,d.y);
   vec3 rim=timeColor(vec3(.79,.885,.94),vec3(1.,.708,.38),vec3(.19,.29,.455));
   vec3 top=timeColor(vec3(.308,.606,.821),vec3(.369,.456,.62),vec3(.022,.073,.14));
   vec3 c=mix(rim,top,t);
   if(d.y>-.10){
      vec2 p=d.xz/max(.12,d.y+.15)*2.2;
      float n=.62*grain(p)+.22*grain(p*2.51)+.16*grain(p*5.74);
      c=mix(c,timeColor(vec3(1.),vec3(1.,.91,.76),vec3(.34,.39,.5)),smoothstep(.49,.83,n)*.55*smoothstep(-.10,.07,d.y));
   }
   return c;
 }
 vec3 paper(vec2 uv){
   float r=length((uv-.5)*vec2(.91,1.1));
   return timeColor(mix(vec3(.885,.897,.88),vec3(.961,.957,.93),clamp(r*1.52+uv.y*.27,0.,1.)),
        mix(vec3(.842,.743,.64),vec3(.99,.936,.86),clamp(r*1.36+uv.y*.29,0.,1.)),
        mix(vec3(.070,.127,.176),vec3(.018,.052,.089),r*1.39));
 }
`,Qo=`
 uniform highp sampler2DShadow uShadow;
 uniform float uTexel,uShadowsOn;
 uniform mat4 uShadowVP;
 float castShadow(vec3 w,vec3 n,float spread){
   if(uShadowsOn<.5)return 1.;
   float incidence=max(0.,dot(n,uLight));
   vec3 p=(uShadowVP*vec4(w+n*(.085+1360.*uTexel*(1.84-1.12*incidence)),1.)).xyz;
   if(p.z<0.||p.z>1.||p.x<.002||p.y<.002||p.x>.998||p.y>.998)return 1.;
   p.z-=.000110+.000085*(1.-incidence);
   if(uCheap>.5)return texture(uShadow,p);
   float s=0.;
   float radius=uTexel*spread;
   s+=texture(uShadow,p+vec3(vec2(-.82,.17)*radius,0.));
   s+=texture(uShadow,p+vec3(vec2(.18,.82)*radius,0.));
   s+=texture(uShadow,p+vec3(vec2(.82,-.17)*radius,0.));
   s+=texture(uShadow,p+vec3(vec2(-.18,-.82)*radius,0.));
   return s*.25;
 }
`,Ur=`
 varying vec2 uv0;
 void main(){uv0=uv;gl_Position=vec4(position.xy,1.,1.);}
`,Pu=Fr+`
 varying vec2 uv0;
 void main(){
    vec3 ray=normalize((uProjInverse*vec4(uv0*2.-1.,1.,1.)).xyz);
    gl_FragColor=vec4(skyBlue(uWorldRot*ray),1.);
 }
`,Iu=`
 varying vec3 vWorld;
 void main(){
  vec4 a=modelMatrix*vec4(position,1.);
  vWorld=a.xyz;
  gl_Position=projectionMatrix*viewMatrix*a;
 }
`,Lu=Fr+`
 varying vec3 vWorld;
 uniform sampler2D uFootprint;
 uniform float uShadowsOn;
 void main(){
   vec2 uv=gl_FragCoord.xy*uFrag;
   vec3 bg=paper(uv);
   vec3 ray=normalize(vWorld-cameraPosition);
   float horiz=uOrtho>.5?0.:smoothstep(-.21,-.024,ray.y);
   if(horiz>.001)bg=mix(bg,skyBlue(ray),horiz);
   vec2 footprint=vWorld.xz/vec2(1536.,1280.)+.5;
   vec2 shift=uLight.xz/(vec2(1536.,1280.)*uLight.y);
   float contact=texture2D(uFootprint,footprint).r;
   float d=texture2D(uFootprint,footprint+shift*17.).r*.39
    +texture2D(uFootprint,footprint+shift*31.).r*.42
    +texture2D(uFootprint,footprint+shift*43.).r*.19;
   float sh=clamp((d*.71+contact*.55)*uShadowsOn,0.,1.);
   bg*=mix(vec3(1.),timeColor(vec3(.704,.747,.764),vec3(.66,.64,.655),vec3(.32,.43,.5)),sh);
   gl_FragColor=vec4(bg,1.);
 }
`,Du=`
 attribute vec4 paint,surface;
 varying vec4 vColor;
 varying vec4 vNormal;
 varying vec3 vWorld;
 void main(){
   vec4 world=vec4(position,1.);
   vec3 n=(surface.xyz-vec3(128.))/127.;
   #ifdef USE_INSTANCING
    world=instanceMatrix*world;
    n=mat3(instanceMatrix)*n;
   #endif
   vWorld=world.xyz;
   vNormal=vec4(n,surface.w/255.);
   vColor=vec4(paint.xyz/255.,paint.w);
   gl_Position=projectionMatrix*viewMatrix*world;
 }
`,Nu=Fr+Qo+`
 uniform sampler2D uLamplight,uField;
 uniform vec3 uFieldExtent;
 varying vec4 vColor,vNormal;
 varying vec3 vWorld;
 vec3 film(vec3 c){
   c=max(c,vec3(0.));
   c=c/sqrt(vec3(1.)+c*c*.74);
   return sqrt(c)*1.012+vec3(.011,.012,.014);
 }
 void main(){
   float id=floor(vColor.w+.5);
   vec3 base=vColor.rgb*vColor.rgb;
   vec3 dpX=dFdx(vWorld),dpY=dFdy(vWorld);
   vec3 normalGeo=normalize(cross(dpX,dpY));
   vec3 n=normalGeo;
   if(dot(vNormal.xyz,vNormal.xyz)>.002){
     n=normalize(vNormal.xyz); if(dot(n,normalGeo)<0.)n*=-1.;
   }
   vec3 eye=uOrtho>.5?uWorldRot[2]:normalize(cameraPosition-vWorld);
   float night=max(0.,uMoment-1.);
   float dusk=1.-abs(uMoment-1.);
   bool tree=id==0.;
   bool grass=id==1.||id==74.||id==18.||id==19.;
   bool water=id>=92.&&id<=94.;
   bool glass=(id>=28.&&id<=33.&&id!=31.)||id==68.||id==69.||id==70.||id==17.||id==71.;
   float var=vNormal.w;
   if(grass || tree){
     vec2 xz=vWorld.xz+vWorld.y*.31;
     float tone=grain(xz*.111)*.65+grain(xz*.485)*.35;
     if(tree){
       base*=.82+tone*.48;
       base=mix(base,vec3(.035,.109,.045),.077);
     }else base*=.715+.535*tone;
   }
   if(id==5.||id==6.||id==7.||id==12.||id==26.||id==34.||id==38.){
     base*=.943+grain(vWorld.xz*.88+vWorld.y*.52)*.102;
   }
   // Let the street-scale detail fade out before it can shimmer from above.
   float fp=max(length(dpX),length(dpY));
   // Only the two inlaid grounds carry the special surface tag. Filter their
   // narrow paint before shading, preserving the original drawn faces at street level.
   bool field=id>=10.&&id<=91.&&!glass&&abs(var-252./255.)<.0003;
   if(field){
     vec2 uv=(vWorld.xz-uFieldExtent.xy)/uFieldExtent.z;
     vec4 tex=textureGrad(uField,uv,dpX.xz/uFieldExtent.z,dpY.xz/uFieldExtent.z);
     base=mix(base,tex.rgb/max(.001,tex.a),smoothstep(.021,.087,fp)*smoothstep(.025,.32,tex.a));
   }
   bool road=id==5.||id==6.;
   bool pavement=id==7.||id==12.||id==27.||id==40.||id==41.||id==44.;
   if(uOrtho<.5&&fp<.16&&uCheap<.5){
     vec2 plane=abs(n.y)>.68?vWorld.xz:(abs(n.x)>abs(n.z)?vWorld.zy:vWorld.xy);
     float closeup=1.-smoothstep(.025,.16,fp);
     if(road||pavement||grass||id==80.||id==83.||id==84.||id==26.||id==34.){
       float micro=(grain(plane*18.1)-.5)*(1.-smoothstep(.017,.061,fp));
       float fleck=grain(plane*4.73)-.5;
       base*=1.+closeup*(micro*(road?.41:.17)+fleck*(road?.16:.079));
       if(road){
          base*=.956+.087*grain(plane*.32);
       }else if(pavement&&abs(n.y)>.87){
          vec2 slab=plane/vec2(1.23,.75);
          vec2 seam=abs(fract(slab-.5)-.5)*vec2(1.23,.75);
          float joints=1.-smoothstep(.002,.008+fp*.67,min(seam.x,seam.y));
          base*=1.+closeup*(.05*(hash(floor(slab))-.5)-.135*joints);
       }
     }
   }
   if(id==2.||id==4.)base*=.831+.16*grain(vWorld.xz*.028);
   if(water){
     vec2 t=vWorld.xz;
     float f=grain(t*.156)+.27*grain(t*.319);
     base*=.68+.5*f;
     float fall=clamp(uZoom/9.,.12,1.);
     n=normalize(n+vec3(.05*(grain(t*vec2(.91,1.3))-.5),0.,.135*(grain(t*vec2(.4,2.3))-.5))*fall);
   }
   float nl=max(0.,dot(n,uLight));
   float shadow=castShadow(vWorld,n,tree?1.1:.88);
   float hemi=clamp(.46+.54*n.y,0.,1.);
   vec3 env=mix(timeColor(vec3(.308,.288,.241),vec3(.251,.157,.112),vec3(.017,.024,.045)),
                timeColor(vec3(.554,.625,.696),vec3(.49,.46,.53),vec3(.078,.131,.222)),hemi);
   vec3 direct=timeColor(vec3(1.019,.908,.738),vec3(1.69,.839,.346),vec3(.093,.152,.248));
   float lighting=nl*shadow;
   if(tree)lighting=(nl*.72+.24)*mix(.17,1.,shadow);
   vec3 rgb=base*(env*(tree?.84:1.)+direct*lighting);
   vec3 h=normalize(eye+uLight);
   float refl=pow(max(0.,1.-abs(dot(eye,n))),3.);
   if(glass||id==99.){
     vec3 reflection=reflect(-eye,n);
     float sky=clamp(reflection.y*.9+.51,0.,1.);
     if(uOrtho<.5&&uCheap<.5&&fp<.16){
       float rim=smoothstep(-.14,.23,reflection.y);
       vec3 sheen=mix(vec3(.021,.047,.031),vec3(.119,.201,.253),rim);
       rgb+=sheen*(.27+refl*.41)*(1.-night)*(1.-smoothstep(.04,.16,fp));
     }
     rgb*=.81+var*.32;
     rgb+=timeColor(vec3(.062,.112,.137),vec3(.14,.099,.081),vec3(.004,.012,.022))*(.21+sky*.65+refl*.8);
     rgb+=direct*pow(clamp(dot(h,n),0.,1.),68.)*(.12+.22*refl)*shadow;
   }else if(water){
     float spec=pow(max(0.,dot(h,n)),96.);
     rgb+=direct*spec*.36*shadow;
     rgb+=timeColor(vec3(.14,.218,.285),vec3(.231,.146,.082),vec3(.028,.039,.068))*(.07+.94*refl);
   }else if(id==3.||id==25.||id==37.||id==61.||id==73.||id==16.){
     rgb+=direct*pow(max(0.,dot(n,h)),19.)*.36*shadow;
   }
   if(uMoment>.001){
     float lights=dusk*.138+night;
     vec2 lamp=texture2D(uLamplight,(vWorld.xz+vec2(600.,480.))/vec2(1200.,960.)).rg;
     lamp=lamp*lamp*2.5;
     vec3 emission=lamp.x*vec3(1.26,.82,.43)+lamp.y*vec3(.88,.976,1.12);
     float scatter=tree?.185:(water?.19:.93);
     rgb+=lights*base*emission*(.56+.44*hemi)*scatter;
     if(glass&&abs(n.y)<.51){
       float th=(id==28.? .66:(id==32.||id==33.?.33:.53));
       vec3 warm=var<.78?vec3(1.,.59,.239):vec3(.99,.792,.54);
       if(var>.92)warm=vec3(.69,.802,1.);
       if((var>th&&id>=28.&&id<=33.)||id==69.||id==70.||id==71.){
          if(id==69.||id==70.)warm=vec3(1.,.833,.552);
          rgb+=warm*(.64+.44*var)*lights;
       }
     }
     if(id==22.)rgb+=vec3(1.5,.968,.46)*(night*3.2+dusk*.938);
     if(id==24.)rgb+=vec3(.161,.011,.002)*lights;
     if(id==72.)rgb+=vec3(.43,.177,.01)*lights;
     if(field||id==80.||id==81.||id==83.||id==84.)rgb+=base*.148*lights;
   }
   vec3 c=film(rgb);
   if(uOrtho<.5){
    float haze=smoothstep(390.,1480.,distance(cameraPosition,vWorld))*smoothstep(-.26,.13,-eye.y);
    if(haze>.001)c=mix(c,skyBlue(-eye),haze*.55);
   }
   gl_FragColor=vec4(c,1.);
 }
`,Fu=`
 attribute vec3 tint;
 uniform float uZoom,uOrtho;
 uniform vec2 uFrag;
 varying vec3 vTint;
 void main(){
   vTint=tint;
   vec4 p=viewMatrix*vec4(position,1.);
   float px=uOrtho>.5?uZoom:.5*projectionMatrix[1][1]/max(.05,-p.z)/uFrag.y;
   gl_PointSize=clamp((7.6+px*3.6)*tint.y,4.,66.);
   gl_Position=projectionMatrix*p;
   gl_Position.z-=.000015*gl_Position.w;
 }
`,Uu=`
 uniform float uMoment;
 varying vec3 vTint;
 void main(){
    float r=length(gl_PointCoord-.5)*2.;
    float v=max(0.,exp(-r*r*5.)*.215+exp(-r*r*77.)*.61-.0025);
    float a=(min(1.,uMoment)*.22+max(uMoment-1.,0.)*.78)*vTint.z;
    vec3 c=mix(vec3(1.,.744,.421),vec3(.75,.928,1.),vTint.x);
    gl_FragColor=vec4(c*v*a,1.);
 }
`,Ou=`
 uniform vec2 uFrag;
 uniform sampler2D tDepth,tColor;
 uniform mat4 uProjInverse;
 uniform float uAO,uMoment,uCheap;
 varying vec2 uv0;
 vec3 at(vec2 uv){
   float d=texture2D(tDepth,uv).r;
   vec4 p=uProjInverse*vec4(uv*2.-1.,d*2.-1.,1.);
   return p.xyz/p.w;
 }
 float contact(vec3 p){
   vec3 x=at(uv0+vec2(uFrag.x,0.))-p;
   vec3 y=at(uv0+vec2(0.,uFrag.y))-p;
   vec3 z=p-at(uv0-vec2(uFrag.x,0.));
   vec3 w=p-at(uv0-vec2(0.,uFrag.y));
   if(abs(z.z)<abs(x.z))x=z;
   if(abs(w.z)<abs(y.z))y=w;
   vec3 nor=normalize(cross(x,y));
   float pix=max(.003,min(abs(x.x),abs(y.y)));
   float rad=clamp(pix*19.,1.1,21.);
   float footprint=clamp(rad/pix,4.,27.);
   float occ=.0;
   vec2 stepV=vec2(.721,.693);
   mat2 turn=mat2(-.73737,.67549,-.67549,-.73737);
   for(int i=0;i<18;i++){
     float f=(float(i)+.91)/18.;
     vec2 delta=stepV*(.875+f*f*footprint)*uFrag;
     vec3 v=at(uv0+delta)-p;
     float range=length(v);
     float h=dot(v,nor)/max(.0001,range);
     occ+=max(0.,h-.092)*(1.-smoothstep(rad*.11,rad*1.23,range));
     stepV=turn*stepV;
   }
   return 1.-min(.38,occ*(1.15/18.));
 }
 void main(){
   vec3 c=texture2D(tColor,uv0).rgb;
   float z=texture2D(tDepth,uv0).r;
   if(uAO>.5&&z<.9999998&&uv0.x>uFrag.x*3.&&uv0.y>uFrag.y*3.&&uv0.x<1.-uFrag.x*3.&&uv0.y<1.-uFrag.y*3.){
     vec3 p=at(uv0);
     c*=contact(p);
   }
   if(uMoment>.01&&uCheap<.5){
     vec3 h=vec3(0.);
     for(int i=0;i<8;i++){
       float a=float(i)*2.39996;
       h+=max(vec3(0.),texture2D(tColor,uv0+vec2(cos(a),sin(a))*uFrag*(1.85+float(i)*.74)).rgb-.66);
     }
     c+=h*(max(0.,uMoment-.5)*.064);
   }
   gl_FragColor=vec4(c,1.);
 }
`;var ku=`
 varying vec2 uv0;
 uniform sampler2D tStill,tZ;
 void main(){
   gl_FragColor=texture2D(tStill,uv0);
   gl_FragDepth=texture2D(tZ,uv0).x;
 }
`,Bu=`
 uniform highp sampler2D tActors;
 attribute float actorIndex;
 varying vec4 vInfo;
 varying vec4 vPlane;
 varying vec3 vWorld;
 vec4 loadActor(int i){return texelFetch(tActors,ivec2(i,int(actorIndex)),0);}
 vec3 skin(int bone,vec3 p){
   int j=bone==13?53:bone*3;
   vec4 q=vec4(p,1.);
   return vec3(dot(loadActor(j),q),dot(loadActor(j+1),q),dot(loadActor(j+2),q));
 }
`,qc=Bu+`
 uniform vec3 uLight;
 attribute float joint,tint;
 varying vec4 vPaint;
 void main(){
   vInfo=loadActor(52);
   vPlane=loadActor(39);
   vec4 paint=loadActor(40+int(tint));
   vPaint=vec4(paint.rgb,tint);
   vWorld=skin(int(joint),position);
   #ifdef CAST
    float h=max(0.,dot(vec4(vWorld,1.),vPlane));
    vWorld-=uLight*(h/max(.21,dot(vPlane.xyz,uLight)));
   #endif
   gl_Position=projectionMatrix*viewMatrix*vec4(vWorld,1.);
   if(paint.w<.5)gl_Position=vec4(3.,3.,3.,1.);
 }
`,Xc=Fr+`
 varying vec4 vInfo;
 varying vec3 vWorld;
 varying vec4 vPlane;
 uniform sampler2D tStill,tZ;
 uniform vec2 uScreen;
 bool hidden(){
  return vInfo.x<1.&&hash(floor(gl_FragCoord.xy))>vInfo.x;
 }
 float above(){
  vec2 uv=gl_FragCoord.xy*uScreen;
  float depth=texture2D(tZ,uv).x;
  vec4 view=uProjInverse*vec4(uv*2.-1.,2.*depth-1.,1.);
  vec3 hit=cameraPosition+uWorldRot*(view.xyz/view.w);
  return dot(vPlane,vec4(hit,1.));
 }
`,zu=Xc+Qo+`
 void main(){
   if(hidden())discard;
   float delta=abs(above());
   float ground=1.-smoothstep(.045,.125+vInfo.y*.22,delta);
   if(ground<.002)discard;
   float sun=castShadow(vWorld,vPlane.xyz,1.);
   vec3 scene=texture2D(tStill,gl_FragCoord.xy*uScreen).rgb;
   vec3 tint=timeColor(vec3(.72,.77,.825),vec3(.62,.68,.81),vec3(.86,.89,.92));
   gl_FragColor=vec4(scene*mix(vec3(1.),tint,ground*sun),1.);
 }
`,Gu=Bu+`
 varying vec2 vLocal;
 uniform float uMoment;
 void main(){
   vInfo=loadActor(52);vPlane=loadActor(39);
   bool car=vInfo.y>.5;
   float end=car?mix(2.95,9.6,min(uMoment,1.)):.56;
   float left=car?mix(1.54,2.89,min(uMoment,1.)):.427;
   vLocal=vec2(position.x*left,mix(car?-3.15:-.56,end,position.y*.5+.5));
   vWorld=skin(12,vec3(vLocal.x,0.,vLocal.y));
   gl_Position=projectionMatrix*viewMatrix*vec4(vWorld,1.);
 }
`,Vu=Xc+`
 varying vec2 vLocal;
 void main(){
   if(hidden())discard;
   bool car=vInfo.y>.5;
   float d=abs(above());
   float hit=1.-smoothstep(.054,car?.385:.126,d);
   if(hit<.005)discard;
   vec2 r=vLocal/(car?vec2(1.12,2.5):vec2(.382,.535));
   float shadow=exp(-dot(r,r)*(car?1.95:2.91))*(car?.52:.41);
   vec3 ink=vec3(.054,.061,.072);
   float sun=smoothstep(.55,1.95,uMoment);
   if(car&&sun>.0){
    if(vLocal.y>1.98){
      float z=vLocal.y-2.1;
      float w=.31+.235*max(z,0.);
      float offset=(abs(vLocal.x)-.57)/w;
      float glow=exp(-offset*offset*1.6)*(1.-smoothstep(.5,7.45,z))*smoothstep(-.1,.93,z);
      vec3 lamp=vec3(1.,.897,.672);
      ink=mix(ink,lamp,glow*sun*.64);shadow+=glow*sun*.41;
    }else if(vLocal.y< -1.86){
      vec2 p=(vec2(abs(vLocal.x),vLocal.y)-vec2(.52,-2.38))*vec2(2.65,1.9);
      float v=exp(-dot(p,p))*sun;
      ink.r+=v*(.84+.1*vInfo.z);shadow+=v*(.22+.15*vInfo.z);
    }
   }
   gl_FragColor=vec4(ink,clamp(shadow*hit,0.,1.));
 }
`,Hu=Xc+Qo+`
 varying vec4 vPaint;
 uniform sampler2D uLamplight;
 void main(){
   vec3 n=normalize(cross(dFdx(vWorld),dFdy(vWorld)));
   if(hidden())discard;
   vec3 eye=uOrtho>.5?uWorldRot[2]:normalize(cameraPosition-vWorld);
   float k=floor(vPaint.w+.5);
   bool car=vInfo.y>.5;
   float night=max(0.,uMoment-1.),dusk=1.-abs(uMoment-1.);
   float lum=dusk*.24+night;
   vec3 base=vPaint.rgb*vPaint.rgb;
   float sky=clamp(.48+.52*n.y,0.,1.);
   float sun=castShadow(vWorld,n,.86);
   vec3 up=timeColor(vec3(.52,.616,.702),vec3(.52,.446,.467),vec3(.107,.162,.259));
   vec3 down=timeColor(vec3(.331,.304,.265),vec3(.298,.194,.148),vec3(.048,.057,.099));
   vec3 light=timeColor(vec3(1.012,.932,.781),vec3(1.65,.891,.405),vec3(.103,.161,.25));
   vec3 c=base*(mix(down,up,sky)+light*max(0.,dot(n,uLight))*sun);
   if(uMoment>.01){
     vec2 lamp=texture2D(uLamplight,(vWorld.xz+vec2(600.,480.))/vec2(1200.,960.)).rg;
     lamp=lamp*lamp*2.5;
     vec3 emission=lamp.x*vec3(1.18,.812,.467)+lamp.y*vec3(.88,.976,1.12);
     c+=base*lum*(emission*(.63+.37*sky)+vec3(.05,.052,.064));
   }
   if(car){
     float rim=pow(max(0.,1.-abs(dot(eye,n))),3.);
     float gloss=pow(max(0.,dot(normalize(eye+uLight),n)),81.);
     if(k==1.||k==0.||k==4.||k==3.){
       vec3 ref=reflect(-eye,n);
       float high=smoothstep(-.3,.53,ref.y);
       vec3 env=timeColor(vec3(.166,.235,.292),vec3(.229,.159,.113),vec3(.016,.035,.068));
       c+=env*(.25+.75*high+.72*rim)*(k==1.?.78:.06+rim*.25);
       c+=light*gloss*sun*(k==0.?.335:.56);
     }
     if(k==6.&&dot(vec4(vWorld,1.),vPlane)>.51)c+=vec3(1.68,1.48,1.1)*lum;
     if(k==7.)c+=vec3(1.18,.033,.009)*(.41*lum+.19+.57*vInfo.z);
     if(k==9.)c+=vec3(1.02,.34,.06)*lum;
   }
   c=max(c,vec3(0.));
   vec3 outColor=sqrt(c/sqrt(vec3(1.)+.74*c*c))*1.012+vec3(.011,.012,.014);
   if(uOrtho<.5){
    float haze=smoothstep(390.,1480.,distance(cameraPosition,vWorld))*smoothstep(-.26,.13,-eye.y);
    if(haze>.001)outColor=mix(outColor,skyBlue(-eye),haze*.55);
   }
   gl_FragColor=vec4(outColor,1.);
 }
`;function Wu(i,e,t,n,s,r,a,o,l,c,h,u=!1){let f=Math.cos(o),d=Math.sin(o),g=[];for(let m=0;m<48;m++){let p=2*Math.PI*m/48*(h?-1:1),x=r*Math.cos(p),_=a*Math.sin(p);g.push([t+x*f+_*d,n,s+_*f-x*d])}let M=Array.from({length:c},(m,p)=>(.043+Math.abs(.11*t+.069*s)+p/c+.04*Math.sin(p))%1);return{id:i,name:e,points:g,speed:l,phases:M,practice:!0,run:!0,closed:!0,dribble:u}}function qu(){let i=[],e=[13.61,39.42,65.21],t=[181.25,194.1,206.96];for(let n=0;n<3;n++)for(let s=0;s<3;s++){let r=3*n+s;i.push(Wu("gym"+r,"篮球场热身",t[s]*1.4,1.67*1.4,e[n]*1.4,3.4+.54*(r%3),7.25+r%4*.57,.135*Math.sin(r*4),1.84+r%4*.125,r===2||r===4?4:3,r%2===0,(n+s)%3===0))}for(let n=0;n<6;n++){let s=374.19199999999995+(n%3-1)*20,r=23.42*1.4+(n<3?-1:1)*23;i.push(Wu("pitch"+n,"足球场热身",s,4.154*1.4,r,4.2+.55*(n%4),14.6+n%3*1.08,.16*Math.cos(n),2.29+.25*(n%4),n===0||n===4?3:2,n%2===1))}return i}var jc=[{id:"ziwei-s",name:"紫薇路南行",closed:!1,speed:10.7,phases:[.046,.126,.178,.244,.329,.397,.469,.529,.594,.658,.73,.823,.913],points:[[-467.409,-20.104,-314.476],[-467.399,-20.104,-312.124],[-467.39,-20.104,-309.773],[-467.381,-20.104,-307.421],[-467.372,-20.104,-305.07],[-467.362,-20.104,-302.718],[-467.351,-20.104,-300.375],[-467.338,-20.104,-298.024],[-467.324,-20.104,-295.673],[-467.31,-20.104,-293.321],[-467.296,-20.104,-290.97],[-467.283,-20.104,-288.618],[-467.269,-20.104,-286.271],[-467.25,-20.104,-283.926],[-467.23,-20.104,-281.575],[-467.211,-20.104,-279.223],[-467.191,-20.104,-276.872],[-467.172,-20.104,-274.521],[-467.15,-20.104,-272.183],[-467.123,-20.104,-269.832],[-467.096,-20.104,-267.48],[-467.069,-20.104,-265.129],[-467.042,-20.104,-262.778],[-467.011,-20.104,-260.445],[-466.975,-20.104,-258.094],[-466.938,-20.104,-255.743],[-466.901,-20.104,-253.392],[-466.861,-20.104,-251.067],[-466.81,-20.104,-248.717],[-466.758,-20.104,-246.366],[-466.707,-20.104,-244.016],[-466.625,-20.104,-241.749],[-466.532,-20.104,-239.399],[-466.438,-20.104,-237.05],[-466.33,-20.104,-234.795],[-466.191,-20.104,-232.448],[-466.051,-20.104,-230.1],[-465.908,-20.104,-227.842],[-465.718,-20.104,-225.512],[-465.528,-20.104,-223.168],[-465.339,-20.104,-220.895],[-465.097,-20.104,-218.599],[-464.851,-20.104,-216.261],[-464.608,-20.104,-214.014],[-464.305,-20.104,-211.718],[-463.997,-20.104,-209.387],[-463.692,-20.104,-207.203],[-463.317,-20.104,-204.885],[-462.942,-20.104,-202.564],[-462.553,-20.104,-200.409],[-462.102,-20.104,-198.101],[-461.658,-20.104,-195.834],[-461.162,-20.104,-193.696],[-460.628,-20.104,-191.406],[-460.096,-20.104,-189.272],[-459.492,-20.104,-186.999],[-458.904,-20.104,-184.806],[-458.252,-20.104,-182.621],[-457.578,-20.104,-180.368],[-456.907,-20.104,-178.275],[-456.163,-20.104,-176.044],[-455.449,-20.104,-173.944],[-454.643,-20.104,-171.757],[-453.831,-20.104,-169.553],[-453.019,-20.104,-167.509],[-452.137,-20.104,-165.329],[-451.291,-20.104,-163.302],[-450.341,-20.104,-161.151],[-449.407,-20.104,-159.04],[-448.443,-20.104,-157.018],[-447.426,-20.104,-154.898],[-446.443,-20.104,-152.933],[-445.36,-20.104,-150.845],[-444.282,-20.104,-148.768],[-443.194,-20.104,-146.685],[-442.106,-20.104,-144.6],[-441.018,-20.104,-142.528],[-439.924,-20.104,-140.446],[-438.834,-20.104,-138.375],[-437.735,-20.104,-136.296],[-436.637,-20.104,-134.217],[-435.539,-20.104,-132.148],[-434.436,-20.104,-130.071],[-433.334,-20.104,-127.997],[-432.229,-20.104,-125.928],[-431.122,-20.104,-123.854],[-430.018,-20.104,-121.786],[-428.906,-20.104,-119.714],[-427.795,-20.104,-117.642],[-426.687,-20.104,-115.577],[-425.572,-20.104,-113.506],[-424.457,-20.104,-111.436],[-423.345,-20.104,-109.372],[-422.226,-20.104,-107.304],[-421.108,-20.104,-105.235],[-420.001,-20.104,-103.184],[-418.898,-20.104,-101.114],[-417.792,-20.104,-99.039],[-416.696,-20.104,-96.979],[-415.608,-20.104,-94.906],[-414.515,-20.104,-92.824],[-413.435,-20.104,-90.762],[-412.359,-20.104,-88.678],[-411.28,-20.104,-86.588],[-410.219,-20.104,-84.525],[-409.155,-20.104,-82.429],[-408.091,-20.104,-80.332],[-407.049,-20.104,-78.261],[-406.001,-20.104,-76.156],[-404.952,-20.104,-74.052],[-403.932,-20.104,-71.973],[-402.901,-20.104,-69.86],[-401.885,-20.104,-67.774],[-400.874,-20.104,-65.658],[-399.861,-20.104,-63.536],[-398.876,-20.104,-61.446],[-397.882,-20.104,-59.315],[-396.893,-20.104,-57.201],[-395.89,-20.104,-55.081],[-394.884,-20.104,-52.956],[-393.882,-20.104,-50.854],[-392.865,-20.104,-48.734],[-391.851,-20.104,-46.622],[-390.829,-20.104,-44.519],[-389.802,-20.104,-42.404],[-388.779,-20.104,-40.311],[-387.741,-20.104,-38.201],[-386.702,-20.104,-36.091],[-385.666,-20.104,-34.004],[-384.617,-20.104,-31.899],[-383.575,-20.104,-29.809],[-382.519,-20.104,-27.713],[-381.461,-20.104,-25.613],[-380.408,-20.104,-23.533],[-379.34,-20.104,-21.438],[-378.272,-20.104,-19.343],[-377.208,-20.104,-17.268],[-376.131,-20.104,-15.178],[-375.055,-20.104,-13.09],[-374.019,-20.104,-11.03],[-372.964,-20.104,-8.929],[-371.936,-20.104,-6.87],[-370.904,-20.104,-4.757],[-369.872,-20.104,-2.644],[-368.875,-20.104,-.572],[-367.867,-20.104,1.553],[-366.861,-20.104,3.673],[-365.896,-20.104,5.763],[-364.913,-20.104,7.899],[-363.962,-20.104,9.988],[-363.005,-20.104,12.136],[-362.047,-20.104,14.283],[-361.135,-20.104,16.388],[-360.205,-20.104,18.547],[-359.307,-20.104,20.656],[-358.405,-20.104,22.827],[-357.503,-20.104,24.996],[-356.651,-20.104,27.12],[-355.777,-20.104,29.303],[-354.965,-20.104,31.399],[-354.137,-20.104,33.6],[-353.344,-20.104,35.726],[-352.569,-20.104,37.923],[-351.788,-20.104,40.14],[-351.073,-20.104,42.272],[-350.338,-20.104,44.505],[-349.651,-20.104,46.643],[-348.962,-20.104,48.892],[-348.277,-20.104,51.125],[-347.658,-20.104,53.298],[-347.016,-20.104,55.56],[-346.425,-20.104,57.731],[-345.829,-20.104,60.006],[-345.262,-20.104,62.196],[-344.716,-20.104,64.467],[-344.167,-20.104,66.753],[-343.675,-20.104,68.949],[-343.172,-20.104,71.246],[-342.739,-20.104,73.331],[-342.324,-20.104,75.644],[-341.908,-20.104,77.958],[-341.582,-20.104,80.087],[-341.245,-20.107,82.415],[-340.922,-20.119,84.664],[-340.666,-20.145,86.907],[-340.399,-20.168,89.243],[-340.156,-20.177,91.454],[-339.955,-20.181,93.781],[-339.753,-20.181,96.124],[-339.569,-20.181,98.349],[-339.425,-20.18,100.68],[-339.281,-20.169,103.027],[-339.139,-20.145,105.338],[-339.05,-20.121,107.611],[-338.958,-20.105,109.96],[-338.866,-20.104,112.31],[-338.81,-20.104,114.56],[-338.766,-20.104,116.911],[-338.722,-20.104,119.262],[-338.688,-20.104,121.523],[-338.688,-20.104,123.872],[-338.688,-20.104,126.223],[-338.688,-20.104,128.574],[-338.688,-20.104,130.926],[-338.688,-20.104,133.277],[-338.688,-20.104,135.629],[-338.688,-20.104,137.98],[-338.688,-20.104,140.332],[-338.688,-20.104,142.683],[-338.688,-20.104,145.035],[-338.688,-20.104,147.386],[-338.688,-20.104,149.737],[-338.688,-20.104,152.089],[-338.688,-20.104,154.44],[-338.688,-20.104,156.792],[-338.688,-20.105,159.143],[-338.688,-20.116,161.495],[-338.688,-20.13,163.846],[-338.688,-20.139,166.197],[-338.688,-20.142,168.549],[-338.688,-20.142,170.9],[-338.688,-20.142,173.252],[-338.688,-20.142,175.603],[-338.688,-20.142,177.955],[-338.688,-20.142,180.306],[-338.688,-20.142,182.658],[-338.688,-20.142,185.009],[-338.688,-20.141,187.36],[-338.688,-20.134,189.712],[-338.688,-20.121,192.063],[-338.688,-20.109,194.415],[-338.688,-20.104,196.766],[-338.688,-20.104,199.118],[-338.688,-20.104,201.469],[-338.688,-20.104,203.82],[-338.688,-20.104,206.172],[-338.688,-20.104,208.523],[-338.688,-20.104,210.875],[-338.688,-20.104,213.226],[-338.688,-20.104,215.578],[-338.688,-20.104,217.929],[-338.688,-20.104,220.281],[-338.688,-20.104,222.632],[-338.688,-20.104,224.983],[-338.688,-20.104,227.335],[-338.688,-20.104,229.686],[-338.688,-20.104,232.038],[-338.688,-20.104,234.389],[-338.688,-20.104,236.741],[-338.688,-20.104,239.092],[-338.688,-20.104,241.443],[-338.688,-20.104,243.795],[-338.688,-20.104,246.146],[-338.688,-20.105,248.498],[-338.688,-20.119,250.849],[-338.688,-20.144,253.201],[-338.688,-20.169,255.552],[-338.688,-20.18,257.903],[-338.688,-20.181,260.255],[-338.688,-20.181,262.606],[-338.688,-20.181,264.958],[-338.688,-20.176,267.309],[-338.688,-20.16,269.661],[-338.688,-20.132,272.012],[-338.688,-20.106,274.364],[-338.688,-20.104,276.715],[-338.688,-20.104,279.066],[-338.688,-20.104,281.418],[-338.688,-20.104,283.769],[-338.688,-20.104,286.121],[-338.688,-20.104,288.472],[-338.688,-20.104,290.824],[-338.688,-20.104,293.175],[-338.688,-20.104,295.526],[-338.688,-20.104,297.878],[-338.688,-20.104,300.229],[-338.688,-20.104,302.581],[-338.688,-20.104,304.932],[-338.688,-20.104,307.284],[-338.688,-20.104,309.635],[-338.688,-20.104,311.987],[-338.688,-20.104,314.338],[-338.688,-20.104,316.689],[-338.688,-20.104,319.041],[-338.688,-20.104,321.392],[-338.688,-20.104,323.744],[-338.688,-20.104,326.095],[-338.688,-20.104,328.447],[-338.688,-20.104,330.798],[-338.688,-20.104,333.149],[-338.688,-20.104,335.501],[-338.688,-20.104,337.852],[-338.688,-20.104,340.204],[-338.688,-20.104,342.555],[-338.688,-20.104,344.907],[-338.688,-20.104,347.258],[-338.688,-20.104,349.61],[-338.688,-20.104,351.961],[-338.688,-20.104,354.312],[-338.688,-20.104,356.664],[-338.688,-20.104,359.015],[-338.688,-20.104,361.367],[-338.688,-20.104,363.718],[-338.688,-20.104,366.07],[-338.688,-20.104,368.421],[-338.688,-20.104,370.772],[-338.688,-20.104,373.124],[-338.688,-20.104,375.475],[-338.688,-20.104,377.827],[-338.688,-20.104,380.178],[-338.688,-20.104,382.53],[-338.688,-20.104,384.881],[-338.688,-20.104,387.233]],edges:[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[-1,0],[-3,2],[-4,4],[-2,2],[-1,0],[0,0],[0,0],[0,0],[0,0],[1,-1],[2,0],[0,1],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[-2,0],[-3,2],[-4,4],[-4,4],[-4,4],[-4,4],[-4,4],[-4,4],[-4,4],[-4,4],[-4,4],[-4,4],[-3,4],[-1,3],[0,1],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]]},{id:"ziwei-n",name:"紫薇路北行",closed:!1,speed:11.3,phases:[.027,.096,.163,.241,.287,.354,.439,.506,.589,.665,.744,.807,.904],points:[[-324.912,-20.104,387.233],[-324.912,-20.104,384.883],[-324.912,-20.104,382.533],[-324.912,-20.104,380.183],[-324.912,-20.104,377.833],[-324.912,-20.104,375.483],[-324.912,-20.104,373.133],[-324.912,-20.104,370.783],[-324.912,-20.104,368.433],[-324.912,-20.104,366.083],[-324.912,-20.104,363.733],[-324.912,-20.104,361.383],[-324.912,-20.104,359.034],[-324.912,-20.104,356.684],[-324.912,-20.104,354.334],[-324.912,-20.104,351.984],[-324.912,-20.104,349.634],[-324.912,-20.104,347.284],[-324.912,-20.104,344.934],[-324.912,-20.104,342.584],[-324.912,-20.104,340.234],[-324.912,-20.104,337.884],[-324.912,-20.104,335.534],[-324.912,-20.104,333.185],[-324.912,-20.104,330.835],[-324.912,-20.104,328.485],[-324.912,-20.104,326.135],[-324.912,-20.104,323.785],[-324.912,-20.104,321.435],[-324.912,-20.104,319.085],[-324.912,-20.104,316.735],[-324.912,-20.104,314.385],[-324.912,-20.104,312.035],[-324.912,-20.104,309.685],[-324.912,-20.104,307.335],[-324.912,-20.104,304.986],[-324.912,-20.104,302.636],[-324.912,-20.104,300.286],[-324.912,-20.104,297.936],[-324.912,-20.104,295.586],[-324.912,-20.104,293.236],[-324.912,-20.104,290.886],[-324.912,-20.104,288.536],[-324.912,-20.104,286.186],[-324.912,-20.104,283.836],[-324.912,-20.104,281.486],[-324.912,-20.104,279.137],[-324.912,-20.104,276.787],[-324.912,-20.104,274.437],[-324.912,-20.111,272.087],[-324.912,-20.134,269.737],[-324.912,-20.156,267.387],[-324.912,-20.17,265.037],[-324.912,-20.176,262.687],[-324.912,-20.176,260.337],[-324.912,-20.168,257.987],[-324.912,-20.151,255.637],[-324.912,-20.128,253.287],[-324.912,-20.11,250.938],[-324.912,-20.104,248.588],[-324.912,-20.104,246.238],[-324.912,-20.104,243.888],[-324.912,-20.104,241.538],[-324.912,-20.104,239.188],[-324.912,-20.104,236.838],[-324.912,-20.104,234.488],[-324.912,-20.104,232.138],[-324.912,-20.104,229.788],[-324.912,-20.104,227.438],[-324.912,-20.104,225.089],[-324.912,-20.104,222.739],[-324.912,-20.104,220.389],[-324.912,-20.104,218.039],[-324.912,-20.104,215.689],[-324.912,-20.104,213.339],[-324.912,-20.104,210.989],[-324.912,-20.104,208.639],[-324.912,-20.104,206.289],[-324.912,-20.104,203.939],[-324.912,-20.104,201.589],[-324.912,-20.104,199.239],[-324.912,-20.104,196.89],[-324.912,-20.099,194.54],[-324.912,-20.088,192.19],[-324.912,-20.074,189.84],[-324.912,-20.067,187.49],[-324.912,-20.066,185.14],[-324.912,-20.066,182.79],[-324.912,-20.066,180.44],[-324.912,-20.066,178.09],[-324.912,-20.066,175.74],[-324.912,-20.066,173.39],[-324.912,-20.066,171.041],[-324.912,-20.066,168.691],[-324.912,-20.069,166.341],[-324.912,-20.078,163.991],[-324.912,-20.091,161.641],[-324.912,-20.103,159.291],[-324.912,-20.104,156.941],[-324.912,-20.104,154.591],[-324.912,-20.104,152.241],[-324.912,-20.104,149.891],[-324.912,-20.104,147.541],[-324.912,-20.104,145.191],[-324.912,-20.104,142.842],[-324.912,-20.104,140.492],[-324.912,-20.104,138.142],[-324.912,-20.104,135.792],[-324.912,-20.104,133.442],[-324.912,-20.104,131.092],[-324.912,-20.104,128.742],[-324.912,-20.104,126.392],[-324.912,-20.104,124.042],[-324.912,-20.104,121.692],[-324.94,-20.104,119.431],[-324.984,-20.104,117.082],[-325.028,-20.104,114.732],[-325.075,-20.104,112.441],[-325.165,-20.104,110.131],[-325.256,-20.104,107.783],[-325.348,-20.104,105.434],[-325.468,-20.104,103.194],[-325.613,-20.105,100.849],[-325.757,-20.106,98.503],[-325.912,-20.108,96.281],[-326.114,-20.108,93.94],[-326.317,-20.106,91.599],[-326.52,-20.104,89.369],[-326.783,-20.104,87.056],[-327.05,-20.104,84.721],[-327.312,-20.104,82.507],[-327.645,-20.104,80.21],[-327.981,-20.104,77.885],[-328.314,-20.104,75.72],[-328.728,-20.104,73.415],[-329.143,-20.104,71.102],[-329.564,-20.104,68.988],[-330.066,-20.104,66.693],[-330.566,-20.104,64.412],[-331.092,-20.104,62.205],[-331.641,-20.104,59.92],[-332.183,-20.104,57.736],[-332.779,-20.104,55.463],[-333.373,-20.104,53.195],[-333.984,-20.104,51.02],[-334.626,-20.104,48.76],[-335.256,-20.104,46.599],[-335.944,-20.104,44.352],[-336.633,-20.104,42.107],[-337.329,-20.104,39.966],[-338.064,-20.104,37.734],[-338.782,-20.104,35.6],[-339.563,-20.104,33.384],[-340.343,-20.104,31.169],[-341.128,-20.104,29.056],[-341.955,-20.104,26.857],[-342.76,-20.104,24.754],[-343.632,-20.104,22.573],[-344.505,-20.104,20.391],[-345.377,-20.104,18.276],[-346.279,-20.104,16.106],[-347.166,-20.104,13.994],[-348.096,-20.104,11.836],[-349.026,-20.104,9.678],[-349.953,-20.104,7.58],[-350.91,-20.104,5.434],[-351.852,-20.104,3.328],[-352.83,-20.104,1.204],[-353.812,-20.104,-.93],[-354.785,-20.104,-3.012],[-355.792,-20.104,-5.135],[-356.799,-20.104,-7.258],[-357.804,-20.104,-9.326],[-358.835,-20.104,-11.437],[-359.855,-20.104,-13.52],[-360.9,-20.104,-15.604],[-361.955,-20.104,-17.704],[-362.994,-20.104,-19.759],[-364.07,-20.104,-21.848],[-365.146,-20.104,-23.937],[-366.209,-20.104,-26.011],[-367.276,-20.104,-28.104],[-368.343,-20.104,-30.198],[-369.393,-20.104,-32.278],[-370.45,-20.104,-34.377],[-371.5,-20.104,-36.462],[-372.545,-20.104,-38.561],[-373.593,-20.104,-40.664],[-374.626,-20.104,-42.751],[-375.664,-20.104,-44.86],[-376.701,-20.104,-46.968],[-377.72,-20.104,-49.062],[-378.747,-20.104,-51.175],[-379.762,-20.104,-53.27],[-380.778,-20.104,-55.389],[-381.794,-20.104,-57.508],[-382.792,-20.104,-59.609],[-383.798,-20.104,-61.734],[-384.79,-20.104,-63.837],[-385.783,-20.104,-65.967],[-386.777,-20.104,-68.096],[-387.768,-20.104,-70.182],[-388.781,-20.104,-72.302],[-389.783,-20.104,-74.39],[-390.812,-20.104,-76.499],[-391.843,-20.104,-78.611],[-392.867,-20.104,-80.686],[-393.914,-20.104,-82.79],[-394.962,-20.104,-84.893],[-396.007,-20.104,-86.961],[-397.07,-20.104,-89.057],[-398.133,-20.104,-91.15],[-399.196,-20.104,-93.213],[-400.274,-20.104,-95.301],[-401.348,-20.104,-97.378],[-402.431,-20.104,-99.443],[-403.523,-20.104,-101.524],[-404.61,-20.104,-103.594],[-405.708,-20.104,-105.654],[-406.813,-20.104,-107.728],[-407.916,-20.104,-109.798],[-409.022,-20.104,-111.846],[-410.139,-20.104,-113.913],[-411.257,-20.104,-115.98],[-412.368,-20.104,-118.043],[-413.482,-20.104,-120.112],[-414.597,-20.104,-122.181],[-415.704,-20.104,-124.245],[-416.815,-20.104,-126.316],[-417.925,-20.104,-128.387],[-419.029,-20.104,-130.453],[-420.135,-20.104,-132.526],[-421.24,-20.104,-134.595],[-422.34,-20.104,-136.666],[-423.443,-20.104,-138.742],[-424.539,-20.104,-140.809],[-425.637,-20.104,-142.887],[-426.735,-20.104,-144.965],[-427.824,-20.104,-147.035],[-428.917,-20.104,-149.115],[-430.004,-20.104,-151.186],[-431.091,-20.104,-153.27],[-432.178,-20.104,-155.352],[-433.255,-20.104,-157.428],[-434.337,-20.104,-159.514],[-435.297,-20.104,-161.465],[-436.313,-20.104,-163.584],[-437.229,-20.104,-165.561],[-438.178,-20.104,-167.711],[-439.052,-20.104,-169.718],[-439.928,-20.104,-171.883],[-440.798,-20.104,-174.035],[-441.564,-20.104,-176.106],[-442.377,-20.104,-178.311],[-443.083,-20.104,-180.369],[-443.826,-20.104,-182.598],[-444.487,-20.104,-184.676],[-445.161,-20.104,-186.928],[-445.778,-20.104,-189.031],[-446.379,-20.104,-191.292],[-446.978,-20.104,-193.546],[-447.48,-20.104,-195.684],[-448.014,-20.104,-197.972],[-448.447,-20.104,-200.053],[-448.897,-20.104,-202.359],[-449.299,-20.104,-204.494],[-449.674,-20.104,-206.811],[-450.049,-20.104,-209.131],[-450.353,-20.104,-211.29],[-450.66,-20.104,-213.62],[-450.961,-20.104,-215.904],[-451.197,-20.104,-218.145],[-451.443,-20.104,-220.482],[-451.669,-20.104,-222.711],[-451.859,-20.104,-225.042],[-452.049,-20.104,-227.384],[-452.222,-20.104,-229.624],[-452.361,-20.104,-231.964],[-452.501,-20.104,-234.309],[-452.633,-20.104,-236.593],[-452.725,-20.104,-238.904],[-452.819,-20.104,-241.252],[-452.912,-20.104,-243.599],[-452.968,-20.104,-245.861],[-453.019,-20.104,-248.21],[-453.07,-20.104,-250.559],[-453.115,-20.104,-252.882],[-453.152,-20.104,-255.231],[-453.189,-20.104,-257.581],[-453.226,-20.104,-259.93],[-453.26,-20.104,-262.262],[-453.286,-20.104,-264.611],[-453.313,-20.104,-266.961],[-453.34,-20.104,-269.311],[-453.367,-20.104,-271.66],[-453.391,-20.104,-273.997],[-453.41,-20.104,-276.346],[-453.43,-20.104,-278.696],[-453.449,-20.104,-281.046],[-453.469,-20.104,-283.396],[-453.488,-20.104,-285.746],[-453.503,-20.104,-288.085],[-453.517,-20.104,-290.435],[-453.531,-20.104,-292.785],[-453.545,-20.104,-295.135],[-453.558,-20.104,-297.485],[-453.572,-20.104,-299.834],[-453.584,-20.104,-302.176],[-453.593,-20.104,-304.526],[-453.603,-20.104,-306.876],[-453.612,-20.104,-309.226],[-453.621,-20.104,-311.576],[-453.63,-20.104,-313.926],[-453.64,-20.104,-316.275]],edges:[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[2,-2],[7,-4],[8,-5],[7,-3],[6,-1],[6,-1],[7,-3],[7,-3],[3,-5],[1,-4],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[1,0],[3,-1],[4,-3],[4,-4],[4,-4],[4,-4],[4,-4],[4,-4],[4,-4],[4,-4],[4,-4],[4,-4],[4,-4],[2,-4],[0,-2],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[1,-1],[2,-2],[3,-3],[3,-2],[1,-1],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]]},{id:"central",name:"校西路 · 环馆路 · 学苑桥 · 艺林路",closed:!0,speed:5.6,phases:[.041,.109,.176,.223,.327,.418,.497,.583,.652,.719,.789,.867,.938],points:[[-307.09,-13.59,-68.884],[-307.819,-13.697,-67.715],[-308.407,-13.833,-66.421],[-308.858,-13.998,-64.952],[-309.158,-14.159,-63.304],[-309.302,-14.363,-61.479],[-309.296,-14.683,-59.497],[-309.242,-14.828,-58.452],[-309.161,-14.93,-57.408],[-309.053,-15.054,-56.326],[-308.991,-15.098,-55.786],[-308.925,-15.113,-55.247],[-308.615,-15.179,-53.039],[-308.25,-15.243,-50.803],[-307.847,-15.308,-48.55],[-307.413,-15.376,-46.29],[-306.957,-15.446,-44.025],[-306.481,-15.511,-41.757],[-305.99,-15.579,-39.488],[-305.484,-15.65,-37.218],[-304.968,-15.722,-34.947],[-304.441,-15.791,-32.676],[-303.906,-15.857,-30.403],[-303.363,-15.924,-28.131],[-302.815,-15.99,-25.858],[-302.261,-16.054,-23.585],[-301.703,-16.112,-21.313],[-301.14,-16.165,-19.041],[-300.573,-16.221,-16.769],[-300.003,-16.272,-14.498],[-299.429,-16.319,-12.228],[-298.851,-16.359,-9.959],[-298.27,-16.394,-7.69],[-297.686,-16.426,-5.423],[-297.098,-16.451,-3.155],[-296.508,-16.469,-.889],[-295.914,-16.482,1.377],[-295.317,-16.489,3.643],[-294.717,-16.492,5.907],[-294.115,-16.489,8.171],[-293.509,-16.487,10.435],[-292.901,-16.487,12.697],[-292.29,-16.481,14.959],[-291.677,-16.453,17.221],[-291.061,-16.388,19.482],[-290.442,-16.301,21.742],[-289.821,-16.208,24.001],[-289.197,-16.127,26.26],[-288.571,-16.066,28.518],[-287.942,-16.033,30.775],[-287.31,-16.04,33.031],[-286.675,-16.068,35.286],[-286.038,-16.104,37.541],[-285.398,-16.148,39.794],[-284.755,-16.197,42.047],[-284.109,-16.267,44.299],[-283.785,-16.32,45.424],[-283.46,-16.395,46.55],[-283.135,-16.472,47.675],[-282.808,-16.595,48.8],[-282.154,-16.853,51.049],[-281.825,-17.001,52.173],[-281.496,-17.18,53.297],[-281.166,-17.329,54.421],[-280.835,-17.54,55.544],[-280.67,-17.635,56.106],[-280.504,-17.693,56.668],[-280.172,-17.877,57.791],[-279.839,-18.047,58.914],[-279.505,-18.128,60.036],[-278.835,-18.318,62.281],[-278.163,-18.47,64.525],[-277.487,-18.604,66.767],[-276.808,-18.734,69.009],[-276.126,-18.851,71.25],[-275.441,-18.957,73.49],[-274.753,-19.049,75.729],[-274.062,-19.127,77.967],[-273.368,-19.192,80.205],[-272.671,-19.243,82.442],[-271.972,-19.284,84.681],[-271.271,-19.314,86.921],[-270.57,-19.332,89.161],[-269.872,-19.343,91.398],[-269.178,-19.347,93.634],[-268.489,-19.346,95.868],[-267.807,-19.34,98.102],[-267.133,-19.331,100.335],[-266.467,-19.32,102.57],[-265.811,-19.308,104.807],[-265.164,-19.296,107.045],[-264.527,-19.284,109.285],[-263.899,-19.273,111.529],[-263.28,-19.265,113.777],[-262.668,-19.257,116.031],[-262.059,-19.251,118.293],[-261.449,-19.246,120.556],[-260.837,-19.244,122.806],[-260.216,-19.243,125.039],[-259.579,-19.244,127.258],[-258.922,-19.245,129.466],[-258.241,-19.247,131.673],[-257.54,-19.25,133.89],[-256.83,-19.253,136.12],[-256.142,-19.242,138.323],[-255.813,-19.23,139.412],[-255.493,-19.195,140.503],[-254.898,-19.068,142.667],[-254.364,-19.006,144.823],[-253.896,-18.985,146.984],[-253.495,-18.984,149.158],[-253.156,-18.984,151.353],[-253.008,-18.984,152.461],[-252.94,-18.984,153.015],[-252.874,-18.956,153.57],[-252.642,-18.956,155.812],[-252.45,-18.956,158.077],[-252.291,-18.956,160.362],[-252.158,-18.956,162.661],[-252.045,-18.956,164.971],[-251.948,-18.956,167.29],[-251.865,-18.956,169.613],[-251.794,-18.956,171.94],[-251.732,-18.956,174.269],[-251.68,-18.956,176.601],[-251.636,-18.956,178.934],[-251.6,-18.956,181.268],[-251.57,-18.956,183.603],[-251.548,-18.956,185.94],[-251.531,-18.956,188.278],[-251.519,-18.956,190.618],[-251.511,-18.956,192.96],[-251.506,-18.956,195.303],[-251.503,-18.956,197.648],[-251.501,-18.956,199.994],[-251.501,-18.956,200.581],[-251.501,-18.984,201.168],[-251.501,-18.984,202.341],[-251.5,-18.984,204.689],[-251.5,-18.984,207.037],[-251.5,-18.945,209.385],[-251.5,-18.934,209.972],[-251.5,-18.839,210.559],[-251.5,-18.642,211.733],[-251.5,-18.447,212.907],[-251.5,-18.289,214.081],[-251.5,-18.131,215.255],[-251.5,-18.08,215.842],[-251.5,-18.075,216.429],[-251.5,-18.054,218.777],[-251.5,-18.076,221.125],[-251.5,-18.04,223.473],[-251.5,-18.035,224.061],[-251.5,-18.002,224.648],[-251.5,-17.937,225.822],[-251.5,-17.801,228.17],[-251.5,-17.667,230.518],[-251.5,-17.606,231.692],[-251.5,-17.574,232.279],[-251.5,-17.577,232.866],[-251.5,-17.62,235.214],[-251.5,-17.703,237.562],[-251.5,-17.713,238.736],[-251.5,-17.704,239.91],[-251.5,-17.665,242.259],[-251.5,-17.604,244.607],[-251.5,-17.516,246.955],[-251.5,-17.446,248.129],[-251.5,-17.352,249.303],[-251.5,-16.977,251.651],[-251.5,-16.522,253.999],[-251.5,-16.418,254.586],[-251.5,-16.362,255.173],[-251.5,-16.289,256.347],[-251.5,-16.175,258.695],[-251.5,-16.086,261.043],[-251.5,-16.001,263.392],[-251.5,-15.92,265.739],[-251.5,-15.841,268.087],[-251.499,-15.763,270.435],[-251.498,-15.687,272.782],[-251.496,-15.612,275.128],[-251.493,-15.536,277.474],[-251.489,-15.461,279.819],[-251.482,-15.385,282.164],[-251.474,-15.309,284.508],[-251.463,-15.232,286.851],[-251.45,-15.154,289.195],[-251.434,-15.076,291.538],[-251.416,-14.998,293.882],[-251.395,-14.919,296.228],[-251.375,-14.841,298.574],[-251.356,-14.763,300.916],[-251.344,-14.686,303.249],[-251.343,-14.611,305.571],[-251.36,-14.551,307.881],[-251.399,-14.702,310.18],[-251.414,-14.742,310.754],[-251.429,-14.813,311.328],[-251.466,-14.958,312.475],[-251.559,-15.252,314.779],[-251.667,-15.534,317.111],[-251.719,-15.655,318.26],[-251.743,-15.715,318.834],[-251.765,-15.746,319.409],[-251.811,-15.63,321.618],[-251.803,-15.554,322.665],[-251.766,-15.46,323.711],[-251.699,-15.37,324.683],[-251.595,-15.325,325.652],[-251.276,-15.247,327.436],[-250.808,-15.224,329.051],[-250.193,-15.201,330.499],[-249.438,-15.179,331.8],[-248.535,-15.15,332.978],[-247.481,-15.13,334.038],[-246.264,-15.1,334.987],[-244.877,-15.069,335.823],[-243.309,-15.088,336.542],[-241.582,-15.155,337.133],[-240.645,-15.215,337.386],[-239.699,-15.302,337.602],[-237.69,-15.485,337.955],[-236.636,-15.554,338.095],[-235.579,-15.587,338.21],[-234.484,-15.586,338.308],[-233.388,-15.541,338.389],[-231.14,-15.441,338.512],[-228.854,-15.334,338.597],[-226.544,-15.225,338.659],[-224.218,-15.116,338.706],[-221.885,-15.006,338.743],[-219.547,-14.896,338.774],[-217.206,-14.786,338.801],[-214.864,-14.676,338.823],[-212.521,-14.566,338.843],[-210.177,-14.456,338.861],[-207.833,-14.346,338.876],[-205.488,-14.236,338.889],[-203.143,-14.125,338.901],[-200.798,-14.015,338.911],[-198.452,-13.905,338.919],[-196.106,-13.794,338.927],[-193.761,-13.684,338.933],[-191.414,-13.574,338.937],[-189.068,-13.464,338.941],[-186.723,-13.353,338.943],[-184.377,-13.243,338.944],[-182.032,-13.133,338.944],[-179.688,-13.023,338.941],[-177.344,-12.913,338.937],[-175.002,-12.803,338.929],[-172.66,-12.692,338.918],[-170.319,-12.582,338.904],[-167.978,-12.473,338.885],[-165.639,-12.362,338.862],[-163.3,-12.253,338.835],[-160.961,-12.143,338.802],[-158.624,-12.033,338.764],[-156.288,-11.923,338.719],[-153.954,-11.813,338.668],[-151.621,-11.704,338.61],[-149.29,-11.594,338.543],[-146.961,-11.485,338.467],[-144.636,-11.376,338.38],[-142.316,-11.267,338.28],[-140.002,-11.158,338.165],[-137.696,-11.05,338.033],[-135.402,-10.942,337.877],[-133.123,-10.835,337.693],[-130.864,-10.73,337.474],[-128.627,-10.624,337.213],[-126.416,-10.489,336.901],[-124.227,-10.297,336.53],[-123.142,-10.197,336.322],[-122.06,-10.132,336.097],[-119.91,-10.019,335.597],[-117.77,-9.96,335.031],[-115.635,-9.893,334.4],[-113.5,-9.825,333.71],[-111.363,-9.751,332.97],[-109.221,-9.675,332.186],[-107.077,-9.601,331.367],[-104.931,-9.525,330.522],[-102.783,-9.449,329.655],[-100.636,-9.377,328.772],[-98.49,-9.299,327.875],[-96.344,-9.226,326.967],[-94.201,-9.149,326.049],[-92.059,-9.057,325.123],[-89.919,-8.912,324.189],[-87.781,-8.746,323.249],[-85.646,-8.573,322.302],[-83.513,-8.399,321.349],[-81.384,-8.203,320.39],[-79.258,-8.012,319.425],[-78.196,-7.916,318.94],[-77.135,-7.788,318.454],[-75.016,-7.511,317.475],[-72.901,-7.204,316.49],[-70.789,-6.795,315.497],[-69.734,-6.577,314.999],[-68.681,-6.318,314.498],[-66.576,-5.818,313.491],[-64.475,-5.322,312.477],[-62.378,-4.827,311.455],[-61.854,-4.723,311.198],[-61.331,-4.646,310.941],[-60.285,-4.515,310.426],[-58.195,-4.261,309.389],[-56.11,-4.019,308.344],[-54.028,-3.839,307.292],[-51.951,-3.663,306.233],[-49.877,-3.497,305.165],[-47.808,-3.367,304.09],[-45.744,-3.242,303.007],[-43.683,-3.132,301.916],[-41.628,-3.039,300.817],[-39.578,-2.957,299.71],[-37.535,-2.883,298.595],[-35.498,-2.816,297.47],[-33.469,-2.765,296.336],[-31.45,-2.707,295.191],[-29.44,-2.659,294.034],[-27.442,-2.65,292.865],[-25.455,-2.612,291.681],[-24.466,-2.603,291.083],[-23.48,-2.628,290.481],[-22.497,-2.654,289.876],[-21.518,-2.644,289.266],[-20.542,-2.63,288.651],[-19.569,-2.644,288.032],[-17.634,-2.712,286.781],[-16.673,-2.747,286.148],[-15.715,-2.755,285.511],[-13.811,-2.779,284.221],[-11.925,-2.719,282.911],[-10.057,-2.564,281.579],[-8.208,-2.42,280.226],[-6.38,-2.352,278.85],[-4.576,-2.308,277.45],[-2.796,-2.281,276.026],[-1.044,-2.256,274.576],[.677,-2.231,273.1],[2.364,-2.208,271.596],[2.779,-2.208,271.216],[3.192,-2.242,270.834],[4.012,-2.313,270.063],[4.82,-2.385,269.286],[5.221,-2.42,268.894],[5.619,-2.486,268.5],[7.181,-2.793,266.902],[7.944,-2.948,266.091],[8.321,-2.995,265.682],[8.695,-3.011,265.27],[10.156,-3.05,263.602],[11.565,-3.052,261.895],[12.919,-3.027,260.15],[13.575,-3.019,259.263],[14.216,-2.993,258.366],[14.842,-2.92,257.46],[15.453,-2.783,256.544],[16.632,-2.512,254.684],[17.748,-2.265,252.788],[18.018,-2.207,252.308],[18.283,-2.17,251.826],[18.802,-2.174,250.857],[19.795,-2.19,248.89],[20.725,-2.215,246.891],[21.594,-2.264,244.86],[22.405,-2.313,242.798],[23.16,-2.36,240.705],[23.862,-2.417,238.583],[24.518,-2.472,236.434],[25.131,-2.529,234.259],[25.705,-2.586,232.063],[26.245,-2.649,229.851],[26.752,-2.714,227.624],[27.227,-2.779,225.387],[27.671,-2.847,223.144],[28.084,-2.917,220.895],[28.464,-2.986,218.642],[28.81,-3.055,216.386],[29.123,-3.123,214.125],[29.401,-3.19,211.86],[29.646,-3.256,209.59],[29.858,-3.318,207.314],[30.038,-3.379,205.033],[30.187,-3.437,202.752],[30.302,-3.491,200.472],[30.381,-3.541,198.198],[30.419,-3.586,195.932],[30.414,-3.626,193.671],[30.364,-3.661,191.407],[30.276,-3.692,189.126],[30.159,-3.72,186.819],[30.029,-3.749,184.487],[29.896,-3.792,182.147],[29.768,-3.901,179.809],[29.641,-4.055,177.467],[29.577,-4.135,176.3],[29.512,-4.172,175.133],[29.374,-4.235,172.81],[29.223,-4.279,170.498],[29.053,-4.323,168.195],[28.861,-4.366,165.9],[28.645,-4.412,163.613],[28.4,-4.458,161.335],[28.125,-4.505,159.067],[27.816,-4.554,156.808],[27.472,-4.6,154.558],[27.09,-4.654,152.318],[26.67,-4.71,150.09],[26.209,-4.771,147.871],[25.706,-4.832,145.664],[25.161,-4.899,143.471],[24.573,-4.97,141.291],[23.94,-5.043,139.125],[23.263,-5.115,136.977],[22.539,-5.198,134.845],[21.77,-5.287,132.732],[20.954,-5.376,130.64],[20.09,-5.472,128.568],[19.179,-5.576,126.518],[18.22,-5.673,124.493],[17.213,-5.793,122.493],[16.157,-5.903,120.519],[15.054,-6.031,118.574],[13.903,-6.162,116.66],[12.704,-6.295,114.776],[11.458,-6.441,112.926],[10.165,-6.59,111.112],[8.824,-6.74,109.335],[7.436,-6.902,107.596],[6.002,-7.068,105.899],[4.522,-7.24,104.244],[2.995,-7.412,102.633],[1.425,-7.592,101.067],[-.19,-7.773,99.549],[-1.849,-7.964,98.077],[-3.549,-8.169,96.654],[-5.29,-8.367,95.281],[-7.072,-8.564,93.958],[-8.892,-8.767,92.684],[-10.748,-8.985,91.462],[-12.639,-9.183,90.29],[-14.563,-9.391,89.168],[-16.518,-9.604,88.098],[-18.501,-9.808,87.08],[-20.512,-10.024,86.113],[-22.549,-10.223,85.198],[-24.608,-10.432,84.337],[-26.691,-10.637,83.527],[-28.795,-10.829,82.77],[-30.918,-11.02,82.065],[-33.059,-11.199,81.412],[-35.22,-11.382,80.81],[-37.396,-11.559,80.258],[-39.589,-11.725,79.754],[-41.799,-11.89,79.295],[-44.024,-12.044,78.879],[-46.265,-12.182,78.502],[-48.524,-12.315,78.158],[-50.8,-12.452,77.842],[-53.1,-12.582,77.544],[-55.418,-12.732,77.25],[-57.677,-12.929,76.943],[-58.752,-13.028,76.779],[-59.824,-13.093,76.593],[-61.765,-13.199,76.167],[-63.375,-13.24,75.654],[-64.537,-13.269,75.114],[-65.317,-13.282,74.607],[-65.954,-13.294,74.047],[-66.498,-13.304,73.396],[-66.941,-13.314,72.672],[-67.352,-13.325,71.738],[-67.75,-13.339,70.372],[-68.059,-13.371,68.61],[-68.254,-13.403,66.584],[-68.361,-13.436,64.403],[-68.413,-13.439,62.139],[-68.436,-13.44,59.831],[-68.445,-13.44,57.501],[-68.449,-13.44,55.159],[-68.45,-13.44,52.814],[-68.45,-13.44,50.466],[-68.45,-13.44,48.118],[-68.45,-13.44,45.77],[-68.45,-13.44,43.422],[-68.45,-13.437,41.074],[-68.45,-13.431,38.726],[-68.45,-13.426,36.378],[-68.45,-13.426,35.791],[-68.45,-13.374,35.204],[-68.45,-13.374,34.029],[-68.45,-13.374,31.681],[-68.45,-13.374,29.333],[-68.45,-13.374,26.985],[-68.45,-13.374,24.637],[-68.45,-13.374,22.289],[-68.45,-13.374,19.941],[-68.45,-13.374,17.593],[-68.45,-13.374,15.244],[-68.45,-13.374,12.896],[-68.45,-13.374,10.548],[-68.45,-13.374,9.961],[-68.45,-13.426,9.374],[-68.45,-13.427,8.2],[-68.45,-13.437,5.852],[-68.45,-13.5,3.504],[-68.45,-13.52,2.33],[-68.45,-13.512,1.156],[-68.45,-13.506,-.018],[-68.45,-13.464,-1.192],[-68.45,-13.381,-3.541],[-68.45,-13.299,-5.889],[-68.45,-13.26,-8.237],[-68.45,-13.221,-10.585],[-68.45,-13.178,-12.933],[-68.45,-13.129,-15.281],[-68.45,-13.074,-17.629],[-68.45,-13.014,-19.978],[-68.45,-12.948,-22.326],[-68.45,-12.875,-24.674],[-68.45,-12.796,-27.022],[-68.45,-12.712,-29.37],[-68.45,-12.623,-31.718],[-68.45,-12.529,-34.066],[-68.45,-12.43,-36.414],[-68.45,-12.326,-38.763],[-68.45,-12.218,-41.111],[-68.45,-12.107,-43.459],[-68.45,-11.993,-45.807],[-68.45,-11.876,-48.155],[-68.45,-11.757,-50.503],[-68.45,-11.637,-52.851],[-68.45,-11.515,-55.199],[-68.45,-11.393,-57.548],[-68.45,-11.27,-59.896],[-68.45,-11.147,-62.244],[-68.45,-11.024,-64.592],[-68.45,-10.902,-66.94],[-68.45,-10.781,-69.288],[-68.45,-10.661,-71.636],[-68.45,-10.544,-73.985],[-68.45,-10.428,-76.333],[-68.45,-10.314,-78.68],[-68.451,-10.204,-81.028],[-68.452,-10.097,-83.372],[-68.457,-9.994,-85.712],[-68.47,-9.895,-88.039],[-68.5,-9.793,-90.339],[-68.566,-9.674,-92.591],[-68.695,-9.486,-94.759],[-68.919,-9.354,-96.796],[-69.263,-9.262,-98.631],[-69.737,-9.218,-100.223],[-70.316,-9.187,-101.541],[-70.99,-9.163,-102.64],[-71.741,-9.141,-103.549],[-72.601,-9.12,-104.339],[-73.635,-9.097,-105.056],[-74.906,-9.073,-105.706],[-76.431,-9.04,-106.261],[-78.214,-8.999,-106.709],[-80.203,-8.896,-107.048],[-81.27,-8.838,-107.185],[-82.34,-8.748,-107.299],[-83.454,-8.655,-107.401],[-84.569,-8.585,-107.489],[-86.851,-8.48,-107.641],[-89.164,-8.406,-107.772],[-91.491,-8.326,-107.891],[-93.827,-8.243,-108.003],[-96.165,-8.155,-108.111],[-98.506,-8.065,-108.216],[-100.848,-7.972,-108.318],[-103.191,-7.876,-108.419],[-105.533,-7.779,-108.518],[-107.876,-7.681,-108.615],[-110.22,-7.582,-108.71],[-112.563,-7.481,-108.803],[-114.906,-7.378,-108.895],[-117.249,-7.275,-108.985],[-119.592,-7.171,-109.074],[-121.936,-7.068,-109.16],[-124.279,-6.965,-109.245],[-126.622,-6.863,-109.328],[-128.965,-6.763,-109.409],[-131.309,-6.664,-109.488],[-133.652,-6.568,-109.565],[-135.995,-6.476,-109.64],[-138.337,-6.387,-109.713],[-140.678,-6.302,-109.782],[-143.018,-6.223,-109.848],[-145.354,-6.149,-109.908],[-147.688,-6.082,-109.962],[-150.017,-6.022,-110.007],[-152.342,-5.969,-110.041],[-154.663,-5.925,-110.06],[-156.979,-5.889,-110.064],[-159.291,-5.863,-110.049],[-161.6,-5.848,-110.014],[-163.905,-5.842,-109.957],[-166.207,-5.846,-109.878],[-168.506,-5.86,-109.774],[-170.801,-5.884,-109.645],[-173.092,-5.92,-109.489],[-175.378,-5.966,-109.305],[-177.657,-6.022,-109.092],[-179.931,-6.087,-108.848],[-182.198,-6.16,-108.571],[-184.458,-6.242,-108.261],[-186.712,-6.332,-107.916],[-188.959,-6.429,-107.536],[-191.201,-6.54,-107.121],[-193.44,-6.668,-106.671],[-195.677,-6.799,-106.189],[-197.913,-6.892,-105.676],[-200.15,-6.973,-105.136],[-202.389,-7.049,-104.571],[-204.629,-7.113,-103.987],[-206.87,-7.172,-103.386],[-209.112,-7.272,-102.77],[-211.354,-7.387,-102.142],[-213.596,-7.515,-101.504],[-215.838,-7.656,-100.857],[-218.08,-7.929,-100.203],[-220.321,-8.206,-99.542],[-221.442,-8.343,-99.209],[-222.562,-8.424,-98.875],[-224.802,-8.578,-98.202],[-227.041,-8.72,-97.525],[-229.28,-8.872,-96.843],[-231.518,-9.025,-96.157],[-233.756,-9.178,-95.467],[-235.992,-9.332,-94.774],[-238.229,-9.489,-94.077],[-240.465,-9.642,-93.378],[-242.7,-9.796,-92.675],[-244.934,-9.951,-91.97],[-247.169,-10.107,-91.262],[-249.402,-10.256,-90.552],[-251.636,-10.402,-89.84],[-253.869,-10.559,-89.125],[-256.101,-10.716,-88.409],[-258.334,-10.87,-87.691],[-260.567,-11.024,-86.971],[-262.8,-11.178,-86.251],[-265.034,-11.332,-85.529],[-267.267,-11.487,-84.807],[-269.501,-11.636,-84.084],[-271.735,-11.778,-83.362],[-273.969,-11.922,-82.639],[-276.203,-12.066,-81.916],[-278.437,-12.207,-81.194],[-280.671,-12.343,-80.471],[-282.905,-12.474,-79.748],[-285.139,-12.601,-79.025],[-287.371,-12.715,-78.302],[-288.486,-12.768,-77.941],[-289.6,-12.776,-77.578],[-290.711,-12.775,-77.216],[-291.82,-12.751,-76.853],[-294.021,-12.666,-76.122],[-296.184,-12.785,-75.379],[-296.71,-12.81,-75.192],[-297.234,-12.869,-75.002],[-298.279,-13.006,-74.612],[-299.275,-13.138,-74.219],[-300.262,-13.229,-73.805],[-302.082,-13.361,-72.942],[-302.896,-13.391,-72.497],[-303.689,-13.404,-72.015],[-305.049,-13.426,-71.03],[-306.165,-13.477,-69.997]],edges:[[2,3],[-28,18],[-32,9],[-13,13],[-23,6],[-10,10],[-16,16],[-19,19],[-16,6],[-7,7],[0,0],[-1,-1],[1,-1],[1,-1],[0,0],[1,-1],[0,0],[-2,2],[0,0],[0,-1],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[-1,0],[0,0],[0,0],[0,0],[0,-3],[3,-6],[8,-7],[6,-2],[-2,12],[-16,29],[-37,44],[-51,54],[-59,61],[-65,66],[-70,68],[-75,75],[-83,83],[-89,85],[-91,92],[-105,101],[-109,109],[-118,117],[-116,115],[-121,116],[-111,124],[-124,127],[-128,116],[-107,111],[-105,84],[-84,84],[-62,76],[-52,47],[-30,72],[-12,44],[-21,31],[0,0],[4,-3],[0,0],[0,-4],[0,0],[0,0],[0,0],[-1,0],[0,1],[0,1],[0,0],[-1,0],[0,0],[0,0],[0,0],[-1,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[3,-2],[2,-2],[12,-11],[8,-11],[4,-5],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[-1,0],[-1,0],[-6,0],[-6,0],[-8,1],[-11,1],[-11,5],[-14,5],[-14,5],[-16,12],[-16,14],[-10,4],[-3,3],[-2,3],[-2,2],[0,0],[-1,0],[-1,4],[-3,5],[-5,5],[-17,24],[-17,22],[-15,22],[-15,16],[-7,10],[-3,4],[-10,12],[-10,18],[-24,34],[-27,44],[-30,24],[-17,10],[-7,10],[-7,10],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[1,-1],[1,-1],[3,-3],[4,-4],[4,-4],[11,-4],[12,-5],[12,-11],[12,-7],[17,-20],[12,-26],[15,-28],[16,-18],[8,-15],[6,-7],[-1,3],[-3,2],[-3,5],[-9,4],[-12,12],[-10,10],[-49,10],[-54,46],[-68,64],[-65,63],[-67,67],[-59,66],[-25,24],[-30,23],[-4,19],[-3,2],[-1,2],[0,1],[0,1],[0,1],[0,1],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[1,0],[1,0],[1,0],[1,0],[1,0],[1,0],[1,-1],[1,-1],[2,-1],[2,-1],[2,-1],[2,-1],[2,-1],[3,-1],[3,-2],[3,-2],[2,-2],[3,-3],[3,-3],[3,-4],[5,-5],[4,-5],[9,-13],[4,-15],[5,-13],[0,-10],[1,-1],[-2,-1],[-1,1],[0,1],[1,-1],[-1,-1],[0,-1],[-2,-1],[-2,2],[-1,0],[-3,3],[-2,1],[4,-2],[-7,8],[6,3],[5,0],[21,5],[25,-26],[41,-20],[93,-18],[85,-51],[92,-92],[159,-97],[187,-187],[204,-201],[184,-205],[160,-188],[157,-156],[31,-157],[11,-136],[3,-89],[10,-26],[12,-14],[-2,-19],[-2,2],[1,2],[-4,-2],[-2,1],[2,1],[0,-1],[-2,2],[3,-2],[1,-2],[-2,1],[6,-12],[3,-9],[1,-30],[29,-42],[14,-53],[26,-86],[66,-69],[79,-66],[82,-83],[65,-111],[80,-129],[104,-122],[118,-115],[120,-126],[150,-137],[127,-117],[79,-119],[51,-69],[40,-40],[29,-28],[27,-27],[26,-26],[26,-25],[25,-33],[24,-33],[40,1],[44,13],[46,7],[35,-32],[26,-40],[17,-36],[27,6],[37,15],[30,-7],[29,-26],[37,-25],[31,-32],[50,-33],[88,-51],[77,-55],[55,-59],[77,-55],[16,-16],[18,-26],[41,-65],[65,-55],[50,-22],[29,-29],[33,-20],[26,-12],[22,-17],[8,-4],[5,-2],[0,1],[0,0],[0,0],[0,1],[-1,1],[-1,2],[-2,2],[-3,3],[-1,1],[-1,0],[-1,0],[1,-1],[2,-2],[1,-1],[1,-1],[1,-1],[1,0],[0,0],[0,0],[0,0],[0,0],[0,0],[-1,1],[-1,1],[-2,2],[-3,3],[-1,1],[-1,1],[-1,1],[0,0],[0,0],[2,-2],[2,-1],[1,0],[1,1],[0,1],[-1,-1],[0,-1],[0,0],[0,0],[-1,1],[0,0],[0,1],[0,0],[-1,1],[-1,0],[1,0],[-2,2],[-1,0],[1,1],[-2,-1],[-1,0],[0,-2],[-1,1],[1,-2],[1,-1],[1,-1],[-2,2],[-1,2],[1,-1],[1,-1],[-2,2],[1,-1],[-1,1],[0,-2],[-1,0],[1,-1],[2,0],[1,-1],[2,-5],[-1,1],[-1,1],[3,-3],[5,-4],[0,2],[0,0],[3,-3],[-3,3],[3,-1],[-1,1],[-4,4],[-1,0],[-1,0],[-1,1],[0,0],[0,0],[1,0],[2,-4],[-3,-2],[-3,1],[-3,3],[-1,1],[5,-4],[7,-4],[5,-4],[3,-2],[5,-4],[7,-5],[7,-7],[9,-9],[10,-10],[9,-9],[9,-9],[10,-9],[8,-7],[4,-4],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[1,-1],[3,-5],[5,-5],[5,-7],[7,-7],[7,-7],[7,-7],[2,-2],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[1,-1],[4,-4],[3,-3],[0,0],[-3,4],[-2,1],[-3,3],[-1,1],[0,-1],[2,-2],[4,-4],[5,-5],[5,-4],[7,-6],[3,-3],[1,-1],[2,-2],[0,-1],[3,-3],[3,-3],[1,-1],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[1,0],[1,1],[1,1],[2,1],[3,1],[4,1],[4,1],[5,1],[5,1],[1,1],[1,1],[0,0],[0,0],[1,0],[1,0],[0,0],[-1,1],[-1,1],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[-1,0],[-1,0],[-1,1],[-2,1],[-1,2],[-1,2],[-3,3],[-2,2],[-3,3],[-5,5],[-6,3],[-5,2],[-1,1],[-3,1],[-2,2],[0,-2],[3,-8],[4,-4],[-1,-3],[-2,1],[-8,-10],[14,-18],[-12,2],[2,-2],[0,-2],[1,-4],[1,-5],[-1,1],[-2,1],[-2,1],[0,1],[0,0],[-1,0],[-1,1],[1,1],[2,1],[4,-4],[-2,-4],[-2,3],[0,2],[0,0],[-1,1],[-1,1],[-1,1],[0,1],[6,-3],[2,-4],[-2,2],[-1,1],[-1,1],[-1,0],[0,1],[-2,1],[0,0],[19,-3],[33,-18],[33,-33],[42,-42],[22,-41],[14,-1],[-8,0],[-27,20],[-34,28],[-36,36],[-20,20],[-18,22],[1,3],[1,2],[-11,1],[-20,-8]]},{id:"south",name:"艺梦路 · 七号公寓路 · 生活西路 · 艺林路",closed:!0,speed:4.9,phases:[.052,.171,.241,.34,.44,.523,.612,.722,.846,.932],points:[[136.178,-7.022,-46.359],[136.995,-7.022,-46.773],[137.908,-7.022,-47.401],[138.977,-7.016,-48.365],[140.14,-7.003,-49.682],[140.757,-6.981,-50.481],[141.349,-6.928,-51.299],[142.565,-6.814,-53.104],[143.782,-6.721,-55.017],[144.393,-6.677,-56],[144.999,-6.668,-56.985],[146.216,-6.65,-58.978],[147.433,-6.628,-60.981],[148.65,-6.606,-62.988],[149.864,-6.582,-64.996],[151.077,-6.555,-67.005],[152.287,-6.528,-69.014],[153.493,-6.499,-71.025],[154.697,-6.467,-73.036],[155.896,-6.435,-75.049],[157.092,-6.4,-77.063],[158.284,-6.362,-79.08],[159.471,-6.326,-81.098],[160.654,-6.283,-83.12],[161.834,-6.24,-85.144],[163.015,-6.197,-87.174],[164.194,-6.153,-89.201],[165.373,-6.101,-91.213],[166.555,-6.048,-93.2],[167.748,-5.997,-95.152],[168.961,-5.937,-97.061],[170.203,-5.878,-98.92],[171.485,-5.818,-100.726],[172.814,-5.747,-102.478],[174.198,-5.662,-104.176],[175.638,-5.548,-105.82],[177.137,-5.442,-107.412],[178.695,-5.346,-108.954],[180.311,-5.284,-110.447],[181.982,-5.228,-111.897],[183.706,-5.19,-113.308],[185.482,-5.151,-114.688],[187.304,-5.115,-116.047],[189.168,-5.078,-117.395],[191.065,-5.025,-118.744],[192.978,-4.952,-120.098],[194.873,-4.847,-121.449],[196.743,-4.751,-122.804],[198.588,-4.68,-124.172],[200.408,-4.615,-125.561],[202.206,-4.547,-126.973],[203.987,-4.48,-128.415],[205.76,-4.412,-129.886],[207.538,-4.343,-131.386],[209.325,-4.175,-132.898],[211.095,-4.004,-134.379],[212.859,-3.893,-135.812],[214.629,-3.832,-137.188],[216.418,-3.794,-138.502],[218.236,-3.757,-139.754],[220.09,-3.719,-140.945],[221.984,-3.68,-142.077],[223.919,-3.639,-143.154],[225.895,-3.593,-144.18],[227.909,-3.534,-145.161],[229.959,-3.464,-146.101],[232.041,-3.373,-147.006],[234.15,-3.279,-147.882],[236.282,-3.18,-148.734],[238.434,-3.076,-149.567],[240.601,-2.971,-150.382],[242.78,-2.86,-151.184],[244.969,-2.748,-151.975],[247.165,-2.635,-152.756],[249.366,-2.522,-153.528],[251.573,-2.405,-154.293],[253.784,-2.292,-155.05],[255.998,-2.183,-155.802],[258.215,-2.071,-156.548],[260.434,-1.961,-157.287],[262.655,-1.855,-158.021],[264.877,-1.752,-158.747],[267.099,-1.652,-159.466],[269.322,-1.557,-160.175],[271.544,-1.468,-160.873],[273.768,-1.386,-161.56],[275.993,-1.306,-162.232],[278.219,-1.234,-162.889],[280.447,-1.17,-163.529],[282.677,-1.107,-164.15],[284.908,-1.048,-164.75],[287.14,-.991,-165.327],[289.372,-.936,-165.877],[291.605,-.884,-166.398],[293.835,-.834,-166.884],[296.063,-.783,-167.331],[298.285,-.733,-167.732],[300.499,-.682,-168.079],[302.702,-.63,-168.365],[304.892,-.577,-168.58],[307.067,-.444,-168.716],[307.607,-.411,-168.736],[308.147,-.349,-168.752],[309.227,-.079,-168.766],[310.3,.175,-168.757],[311.373,.391,-168.724],[313.507,.794,-168.586],[315.626,.936,-168.351],[316.682,.992,-168.197],[317.735,1.009,-168.018],[318.788,1.013,-167.815],[319.835,.982,-167.589],[321.923,.856,-167.066],[323.997,.543,-166.454],[325.031,.379,-166.116],[325.546,.288,-165.939],[326.059,.255,-165.758],[327.087,.189,-165.378],[327.599,.156,-165.182],[328.109,.172,-164.981],[330.147,.24,-164.132],[332.176,.311,-163.215],[334.202,.379,-162.238],[336.23,.453,-161.209],[338.267,.516,-160.139],[340.317,.584,-159.041],[342.381,.651,-157.927],[344.438,.71,-156.822],[346.491,.772,-155.732],[348.545,.827,-154.661],[350.605,.881,-153.608],[352.673,.937,-152.574],[354.751,.986,-151.558],[356.838,1.038,-150.559],[358.935,1.085,-149.577],[361.041,1.133,-148.612],[363.156,1.18,-147.661],[365.281,1.223,-146.725],[367.415,1.27,-145.799],[369.559,1.314,-144.882],[371.713,1.354,-143.97],[373.875,1.396,-143.06],[376.04,1.436,-142.149],[378.199,1.479,-141.244],[380.337,1.526,-140.36],[380.861,1.541,-140.148],[381.385,1.598,-139.938],[382.438,1.707,-139.527],[384.481,1.943,-138.786],[386.454,2.19,-138.18],[388.347,2.29,-137.741],[389.265,2.335,-137.588],[390.189,2.347,-137.479],[392.013,2.371,-137.395],[393.868,2.387,-137.484],[395.799,2.412,-137.74],[397.822,2.447,-138.15],[399.907,2.52,-138.681],[400.436,2.536,-138.829],[400.965,2.583,-138.982],[402.017,2.677,-139.301],[403.066,2.764,-139.637],[404.109,2.897,-139.99],[406.154,3.166,-140.743],[408.135,3.327,-141.567],[409.097,3.404,-142.006],[410.046,3.452,-142.47],[411.89,3.553,-143.461],[413.671,3.674,-144.548],[415.391,3.791,-145.732],[417.053,3.917,-147.014],[418.657,4.044,-148.389],[420.203,4.185,-149.85],[421.691,4.329,-151.391],[423.12,4.478,-153.004],[424.487,4.621,-154.682],[425.787,4.768,-156.415],[427.021,4.916,-158.201],[428.186,5.066,-160.036],[429.282,5.206,-161.917],[430.309,5.345,-163.842],[431.27,5.487,-165.809],[432.168,5.633,-167.819],[433.006,5.76,-169.865],[433.787,5.896,-171.946],[434.515,6.029,-174.057],[435.194,6.165,-176.197],[435.825,6.296,-178.359],[436.413,6.417,-180.541],[436.959,6.539,-182.742],[437.467,6.664,-184.958],[437.94,6.786,-187.189],[438.379,6.911,-189.433],[438.787,7.037,-191.686],[439.165,7.159,-193.947],[439.514,7.273,-196.216],[439.836,7.398,-198.493],[440.133,7.528,-200.777],[440.406,7.657,-203.067],[440.656,7.788,-205.361],[440.884,7.92,-207.657],[441.087,8.051,-209.951],[441.263,8.179,-212.242],[441.407,8.308,-214.521],[441.508,8.438,-216.778],[441.551,8.562,-218.988],[441.509,8.672,-221.117],[441.352,8.73,-223.114],[441.057,8.774,-224.933],[440.62,8.81,-226.524],[440.065,8.843,-227.867],[439.388,8.872,-229.031],[438.615,8.898,-230.019],[437.675,8.923,-230.929],[436.564,8.942,-231.747],[435.196,8.945,-232.509],[433.573,8.927,-233.189],[431.709,8.854,-233.783],[429.669,8.748,-234.295],[428.588,8.68,-234.529],[427.503,8.658,-234.748],[425.261,8.632,-235.167],[422.976,8.623,-235.569],[420.668,8.614,-235.966],[418.354,8.606,-236.363],[416.049,8.598,-236.762],[413.751,8.592,-237.169],[411.459,8.586,-237.585],[409.174,8.582,-238.012],[406.894,8.579,-238.454],[404.619,8.578,-238.911],[402.35,8.578,-239.384],[400.086,8.579,-239.874],[397.826,8.581,-240.382],[395.573,8.582,-240.909],[393.325,8.583,-241.454],[391.083,8.583,-242.02],[388.848,8.581,-242.605],[386.619,8.577,-243.211],[384.396,8.57,-243.837],[382.18,8.559,-244.486],[379.969,8.543,-245.155],[377.762,8.522,-245.845],[375.555,8.494,-246.555],[373.346,8.458,-247.282],[371.132,8.416,-248.022],[368.911,8.363,-248.771],[366.686,8.304,-249.522],[364.467,8.229,-250.266],[362.251,8.146,-251.003],[360.036,8.05,-251.728],[357.819,7.944,-252.443],[355.6,7.828,-253.145],[353.378,7.695,-253.835],[351.152,7.556,-254.513],[348.922,7.41,-255.179],[347.807,7.336,-255.507],[346.69,7.227,-255.831],[344.455,6.944,-256.47],[342.218,6.611,-257.094],[341.66,6.531,-257.247],[341.1,6.483,-257.4],[339.981,6.404,-257.701],[338.864,6.325,-257.997],[337.745,6.273,-258.288],[335.511,6.176,-258.851],[333.28,6.079,-259.385],[331.05,5.978,-259.886],[328.821,5.84,-260.349],[327.706,5.763,-260.566],[326.589,5.651,-260.772],[325.471,5.537,-260.968],[324.912,5.479,-261.062],[324.352,5.385,-261.154],[322.107,4.958,-261.495],[319.852,4.558,-261.797],[319.286,4.466,-261.867],[318.72,4.413,-261.934],[317.587,4.328,-262.062],[316.451,4.258,-262.182],[315.313,4.215,-262.293],[313.03,4.139,-262.492],[310.739,4.067,-262.663],[308.442,4,-262.807],[306.139,3.941,-262.926],[303.831,3.903,-263.024],[301.52,3.878,-263.1],[299.205,3.838,-263.157],[296.887,3.746,-263.196],[294.567,3.639,-263.218],[292.244,3.536,-263.224],[289.92,3.435,-263.216],[287.595,3.338,-263.194],[285.268,3.243,-263.158],[282.94,3.151,-263.11],[280.612,3.061,-263.051],[278.282,2.973,-262.98],[275.952,2.888,-262.898],[273.621,2.805,-262.807],[271.29,2.723,-262.705],[268.959,2.644,-262.595],[266.627,2.567,-262.476],[264.296,2.494,-262.348],[261.966,2.423,-262.211],[259.636,2.355,-262.065],[257.307,2.291,-261.91],[254.98,2.23,-261.747],[252.653,2.174,-261.573],[250.329,2.121,-261.39],[248.006,2.073,-261.196],[245.684,2.029,-260.992],[243.365,1.989,-260.776],[241.048,1.954,-260.549],[238.733,1.923,-260.309],[236.421,1.896,-260.057],[234.111,1.873,-259.791],[231.805,1.853,-259.511],[229.502,1.836,-259.216],[227.202,1.824,-258.905],[224.907,1.813,-258.578],[222.616,1.805,-258.234],[220.33,1.799,-257.872],[218.05,1.794,-257.489],[215.777,1.79,-257.087],[213.51,1.787,-256.662],[211.251,1.784,-256.214],[209,1.781,-255.741],[206.759,1.777,-255.241],[204.528,1.773,-254.713],[202.308,1.766,-254.155],[200.098,1.759,-253.567],[197.899,1.749,-252.946],[195.712,1.737,-252.292],[193.535,1.723,-251.604],[191.369,1.729,-250.883],[189.215,1.757,-250.128],[187.07,1.795,-249.34],[184.938,1.803,-248.519],[182.817,1.796,-247.667],[180.707,1.786,-246.783],[178.61,1.765,-245.869],[176.524,1.732,-244.924],[174.45,1.647,-243.95],[172.39,1.524,-242.948],[170.341,1.39,-241.918],[168.305,1.304,-240.86],[166.282,1.245,-239.776],[164.271,1.189,-238.666],[162.27,1.131,-237.53],[160.279,1.063,-236.371],[158.294,.998,-235.188],[156.311,.933,-233.985],[154.325,.862,-232.763],[152.33,.794,-231.53],[150.339,.724,-230.3],[148.354,.65,-229.087],[146.371,.585,-227.893],[144.383,.515,-226.723],[142.388,.443,-225.576],[140.382,.38,-224.455],[138.363,.312,-223.359],[136.331,.246,-222.288],[134.286,.186,-221.241],[132.228,.12,-220.221],[130.158,.061,-219.225],[128.075,.005,-218.255],[125.981,-.054,-217.309],[123.874,-.107,-216.389],[121.757,-.161,-215.493],[119.629,-.213,-214.623],[117.49,-.263,-213.778],[115.341,-.313,-212.957],[113.182,-.361,-212.16],[111.013,-.408,-211.388],[108.835,-.454,-210.639],[106.645,-.502,-209.912],[104.445,-.548,-209.204],[102.232,-.595,-208.513],[100.007,-.646,-207.833],[97.767,-.7,-207.159],[95.518,-.757,-206.486],[93.278,-.816,-205.812],[91.052,-.879,-205.132],[88.839,-.947,-204.44],[86.641,-1.022,-203.733],[84.462,-1.098,-203.004],[82.305,-1.178,-202.251],[80.18,-1.266,-201.466],[78.096,-1.361,-200.645],[76.07,-1.458,-199.778],[74.123,-1.559,-198.857],[72.274,-1.666,-197.871],[70.543,-1.766,-196.81],[68.943,-1.89,-195.667],[67.482,-2.036,-194.433],[66.157,-2.204,-193.102],[64.965,-2.449,-191.665],[64.411,-2.573,-190.899],[63.891,-2.655,-190.11],[62.924,-2.785,-188.427],[62.055,-2.897,-186.618],[61.273,-2.987,-184.692],[60.561,-3.079,-182.662],[59.906,-3.179,-180.551],[59.293,-3.29,-178.38],[58.711,-3.42,-176.17],[58.149,-3.579,-173.932],[57.604,-3.736,-171.678],[57.071,-3.888,-169.413],[56.548,-4.033,-167.14],[56.033,-4.172,-164.863],[55.526,-4.319,-162.582],[55.025,-4.461,-160.297],[54.53,-4.599,-158.01],[54.04,-4.728,-155.721],[53.554,-4.852,-153.43],[53.073,-4.983,-151.137],[52.596,-5.178,-148.842],[52.477,-5.236,-148.268],[52.359,-5.328,-147.695],[52.122,-5.501,-146.547],[51.651,-5.864,-144.249],[51.417,-6.088,-143.1],[51.3,-6.178,-142.526],[51.183,-6.238,-141.951],[50.718,-6.486,-139.651],[50.254,-6.683,-137.35],[49.791,-6.882,-135.048],[49.329,-7.08,-132.744],[48.868,-7.276,-130.44],[48.407,-7.467,-128.136],[47.946,-7.656,-125.831],[47.484,-7.821,-123.526],[47.023,-7.994,-121.221],[46.562,-8.163,-118.916],[46.101,-8.329,-116.611],[45.64,-8.488,-114.306],[45.18,-8.637,-112.001],[44.719,-8.772,-109.697],[44.26,-8.9,-107.395],[43.806,-9.012,-105.098],[43.362,-9.117,-102.813],[42.944,-9.219,-100.553],[42.576,-9.365,-98.341],[42.296,-9.491,-96.212],[42.206,-9.548,-95.219],[42.15,-9.569,-94.223],[42.173,-9.601,-92.429],[42.369,-9.595,-90.88],[42.71,-9.587,-89.585],[43.175,-9.57,-88.476],[43.751,-9.551,-87.509],[44.462,-9.529,-86.621],[45.365,-9.499,-85.764],[46.546,-9.462,-84.908],[48.011,-9.411,-84.095],[49.755,-9.328,-83.334],[51.717,-9.186,-82.631],[53.826,-9.027,-81.973],[56.027,-8.897,-81.335],[58.278,-8.754,-80.699],[60.519,-8.608,-80.061],[62.738,-8.465,-79.412],[64.943,-8.328,-78.743],[67.135,-8.196,-78.051],[69.318,-8.069,-77.332],[71.494,-7.949,-76.588],[73.662,-7.837,-75.817],[75.823,-7.728,-75.022],[77.978,-7.632,-74.202],[80.126,-7.542,-73.36],[82.268,-7.459,-72.496],[84.403,-7.385,-71.612],[86.532,-7.311,-70.708],[88.655,-7.251,-69.786],[90.771,-7.195,-68.845],[92.881,-7.139,-67.888],[94.984,-7.097,-66.914],[97.079,-7.055,-65.923],[99.165,-7.018,-64.917],[101.242,-6.988,-63.895],[103.307,-6.958,-62.856],[105.36,-6.934,-61.799],[107.399,-6.913,-60.723],[109.42,-6.894,-59.627],[111.422,-6.88,-58.509],[113.404,-6.867,-57.367],[115.362,-6.857,-56.197],[117.298,-6.849,-54.998],[119.213,-6.843,-53.765],[121.117,-6.838,-52.498],[123.027,-6.837,-51.194],[124.948,-6.877,-49.875],[126.812,-6.957,-48.633],[128.586,-7.008,-47.552],[130.215,-7.021,-46.724],[131.619,-7.022,-46.201],[132.752,-7.023,-45.946],[133.694,-7.023,-45.869],[134.542,-7.023,-45.917],[135.375,-7.023,-46.082]],edges:[[0,0],[0,0],[0,2],[-4,4],[8,0],[5,5],[-10,0],[4,-6],[-7,14],[-13,-1],[1,-1],[0,0],[0,0],[0,0],[0,0],[0,0],[1,-1],[0,0],[0,0],[0,0],[0,1],[0,0],[0,0],[0,0],[0,-1],[0,-1],[0,-1],[-1,1],[0,0],[0,1],[-2,1],[-1,1],[0,1],[-1,2],[-15,26],[-19,28],[-26,30],[-27,22],[-13,13],[-11,5],[-3,2],[-2,0],[1,-1],[1,0],[3,-5],[4,0],[5,-3],[-3,2],[1,-1],[1,-1],[0,0],[0,0],[-1,-1],[-3,7],[-18,12],[-15,-4],[-9,-2],[-9,-1],[-1,-1],[-4,2],[-7,6],[-7,7],[-11,13],[-7,11],[-5,5],[-1,4],[2,-2],[2,-1],[2,-2],[2,-2],[2,-2],[1,-2],[1,-1],[1,-1],[-2,1],[-1,-1],[-3,2],[-2,4],[1,-1],[0,-1],[1,-1],[1,0],[0,-1],[0,0],[0,-1],[2,0],[1,-1],[-2,1],[-2,3],[0,0],[0,0],[0,0],[0,0],[0,1],[0,0],[0,0],[-1,1],[-2,1],[-1,1],[0,0],[-15,15],[-16,16],[-18,14],[-35,27],[-39,39],[-36,42],[-49,34],[-43,10],[-44,6],[-54,6],[-55,18],[-53,36],[-65,56],[-45,45],[-37,37],[6,34],[-6,-6],[-35,-7],[-1,9],[-2,-1],[0,-1],[0,0],[-1,0],[1,-2],[0,-1],[-1,1],[1,-1],[-2,0],[-1,1],[1,-1],[0,0],[-1,0],[-1,0],[0,0],[-1,1],[-1,0],[-1,0],[0,0],[-1,0],[-1,1],[1,-1],[-2,1],[0,0],[1,0],[-2,-1],[-6,13],[-24,1],[-22,14],[-26,26],[-18,7],[-12,5],[-6,-2],[-4,-3],[3,-4],[3,-4],[1,-3],[1,-5],[-17,14],[-3,14],[-2,2],[-18,4],[-31,34],[-25,14],[-13,18],[9,6],[-3,1],[-1,3],[0,-1],[1,-4],[-3,2],[0,1],[3,3],[-1,1],[1,0],[3,-2],[1,0],[5,-2],[0,-4],[4,-6],[2,-2],[3,3],[5,3],[4,-4],[5,4],[5,2],[1,3],[-2,2],[0,-5],[5,-6],[2,-2],[1,-1],[0,0],[1,-1],[1,-1],[4,-2],[5,3],[5,0],[5,-3],[4,-4],[4,-4],[5,-5],[5,-5],[6,-6],[6,-6],[7,-7],[8,-8],[8,-8],[8,-7],[7,-6],[6,-6],[8,-7],[10,-8],[9,-10],[11,-11],[16,-18],[17,-18],[25,-25],[19,-19],[12,-12],[12,-11],[2,-2],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[-1,0],[-2,0],[-1,1],[0,0],[0,0],[0,0],[-2,0],[-2,0],[0,0],[0,0],[0,0],[-1,0],[-1,0],[0,0],[0,0],[0,0],[0,1],[0,-1],[-1,0],[0,0],[-1,0],[0,0],[0,0],[2,0],[1,-1],[0,-1],[1,-1],[0,3],[0,0],[-6,1],[4,-4],[-1,-3],[12,-11],[13,-3],[6,-3],[5,-6],[5,-3],[0,0],[1,-1],[1,-1],[0,0],[2,-2],[-5,-2],[-3,0],[-5,2],[-6,4],[2,-2],[-12,12],[-4,4],[-5,6],[-13,13],[-1,4],[-1,2],[-1,3],[-2,2],[-3,1],[-4,0],[-2,-1],[-1,-3],[3,-3],[3,-2],[1,-1],[0,0],[0,0],[0,0],[0,0],[0,1],[-1,1],[-1,1],[-1,1],[-1,1],[-1,1],[-1,1],[-1,1],[-1,1],[-1,1],[-1,1],[-1,1],[-1,1],[-1,1],[-1,1],[-1,1],[-1,1],[-1,1],[-1,1],[-1,1],[-1,1],[-1,1],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[1,-1],[6,-5],[3,-9],[9,-10],[6,-7],[6,-8],[11,-8],[8,-13],[10,-10],[-1,-4],[9,-9],[-2,3],[1,0],[1,-1],[0,0],[0,1],[1,-1],[-1,1],[0,1],[1,-1],[0,0],[1,1],[1,0],[0,1],[1,-1],[1,-1],[-1,1],[1,-1],[1,-1],[-1,1],[1,-1],[1,0],[-1,2],[1,1],[2,2],[-1,1],[-1,1],[1,1],[0,1],[0,0],[1,-1],[2,0],[2,-2],[0,-2],[0,0],[2,1],[0,0],[1,0],[0,0],[-1,0],[1,1],[2,-2],[0,-1],[-2,-1],[-1,0],[-3,2],[-6,1],[-1,2],[-3,4],[-8,8],[-13,10],[-19,-7],[1,-2],[25,3],[8,-7],[8,-17],[6,-5],[7,-9],[9,-9],[8,-8],[7,-9],[4,-6],[4,-4],[4,-5],[4,-4],[3,-3],[-1,-6],[-2,0],[-2,2],[-3,4],[-5,5],[-32,7],[-52,16],[-63,52],[-53,53],[-52,62],[-62,63],[-61,26],[-26,16],[-32,32],[-32,32],[-3,4],[-1,1],[0,0],[-1,1],[-1,2],[-3,3],[0,4],[-2,0],[-3,1],[-2,0],[-1,0],[-1,1],[0,1],[-2,1],[0,0],[0,-4],[3,-2],[5,-5],[-3,11],[-14,13],[-18,20],[-19,21],[-19,20],[-18,19],[-16,17],[-14,14],[-13,13],[-10,11],[-8,8],[-6,6],[-7,5],[1,4],[-1,1],[-3,-1],[-1,4],[-1,2],[-2,2],[-2,2],[-1,1],[-2,1],[-2,2],[-2,2],[-1,-1],[-2,1],[-2,2],[0,-1],[-1,1],[1,-1],[1,-1],[-1,1],[0,0],[0,-1],[-1,1],[0,0],[0,1],[0,0],[0,0],[0,0],[0,0],[0,0],[1,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[5,-3],[-3,3],[0,4],[-2,2],[-1,0],[0,0],[0,0],[0,0],[0,0]]}];var Xu=[{id:"track2",name:"田径场第2道",closed:!0,run:!0,speed:2.96,phases:[.066,.196,.393,.583,.802],points:[[412.505,5.815,-10.554],[412.453,5.815,-11.699],[412.368,5.815,-12.843],[412.248,5.815,-13.983],[412.094,5.815,-15.12],[411.906,5.815,-16.251],[411.684,5.815,-17.376],[411.429,5.815,-18.494],[411.141,5.815,-19.604],[410.819,5.815,-20.705],[410.465,5.815,-21.796],[410.078,5.815,-22.875],[409.659,5.815,-23.943],[409.208,5.815,-24.997],[408.726,5.815,-26.038],[408.213,5.815,-27.063],[407.67,5.815,-28.073],[407.096,5.815,-29.066],[406.493,5.815,-30.042],[405.862,5.815,-30.999],[405.202,5.815,-31.937],[404.514,5.815,-32.854],[403.799,5.815,-33.751],[403.057,5.815,-34.626],[402.29,5.815,-35.478],[401.497,5.815,-36.307],[400.68,5.815,-37.112],[399.84,5.815,-37.892],[398.976,5.815,-38.646],[398.09,5.815,-39.375],[397.183,5.815,-40.076],[396.255,5.815,-40.75],[395.308,5.815,-41.396],[394.341,5.815,-42.014],[393.357,5.815,-42.602],[392.355,5.815,-43.16],[391.338,5.815,-43.688],[390.304,5.815,-44.186],[389.257,5.815,-44.652],[388.196,5.815,-45.087],[387.122,5.815,-45.49],[386.037,5.815,-45.861],[384.941,5.815,-46.199],[383.835,5.815,-46.504],[382.721,5.815,-46.776],[381.599,5.815,-47.014],[380.471,5.815,-47.219],[379.337,5.815,-47.39],[378.199,5.815,-47.527],[377.056,5.815,-47.63],[375.912,5.815,-47.698],[374.765,5.815,-47.733],[373.619,5.815,-47.733],[372.472,5.815,-47.698],[371.328,5.815,-47.63],[370.185,5.815,-47.527],[369.047,5.815,-47.39],[367.913,5.815,-47.219],[366.785,5.815,-47.014],[365.663,5.815,-46.776],[364.549,5.815,-46.504],[363.443,5.815,-46.199],[362.347,5.815,-45.861],[361.262,5.815,-45.49],[360.188,5.815,-45.087],[359.127,5.815,-44.652],[358.08,5.815,-44.186],[357.046,5.815,-43.688],[356.029,5.815,-43.16],[355.027,5.815,-42.602],[354.043,5.815,-42.014],[353.076,5.815,-41.396],[352.129,5.815,-40.75],[351.201,5.815,-40.076],[350.294,5.815,-39.375],[349.408,5.815,-38.646],[348.544,5.815,-37.892],[347.704,5.815,-37.112],[346.887,5.815,-36.307],[346.094,5.815,-35.478],[345.327,5.815,-34.626],[344.585,5.815,-33.751],[343.87,5.815,-32.854],[343.182,5.815,-31.937],[342.522,5.815,-30.999],[341.891,5.815,-30.042],[341.288,5.815,-29.066],[340.714,5.815,-28.073],[340.171,5.815,-27.063],[339.658,5.815,-26.038],[339.176,5.815,-24.997],[338.725,5.815,-23.943],[338.306,5.815,-22.875],[337.919,5.815,-21.796],[337.565,5.815,-20.705],[337.243,5.815,-19.604],[336.955,5.815,-18.494],[336.7,5.815,-17.376],[336.478,5.815,-16.251],[336.29,5.815,-15.12],[336.136,5.815,-13.983],[336.016,5.815,-12.843],[335.931,5.815,-11.699],[335.879,5.815,-10.554],[335.862,5.815,-9.407],[335.862,5.815,-5.738],[335.862,5.815,-2.069],[335.862,5.815,1.6],[335.862,5.815,5.27],[335.862,5.815,8.939],[335.862,5.815,12.608],[335.862,5.815,16.277],[335.862,5.815,19.946],[335.862,5.815,23.615],[335.862,5.815,27.284],[335.862,5.815,30.953],[335.862,5.815,34.623],[335.862,5.815,38.292],[335.862,5.815,41.961],[335.862,5.815,45.63],[335.862,5.815,49.299],[335.862,5.815,52.968],[335.862,5.815,56.637],[335.862,5.815,60.306],[335.862,5.815,63.976],[335.862,5.815,67.645],[335.862,5.815,71.314],[335.862,5.815,74.983],[335.879,5.815,76.13],[335.931,5.815,77.275],[336.016,5.815,78.419],[336.136,5.815,79.559],[336.29,5.815,80.696],[336.478,5.815,81.827],[336.7,5.815,82.952],[336.955,5.815,84.07],[337.243,5.815,85.18],[337.565,5.815,86.281],[337.919,5.815,87.372],[338.306,5.815,88.451],[338.725,5.815,89.519],[339.176,5.815,90.573],[339.658,5.815,91.614],[340.171,5.815,92.639],[340.714,5.815,93.649],[341.288,5.815,94.642],[341.891,5.815,95.618],[342.522,5.815,96.575],[343.182,5.815,97.513],[343.87,5.815,98.43],[344.585,5.815,99.327],[345.327,5.815,100.202],[346.094,5.815,101.054],[346.887,5.815,101.883],[347.704,5.815,102.688],[348.544,5.815,103.468],[349.408,5.815,104.222],[350.294,5.815,104.951],[351.201,5.815,105.652],[352.129,5.815,106.326],[353.076,5.815,106.972],[354.043,5.815,107.59],[355.027,5.815,108.178],[356.029,5.815,108.736],[357.046,5.815,109.264],[358.08,5.815,109.762],[359.127,5.815,110.228],[360.188,5.815,110.663],[361.262,5.815,111.066],[362.347,5.815,111.437],[363.443,5.815,111.775],[364.549,5.815,112.08],[365.663,5.815,112.352],[366.785,5.815,112.59],[367.913,5.815,112.795],[369.047,5.815,112.966],[370.185,5.815,113.103],[371.328,5.815,113.206],[372.472,5.815,113.274],[373.619,5.815,113.309],[374.765,5.815,113.309],[375.912,5.815,113.274],[377.056,5.815,113.206],[378.199,5.815,113.103],[379.337,5.815,112.966],[380.471,5.815,112.795],[381.599,5.815,112.59],[382.721,5.815,112.352],[383.835,5.815,112.08],[384.941,5.815,111.775],[386.037,5.815,111.437],[387.122,5.815,111.066],[388.196,5.815,110.663],[389.257,5.815,110.228],[390.304,5.815,109.762],[391.338,5.815,109.264],[392.355,5.815,108.736],[393.357,5.815,108.178],[394.341,5.815,107.59],[395.308,5.815,106.972],[396.255,5.815,106.326],[397.183,5.815,105.652],[398.09,5.815,104.951],[398.976,5.815,104.222],[399.84,5.815,103.468],[400.68,5.815,102.688],[401.497,5.815,101.883],[402.29,5.815,101.054],[403.057,5.815,100.202],[403.799,5.815,99.327],[404.514,5.815,98.43],[405.202,5.815,97.513],[405.862,5.815,96.575],[406.493,5.815,95.618],[407.096,5.815,94.642],[407.67,5.815,93.649],[408.213,5.815,92.639],[408.726,5.815,91.614],[409.208,5.815,90.573],[409.659,5.815,89.519],[410.078,5.815,88.451],[410.465,5.815,87.372],[410.819,5.815,86.281],[411.141,5.815,85.18],[411.429,5.815,84.07],[411.684,5.815,82.952],[411.906,5.815,81.827],[412.094,5.815,80.696],[412.248,5.815,79.559],[412.368,5.815,78.419],[412.453,5.815,77.275],[412.505,5.815,76.13],[412.522,5.815,74.983],[412.522,5.815,71.314],[412.522,5.815,67.645],[412.522,5.815,63.976],[412.522,5.815,60.306],[412.522,5.815,56.637],[412.522,5.815,52.968],[412.522,5.815,49.299],[412.522,5.815,45.63],[412.522,5.815,41.961],[412.522,5.815,38.292],[412.522,5.815,34.623],[412.522,5.815,30.953],[412.522,5.815,27.284],[412.522,5.815,23.615],[412.522,5.815,19.946],[412.522,5.815,16.277],[412.522,5.815,12.608],[412.522,5.815,8.939],[412.522,5.815,5.27],[412.522,5.815,1.6],[412.522,5.815,-2.069],[412.522,5.815,-5.738],[412.522,5.815,-9.407]]},{id:"track3",name:"田径场第3道",closed:!0,run:!0,speed:3.32,phases:[.141,.379,.607,.876],points:[[413.725,5.815,-10.557],[413.675,5.815,-11.707],[413.592,5.815,-12.854],[413.475,5.815,-13.998],[413.324,5.815,-15.139],[413.141,5.815,-16.275],[412.925,5.815,-17.405],[412.676,5.815,-18.528],[412.394,5.815,-19.643],[412.08,5.815,-20.75],[411.735,5.815,-21.847],[411.357,5.815,-22.934],[410.948,5.815,-24.009],[410.507,5.815,-25.072],[410.036,5.815,-26.122],[409.535,5.815,-27.157],[409.004,5.815,-28.177],[408.443,5.815,-29.182],[407.854,5.815,-30.17],[407.236,5.815,-31.14],[406.589,5.815,-32.092],[405.916,5.815,-33.025],[405.216,5.815,-33.937],[404.489,5.815,-34.829],[403.737,5.815,-35.7],[402.96,5.815,-36.548],[402.158,5.815,-37.373],[401.333,5.815,-38.175],[400.485,5.815,-38.952],[399.614,5.815,-39.704],[398.722,5.815,-40.431],[397.81,5.815,-41.131],[396.877,5.815,-41.804],[395.925,5.815,-42.451],[394.955,5.815,-43.069],[393.967,5.815,-43.658],[392.962,5.815,-44.219],[391.942,5.815,-44.75],[390.907,5.815,-45.251],[389.857,5.815,-45.722],[388.794,5.815,-46.163],[387.719,5.815,-46.572],[386.632,5.815,-46.95],[385.535,5.815,-47.295],[384.428,5.815,-47.609],[383.313,5.815,-47.891],[382.19,5.815,-48.14],[381.06,5.815,-48.356],[379.924,5.815,-48.539],[378.783,5.815,-48.69],[377.639,5.815,-48.807],[376.492,5.815,-48.89],[375.342,5.815,-48.94],[374.192,5.815,-48.957],[373.042,5.815,-48.94],[371.892,5.815,-48.89],[370.745,5.815,-48.807],[369.601,5.815,-48.69],[368.46,5.815,-48.539],[367.324,5.815,-48.356],[366.194,5.815,-48.14],[365.071,5.815,-47.891],[363.956,5.815,-47.609],[362.849,5.815,-47.295],[361.752,5.815,-46.95],[360.665,5.815,-46.572],[359.59,5.815,-46.163],[358.527,5.815,-45.722],[357.477,5.815,-45.251],[356.442,5.815,-44.75],[355.422,5.815,-44.219],[354.417,5.815,-43.658],[353.429,5.815,-43.069],[352.459,5.815,-42.451],[351.507,5.815,-41.804],[350.574,5.815,-41.131],[349.662,5.815,-40.431],[348.77,5.815,-39.704],[347.899,5.815,-38.952],[347.051,5.815,-38.175],[346.226,5.815,-37.373],[345.424,5.815,-36.548],[344.647,5.815,-35.7],[343.895,5.815,-34.829],[343.168,5.815,-33.937],[342.468,5.815,-33.025],[341.795,5.815,-32.092],[341.148,5.815,-31.14],[340.53,5.815,-30.17],[339.941,5.815,-29.182],[339.38,5.815,-28.177],[338.849,5.815,-27.157],[338.348,5.815,-26.122],[337.877,5.815,-25.072],[337.436,5.815,-24.009],[337.027,5.815,-22.934],[336.649,5.815,-21.847],[336.304,5.815,-20.75],[335.99,5.815,-19.643],[335.708,5.815,-18.528],[335.459,5.815,-17.405],[335.243,5.815,-16.275],[335.06,5.815,-15.139],[334.909,5.815,-13.998],[334.792,5.815,-12.854],[334.709,5.815,-11.707],[334.659,5.815,-10.557],[334.642,5.815,-9.407],[334.642,5.815,-5.738],[334.642,5.815,-2.069],[334.642,5.815,1.6],[334.642,5.815,5.27],[334.642,5.815,8.939],[334.642,5.815,12.608],[334.642,5.815,16.277],[334.642,5.815,19.946],[334.642,5.815,23.615],[334.642,5.815,27.284],[334.642,5.815,30.953],[334.642,5.815,34.623],[334.642,5.815,38.292],[334.642,5.815,41.961],[334.642,5.815,45.63],[334.642,5.815,49.299],[334.642,5.815,52.968],[334.642,5.815,56.637],[334.642,5.815,60.306],[334.642,5.815,63.976],[334.642,5.815,67.645],[334.642,5.815,71.314],[334.642,5.815,74.983],[334.659,5.815,76.133],[334.709,5.815,77.283],[334.792,5.815,78.43],[334.909,5.815,79.574],[335.06,5.815,80.715],[335.243,5.815,81.851],[335.459,5.815,82.981],[335.708,5.815,84.104],[335.99,5.815,85.219],[336.304,5.815,86.326],[336.649,5.815,87.423],[337.027,5.815,88.51],[337.436,5.815,89.585],[337.877,5.815,90.648],[338.348,5.815,91.698],[338.849,5.815,92.733],[339.38,5.815,93.753],[339.941,5.815,94.758],[340.53,5.815,95.746],[341.148,5.815,96.716],[341.795,5.815,97.668],[342.468,5.815,98.601],[343.168,5.815,99.513],[343.895,5.815,100.405],[344.647,5.815,101.276],[345.424,5.815,102.124],[346.226,5.815,102.949],[347.051,5.815,103.751],[347.899,5.815,104.528],[348.77,5.815,105.28],[349.662,5.815,106.007],[350.574,5.815,106.707],[351.507,5.815,107.38],[352.459,5.815,108.027],[353.429,5.815,108.645],[354.417,5.815,109.234],[355.422,5.815,109.795],[356.442,5.815,110.326],[357.477,5.815,110.827],[358.527,5.815,111.298],[359.59,5.815,111.739],[360.665,5.815,112.148],[361.752,5.815,112.526],[362.849,5.815,112.871],[363.956,5.815,113.185],[365.071,5.815,113.467],[366.194,5.815,113.716],[367.324,5.815,113.932],[368.46,5.815,114.115],[369.601,5.815,114.266],[370.745,5.815,114.383],[371.892,5.815,114.466],[373.042,5.815,114.516],[374.192,5.815,114.533],[375.342,5.815,114.516],[376.492,5.815,114.466],[377.639,5.815,114.383],[378.783,5.815,114.266],[379.924,5.815,114.115],[381.06,5.815,113.932],[382.19,5.815,113.716],[383.313,5.815,113.467],[384.428,5.815,113.185],[385.535,5.815,112.871],[386.632,5.815,112.526],[387.719,5.815,112.148],[388.794,5.815,111.739],[389.857,5.815,111.298],[390.907,5.815,110.827],[391.942,5.815,110.326],[392.962,5.815,109.795],[393.967,5.815,109.234],[394.955,5.815,108.645],[395.925,5.815,108.027],[396.877,5.815,107.38],[397.81,5.815,106.707],[398.722,5.815,106.007],[399.614,5.815,105.28],[400.485,5.815,104.528],[401.333,5.815,103.751],[402.158,5.815,102.949],[402.96,5.815,102.124],[403.737,5.815,101.276],[404.489,5.815,100.405],[405.216,5.815,99.513],[405.916,5.815,98.601],[406.589,5.815,97.668],[407.236,5.815,96.716],[407.854,5.815,95.746],[408.443,5.815,94.758],[409.004,5.815,93.753],[409.535,5.815,92.733],[410.036,5.815,91.698],[410.507,5.815,90.648],[410.948,5.815,89.585],[411.357,5.815,88.51],[411.735,5.815,87.423],[412.08,5.815,86.326],[412.394,5.815,85.219],[412.676,5.815,84.104],[412.925,5.815,82.981],[413.141,5.815,81.851],[413.324,5.815,80.715],[413.475,5.815,79.574],[413.592,5.815,78.43],[413.675,5.815,77.283],[413.725,5.815,76.133],[413.742,5.815,74.983],[413.742,5.815,71.314],[413.742,5.815,67.645],[413.742,5.815,63.976],[413.742,5.815,60.306],[413.742,5.815,56.637],[413.742,5.815,52.968],[413.742,5.815,49.299],[413.742,5.815,45.63],[413.742,5.815,41.961],[413.742,5.815,38.292],[413.742,5.815,34.623],[413.742,5.815,30.953],[413.742,5.815,27.284],[413.742,5.815,23.615],[413.742,5.815,19.946],[413.742,5.815,16.277],[413.742,5.815,12.608],[413.742,5.815,8.939],[413.742,5.815,5.27],[413.742,5.815,1.6],[413.742,5.815,-2.069],[413.742,5.815,-5.738],[413.742,5.815,-9.407]]},{id:"track4",name:"田径场第4道",closed:!0,run:!0,speed:2.69,phases:[.254,.448,.692],points:[[414.946,5.815,-10.561],[414.897,5.815,-11.714],[414.815,5.815,-12.865],[414.701,5.815,-14.013],[414.554,5.815,-15.157],[414.376,5.815,-16.297],[414.164,5.815,-17.432],[413.921,5.815,-18.56],[413.646,5.815,-19.68],[413.34,5.815,-20.793],[413.002,5.815,-21.896],[412.633,5.815,-22.989],[412.233,5.815,-24.072],[411.803,5.815,-25.142],[411.343,5.815,-26.2],[410.853,5.815,-27.245],[410.333,5.815,-28.275],[409.785,5.815,-29.29],[409.208,5.815,-30.29],[408.603,5.815,-31.272],[407.97,5.815,-32.237],[407.311,5.815,-33.184],[406.625,5.815,-34.112],[405.913,5.815,-35.02],[405.175,5.815,-35.907],[404.413,5.815,-36.773],[403.626,5.815,-37.617],[402.816,5.815,-38.439],[401.983,5.815,-39.237],[401.128,5.815,-40.012],[400.251,5.815,-40.762],[399.353,5.815,-41.487],[398.435,5.815,-42.186],[397.498,5.815,-42.859],[396.542,5.815,-43.505],[395.568,5.815,-44.124],[394.577,5.815,-44.715],[393.57,5.815,-45.278],[392.547,5.815,-45.812],[391.509,5.815,-46.316],[390.458,5.815,-46.792],[389.393,5.815,-47.237],[388.317,5.815,-47.652],[387.229,5.815,-48.036],[386.13,5.815,-48.39],[385.022,5.815,-48.712],[383.906,5.815,-49.003],[382.781,5.815,-49.262],[381.65,5.815,-49.489],[380.513,5.815,-49.684],[379.371,5.815,-49.847],[378.224,5.815,-49.977],[377.074,5.815,-50.075],[375.922,5.815,-50.14],[374.769,5.815,-50.173],[373.615,5.815,-50.173],[372.462,5.815,-50.14],[371.31,5.815,-50.075],[370.16,5.815,-49.977],[369.013,5.815,-49.847],[367.871,5.815,-49.684],[366.734,5.815,-49.489],[365.603,5.815,-49.262],[364.478,5.815,-49.003],[363.362,5.815,-48.712],[362.254,5.815,-48.39],[361.155,5.815,-48.036],[360.067,5.815,-47.652],[358.991,5.815,-47.237],[357.926,5.815,-46.792],[356.875,5.815,-46.316],[355.837,5.815,-45.812],[354.814,5.815,-45.278],[353.807,5.815,-44.715],[352.816,5.815,-44.124],[351.842,5.815,-43.505],[350.886,5.815,-42.859],[349.949,5.815,-42.186],[349.031,5.815,-41.487],[348.133,5.815,-40.762],[347.256,5.815,-40.012],[346.401,5.815,-39.237],[345.568,5.815,-38.439],[344.758,5.815,-37.617],[343.971,5.815,-36.773],[343.209,5.815,-35.907],[342.471,5.815,-35.02],[341.759,5.815,-34.112],[341.073,5.815,-33.184],[340.414,5.815,-32.237],[339.781,5.815,-31.272],[339.176,5.815,-30.29],[338.599,5.815,-29.29],[338.051,5.815,-28.275],[337.531,5.815,-27.245],[337.041,5.815,-26.2],[336.581,5.815,-25.142],[336.151,5.815,-24.072],[335.751,5.815,-22.989],[335.382,5.815,-21.896],[335.044,5.815,-20.793],[334.738,5.815,-19.68],[334.463,5.815,-18.56],[334.22,5.815,-17.432],[334.008,5.815,-16.297],[333.83,5.815,-15.157],[333.683,5.815,-14.013],[333.569,5.815,-12.865],[333.487,5.815,-11.714],[333.438,5.815,-10.561],[333.422,5.815,-9.407],[333.422,5.815,-5.738],[333.422,5.815,-2.069],[333.422,5.815,1.6],[333.422,5.815,5.27],[333.422,5.815,8.939],[333.422,5.815,12.608],[333.422,5.815,16.277],[333.422,5.815,19.946],[333.422,5.815,23.615],[333.422,5.815,27.284],[333.422,5.815,30.953],[333.422,5.815,34.623],[333.422,5.815,38.292],[333.422,5.815,41.961],[333.422,5.815,45.63],[333.422,5.815,49.299],[333.422,5.815,52.968],[333.422,5.815,56.637],[333.422,5.815,60.306],[333.422,5.815,63.976],[333.422,5.815,67.645],[333.422,5.815,71.314],[333.422,5.815,74.983],[333.438,5.815,76.137],[333.487,5.815,77.29],[333.569,5.815,78.441],[333.683,5.815,79.589],[333.83,5.815,80.733],[334.008,5.815,81.873],[334.22,5.815,83.008],[334.463,5.815,84.136],[334.738,5.815,85.256],[335.044,5.815,86.369],[335.382,5.815,87.472],[335.751,5.815,88.565],[336.151,5.815,89.648],[336.581,5.815,90.718],[337.041,5.815,91.776],[337.531,5.815,92.821],[338.051,5.815,93.851],[338.599,5.815,94.866],[339.176,5.815,95.866],[339.781,5.815,96.848],[340.414,5.815,97.813],[341.073,5.815,98.76],[341.759,5.815,99.688],[342.471,5.815,100.596],[343.209,5.815,101.483],[343.971,5.815,102.349],[344.758,5.815,103.193],[345.568,5.815,104.015],[346.401,5.815,104.813],[347.256,5.815,105.588],[348.133,5.815,106.338],[349.031,5.815,107.063],[349.949,5.815,107.762],[350.886,5.815,108.435],[351.842,5.815,109.081],[352.816,5.815,109.7],[353.807,5.815,110.291],[354.814,5.815,110.854],[355.837,5.815,111.388],[356.875,5.815,111.892],[357.926,5.815,112.368],[358.991,5.815,112.813],[360.067,5.815,113.228],[361.155,5.815,113.612],[362.254,5.815,113.966],[363.362,5.815,114.288],[364.478,5.815,114.579],[365.603,5.815,114.838],[366.734,5.815,115.065],[367.871,5.815,115.26],[369.013,5.815,115.423],[370.16,5.815,115.553],[371.31,5.815,115.651],[372.462,5.815,115.716],[373.615,5.815,115.749],[374.769,5.815,115.749],[375.922,5.815,115.716],[377.074,5.815,115.651],[378.224,5.815,115.553],[379.371,5.815,115.423],[380.513,5.815,115.26],[381.65,5.815,115.065],[382.781,5.815,114.838],[383.906,5.815,114.579],[385.022,5.815,114.288],[386.13,5.815,113.966],[387.229,5.815,113.612],[388.317,5.815,113.228],[389.393,5.815,112.813],[390.458,5.815,112.368],[391.509,5.815,111.892],[392.547,5.815,111.388],[393.57,5.815,110.854],[394.577,5.815,110.291],[395.568,5.815,109.7],[396.542,5.815,109.081],[397.498,5.815,108.435],[398.435,5.815,107.762],[399.353,5.815,107.063],[400.251,5.815,106.338],[401.128,5.815,105.588],[401.983,5.815,104.813],[402.816,5.815,104.015],[403.626,5.815,103.193],[404.413,5.815,102.349],[405.175,5.815,101.483],[405.913,5.815,100.596],[406.625,5.815,99.688],[407.311,5.815,98.76],[407.97,5.815,97.813],[408.603,5.815,96.848],[409.208,5.815,95.866],[409.785,5.815,94.866],[410.333,5.815,93.851],[410.853,5.815,92.821],[411.343,5.815,91.776],[411.803,5.815,90.718],[412.233,5.815,89.648],[412.633,5.815,88.565],[413.002,5.815,87.472],[413.34,5.815,86.369],[413.646,5.815,85.256],[413.921,5.815,84.136],[414.164,5.815,83.008],[414.376,5.815,81.873],[414.554,5.815,80.733],[414.701,5.815,79.589],[414.815,5.815,78.441],[414.897,5.815,77.29],[414.946,5.815,76.137],[414.962,5.815,74.983],[414.962,5.815,71.314],[414.962,5.815,67.645],[414.962,5.815,63.976],[414.962,5.815,60.306],[414.962,5.815,56.637],[414.962,5.815,52.968],[414.962,5.815,49.299],[414.962,5.815,45.63],[414.962,5.815,41.961],[414.962,5.815,38.292],[414.962,5.815,34.623],[414.962,5.815,30.953],[414.962,5.815,27.284],[414.962,5.815,23.615],[414.962,5.815,19.946],[414.962,5.815,16.277],[414.962,5.815,12.608],[414.962,5.815,8.939],[414.962,5.815,5.27],[414.962,5.815,1.6],[414.962,5.815,-2.069],[414.962,5.815,-5.738],[414.962,5.815,-9.407]]},{id:"track5",name:"田径场第5道",closed:!0,run:!0,speed:3.72,phases:[.031,.319,.727],points:[[416.166,5.815,-10.554],[416.119,5.815,-11.7],[416.041,5.815,-12.844],[415.932,5.815,-13.986],[415.791,5.815,-15.125],[415.619,5.815,-16.259],[415.417,5.815,-17.388],[415.183,5.815,-18.511],[414.919,5.815,-19.627],[414.625,5.815,-20.736],[414.3,5.815,-21.836],[413.946,5.815,-22.927],[413.562,5.815,-24.008],[413.148,5.815,-25.078],[412.706,5.815,-26.136],[412.234,5.815,-27.182],[411.735,5.815,-28.214],[411.207,5.815,-29.233],[410.652,5.815,-30.236],[410.069,5.815,-31.224],[409.46,5.815,-32.196],[408.824,5.815,-33.151],[408.163,5.815,-34.088],[407.476,5.815,-35.007],[406.764,5.815,-35.906],[406.028,5.815,-36.786],[405.268,5.815,-37.646],[404.485,5.815,-38.484],[403.68,5.815,-39.3],[402.852,5.815,-40.095],[402.003,5.815,-40.866],[401.134,5.815,-41.614],[400.244,5.815,-42.338],[399.335,5.815,-43.037],[398.407,5.815,-43.712],[397.461,5.815,-44.36],[396.497,5.815,-44.983],[395.517,5.815,-45.579],[394.521,5.815,-46.148],[393.51,5.815,-46.689],[392.485,5.815,-47.203],[391.445,5.815,-47.689],[390.393,5.815,-48.146],[389.329,5.815,-48.574],[388.254,5.815,-48.973],[387.168,5.815,-49.342],[386.072,5.815,-49.681],[384.967,5.815,-49.991],[383.855,5.815,-50.27],[382.735,5.815,-50.519],[381.609,5.815,-50.737],[380.477,5.815,-50.924],[379.341,5.815,-51.08],[378.201,5.815,-51.205],[377.057,5.815,-51.299],[375.912,5.815,-51.362],[374.766,5.815,-51.393],[373.618,5.815,-51.393],[372.472,5.815,-51.362],[371.327,5.815,-51.299],[370.183,5.815,-51.205],[369.043,5.815,-51.08],[367.907,5.815,-50.924],[366.775,5.815,-50.737],[365.649,5.815,-50.519],[364.529,5.815,-50.27],[363.417,5.815,-49.991],[362.312,5.815,-49.681],[361.216,5.815,-49.342],[360.13,5.815,-48.973],[359.055,5.815,-48.574],[357.991,5.815,-48.146],[356.939,5.815,-47.689],[355.899,5.815,-47.203],[354.874,5.815,-46.689],[353.863,5.815,-46.148],[352.867,5.815,-45.579],[351.887,5.815,-44.983],[350.923,5.815,-44.36],[349.977,5.815,-43.712],[349.049,5.815,-43.037],[348.14,5.815,-42.338],[347.25,5.815,-41.614],[346.381,5.815,-40.866],[345.532,5.815,-40.095],[344.704,5.815,-39.3],[343.899,5.815,-38.484],[343.116,5.815,-37.646],[342.356,5.815,-36.786],[341.62,5.815,-35.906],[340.908,5.815,-35.007],[340.221,5.815,-34.088],[339.56,5.815,-33.151],[338.924,5.815,-32.196],[338.315,5.815,-31.224],[337.732,5.815,-30.236],[337.177,5.815,-29.233],[336.649,5.815,-28.214],[336.15,5.815,-27.182],[335.678,5.815,-26.136],[335.236,5.815,-25.078],[334.822,5.815,-24.008],[334.438,5.815,-22.927],[334.084,5.815,-21.836],[333.759,5.815,-20.736],[333.465,5.815,-19.627],[333.201,5.815,-18.511],[332.967,5.815,-17.388],[332.765,5.815,-16.259],[332.593,5.815,-15.125],[332.452,5.815,-13.986],[332.343,5.815,-12.844],[332.265,5.815,-11.7],[332.218,5.815,-10.554],[332.202,5.815,-9.407],[332.202,5.815,-5.738],[332.202,5.815,-2.069],[332.202,5.815,1.6],[332.202,5.815,5.27],[332.202,5.815,8.939],[332.202,5.815,12.608],[332.202,5.815,16.277],[332.202,5.815,19.946],[332.202,5.815,23.615],[332.202,5.815,27.284],[332.202,5.815,30.953],[332.202,5.815,34.623],[332.202,5.815,38.292],[332.202,5.815,41.961],[332.202,5.815,45.63],[332.202,5.815,49.299],[332.202,5.815,52.968],[332.202,5.815,56.637],[332.202,5.815,60.306],[332.202,5.815,63.976],[332.202,5.815,67.645],[332.202,5.815,71.314],[332.202,5.815,74.983],[332.218,5.815,76.13],[332.265,5.815,77.276],[332.343,5.815,78.42],[332.452,5.815,79.562],[332.593,5.815,80.701],[332.765,5.815,81.835],[332.967,5.815,82.964],[333.201,5.815,84.087],[333.465,5.815,85.203],[333.759,5.815,86.312],[334.084,5.815,87.412],[334.438,5.815,88.503],[334.822,5.815,89.584],[335.236,5.815,90.654],[335.678,5.815,91.712],[336.15,5.815,92.758],[336.649,5.815,93.79],[337.177,5.815,94.809],[337.732,5.815,95.812],[338.315,5.815,96.8],[338.924,5.815,97.772],[339.56,5.815,98.727],[340.221,5.815,99.664],[340.908,5.815,100.583],[341.62,5.815,101.482],[342.356,5.815,102.362],[343.116,5.815,103.222],[343.899,5.815,104.06],[344.704,5.815,104.876],[345.532,5.815,105.671],[346.381,5.815,106.442],[347.25,5.815,107.19],[348.14,5.815,107.914],[349.049,5.815,108.613],[349.977,5.815,109.288],[350.923,5.815,109.936],[351.887,5.815,110.559],[352.867,5.815,111.155],[353.863,5.815,111.724],[354.874,5.815,112.265],[355.899,5.815,112.779],[356.939,5.815,113.265],[357.991,5.815,113.722],[359.055,5.815,114.15],[360.13,5.815,114.549],[361.216,5.815,114.918],[362.312,5.815,115.257],[363.417,5.815,115.567],[364.529,5.815,115.846],[365.649,5.815,116.095],[366.775,5.815,116.313],[367.907,5.815,116.5],[369.043,5.815,116.656],[370.183,5.815,116.781],[371.327,5.815,116.875],[372.472,5.815,116.938],[373.618,5.815,116.969],[374.766,5.815,116.969],[375.912,5.815,116.938],[377.057,5.815,116.875],[378.201,5.815,116.781],[379.341,5.815,116.656],[380.477,5.815,116.5],[381.609,5.815,116.313],[382.735,5.815,116.095],[383.855,5.815,115.846],[384.967,5.815,115.567],[386.072,5.815,115.257],[387.168,5.815,114.918],[388.254,5.815,114.549],[389.329,5.815,114.15],[390.393,5.815,113.722],[391.445,5.815,113.265],[392.485,5.815,112.779],[393.51,5.815,112.265],[394.521,5.815,111.724],[395.517,5.815,111.155],[396.497,5.815,110.559],[397.461,5.815,109.936],[398.407,5.815,109.288],[399.335,5.815,108.613],[400.244,5.815,107.914],[401.134,5.815,107.19],[402.003,5.815,106.442],[402.852,5.815,105.671],[403.68,5.815,104.876],[404.485,5.815,104.06],[405.268,5.815,103.222],[406.028,5.815,102.362],[406.764,5.815,101.482],[407.476,5.815,100.583],[408.163,5.815,99.664],[408.824,5.815,98.727],[409.46,5.815,97.772],[410.069,5.815,96.8],[410.652,5.815,95.812],[411.207,5.815,94.809],[411.735,5.815,93.79],[412.234,5.815,92.758],[412.706,5.815,91.712],[413.148,5.815,90.654],[413.562,5.815,89.584],[413.946,5.815,88.503],[414.3,5.815,87.412],[414.625,5.815,86.312],[414.919,5.815,85.203],[415.183,5.815,84.087],[415.417,5.815,82.964],[415.619,5.815,81.835],[415.791,5.815,80.701],[415.932,5.815,79.562],[416.041,5.815,78.42],[416.119,5.815,77.276],[416.166,5.815,76.13],[416.182,5.815,74.983],[416.182,5.815,71.314],[416.182,5.815,67.645],[416.182,5.815,63.976],[416.182,5.815,60.306],[416.182,5.815,56.637],[416.182,5.815,52.968],[416.182,5.815,49.299],[416.182,5.815,45.63],[416.182,5.815,41.961],[416.182,5.815,38.292],[416.182,5.815,34.623],[416.182,5.815,30.953],[416.182,5.815,27.284],[416.182,5.815,23.615],[416.182,5.815,19.946],[416.182,5.815,16.277],[416.182,5.815,12.608],[416.182,5.815,8.939],[416.182,5.815,5.27],[416.182,5.815,1.6],[416.182,5.815,-2.069],[416.182,5.815,-5.738],[416.182,5.815,-9.407]]},{id:"track6",name:"田径场第6道",closed:!0,run:!0,speed:3.06,phases:[.355,.933],points:[[417.387,5.815,-10.557],[417.341,5.815,-11.707],[417.264,5.815,-12.855],[417.157,5.815,-14],[417.02,5.815,-15.142],[416.852,5.815,-16.28],[416.654,5.815,-17.413],[416.426,5.815,-18.541],[416.167,5.815,-19.662],[415.88,5.815,-20.776],[415.562,5.815,-21.881],[415.215,5.815,-22.978],[414.84,5.815,-24.066],[414.435,5.815,-25.142],[414.002,5.815,-26.208],[413.541,5.815,-27.262],[413.051,5.815,-28.303],[412.534,5.815,-29.331],[411.991,5.815,-30.344],[411.42,5.815,-31.343],[410.823,5.815,-32.326],[410.199,5.815,-33.293],[409.551,5.815,-34.244],[408.877,5.815,-35.176],[408.179,5.815,-36.09],[407.457,5.815,-36.986],[406.711,5.815,-37.861],[405.942,5.815,-38.717],[405.15,5.815,-39.552],[404.337,5.815,-40.365],[403.502,5.815,-41.157],[402.646,5.815,-41.926],[401.771,5.815,-42.672],[400.875,5.815,-43.394],[399.961,5.815,-44.092],[399.029,5.815,-44.766],[398.078,5.815,-45.414],[397.111,5.815,-46.038],[396.128,5.815,-46.635],[395.129,5.815,-47.206],[394.116,5.815,-47.749],[393.088,5.815,-48.266],[392.047,5.815,-48.756],[390.993,5.815,-49.217],[389.927,5.815,-49.65],[388.851,5.815,-50.055],[387.763,5.815,-50.43],[386.666,5.815,-50.777],[385.561,5.815,-51.095],[384.447,5.815,-51.382],[383.326,5.815,-51.641],[382.198,5.815,-51.869],[381.065,5.815,-52.067],[379.927,5.815,-52.235],[378.785,5.815,-52.372],[377.64,5.815,-52.479],[376.492,5.815,-52.556],[375.342,5.815,-52.602],[374.192,5.815,-52.617],[373.042,5.815,-52.602],[371.892,5.815,-52.556],[370.744,5.815,-52.479],[369.599,5.815,-52.372],[368.457,5.815,-52.235],[367.319,5.815,-52.067],[366.186,5.815,-51.869],[365.058,5.815,-51.641],[363.937,5.815,-51.382],[362.823,5.815,-51.095],[361.718,5.815,-50.777],[360.621,5.815,-50.43],[359.533,5.815,-50.055],[358.457,5.815,-49.65],[357.391,5.815,-49.217],[356.337,5.815,-48.756],[355.296,5.815,-48.266],[354.268,5.815,-47.749],[353.255,5.815,-47.206],[352.256,5.815,-46.635],[351.273,5.815,-46.038],[350.306,5.815,-45.414],[349.355,5.815,-44.766],[348.423,5.815,-44.092],[347.509,5.815,-43.394],[346.613,5.815,-42.672],[345.738,5.815,-41.926],[344.882,5.815,-41.157],[344.047,5.815,-40.365],[343.234,5.815,-39.552],[342.442,5.815,-38.717],[341.673,5.815,-37.861],[340.927,5.815,-36.986],[340.205,5.815,-36.09],[339.507,5.815,-35.176],[338.833,5.815,-34.244],[338.185,5.815,-33.293],[337.561,5.815,-32.326],[336.964,5.815,-31.343],[336.393,5.815,-30.344],[335.85,5.815,-29.331],[335.333,5.815,-28.303],[334.843,5.815,-27.262],[334.382,5.815,-26.208],[333.949,5.815,-25.142],[333.544,5.815,-24.066],[333.169,5.815,-22.978],[332.822,5.815,-21.881],[332.504,5.815,-20.776],[332.217,5.815,-19.662],[331.958,5.815,-18.541],[331.73,5.815,-17.413],[331.532,5.815,-16.28],[331.364,5.815,-15.142],[331.227,5.815,-14],[331.12,5.815,-12.855],[331.043,5.815,-11.707],[330.997,5.815,-10.557],[330.982,5.815,-9.407],[330.982,5.815,-5.738],[330.982,5.815,-2.069],[330.982,5.815,1.6],[330.982,5.815,5.27],[330.982,5.815,8.939],[330.982,5.815,12.608],[330.982,5.815,16.277],[330.982,5.815,19.946],[330.982,5.815,23.615],[330.982,5.815,27.284],[330.982,5.815,30.953],[330.982,5.815,34.623],[330.982,5.815,38.292],[330.982,5.815,41.961],[330.982,5.815,45.63],[330.982,5.815,49.299],[330.982,5.815,52.968],[330.982,5.815,56.637],[330.982,5.815,60.306],[330.982,5.815,63.976],[330.982,5.815,67.645],[330.982,5.815,71.314],[330.982,5.815,74.983],[330.997,5.815,76.133],[331.043,5.815,77.283],[331.12,5.815,78.431],[331.227,5.815,79.576],[331.364,5.815,80.718],[331.532,5.815,81.856],[331.73,5.815,82.989],[331.958,5.815,84.117],[332.217,5.815,85.238],[332.504,5.815,86.352],[332.822,5.815,87.457],[333.169,5.815,88.554],[333.544,5.815,89.642],[333.949,5.815,90.718],[334.382,5.815,91.784],[334.843,5.815,92.838],[335.333,5.815,93.879],[335.85,5.815,94.907],[336.393,5.815,95.92],[336.964,5.815,96.919],[337.561,5.815,97.902],[338.185,5.815,98.869],[338.833,5.815,99.82],[339.507,5.815,100.752],[340.205,5.815,101.666],[340.927,5.815,102.562],[341.673,5.815,103.437],[342.442,5.815,104.293],[343.234,5.815,105.128],[344.047,5.815,105.941],[344.882,5.815,106.733],[345.738,5.815,107.502],[346.613,5.815,108.248],[347.509,5.815,108.97],[348.423,5.815,109.668],[349.355,5.815,110.342],[350.306,5.815,110.99],[351.273,5.815,111.614],[352.256,5.815,112.211],[353.255,5.815,112.782],[354.268,5.815,113.325],[355.296,5.815,113.842],[356.337,5.815,114.332],[357.391,5.815,114.793],[358.457,5.815,115.226],[359.533,5.815,115.631],[360.621,5.815,116.006],[361.718,5.815,116.353],[362.823,5.815,116.671],[363.937,5.815,116.958],[365.058,5.815,117.217],[366.186,5.815,117.445],[367.319,5.815,117.643],[368.457,5.815,117.811],[369.599,5.815,117.948],[370.744,5.815,118.055],[371.892,5.815,118.132],[373.042,5.815,118.178],[374.192,5.815,118.193],[375.342,5.815,118.178],[376.492,5.815,118.132],[377.64,5.815,118.055],[378.785,5.815,117.948],[379.927,5.815,117.811],[381.065,5.815,117.643],[382.198,5.815,117.445],[383.326,5.815,117.217],[384.447,5.815,116.958],[385.561,5.815,116.671],[386.666,5.815,116.353],[387.763,5.815,116.006],[388.851,5.815,115.631],[389.927,5.815,115.226],[390.993,5.815,114.793],[392.047,5.815,114.332],[393.088,5.815,113.842],[394.116,5.815,113.325],[395.129,5.815,112.782],[396.128,5.815,112.211],[397.111,5.815,111.614],[398.078,5.815,110.99],[399.029,5.815,110.342],[399.961,5.815,109.668],[400.875,5.815,108.97],[401.771,5.815,108.248],[402.646,5.815,107.502],[403.502,5.815,106.733],[404.337,5.815,105.941],[405.15,5.815,105.128],[405.942,5.815,104.293],[406.711,5.815,103.437],[407.457,5.815,102.562],[408.179,5.815,101.666],[408.877,5.815,100.752],[409.551,5.815,99.82],[410.199,5.815,98.869],[410.823,5.815,97.902],[411.42,5.815,96.919],[411.991,5.815,95.92],[412.534,5.815,94.907],[413.051,5.815,93.879],[413.541,5.815,92.838],[414.002,5.815,91.784],[414.435,5.815,90.718],[414.84,5.815,89.642],[415.215,5.815,88.554],[415.562,5.815,87.457],[415.88,5.815,86.352],[416.167,5.815,85.238],[416.426,5.815,84.117],[416.654,5.815,82.989],[416.852,5.815,81.856],[417.02,5.815,80.718],[417.157,5.815,79.576],[417.264,5.815,78.431],[417.341,5.815,77.283],[417.387,5.815,76.133],[417.402,5.815,74.983],[417.402,5.815,71.314],[417.402,5.815,67.645],[417.402,5.815,63.976],[417.402,5.815,60.306],[417.402,5.815,56.637],[417.402,5.815,52.968],[417.402,5.815,49.299],[417.402,5.815,45.63],[417.402,5.815,41.961],[417.402,5.815,38.292],[417.402,5.815,34.623],[417.402,5.815,30.953],[417.402,5.815,27.284],[417.402,5.815,23.615],[417.402,5.815,19.946],[417.402,5.815,16.277],[417.402,5.815,12.608],[417.402,5.815,8.939],[417.402,5.815,5.27],[417.402,5.815,1.6],[417.402,5.815,-2.069],[417.402,5.815,-5.738],[417.402,5.815,-9.407]]},{id:"library1",name:"图书馆环廊1",closed:!0,run:!1,speed:1.19,phases:[.068883,.074156,.158,.21018,.245,.307556,.347854,.388,.446209,.47,.494371,.537,.599944,.670683,.722,.773067,.810291,.895041,.943,.999772],points:[[2.842,-13.109,177.254],[2.803,-13.109,179.624],[2.687,-13.109,181.992],[2.493,-13.109,184.354],[2.222,-13.109,186.709],[1.874,-13.109,189.053],[1.45,-13.109,191.386],[.95,-13.109,193.702],[.374,-13.109,196.002],[-.277,-13.109,198.281],[-1.002,-13.109,200.538],[-1.801,-13.109,202.77],[-2.672,-13.109,204.974],[-3.615,-13.109,207.149],[-4.628,-13.109,209.292],[-5.711,-13.109,211.4],[-6.863,-13.109,213.472],[-8.081,-13.109,215.505],[-9.366,-13.109,217.497],[-10.715,-13.109,219.446],[-12.127,-13.109,221.35],[-13.6,-13.109,223.207],[-15.134,-13.109,225.014],[-16.726,-13.109,226.771],[-18.374,-13.109,228.474],[-20.077,-13.109,230.122],[-21.834,-13.109,231.714],[-23.641,-13.109,233.248],[-25.498,-13.109,234.721],[-27.402,-13.109,236.133],[-29.351,-13.109,237.482],[-31.343,-13.109,238.767],[-33.376,-13.109,239.985],[-35.448,-13.109,241.137],[-37.556,-13.109,242.22],[-39.699,-13.109,243.233],[-41.874,-13.109,244.176],[-44.078,-13.109,245.047],[-46.31,-13.109,245.846],[-48.567,-13.109,246.571],[-50.846,-13.109,247.222],[-53.146,-13.109,247.798],[-55.462,-13.109,248.298],[-57.795,-13.109,248.722],[-60.139,-13.109,249.07],[-62.494,-13.109,249.341],[-64.856,-13.109,249.535],[-67.224,-13.109,249.651],[-69.594,-13.109,249.69],[-71.964,-13.109,249.651],[-74.332,-13.109,249.535],[-76.694,-13.109,249.341],[-79.049,-13.109,249.07],[-81.393,-13.109,248.722],[-83.726,-13.109,248.298],[-86.042,-13.109,247.798],[-88.342,-13.109,247.222],[-90.621,-13.109,246.571],[-92.878,-13.109,245.846],[-95.11,-13.109,245.047],[-97.314,-13.109,244.176],[-99.489,-13.109,243.233],[-101.632,-13.109,242.22],[-103.74,-13.109,241.137],[-105.812,-13.109,239.985],[-107.845,-13.109,238.767],[-109.837,-13.109,237.482],[-111.786,-13.109,236.133],[-113.69,-13.109,234.721],[-115.547,-13.109,233.248],[-117.354,-13.109,231.714],[-119.111,-13.109,230.122],[-120.814,-13.109,228.474],[-122.462,-13.109,226.771],[-124.054,-13.109,225.014],[-125.588,-13.109,223.207],[-127.061,-13.109,221.35],[-128.473,-13.109,219.446],[-129.822,-13.109,217.497],[-131.107,-13.109,215.505],[-132.325,-13.109,213.472],[-133.477,-13.109,211.4],[-134.56,-13.109,209.292],[-135.573,-13.109,207.149],[-136.516,-13.109,204.974],[-137.387,-13.109,202.77],[-138.186,-13.109,200.538],[-138.911,-13.109,198.281],[-139.562,-13.109,196.002],[-140.138,-13.109,193.702],[-140.638,-13.109,191.386],[-141.062,-13.109,189.053],[-141.41,-13.109,186.709],[-141.681,-13.109,184.354],[-141.875,-13.109,181.992],[-141.991,-13.109,179.624],[-142.03,-13.109,177.254],[-141.991,-13.109,174.884],[-141.875,-13.109,172.516],[-141.681,-13.109,170.154],[-141.41,-13.109,167.799],[-141.062,-13.109,165.455],[-140.638,-13.109,163.122],[-140.138,-13.109,160.806],[-139.562,-13.109,158.506],[-138.911,-13.109,156.227],[-138.186,-13.109,153.97],[-137.387,-13.109,151.738],[-136.516,-13.109,149.534],[-135.573,-13.109,147.359],[-134.56,-13.109,145.216],[-133.477,-13.109,143.108],[-132.325,-13.109,141.036],[-131.107,-13.109,139.003],[-129.822,-13.109,137.011],[-128.473,-13.109,135.062],[-127.061,-13.109,133.158],[-125.588,-13.109,131.301],[-124.054,-13.109,129.494],[-122.462,-13.109,127.737],[-120.814,-13.109,126.034],[-119.111,-13.109,124.386],[-117.354,-13.109,122.794],[-115.547,-13.109,121.26],[-113.69,-13.109,119.787],[-111.786,-13.109,118.375],[-109.837,-13.109,117.026],[-107.845,-13.109,115.741],[-105.812,-13.109,114.523],[-103.74,-13.109,113.371],[-101.632,-13.109,112.288],[-99.489,-13.109,111.275],[-97.314,-13.109,110.332],[-95.11,-13.109,109.461],[-92.878,-13.109,108.662],[-90.621,-13.109,107.937],[-88.342,-13.109,107.286],[-86.042,-13.109,106.71],[-83.726,-13.109,106.21],[-81.393,-13.109,105.786],[-79.049,-13.109,105.438],[-76.694,-13.109,105.167],[-74.332,-13.109,104.973],[-71.964,-13.109,104.857],[-69.594,-13.109,104.818],[-67.224,-13.109,104.857],[-64.856,-13.109,104.973],[-62.494,-13.109,105.167],[-60.139,-13.109,105.438],[-57.795,-13.109,105.786],[-55.462,-13.109,106.21],[-53.146,-13.109,106.71],[-50.846,-13.109,107.286],[-48.567,-13.109,107.937],[-46.31,-13.109,108.662],[-44.078,-13.109,109.461],[-41.874,-13.109,110.332],[-39.699,-13.109,111.275],[-37.556,-13.109,112.288],[-35.448,-13.109,113.371],[-33.376,-13.109,114.523],[-31.343,-13.109,115.741],[-29.351,-13.109,117.026],[-27.402,-13.109,118.375],[-25.498,-13.109,119.787],[-23.641,-13.109,121.26],[-21.834,-13.109,122.794],[-20.077,-13.109,124.386],[-18.374,-13.109,126.034],[-16.726,-13.109,127.737],[-15.134,-13.109,129.494],[-13.6,-13.109,131.301],[-12.127,-13.109,133.158],[-10.715,-13.109,135.062],[-9.366,-13.109,137.011],[-8.081,-13.109,139.003],[-6.863,-13.109,141.036],[-5.711,-13.109,143.108],[-4.628,-13.109,145.216],[-3.615,-13.109,147.359],[-2.672,-13.109,149.534],[-1.801,-13.109,151.738],[-1.002,-13.109,153.97],[-.277,-13.109,156.227],[.374,-13.109,158.506],[.95,-13.109,160.806],[1.45,-13.109,163.122],[1.874,-13.109,165.455],[2.222,-13.109,167.799],[2.493,-13.109,170.154],[2.687,-13.109,172.516],[2.803,-13.109,174.884]]},{id:"library2",name:"图书馆环廊2",closed:!0,run:!1,speed:1.36,phases:[.045185,.050403,.114,.179,.225707,.285,.334941,.389779,.431,.474315,.539,.581186,.651558,.691,.736584,.798,.822776,.872362,.921,.982595],points:[[3.612,-13.112,177.254],[3.573,-13.112,174.859],[3.455,-13.112,172.466],[3.259,-13.112,170.079],[2.986,-13.112,167.699],[2.634,-13.112,165.329],[2.205,-13.112,162.972],[1.7,-13.112,160.631],[1.118,-13.112,158.307],[.46,-13.112,156.003],[-.273,-13.112,153.723],[-1.08,-13.112,151.467],[-1.96,-13.112,149.239],[-2.913,-13.112,147.041],[-3.938,-13.112,144.876],[-5.032,-13.112,142.745],[-6.196,-13.112,140.651],[-7.427,-13.112,138.596],[-8.725,-13.112,136.583],[-10.089,-13.112,134.613],[-11.516,-13.112,132.689],[-13.005,-13.112,130.813],[-14.555,-13.112,128.986],[-16.164,-13.112,127.211],[-17.83,-13.112,125.49],[-19.551,-13.112,123.824],[-21.326,-13.112,122.215],[-23.153,-13.112,120.665],[-25.029,-13.112,119.176],[-26.953,-13.112,117.749],[-28.923,-13.112,116.385],[-30.936,-13.112,115.087],[-32.991,-13.112,113.856],[-35.085,-13.112,112.692],[-37.216,-13.112,111.598],[-39.381,-13.112,110.573],[-41.579,-13.112,109.62],[-43.807,-13.112,108.74],[-46.063,-13.112,107.933],[-48.343,-13.112,107.2],[-50.647,-13.112,106.542],[-52.971,-13.112,105.96],[-55.312,-13.112,105.455],[-57.669,-13.112,105.026],[-60.039,-13.112,104.674],[-62.419,-13.112,104.401],[-64.806,-13.112,104.205],[-67.199,-13.112,104.087],[-69.594,-13.112,104.048],[-71.989,-13.112,104.087],[-74.382,-13.112,104.205],[-76.769,-13.112,104.401],[-79.149,-13.112,104.674],[-81.519,-13.112,105.026],[-83.876,-13.112,105.455],[-86.217,-13.112,105.96],[-88.541,-13.112,106.542],[-90.845,-13.112,107.2],[-93.125,-13.112,107.933],[-95.381,-13.112,108.74],[-97.609,-13.112,109.62],[-99.807,-13.112,110.573],[-101.972,-13.112,111.598],[-104.103,-13.112,112.692],[-106.197,-13.112,113.856],[-108.252,-13.112,115.087],[-110.265,-13.112,116.385],[-112.235,-13.112,117.749],[-114.159,-13.112,119.176],[-116.035,-13.112,120.665],[-117.862,-13.112,122.215],[-119.637,-13.112,123.824],[-121.358,-13.112,125.49],[-123.024,-13.112,127.211],[-124.633,-13.112,128.986],[-126.183,-13.112,130.813],[-127.672,-13.112,132.689],[-129.099,-13.112,134.613],[-130.463,-13.112,136.583],[-131.761,-13.112,138.596],[-132.992,-13.112,140.651],[-134.156,-13.112,142.745],[-135.25,-13.112,144.876],[-136.275,-13.112,147.041],[-137.228,-13.112,149.239],[-138.108,-13.112,151.467],[-138.915,-13.112,153.723],[-139.648,-13.112,156.003],[-140.306,-13.112,158.307],[-140.888,-13.112,160.631],[-141.393,-13.112,162.972],[-141.822,-13.112,165.329],[-142.174,-13.112,167.699],[-142.447,-13.112,170.079],[-142.643,-13.112,172.466],[-142.761,-13.112,174.859],[-142.8,-13.112,177.254],[-142.761,-13.112,179.649],[-142.643,-13.112,182.042],[-142.447,-13.112,184.429],[-142.174,-13.112,186.809],[-141.822,-13.112,189.179],[-141.393,-13.112,191.536],[-140.888,-13.112,193.877],[-140.306,-13.112,196.201],[-139.648,-13.112,198.505],[-138.915,-13.112,200.785],[-138.108,-13.112,203.041],[-137.228,-13.112,205.269],[-136.275,-13.112,207.467],[-135.25,-13.112,209.632],[-134.156,-13.112,211.763],[-132.992,-13.112,213.857],[-131.761,-13.112,215.912],[-130.463,-13.112,217.925],[-129.099,-13.112,219.895],[-127.672,-13.112,221.819],[-126.183,-13.112,223.695],[-124.633,-13.112,225.522],[-123.024,-13.112,227.297],[-121.358,-13.112,229.018],[-119.637,-13.112,230.684],[-117.862,-13.112,232.293],[-116.035,-13.112,233.843],[-114.159,-13.112,235.332],[-112.235,-13.112,236.759],[-110.265,-13.112,238.123],[-108.252,-13.112,239.421],[-106.197,-13.112,240.652],[-104.103,-13.112,241.816],[-101.972,-13.112,242.91],[-99.807,-13.112,243.935],[-97.609,-13.112,244.888],[-95.381,-13.112,245.768],[-93.125,-13.112,246.575],[-90.845,-13.112,247.308],[-88.541,-13.112,247.966],[-86.217,-13.112,248.548],[-83.876,-13.112,249.053],[-81.519,-13.112,249.482],[-79.149,-13.112,249.834],[-76.769,-13.112,250.107],[-74.382,-13.112,250.303],[-71.989,-13.112,250.421],[-69.594,-13.112,250.46],[-67.199,-13.112,250.421],[-64.806,-13.112,250.303],[-62.419,-13.112,250.107],[-60.039,-13.112,249.834],[-57.669,-13.112,249.482],[-55.312,-13.112,249.053],[-52.971,-13.112,248.548],[-50.647,-13.112,247.966],[-48.343,-13.112,247.308],[-46.063,-13.112,246.575],[-43.807,-13.112,245.768],[-41.579,-13.112,244.888],[-39.381,-13.112,243.935],[-37.216,-13.112,242.91],[-35.085,-13.112,241.816],[-32.991,-13.112,240.652],[-30.936,-13.112,239.421],[-28.923,-13.112,238.123],[-26.953,-13.112,236.759],[-25.029,-13.112,235.332],[-23.153,-13.112,233.843],[-21.326,-13.112,232.293],[-19.551,-13.112,230.684],[-17.83,-13.112,229.018],[-16.164,-13.112,227.297],[-14.555,-13.112,225.522],[-13.005,-13.112,223.695],[-11.516,-13.112,221.819],[-10.089,-13.112,219.895],[-8.725,-13.112,217.925],[-7.427,-13.112,215.912],[-6.196,-13.112,213.857],[-5.032,-13.112,211.763],[-3.938,-13.112,209.632],[-2.913,-13.112,207.467],[-1.96,-13.112,205.269],[-1.08,-13.112,203.041],[-.273,-13.112,200.785],[.46,-13.112,198.505],[1.118,-13.112,196.201],[1.7,-13.112,193.877],[2.205,-13.112,191.536],[2.634,-13.112,189.179],[2.986,-13.112,186.809],[3.259,-13.112,184.429],[3.455,-13.112,182.042],[3.573,-13.112,179.649]]},{id:"cross",name:"西门斑马线",closed:!0,run:!1,speed:1.24,phases:[.23,.277,.71],points:[[-310.032,-19.891,167.09],[-310.032,-19.891,168.652],[-310.032,-19.891,170.213],[-310.032,-19.891,171.775],[-310.032,-19.891,173.336],[-310.032,-19.891,174.898],[-310.032,-19.891,176.459],[-310.032,-19.891,178.021],[-310.032,-19.891,179.582],[-310.032,-19.891,181.144],[-310.032,-19.891,182.705],[-310.032,-19.891,184.267],[-310.032,-19.891,185.828],[-310.032,-19.891,187.39],[-310.269,-19.899,187.963],[-310.842,-19.917,188.2],[-311.415,-19.935,187.963],[-311.652,-19.943,187.39],[-311.652,-19.943,185.828],[-311.652,-19.943,184.267],[-311.652,-19.943,182.705],[-311.652,-19.943,181.144],[-311.652,-19.943,179.582],[-311.652,-19.943,178.021],[-311.652,-19.943,176.459],[-311.652,-19.943,174.898],[-311.652,-19.943,173.336],[-311.652,-19.943,171.775],[-311.652,-19.943,170.213],[-311.652,-19.943,168.652],[-311.652,-19.943,167.09],[-311.415,-19.935,166.517],[-310.842,-19.917,166.28],[-310.269,-19.899,166.517]]},{id:"gate",name:"西门步道",closed:!0,run:!1,speed:1.34,phases:[.176945,.462664,.649787,.984046],points:[[-282.776,-19.608,159.844],[-281.201,-19.606,159.888],[-279.626,-19.598,159.931],[-278.051,-19.576,159.974],[-276.476,-19.548,160.017],[-274.901,-19.514,160.06],[-273.326,-19.487,160.103],[-271.751,-19.464,160.147],[-270.176,-19.442,160.19],[-268.601,-19.411,160.233],[-267.026,-19.318,160.276],[-265.451,-19.211,160.319],[-263.876,-19.076,160.362],[-263.254,-19.023,160.64],[-263.01,-19.015,161.276],[-263.288,-19.026,161.898],[-263.924,-19.079,162.142],[-265.499,-19.212,162.098],[-267.074,-19.316,162.055],[-268.649,-19.406,162.012],[-270.224,-19.435,161.969],[-271.799,-19.457,161.926],[-273.374,-19.479,161.883],[-274.949,-19.507,161.839],[-276.524,-19.544,161.796],[-278.099,-19.573,161.753],[-279.674,-19.598,161.71],[-281.249,-19.605,161.667],[-282.824,-19.608,161.624],[-283.446,-19.608,161.346],[-283.69,-19.608,160.71],[-283.412,-19.608,160.088]]},{id:"entry",name:"校门大道",closed:!0,run:!1,speed:1.15,phases:[.197665,.356531,.586985,.812957],points:[[-282.8,-19.608,191.4],[-281.167,-19.604,191.4],[-279.533,-19.593,191.4],[-277.9,-19.564,191.4],[-276.267,-19.53,191.4],[-274.633,-19.491,191.4],[-273,-19.466,191.4],[-271.367,-19.443,191.4],[-269.733,-19.421,191.4],[-268.1,-19.37,191.4],[-266.467,-19.279,191.4],[-264.833,-19.154,191.4],[-263.2,-19.013,191.4],[-262.422,-18.999,191.722],[-262.1,-18.992,192.5],[-262.422,-18.998,193.278],[-263.2,-19.013,193.6],[-264.833,-19.157,193.6],[-266.467,-19.287,193.6],[-268.1,-19.381,193.6],[-269.733,-19.434,193.6],[-271.367,-19.457,193.6],[-273,-19.48,193.6],[-274.633,-19.504,193.6],[-276.267,-19.541,193.6],[-277.9,-19.572,193.6],[-279.533,-19.596,193.6],[-281.167,-19.605,193.6],[-282.8,-19.608,193.6],[-283.578,-19.608,193.278],[-283.9,-19.608,192.5],[-283.578,-19.608,191.722]]},{id:"hall",name:"美术馆与剧场",closed:!0,run:!1,speed:1.27,phases:[.053401,.06936,.325314,.465839,.642554,.785647,.904408],points:[[-522.2,-20.092,178.5],[-520.572,-20.092,178.5],[-518.944,-20.092,178.5],[-517.316,-20.092,178.5],[-515.688,-20.092,178.5],[-514.06,-20.092,178.5],[-512.433,-20.092,178.5],[-510.805,-20.092,178.5],[-509.177,-20.092,178.5],[-507.549,-20.092,178.5],[-505.921,-20.092,178.5],[-504.293,-20.092,178.5],[-502.665,-20.092,178.5],[-501.037,-20.092,178.5],[-499.409,-20.092,178.5],[-497.781,-20.092,178.5],[-496.153,-20.092,178.5],[-494.526,-20.092,178.5],[-492.898,-20.092,178.5],[-491.27,-20.092,178.5],[-489.642,-20.092,178.5],[-488.014,-20.092,178.5],[-486.386,-20.092,178.5],[-484.758,-20.092,178.5],[-483.13,-20.092,178.5],[-481.502,-20.092,178.5],[-479.874,-20.092,178.5],[-478.247,-20.092,178.5],[-476.619,-20.092,178.5],[-474.991,-20.092,178.5],[-473.363,-20.092,178.5],[-471.735,-20.092,178.5],[-470.107,-20.092,178.5],[-468.479,-20.092,178.5],[-466.851,-20.092,178.5],[-465.223,-20.092,178.5],[-463.595,-20.092,178.5],[-461.967,-20.092,178.5],[-460.34,-20.092,178.5],[-458.712,-20.092,178.5],[-457.084,-20.092,178.5],[-455.456,-20.092,178.5],[-453.828,-20.092,178.5],[-452.2,-20.092,178.5],[-451.213,-20.092,178.821],[-450.602,-20.092,179.661],[-450.602,-20.092,180.699],[-451.213,-20.092,181.539],[-452.2,-20.092,181.86],[-453.828,-20.092,181.86],[-455.456,-20.092,181.86],[-457.084,-20.092,181.86],[-458.712,-20.092,181.86],[-460.34,-20.092,181.86],[-461.967,-20.092,181.86],[-463.595,-20.092,181.86],[-465.223,-20.092,181.86],[-466.851,-20.092,181.86],[-468.479,-20.092,181.86],[-470.107,-20.092,181.86],[-471.735,-20.092,181.86],[-473.363,-20.092,181.86],[-474.991,-20.092,181.86],[-476.619,-20.092,181.86],[-478.247,-20.092,181.86],[-479.874,-20.092,181.86],[-481.502,-20.092,181.86],[-483.13,-20.092,181.86],[-484.758,-20.092,181.86],[-486.386,-20.092,181.86],[-488.014,-20.092,181.86],[-489.642,-20.092,181.86],[-491.27,-20.092,181.86],[-492.898,-20.092,181.86],[-494.526,-20.092,181.86],[-496.153,-20.092,181.86],[-497.781,-20.092,181.86],[-499.409,-20.092,181.86],[-501.037,-20.092,181.86],[-502.665,-20.092,181.86],[-504.293,-20.092,181.86],[-505.921,-20.092,181.86],[-507.549,-20.092,181.86],[-509.177,-20.092,181.86],[-510.805,-20.092,181.86],[-512.433,-20.092,181.86],[-514.06,-20.092,181.86],[-515.688,-20.092,181.86],[-517.316,-20.092,181.86],[-518.944,-20.092,181.86],[-520.572,-20.092,181.86],[-522.2,-20.092,181.86],[-523.187,-20.092,181.539],[-523.798,-20.092,180.699],[-523.798,-20.092,179.661],[-523.187,-20.092,178.821]]},{id:"plaza",name:"闳美广场",closed:!0,run:!1,speed:1.26,phases:[.054449,.073417,.291829,.495367,.626753,.726187,.874793],points:[[-228.9,-17,161.198],[-227.292,-16.981,161.198],[-225.684,-16.962,161.198],[-224.076,-16.942,161.198],[-222.468,-16.923,161.198],[-220.859,-16.904,161.198],[-219.251,-16.885,161.198],[-217.643,-16.865,161.198],[-216.035,-16.846,161.198],[-214.427,-16.827,161.198],[-212.819,-16.807,161.198],[-211.211,-16.788,161.198],[-209.603,-16.769,161.198],[-207.995,-16.749,161.198],[-206.386,-16.73,161.198],[-204.778,-16.711,161.198],[-203.17,-16.692,161.198],[-201.562,-16.672,161.198],[-199.954,-16.653,161.198],[-198.346,-16.634,161.198],[-196.738,-16.614,161.198],[-195.13,-16.595,161.198],[-193.522,-16.576,161.198],[-191.914,-16.557,161.198],[-190.305,-16.538,161.198],[-188.697,-16.518,161.198],[-187.089,-16.499,161.198],[-185.481,-16.479,161.198],[-183.873,-16.46,161.198],[-182.265,-16.441,161.198],[-180.657,-16.421,161.198],[-179.049,-16.402,161.198],[-177.441,-16.383,161.198],[-175.832,-16.363,161.198],[-174.224,-16.344,161.198],[-172.616,-16.325,161.198],[-171.008,-16.305,161.198],[-169.4,-16.261,161.198],[-168.53,-16.234,161.558],[-168.17,-16.223,162.428],[-168.53,-16.234,163.298],[-169.4,-16.26,163.658],[-171.008,-16.305,163.658],[-172.616,-16.325,163.658],[-174.224,-16.344,163.658],[-175.832,-16.363,163.658],[-177.441,-16.383,163.658],[-179.049,-16.402,163.658],[-180.657,-16.421,163.658],[-182.265,-16.441,163.658],[-183.873,-16.46,163.658],[-185.481,-16.479,163.658],[-187.089,-16.499,163.658],[-188.697,-16.518,163.658],[-190.305,-16.538,163.658],[-191.914,-16.557,163.658],[-193.522,-16.576,163.658],[-195.13,-16.595,163.658],[-196.738,-16.614,163.658],[-198.346,-16.634,163.658],[-199.954,-16.653,163.658],[-201.562,-16.672,163.658],[-203.17,-16.692,163.658],[-204.778,-16.711,163.658],[-206.386,-16.73,163.658],[-207.995,-16.749,163.658],[-209.603,-16.769,163.658],[-211.211,-16.788,163.658],[-212.819,-16.807,163.658],[-214.427,-16.827,163.658],[-216.035,-16.846,163.658],[-217.643,-16.865,163.658],[-219.251,-16.885,163.658],[-220.859,-16.904,163.658],[-222.468,-16.923,163.658],[-224.076,-16.942,163.658],[-225.684,-16.962,163.658],[-227.292,-16.981,163.658],[-228.9,-17,163.658],[-229.77,-17.011,163.298],[-230.13,-17.015,162.428],[-229.77,-17.011,161.558]]},{id:"plaza2",name:"闳美广场东侧",closed:!0,run:!1,speed:1.43,phases:[.047544,.143357,.391263,.568657,.710651,.889955],points:[[-228.9,-17,190.668],[-227.292,-16.981,190.668],[-225.684,-16.962,190.668],[-224.076,-16.942,190.668],[-222.468,-16.923,190.668],[-220.859,-16.904,190.668],[-219.251,-16.885,190.668],[-217.643,-16.865,190.668],[-216.035,-16.846,190.668],[-214.427,-16.827,190.668],[-212.819,-16.807,190.668],[-211.211,-16.788,190.668],[-209.603,-16.769,190.668],[-207.995,-16.749,190.668],[-206.386,-16.73,190.668],[-204.778,-16.711,190.668],[-203.17,-16.692,190.668],[-201.562,-16.672,190.668],[-199.954,-16.653,190.668],[-198.346,-16.634,190.668],[-196.738,-16.614,190.668],[-195.13,-16.595,190.668],[-193.522,-16.576,190.668],[-191.914,-16.557,190.668],[-190.305,-16.538,190.668],[-188.697,-16.518,190.668],[-187.089,-16.499,190.668],[-185.481,-16.479,190.668],[-183.873,-16.46,190.668],[-182.265,-16.441,190.668],[-180.657,-16.421,190.668],[-179.049,-16.402,190.668],[-177.441,-16.383,190.668],[-175.832,-16.363,190.668],[-174.224,-16.344,190.668],[-172.616,-16.325,190.668],[-171.008,-16.305,190.668],[-169.4,-16.26,190.668],[-168.53,-16.234,191.028],[-168.17,-16.223,191.898],[-168.53,-16.234,192.768],[-169.4,-16.261,193.128],[-171.008,-16.305,193.128],[-172.616,-16.325,193.128],[-174.224,-16.344,193.128],[-175.832,-16.363,193.128],[-177.441,-16.383,193.128],[-179.049,-16.402,193.128],[-180.657,-16.421,193.128],[-182.265,-16.441,193.128],[-183.873,-16.46,193.128],[-185.481,-16.479,193.128],[-187.089,-16.499,193.128],[-188.697,-16.518,193.128],[-190.305,-16.538,193.128],[-191.914,-16.557,193.128],[-193.522,-16.576,193.128],[-195.13,-16.595,193.128],[-196.738,-16.614,193.128],[-198.346,-16.634,193.128],[-199.954,-16.653,193.128],[-201.562,-16.672,193.128],[-203.17,-16.692,193.128],[-204.778,-16.711,193.128],[-206.386,-16.73,193.128],[-207.995,-16.749,193.128],[-209.603,-16.769,193.128],[-211.211,-16.788,193.128],[-212.819,-16.807,193.128],[-214.427,-16.827,193.128],[-216.035,-16.846,193.128],[-217.643,-16.865,193.128],[-219.251,-16.885,193.128],[-220.859,-16.904,193.128],[-222.468,-16.923,193.128],[-224.076,-16.942,193.128],[-225.684,-16.962,193.128],[-227.292,-16.981,193.128],[-228.9,-17,193.128],[-229.77,-17.011,192.768],[-230.13,-17.015,191.898],[-229.77,-17.011,191.028]]},{id:"dorm",name:"公寓花园",closed:!0,run:!1,speed:1.29,phases:[.164849,.184647,.435939,.671565,.846743,.989215],points:[[232.279,-.61,-199.903],[233.873,-.606,-200.131],[235.468,-.596,-200.358],[237.062,-.557,-200.585],[238.657,-.517,-200.812],[240.251,-.485,-201.039],[241.845,-.477,-201.266],[243.44,-.503,-201.493],[245.034,-.554,-201.72],[246.629,-.611,-201.947],[248.223,-.672,-202.175],[249.818,-.734,-202.402],[251.412,-.795,-202.629],[253.007,-.857,-202.856],[254.601,-.917,-203.083],[256.195,-.977,-203.31],[257.79,-1.036,-203.537],[259.384,-1.095,-203.764],[260.979,-1.148,-203.991],[262.573,-1.208,-204.219],[264.168,-1.258,-204.446],[265.762,-1.3,-204.673],[267.357,-1.347,-204.9],[268.951,-1.388,-205.127],[270.545,-1.405,-205.354],[272.14,-1.431,-205.581],[273.734,-1.455,-205.808],[275.329,-1.468,-206.035],[276.923,-1.495,-206.263],[278.518,-1.531,-206.49],[280.112,-1.547,-206.717],[281.707,-1.557,-206.944],[283.301,-1.564,-207.171],[284.895,-1.561,-207.398],[286.49,-1.578,-207.625],[288.084,-1.596,-207.852],[289.679,-1.536,-208.079],[290.316,-1.483,-207.916],[290.651,-1.397,-207.349],[290.488,-1.298,-206.712],[289.921,-1.27,-206.377],[288.327,-1.332,-206.149],[286.732,-1.296,-205.922],[285.138,-1.265,-205.695],[283.543,-1.285,-205.468],[281.949,-1.314,-205.241],[280.355,-1.312,-205.014],[278.76,-1.318,-204.787],[277.166,-1.324,-204.56],[275.571,-1.33,-204.333],[273.977,-1.32,-204.105],[272.382,-1.298,-203.878],[270.788,-1.279,-203.651],[269.193,-1.26,-203.424],[267.599,-1.212,-203.197],[266.005,-1.16,-202.97],[264.41,-1.125,-202.743],[262.816,-1.1,-202.516],[261.221,-1.047,-202.289],[259.627,-.998,-202.061],[258.032,-.955,-201.834],[256.438,-.898,-201.607],[254.843,-.836,-201.38],[253.249,-.774,-201.153],[251.655,-.717,-200.926],[250.06,-.66,-200.699],[248.466,-.604,-200.472],[246.871,-.55,-200.245],[245.277,-.498,-200.017],[243.682,-.45,-199.79],[242.088,-.428,-199.563],[240.493,-.447,-199.336],[238.899,-.499,-199.109],[237.305,-.544,-198.882],[235.71,-.588,-198.655],[234.116,-.606,-198.428],[232.521,-.61,-198.201],[231.884,-.61,-198.364],[231.549,-.61,-198.931],[231.712,-.61,-199.568]]},{id:"dorm2",name:"公寓前庭",closed:!0,run:!1,speed:1.32,phases:[.086284,.292056,.475111,.695888,.914992],points:[[254.743,2.07,-274.814],[256.377,2.133,-274.944],[258.01,2.196,-275.075],[259.643,2.259,-275.206],[261.277,2.323,-275.336],[262.91,2.386,-275.467],[264.543,2.451,-275.598],[266.177,2.515,-275.728],[267.81,2.579,-275.859],[269.443,2.643,-275.99],[271.077,2.709,-276.12],[272.71,2.773,-276.251],[274.343,2.838,-276.382],[275.977,2.903,-276.512],[277.61,2.967,-276.643],[279.243,3.031,-276.774],[280.877,3.094,-276.904],[282.51,3.156,-277.035],[284.143,3.215,-277.166],[285.777,3.273,-277.296],[287.41,3.328,-277.427],[289.043,3.379,-277.558],[290.677,3.427,-277.688],[292.31,3.47,-277.819],[293.943,3.51,-277.95],[294.46,3.526,-277.782],[294.708,3.545,-277.299],[294.54,3.556,-276.782],[294.057,3.548,-276.534],[292.423,3.506,-276.404],[290.79,3.458,-276.273],[289.157,3.408,-276.142],[287.523,3.354,-276.012],[285.89,3.297,-275.881],[284.257,3.238,-275.75],[282.623,3.177,-275.62],[280.99,3.114,-275.489],[279.357,3.051,-275.358],[277.723,2.986,-275.228],[276.09,2.921,-275.097],[274.457,2.855,-274.966],[272.823,2.789,-274.836],[271.19,2.723,-274.705],[269.557,2.656,-274.574],[267.923,2.59,-274.444],[266.29,2.524,-274.313],[264.657,2.458,-274.182],[263.023,2.392,-274.052],[261.39,2.327,-273.921],[259.757,2.263,-273.79],[258.123,2.199,-273.66],[256.49,2.136,-273.529],[254.857,2.073,-273.398],[254.34,2.053,-273.566],[254.092,2.042,-274.049],[254.26,2.05,-274.566]]},{id:"art",name:"教学区",closed:!0,run:!1,speed:1.22,phases:[.18793,.369922,.536772,.737505,.964116],points:[[-181.943,-10.154,-53.332],[-180.327,-10.278,-53.219],[-178.712,-10.361,-53.105],[-177.096,-10.364,-52.992],[-175.481,-10.352,-52.878],[-173.866,-10.334,-52.765],[-172.25,-10.314,-52.651],[-170.635,-10.292,-52.538],[-169.019,-10.267,-52.424],[-167.404,-10.236,-52.311],[-165.789,-10.2,-52.198],[-164.173,-10.157,-52.084],[-162.558,-10.099,-51.971],[-160.943,-10.045,-51.857],[-159.327,-9.971,-51.744],[-157.712,-9.893,-51.63],[-156.096,-9.837,-51.517],[-154.481,-9.756,-51.404],[-152.866,-9.668,-51.29],[-151.25,-9.586,-51.177],[-149.635,-9.51,-51.063],[-148.019,-9.428,-50.95],[-146.404,-9.348,-50.836],[-144.789,-9.269,-50.723],[-143.173,-9.191,-50.61],[-141.558,-9.117,-50.496],[-139.943,-9.048,-50.383],[-138.327,-9.005,-50.269],[-136.712,-8.964,-50.156],[-135.096,-8.928,-50.042],[-133.481,-8.895,-49.929],[-131.866,-8.865,-49.815],[-130.25,-8.842,-49.702],[-128.635,-8.821,-49.589],[-127.019,-8.809,-49.475],[-125.404,-8.8,-49.362],[-123.789,-8.797,-49.248],[-122.173,-8.801,-49.135],[-120.558,-8.805,-49.021],[-118.943,-8.821,-48.908],[-118.381,-8.815,-48.628],[-118.182,-8.786,-48.033],[-118.462,-8.758,-47.471],[-119.057,-8.75,-47.272],[-120.673,-8.721,-47.385],[-122.288,-8.703,-47.499],[-123.904,-8.692,-47.612],[-125.519,-8.695,-47.726],[-127.134,-8.706,-47.839],[-128.75,-8.719,-47.953],[-130.365,-8.742,-48.066],[-131.981,-8.767,-48.18],[-133.596,-8.799,-48.293],[-135.211,-8.833,-48.406],[-136.827,-8.871,-48.52],[-138.442,-8.911,-48.633],[-140.057,-8.954,-48.747],[-141.673,-9.001,-48.86],[-143.288,-9.051,-48.974],[-144.904,-9.103,-49.087],[-146.519,-9.159,-49.2],[-148.134,-9.217,-49.314],[-149.75,-9.278,-49.427],[-151.365,-9.341,-49.541],[-152.981,-9.406,-49.654],[-154.596,-9.489,-49.768],[-156.211,-9.554,-49.881],[-157.827,-9.608,-49.994],[-159.442,-9.677,-50.108],[-161.057,-9.741,-50.221],[-162.673,-9.802,-50.335],[-164.288,-9.858,-50.448],[-165.904,-9.914,-50.562],[-167.519,-9.961,-50.675],[-169.134,-9.995,-50.789],[-170.75,-10.025,-50.902],[-172.365,-10.048,-51.015],[-173.981,-10.069,-51.129],[-175.596,-10.087,-51.242],[-177.211,-10.105,-51.356],[-178.827,-10.113,-51.469],[-180.442,-10.096,-51.583],[-182.057,-10.015,-51.696],[-182.619,-10.023,-51.976],[-182.818,-10.049,-52.571],[-182.538,-10.078,-53.133]]},{id:"water",name:"水岸步道",closed:!0,run:!1,speed:1.41,phases:[.06207,.083643,.387015,.630271,.769816],points:[[-160.988,-13.37,43.044],[-159.376,-13.264,43.068],[-157.764,-13.174,43.092],[-156.152,-13.083,43.115],[-154.54,-13.006,43.139],[-152.928,-12.935,43.163],[-151.316,-12.868,43.187],[-149.704,-12.815,43.21],[-148.091,-12.759,43.234],[-146.479,-12.715,43.258],[-144.867,-12.667,43.282],[-143.255,-12.622,43.305],[-141.643,-12.579,43.329],[-140.031,-12.542,43.353],[-138.419,-12.501,43.377],[-136.807,-12.464,43.4],[-135.194,-12.426,43.424],[-133.582,-12.389,43.448],[-131.97,-12.355,43.472],[-130.358,-12.317,43.495],[-128.746,-12.286,43.519],[-127.134,-12.249,43.543],[-125.522,-12.221,43.567],[-123.91,-12.186,43.591],[-122.297,-12.161,43.614],[-120.685,-12.131,43.638],[-119.073,-12.11,43.662],[-117.461,-12.086,43.686],[-115.849,-12.073,43.709],[-114.237,-12.062,43.733],[-112.625,-12.059,43.757],[-111.013,-12.064,43.781],[-109.4,-12.076,43.804],[-107.788,-12.098,43.828],[-107.233,-12.034,44.068],[-107.01,-11.856,44.63],[-107.25,-11.67,45.185],[-107.812,-11.585,45.408],[-109.424,-11.556,45.384],[-111.036,-11.542,45.36],[-112.648,-11.534,45.337],[-114.26,-11.537,45.313],[-115.872,-11.549,45.289],[-117.484,-11.564,45.265],[-119.096,-11.59,45.242],[-120.709,-11.617,45.218],[-122.321,-11.65,45.194],[-123.933,-11.685,45.17],[-125.545,-11.721,45.147],[-127.157,-11.76,45.123],[-128.769,-11.8,45.099],[-130.381,-11.841,45.075],[-131.993,-11.883,45.052],[-133.606,-11.924,45.028],[-135.218,-11.968,45.004],[-136.83,-12.011,44.98],[-138.442,-12.055,44.957],[-140.054,-12.1,44.933],[-141.666,-12.146,44.909],[-143.278,-12.194,44.885],[-144.89,-12.242,44.861],[-146.503,-12.294,44.838],[-148.115,-12.348,44.814],[-149.727,-12.41,44.79],[-151.339,-12.473,44.766],[-152.951,-12.547,44.743],[-154.563,-12.626,44.719],[-156.175,-12.714,44.695],[-157.787,-12.809,44.671],[-159.4,-12.911,44.648],[-161.012,-13.02,44.624],[-161.567,-13.111,44.384],[-161.79,-13.249,43.822],[-161.55,-13.356,43.267]]},{id:"lake",name:"湖畔小路",closed:!0,run:!1,speed:1.27,phases:[.186755,.410782,.718576,.852979],points:[[151.2,-6.692,-45.24],[152.794,-6.656,-45.24],[154.389,-6.619,-45.24],[155.983,-6.579,-45.24],[157.578,-6.536,-45.24],[159.172,-6.49,-45.24],[160.767,-6.44,-45.24],[162.361,-6.387,-45.24],[163.956,-6.329,-45.24],[165.55,-6.269,-45.24],[167.144,-6.205,-45.24],[168.739,-6.141,-45.24],[170.333,-6.073,-45.24],[171.928,-6.003,-45.24],[173.522,-5.933,-45.24],[175.117,-5.859,-45.24],[176.711,-5.786,-45.24],[178.306,-5.712,-45.24],[179.9,-5.641,-45.24],[180.508,-5.613,-44.988],[180.76,-5.598,-44.38],[180.508,-5.605,-43.772],[179.9,-5.63,-43.52],[178.306,-5.703,-43.52],[176.711,-5.779,-43.52],[175.117,-5.854,-43.52],[173.522,-5.93,-43.52],[171.928,-6.002,-43.52],[170.333,-6.075,-43.52],[168.739,-6.144,-43.52],[167.144,-6.21,-43.52],[165.55,-6.275,-43.52],[163.956,-6.335,-43.52],[162.361,-6.395,-43.52],[160.767,-6.448,-43.52],[159.172,-6.5,-43.52],[157.578,-6.546,-43.52],[155.983,-6.591,-43.52],[154.389,-6.632,-43.52],[152.794,-6.674,-43.52],[151.2,-6.71,-43.52],[150.592,-6.757,-43.772],[150.34,-6.756,-44.38],[150.592,-6.719,-44.988]]},{id:"drama",name:"戏剧学院广场",closed:!0,run:!1,speed:1.14,phases:[.091219,.452329,.608388,.863655],points:[[-81.208,-1.212,-188.028],[-79.608,-1.212,-188.04],[-78.008,-1.212,-188.052],[-76.408,-1.212,-188.064],[-74.808,-1.212,-188.076],[-73.208,-1.212,-188.088],[-71.608,-1.212,-188.1],[-70.008,-1.212,-188.112],[-68.408,-1.212,-188.124],[-66.808,-1.212,-188.136],[-65.208,-1.212,-188.148],[-63.608,-1.212,-188.16],[-62.008,-1.212,-188.172],[-60.408,-1.212,-188.184],[-58.808,-1.212,-188.196],[-58.028,-1.212,-187.88],[-57.7,-1.212,-187.104],[-58.016,-1.212,-186.324],[-58.792,-1.212,-185.996],[-60.392,-1.212,-185.984],[-61.992,-1.212,-185.972],[-63.592,-1.212,-185.96],[-65.192,-1.212,-185.948],[-66.792,-1.212,-185.936],[-68.392,-1.212,-185.924],[-69.992,-1.212,-185.912],[-71.592,-1.212,-185.9],[-73.192,-1.212,-185.888],[-74.792,-1.212,-185.876],[-76.392,-1.212,-185.864],[-77.992,-1.212,-185.852],[-79.592,-1.212,-185.84],[-81.192,-1.212,-185.828],[-81.972,-1.206,-186.144],[-82.3,-1.204,-186.92],[-81.984,-1.206,-187.7]]}];var Us=(i,e,t)=>Math.max(e,Math.min(i,t)),tl=(i,e)=>i-Math.floor(i/e)*e,Kc=i=>Math.atan2(Math.sin(i),Math.cos(i)),el=i=>{let e=Math.imul(i+79,2246822507);return e=Math.imul(e^e>>>15,3266489909),((e^e>>>16)>>>0)/4294967296},Yc=class{constructor(e,t){this.id=e.id,this.name=e.name,this.closed=e.closed,this.car=t,this.run=!!e.run,this.speed=e.speed;let n=this.p=e.points.map(([r,a,o],l)=>{let[c,h]=e.edges?.[l]||[0,0];return{x:r,y:a,z:o,l:c/1e3,r:h/1e3}});this.closed&&n.push(n[0]);let s=this.ds=new Float64Array(n.length);for(let r=1;r<n.length;r++){let a=n[r-1],o=n[r],l=Math.hypot(o.x-a.x,o.y-a.y,o.z-a.z);s[r]=s[r-1]+l}this.length=s[s.length-1];for(let r=0;r<n.length-(this.closed?1:0);r++){let a=n[r],o=n[r-1]||(this.closed?n[n.length-2]:null),l=n[r+1],c=r?s[r]-s[r-1]:this.length-s[s.length-2],h=s[r+1]-s[r];for(let u of["x","y","z"]){let f=o?(a[u]-o[u])/c:null,d=l?(l[u]-a[u])/h:null;a["d"+u]=f==null?d:d==null?f:(f+d)*.5}}this.members=[]}sample(e,t={}){let n=this.closed?tl(e,this.length):Us(e,0,this.length),s=this.ds,r=0,a=s.length-1;for(;a-r>1;){let v=a+r>>1;s[v]>n?a=v:r=v}let o=this.p[r],l=this.p[a],c=s[a]-s[r],h=(n-s[r])/c,u=1-h,f=h*h*(3-2*h),d=h*u*u*c,g=-h*h*u*c;t.x=o.x+(l.x-o.x)*f+d*o.dx+g*l.dx,t.y=o.y+(l.y-o.y)*f+d*o.dy+g*l.dy,t.z=o.z+(l.z-o.z)*f+d*o.dz+g*l.dz;let M=6*u*h/c,m=u*(1-3*h),p=h*(3*h-2),x=(l.x-o.x)*M+m*o.dx+p*l.dx,_=(l.z-o.z)*M+m*o.dz+p*l.dz;return t.heading=Math.atan2(x,_),t.slope=((l.y-o.y)*M+m*o.dy+p*l.dy)/Math.max(.1,Math.hypot(x,_)),t.l=o.l*u+l.l*h,t.r=o.r*u+l.r*h,t}},Ht={},Wt={},ju={};function Ku(i){let{lane:e,s:t}=i;if(e.sample(t,i),i.car){e.sample(t-1.34,Ht),e.sample(t+1.34,Wt);let n=Wt.y+(Wt.r+Wt.l)*.5,s=Ht.y+(Ht.r+Ht.l)*.5;i.y=(n+s)*.5+.008,i.heading=Math.atan2(Wt.x-Ht.x,Wt.z-Ht.z),i.pitch=-Math.atan2(n-s,Math.hypot(Wt.x-Ht.x,Wt.z-Ht.z)),i.roll=Math.atan2(Wt.r-Wt.l+Ht.r-Ht.l,3.08),i.twist=(Wt.r-Wt.l-Ht.r+Ht.l)*.25,i.steer=Us(Kc(Wt.heading-Ht.heading),-.56,.56),i.fade=e.closed?1:Us(Math.min(t,e.length-t)/11,0,1),e.sample(t+6,ju);let r=Math.max(Math.abs(i.steer)/2.68,Math.abs(Kc(ju.heading-i.heading))/6),a=e.closed?0:Us((56-Math.abs(i.z-177))/35,0,1);i.limit=Math.min(i.cruise*(1-.35*a),Math.sqrt(2.6/Math.max(.001,r)))}else{e.sample(t+.65,Wt),e.sample(t-.65,Ht);let n=Kc(Wt.heading-Ht.heading);i.heading=Math.atan2(Wt.x-Ht.x,Wt.z-Ht.z),i.roll=-Us(n*i.speed*i.speed*.056,-.14,.14),i.limit=i.cruise*(1-.32*Us(Math.abs(n)-.23,0,1))}}function Yu(){let i=[],e=[];for(let s of[jc,Xu,qu()])for(let r of s){let a=new Yc(r,s===jc);e.push(a);for(let o of r.phases){let l=i.length,c=l*37+1,h=a.car?.975+.025*el(c):.934+.128*el(c),u=a.speed*(.971+.058*el(c+1)),f=h*(a.run?1.54+u*.22:.99+u*.31),d={index:l,lane:a,car:a.car,run:a.run,scale:h,seed:c,cruise:u,stride:f,s:o*a.length,speed:u,phase:el(c+3),fade:1,travel:0,pitch:0,roll:0};d.practice=!!r.practice,d.ball=!!r.dribble&&!a.members.length,Ku(d),d.speed=d.limit,a.members.push(d),i.push(d)}a.members.sort((o,l)=>o.s-l.s);for(let o=0;o<a.members.length;o++)a.members[o].leader=a.members[(o+1)%a.members.length]}let t=0;function n(s,r){if(s>0){t+=s;for(let a of i){let o=a.leader,l=a.car,c=(a===o?a.lane.length:tl(o.s-a.s,a.lane.length))-(l?7.4:1.15),h=Math.min(a.limit,o.speed+c*(l?.44:.75));if(h=Math.min(h,Math.max(0,c/(l?1.06:.55))),l&&r&&Math.abs(r.y-a.y)<3.7){let u=r.x-a.x,f=r.z-a.z,d=Math.cos(a.heading),g=Math.sin(a.heading),M=u*g+f*d;if(M>0&&Math.abs(u*d-f*g)<1.8){let m=Math.max(0,M-4.25);h=Math.min(h,Math.sqrt(m*6),m*1.7)}}a.next=Math.max(0,Math.min(h,a.speed+(l?2.2:1.95)*s)),a.braking=a.next<a.speed-.75*s||a.next<.35}for(let a of i){let o=(a.speed+a.next)*.5*s;a.speed=a.next,a.s=tl(a.s+o,a.lane.length),a.travel+=o,a.phase=tl(a.phase+o/a.stride,1),Ku(a)}}}return{actors:i,lanes:e,advance:n,get elapsed(){return t}}}var Br=56,Yi=Math.PI*2,nl=(i,e,t)=>Math.min(Math.max(e,i),t),an=new Ve,Ju=new Ve,il=new Ve,Jc=new Ve,i5=new qn;function Or(i,e,t,n,s=0,r=0,a=0){return i.makeRotationFromEuler(i5.set(s,r,a,"YXZ")),i.setPosition(e,t,n),i}var Zu=[15986921,4346980,3362920,12898001,15855594,2042422,9124663,14277849,16118762,5733750,14858626,6919341],$u=[2249810,16314588,12342585,5404313,16116180,2704216,12098663,15196875,8164500,10830391,3426631,9652799,15319677,2448504,14537658,15789803,8803914],Qu=[3688539,2699067,3295586,7960426,2831936,4018276,3356732],ed=[14834483,2777733,2460281,15921897,14109506,15904064,2506330],s5=[14327158,15182980,13934715,12288604,15975064],r5=[3155230,2105898,4075560,2170656],a5=[11761466,2503492,8469038,4545881,13998138],o5=[15656920,3818061,16250351,6571321];function td(i,e){for(let t of e){let n=t.seed,s=t.car;t.tall=s&&n%3===1;let r=(t.run?ed:$u)[n%(t.run?ed:$u).length],a=!t.run&&n%5<3,o=r5[n*3%4],l=s?[Zu[n%Zu.length],2572114,1843236,12305348,13685200,2173235,16117710,12329759,2381710,15244866,0,0]:[r,Qu[n%Qu.length],s5[n*3%5],o,a?a5[n*7%5]:t.ball?14184741:null,o5[(n+1)%4],16249832,2368293,t.run?15328201:r,t.run?15767870:5662834,n%4===3?o:null,a||t.ball?3487285:null],c=4*Br*t.index;for(let h=0;h<l.length;h++){let u=l[h],f=c+160+h*4;i[f]=(u>>>16)/255,i[f+1]=(u>>>8&255)/255,i[f+2]=(u&255)/255,i[f+3]=+(u!=null)}}}function kr(i,e,t,n){let s=e+t*12,r=n.elements;for(let a=0;a<3;a++){let o=s+a*4;i[o]=r[a],i[o+1]=r[a+4],i[o+2]=r[a+8],i[o+3]=r[a+12]}}function Ji(i,e,t,n,s,r,a,o=0,l=0,c=0){Or(Ju,s,r,a,o,l,c).premultiply(n),kr(i,e,t,Ju)}function l5(i,e,t){kr(i,e,0,an);let n=t.travel/(.338*t.scale)%Yi;for(let s=0;s<2;s++){let r=s?1:-1;for(let a=0;a<2;a++){let o=a?1:-1,l=s?Math.atan2(2.68*Math.sin(t.steer),2.68*Math.cos(t.steer)-o*.77*Math.sin(t.steer)):0;Ji(i,e,1+s*2+a,an,.77*o,.338+t.twist*o*r,r*1.34,n,l,0)}}}var sl=[{},{}];function c5(i,e,t){let n=t.run,s=nl(t.speed/(t.cruise*.7),0,1),r=t.phase,a=Math.sin((r+.01)*Yi),o=Math.cos(r*Yi),l=a*(n?.012:.025)*s,c=t.stride/t.scale,h=n?.317:.554,f=.925+((n?.864-.072*Math.cos((r-h*.5)*Yi*2):.874-.033*Math.cos((r-.025)*Yi*2))-.925)*s;for(let m=0;m<2;m++){let p=(r+.5*m)%1,x=nl((p-h)/(1-h),0,1),_=Math.sin(Math.PI*x),v=c*(h*.5-p+x*x*(3-2*x))*s,E=(n?.133+.286*(1-x):.043+.063*(1-x))*_,A=(n?.82:.375)*Math.sin(x*Yi)*s,b=0;if(t.lane.id==="cross"){let I=Math.cos(t.heading),w=t.z+I*(v+.045)*t.scale,C=Math.min(Math.abs(w-119.91*1.4),Math.abs(w-133.29*1.4)),N=nl((.51-C)/.21,0,1);b=.118*N*N*(3-2*N)/t.scale}let y=.093+Math.max(b,E*s)+Math.max(0,A*.122,-A*.063)+t.slope*v;sl[m].footZ=v,sl[m].footY=y,sl[m].pitch=A,f=Math.min(f,y+Math.sqrt(Math.max(0,.853**2-v**2)))}let d=(n?.156:.047)*s,g=(n?.141:.089)*o*s;Or(il,l,f,0,d,-g,t.roll*.6-.028*a*s).premultiply(an),kr(i,e,0,il);let M=.1*Math.sin(r*Yi+.31*t.index);if(Ji(i,e,1,il,0,.684,.033,-d*.73,g+M,-.021*a*s),t.ball){let m=r*2-1,p=(1-m*m)*.84;Ji(i,e,13,an,-.36,.126+p,.338+m*.048,p*3.2)}for(let m=0;m<2;m++){let p=m?1:-1,x=2+m*3,_=8+m*2,{footZ:v,footY:E,pitch:A}=sl[m],b=f-E,y=Math.hypot(b,v),I=Math.acos(nl(y/.856,0,.99999)),w=Math.atan2(-v,b),C=w-I,N=w+I,O=p*.089,R=f-.428*Math.cos(C),U=-.428*Math.sin(C),W=-l/.86;Ji(i,e,x,an,O+l,f,0,C,0,W),Ji(i,e,x+1,an,O+l*.5,R,U,N,0,W),Ji(i,e,x+2,an,O,E,v,A-Math.atan(t.slope),p*.044);let z=(m?-1:1)*o*s,H=t.ball&&!m,B=H?.126+.23*o:(n?.67:.423)*z+(n?.36:.115)*s,Y=H?1.364-.382*o:(n?1.25:.3)*s+.09;Or(Jc,p*.195,.449,.005,B,0,.117*p).premultiply(il),kr(i,e,_,Jc),Ji(i,e,_+1,Jc,0,-.29,0,-Y,H?-.275:-p*(n?.22:.097),0)}}function nd(i,e,t=e.fade){let n=4*Br*e.index,s=e.car,r=s?e.pitch:-Math.atan(e.slope),a=s?e.roll:0;Or(an,e.x,e.y,e.z,r,e.heading,a);let o=an.elements,l=n+156;i[l]=o[4],i[l+1]=o[5],i[l+2]=o[6],i[l+3]=-(e.x*o[4]+e.y*o[5]+e.z*o[6]),an.multiplyScalar(e.scale),an.setPosition(e.x,e.y,e.z),o[15]=1,kr(i,n,12,an),s?l5(i,n,e):(Or(an,e.x,e.y,e.z,0,e.heading,0),an.multiplyScalar(e.scale),an.setPosition(e.x,e.y,e.z),o[15]=1,c5(i,n,e));let c=n+208;i[c]=t,i[c+1]=+s,i[c+2]=+!!e.braking,i[c+3]=e.scale}var rl=Math.PI*2;function id(){let i=[],e=[],t=[],n=[];function s(d,g,M,m,p){return e.push(d),t.push(g),i.push(M,m,p),e.length-1}function r(d,g,M){let m=d.length;for(let p=0;p<m;p++){let x=(p+1)%m;n.push(d[p],d[x],g[x],d[p],g[x],g[p])}}function a(d){for(let g=1;g<d.length-1;g++)n.push(d[0],d[g],d[g+1])}function o(d,g,M){let m=null;for(let p of M){let x=p.map(_=>s(d,g,..._));m?r(m,x):a(x),m=x}a(m)}function l(d,g,M,m,p,x,_,v,E=8,A=5){let b=[];for(let y=0;y<A;y++){let I=Math.PI*((y+.16)/(A-.68)-.5);b.push([m+Math.sin(I)*_,x*Math.cos(I),v*Math.cos(I),p,M])}c(d,g,b,E)}function c(d,g,M,m=8){o(d,g,M.map(([p,x,_=x,v=0,E=0])=>Array.from({length:m},(A,b)=>{let y=rl*b/m;return[E+Math.sin(y)*x,p,v+Math.cos(y)*_]})))}function h(d,g,M,m,p,x,_,v,E=0){let A=x*.5,b=v*.5,y=E?[[-A+E,-b],[A-E,-b],[A,-b+E],[A,b-E],[A-E,b],[-A+E,b],[-A,b-E],[-A,-b+E]]:[[-A,-b],[A,-b],[A,b],[-A,b]];o(d,g,[-1,1].map(I=>y.map(([w,C])=>[M+w,m+I*_*.5,p+C])))}function u(d,g,...M){a(M.map(m=>s(d,g,...m)))}function f(){let d=new Hi;return d.setAttribute("position",new xt(i,3)),d.setAttribute("joint",new ys(e,1)),d.setAttribute("tint",new ys(t,1)),d.setIndex(n),d}return{vertex:s,tube:c,rings:o,block:h,oval:l,face:u,finish:f}}function sd(i,e){let t=id(),{tube:n,oval:s,block:r}=t,a=e?9:5,o=e?7:4;if(n(0,1,[[-.07,.148,.107],[.092,.145,.108]],a),n(0,0,e?[[.025,.179,.13],[.065,.174,.129],[.205,.151,.106],[.393,.192,.123],[.47,.207,.11],[.521,.119,.093]]:[[.025,.158,.124],[.448,.202,.128],[.516,.124,.09]],a),e)if(n(0,8,[[.022,.181,.13],[.044,.181,.131]],a),n(0,2,[[.474,.065,.061,.01],[.622,.057,.059,.028]],8),n(0,8,[[.499,.108,.091],[.532,.086,.076]],9),r(0,6,-.076,.397,.108,.057,.026,.012),i){for(let l of[-.131,.131])r(0,9,l,.31,.074,.018,.268,.017);r(0,6,0,.333,-.122,.146,.119,.012);for(let l of[-.027,.025])r(0,1,l,.333,-.131,.014,.07,.007)}else{for(let l of[-1,1])r(0,4,.119*l,.414,.092,.035,.171,.033),r(0,4,.119*l,.495,-.003,.036,.032,.21);r(0,4,0,.285,-.15,.296,.374,.142,.037),r(0,11,0,.361,-.221,.268,.15,.022,.009),r(0,4,0,.185,-.222,.231,.105,.05,.016),r(0,11,0,.213,-.249,.197,.012,.009),r(0,11,0,.345,-.235,.038,.05,.01)}else i||r(0,4,0,.294,-.141,.264,.366,.153);if(e){n(1,2,[[-.132,.06,.058,.038],[-.093,.091,.101,.027],[-.021,.107,.112,.018],[.07,.113,.118,.009],[.115,.078,.093]],10),n(1,3,[[.028,.121,.134,-.008],[.089,.119,.131,-.01],[.137,.09,.103,-.014],[.153,.036,.054,-.01]],10),s(1,3,0,.007,-.065,.111,.108,.079,10,5),s(1,10,0,-.076,-.135,.061,.142,.056,7,5),s(1,10,0,.039,-.15,.057,.058,.052,7,5);for(let l of[-1,1])s(1,2,.106*l,-.027,.012,.018,.03,.019,6,4),r(1,7,.042*l,-.014,.124,.013,.014,.009),r(1,3,l*.098,.017,.04,.026,.072,.071);s(1,2,0,-.039,.127,.015,.021,.019,5,4)}else s(1,2,0,-.012,.025,.124,.14,.13,6,4),s(1,3,0,.069,-.018,.132,.1,.134,6,3);for(let l=0;l<2;l++){let c=2+3*l,h=8+2*l;n(c,1,[[.035,.086,.092],[-.238,.074,.075],[-.314,.069,.072]],o),n(c,i?2:1,[[-.29,.065,.068],[-.45,.054,.057]],o),n(c+1,i?2:1,[[.038,.055,.06],[-.149,.061,.066,-.012],[-.405,.041,.047]],o),e?(n(c+1,i?6:1,[[-.281,.049,.059],[-.417,.045,.048]],7),n(c+1,i?9:8,[[-.298,.05,.06],[-.319,.05,.059]],7),r(c+2,6,0,-.075,.048,.122,.035,.27,.029),n(c+2,5,[[-.061,.067,.141,.048],[-.024,.062,.133,.045],[.024,.056,.084,.003]],9),r(c+2,9,0,-.005,.092,.079,.015,.046)):r(c+2,5,0,-.043,.052,.136,.1,.273),n(h,0,[[.046,.063,.069],[-.014,.08,.078],[-.196,.067,.069]],o),n(h,i?2:0,[[-.175,.061,.063],[-.313,.047,.052]],o),n(h+1,i?2:0,[[.023,.052,.055],[-.236,.034,.037]],o),e?(n(h+1,i?2:8,[[-.205,.039,.042],[-.238,.037,.038]],o),s(h+1,2,0,-.276,.012,.041,.066,.048,7,4)):r(h+1,2,0,-.269,0,.083,.103,.087)}if(i&&(s(13,4,0,0,0,.123,.123,.123,e?12:6,e?9:5),e))for(let l=0;l<24;l++)for(let c=0;c<3;c++){let h=(u,f)=>{let d=rl*u/24,g=[Math.sin(d)*.125,Math.cos(d)*.125,f];return[g[c],g[(c+1)%3],g[(c+2)%3]]};t.face(13,11,h(l,-.004),h(l,.004),h(l+1,.004),h(l+1,-.004))}return t.finish()}function rd(i,e){let t=id(),{block:n,rings:s,face:r}=t;function a(h,u,f,d,g){return[[-u+g,h,f],[u-g,h,f],[u,h,f+g],[u,h,d-.39],[u-.046,h,d-.115],[u-.208,h,d],[-u+.208,h,d],[-u+.046,h,d-.115],[-u,h,d-.39],[-u,h,f+g]]}s(0,5,[a(.195,.844,-2.098,2.12,.17),a(.344,.887,-2.151,2.21,.198)]),s(0,0,[a(.319,.887,-2.151,2.21,.193),a(.674,.908,-2.18,2.223,.193),a(.813,.888,-2.111,2.11,.19),a(.885,.84,-1.993,1.258,.166)]);let o=i?1.597:1.387,l=i?-1.704:-1.262,c=a(o,.689,l,.568,.167);s(0,1,[a(.871,.831,i?-1.943:-1.83,1.321,.155),c]),s(0,0,[c,a(o+.057,.631,l+.099,.505,.152)]);for(let h of[-1,1]){if(n(0,5,h*.81,1.008,.877,.157,.038,.075),n(0,0,h*.927,1.021,.875,.202,.109,.155,.037),n(0,6,h*.525,.655,2.211,.33,.105,.049,.019),n(0,7,h*.534,.664,-2.174,.38,.137,.062,.022),e){n(0,1,h*.922,1.023,.799,.163,.073,.009);for(let[u,f,d,g]of[[-.328,-.28,.103,5],[-1.716,l+.082,.173,0],[1.03,.304,.091,0]])r(0,g,[.844*h,.866,u-d/2],[.844*h,.866,u+d/2],[.698*h,o+.01,f+d/2],[.698*h,o+.01,f-d/2]);n(0,3,h*.838,.88,-.23,.021,.026,2.98),n(0,5,h*.909,.519,-.322,.009,.423,.011);for(let u of[-1.189,-.105])n(0,3,h*.91,.724,u,.024,.039,.18);n(0,5,h*.9,.32,0,.034,.052,1.902),n(0,3,h*.604,.398,2.18,.2,.035,.044),n(0,7,h*.638,.346,-2.16,.128,.025,.028),n(0,9,h*.66,.656,2.243,.06,.094,.011),i&&n(0,3,h*.51,o+.073,-.551,.047,.037,1.69)}for(let u=0;u<2;u++){let d=function(g,M,m,p,x){s(f,g,[m,p].map(_=>Array.from({length:x},(v,E)=>{let A=rl*E/x;return[_*h,Math.sin(A)*M,Math.cos(A)*M]})))},f=1+2*u+(h>0?1:0);if(d(2,.338,-.109,.158,e?18:8),d(4,.212,.158,.173,e?14:6),e){d(5,.172,.173,.177,14),d(3,.073,.177,.184,10);for(let g=0;g<6;g++){let M=g*rl/6,m=(p,x)=>[h*.18,Math.sin(M+p)*x,Math.cos(M+p)*x];r(f,4,m(-.14,.057),m(.25,.057),m(.14,.19),m(-.1,.19))}}}}if(n(0,5,0,.427,2.211,.892,.183,.032),n(0,8,0,.47,-2.181,.475,.143,.032),n(0,8,0,.452,2.235,.43,.134,.026),e){n(0,3,0,.632,2.232,.665,.032,.014),n(0,3,0,.572,-2.187,.676,.02,.019);for(let h=-2;h<=2;h++)for(let u of[-1,1])n(0,6,h*.07,.46,u<0?-2.2:2.25,.038,.036,.005)}return t.finish()}function ad(i,e,t,n){let s=Yu(),r=s.actors.length,a=new Float32Array(4*Br*r);td(a,s.actors);let o=new Xn(a,Br,r,rn,un);o.needsUpdate=!0;let l=new Le(1,1),c={...i,tStill:{value:e},tZ:{value:t},tActors:{value:o},uScreen:{value:l}},h=new ln,u=new ln,f=new ln,d=(H,B,Y={})=>new Ot({uniforms:c,vertexShader:H,fragmentShader:B,side:nn,...Y}),g=new yt(new jn(2,2),d(Ur,ku,{depthFunc:ps}));g.frustumCulled=!1,h.add(g);let M=d(qc,Hu),m=d(qc,zu,{defines:{CAST:1},depthTest:!1,depthWrite:!1}),p=d(Gu,Vu,{transparent:!0,forceSinglePass:!0,depthTest:!1,depthWrite:!1}),x=new Hi;x.setAttribute("position",g.geometry.getAttribute("position")),x.setIndex(g.geometry.index);function _(H,B,Y){let Q=new yt(H,B);return Q.frustumCulled=!1,Q.matrixAutoUpdate=!1,Y.add(Q),Q}function v(H,B,Y,Q=!1){let le=new Vi(new Float32Array(r),1).setUsage(Cs);H.setAttribute("actorIndex",le),H.instanceCount=0;let we=_(H,B,Y),Z=Q?_(H,m,u):null;return{g:H,add(D){le.array[H.instanceCount++]=D.index},finish(D){we.visible=H.instanceCount>0,Z&&(Z.visible=we.visible&&D),we.visible&&(le.clearUpdateRanges(),le.addUpdateRange(0,H.instanceCount),le.needsUpdate=!0)}}}let E=v(x,p,u),A=[];for(let H of[sd,rd])for(let B of[!1,!0])for(let Y of[!1,!0])A.push(v(H(B,Y),M,f,!0));let b=new Ve,y=new Fn,I=new Nn,w=!0,C=0,N=0,O=0,R=0,U=0;function W(H,B,Y,Q,le){if(l.set(1/n.x,1/n.y),H.setRenderTarget(null),H.clear(),H.render(h,Y),Q||N++,O=R=0,C++,!w)return;b.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),y.setFromProjectionMatrix(b);let we=B.isOrthographicCamera,Z=B.projectionMatrix.elements[5]*n.y*.5;for(let G of A)G.g.instanceCount=0;E.g.instanceCount=0;let D=c.uShadowsOn.value>.5;for(let G of s.actors){if(I.center.set(G.x,G.y+.81,G.z),I.radius=G.car?c.uMoment.value>.2?9:4.4:3.5,!y.intersectsSphere(I))continue;let se=G.fade,q=I.center.distanceTo(B.position);if(le&&q<4.6){let Se=G.x-B.position.x,Ae=G.z-B.position.z,Pe=Math.sin(G.heading),Qe=Math.cos(G.heading),Je=G.car?Math.hypot(Math.max(0,Math.abs(Pe*Se+Qe*Ae)-2.19),Math.max(0,Math.abs(Qe*Se-Pe*Ae)-.905)):Math.hypot(Se,Ae)-.17;se*=Bn.clamp((Je-.16)/.59,0,1)}if(se<.001)continue;let re=(we?Z:Z/Math.max(.01,q))>(G.car?9:16);re&&R++,nd(a,G,se);let ue=(G.car?4:0)+((G.car?G.tall:G.run)?2:0)+(re?1:0);A[ue].add(G),E.add(G),O++}if(O){for(let G of A)G.finish(D);E.finish(!1),o.needsUpdate=!0,H.render(u,B),H.render(f,B),U++}}function z(){return{enabled:w,elapsed:s.elapsed,actors:r,cars:s.actors.filter(H=>H.car).length,runners:s.actors.filter(H=>H.run&&!H.practice).length,practicing:s.actors.filter(H=>H.practice).length,resting:s.actors.filter(H=>!H.car&&(!H.lane||!(H.speed>0))).length,pedestrians:s.actors.filter(H=>!H.car&&!H.run).length,visible:O,near:R,frames:C,stillFrames:N,shows:U,distances:s.actors.filter(H=>!H.car).map(H=>H.travel),samples:s.lanes.map(({members:[H],id:B})=>({id:B,x:H.x,y:H.y,z:H.z,s:H.s,phase:H.phase,speed:H.speed,heading:H.heading}))}}return{draw:W,diagnostic:z,advance:s.advance,toggle(H){w=H},get visible(){return w},get count(){return O},get near(){return R}}}var al=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(i),r,a=WebAssembly.instantiate(s,{}).then(function(p){r=p.instance,r.exports.__wasm_call_ctors()});function o(p){for(var x=new Uint8Array(p.length),_=0;_<p.length;++_){var v=p.charCodeAt(_);x[_]=v>96?v-97:v>64?v-39:v+4}for(var E=0,_=0;_<p.length;++_)x[E++]=x[_]<60?n[x[_]]:(x[_]-60)*64+x[++_];return x.buffer.slice(0,E)}function l(p,x,_,v,E,A,b){var y=p.exports.sbrk,I=v+3&-4,w=y(I*E),C=y(A.length),N=new Uint8Array(p.exports.memory.buffer);N.set(A,C);var O=x(w,v,E,C,A.length);if(O==0&&b&&b(w,I,E),_.set(N.subarray(w,w+v*E)),y(w-y(0)),O!=0)throw new Error("Malformed buffer data: "+O)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],f=0;function d(p){var x={object:new Worker(p),pending:0,requests:{}};return x.object.onmessage=function(_){var v=_.data;x.pending-=v.count,x.requests[v.id][v.action](v.value),delete x.requests[v.id]},x}function g(p){for(var x="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+m.name+";"+l.toString()+m.toString(),_=new Blob([x],{type:"text/javascript"}),v=URL.createObjectURL(_),E=u.length;E<p;++E)u[E]=d(v);for(var E=p;E<u.length;++E)u[E].object.postMessage({});u.length=p,URL.revokeObjectURL(v)}function M(p,x,_,v,E){for(var A=u[0],b=1;b<u.length;++b)u[b].pending<A.pending&&(A=u[b]);return new Promise(function(y,I){var w=new Uint8Array(_),C=++f;A.pending+=p,A.requests[C]={resolve:y,reject:I},A.object.postMessage({id:C,count:p,size:x,source:w,mode:v,filter:E},[w.buffer])})}function m(p){var x=p.data;self.ready.then(function(_){if(!x.id)return self.close();try{var v=new Uint8Array(x.count*x.size);l(_,_.exports[x.mode],v,x.count,x.size,x.source,_.exports[x.filter]),self.postMessage({id:x.id,count:x.count,action:"resolve",value:v},[v.buffer])}catch(E){self.postMessage({id:x.id,count:x.count,action:"reject",value:E})}})}return{ready:a,supported:!0,useWorkers:function(p){g(p)},decodeVertexBuffer:function(p,x,_,v,E){l(r,r.exports.meshopt_decodeVertexBuffer,p,x,_,v,r.exports[c[E]])},decodeIndexBuffer:function(p,x,_,v){l(r,r.exports.meshopt_decodeIndexBuffer,p,x,_,v)},decodeIndexSequence:function(p,x,_,v){l(r,r.exports.meshopt_decodeIndexSequence,p,x,_,v)},decodeGltfBuffer:function(p,x,_,v,E,A){l(r,r.exports[h[E]],p,x,_,v,r.exports[c[A]])},decodeGltfBufferAsync:function(p,x,_,v,E){return u.length>0?M(p,x,_,h[v],c[E]):a.then(function(){var A=new Uint8Array(p*x);return l(r,r.exports[h[v]],A,p,x,_,r.exports[c[E]]),A})}}})();var Zc=document.getElementById("streams"),od=!!Zc,zr=new Map;function ld(i){if(zr.has(i)){let s=zr.get(i);return zr.delete(i),s}let e=document.getElementById(i),t=e.textContent.trim(),n=typeof Uint8Array.fromBase64=="function"?Uint8Array.fromBase64(t):Uint8Array.from(atob(t),s=>s.charCodeAt(0));return e.remove(),n}async function cd(i){if(!Zc)return;let e=JSON.parse(Zc.textContent),t=new Map,n=new AbortController,s=Object.values(e).reduce((o,l)=>o+l.packed,0),r=(o,l)=>{t.set(o,l),i([...t.values()].reduce((c,h)=>c+h,0),s)};async function a(o,{url:l,packed:c,size:h,compressed:u}){let f;for(let d=0;d<2;d++){let g,M=new AbortController,m=()=>M.abort(),p=()=>{clearTimeout(g),g=setTimeout(m,24e3)};if(n.signal.aborted)throw Error("cancelled");n.signal.addEventListener("abort",m,{once:!0});try{p();let x=await fetch(l,{signal:M.signal,cache:d?"reload":"default",credentials:"same-origin"});if(!x.ok)throw Error("HTTP "+x.status);let _;if(x.body?.getReader){let E=x.body.getReader(),A=0;for(_=new Uint8Array(c);;){let{done:b,value:y}=await E.read();if(b)break;if(p(),A+y.length>c)throw Error("Unexpected campus data");_.set(y,A),A+=y.length,r(o,A)}if(A!==c)throw Error("Incomplete campus data")}else _=new Uint8Array(await x.arrayBuffer());if(_.length!==c)throw Error("Unexpected campus data length");let v=u?Fs(_):_;if(v.length!==h)throw Error("Incomplete campus geometry");r(o,c),zr.set(o,v);return}catch(x){f=x,m()}finally{clearTimeout(g),n.signal.removeEventListener("abort",m)}}throw f}try{await Promise.all(Object.entries(e).map(([o,l])=>a(o,l)))}catch(o){n.abort(),zr.clear();let l=new Error("校园模型下载未完成",{cause:o});throw l.campusNetwork=!0,l}}var ll=ld;function Gr(i,e,t,n=!1){let[s,r,a,o]=e,l=new Uint8Array(a*o),c=i.subarray(s,s+r);return n?al.decodeIndexBuffer(l,a,o,c):al.decodeVertexBuffer(l,a,o,c),new t(l.buffer)}var hd=()=>new Promise(i=>requestAnimationFrame(i));function h5(i,e,t){return(async()=>{await al.ready;let n=JSON.parse(document.getElementById("layout").textContent),s=ll("geo"),r=n.field,a=Fs(s.subarray(r.offset,r.offset+r.length));if(a.length!==4*r.size*r.size)throw Error("运动场颜色数据不完整");let o=new Xn(a,r.size,r.size,rn);o.generateMipmaps=!0,o.minFilter=Un,o.magFilter=At,o.anisotropy=8,o.needsUpdate=!0,e.uField={value:o},e.uFieldExtent={value:new k(r.left,r.top,r.metres)};let l=new Ot({uniforms:e,vertexShader:Du,fragmentShader:Nu,side:nn}),c=[],h=[],u=[],f=0,d=0,g=performance.now(),M=new Ve,m=new Qt,p=new k,x=new k;for(let _ of n.batches){if(_.id==="11-03"){f+=_.pos[2],d+=_.index[2]/3;continue}let v=new Vt,E=Gr(s,_.pos,Int32Array),A=new Float32Array(E.buffer);for(let w=0;w<E.length;w++)A[w]=E[w]/2048;v.setAttribute("position",new Mt(A,3)),v.setAttribute("paint",new Mt(Gr(s,_.c,Uint8Array),4)),v.setAttribute("surface",new Mt(Gr(s,_.n,Uint8Array),4));let{index:b,lower:y}=Cu(_,A,Gr(s,_.index,Uint32Array,!0));v.setIndex(new Mt(A.length/3<65535?new Uint16Array(b):b,1)),v.computeBoundingBox(),v.computeBoundingSphere();let I;if(_.instances){let w=Gr(s,_.instances,Int32Array);I=new wi(v,l,w.length/8);for(let C=0;C<w.length;C+=8)p.set(w[C]/512,w[C+1]/512,w[C+2]/512),x.set(w[C+3]/32768,w[C+4]/32768,w[C+5]/32768),m.set(0,w[C+6]/32768,0,w[C+7]/32768).normalize(),I.setMatrixAt(C/8,M.compose(p,m,x));I.computeBoundingSphere(),h.push(I)}else I=new yt(v,l),c.push(I);I.name=_.id,I.userData={layer:_.group,lower:y,full:b.length},I.matrixAutoUpdate=!1,I.updateMatrix(),i.add(I),u.push(I),f+=A.length/3,d+=_.index[2]/3*(I.isInstancedMesh?I.count:1),performance.now()-g>50&&(t(.19+.58*u.length/n.batches.length),await hd(),g=performance.now())}if(d!==n.stats.sceneTriangles||f!==n.stats.vertices)throw Error("不完整的模型数据");return{batches:u,solids:c,treeMeshes:h,stats:n.stats}})()}function u5(i){let e=ll("terrain"),[t,n]=i.ground;return function(r,a){let o=Math.min(t-1.0001,Math.max(0,(r/1.4+450)/3)),l=Math.min(n-1.0001,Math.max(0,(a/1.4+375)/3)),c=o%1,h=l%1,u=Math.floor(l)*t+Math.floor(o);return((e[u]*(1-c)+e[u+1]*c)*(1-h)+(e[u+t]*(1-c)+e[u+t+1]*c)*h-100)*.5}}function d5(i,e){let s=new Float32Array(2304e3),r=[],a=[],o=(u,f,d,g,M,m)=>{let p=Math.ceil(g*2.8);for(let x=Math.max(0,Math.floor(f+960/2-p));x<Math.min(960,Math.ceil(f+960/2+p));x++){let _=x+.5-480-f;for(let v=Math.max(0,Math.floor(u+1200/2-p));v<Math.min(1200,Math.ceil(u+1200/2+p));v++){let E=v+.5-600-u;s[(x*1200+v)*2+m]+=d*Math.exp(-.5*(E*E/(g*g)+_*_/(M*M)))}}};for(let[u,f,d,g,M,m,p,x]of i.lights){let _=/场高杆|球场灯|顶灯|跑道|广场漫/.test(u)?1:0,v=Math.max(2,d-e(f,g)),E=Math.min(58,v/Math.max(.38,-p)),A=f+E*m,b=g+E*x,y=Math.max(3,v*.69),I=Math.min(.98,.5*M/((v*v+16)*13)),w=y;/跑道补/.test(u)?(y=25,w=33,I=.18):/田径场/.test(u)?(y=21,w=23,I=.27):/球场灯|雨棚顶灯/.test(u)?(y=9,w=13,I=.29):/题名墙/.test(u)?(A=f,b=g,y=4.7,w=11,I=.79):/泛光|台阶/.test(u)?(A=f+m*5,b=g+x*5,y=6,w=7,I=.26):/夜读/.test(u)?(y=6,w=6,I=.13):/广场漫/.test(u)?(y=20,w=24,I=.105):/两馆|旗台|广场投/.test(u)?(y=10,w=6,I=.43):(y=Math.max(3.4,Math.min(7.6,y)),w=y,I=Math.min(.62,I*.93)),o(A,b,I,y,w,_),/双头路灯|园路庭灯|五球华灯|^路灯|湖边园灯|场高杆灯|球场灯|广场园灯/.test(u)&&(r.push(f,d+.72,g),a.push(_,Math.max(.67,Math.min(2.8,Math.sqrt(M/1300))),1))}let l=Uint8Array.from(s,u=>Math.round(255*Math.min(1,Math.sqrt(u*.4)))),c=new Xn(l,1200,960,Yn,sn);c.magFilter=At,c.minFilter=At,c.needsUpdate=!0;let h=new Vt;return h.setAttribute("position",new xt(r,3)),h.setAttribute("tint",new xt(a,3)),{tex:c,g:h}}var ol=new k;function f5(i,e,t,n){let s=new Ms({side:nn,colorWrite:!1,depthWrite:!0}),r=new oi(-700,700,680,-680,1,2600),a=new cn,o=t.hull.map(M=>new k(...M)),l=n==="eco"?2048:Math.min(i.capabilities.maxTextureSize,4096),c=new Gt(l,l,{depthBuffer:!0,stencilBuffer:!1}),h=new En(l,l,hn);h.minFilter=h.magFilter=At,h.compareFunction=Rr,c.depthTexture=h;let u=new Ve,f=new Ve().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),d=new k(-25,2,-52);function g(M){r.position.copy(d).addScaledVector(M,1270),r.lookAt(d),r.updateMatrixWorld(!0),a.makeEmpty();for(let m of o)a.expandByPoint(ol.copy(m).applyMatrix4(r.matrixWorldInverse)),ol.copy(m),ol.y=73,a.expandByPoint(ol.applyMatrix4(r.matrixWorldInverse));r.left=a.min.x-29,r.right=a.max.x+29,r.bottom=a.min.y-36,r.top=a.max.y+41,r.near=Math.max(1,-a.max.z-100),r.far=-a.min.z+110,r.updateProjectionMatrix(),e.overrideMaterial=s,i.setRenderTarget(c),i.clear(),i.render(e,r),i.setRenderTarget(null),e.overrideMaterial=null,u.copy(f).multiply(r.projectionMatrix).multiply(r.matrixWorldInverse)}return{depth:h,matrix:u,update:g,size:l}}function p5(i){let e=document.createElement("canvas");e.width=1536,e.height=1280;let t=e.getContext("2d");t.fillStyle="black",t.fillRect(0,0,1536,1280),t.translate(768,640),t.beginPath();for(let[s,r]of i.rim)t.lineTo(s,r);t.closePath(),t.fillStyle="white",t.shadowColor="white",t.shadowBlur=17,t.fill();let n=new hr(e);return n.colorSpace=kn,n.flipY=!1,n}async function ud(i,e,t,n){let s=new Ho({canvas:i,antialias:!1,alpha:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1,stencil:!1});s.debug.onShaderError=(re,ue,Se,Ae)=>console.error("WebGL",re.getProgramInfoLog(ue),re.getShaderInfoLog(Se),re.getShaderInfoLog(Ae),re.isContextLost()),s.autoClear=!1,s.info.autoReset=!1;let r=s.getContext(),a=r.getExtension("WEBGL_debug_renderer_info"),o=a?String(r.getParameter(a.UNMASKED_RENDERER_WEBGL)):"",l=/SwiftShader|llvmpipe|Microsoft Basic|Adreno|Mali-|Intel\(R\) (UHD|HD)|PowerVR|Apple GPU/i.test(o)||navigator.hardwareConcurrency<=4||matchMedia("(pointer:coarse)").matches,c=l?"eco":"fine";try{await cd(n)}catch(re){throw s.dispose(),re}let h=u5(e);t(.14),await hd();let u=new ln,f=new ln,d=new ln,g=new ln,M=f5(s,u,e,c),m=d5(e,h),p=[[-.81,1.1,.67],[-1,.39,.32],[-.54,.8,-.33]].map(re=>new k(...re).normalize()),x={uMoment:{value:0},uLight:{value:p[0].clone()},uShadow:{value:M.depth},uShadowVP:{value:M.matrix},uTexel:{value:1/M.size},uLamplight:{value:m.tex},uFrag:{value:new Le(1,1)},uCheap:{value:l?1:0},uZoom:{value:1},uOrtho:{value:0},uProjInverse:{value:new Ve},uWorldRot:{value:new ke},uShadowsOn:{value:1},uAO:{value:1},uFootprint:{value:p5(e)}},{batches:_,solids:v,treeMeshes:E,stats:A}=await h5(u,x,t),b=l?Ru(v,E):null,y=new yt(new jn(2,2),new Ot({uniforms:x,vertexShader:Ur,fragmentShader:Pu,depthTest:!1,depthWrite:!1}));y.frustumCulled=!1,y.renderOrder=-2,f.add(y);let I=new yt(new jn(19e3,19e3),new Ot({uniforms:x,vertexShader:Iu,fragmentShader:Lu}));I.rotation.x=-Math.PI/2,I.position.y=-45.15,I.renderOrder=-1,f.add(I);let w=new lr(m.g,new Ot({uniforms:x,vertexShader:Fu,fragmentShader:Uu,blending:_r,transparent:!0,depthWrite:!1}));d.add(w);let C=!0,N=-1,O=0,R=0;t(.82);let U=new Gt(2,2,{depthBuffer:!0,stencilBuffer:!1,samples:l?0:Math.min(r.getParameter(r.MAX_SAMPLES),4)});U.depthTexture=new En(2,2,hn);let W=new yt(y.geometry,new Ot({uniforms:{...x,tColor:{value:U.texture},tDepth:{value:U.depthTexture}},depthTest:!1,depthWrite:!1,vertexShader:Ur,fragmentShader:Ou}));W.frustumCulled=!1,g.add(W);let z=new oi(-1,1,1,-1,0,1),H=new Le,B=new Gt(2,2,{depthBuffer:!1,stencilBuffer:!1}),Y=ad(x,B.texture,U.depthTexture,H),Q=null,le=!1;function we(){Q&&(s.info.reset(),Y.draw(s,Q,z,!0,le))}let Z=Math.min(s.capabilities.maxTextureSize,4096);function D(re,ue,Se){let Ae=Math.min(Se,Z/Math.max(re,ue));O=Math.max(1,Math.round(re*Ae)),R=Math.max(1,Math.round(ue*Ae)),Q=null,s.setSize(O,R,!1),H.set(O,R)}function G(re,ue){for(let Se of v){let Ae=Se.userData,Pe=re&&ue>220&&Ae.lower>0;Se.geometry.setDrawRange(0,Pe?Ae.lower:Ae.full)}}function se(re,ue,Se=!1,Ae=!0,Pe=!1){let Qe=ue<.5?0:ue<1.5?1:2;s.info.reset(),re.updateMatrixWorld(!0),x.uMoment.value=ue,x.uLight.value.copy(p[Qe]),(C||N!==Qe)&&(G(!1,0),M.update(p[Qe]),N=Qe,C=!1);let Je=re.isOrthographicCamera?re.zoom/(re.top-re.bottom):1/(2*re.position.distanceTo(re.userData.at)*Math.tan(re.fov*Math.PI/360)),ht=Se&&b!==null;G(Se&&!ht,1/Je);let tt=Se?Math.min(1,l?.54:.84):1,St=Math.max(1,Math.round(H.x*tt)),dt=Math.max(1,Math.round(H.y*tt));(U.width!==St||U.height!==dt)&&(U.setSize(St,dt),B.setSize(St,dt)),x.uFrag.value.set(1/St,1/dt),x.uCheap.value=Se?1:0,x.uAO.value=Ae&&!Se?1:0,x.uZoom.value=Je*dt,x.uOrtho.value=+!!re.isOrthographicCamera,x.uProjInverse.value.copy(re.projectionMatrixInverse),x.uWorldRot.value.setFromMatrix4(re.matrixWorld),s.setRenderTarget(U),s.clear(),s.render(f,re),s.render(ht?b(re,1/Je):u,re),ue>.03&&w.visible&&s.render(d,re),s.setRenderTarget(B),s.clear(),s.render(g,z),Q=re,le=Pe,Y.draw(s,Q,z,!1,Pe)}let q={vegetation:re=>re.userData.layer==="10",mobility:re=>re.userData.layer==="11",architecture:re=>["03","04","05","06","07"].includes(re.userData.layer),games:re=>re.userData.layer==="08"&&!["08-01","08-03"].includes(re.name),detail:re=>["09-小品","02-街具"].includes(re.name)};function ce(re,ue){if(re==="mobility"&&Y.toggle(ue),re==="shadows"){x.uShadowsOn.value=+ue;return}if(re in q){for(let Se of _)q[re](Se)&&(Se.visible=ue);re==="detail"&&(w.visible=ue),C=!0}}return{renderer:s,model:u,batches:_,solids:v,treeMeshes:E,stats:A,ground:h,draw:se,viewport:D,toggle:ce,lowPower:l,activity:Y,redraw:we,get info(){return{calls:s.info.render.calls,tris:s.info.render.triangles,size:[O,R],mode:c}}}}var cl="rhinejtg+feedback@gmail.com",dd=["日景","夕照","夜景"],ui=i=>document.getElementById(i),m5=i=>Number(i.toFixed(5));function g5({id:i,time:e,walk:t,camera:n}){if(!/^https?:$/.test(location.protocol))return"";let s=new URL(location.pathname,location.origin);return s.searchParams.set("view",i),e&&s.searchParams.set("time",e===2?"night":"sunset"),t&&s.searchParams.set("mode","walk"),document.querySelector('[data-layer="vegetation"][aria-checked="false"]')&&s.searchParams.set("trees","off"),n&&s.searchParams.set("camera",n.map(m5).join(",")),s.href}function fd(i,e){if(!i||i.length>174||!/^[-.,0-9]+$/.test(i))return null;let t=i.split(",");if(t.some(r=>!r))return null;let n=t.map(Number),s=e?[[-592,544],[-496,394],[-1e5,1e5],[-1.31,1.29],[.6,1.29]]:[[-675,640],[-51,120],[-579,483],[-3.15,3.15],[0,1.571],[1.53,3922],[0,1.14],[-.3,.3]];return n.length!==s.length||n.some((r,a)=>!Number.isFinite(r)||r<s[a][0]||r>s[a][1])?null:n}function pd({getState:i,frame:e,icon:t,closePanels:n}){let s=ui("feedback"),r=document.createElement("dialog");r.id="feedbackDialog",r.setAttribute("aria-labelledby","feedbackTitle"),r.innerHTML=`
  <div class="fbHeading">
   <h2 id="feedbackTitle">意见反馈</h2>
   <button id="closeFeedback" type="button" aria-label="关闭意见反馈" autofocus>${t("close",20)}</button>
  </div>
  <p class="fbIntro">发现模型与实景不符，或有游览建议？欢迎来信。</p>
  <div class="fbShot">
    <img id="feedbackFrame" alt="当前校园视角">
    <a id="saveFrame" class="fbDownload" download>${t("capture",16)}保存截图</a>
  </div>
  <div id="feedbackView"></div>
  <div class="fbMail"><span id="feedbackAddress" tabindex="0">${cl}</span>
    <button id="copyAddress" type="button" aria-label="复制反馈邮箱">${t("copy",16)}<span>复制邮箱</span></button>
  </div>
  <a class="fbWrite" id="composeFeedback" href="mailto:${cl}">${t("mail",19)}写邮件</a>
  <p id="feedbackNote" aria-live="polite" role="status"></p>`,document.body.append(r);let a=ui("feedbackFrame"),o=ui("saveFrame"),l=ui("copyAddress"),c=ui("feedbackNote"),h,u="";function f(d){clearTimeout(h),c.textContent=d,h=setTimeout(()=>{c.textContent=u,l.querySelector("span").textContent="复制邮箱"},3200)}return s.onclick=()=>{n();let d=i(),{name:g,walk:M,time:m,still:p}=d,x=g5(d),v=[g,M?"步行":p?"效果图":"沙盘",dd[m]].join(" · "),E="山艺长清校区三维校园反馈 · "+g,A=["我想反馈的问题或建议：","","",v,x?"查看当时的视角："+x:""].join(`\r
`).trimEnd();ui("composeFeedback").href="mailto:"+cl+"?subject="+encodeURIComponent(E)+"&body="+encodeURIComponent(A),ui("feedbackView").textContent=v;let b=e();a.parentElement.hidden=!b,b&&(a.src=b,o.href=b,o.download="山艺长清_"+g+"_"+dd[m]+".jpg"),u=(x?"邮件将附上视角链接。":"邮件将注明所选地点。")+(b?"截图需手动添加。":""),c.textContent=u,l.querySelector("span").textContent="复制邮箱",r.showModal()},l.onclick=async()=>{let d=!1;try{await navigator.clipboard.writeText(cl),d=!0}catch{}if(!d){let g=ui("feedbackAddress"),M=document.createRange(),m=window.getSelection();g.focus(),M.selectNodeContents(g),m.removeAllRanges(),m.addRange(M);try{d=document.execCommand("copy")}catch{}d&&m.removeAllRanges()}r.open&&(d&&(l.querySelector("span").textContent="已复制"),f(d?"邮箱已复制，可粘贴到任意邮箱的收件人栏。":"请长按或选中邮箱地址后复制。"))},o.onclick=()=>f("请在写邮件时手动添加保存的截图。"),ui("closeFeedback").onclick=()=>r.close(),r.addEventListener("click",d=>{if(d.target!==r)return;let g=r.getBoundingClientRect();(d.clientX<g.left||d.clientX>g.right||d.clientY<g.top||d.clientY>g.bottom)&&r.close()}),r.addEventListener("close",()=>{clearTimeout(h),a.removeAttribute("src"),o.removeAttribute("href"),s.focus({preventScroll:!0})}),r}var md='<svg class="lettering" role="img" aria-label="山东艺术学院" viewBox="0 0 1750 313"><path fill="currentColor" fill-rule="evenodd" d="M261 299 264 293 275 281 282 272 298 255 305 245 319 231 323 225 337 209 338 206 345 199 350 188 353 185 354 183 353 179 350 171 329 140 325 132 319 126 314 115 314 111 316 109 320 107 326 106 335 106 337 107 341 108 350 116 356 117 360 116 370 116 372 114 377 113 384 106 387 103 388 101 388 92 390 87 390 82 388 79 347 75 345 75 343 73 342 71 342 69 345 64 349 61 355 59 374 58 376 56 382 55 386 53 390 48 392 44 392 40 390 34 385 23 373 6 372 3 373 2 375 1 379 0 389 0 393 1 397 4 401 4 405 7 411 10 418 18 420 21 421 26 421 38 421 43 422 46 424 47 433 49 439 52 442 56 446 65 446 69 442 74 439 76 431 79 424 86 423 88 422 94 425 95 431 96 475 97 478 99 481 103 481 107 480 111 473 118 468 121 453 133 446 137 433 150 429 157 427 166 423 172 421 177 419 183 419 187 421 190 425 191 432 196 439 200 448 206 455 210 466 218 474 221 482 228 487 230 491 233 498 236 500 239 504 241 509 245 522 253 526 256 528 259 528 263 527 265 523 269 519 271 512 273 505 273 497 270 492 267 489 265 483 262 478 258 471 254 468 251 464 250 462 247 458 246 455 242 452 241 447 237 434 230 431 226 428 226 424 221 421 219 417 219 415 221 414 226 412 231 412 259 410 262 409 276 405 287 402 292 398 296 394 295 389 291 385 285 382 277 381 268 382 252 386 237 387 229 389 221 390 208 392 206 390 198 388 196 386 196 381 199 365 214 359 223 345 238 343 242 331 254 325 262 277 310 274 313 272 313 269 313 265 311 263 310 261 306ZM372 139 374 138 388 135 394 130 396 128 396 127 394 125 392 124 386 124 377 124 372 126 368 130 367 131 366 134 368 138ZM371 163 376 164 381 163 385 160 386 158 386 156 382 152 378 150 371 148 368 149 365 151 364 152 364 157 367 162ZM5 150 15 151 23 155 28 156 32 159 38 165 40 167 42 177 44 179 44 191 43 194 42 196 42 198 43 201 45 204 49 205 62 206 64 204 73 203 77 201 82 199 83 198 84 190 84 178 84 174 82 169 82 158 80 154 78 119 76 114 71 74 69 65 68 56 66 53 66 51 67 47 68 46 74 45 79 46 89 53 106 72 110 77 112 81 118 89 123 97 124 108 124 123 122 127 119 138 117 142 116 151 116 188 119 198 123 201 127 202 135 204 148 204 153 201 156 192 157 181 158 149 159 137 159 137 165 136 169 137 175 141 177 142 179 145 183 149 183 151 184 162 184 202 184 209 183 212 182 215 182 219 183 223 185 230 186 236 185 248 183 253 180 257 173 264 170 266 167 266 164 264 161 260 151 242 145 236 140 234 123 234 115 235 103 239 55 257 44 261 37 262 31 262 23 260 19 258 12 252 7 245 6 238 4 220 2 217 2 198 0 190 0 185 0 164 1 157 2 152ZM908 181 918 169 921 163 941 144 950 133 952 130 952 125 951 122 949 121 946 121 943 122 932 134 928 136 925 135 923 133 921 131 921 127 926 118 929 117 935 111 938 110 943 105 960 89 965 82 967 77 971 54 972 52 975 49 979 48 983 48 988 51 989 52 991 57 992 67 990 72 990 83 988 86 988 89 982 97 981 100 975 106 974 109 972 113 972 130 973 135 974 137 976 137 984 136 991 132 995 132 998 130 1001 129 1002 126 1005 113 1005 86 1005 82 1003 80 998 73 998 67 999 65 1003 65 1009 67 1035 87 1045 91 1051 96 1052 98 1052 105 1051 109 1049 110 1043 109 1037 107 1034 105 1031 102 1029 102 1028 104 1028 107 1029 109 1041 120 1043 123 1044 128 1043 132 1041 134 1038 136 1034 136 1032 138 1031 141 1030 156 1029 161 1022 173 1022 177 1023 179 1037 183 1039 185 1040 186 1040 188 1039 190 1037 192 1034 194 1028 196 1026 198 1026 201 1024 205 1022 229 1021 237 1017 243 1011 248 1008 250 1005 249 1002 247 999 242 999 236 999 231 1000 227 1002 224 1002 214 1004 208 1003 199 1002 196 998 197 978 214 974 216 972 217 970 216 969 216 968 212 968 207 971 199 975 193 985 184 992 175 998 162 1001 159 1003 144 1003 142 1002 139 1000 139 992 140 990 141 988 144 984 145 974 155 971 159 969 163 967 168 966 181 964 184 964 197 962 201 962 209 960 212 960 222 958 226 958 233 956 235 954 244 950 247 944 247 939 246 937 244 935 242 935 239 936 225 938 220 942 206 945 200 946 186 945 179 944 178 942 177 940 177 934 181 919 188 912 191 910 191 907 188 907 185ZM594 176 603 171 606 169 614 166 628 158 633 157 650 149 667 143 670 140 679 135 680 132 679 131 676 130 665 136 661 136 656 139 650 141 645 144 641 144 627 150 624 150 623 148 621 146 620 145 620 142 622 140 628 136 672 113 679 109 682 106 682 102 680 99 679 90 676 85 675 83 670 81 661 80 659 78 657 76 656 75 657 71 662 69 676 67 681 63 685 62 692 63 700 67 706 67 720 63 727 59 733 54 736 48 738 42 740 27 743 19 745 16 752 16 755 17 757 20 758 25 759 26 761 45 762 46 765 47 772 49 775 52 776 58 775 62 772 65 770 65 754 65 748 65 744 68 738 72 736 76 734 81 733 82 728 82 726 83 720 82 714 82 707 82 700 83 694 88 692 90 692 92 694 94 701 99 706 100 712 100 713 101 714 113 716 114 717 119 720 122 721 121 725 114 729 111 732 111 735 112 737 116 740 118 743 119 752 116 758 112 762 110 768 110 770 110 771 112 772 113 772 119 767 133 764 143 764 162 765 169 767 172 773 180 781 187 785 191 791 193 818 201 825 203 827 205 828 208 828 219 827 220 826 222 816 222 807 218 802 217 778 204 774 201 767 195 763 190 759 183 756 178 755 172 752 167 752 162 750 159 750 142 749 137 748 134 747 132 742 133 738 135 736 138 735 141 734 147 734 169 731 178 727 188 726 197 728 203 733 212 739 217 745 219 749 223 753 225 769 242 777 251 778 254 778 257 780 259 780 263 780 271 778 274 778 278 775 280 770 279 759 272 752 269 746 269 735 273 721 276 699 277 683 277 681 276 681 274 681 269 683 267 689 260 701 249 703 247 704 243 703 242 701 242 677 241 676 240 677 233 679 231 684 229 707 225 715 222 718 218 718 215 717 212 714 209 709 206 703 203 697 203 695 204 689 207 684 211 681 212 678 215 675 216 672 219 669 220 666 224 653 231 649 235 646 236 641 236 637 235 634 232 633 228 633 223 635 220 643 211 655 199 660 193 660 191 659 189 656 187 654 184 652 176 653 175 654 172 656 168 662 162 668 159 670 154 667 154 659 157 655 160 637 169 632 171 630 173 620 178 612 183 606 184 593 183 592 181 592 178ZM727 263 734 262 740 260 748 254 750 251 749 247 746 242 741 236 737 233 735 233 731 234 723 240 718 245 716 249 716 254 718 257 722 261ZM1061 93 1063 92 1083 91 1091 88 1094 88 1096 89 1099 92 1099 97 1099 101 1097 104 1093 108 1087 110 1075 110 1069 108 1065 106 1063 104 1060 99 1060 96ZM692 28 695 25 697 22 704 22 708 23 711 26 715 27 729 28 731 29 732 30 732 38 730 41 727 42 724 45 714 46 708 45 701 42 695 35 692 31ZM1305 227 1307 224 1314 221 1343 214 1346 212 1354 212 1358 209 1360 206 1359 198 1355 190 1351 186 1343 184 1338 185 1331 188 1324 188 1322 187 1319 185 1318 182 1319 178 1322 175 1329 172 1340 166 1345 166 1350 163 1355 162 1367 162 1373 163 1375 165 1378 169 1378 180 1379 184 1383 193 1388 201 1392 204 1397 204 1405 207 1411 208 1415 209 1422 215 1424 218 1423 223 1420 226 1415 229 1397 239 1391 244 1389 246 1388 249 1388 260 1387 266 1386 269 1381 274 1377 276 1356 276 1352 275 1349 274 1344 273 1332 269 1326 265 1322 262 1320 259 1320 255 1322 252 1324 250 1329 248 1343 248 1350 251 1359 255 1363 255 1368 251 1370 247 1370 242 1368 239 1357 239 1318 239 1310 239 1307 238 1305 235 1304 232ZM1606 218 1615 211 1623 206 1630 197 1632 194 1631 193 1628 192 1613 189 1609 186 1606 182 1606 181 1606 174 1608 170 1612 167 1615 166 1619 166 1621 167 1627 167 1650 166 1660 164 1671 159 1674 157 1675 154 1675 152 1673 151 1665 150 1647 150 1643 148 1640 144 1641 136 1642 134 1645 131 1653 128 1661 126 1678 126 1684 128 1686 130 1688 135 1691 148 1695 151 1698 154 1700 159 1700 163 1698 168 1687 181 1685 184 1680 192 1678 195 1678 200 1678 204 1680 210 1684 218 1689 224 1693 227 1700 228 1702 229 1704 229 1716 228 1740 216 1743 216 1747 216 1748 217 1748 222 1750 225 1750 243 1748 245 1747 250 1745 251 1743 252 1710 252 1705 250 1680 247 1675 245 1670 242 1662 234 1659 229 1655 224 1648 218 1643 216 1641 217 1634 223 1609 245 1605 247 1603 247 1600 247 1599 245 1599 238 1599 231 1601 227 1603 222ZM1079 131 1084 129 1100 126 1102 124 1109 123 1111 122 1119 123 1123 125 1124 127 1123 131 1118 135 1103 141 1099 144 1098 146 1097 154 1098 160 1101 178 1104 188 1104 220 1102 231 1097 240 1092 245 1087 246 1080 245 1078 243 1074 237 1073 229 1074 217 1075 213 1078 210 1081 205 1082 194 1082 178 1080 176 1080 169 1078 163 1075 151 1074 149 1072 148 1054 143 1050 140 1050 138 1051 137 1055 136ZM1546 228 1546 222 1547 219 1548 215 1549 149 1549 144 1552 139 1552 132 1554 127 1552 101 1552 97 1550 91 1550 80 1548 75 1548 66 1549 61 1553 60 1566 61 1572 59 1579 55 1587 54 1599 54 1602 56 1605 56 1607 57 1611 63 1612 67 1612 70 1611 73 1610 79 1610 103 1612 107 1612 112 1616 118 1618 118 1621 116 1632 106 1640 98 1647 84 1652 79 1654 77 1655 71 1655 46 1655 41 1656 39 1659 37 1663 37 1667 38 1671 42 1677 50 1680 58 1680 67 1679 73 1681 77 1684 78 1690 78 1691 79 1693 79 1723 78 1729 78 1732 79 1733 82 1732 90 1727 98 1715 107 1698 115 1696 115 1693 114 1693 111 1693 107 1692 104 1690 102 1685 100 1673 100 1662 102 1649 107 1641 111 1635 116 1632 122 1625 151 1621 152 1611 152 1607 154 1605 156 1604 161 1603 163 1597 167 1591 168 1581 167 1579 166 1576 160 1573 156 1569 154 1566 156 1566 159 1565 161 1564 166 1563 266 1562 267 1562 270 1560 273 1555 277 1551 279 1547 278 1545 276 1544 270 1544 238 1545 230ZM1575 138 1578 139 1582 140 1585 139 1587 137 1588 129 1586 122 1588 120 1588 112 1590 108 1590 101 1594 89 1594 81 1592 78 1589 74 1585 74 1582 72 1578 74 1575 76 1574 81 1574 88 1572 90 1572 108 1572 111 1570 116 1570 122 1572 130ZM1191 177 1193 174 1195 173 1212 168 1223 164 1229 163 1230 162 1238 162 1241 160 1269 160 1272 158 1284 157 1293 153 1299 142 1300 132 1299 117 1296 104 1291 91 1289 86 1282 77 1283 73 1286 71 1292 70 1297 71 1301 74 1308 81 1312 87 1315 96 1318 114 1320 117 1320 122 1322 124 1322 130 1326 137 1326 140 1328 143 1330 145 1334 146 1339 146 1342 145 1345 143 1346 140 1343 136 1335 128 1333 123 1331 115 1330 107 1330 87 1331 81 1331 79 1333 77 1336 76 1340 76 1341 77 1342 82 1346 87 1346 92 1348 96 1349 99 1353 101 1359 102 1364 101 1366 98 1367 94 1369 91 1371 90 1375 90 1380 92 1389 100 1393 102 1395 101 1401 96 1406 87 1408 86 1417 81 1420 77 1421 73 1421 71 1420 63 1418 61 1418 57 1418 50 1420 49 1425 48 1429 50 1436 58 1439 63 1439 74 1437 92 1434 100 1433 106 1430 111 1430 116 1425 126 1423 132 1424 134 1427 137 1435 140 1438 142 1439 144 1440 146 1440 152 1439 154 1438 156 1434 156 1431 158 1410 158 1406 157 1402 156 1392 156 1388 154 1378 154 1376 152 1363 152 1356 152 1352 154 1344 154 1342 156 1334 156 1330 158 1322 158 1320 160 1315 160 1312 162 1306 162 1303 164 1285 169 1279 172 1247 183 1237 188 1231 189 1223 194 1219 195 1206 201 1199 202 1197 202 1193 199 1192 196 1191 193 1190 191 1190 183ZM1372 135 1372 136 1373 137 1376 138 1384 138 1388 137 1392 136 1394 134 1398 130 1400 127 1401 125 1400 124 1396 120 1393 120 1390 121 1378 127 1373 132ZM1363 52 1372 53 1378 55 1382 56 1384 55 1386 49 1389 45 1392 44 1394 44 1397 45 1401 51 1402 58 1404 61 1403 76 1400 85 1398 87 1389 88 1381 86 1377 84 1364 71 1359 63 1358 60 1359 54 1360 53Z" /></svg>';var Vr={gate:[118.5,-237.7,114.5,-210,.076,"紫薇路西门"],plaza:[138.5,-166,122.6,-135,.11,"闳美广场"],lib:[126.61,-108,126.61,-50,.165,"图书馆西阶"],atrium:[119,-50,134,-53,.245,"莲心天井"],north:[66.5,-51.5,126.6,-49.7,.11,"图书馆北厅"],arts:[140,-131,168,-148,.259,"美术学院"],halls:[126.6,-276,127.7,-348,.1,"剧场与美术馆"],campus:[-69.1,-49.3,-140,-49,.155,"艺美广场"],river:[16,-50,13,-120,.094,"学苑桥"],lake:[-58.2,186.8,-96,202,.065,"湖滨广场"],pond:[-68.6,187.4,-80.3,202.7,.035,"临湖步道"],valley:[-122,226,-139,185,.26,"学生公寓"],sports:[36,239,16,302,.082,"东区田径场"],track:[42,296.45,-6,296.45,.037,"田径场直道"],weststeps:[124.30722,-93.6497,126.61,-49.71,.156,"图书馆西侧弧梯"],northsteps:[84.26327,-42.24313,126.61,-49.71,.154,"图书馆北侧弧梯"],bank:[32.8,-201.1,18,-198.8,.037,"校西路河岸"],footbridge:[28.9,-126.3710539,5.77,-127.1091322,.025,"河上木栈道"],entry1:[-138.331661,144.478474,-132.722872,135.863382,.137,"一号公寓门厅"],entry2:[-138.412303,146.712629,-140.877983,157.945185,.148,"二号公寓门厅"],entry3:[-123.162867,295.584376,-127.800136,285.170168,.158,"三号公寓门厅"],entry4:[-214.486116,250.997626,-212.959865,260.171537,.276,"四号公寓门厅"],entry5:[-197.026509,177.395572,-206.570628,172.448626,.154,"五号公寓门厅"],entry6:[-274.803064,220.297724,-276.515684,210.039705,.196,"六号公寓门厅"],plum:[-31.9,152.68,-31.9,159.56,.18,"梅园门楼"],entry7:[-205.7,298.5,-219,312,.458,"七号公寓南端"],media:[-2.3,46.16,-9.76,45.86,.155,"传媒学院实验楼"],exchange:[-127.7,-48.6,-150,-48.6,.255,"国际艺术交流学院"],dome:[46.24,147.14,22.46,153.47,.094,"气膜体育馆"],stand:[26.5,285.7,26.5,303,.136,"东看台"],covered:[13.61,218.55,58,220,.1,"篮球场雨棚"],dining:[-48.5,69.8,-56.3,65,.205,"学生食堂"],design:[-26.4,37.21,-43,30,.608,"设计学院东端"],northyard:[-78.91,-180.5,-104,-180.5,.11,"西北院落穿廊"]};var Li=Object.keys(Vr),gd=Object.fromEntries(Li.map(i=>[i,Vr[i][5]])),$c=i=>Vr[i]?i:{street:"gate",stroll:"lib",jog:"track",hero:"gate",map:"gate",toplib:"lib",close:"north",sculpture:"north",court:"campus",hills:"river"}[i]||"gate";function bd(i){let e=new DataView(i.buffer,i.byteOffset,24),t=e.getUint32(4,!0),n=e.getUint32(8,!0),s=e.getFloat32(12,!0),r=e.getFloat32(16,!0),a=e.getFloat32(20,!0);if(e.getUint32(0)!==1129404209)throw Error("步行数据格式不符");let o=Fs(i.subarray(24)),l=new Uint16Array(o.buffer,o.byteOffset,o.byteLength/2);if(l.length!==t*n)throw Error("步行数据不完整");for(let d=t;d<l.length;d++)l[d]+=l[d-t];function c(d,g){if(Math.abs(d-223.384)<1.37){let C=Math.abs(g+44.66);if(C>.554&&C<1.32)return null;C<=.554&&(g=-44.66+Math.min(.36,Math.max(-.36,g+44.66)))}let M=(d-s)/a,m=(g-r)/a;if(M<1||M>=t-1||m<1||m>=n-1)return null;let p=l[Math.round(m)*t+Math.round(M)];if(!p)return null;let x=Math.floor(M),_=Math.floor(m),v=M-x,E=m-_,A=x+_*t,b=l[A]||p,y=l[A+1]||p,I=l[A+t]||p,w=l[A+t+1]||p;return((b*(1-v)+y*v)*(1-E)+(I*(1-v)+w*v)*E)*.05-50}function h(d,g,M=6){let m=c(d,g);if(m!==null)return{x:d,y:m,z:g};for(let p=.4;p<M;p+=.4)for(let x=0;x<24;x++){let _=x*Math.PI/12,v=d+p*Math.sin(_),E=g+p*Math.cos(_),A=c(v,E);if(A!==null)return{x:v,y:A,z:E}}return null}function u(d){let[g,M,m,p,x,_]=Vr[$c(d)],v=h(M*1.4,g*1.4,4);if(!v)throw Error("步行起点不在模型地面上 "+_);return{...v,theta:Math.atan2(1.4*p-v.x,v.z-1.4*m),pitch:x,title:_}}function f(d,g,M){let m=Math.max(1,Math.ceil(Math.hypot(g,M)/.13));function p(_,v){let E=c(_,v);return E===null||Math.abs(E-d.y)>.34?!1:(d.x=_,d.z=v,d.y=E,!0)}let x=!1;for(let _=0;_<m;_++){let v=g/m,E=M/m;if(p(d.x+v,d.z+E)){x=!0;continue}let A=Math.abs(v)>Math.abs(E);if(A&&Math.abs(v)>1e-5&&p(d.x+v,d.z)||Math.abs(E)>1e-5&&p(d.x,d.z+E)||!A&&Math.abs(v)>1e-5&&p(d.x+v,d.z))x=!0;else break}return x}return{height:c,snap:h,station:u,travel:f}}var v5={mail:'<rect x="2.5" y="4.6" width="19" height="14.8" rx="2.7"/><path d="m3.3 6.4 7.4 5.65a2.2 2.2 0 0 0 2.6 0l7.4-5.65"/>',copy:'<rect x="8.5" y="8.5" width="12" height="12" rx="2.2"/><path d="M5.5 15.5h-.4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h8.5a2 2 0 0 1 2 2v.5"/>',walk:'<circle cx="14.6" cy="3.8" r="1.8"/><path d="m5 12 2-3 5-2 3.5 4.5 4.5 1.4M12 7l-1.7 7.1 4.1 2.7 1.6 5.1M10.3 14.1l-2.2 5-4 2"/>',back:'<path d="M9.5 6.5 4 12l5.5 5.5M4.5 12H20"/>',sun:'<circle cx="12" cy="12" r="4.3"/><path d="M12 1.6v2.3M12 20v2.3M1.6 12H4M20 12h2.4M4.6 4.6l1.7 1.7M17.7 17.7l1.7 1.7M4.6 19.4l1.7-1.7M17.7 6.3l1.7-1.7"/>',dusk:'<path d="M2 17.5h20M5 21h14M6.5 14.5a5.5 5.5 0 0 1 11 0M12 2v4M3.7 6.4l2 2M18.3 8.4l2-2M2 13.5h1.6M20.4 13.5H22"/>',moon:'<path d="M21.1 14.2a9.35 9.35 0 0 1-11.4-11A9.36 9.36 0 1 0 21.1 14.2Z"/><path d="M17.4 3v4.2M15.3 5.1h4.2"/>',capture:'<path d="M4.1 6.6h3.4l1.8-2.7h5.4l1.8 2.7h3.4A2.1 2.1 0 0 1 22 8.7v9.6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8.7a2.1 2.1 0 0 1 2.1-2.1Z"/><circle cx="12" cy="13" r="4.1"/>',expand:'<path d="M8.2 3.5H3.5v4.7M15.8 3.5h4.7v4.7M20.5 15.8v4.7h-4.7M3.5 15.8v4.7h4.7"/>',shrink:'<path d="M3.5 8h4.7V3.5M20.5 8h-4.7V3.5M15.8 20.5v-4.7h4.7M8.2 20.5v-4.7H3.5"/>',pin:'<path d="M19.5 9.8c0 5.6-7.5 12.1-7.5 12.1S4.5 15.4 4.5 9.8a7.5 7.5 0 0 1 15 0Z"/><circle cx="12" cy="9.7" r="2.7"/>',places:'<path d="M2.5 5.6 9 3.1l6.3 2.6 6.2-2.6v15.3L15.3 21 9 18.4l-6.5 2.5ZM9 3.1v15.3M15.3 5.7V21"/>',layers:'<path d="m2 7 10-5 10 5-10 5Zm0 5 10 5 10-5M2 17l10 5 10-5"/>',plus:'<path d="M4.5 12h15M12 4.5v15"/>',minus:'<path d="M4.5 12h15"/>',home:'<path d="m2.5 10.8 9.5-8 9.5 8M5.3 9v11.4h5V14h3.4v6.4h5V9"/>',cube:'<path d="m12 1.8 9 5.1v10.2l-9 5.1-9-5.1V6.9ZM3 6.9l9 5.2 9-5.2M12 12.1v10.1"/>',ortho:'<path d="M4 4h16v16H4zM4 11h16M11 4v16"/>',rotate:'<path d="M3.7 8c-1.2.9-1.9 2-1.9 3.2 0 3 4.6 5.6 10.2 5.6 5.5 0 10.2-2.6 10.2-5.6S17.5 5.6 12 5.6a18 18 0 0 0-3.9.4M8.2 2.8 5 6.2l3.9 2.6"/><path d="M12 13.1v6.8" stroke-dasharray="1 3"/>',pause:'<path d="M8 5v14M16 5v14" stroke-width="3"/>',help:'<circle cx="12" cy="12" r="9.2"/><path d="M8.7 9a3.35 3.35 0 0 1 6.6.5c0 2.8-3.3 2.7-3.3 5M12 18v.05"/>',close:'<path d="m6 6 12 12M18 6 6 18"/>',search:'<circle cx="10.5" cy="10.5" r="6.9"/><path d="m15.8 15.8 5.1 5.1"/>',check:'<path d="m4.5 12 5 5 10-10"/>',go:'<path d="m9 5 7 7-7 7"/>',more:'<path d="m5 9 7 7 7-7"/>',hide:'<path d="M2.5 4.4h19v15.2h-19ZM2.5 14.1h19"/>',cross:'<circle cx="12" cy="12" r="7"/><path d="M12 1v5M12 18v5M1 12h5M18 12h5"/>',play:'<path d="M7 4.8v14.4l12-7.2Z" fill="currentColor"/>'},mt=(i,e=20)=>`<svg width="${e}" height="${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${v5[i]}</svg>`,Ne=i=>document.getElementById(i),Qc=["日景","夕照","夜景"],_5=[["vegetation","乔木与灌木"],["architecture","教学楼、场馆与公寓"],["games","运动区看台、场馆与器材"],["mobility","师生、自行车与车辆"],["detail","街灯、岸边栏杆与木舫"],["shadows","阳光投影"],["ao","细节阴影"]],y5=["lib","gate","halls","campus","arts","sports","court","valley","lake","plaza","river"],Os=(i,e,t,n="")=>`<button type="button" id="${i}" class="iconBtn ${n}" title="${t}" aria-label="${t}">${mt(e)}</button>`,eh=i=>`<div class="panelHead"><h2>${i}</h2><button class="dismiss" aria-label="关闭面板">${mt("close",19)}</button></div>`,xd=(i,e)=>({street:"gate",stroll:"lib",jog:"track"})[i]||(e===2?{hero:"night",gate:"gate_n",sports:"sports_n",lib:"close",atrium:"atrium_n"}[i]||i:e===1&&i==="hero"?"hills":i),Hr=(i,e)=>i.setAttribute("aria-pressed",String(e));function vd(i){let e=Ne("hud"),t=JSON.parse(Ne("previews").textContent);Ne("previews").remove();let n=Jo.slice(0,7);e.innerHTML=`
 <div class="fade topFade"></div>
 <header class="mast">
  <button id="wordmark" title="返回校园全景" aria-label="山东艺术学院 · 长清校区。校友制作，返回全景">
   ${md}<span class="wordDivider"></span><span class="campusTitle"><span class="campusName">长清校区<small>CHANGQING CAMPUS</small></span><span class="alumni">校友制作</span></span>
  </button>
  <div class="rightTools">
   <div class="timebar glass" role="group" aria-label="光照时段">${["sun","dusk","moon"].map((D,G)=>`<button data-moment="${G}" title="${Qc[G]}" aria-label="${Qc[G]}" aria-pressed="${G===0}">${mt(D,17)}<span>${Qc[G]}</span></button>`).join("")}</div>
   <div class="utility glass"><button id="feedback" type="button" aria-label="意见反馈" title="意见反馈" aria-haspopup="dialog" aria-controls="feedbackDialog">${mt("mail",18)}<span>反馈</span></button><i class="hair"></i>${Os("save","capture","保存当前视角 PNG","webOnly")}<i class="hair webOnly"></i>${Os("expand","expand","全屏显示 (F)")}</div>
  </div>
 </header>
 <div class="leftTools glass">
  <button class="textBtn" id="openPlaces" data-panel="places" aria-expanded="false" aria-controls="p-places">${mt("places",18)}地点${mt("more",14)}</button>
  <i class="hair webOnly"></i><button class="textBtn webOnly" id="pins" aria-label="地点标注" aria-pressed="false" title="显示地点标注 (L)">${mt("pin",18)}标注</button>
  <i class="hair webOnly"></i><button class="textBtn webOnly" id="openLayers" aria-label="图层" data-panel="layers" aria-expanded="false" aria-controls="p-layers">${mt("layers",18)}图层</button>
  <i class="hair webOnly"></i><button class="textBtn webOnly" id="walk" aria-label="进入步行视角" aria-pressed="false" title="步行视角 (B)">${mt("walk",18)}<span>步行</span></button>
 </div>
 <div id="markers"></div>
 <div class="walkHud" hidden>
   <button id="walkBack" class="glass" aria-label="返回沙盘" title="返回沙盘 (Esc)">${mt("back",18)}返回沙盘</button>
   <div class="walkNav glass">
    <button id="walkPrev" aria-label="上一个步行起点" title="上一个起点">${mt("go",17)}</button>
    <button id="walkName" title="选择步行起点"></button>
    <button id="walkNext" aria-label="下一个步行起点" title="下一个起点">${mt("go",17)}</button>
   </div>
   <div id="walkPad" aria-label="拖动摇杆移动" role="group">
    <svg width="100%" height="100%" viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m45 15 5-5 5 5M45 85l5 5 5-5M15 45l-5 5 5 5M85 45l5 5-5 5"/></svg>
    <i id="stick"></i>
   </div>
   <div id="mini" class="glass">
    <button id="mapPlane" aria-label="展开地图，点选步行位置">
      <img id="mapImage" alt="" src="${t.map}" draggable="false"/>
      <i id="miniDot"><svg id="miniDir" viewBox="0 0 28 28" width="28" height="28" aria-hidden="true"><path fill="#b43f22" stroke="#fff" stroke-width="2" d="M14 1 23 23 14 19 5 23Z"/></svg></i>
    </button>
    <button id="mapBtn" title="展开定位图" aria-expanded="false">${mt("expand",16)}</button>
    <span>选择路面或广场即可前往</span>
   </div>
 </div>
 <div class="edge webOnly">
  <button id="compass" class="glass" aria-label="指北，点击回正方向" title="回正方向">
   <svg id="needle" width="52" height="52" viewBox="0 0 52 52" aria-hidden="true"><g stroke="currentColor" opacity=".4"><path d="M5 26h3M44 26h3M26 44v3"/><path d="m11.2 11.2 2.6 2.6m24.4 24.4 2.6 2.6M11.2 40.8l2.6-2.6m24.4-24.4 2.6-2.6" stroke-width=".85"/></g><path d="M26 14 20.9 28 26 25.8 31.1 28Z" fill="#b64832"/><path d="M26 39 20.9 28.5 26 26.2 31.1 28.5Z" fill="currentColor"/><text x="26" y="12" fill="currentColor" font-size="9" text-anchor="middle" font-family="Arial" font-weight="700">N</text></svg>
  </button>
  <div class="col glass">
   ${Os("in","plus","放大 (+)")}<div class="sep"></div>${Os("out","minus","缩小 (−)")}<div class="sep"></div>
   ${Os("fit","home","恢复校园全景 (H)")}<div class="sep"></div>${Os("projection","cube","切换透视投影 (P)")}
  </div>
 </div>
 <div class="fade bottomFade"></div>
 <div class="cornerLeft">
  <button id="help" class="smallAction glass" data-panel="help" aria-expanded="false" aria-controls="p-help">${mt("help",19)}<span>操作说明</span></button>
  <button id="tour" class="smallAction glass webOnly" aria-pressed="false">${mt("rotate",19)}<span>自动环绕</span></button>
 </div>
 <div class="bottom">
  <div class="rail glass" id="rail" role="group" aria-label="常用视角">
   ${n.map(D=>`<button class="thumb" data-view="${D.id}" aria-pressed="false" title="${D.title}"><img alt="" draggable="false" src="${t[D.id]}"><span>${D.label}</span></button>`).join("")}
  </div>
 </div>
 <div class="cornerRight">
  <button class="smallAction glass" id="railToggle" aria-label="收起常用视角" title="收起常用视角" aria-expanded="true">${mt("hide",17)}<span>视角</span></button>
 </div>
 <div class="extraView glass" id="extra" hidden><span></span><button aria-label="返回校园全景">${mt("close",16)}</button></div>
 <aside class="panel glass" id="p-places" hidden>${eh("校园地点")}
   <label class="search">${mt("search",17)}<input type="search" placeholder="查找建筑、广场或景观" id="query" autocomplete="off" aria-label="搜索校园地点"></label>
   <div class="sceneLinks webOnly" id="scenes" aria-label="动态近景">${Zo.map(D=>`<button type="button" data-view="${D.id}" aria-pressed="false" title="播放${D.title}">${mt("play",12)}${D.title}</button>`).join("")}</div>
   <div class="choices">${Jo.map(D=>`<button class="place" data-view="${D.id}" aria-pressed="false">
      <img alt="" src="${t[D.id]}" draggable="false" loading="lazy">
      <span>${D.title}<small>${D.sub}</small></span>${mt("go",16)}
    </button>`).join("")}
    <div id="noPlaces" hidden>没有找到这个地点</div>
   </div>
 </aside>
 <aside class="panel glass" id="p-layers" hidden>${eh("显示图层")}
  <div class="switches" id="playbackRow"><button type="button" role="switch" id="playback" aria-checked="true" title="播放或暂停车辆和行人 (M)">车辆与行人动画<i></i></button></div>
  <div class="switches">${_5.map(([D,G])=>`<button role="switch" aria-checked="true" data-layer="${D}">${G}<i></i></button>`).join("")}</div>
  <button id="allLayers" class="restore">恢复全部图层</button>
 </aside>
 <aside class="panel glass" id="p-help" hidden>${eh("操作说明")}
    <dl class="helpList webOnly">
      <dt>旋转</dt><dd>左键拖动，或单指滑动</dd>
      <dt>缩放</dt><dd>鼠标滚轮，或双指捏合</dd>
      <dt>平移</dt><dd>右键拖动，或双指滑动</dd>
      <dt>聚焦</dt><dd>双击模型，或用单指连点两次</dd>
      <dt>步行</dt><dd>B 进入步行，WASD 或摇杆移动，拖动画面转向，Shift 加速。点右下角地图可选位置，Esc 返回沙盘。</dd>
      <dt>动态</dt><dd>“地点”顶部可直达三个动态近景。按 M 或打开“图层”，可暂停和继续车辆与行人的动作。</dd>
      <dt>快捷键</dt><dd>H 全景　L 标注　P 投影<br>空格 环绕　F 全屏　Esc 关闭</dd>
    </dl>
    <div class="infoText">以原模型、分区影像和校方公开照片为依据，按田径场估算比例。楼高、地形和部分景观经过艺术处理，适用于室外展示。<br><span class="webOnly">相机图标可保存无界面的当前画面。</span></div>
    <small class="credits">校友制作 · 非官方校园模型　/　Three.js</small>
 </aside>
 <div role="status" id="toast" hidden></div>
 <div id="offlineMsg" class="glass" hidden>当前环境无法使用 WebGL 2，已切换至效果图浏览。请启用浏览器硬件加速后重试。</div>
 `;let s="",r="",a,o=!1,l=!1,c=!0,h=!1,u=D=>Array.from(e.querySelectorAll(D)),f=u("[data-view]"),d=u(".place"),g=u("#scenes button"),M=u("[data-moment]"),m=u("[data-layer]"),p=u("[data-panel]");function x(D,G=1800){clearTimeout(a),Ne("toast").hidden=!1,Ne("toast").textContent=D,a=setTimeout(()=>{Ne("toast").hidden=!0},G)}function _(){clearTimeout(a),Ne("toast").hidden=!0}function v(D){s=D;let G=ci(D);for(let q of f)Hr(q,q.dataset.view===D);let se=f.find(q=>q.classList.contains("thumb")&&q.dataset.view===D);if(se){let q=Ne("rail");q.clientWidth<q.scrollWidth&&q.scrollTo({left:se.offsetLeft-(q.clientWidth-se.offsetWidth)*.5,behavior:"smooth"})}Ne("extra").hidden=!!se||!G,G&&(Ne("extra").querySelector("span").textContent=G.title),document.documentElement.dataset.view=D}function E(D){document.body.dataset.time=String(D),M.forEach(G=>Hr(G,+G.dataset.moment===D))}function A(D){let G=Ne("projection"),se=D?"切换正交投影 (P)":"切换透视投影 (P)";G.title!==se&&(G.title=se,G.setAttribute("aria-label",se),G.innerHTML=mt(D?"ortho":"cube"))}function b(D){let G=Ne("tour");Hr(G,D);let se=D?"暂停环绕":"自动环绕";G.title=se+" (空格)",G.setAttribute("aria-label",se),G.innerHTML=mt(D?"pause":"rotate",19)+"<span>"+se+"</span>"}function y(D){for(let G of p){let se=D===G.dataset.panel;G.setAttribute("aria-expanded",String(se)),Ne("p-"+G.dataset.panel).hidden=!se}if(r=D,e.dataset.panel=D,D==="places"){Ne("query").value="",C(),e.querySelector(".choices").scrollTop=0;let G=d.find(se=>se.dataset.view===s);G&&(G.parentElement.scrollTop=G.offsetTop-G.parentElement.offsetTop-74),innerWidth>800&&!matchMedia("(pointer:coarse)").matches&&Ne("query").focus({preventScroll:!0})}}let I=()=>y(""),w=pd({getState:i.feedbackState,frame:i.feedbackFrame,icon:mt,closePanels:I});p.forEach(D=>D.onclick=()=>y(D.dataset.panel===r?"":D.dataset.panel)),u(".dismiss").forEach(D=>D.onclick=I),document.addEventListener("pointerdown",D=>{r&&!D.target.closest(".panel,[data-panel]:not(#hud)")&&I()},{capture:!0});function C(){let D=Ne("query").value.trim().toLowerCase().replaceAll(" ","");for(let G of d)G.hidden=h&&!Li.includes(G.dataset.view)||!G.textContent.toLowerCase().replace(/\s+/g,"").includes(D);for(let G of g)G.hidden=h||o||!G.textContent.includes(D);Ne("scenes").hidden=!g.some(G=>!G.hidden),Ne("noPlaces").hidden=d.some(G=>!G.hidden)||!Ne("scenes").hidden}Ne("query").oninput=C,Ne("query").onkeydown=D=>{D.key==="Enter"&&(d.find(G=>!G.hidden)||g.find(G=>!G.hidden))?.click()},f.forEach(D=>D.onclick=()=>{I(),g.includes(D)&&(Ne("playback").disabled&&B(m.find(G=>G.dataset.layer==="mobility"),!0),i.playback(!0)),i.goto(D.dataset.view)}),M.forEach(D=>D.onclick=()=>i.time(+D.dataset.moment));let N=y5.map(D=>{let G=ci(D),se=document.createElement("button");return se.className="marker",se.title="前往"+G.title,se.setAttribute("aria-label",se.title),se.hidden=!0,se.innerHTML="<span>"+G.label+"</span><i></i><b></b>",se.onclick=()=>i.goto(D),Ne("markers").append(se),{s:G,button:se}});function O(D){l=D,Hr(Ne("pins"),D),Ne("pins").title=D?"隐藏地点标注 (L)":"显示地点标注 (L)",D||N.forEach(G=>G.button.hidden=!0)}function R(){O(!l),i.invalidate()}Ne("pins").onclick=R;let U=new k;function W(D,G,se){if(Ne("needle").style.transform="rotate("+G.toFixed(2)+"deg)",!l||h)return;let q=[],ce=innerWidth,re=innerHeight;for(let{s:ue,button:Se}of N){U.copy(ue.p).project(D);let Ae=(U.x+1)*ce/2,Pe=(1-U.y)*re/2,Qe=ue.label.length*6.6+13,Je=U.z<-1||U.z>1||Ae<Qe+7||Ae>ce-Qe-(ce<=680?8:66)||Pe<112||Pe>re-(ce<=680?c?141:56:c?102:45)||se<34;Pe<178&&(Ae<320||ce<=680)&&(Je=!0),q.some(ht=>Math.abs(Ae-ht.x)<Qe+ht.dx+7&&Math.abs(Pe-ht.y)<47)&&(Je=!0),se<160&&ue.p.distanceTo(D.userData.at)>se*1.15&&(Je=!0),Se.hidden=Je,Je||(q.push({x:Ae,y:Pe,dx:Qe}),Se.style.transform="translate3d("+Ae.toFixed(2)+"px,"+Pe.toFixed(2)+"px,0)")}}let z=Ne("playback");function H(D){z.setAttribute("aria-checked",String(D))}let B=(D,G)=>{D.setAttribute("aria-checked",String(G)),i.layer(D.dataset.layer,G),D.dataset.layer==="mobility"&&(z.disabled=!G)};function Y(){if(z.disabled){B(m.find(D=>D.dataset.layer==="mobility"),!0),i.playback(!0);return}i.playback(z.getAttribute("aria-checked")!=="true")}z.onclick=Y,m.forEach(D=>D.onclick=()=>B(D,D.getAttribute("aria-checked")!=="true")),Ne("allLayers").onclick=()=>m.forEach(D=>{D.getAttribute("aria-checked")!=="true"&&B(D,!0)});for(let D of[Ne("wordmark"),Ne("fit"),Ne("extra").querySelector("button")])D.onclick=()=>i.goto("hero");Ne("compass").onclick=i.north,Ne("save").onclick=i.save,Ne("in").onclick=()=>i.zoom(.72),Ne("out").onclick=()=>i.zoom(1/.72),Ne("walk").onclick=i.walk;function Q(D,G){h=D,e.classList.toggle("walking",D),e.querySelector(".walkHud").hidden=!D,Hr(Ne("walk"),D),Ne("walk").title=D?"退出步行 (B)":"步行视角 (B)",Ne("walk").setAttribute("aria-label",D?"退出步行":"进入步行视角"),Ne("walk").querySelector("span").textContent=D?"步行中":"步行",Ne("p-places").querySelector("h2").textContent=D?"选择步行起点":"校园地点";for(let se of d){let q=se.dataset.view,ce=ci(q),re=se.querySelector("span");re.firstChild.nodeValue=D&&gd[q]||ce.title,re.querySelector("small").textContent=D?"步行 · "+ce.title:ce.sub}D&&v(G),I(),C()}Ne("projection").onclick=i.projection,Ne("tour").onclick=i.spin,Ne("railToggle").onclick=()=>{c=!c,e.classList.toggle("hideRail",!c);let D=Ne("railToggle");D.setAttribute("aria-expanded",String(c)),D.title=c?"收起常用视角":"展开常用视角",D.setAttribute("aria-label",D.title),Ne("rail").inert=!c,i.invalidate()};function le(){let D=Ne("expand"),G=!!document.fullscreenElement||e.classList.contains("clean");D.title=G?"退出全屏 (F)":"全屏显示 (F)",D.setAttribute("aria-label",D.title),D.innerHTML=mt(G?"shrink":"expand")}async function we(){if(document.fullscreenElement){await document.exitFullscreen();return}if(e.classList.contains("clean")){e.classList.remove("clean"),le();return}try{if(document.documentElement.requestFullscreen){await document.documentElement.requestFullscreen();return}}catch{}e.classList.add("clean"),le(),I(),x("浏览器未开放全屏，已隐藏工具栏。点击右上角可恢复。",2500)}Ne("expand").onclick=we,document.addEventListener("fullscreenchange",le),window.addEventListener("keydown",D=>{if(w.open||D.ctrlKey||D.metaKey||D.altKey)return;if(D.key==="Escape"){if(r){I();return}if(e.classList.contains("clean")){e.classList.remove("clean"),le();return}if(h){i.walk();return}i.stop();return}if(D.target.tagName==="INPUT"||D.target.tagName==="BUTTON"&&D.code==="Space")return;let G=D.key.toLowerCase();if(G==="f"){we();return}if(G==="h"){i.goto("hero");return}if(/^[1-7]$/.test(G)){i.goto(n[Number(G)-1].id);return}if(!o){if(G==="b"&&!D.repeat){i.walk();return}if(G==="m"&&!D.repeat){Y(),x(z.getAttribute("aria-checked")==="true"?"车辆与行人已继续移动":"车辆与行人已暂停",1350);return}h||(G==="l"&&R(),G==="p"&&i.projection(),(G==="+"||G==="=")&&i.zoom(.78),(G==="-"||G==="_")&&i.zoom(1/.78),G===" "&&(D.preventDefault(),i.spin()),G.startsWith("arrow")&&!r&&(D.preventDefault(),i.arrow(G)))}});function Z(D,G){h&&Q(!1,""),o=!0,Ne("campus").hidden=!0,e.classList.add("stillMode"),Ne("offlineMsg").hidden=!1;let se=Ne("poster");se.src=t[xd(D,G)]||t.hero,se.hidden=!1;let q=xd(D,G);G!==0&&D===q&&x("该机位仅提供日景效果图。"),O(!1),I(),b(!1)}return b(!1),O(!1),Ne("help").setAttribute("aria-label","操作说明"),{select:v,walking:Q,setPlayback:H,clearNotice:_,setTime:E,setProjection:A,setSpin:b,markers:W,notice:x,toggleLabels:R,close:I,fallback:Z}}var Zt=i=>document.getElementById(i),ks=Bn.clamp,M5=2*Math.PI,th=1249.7880859375,yd=th*3630/4752,Md=.520163,Sd=.554258,_d=180/Math.PI,S5=i=>[Md+i.x/th,Sd+i.z/yd];function wd(i,e,t,n,s){let r=new zt(61,1,.098,2100),a=new k,o=new Set,l=Zt("mini"),c=Zt("walkPad"),h=Zt("stick"),u=Zt("miniDot"),f=Zt("miniDir"),d=Zt("mapImage"),g=Zt("mapBtn"),M=()=>i.focus({preventScroll:!0}),m,p=!1,x=null,_="",v=null,E=null,A=0,b=0,y=!1,I=!1,w=0,C=0,N=0,O=1,R=!0,U=new Set(["KeyW","KeyS","KeyA","KeyD","ArrowLeft","ArrowRight","ArrowUp","ArrowDown","ShiftLeft","ShiftRight"]);function W(){o.clear(),A=0,b=0,v=null,E=null,y=!1,h.style.transform="translate(0,0)",R=!0}function z(q){I=q,l.classList.toggle("open",q),g.setAttribute("aria-expanded",String(q)),g.setAttribute("aria-label",q?"收起定位图":"展开定位图"),g.title=q?"收起定位图":"展开定位图，在图中选择落脚点",q&&W(),H()}function H(){if(!x)return;let[q,ce]=S5(x),re=I?1:3.25,ue=I?0:ks(.5-re*q,1-re,0),Se=I?0:ks(.5-re*ce,1-re,0);d.style.width=re*100+"%",d.style.left=ue*100+"%",d.style.top=Se*100+"%",u.style.left=(ue+re*q)*100+"%",u.style.top=(Se+re*ce)*100+"%",f.style.transform="rotate("+_d*x.theta+"deg)"}function B(){w=innerWidth,C=innerHeight,r.aspect=w/C,r.fov=ks((w/C<.9?81:62)*O,33,98),r.updateProjectionMatrix()}function Y(q){return m||(m=bd(ll("walkData"))),_=$c(q),x=m.station(_),_==="gate"&&innerWidth/innerHeight<.93&&(x.theta=Math.atan2(-210.58*1.4-x.x,x.z-107.64*1.4)),p=!0,W(),O=1,B(),e.walking(!0,_),Zt("walkName").textContent=x.title,i.setAttribute("aria-label","步行视角，拖动画面转向，WASD 移动，按 Esc 返回沙盘。"),z(!1),M(),t(),_}function Q(){p=!1,W(),z(!1),e.clearNotice(),i.setAttribute("aria-label","校园三维模型。拖动旋转，右键平移，滚轮缩放，双击聚焦。"),e.walking(!1,""),M()}function le(q,ce){x.theta-=q,x.pitch=ks(x.pitch+ce,-1.3,1.28),N=performance.now()+130,t()}function we(q){s(Li[(Li.indexOf(_)+Li.length+q)%Li.length])}Zt("walkNext").onclick=()=>we(1),Zt("walkPrev").onclick=()=>we(-1),Zt("walkName").onclick=()=>Zt("openPlaces").click(),Zt("walkBack").onclick=n,g.onclick=()=>z(!I),Zt("mapPlane").onclick=q=>{if(!I){z(!0);return}let ce=q.currentTarget.getBoundingClientRect(),re=((q.clientX-ce.left)/ce.width-Md)*th,ue=((q.clientY-ce.top)/ce.height-Sd)*yd,Se=m.snap(re,ue,4);if(!Se){e.notice("这里无法落脚，请点选附近的道路或广场");return}Object.assign(x,Se,{pitch:.09}),Zt("walkName").textContent="地图选点",z(!1),M(),t()},document.addEventListener("pointerdown",q=>{p&&I&&!l.contains(q.target)&&(z(!1),q.target===i&&q.stopImmediatePropagation())},!0);function Z(q){O=ks(O*q,.61,1.28),B(),t()}i.addEventListener("wheel",q=>{p&&(q.preventDefault(),Z(Math.exp(ks(q.deltaY,-150,150)*.0014)))},{passive:!1}),i.addEventListener("pointerdown",q=>{!p||v||q.button!==0||(v={id:q.pointerId,x:q.clientX,y:q.clientY},M(),i.setPointerCapture(q.pointerId),y=!0,t())}),i.addEventListener("pointermove",q=>{if(!p||v?.id!==q.pointerId)return;let ce=q.pointerType==="touch"?2.62/Math.min(w,C):2.57/Math.max(435,Math.min(w,C));le((q.clientX-v.x)*ce,(q.clientY-v.y)*ce*.84),v.x=q.clientX,v.y=q.clientY});function D(q){if(!p||E!==q.pointerId)return;let ce=c.getBoundingClientRect(),re=q.clientX-(ce.left+ce.width/2),ue=q.clientY-(ce.top+ce.height/2),Se=Math.hypot(re,ue),Ae=.32*ce.width,Pe=Math.max(Se,Ae);A=Se>4?re/Pe:0,b=Se>4?-ue/Pe:0,h.style.transform="translate("+A*Ae+"px,"+-b*Ae+"px)",t()}c.addEventListener("pointerdown",q=>{!p||E!==null||q.button!==0||(M(),E=q.pointerId,c.setPointerCapture(q.pointerId),D(q))}),c.addEventListener("pointermove",D);for(let q of["pointerup","pointercancel","lostpointercapture"])i.addEventListener(q,ce=>{!p||ce.pointerId!==v?.id||(v=null,y=!1,N=performance.now()+145,t())}),c.addEventListener(q,ce=>{!p||ce.pointerId!==E||(A=b=0,E=null,h.style.transform="translate(0,0)",R=!0,t())});window.addEventListener("blur",W),document.addEventListener("visibilitychange",()=>{document.hidden&&W()}),window.addEventListener("keydown",q=>{if(!(!p||Zt("feedbackDialog")?.open||q.ctrlKey||q.metaKey||q.altKey||q.target.tagName==="INPUT")){if(q.code==="Escape"&&I){z(!1),q.stopImmediatePropagation();return}U.has(q.code)&&(o.add(q.code),q.preventDefault(),q.stopImmediatePropagation(),t())}},{capture:!0}),window.addEventListener("keyup",q=>{o.delete(q.code)&&(R=!0,t())});function G(q,ce){if(!p)return{moving:!1};let re=(...tt)=>tt.some(St=>o.has(St))?1:0,ue=re("ShiftLeft","ShiftRight")?11:E!==null?6.6:4.85,Se=re("ArrowRight")-re("ArrowLeft"),Ae=re("KeyW","ArrowUp")-re("KeyS","ArrowDown")+b,Pe=re("KeyD")-re("KeyA")+A;x.theta=(x.theta+Se*q*1.72)%M5;let Qe=Math.sin(x.theta),Je=Math.cos(x.theta),ht=Math.hypot(Ae,Pe);if(ht>.01){let tt=ue*q/Math.max(1,ht),St=m.travel(x,tt*(Qe*Ae+Je*Pe),tt*(Qe*Pe-Je*Ae));!St&&R&&(e.notice("前面无法通行，请换个方向",1250),R=!1),St&&(R=!0)}return(Se||ht>.01||y)&&(N=ce+115),r.position.set(x.x,x.y+1.69,x.z),r.rotation.set(x.pitch,-x.theta,0,"YXZ"),r.updateMatrixWorld(!0),r.userData.at=a.set(0,0,-34).applyMatrix4(r.matrixWorld),H(),{moving:ce<N,camera:r,bearing:-x.theta*_d}}function se([q,ce,re,ue,Se]){if(!p)return;let Ae=m.snap(q,ce,.85);Ae&&(W(),Object.assign(x,Ae,{theta:re,pitch:ue}),O=Se,B(),H(),t())}return{go:Y,leave:Q,frame:G,resize:B,zoom:Z,reset:W,restore:se,north(){p&&(x.theta=0,t())},get on(){return p},get camera(){return r},get id(){return _},get pose(){return p?{...x,viewZoom:O,expanded:I}:null}}}var qt=i=>document.getElementById(i),on=qt("campus"),Td=JSON.parse(qt("site").textContent),_6=qt("app"),Zi=new URLSearchParams(location.search),rh=matchMedia("(prefers-reduced-motion: reduce)").matches,nh=()=>new Promise(i=>requestAnimationFrame(i)),Be,at,fn,_t,$e,zs,gt=!1,ah=!1,fi=0,di=0,Et=null,$n=null,Xr=!1,Di=0,Lt="hero",$i=0,Vn=0,Vs=!1,pl=!0,pn=!0,ul=1,ih=!1,Bs=0,oh=Zi.get("motion")==="on"||!rh&&Zi.get("motion")!=="off",Gs=0,Wr=0,dl=0;function ml(){return oh&&!gt&&ah&&at.activity.visible&&!document.hidden&&!qt("feedbackDialog")?.open}function Ed(i){if(!ml())return;let e=Wr?Math.min(.2,Math.max(0,(i-Wr)/1e3)):0;Wr=i,e&&at.activity.advance(e,$e?.on?$e.camera.position:null)}function Rd(i){if(Gs=0,!ml()){Wr=0;return}let e=at.activity,t=e.near?at.lowPower?30:60:e.count?at.lowPower?20:30:6;if(!fi&&i-dl>=1e3/t-1.5)try{Ed(i),at.redraw(),dl=i}catch(n){qr(n);return}Gs=requestAnimationFrame(Rd)}function Hs(){Gs&&cancelAnimationFrame(Gs),Gs=0,Wr=0,dl=0,ml()&&(Gs=requestAnimationFrame(Rd))}function w5(i){oh=i,_t.setPlayback(i),Hs()}function T5(i,e){let t=Math.min(70,Math.round(6+i*64/e));qt("tip").textContent="正在加载三维校园　"+(i/1e6).toFixed(1)+" / "+(e/1e6).toFixed(1)+" MB",qt("meter").style.width=t+"%",qt("pct").textContent=t+"%"}function hl(i){let e=Math.round(od&&i>=.14?72+(i-.14)*28/.86:i*100);qt("tip").textContent=i<.17?"正在准备三维场景":i<.72?"正在加载校园与植被":i<1?"正在计算光照与阴影":"加载完成",qt("meter").style.width=e+"%",qt("pct").textContent=e+"%"}function Cd(){hl(1),qt("loading").classList.add("done"),document.documentElement.dataset.ready=gt?"poster":"webgl"}function qr(i){if(!gt){if(gt=!0,Hs(),fi&&cancelAnimationFrame(fi),fi=0,$e?.on&&$e.leave(),fn&&fn.dispose(),console.warn("三维模式不可用",i),_t.fallback(Lt,Vn),i?.campusNetwork){let e=qt("offlineMsg");e.textContent="模型下载未完成，已切换到效果图。";let t=document.createElement("button");t.textContent="重新加载",t.id="retryLoad",t.onclick=()=>location.reload(),e.append(t)}Cd()}}function kt(){!gt&&ah&&!fi&&(fi=requestAnimationFrame(Id))}function A5(){jr(),ch(),Xr=!0,Di=performance.now()+180,kt()}function lh(){Xr=!1,Di=performance.now()+180,kt()}function ch(){pn=!1,Et&&(Et=null,Be?.stopInertia())}function jr(){Vs=!1,fn&&(fn.autoRotate=!1),_t.setSpin(!1)}function E5(){if(!(!Be||gt)){if(Vs){jr(),lh();return}ch(),Vs=!0,fn.autoRotate=!0,_t.setSpin(!0),kt()}}function Kr(i,e=930){if(!at||gt)return;jr(),Be.stopInertia(),Et={a:Be.pose(),b:i,t0:performance.now(),duration:rh?0:e},Et.duration||(Be.apply(i),Et=null,Di=0),kt()}function fl(i){if(!(!$e||gt)){$e.on||(bl(),zs={id:Lt,pose:Be.pose(),atPreset:pn},fn.enabled=!1,Xr=!1);try{Lt=$e.go(i),di=0,kt()}catch(e){console.warn(e),gl(),_t.notice("步行数据加载失败，请重新打开文件")}}}function gl(){zs&&($e.leave(),fn.enabled=!0,Lt=zs.id,pn=zs.atPreset,Be.apply(pn?Be.preset(Lt):zs.pose),_t.select(Lt),zs=null,Di=0,di=0,kt())}function R5(){if(!(!$e||gt)){if($e.on){gl();return}fl(Lt),$e.on&&_t.notice(matchMedia("(pointer:coarse)").matches?"左侧摇杆移动，拖动画面转向":"WASD 移动，拖动转向，Shift 加速",2800)}}function sh(i,e=!1){if(!ci(i))return;if($e?.on)if(i==="hero"||i==="map")gl();else{fl(i);return}if(Lt=i,_t.select(i),pn=!0,gt){_t.fallback(Lt,Vn);return}if(!Be)return;let t=Be.preset(i);e?(Et=null,Be.apply(t),Be.controls.update(),kt()):Kr(t)}function C5(i,e=!1){if(Vn=i,_t.setTime(i),gt){_t.fallback(Lt,Vn);return}e||rh||at?.lowPower?($i=i,$n=null):$n={start:$i,t0:performance.now(),duration:530},kt()}function P5(i){if(!Be||gt)return;pn=!1;let e=Be.pose();e.span=Bn.clamp(e.span*i,8,3890),Kr(e,230)}function I5(){if(!Be||gt)return;if($e?.on){$e.north();return}pn=!1;let i=Be.pose();i.theta=0,Kr(i,650)}function L5(){if(!Be||gt)return;pn=!1;let i=Be.pose();i.slope=i.slope>.027?0:.33,Kr(i,520),_t.notice(i.slope>0?"透视投影":"正交投影")}function D5(i){!Be||gt||(jr(),ch(),i==="arrowup"||i==="arrowdown"?fn.rotateUp(i==="arrowup"?.18:-.18):fn.rotateLeft(i==="arrowright"?.18:-.18),kt())}function N5(i,e){!at||gt||(i==="ao"?pl=e:at.toggle(i,e),i==="mobility"&&Hs(),kt())}function F5(){let i=$e?.on,e=!!gt,t=ci(Lt)?.title||"校园全景",n=null;if(!e&&Be)if(i){$e.reset();let s=$e.pose;t=qt("walkName").textContent||t,n=[s.x,s.z,s.theta,s.pitch,s.viewZoom]}else{let s=Be.pose();(Vs||Et||Xr)&&bl(),Be.apply(s),n=[...s.target.toArray(),s.theta,s.phi,s.span,s.slope,s.off/Math.max(1,innerHeight)],pn||(t="自选视角")}return{id:Lt,name:t,time:Vn,walk:i,still:e,camera:n}}function U5(){if(gt)return qt("poster").src||null;if(!at||!Be)return null;try{let i=$e?.on?$e.camera:Be.getCamera();at.draw(i,Vn,!1,pl,!!$e?.on);let e=Math.min(1,1800/Math.max(on.width,on.height)),t=document.createElement("canvas");return t.width=Math.round(on.width*e),t.height=Math.round(on.height*e),t.getContext("2d").drawImage(on,0,0,t.width,t.height),t.toDataURL("image/jpeg",.94)}catch{return null}}function O5(){let i=fd(Zi.get("camera"),!!$e.on);if(!i)return;if($e.on){$e.restore(i);return}let[e,t,n,s,r,a,o,l]=i;pn=!1,Be.apply({target:new k(e,t,n),theta:s,phi:r,span:a,slope:o,off:l*innerHeight})}function k5(){if(!at||gt)return;let i=$e?.on?$e.camera:Be.getCamera(),e=innerWidth,t=innerHeight,n=Math.min(3840/Math.max(e,t),Math.sqrt(82e5/(e*t)),Math.max(2,ul));try{at.viewport(e,t,n),at.draw(i,$i,!1,pl,!!$e?.on);let r="山艺长清_"+($e?.on?"步行_"+qt("walkName").textContent:ci(Lt)?.label||"校园")+"_"+["日景","夕照","夜景"][Vn]+".png";on.toBlob(a=>{if(!a){_t.notice("当前浏览器无法保存图片");return}let o=document.createElement("a");o.href=URL.createObjectURL(a),o.download=r,document.body.append(o),o.click(),o.remove(),setTimeout(()=>URL.revokeObjectURL(o.href),6e4),_t.notice("已生成当前视角的 PNG 图片")},"image/png")}catch{_t.notice("当前设备无法保存大图，请缩小窗口后重试")}finally{at.viewport(e,t,ul),kt()}}function bl(){jr(),Et&&(Et=null,pn=!1),Be&&Be.stopInertia(),lh()}function Pd(){if(!at||!Be||gt)return;let i=innerWidth,e=innerHeight;if(!(i<4||e<4)){if(ul=at.lowPower?Math.min(1.8,devicePixelRatio,Math.sqrt(192e4/(i*e))):Math.min(1.8,Math.max(1.32,devicePixelRatio),Math.sqrt(525e4/(i*e))),at.viewport(i,e,ul),Be.resize(i,e),$e?.on){$e.resize(),kt();return}if(pn)Et=null,Be.apply(Be.preset(Lt));else{let t=Be.pose();t.off=e<550?3:13,Be.apply(t)}kt()}}function Id(i){if(fi=0,gt||document.hidden)return;let e=di?Math.max(.001,Math.min((i-di)/1e3,.105)):1/60,t=!!$e?.on,n=t?$e.frame(e,i):null,s=!!(Et||Vs||Xr||$n||n?.moving);s&&di&&i-di>49?Bs=Math.min(12,Bs+1):s&&(Bs=Math.max(0,Bs-1)),Bs>5&&(ih=!0),di=i;try{if(t)Di=0;else if(Et){let o=Math.min(1,Math.max(0,(i-Et.t0)/Et.duration));Be.apply(Be.interpolate(Et.a,Et.b,o)),o>=1&&(Et=null)}else fn.update(e)&&!pn&&(Be.bound(),Di=i+125);if($n){let o=Bn.clamp((i-$n.t0)/$n.duration,0,1);$i=Bn.lerp($n.start,Vn,o*o*(3-2*o)),o===1&&($n=null)}let r=n?.camera||Be.getCamera(),a=(s||i<Di)&&(at.lowPower||ih);Ed(i),at.draw(r,$i,a,pl,t),dl=i,_t.setProjection(Be.perspective),_t.markers(r,n?.bearing??Be.bearing,Be.span),qt("hud").classList.toggle("closeView",t||Be.perspective||Be.span<595),fn.autoRotate||Et||$n||s||i<Di?kt():fi||(di=0,ih=!1,Bs=0)}catch(r){qr(r)}}function Ad(i,e){if($e?.on||gt)return;let t=Be.focus(i,e);t&&(pn=!1,_t.select(""),Kr(t,610))}function B5(){fn.addEventListener("start",A5),fn.addEventListener("end",lh);let i=()=>{Et&&bl()};on.addEventListener("pointerdown",i,{capture:!0});let e=null,t=null,n=-1/0;on.addEventListener("dblclick",s=>{s.preventDefault(),!(performance.now()-n<520)&&Ad(s.clientX,s.clientY)}),on.addEventListener("pointerdown",s=>{if(s.pointerType!=="mouse"){if(!s.isPrimary){t=null,e=null;return}t={x:s.clientX,y:s.clientY,t:performance.now()}}}),on.addEventListener("pointercancel",()=>{t=null,e=null}),on.addEventListener("pointerup",s=>{if(s.pointerType==="mouse"||!t)return;let r=performance.now(),a=s.clientX,o=s.clientY;if(Math.hypot(t.x-a,t.y-o)>9||r-t.t>335){t=null,e=null;return}e&&r-e.t<340&&Math.hypot(e.x-a,e.y-o)<24?(e=null,n=r,Ad(a,o)):e={x:a,y:o,t:r},t=null}),window.addEventListener("resize",Pd),document.addEventListener("visibilitychange",()=>{Hs(),document.hidden||(di=0,kt())}),qt("feedbackDialog").addEventListener("close",Hs),window.addEventListener("hashchange",()=>sh(location.hash.slice(1)))}async function z5(){_t=vd({playback:w5,feedbackFrame:U5,feedbackState:F5,goto:sh,walk:R5,time:C5,zoom:P5,north:I5,projection:L5,spin:E5,arrow:D5,layer:N5,save:k5,stop:bl,invalidate:kt}),_t.setPlayback(oh);let i=location.hash.slice(1)||Zi.get("view")||"hero";Lt=ci(i)?i:"hero",Vn=Math.max(0,["day","sunset","night"].indexOf(Zi.get("time"))),_t.select(Lt),_t.setTime(Vn),$i=Vn,hl(.055),on.addEventListener("webglcontextlost",e=>{e.preventDefault(),qr("绘图上下文已中断")}),await nh();try{if(at=await ud(on,Td,hl,T5),gt)return;if(Be=vu(on,Td,at,kt),fn=Be.controls,$e=wd(on,_t,kt,gl,fl),Pd(),sh(Lt,!0),B5(),Zi.get("mode")==="walk"&&fl(Lt),O5(),Zi.get("trees")==="off"&&document.querySelector('[data-layer="vegetation"][aria-checked="true"]')?.click(),hl(.91),await nh(),Id(performance.now()),at.renderer.getContext().isContextLost()){qr("设备中断");return}ah=!0,gt||(document.documentElement.dataset.triangles=String(at.stats.sceneTriangles),document.documentElement.dataset.batches=String(at.stats.fullBatches),document.documentElement.dataset.quality=at.info.mode,location.search.includes("inspect=1")&&Object.defineProperty(window,"sceneProbe",{get(){return{pose:Be.pose(),walking:$e.pose,info:at.info,span:Be.span,moment:$i,view:Lt,settled:!fi&&!Et&&!$n,auto:Vs,stats:at.stats,activity:{playing:ml(),...at.activity.diagnostic()}}}}),await nh(),Cd(),Hs())}catch(e){qr(e)}}z5();})();
